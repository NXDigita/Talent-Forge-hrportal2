import { useMemo } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap, Send, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockCandidates } from "@/data/mockData";
import { activeProject, computeProjectMatches } from "@/lib/aiMatchEngine";
import { generateOutreachDraft } from "@/lib/outreachEngine";
import { useActivity } from "@/context/ActivityContext";
import toast from "react-hot-toast";

export function AIMatchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [, navigate] = useLocation();
  const { recordInvite } = useActivity();

  const matches = useMemo(
    () => computeProjectMatches(mockCandidates, activeProject).slice(0, 5),
    []
  );

  if (!open) return null;

  const invite = (candidate: (typeof mockCandidates)[number]) => {
    const draft = generateOutreachDraft(candidate);
    recordInvite(candidate.id);
    toast.success(`Invite drafted for ${candidate.name.split(" ")[0]} — opening conversation`);
    onClose();
    navigate(`/messages?compose=${candidate.id}&draft=${encodeURIComponent(draft)}`);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
        data-testid="ai-match-modal-overlay"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col"
          data-testid="ai-match-modal"
        >
          <div className="flex items-start justify-between px-6 py-5 border-b border-border shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5 text-blue-600 fill-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">AI Match Results</h2>
                <p className="text-xs text-muted-foreground">
                  {activeProject.title} · Budget ₹{activeProject.budget.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              data-testid="button-close-ai-match"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          <div className="px-6 py-3 bg-blue-50/60 border-b border-blue-100 shrink-0">
            <p className="text-xs text-blue-800 leading-relaxed">
              Match score blends <span className="font-semibold">TFES score (50%)</span>,{" "}
              <span className="font-semibold">required-skill overlap (35%)</span>, and{" "}
              <span className="font-semibold">domain fit (15%)</span> against this project's needs:{" "}
              {activeProject.requiredSkills.join(", ")}.
            </p>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-border">
            {matches.map(({ candidate, matchScore, tfesWeight, skillOverlapWeight, domainWeight, matchedSkills }, idx) => (
              <div key={candidate.id} className="py-4 flex items-start gap-4" data-testid={`ai-match-row-${candidate.id}`}>
                <div className="w-10 h-10 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                  {candidate.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-foreground">{idx + 1}. {candidate.name}</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-100 text-purple-700">
                      {candidate.tier}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#7C3AED]">TFES {candidate.tfes}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{candidate.domain} · {candidate.location}</p>

                  <div className="flex items-center gap-3 mt-2 text-[11px] text-muted-foreground">
                    <span>TFES <span className="font-semibold text-foreground">+{tfesWeight}</span></span>
                    <span>Skills <span className="font-semibold text-foreground">+{skillOverlapWeight}</span></span>
                    <span>Domain <span className="font-semibold text-foreground">+{domainWeight}</span></span>
                  </div>

                  {matchedSkills.length > 0 && (
                    <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                      {matchedSkills.map(skill => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-green-50 text-green-700 text-[10px] font-semibold"
                        >
                          <CheckCircle2 className="w-2.5 h-2.5" /> {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="text-2xl font-bold text-blue-600">{matchScore}%</span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs font-semibold gap-1"
                      onClick={() => { onClose(); navigate(`/candidate/${candidate.id}`); }}
                      data-testid={`view-ai-match-${candidate.id}`}
                    >
                      View <ArrowRight className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      className="h-7 text-xs font-semibold gap-1"
                      onClick={() => invite(candidate)}
                      data-testid={`invite-ai-match-${candidate.id}`}
                    >
                      <Send className="w-3 h-3" /> Invite
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
