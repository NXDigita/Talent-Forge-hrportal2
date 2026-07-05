const STREAK_KEY = "tf-hiring-streak";
const LAST_ACTIVE_KEY = "tf-hiring-streak-last-active";
const TODAY_ACTIONS_KEY = "tf-hiring-streak-today-actions";

const DAY_MS = 24 * 60 * 60 * 1000;

function todayStamp(): string {
  return new Date().toDateString();
}

function daysBetween(a: string, b: string): number {
  const diff = new Date(b).getTime() - new Date(a).getTime();
  return Math.round(diff / DAY_MS);
}

export interface StreakState {
  streak: number;
  todayActions: number;
  justIncremented: boolean;
}

export function loadStreak(): StreakState {
  const today = todayStamp();
  const lastActive = localStorage.getItem(LAST_ACTIVE_KEY);
  let streak = parseInt(localStorage.getItem(STREAK_KEY) || "0", 10);
  let todayActions = parseInt(localStorage.getItem(TODAY_ACTIONS_KEY) || "0", 10);

  if (!lastActive) {
    streak = 4;
    localStorage.setItem(LAST_ACTIVE_KEY, new Date(Date.now() - DAY_MS).toDateString());
    localStorage.setItem(STREAK_KEY, String(streak));
    todayActions = 0;
    localStorage.setItem(TODAY_ACTIONS_KEY, "0");
    return { streak, todayActions, justIncremented: false };
  }

  if (lastActive === today) {
    return { streak, todayActions, justIncremented: false };
  }

  const gap = daysBetween(lastActive, today);
  if (gap === 1) {
    streak += 1;
  } else if (gap > 1) {
    streak = 1;
  }

  localStorage.setItem(STREAK_KEY, String(streak));
  localStorage.setItem(LAST_ACTIVE_KEY, today);
  localStorage.setItem(TODAY_ACTIONS_KEY, "0");
  return { streak, todayActions: 0, justIncremented: true };
}

export function recordStreakAction(): StreakState {
  const today = todayStamp();
  let streak = parseInt(localStorage.getItem(STREAK_KEY) || "1", 10);
  let todayActions = parseInt(localStorage.getItem(TODAY_ACTIONS_KEY) || "0", 10);

  localStorage.setItem(LAST_ACTIVE_KEY, today);
  todayActions += 1;
  localStorage.setItem(TODAY_ACTIONS_KEY, String(todayActions));

  return { streak, todayActions, justIncremented: false };
}

export function getStreakMilestoneLabel(streak: number): string | null {
  if (streak > 0 && streak % 7 === 0) return "week-long streak";
  if (streak > 0 && streak % 30 === 0) return "month-long streak";
  return null;
}
