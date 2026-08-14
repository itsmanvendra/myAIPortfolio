import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

import type { NextRequest } from "next/server";

export const DAILY_AI_LIMIT = 5;

const VISITOR_COOKIE = "portfolio_visitor";
const QUOTA_COOKIE = "portfolio_ai_quota";
const ONE_YEAR = 60 * 60 * 24 * 365;

type QuotaMode = "durable" | "signed-cookie";

export type QuotaReservation = {
  allowed: boolean;
  count: number;
  remaining: number;
  mode: QuotaMode;
  visitorCookie: string;
  quotaCookie?: string;
  rollback: () => Promise<void>;
};

function secret() {
  return (
    process.env.PORTFOLIO_COOKIE_SECRET ||
    process.env.OPENAI_API_KEY ||
    "local-development-portfolio-secret"
  );
}

function signature(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

function signaturesMatch(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

function visitorIdFromCookie(value?: string) {
  if (!value) return null;
  const [id, providedSignature] = value.split(".");
  if (!id || !providedSignature) return null;
  return signaturesMatch(signature(id), providedSignature) ? id : null;
}

function signedVisitorCookie(id: string) {
  return `${id}.${signature(id)}`;
}

function utcDay(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

function secondsUntilNextUtcDay(now = new Date()) {
  const nextDay = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
  );
  return Math.max(60, Math.ceil((nextDay - now.getTime()) / 1000));
}

function cookieQuota(value: string | undefined, visitorId: string, day: string) {
  if (!value) return 0;
  const [cookieDay, rawCount, providedSignature] = value.split(".");
  const count = Number(rawCount);
  const signedValue = `${visitorId}:${cookieDay}:${rawCount}`;

  if (
    cookieDay !== day ||
    !Number.isInteger(count) ||
    count < 0 ||
    !providedSignature ||
    !signaturesMatch(signature(signedValue), providedSignature)
  ) {
    return 0;
  }

  return count;
}

function signedQuotaCookie(visitorId: string, day: string, count: number) {
  return `${day}.${count}.${signature(`${visitorId}:${day}:${count}`)}`;
}

function durableConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function redisCommands(commands: Array<Array<string | number>>) {
  const config = durableConfig();
  if (!config) throw new Error("Durable quota store is not configured.");

  const response = await fetch(`${config.url}/multi-exec`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Durable quota store request failed.");
  return (await response.json()) as Array<{ result?: number; error?: string }>;
}

async function durableReservation(visitorId: string, day: string) {
  const key = `portfolio-ai:${day}:${visitorId}`;
  const ttl = secondsUntilNextUtcDay();
  const result = await redisCommands([
    ["INCR", key],
    ["EXPIRE", key, ttl],
  ]);
  const count = Number(result[0]?.result);

  if (!Number.isInteger(count)) throw new Error("Invalid quota response.");

  if (count > DAILY_AI_LIMIT) {
    await redisCommands([["DECR", key]]).catch(() => undefined);
  }

  return {
    count,
    rollback: async () => {
      if (count <= DAILY_AI_LIMIT) {
        await redisCommands([["DECR", key]]).catch(() => undefined);
      }
    },
  };
}

export async function reserveAIQuota(
  request: NextRequest,
): Promise<QuotaReservation> {
  const existingVisitorId = visitorIdFromCookie(
    request.cookies.get(VISITOR_COOKIE)?.value,
  );
  const visitorId = existingVisitorId || randomUUID();
  const visitorCookie = signedVisitorCookie(visitorId);
  const day = utcDay();

  if (durableConfig()) {
    try {
      const reservation = await durableReservation(visitorId, day);
      return {
        allowed: reservation.count <= DAILY_AI_LIMIT,
        count: Math.min(reservation.count, DAILY_AI_LIMIT),
        remaining: Math.max(0, DAILY_AI_LIMIT - reservation.count),
        mode: "durable",
        visitorCookie,
        rollback: reservation.rollback,
      };
    } catch {
      // A signed cookie keeps the assistant usable if the durable store fails.
    }
  }

  const currentCount = cookieQuota(
    request.cookies.get(QUOTA_COOKIE)?.value,
    visitorId,
    day,
  );
  const nextCount = currentCount + 1;

  return {
    allowed: currentCount < DAILY_AI_LIMIT,
    count: Math.min(nextCount, DAILY_AI_LIMIT),
    remaining: Math.max(0, DAILY_AI_LIMIT - nextCount),
    mode: "signed-cookie",
    visitorCookie,
    quotaCookie: signedQuotaCookie(visitorId, day, nextCount),
    rollback: async () => undefined,
  };
}

function cookieSecurity(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-proto") === "https" ||
    request.nextUrl.protocol === "https:"
  );
}

export function applyQuotaHeaders(
  response: Response,
  request: NextRequest,
  reservation: QuotaReservation,
  commitQuota: boolean,
) {
  const secure = cookieSecurity(request) ? "; Secure" : "";
  response.headers.append(
    "Set-Cookie",
    `${VISITOR_COOKIE}=${reservation.visitorCookie}; Path=/; Max-Age=${ONE_YEAR}; HttpOnly; SameSite=Lax${secure}`,
  );

  if (commitQuota && reservation.quotaCookie) {
    response.headers.append(
      "Set-Cookie",
      `${QUOTA_COOKIE}=${reservation.quotaCookie}; Path=/; Max-Age=${secondsUntilNextUtcDay()}; HttpOnly; SameSite=Lax${secure}`,
    );
  }

  response.headers.set(
    "X-Portfolio-AI-Remaining",
    String(reservation.remaining),
  );
  response.headers.set("X-Portfolio-Quota-Mode", reservation.mode);
  return response;
}
