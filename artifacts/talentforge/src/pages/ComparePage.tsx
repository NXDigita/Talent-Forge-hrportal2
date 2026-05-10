import { motion } from "framer-motion";
import { Link } from "wouter";
import { X, Star, CheckCircle2, Award, Zap, ArrowLeft, Trophy, GitCompareArrows } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCompare } from "@/context/CompareContext";
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Tooltip
} from "recharts";
import { cn } from "@/lib/utils";

const CANDIDATE_COLORS = ["#2563EB", "#7C3AED", "#0891B2"];
const CANDIDATE_BG = [
  "from-blue-100 to-blue-200 text-blue-700",
  "from-purple-100 to-purple-200 text-purple-700",
  "from-teal-100 to-teal-200 text-teal-700",
];
const CANDIDATE_BADGE_BG = [
  "bg-blue-50 text-blue-700 border-blue-200",
  "bg-purple-50 text-purple-700 border-purple-200",
  "bg-teal-50 text-teal-700 border-teal-200",
];

type MetricRow = {
  label: string;
  key: string;
  format?: (v: number) => string;
  highlight?: "highest" | "lowest";
  unit?: string;
};

const METRICS: MetricRow[] = [
  { label: "TFES Score", key: "tfes", highlight: "highest", format: v => `${v}/100` },
  { label: "AI Match", key: "aiMatch", highlight: "highest", format: v => `${v}%` },
  { label: "Simulations Run", key: "simsRun", highlight: "highest" },
  { label: "Projects Completed", key: "projects", highlight: "highest" },
  { label: "NFT Badges", key: "badges", highlight: "highest" },
  { label: "Avg Rating", key: "rating", highlight: "highest", format: v => `${v}★` },
  { label: "Total Earned", key: "earned", highlight: "highest", format: v => `₹${v.toLocaleString()}` },
  { label: "Response Rate", key: "responseRate", highlight: "highest", format: v => `${v}%` },
];

const SCORE_KEYS = [
  { label: "Technical", key: "technical" },
  { label: "Domain", key: "domain" },
  { label: "Problem Solving", key: "problemSolving" },
  { label: "Communication", key: "communication" },
  { label: "Collaboration", key: "collaboration" },
  { label: "Consistency", key: "consistency" },
];

function getBest(candidates: any[], key: string, mode: "highest" | "lowest" = "highest") {
  const vals = candidates.map(c => c[key] as number);
  return mode === "highest" ? Math.max(...vals) : Math.min(...vals);
}

function isBest(val: number, best: number) {
  return val === best;
}

