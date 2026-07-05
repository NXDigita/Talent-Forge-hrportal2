import type { mockCandidates } from "@/data/mockData";

export interface ActiveProject {
  id: string;
  title: string;
  budget: number;
  domain: string;
  requiredSkills: string[];
}

export const activeProject: ActiveProject = {
  id: "p1",
  title: "ESP32 IoT Dashboard for Factory Floor",
  budget: 22000,
  domain: "ECE",
  requiredSkills: ["STM32", "FreeRTOS", "C Embedded", "IoT", "ESP32"],
};

export interface ProjectMatch {
  candidate: (typeof mockCandidates)[number];
  matchScore: number;
  tfesWeight: number;
  skillOverlapWeight: number;
  domainWeight: number;
  matchedSkills: string[];
}

export function computeProjectMatches(
  candidates: typeof mockCandidates,
  project: ActiveProject
): ProjectMatch[] {
  return candidates
    .map(candidate => {
      const matchedSkills = candidate.skills.filter(skill =>
        project.requiredSkills.some(
          req => req.toLowerCase() === skill.toLowerCase() || skill.toLowerCase().includes(req.toLowerCase()) || req.toLowerCase().includes(skill.toLowerCase())
        )
      );
      const skillOverlapRatio = matchedSkills.length / project.requiredSkills.length;
      const domainMatch = candidate.domain === project.domain ? 1 : candidate.domain === "Embedded" ? 0.6 : 0;

      const tfesWeight = candidate.tfes * 0.5;
      const skillOverlapWeight = skillOverlapRatio * 100 * 0.35;
      const domainWeight = domainMatch * 100 * 0.15;

      const matchScore = Math.round(tfesWeight + skillOverlapWeight + domainWeight);

      return {
        candidate,
        matchScore: Math.min(matchScore, 99),
        tfesWeight: Math.round(tfesWeight),
        skillOverlapWeight: Math.round(skillOverlapWeight),
        domainWeight: Math.round(domainWeight),
        matchedSkills,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}
