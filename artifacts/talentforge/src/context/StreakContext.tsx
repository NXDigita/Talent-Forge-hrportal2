import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import toast from "react-hot-toast";
import { loadStreak, recordStreakAction, getStreakMilestoneLabel } from "@/lib/streakEngine";

interface StreakContextValue {
  streak: number;
  todayActions: number;
  recordActivity: () => void;
}

const StreakContext = createContext<StreakContextValue | null>(null);

export function StreakProvider({ children }: { children: ReactNode }) {
  const [streak, setStreak] = useState(0);
  const [todayActions, setTodayActions] = useState(0);

  useEffect(() => {
    const state = loadStreak();
    setStreak(state.streak);
    setTodayActions(state.todayActions);

    if (state.justIncremented) {
      const milestone = getStreakMilestoneLabel(state.streak);
      toast.success(
        milestone
          ? `🔥 ${state.streak}-day hiring streak — ${milestone}!`
          : `🔥 ${state.streak}-day hiring streak! Keep it going.`,
        { duration: 4000 }
      );
    }
  }, []);

  const recordActivity = () => {
    const state = recordStreakAction();
    setStreak(state.streak);
    setTodayActions(state.todayActions);
  };

  return (
    <StreakContext.Provider value={{ streak, todayActions, recordActivity }}>
      {children}
    </StreakContext.Provider>
  );
}

export function useStreak() {
  const ctx = useContext(StreakContext);
  if (!ctx) throw new Error("useStreak must be used within StreakProvider");
  return ctx;
}