export default function ComparePage() {
  const { pinned, remove } = useCompare();

  if (pinned.length < 2) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-32 gap-4"
      >
        <GitCompareArrows className="w-16 h-16 text-gray-300" />
        <h2 className="text-2xl font-bold text-foreground">No candidates to compare</h2>
        <p className="text-muted-foreground text-center max-w-sm">
          Pin at least 2 candidates from the Talent Hub to start comparing them side-by-side.
        </p>
        <Link href="/">
          <Button className="gap-2 mt-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Talent Hub
          </Button>
        </Link>
      </motion.div>
    );
  }

  const radarData = SCORE_KEYS.map(sk => {
    const point: Record<string, number | string> = { axis: sk.label };
    pinned.forEach((c, i) => {
      point[`c${i}`] = c.scoreBreakdown[sk.key as keyof typeof c.scoreBreakdown] ?? 0;
    });
    return point;
  });

  const bestTfes = pinned.reduce((best, c) => c.tfes > best.tfes ? c : best, pinned[0]);
  const bestMatch = pinned.reduce((best, c) => c.aiMatch > best.aiMatch ? c : best, pinned[0]);

  const allSkills = Array.from(new Set(pinned.flatMap(c => c.skills)));
  const sharedSkills = allSkills.filter(s => pinned.every(c => c.skills.includes(s)));

  const colWidth = pinned.length === 2 ? "w-1/2" : "w-1/3";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pb-28 max-w-[1200px] mx-auto flex flex-col gap-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="p-2 rounded-lg hover:bg-white border border-border transition-colors" data-testid="compare-back-button">
              <ArrowLeft className="w-4 h-4 text-muted-foreground" />
            </button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <GitCompareArrows className="w-6 h-6 text-primary" />
              Candidate Comparison
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Side-by-side analysis of {pinned.length} candidates · Best values highlighted in green
            </p>
          </div>
        </div>
        <Link href="/">
          <Button variant="outline" className="gap-2 font-semibold" data-testid="compare-add-more">
            <Zap className="w-4 h-4 text-primary" />
            Add More Candidates
          </Button>
        </Link>
      </div>

      {/* AI Recommendation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] border border-blue-200 rounded-xl p-5 flex items-center gap-4"
      >
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
          <Trophy className="w-5 h-5 text-blue-600" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-blue-900 text-sm">
            AI Recommends: <span className="text-primary">{bestTfes.name}</span>
          </p>
          <p className="text-xs text-blue-700 mt-0.5">
            Highest TFES score ({bestTfes.tfes}/100) and {bestMatch.id === bestTfes.id ? "best" : "strong"} AI match ({bestTfes.aiMatch}%) for your active project ESP32 IoT Dashboard.
            {sharedSkills.length > 0 && ` ${sharedSkills.length} shared skill${sharedSkills.length > 1 ? "s" : ""} across all candidates.`}
          </p>
        </div>
        <Link href={`/candidate/${bestTfes.id}`}>
          <Button size="sm" className="font-semibold shrink-0 gap-1">
            View Profile
          </Button>
        </Link>
      </motion.div>

      {/* Candidate Headers */}
      <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="flex">
          <div className="w-[180px] shrink-0 p-4 border-r border-border bg-gray-50/60 flex items-center">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Candidate</span>
          </div>
          {pinned.map((c, i) => (
            <div
              key={c.id}
              className={cn("flex-1 p-5 border-r last:border-r-0 border-border relative", colWidth)}
            >
              <button
                onClick={() => remove(c.id)}
                className="absolute top-3 right-3 p-1 rounded-md hover:bg-gray-100 transition-colors"
                data-testid={`compare-remove-col-${c.id}`}
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
              <div className="flex items-center gap-3 mb-3">
                <div className={cn(
                  "w-12 h-12 rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-base shrink-0",
                  CANDIDATE_BG[i]
                )}>
                  {c.avatar}
                </div>
                <div>
                  <h3 className="font-bold text-foreground leading-tight">{c.name}</h3>
                  <p className="text-xs text-muted-foreground">{c.location}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase border", CANDIDATE_BADGE_BG[i])}>
                  {c.tier}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-50 text-blue-700 border border-blue-200">
                  {c.domain}
                </span>
              </div>
              {c.id === bestTfes.id && (
                <div className="flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-0.5 w-fit">
                  <Trophy className="w-3 h-3" /> AI Top Pick
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Metrics rows */}
        {METRICS.map((metric, rowIdx) => {
          const best = getBest(pinned, metric.key, metric.highlight);
          return (
            <div key={metric.key} className={cn("flex border-t border-border", rowIdx % 2 === 0 ? "bg-white" : "bg-gray-50/40")}>
              <div className="w-[180px] shrink-0 p-4 border-r border-border flex items-center">
                <span className="text-xs font-semibold text-muted-foreground">{metric.label}</span>
              </div>
              {pinned.map((c, i) => {
                const raw = c[metric.key as keyof typeof c] as number;
                const formatted = metric.format ? metric.format(raw) : String(raw);
                const winner = isBest(raw, best);
                return (
                  <div
                    key={c.id}
                    className={cn(
                      "flex-1 p-4 border-r last:border-r-0 border-border flex items-center gap-2",
                      colWidth,
                      winner ? "bg-green-50/60" : ""
                    )}
                    data-testid={`compare-metric-${metric.key}-${c.id}`}
                  >
                    {winner && <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" />}
                    <span className={cn(
                      "font-mono font-bold text-sm",
                      winner ? "text-green-700" : "text-foreground",
                      metric.key === "tfes" ? "text-[#7C3AED] text-base" : "",
                      metric.key === "earned" ? "text-green-700" : ""
                    )}>
                      {formatted}
                    </span>
                    {metric.key === "tfes" && (
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden ml-1">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${raw}%`,
                            backgroundColor: CANDIDATE_COLORS[i],
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}

        {/* Skills row */}
        <div className="flex border-t border-border">
          <div className="w-[180px] shrink-0 p-4 border-r border-border flex items-start">
            <span className="text-xs font-semibold text-muted-foreground">Skills</span>
          </div>
          {pinned.map((c) => (
            <div key={c.id} className={cn("flex-1 p-4 border-r last:border-r-0 border-border flex flex-wrap gap-1.5", colWidth)}>
              {c.skills.map((skill: string) => {
                const shared = sharedSkills.includes(skill);
                return (
                  <span
                    key={skill}
                    className={cn(
                      "px-2 py-0.5 rounded text-[11px] font-medium border",
                      shared
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-gray-50 text-gray-600 border-gray-200"
                    )}
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        {/* Score breakdown rows */}
        {SCORE_KEYS.map((sk, rowIdx) => {
          const vals = pinned.map(c => c.scoreBreakdown[sk.key as keyof typeof c.scoreBreakdown] as number);
          const best = Math.max(...vals);
          return (
            <div key={sk.key} className={cn("flex border-t border-border", (rowIdx + METRICS.length + 1) % 2 === 0 ? "bg-white" : "bg-gray-50/40")}>
              <div className="w-[180px] shrink-0 p-4 border-r border-border flex items-center">
                <span className="text-xs font-semibold text-muted-foreground">{sk.label}</span>
              </div>
              {pinned.map((c, i) => {
                const val = c.scoreBreakdown[sk.key as keyof typeof c.scoreBreakdown] as number;
                const winner = val === best;
                return (
                  <div
                    key={c.id}
                    className={cn("flex-1 p-4 border-r last:border-r-0 border-border flex items-center gap-2", colWidth, winner ? "bg-green-50/60" : "")}
                  >
                    {winner && <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" />}
                    <span className={cn("font-mono font-semibold text-sm", winner ? "text-green-700" : "text-foreground")}>
                      {val}%
                    </span>
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${val}%`, backgroundColor: CANDIDATE_COLORS[i] }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Radar Chart */}
      <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
        <h2 className="text-base font-bold text-foreground mb-1">Score Breakdown — Radar Overlay</h2>
        <p className="text-xs text-muted-foreground mb-5">All 6 TFES dimensions overlaid for direct comparison</p>
        <div className="flex items-center gap-6 mb-4">
          {pinned.map((c, i) => (
            <div key={c.id} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CANDIDATE_COLORS[i] }} />
              <span className="text-xs font-semibold text-foreground">{c.name.split(" ")[0]}</span>
            </div>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={radarData} margin={{ top: 10, right: 40, bottom: 10, left: 40 }}>
            <PolarGrid stroke="#F3F4F6" />
            <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11, fill: "#9CA3AF", fontWeight: 600 }} />
            <PolarRadiusAxis domain={[60, 100]} tick={false} axisLine={false} />
            {pinned.map((_, i) => (
              <Radar
                key={i}
                name={pinned[i].name}
                dataKey={`c${i}`}
                stroke={CANDIDATE_COLORS[i]}
                fill={CANDIDATE_COLORS[i]}
                fillOpacity={0.12}
                strokeWidth={2}
              />
            ))}
            <Tooltip
              contentStyle={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }}
              formatter={(value: number, name: string) => [`${value}%`, pinned[parseInt(name.replace("c", ""))]?.name ?? name]}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Cost Estimate */}
      <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-border bg-gray-50/60">
          <h2 className="text-base font-bold text-foreground">Estimated Project Cost</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Based on historical earnings rate and project scope</p>
        </div>
        <div className="flex divide-x divide-border">
          {pinned.map((c, i) => {
            const rate = Math.round(c.earned / (c.projects || 1));
            const est10d = Math.round(rate * 0.9);
            const isCheapest = est10d === Math.min(...pinned.map(x => Math.round(x.earned / (x.projects || 1)) * 0.9));
            return (
              <div key={c.id} className={cn("flex-1 p-5", isCheapest ? "bg-green-50/40" : "")}>
                <div className="flex items-center gap-2 mb-1">
                  {isCheapest && <Award className="w-4 h-4 text-green-600" />}
                  <span className="text-xs font-semibold text-muted-foreground">Avg per project</span>
                </div>
                <p className={cn("font-mono text-2xl font-bold", isCheapest ? "text-green-700" : "text-foreground")}>
                  ₹{rate.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Est. 10-day project: <span className="font-semibold font-mono">₹{est10d.toLocaleString()}</span>
                </p>
                {isCheapest && (
                  <span className="inline-block mt-2 text-[10px] font-bold text-green-700 bg-green-100 border border-green-200 rounded px-2 py-0.5 uppercase tracking-wider">
                    Best Value
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="flex divide-x divide-border">
          {pinned.map((c, i) => (
            <div key={c.id} className={cn("flex-1 p-5 flex flex-col gap-3", colWidth)}>
              <div className="flex items-center gap-2 mb-1">
                <div className={cn(
                  "w-7 h-7 rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-xs",
                  CANDIDATE_BG[i]
                )}>
                  {c.avatar}
                </div>
                <span className="text-sm font-bold text-foreground">{c.name}</span>
              </div>
              <Link href={`/candidate/${c.id}`}>
                <Button variant="outline" className="w-full font-semibold bg-white" data-testid={`compare-view-${c.id}`}>
                  View Full Profile
                </Button>
              </Link>
              <Link href={`/messages?compose=${c.id}`}>
                <Button
                  className="w-full font-semibold shadow-sm gap-1.5"
                  style={{ backgroundColor: CANDIDATE_COLORS[i] }}
                  data-testid={`compare-invite-${c.id}`}
                >
                  <Star className="w-3.5 h-3.5" />
                  Invite to Project
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
