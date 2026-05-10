import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { CheckCircle2, Award, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CandidateCard({ candidate }: { candidate: any }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="bg-card border border-border rounded-xl shadow-sm hover:shadow-md hover:border-primary/50 transition-all overflow-hidden flex flex-col h-full"
    >
      <div className="p-5 flex-1 flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-primary flex items-center justify-center font-bold text-lg border border-blue-200 shadow-sm">
              {candidate.avatar}
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg leading-tight">{candidate.name}</h3>
              <p className="text-sm text-muted-foreground">{candidate.location}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-end gap-1 text-[#7C3AED] font-mono">
              <span className="text-2xl font-bold leading-none">{candidate.tfes}</span>
              <span className="text-xs font-medium text-muted-foreground leading-snug">/100</span>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700">
              {candidate.tier}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-1">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
            {candidate.domain}
          </span>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-teal-50 border border-teal-100">
            <Zap className="w-3.5 h-3.5 text-teal-600" />
            <span className="text-xs font-bold text-teal-700">Match: {candidate.aiMatch}%</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-2">
          {candidate.skills.map((skill: string) => (
            <span key={skill} className="px-2 py-1 bg-gray-50 border border-gray-200 text-gray-700 rounded text-xs font-medium">
              {skill}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2 py-3 border-y border-gray-100 mt-2">
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{candidate.simsRun}</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase text-center">Sims</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{candidate.projects}</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase text-center">Projects</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{candidate.badges}</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase text-center">Badges</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-amber-600">{candidate.rating}★</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase text-center">Rating</span>
          </div>
        </div>

        <div className="space-y-2 mt-1">
          <div className="flex items-center gap-2 text-sm text-green-700 font-mono bg-green-50/50 p-1.5 rounded">
            <Award className="w-4 h-4 text-green-600" />
            <span className="font-semibold">₹{(candidate.earned).toLocaleString()}</span>
            <span className="text-xs font-sans text-green-600 font-medium ml-1">earned on platform</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
            <CheckCircle2 className="w-4 h-4 text-green-500" />
            <span>{candidate.badges} blockchain credentials · Polygon PoS ✓</span>
          </div>
        </div>
      </div>
      <div className="p-4 bg-gray-50/80 border-t border-border flex gap-3">
        <Link href={`/candidate/${candidate.id}`} className="flex-1">
          <Button variant="outline" className="w-full bg-white font-semibold" data-testid={`button-view-journey-${candidate.id}`}>View Journey</Button>
        </Link>
        <Link href={`/messages?compose=${candidate.id}`} className="flex-1">
          <Button className="w-full font-semibold shadow-sm" data-testid={`button-invite-${candidate.id}`}>Invite to Project</Button>
        </Link>
      </div>
    </motion.div>
  );
}
