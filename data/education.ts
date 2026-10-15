import type { EducationEntry } from "@/lib/types";

/**
 * Education, most recent first. The first entry is featured.
 *
 * Use results exactly as they appear on your certificates — or set a field to
 * `null` to omit it.
 */
export const education: EducationEntry[] = [
  {
    id: "bsc-cse",
    qualification: "Bachelor of Science (BSc)",
    field: "Computer Science and Engineering (CSE)",
    // \u00A0 (non-breaking space) keeps "Khulna, Bangladesh" together when the line wraps.
    institution: "North Western University, Khulna,\u00A0Bangladesh",
    period: { start: "2023", end: null }, // end: null → "Present"
    result: "CGPA 3.75+ (current)",
    status: "ongoing",
    highlights: [], // e.g. ["Data Structures", "Database Systems", "Web Engineering"]
  },
  {
    id: "hsc",
    qualification: "Higher Secondary Certificate (HSC)",
    field: "Science",
    institution: "Satkhira Govt College",
    period: { start: "2020", end: "2021" },
    result: "GPA 5.00",
    status: "completed",
  },
  {
    id: "ssc",
    qualification: "Secondary School Certificate (SSC)",
    field: "Science",
    institution: "Satkhira Police Line School",
    period: { start: "2018", end: "2019" },
    result: "GPA 5.00",
    status: "completed",
  },
];
