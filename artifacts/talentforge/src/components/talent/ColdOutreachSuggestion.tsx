import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Sparkles, Send, Pencil, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateOutreachDraft } from "@/lib/outreachEngine";
import { useActivity } from "@/context/ActivityContext";
import toast from "react-hot-toast";

export function ColdOutreachSuggestion({ candidate }: { candidate: any }) {
  const [, navigate] = useLocation();
  const { recordInvite } = useActivity();
  const [dismissed, setDismissed] = useState(false);
  const [draft, setDraft] = useState(() => generateOutreachDraft(candidate));
  const [editing, setEditing] = useState(false);

  if (dismissed) return null;

  const send = () => {
    recordInvite(candidate.id);
    toast.success(`Invite drafted for ${candidate.name.split(" ")[0]} — opening conversation`);
    navigate(`/messages?compose=${candidate.id}&draft=${encodeURIComponent(draft)}`);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-3 rounded-lg border border-blue-200 bg-blue-50/60 dark:bg-blue-950/20 dark:border-blue-900/50 p-3 overflow-hidden"
        data-testid={`cold-outreach-${candidate.id}`}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-400">
            <Sparkles className="w-3.5 h-3.5" />
            Suggested outreach — before they get snapped up
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 shrink-0"
            data-testid={`dismiss-outreach-${candidate.id}`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {editing ? (
          <textarea
            value={draft}
            onChange={e => setDraft(e.target.value)}
            className="w-full text-sm text-foreground bg-white dark:bg-gray-900 border border-blue-200 dark:border-blue-900/50 rounded-md p-2 resize-none focus:ring-2 focus:ring-primary/20 outline-none"
            rows={3}
            autoFocus
          />
        ) : (
          <p className="text-sm text-foreground/90 leading-snug italic">"{draft}"</p>
        )}

        <div className="flex items-center gap-2 mt-2.5">
          <Button size="sm" className="h-7 text-xs font-semibold gap-1.5" onClick={send} data-testid={`send-outreach-${candidate.id}`}>
            <Send className="w-3 h-3" />
            Send Invite
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-xs font-semibold gap-1.5 bg-white"
            onClick={() => setEditing(v => !v)}
            data-testid={`edit-outreach-${candidate.id}`}
          >
            <Pencil className="w-3 h-3" />
            {editing ? "Done" : "Edit"}
          </Button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
