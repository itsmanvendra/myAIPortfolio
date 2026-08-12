import type { EducationEntry } from "@/lib/types";

/**
 * Phase 2 content slot. Keep entries out of the UI and future assistant context
 * until Manvendra has reviewed them and `verified` is true.
 */
export const education: EducationEntry[] = [
  {
    institution:
      "Institute of Infrastructure Technology Research and Management (IITRAM)",
    qualification: "Bachelor of Technology",
    field: "Electrical Engineering",
    start: "2019-08",
    end: "2023-05",
    highlights: ["CGPA: 7.92", "Ahmedabad, Gujarat"],
    verified: true,
  },
];

export const verifiedEducation = education.filter((entry) => entry.verified);
