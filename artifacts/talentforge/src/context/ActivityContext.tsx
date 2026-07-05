import { createContext, useContext, useState, ReactNode } from "react";
import { useStreak } from "@/context/StreakContext";

interface ActivityContextValue {
  viewedIds: string[];
  invitedIds: string[];
  recordView: (candidateId: string) => void;
  recordInvite: (candidateId: string) => void;
}

const ActivityContext = createContext<ActivityContextValue | null>(null);

export function ActivityProvider({ children }: { children: ReactNode }) {
  const [viewedIds, setViewedIds] = useState<string[]>([]);
  const [invitedIds, setInvitedIds] = useState<string[]>([]);
  const { recordActivity } = useStreak();

  const recordView = (candidateId: string) => {
    setViewedIds(prev => {
      const withoutId = prev.filter(id => id !== candidateId);
      return [candidateId, ...withoutId].slice(0, 20);
    });
    recordActivity();
  };

  const recordInvite = (candidateId: string) => {
    setInvitedIds(prev => (prev.includes(candidateId) ? prev : [candidateId, ...prev]));
    recordActivity();
  };

  return (
    <ActivityContext.Provider value={{ viewedIds, invitedIds, recordView, recordInvite }}>
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  const ctx = useContext(ActivityContext);
  if (!ctx) throw new Error("useActivity must be used within ActivityProvider");
  return ctx;
}
