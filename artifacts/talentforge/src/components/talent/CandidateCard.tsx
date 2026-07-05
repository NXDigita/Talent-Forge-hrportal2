import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, Award, Zap, GitCompareArrows, Check, Bookmark, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCompare } from "@/context/CompareContext";
import { useShortlist } from "@/context/ShortlistContext";
import { useActivity } from "@/context/ActivityContext";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { LiveSignalDot } from "@/components/talent/LiveSignal";

function SaveToListDropdown({ candidate, onClose }: { candidate: any; onClose: () => void }) {
  const { shortlists, addToShortlist, removeFromShortlist, isInShortlist } = useShortlist();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const toggle = (shortlistId: string, listName: string) => {
    if (isInShortlist(shortlistId, candidate.id)) {
      removeFromShortlist(shortlistId, candidate.id);
      toast(`Removed from "${listName}"`, { icon: "📋" });
    } else {
      addToShortlist(shortlistId, candidate.id);
      toast.success(`Saved to "${listName}"`);
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -4 }}
      transition={{ duration: 0.15 }}
      className="absolute right-0 top-full mt-1.5 w-56 bg-white border border-border rounded-xl shadow-xl z-50 overflow-hidden"
    >
      <div className="px-3 py-2 border-b border-border bg-gray-50/60">
        <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Save to List</p>
      </div>
      <div className="py-1 max-h-48 overflow-y-auto">
        {shortlists.length === 0 ? (
          <p className="px-3 py-3 text-xs text-muted-foreground text-center">No lists yet. Create one below.</p>
        ) : (
          shortlists.map(list => {
            const saved = isInShortlist(list.id, candidate.id);
            return (
              <button
                key={list.id}
                onClick={() => toggle(list.id, list.name)}
                className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-gray-50 transition-colors text-left"
              >
                <span className="text-base shrink-0">{list.emoji}</span>
                <span className="flex-1 text-sm font-medium text-foreground truncate">{list.name}</span>
                <div className={cn(
                  "w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors",
                  saved ? "border-primary bg-primary" : "border-gray-300"
                )}>
                  {saved && <Check className="w-2.5 h-2.5 text-white" />}
                </div>
              </button>
            );
          })
        )}
      </div>
      <div className="border-t border-border">
        <Link href="/shortlists">
          <button
            onClick={onClose}
            className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-primary hover:bg-blue-50 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Manage lists
          </button>
        </Link>
      </div>
    </motion.div>
  );
}

