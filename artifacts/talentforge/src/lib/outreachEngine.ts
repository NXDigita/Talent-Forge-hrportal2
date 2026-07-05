export function generateOutreachDraft(candidate: {
  name: string;
  domain: string;
  skills: string[];
  aiMatch: number;
  liveSignal?: { type: string; label: string };
}): string {
  const firstName = candidate.name.split(" ")[0];
  const topSkill = candidate.skills[0] ?? candidate.domain;

  const urgencyLine =
    candidate.liveSignal?.type === "hot"
      ? " I noticed a few other teams are looking at your profile right now, so I wanted to reach out before you're booked up."
      : candidate.liveSignal?.type === "searching"
      ? " Saw you're actively exploring new projects right now — great timing."
      : "";

  return `Hi ${firstName}, your ${topSkill} experience is a ${candidate.aiMatch}% match for a project we're hiring for in ${candidate.domain}.${urgencyLine} Would you be open to a quick chat about it?`;
}
