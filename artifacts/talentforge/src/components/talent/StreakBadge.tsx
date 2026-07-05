import { Flame } from "lucide-react";
import { motion } from "framer-motion";
import { useStreak } from "@/context/StreakContext";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function StreakBadge() {
  const { streak, todayActions } = useStreak();

  if (streak <= 0) return null;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50 cursor-default"
          data-testid="streak-badge"
        >
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500/30" />
          <span className="text-sm font-bold text-orange-600 dark:text-orange-400 tabular-nums">
            {streak}
          </span>
        </motion.div>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="text-xs">
        <p className="font-semibold">{streak}-day hiring streak</p>
        <p className="text-muted-foreground">
          {todayActions > 0
            ? `${todayActions} action${todayActions !== 1 ? "s" : ""} today — keep it up!`
            : "Review or invite a candidate today to keep your streak alive"}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
