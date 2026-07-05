import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, X, Flame, Eye, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FeedEntry } from "@/lib/feedEngine";

const DISMISS_KEY = "tf-weekly-digest-dismissed";

export function WeeklyDigestBanner({
  feedEntries,
  viewedCount,
  invitedCount,
  onViewFeed,
}: {
  feedEntries: FeedEntry<any>[];
  viewedCount: number;
  invitedCount: number;
  onViewFeed: () => void;
}) {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setDismissed(sessionStorage.getItem(DISMISS_KEY) === "1");
  }, []);

  const hotCount = feedEntries.filter(e => e.candidate.liveSignal?.type === "hot").length;
  const personalizedCount = feedEntries.filter(e => e.reason.icon !== "zap").length;

  if (dismissed || (hotCount === 0 && personalizedCount === 0)) return null;

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -8, height: 0 }}
        animate={{ opacity: 1, y: 0, height: "auto" }}
        exit={{ opacity: 0, y: -8, height: 0 }}
        transition={{ duration: 0.25 }}
        className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-indigo-200 dark:border-indigo-900/50 rounded-xl p-5 shadow-sm relative overflow-hidden"
        data-testid="weekly-digest-banner"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-400 opacity-[0.04] rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <button
          onClick={dismiss}
          className="absolute top-3 right-3 text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 z-10"
          data-testid="dismiss-weekly-digest"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4 relative z-10">
          <div className="w-11 h-11 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center border-2 border-white dark:border-gray-800 shadow-sm shrink-0">
            <TrendingUp className="w-5.5 h-5.5 text-indigo-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-indigo-900 dark:text-indigo-300">Your talent digest this week</h3>
            <p className="text-sm text-indigo-700/90 dark:text-indigo-400/90 font-medium mt-0.5">
              {hotCount > 0 && (
                <span className="inline-flex items-center gap-1 mr-3">
                  <Flame className="w-3.5 h-3.5 text-red-500" /> {hotCount} trending candidate{hotCount !== 1 ? "s" : ""}
                </span>
              )}
              {personalizedCount > 0 && (
                <span className="inline-flex items-center gap-1 mr-3">
                  <Eye className="w-3.5 h-3.5 text-blue-600" /> {personalizedCount} matched to your activity
                </span>
              )}
              {invitedCount > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-green-600" /> {invitedCount} invite{invitedCount !== 1 ? "s" : ""} sent
                </span>
              )}
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-3 bg-white border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-semibold shadow-sm h-8"
              onClick={onViewFeed}
              data-testid="view-digest-feed"
            >
              See your personalized feed →
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
