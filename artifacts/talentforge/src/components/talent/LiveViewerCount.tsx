import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const NAMES_POOL = ["InnoTech", "Voltech", "BridgeTech", "StartupX", "NimbusHR", "CoreStack", "Ather Robotics", "Quantify Labs"];

function hashSeed(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export function LiveViewerCount({ candidateId, className }: { candidateId: string; className?: string }) {
  const seed = useRef(hashSeed(candidateId));
  const [count, setCount] = useState(() => 2 + (seed.current % 4));
  const [bump, setBump] = useState(false);
  const companiesRef = useRef(
    [...NAMES_POOL].sort(() => (seed.current % 7) - 3).slice(0, 3)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(c => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = Math.min(9, Math.max(2, c + delta));
        return next;
      });
      setBump(true);
      setTimeout(() => setBump(false), 400);
    }, 5000 + (seed.current % 2000));
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50",
        className
      )}
      title={`Recruiters from ${companiesRef.current.join(", ")} and others are viewing this profile`}
      data-testid={`live-viewer-count-${candidateId}`}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-60" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
      </span>
      <Eye className="w-3.5 h-3.5 text-orange-600" />
      <AnimatePresence mode="wait">
        <motion.span
          key={count}
          initial={{ opacity: 0, y: bump ? 6 : 0 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="text-xs font-bold text-orange-700 dark:text-orange-400 tabular-nums"
        >
          {count}
        </motion.span>
      </AnimatePresence>
      <span className="text-xs font-semibold text-orange-700 dark:text-orange-400">
        {count === 1 ? "recruiter viewing now" : "recruiters viewing now"}
      </span>
    </div>
  );
}
