import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { X, GitCompareArrows, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCompare } from "@/context/CompareContext";
import { cn } from "@/lib/utils";

const SLOT_COLORS = [
  "from-blue-100 to-blue-200 text-blue-700",
  "from-purple-100 to-purple-200 text-purple-700",
  "from-teal-100 to-teal-200 text-teal-700",
];

export function CompareTray() {
  const { pinned, remove, clear } = useCompare();

  return (
    <AnimatePresence>
      {pinned.length > 0 && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed bottom-0 left-0 md:left-[240px] right-0 z-50 bg-white border-t border-border shadow-[0_-4px_24px_rgba(0,0,0,0.1)]"
        >
          <div className="flex items-center gap-4 px-6 py-3 max-w-[1400px] mx-auto">
            <div className="flex items-center gap-2 shrink-0">
              <GitCompareArrows className="w-5 h-5 text-primary" />
              <span className="text-sm font-bold text-foreground">
                Compare
                <span className="ml-1.5 font-mono text-primary">{pinned.length}/3</span>
              </span>
            </div>

            <div className="flex items-center gap-3 flex-1 overflow-x-auto py-1">
              {[0, 1, 2].map(i => {
                const c = pinned[i];
                return c ? (
                  <motion.div
                    key={c.id}
                    layout
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="flex items-center gap-2.5 bg-gray-50 border border-border rounded-xl px-3 py-2 shrink-0 group"
                    data-testid={`compare-tray-slot-${c.id}`}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-xs shrink-0",
                      SLOT_COLORS[i]
                    )}>
                      {c.avatar}
                    </div>
                    <div className="flex flex-col leading-tight">
                      <span className="text-sm font-semibold text-foreground">{c.name.split(" ")[0]}</span>
                      <span className="text-[11px] font-mono font-bold text-[#7C3AED]">TFES {c.tfes}</span>
                    </div>
                    <button
                      onClick={() => remove(c.id)}
                      className="p-0.5 rounded hover:bg-gray-200 transition-colors opacity-0 group-hover:opacity-100"
                      data-testid={`compare-remove-${c.id}`}
                    >
                      <X className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </motion.div>
                ) : (
                  <div
                    key={`empty-${i}`}
                    className="flex items-center gap-2 border-2 border-dashed border-gray-200 rounded-xl px-4 py-2 shrink-0 text-muted-foreground"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span className="text-xs font-medium">Add candidate</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={clear}
                className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                data-testid="compare-clear-all"
              >
                Clear all
              </button>
              <Link href="/compare">
                <Button
                  disabled={pinned.length < 2}
                  className="gap-2 font-bold shadow-sm"
                  data-testid="compare-now-button"
                >
                  <GitCompareArrows className="w-4 h-4" />
                  Compare Now
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
