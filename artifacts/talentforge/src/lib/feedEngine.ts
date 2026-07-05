export interface FeedReason {
  text: string;
  detail: string;
  icon: "eye" | "compare" | "bookmark" | "flame" | "zap" | "sparkles";
}

export interface FeedEntry<T> {
  candidate: T;
  score: number;
  reason: FeedReason;
}

interface FeedInputs {
  viewedIds: string[];
  pinnedIds: string[];
  shortlistedIds: string[];
}

function hashSeed(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export function buildFeed<
  T extends {
    id: string;
    name: string;
    domain: string;
    skills: string[];
    aiMatch: number;
    tier: string;
    liveSignal?: { type: string; label: string };
  }
>(candidates: T[], inputs: FeedInputs): FeedEntry<T>[] {
  const { viewedIds, pinnedIds, shortlistedIds } = inputs;

  const byId = new Map(candidates.map(c => [c.id, c]));
  const viewedCandidates = viewedIds.map(id => byId.get(id)).filter(Boolean) as T[];
  const pinnedCandidates = pinnedIds.map(id => byId.get(id)).filter(Boolean) as T[];
  const shortlistedCandidates = shortlistedIds.map(id => byId.get(id)).filter(Boolean) as T[];

  const viewedDomains = new Set(viewedCandidates.map(c => c.domain));
  const pinnedDomains = new Set(pinnedCandidates.map(c => c.domain));
  const shortlistedDomains = new Set(shortlistedCandidates.map(c => c.domain));

  const entries: FeedEntry<T>[] = candidates.map(candidate => {
    let score = candidate.aiMatch * 0.4;
    let bestReason: FeedReason | null = null;
    let bestReasonWeight = -1;

    // 1. Shared skill with something the recruiter recently viewed (highest signal, most "personal")
    for (const viewed of viewedCandidates) {
      if (viewed.id === candidate.id) continue;
      const sharedSkills = candidate.skills.filter(s => viewed.skills.includes(s));
      if (sharedSkills.length > 0) {
        const weight = 30 + sharedSkills.length * 6;
        score += weight;
        if (weight > bestReasonWeight) {
          bestReasonWeight = weight;
          bestReason = {
            text: `Because you viewed ${viewed.name.split(" ")[0]}`,
            detail: `You recently viewed ${viewed.name}, who also has ${sharedSkills[0]} experience — a skill this candidate shares.`,
            icon: "eye",
          };
        }
      }
    }

    // 2. Domain match with candidates the recruiter is actively comparing
    if (candidate.domain && pinnedDomains.has(candidate.domain) && !pinnedIds.includes(candidate.id)) {
      const weight = 26;
      score += weight;
      if (weight > bestReasonWeight) {
        bestReasonWeight = weight;
        bestReason = {
          text: `Similar to candidates you're comparing`,
          detail: `This candidate is in ${candidate.domain}, the same domain as candidates currently pinned in your comparison tray.`,
          icon: "compare",
        };
      }
    }

    // 3. Domain match with shortlisted candidates
    if (candidate.domain && shortlistedDomains.has(candidate.domain) && !shortlistedIds.includes(candidate.id)) {
      const weight = 20;
      score += weight;
      if (weight > bestReasonWeight) {
        bestReasonWeight = weight;
        bestReason = {
          text: `Matches candidates in your shortlists`,
          detail: `This candidate's domain (${candidate.domain}) matches candidates you've already saved to a shortlist.`,
          icon: "bookmark",
        };
      }
    }

    // 4. Trending / live signal
    if (candidate.liveSignal?.type === "hot") {
      const weight = 18;
      score += weight;
      if (weight > bestReasonWeight) {
        bestReasonWeight = weight;
        bestReason = {
          text: `Trending right now`,
          detail: candidate.liveSignal.label + " — high recruiter interest in the last few hours.",
          icon: "flame",
        };
      }
    } else if (candidate.liveSignal?.type === "searching") {
      const weight = 10;
      score += weight;
      if (weight > bestReasonWeight) {
        bestReasonWeight = weight;
        bestReason = {
          text: `Actively job-searching`,
          detail: `${candidate.liveSignal.label} — likely to respond quickly to an invite.`,
          icon: "sparkles",
        };
      }
    }

    // 5. Passive domain echo from view history (no shared skill, just domain)
    if (!bestReason && candidate.domain && viewedDomains.has(candidate.domain)) {
      const weight = 8;
      score += weight;
      bestReasonWeight = weight;
      bestReason = {
        text: `More in ${candidate.domain}`,
        detail: `You've been browsing ${candidate.domain} candidates, so we're surfacing more from that domain.`,
        icon: "eye",
      };
    }

    // 6. Fallback: pure AI match
    if (!bestReason) {
      bestReason = {
        text: `High AI match for your active project`,
        detail: `This candidate scores ${candidate.aiMatch}% match against your active project's requirements.`,
        icon: "zap",
      };
    }

    // Small deterministic jitter so the feed doesn't feel perfectly static/rigid
    score += (hashSeed(candidate.id) % 7) * 0.5;

    return { candidate, score, reason: bestReason };
  });

  return entries.sort((a, b) => b.score - a.score);
}
