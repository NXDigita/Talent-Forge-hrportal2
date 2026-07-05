import { motion } from "framer-motion";
import { CandidateCard } from "@/components/talent/CandidateCard";
import { FeedReasonChip } from "@/components/talent/FeedReasonChip";
import { ColdOutreachSuggestion } from "@/components/talent/ColdOutreachSuggestion";
import { useActivity } from "@/context/ActivityContext";
import type { FeedReason } from "@/lib/feedEngine";

export function CandidateFeedCard({ candidate, reason }: { candidate: any; reason: FeedReason }) {
  const { invitedIds } = useActivity();
  const isHotOrSearching = candidate.liveSignal?.type === "hot" || candidate.liveSignal?.type === "searching";
  const alreadyInvited = invitedIds.includes(candidate.id);
  const showOutreach = isHotOrSearching && !alreadyInvited;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="max-w-[520px] mx-auto w-full"
    >
      <div className="mb-2 flex items-center justify-between">
        <FeedReasonChip reason={reason} />
      </div>
      <CandidateCard candidate={candidate} />
      {showOutreach && <ColdOutreachSuggestion candidate={candidate} />}
    </motion.div>
  );
}
