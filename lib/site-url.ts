const LOCAL_URL = "http://localhost:3000";

function withProtocol(value: string) {
  return value.startsWith("http://") || value.startsWith("https://")
    ? value
    : `https://${value}`;
}

/**
 * SITE_URL becomes the permanent canonical after a custom domain is chosen.
 * Vercel's generated URL keeps metadata valid for the first deployment.
 */
export function getSiteUrl() {
  const configuredUrl =
    process.env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  return new URL(configuredUrl ? withProtocol(configuredUrl) : LOCAL_URL);
}
