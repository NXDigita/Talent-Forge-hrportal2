import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, GitCompareArrows, Bookmark, Flame, Zap, Sparkles, Info } from "lucide-react";
import type { FeedReason } from "@/lib/feedEngine";
import { cn } from "@/lib/utils";

const ICONS: Record<FeedReason["icon"], typeof Eye> = {
  eye: Eye,
  compare: GitCompareArrows,
  bookmark: Bookmark,
  flame: Flame,
  zap: Zap,
  sparkles: Sparkles,
};

const COLORS: Record<FeedReason["icon"], string> = {
  eye: "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/30 dark:border-blue-900/50 dark:text-blue-400",
  compare: "bg-purple-50 border-purple-200 text-purple-700 dark:bg-purple-950/30 dark:border-purple-900/50 dark:text-purple-400",
  bookmark: "bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/30 dark:border-amber-900/50 dark:text-amber-400",
  flame: "bg-red-50 border-red-200 text-red-700 dark:bg-red-950/30 dark:border-red-900/50 dark:text-red-400",
  zap: "bg-teal-50 border-teal-200 text-teal-700 dark:bg-teal-950/30 dark:border-teal-900/50 dark:text-teal-400",
  sparkles: "bg-green-50 border-green-200 text-green-700 dark:bg-green-950/30 dark:border-green-900/50 dark:text-green-400",
};

export function FeedReasonChip({ reason }: { reason: FeedReason }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const Icon = ICONS[reason.icon];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen(v => !v)}
        className={cn(
          "flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold transition-colors",
          COLORS[reason.icon]
        )}
        data-testid="feed-reason-chip"
      >
        <Icon className="w-3 h-3" />
        <span>{reason.text}</span>
        <Info className="w-3 h-3 opacity-60" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full mt-2 w-72 bg-white dark:bg-gray-900 border border-border rounded-xl shadow-xl z-50 p-3.5"
          >
            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
              Why you're seeing this
            </p>
            <p className="text-sm text-foreground leading-snug">{reason.detail}</p>
            <p className="text-[11px] text-muted-foreground mt-2.5 pt-2 border-t border-border">
              Feed ranking uses your view history, comparisons, and shortlists — never shared outside your account.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
