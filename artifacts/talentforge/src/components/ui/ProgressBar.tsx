import { motion } from "framer-motion";

export function ProgressBar({ label, progress }: { label: string; progress: number }) {
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-sm font-medium text-muted-foreground">{progress}%</span>
      </div>
      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-[#7C3AED] rounded-full"
        />
      </div>
    </div>
  );
}
