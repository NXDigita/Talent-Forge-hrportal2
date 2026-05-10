import { createContext, useContext, useState, ReactNode } from "react";

export type ShortlistColor =
  | "#2563EB" | "#7C3AED" | "#0891B2" | "#16A34A"
  | "#D97706" | "#E11D48" | "#4F46E5" | "#DB2777";

export interface Shortlist {
  id: string;
  name: string;
  color: ShortlistColor;
  emoji: string;
  candidateIds: string[];
  createdAt: string;
}

interface ShortlistContextValue {
  shortlists: Shortlist[];
  createShortlist: (name: string, color: ShortlistColor, emoji: string) => Shortlist;
  deleteShortlist: (id: string) => void;
  addToShortlist: (shortlistId: string, candidateId: string) => void;
  removeFromShortlist: (shortlistId: string, candidateId: string) => void;
  isInShortlist: (shortlistId: string, candidateId: string) => boolean;
  getShortlistsForCandidate: (candidateId: string) => Shortlist[];
  totalCandidates: number;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

const INITIAL_SHORTLISTS: Shortlist[] = [
  {
    id: "sl-1",
    name: "Q1 ECE Hires",
    color: "#2563EB",
    emoji: "🔌",
    candidateIds: ["arjun-k", "deepa-k"],
    createdAt: "Jan 15, 2025",
  },
  {
    id: "sl-2",
    name: "Embedded Experts",
    color: "#7C3AED",
    emoji: "⚙️",
    candidateIds: ["arjun-k", "vikram-r"],
    createdAt: "Jan 20, 2025",
  },
  {
    id: "sl-3",
    name: "Data Science Pipeline",
    color: "#0891B2",
    emoji: "📊",
    candidateIds: ["priya-s", "kavya-m"],
    createdAt: "Feb 2, 2025",
  },
];

export function ShortlistProvider({ children }: { children: ReactNode }) {
  const [shortlists, setShortlists] = useState<Shortlist[]>(INITIAL_SHORTLISTS);

  const createShortlist = (name: string, color: ShortlistColor, emoji: string): Shortlist => {
    const newList: Shortlist = {
      id: `sl-${Date.now()}`,
      name,
      color,
      emoji,
      candidateIds: [],
      createdAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    };
    setShortlists(prev => [...prev, newList]);
    return newList;
  };

  const deleteShortlist = (id: string) => {
    setShortlists(prev => prev.filter(s => s.id !== id));
  };

  const addToShortlist = (shortlistId: string, candidateId: string) => {
    setShortlists(prev =>
      prev.map(s =>
        s.id === shortlistId && !s.candidateIds.includes(candidateId)
          ? { ...s, candidateIds: [...s.candidateIds, candidateId] }
          : s
      )
    );
  };

  const removeFromShortlist = (shortlistId: string, candidateId: string) => {
    setShortlists(prev =>
      prev.map(s =>
        s.id === shortlistId
          ? { ...s, candidateIds: s.candidateIds.filter(id => id !== candidateId) }
          : s
      )
    );
  };

  const isInShortlist = (shortlistId: string, candidateId: string) =>
    shortlists.find(s => s.id === shortlistId)?.candidateIds.includes(candidateId) ?? false;

  const getShortlistsForCandidate = (candidateId: string) =>
    shortlists.filter(s => s.candidateIds.includes(candidateId));

  const totalCandidates = new Set(shortlists.flatMap(s => s.candidateIds)).size;

  return (
    <ShortlistContext.Provider value={{
      shortlists, createShortlist, deleteShortlist,
      addToShortlist, removeFromShortlist, isInShortlist,
      getShortlistsForCandidate, totalCandidates,
    }}>
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  const ctx = useContext(ShortlistContext);
  if (!ctx) throw new Error("useShortlist must be used within ShortlistProvider");
  return ctx;
}
