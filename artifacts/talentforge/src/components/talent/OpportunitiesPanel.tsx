import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockCandidates } from "@/data/mockData";
import { useShortlist } from "@/context/ShortlistContext";
import { useActivity } from "@/context/ActivityContext";
import { generateOutreachDraft } from "@/lib/outreachEngine";
import toast from "react-hot-toast";

export function OpportunitiesPanel() {
  const { shortlists } = useShortlist();
  const { invitedIds, recordInvite } = useActivity();
  const [sentIds, setSentIds] = useState<string[]>([]);
  const [, navigate] = useLocation();

  const shortlistedIds = Array.from(new Set(shortlists.flatMap(s => s.candidateIds)));
  const opportunities = shortlistedIds
    .filter(id => !invitedIds.includes(id) && !sentIds.includes(id))
    .map(id => mockCandidates.find(c => c.id === id))
    .filter((c): c is (typeof mockCandidates)[number] => Boolean(c));

  if (opportunities.length === 0) return null;

  const quickInvite = (candidate: (typeof mockCandidates)[number]) => {
    const draft = generateOutreachDraft(candidate);
    recordInvite(candidate.id);
    setSentIds(prev => [...prev, candidate.id]);
    toast.success(`Invite drafted for ${candidate.name.split(" ")[0]} — opening conversation`);
    navigate(`/messages?compose=${candidate.id}&draft=${encodeURIComponent(draft)}`);
  };

  return (
    <div className="bg-white border border-border rounded-xl p-6 shadow-sm" data-testid="opportunities-panel">
      <div className="flex items-start justify-between mb-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
            <Target className="w-4 h-4 text-amber-600" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">Close the gap: Shortlisted, not yet invited</h3>
            <p className="text-xs text-muted-foreground">
              {opportunities.length} candidate{opportunities.length !== 1 ? "s" : ""} sitting in your shortlists with no invite sent
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 divide-y divide-border">
        <AnimatePresence initial={false}>
          {opportunities.map(c => (
            <motion.div
              key={c.id}
              initial={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 py-3"
              data-testid={`opportunity-row-${c.id}`}
            >
              <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                {c.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{c.name}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {c.domain} · {c.tier} · Match {c.aiMatch}%
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs font-semibold gap-1.5 shrink-0"
                onClick={() => navigate(`/candidate/${c.id}`)}
                data-testid={`view-opportunity-${c.id}`}
              >
                View <ArrowRight className="w-3 h-3" />
              </Button>
              <Button
                size="sm"
                className="h-8 text-xs font-semibold gap-1.5 shrink-0"
                onClick={() => quickInvite(c)}
                data-testid={`invite-opportunity-${c.id}`}
              >
                <Send className="w-3 h-3" /> Invite
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
