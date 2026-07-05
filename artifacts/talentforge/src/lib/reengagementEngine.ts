import type { MessageThread } from "@/data/mockData";

function daysSince(lastTime: string): number {
  const t = lastTime.toLowerCase();
  if (t.includes("min ago") || t.includes("just now") || t.includes("hr")) return 0;
  if (t.includes("yesterday")) return 1;
  const match = t.match(/(\d+)\s*days?\s*ago/);
  if (match) return parseInt(match[1], 10);
  return 0;
}

export interface QuietThread {
  thread: MessageThread;
  daysQuiet: number;
}

export function getQuietThreads(threads: MessageThread[], minDays = 2): QuietThread[] {
  return threads
    .filter(t => (t.status === "pending" || t.status === "active"))
    .filter(t => {
      const lastMsg = t.messages[t.messages.length - 1];
      return lastMsg?.senderId === "hr";
    })
    .map(t => ({ thread: t, daysQuiet: daysSince(t.lastTime) }))
    .filter(({ daysQuiet }) => daysQuiet >= minDays)
    .sort((a, b) => b.daysQuiet - a.daysQuiet);
}

export function generateFollowUpNudge(thread: MessageThread): string {
  const firstName = thread.candidateName.split(" ")[0];
  return `Hi ${firstName}, just following up on "${thread.projectName}" — wanted to check if you had any questions or if you're still interested. Happy to hop on a quick call if that's easier!`;
}
