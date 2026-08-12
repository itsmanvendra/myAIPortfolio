import type { EngineeringDecision } from "@/lib/types";

/**
 * Concrete technical decisions that can support the Engineering Evidence
 * section. Add only decisions Manvendra personally participated in.
 */
export const engineeringDecisions: EngineeringDecision[] = [];

export const publicVerifiedEngineeringDecisions = engineeringDecisions.filter(
  (decision) => decision.verified && decision.visibility === "public",
);
