import { createContext, useContext, useState, ReactNode } from "react";

type Candidate = {
  id: string;
  name: string;
  avatar: string;
  tfes: number;
  tier: string;
  domain: string;
  aiMatch: number;
  skills: string[];
  simsRun: number;
  projects: number;
  badges: number;
  rating: number;
  earned: number;
  responseRate: number;
  location: string;
  scoreBreakdown: {
    technical: number;
    domain: number;
    problemSolving: number;
    communication: number;
    collaboration: number;
    consistency: number;
  };
};

type CompareContextValue = {
  pinned: Candidate[];
  toggle: (candidate: Candidate) => void;
  remove: (id: string) => void;
  clear: () => void;
  isPinned: (id: string) => boolean;
  canPin: boolean;
};

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [pinned, setPinned] = useState<Candidate[]>([]);

  const toggle = (candidate: Candidate) => {
    setPinned(prev => {
      const exists = prev.find(c => c.id === candidate.id);
      if (exists) return prev.filter(c => c.id !== candidate.id);
      if (prev.length >= 3) return prev;
      return [...prev, candidate];
    });
  };

  const remove = (id: string) => setPinned(prev => prev.filter(c => c.id !== id));
  const clear = () => setPinned([]);
  const isPinned = (id: string) => pinned.some(c => c.id === id);
  const canPin = pinned.length < 3;

  return (
    <CompareContext.Provider value={{ pinned, toggle, remove, clear, isPinned, canPin }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}
