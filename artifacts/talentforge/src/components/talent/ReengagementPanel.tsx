import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockThreads } from "@/data/mockData";
import { getQuietThreads, generateFollowUpNudge } from "@/lib/reengagementEngine";
import toast from "react-hot-toast";

export function ReengagementPanel() {
  const [nudgedIds, setNudgedIds] = useState<string[]>([]);
  const [, navigate] = useLocation();

  const quiet = getQuietThreads(mockThreads).filter(({ thread }) => !nudgedIds.includes(thread.id));

  if (quiet.length === 0) return null;

  const sendNudge = (threadId: string, candidateId: string, candidateName: string) => {
    const thread = mockThreads.find(t => t.id === threadId);
    if (!thread) return;
    const nudge = generateFollowUpNudge(thread);
    setNudgedIds(prev => [...prev, threadId]);
    toast.success(`Follow-up drafted for ${candidateName.split(" ")[0]} — opening conversation`);
    navigate(`/messages?compose=${candidateId}&draft=${encodeURIComponent(nudge)}`);
  };

  return (
    <div className="bg-white border border-amber-200 rounded-xl p-5 shadow-sm" data-testid="reengagement-panel">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
          <Clock className="w-4 h-4 text-amber-600" />
        </div>
        <div>
          <h3 className="font-bold text-foreground">Gone quiet — nudge before they slip away</h3>
          <p className="text-xs text-muted-foreground">
            {quiet.length} candidate{quiet.length !== 1 ? "s" : ""} you invited haven't replied in a few days
          </p>
        </div>
      </div>

      <div className="mt-3 divide-y divide-border">
        <AnimatePresence initial={false}>
          {quiet.map(({ thread, daysQuiet }) => (
            <motion.div
              key={thread.id}
              initial={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 py-3"
              data-testid={`quiet-row-${thread.id}`}
            >
              <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0">
                {thread.candidateAvatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{thread.candidateName}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {thread.projectName} · Quiet for {daysQuiet} day{daysQuiet !== 1 ? "s" : ""}
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs font-semibold gap-1.5 shrink-0"
                onClick={() => navigate(`/messages?compose=${thread.candidateId}`)}
                data-testid={`view-thread-${thread.id}`}
              >
                View <ArrowRight className="w-3 h-3" />
              </Button>
              <Button
                size="sm"
                className="h-8 text-xs font-semibold gap-1.5 shrink-0 bg-amber-600 hover:bg-amber-700"
                onClick={() => sendNudge(thread.id, thread.candidateId, thread.candidateName)}
                data-testid={`nudge-thread-${thread.id}`}
              >
                <Send className="w-3 h-3" /> Follow Up
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