export function CandidateCard({ candidate }: { candidate: any }) {
  const { toggle, isPinned, canPin } = useCompare();
  const { getShortlistsForCandidate } = useShortlist();
  const { recordView, recordInvite } = useActivity();
  const pinned = isPinned(candidate.id);
  const savedLists = getShortlistsForCandidate(candidate.id);
  const isSaved = savedLists.length > 0;
  const [showSaveMenu, setShowSaveMenu] = useState(false);

  const handlePin = () => {
    if (!pinned && !canPin) {
      toast.error("You can compare up to 3 candidates at once.");
      return;
    }
    toggle(candidate);
    if (!pinned) toast.success(`${candidate.name.split(" ")[0]} added to compare`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "bg-card border rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col h-full",
        pinned
          ? "border-primary ring-2 ring-primary/20 shadow-md"
          : "border-border hover:border-primary/50"
      )}
    >
      {pinned && (
        <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 border-b border-primary/20">
          <Check className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-bold text-primary">Added to comparison</span>
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-primary flex items-center justify-center font-bold text-lg border border-blue-200 shadow-sm">
              {candidate.avatar}
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg leading-tight">{candidate.name}</h3>
              <p className="text-sm text-muted-foreground">{candidate.location}</p>
              {candidate.liveSignal && (
                <LiveSignalDot
                  type={candidate.liveSignal.type}
                  label={candidate.liveSignal.label}
                  className="mt-1.5"
                />
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex items-end gap-1 text-[#7C3AED] font-mono">
              <span className="text-2xl font-bold leading-none">{candidate.tfes}</span>
              <span className="text-xs font-medium text-muted-foreground leading-snug">/100</span>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700">
              {candidate.tier}
            </span>
            {/* Save to list bookmark */}
            <div className="relative">
              <button
                onClick={() => setShowSaveMenu(v => !v)}
                title={isSaved ? `In ${savedLists.length} list${savedLists.length > 1 ? "s" : ""}` : "Save to list"}
                className={cn(
                  "flex items-center gap-1 px-1.5 py-1 rounded-md border text-[10px] font-bold transition-all",
                  isSaved
                    ? "bg-amber-50 border-amber-200 text-amber-700"
                    : "bg-white border-gray-200 text-muted-foreground hover:border-amber-200 hover:text-amber-600 hover:bg-amber-50"
                )}
                data-testid={`save-to-list-${candidate.id}`}
              >
                <Bookmark className={cn("w-3 h-3", isSaved ? "fill-amber-500 text-amber-500" : "")} />
                {isSaved ? savedLists.length : "Save"}
              </button>
              <AnimatePresence>
                {showSaveMenu && (
                  <SaveToListDropdown candidate={candidate} onClose={() => setShowSaveMenu(false)} />
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-1">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
            {candidate.domain}
          </span>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-teal-50 border border-teal-100">
            <Zap className="w-3.5 h-3.5 text-teal-600" />
            <span className="text-xs font-bold text-teal-700">Match: {candidate.aiMatch}%</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-2">
          {candidate.skills.map((skill: string) => (
            <span key={skill} className="px-2 py-1 bg-gray-50 border border-gray-200 text-gray-700 rounded text-xs font-medium">
              {skill}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2 py-3 border-y border-gray-100 mt-2">
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{candidate.simsRun}</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase text-center">Sims</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{candidate.projects}</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase text-center">Projects</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{candidate.badges}</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase text-center">Badges</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-amber-600">{candidate.rating}★</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase text-center">Rating</span>
          </div>
        </div>

        <div className="space-y-2 mt-1">
          <div className="flex items-center gap-2 text-sm text-green-700 font-mono bg-green-50/50 p-1.5 rounded">
            <Award className="w-4 h-4 text-green-600" />
            <span className="font-semibold">₹{(candidate.earned).toLocaleString()}</span>
            <span className="text-xs font-sans text-green-600 font-medium ml-1">earned on platform</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
            <CheckCircle2 className="w-4 h-4 text-green-500" />
            <span>{candidate.badges} blockchain credentials · Polygon PoS ✓</span>
          </div>
        </div>
      </div>

      {/* Compare toggle */}
      <div className="px-4 pt-2 pb-1">
        <button
          onClick={handlePin}
          disabled={!pinned && !canPin}
          className={cn(
            "w-full flex items-center justify-center gap-2 h-8 rounded-md text-xs font-semibold border transition-all",
            pinned
              ? "bg-primary/5 border-primary/30 text-primary hover:bg-red-50 hover:text-red-600 hover:border-red-200"
              : canPin
                ? "bg-gray-50 border-gray-200 text-muted-foreground hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                : "bg-gray-50 border-gray-200 text-gray-300 cursor-not-allowed"
          )}
          data-testid={`compare-pin-${candidate.id}`}
        >
          <GitCompareArrows className="w-3.5 h-3.5" />
          {pinned ? "Remove from Compare" : canPin ? "Add to Compare" : "Compare full (3/3)"}
        </button>
      </div>

      <div className="p-4 pt-2 bg-gray-50/80 border-t border-border flex gap-3">
        <Link href={`/candidate/${candidate.id}`} className="flex-1" onClick={() => recordView(candidate.id)}>
          <Button variant="outline" className="w-full bg-white font-semibold" data-testid={`button-view-journey-${candidate.id}`}>
            View Journey
          </Button>
        </Link>
        <Link href={`/messages?compose=${candidate.id}`} className="flex-1" onClick={() => recordInvite(candidate.id)}>
          <Button className="w-full font-semibold shadow-sm" data-testid={`button-invite-${candidate.id}`}>
            Invite to Project
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
