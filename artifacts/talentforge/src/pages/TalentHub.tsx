import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { Filter, Zap, LayoutGrid, Sparkles } from "lucide-react";
import { mockCandidates } from "@/data/mockData";
import { CandidateCard } from "@/components/talent/CandidateCard";
import { CandidateFeedCard } from "@/components/talent/CandidateFeedCard";
import { LiveActivityTicker } from "@/components/talent/LiveActivityTicker";
import { WeeklyDigestBanner } from "@/components/talent/WeeklyDigestBanner";
import { ReengagementPanel } from "@/components/talent/ReengagementPanel";
import { AIMatchModal } from "@/components/talent/AIMatchModal";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useActivity } from "@/context/ActivityContext";
import { useCompare } from "@/context/CompareContext";
import { useShortlist } from "@/context/ShortlistContext";
import { buildFeed } from "@/lib/feedEngine";
import { cn } from "@/lib/utils";

const DOMAINS = ["All", "ECE", "EEE", "Mechanical", "CS/Data", "Business", "CS"];
const TIERS = ["All", "Explorer", "Apprentice", "Practitioner", "Expert", "Master"];

export default function TalentHub() {
  const [search, setSearch] = useState("");
  const [activeDomain, setActiveDomain] = useState("All");
  const [activeTier, setActiveTier] = useState("All");
  const [minScore, setMinScore] = useState([60]);
  const [viewMode, setViewMode] = useState<"grid" | "feed">("grid");
  const [showAiMatch, setShowAiMatch] = useState(false);

  const { viewedIds, invitedIds } = useActivity();
  const { pinned } = useCompare();
  const { shortlists } = useShortlist();

  const filteredCandidates = mockCandidates.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchesDomain = activeDomain === "All" || c.domain === activeDomain;
    const matchesTier = activeTier === "All" || c.tier === activeTier;
    const matchesScore = c.tfes >= minScore[0];
    return matchesSearch && matchesDomain && matchesTier && matchesScore;
  });

  const shortlistedIds = useMemo(
    () => Array.from(new Set(shortlists.flatMap(s => s.candidateIds))),
    [shortlists]
  );

  const feedEntries = useMemo(
    () =>
      buildFeed(filteredCandidates, {
        viewedIds,
        pinnedIds: pinned.map(p => p.id),
        shortlistedIds,
      }),
    [filteredCandidates, viewedIds, pinned, shortlistedIds]
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="flex flex-col gap-6 max-w-[1400px] mx-auto pb-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Discover Verified Talent</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl text-lg">
              AI-matched candidates with verified simulation scores. No resumes. No guesswork. Skill-first hiring.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Button
              size="lg"
              className="gap-2 shadow-sm whitespace-nowrap"
              onClick={() => setShowAiMatch(true)}
              data-testid="button-run-ai-match"
            >
              <Zap className="w-4 h-4 fill-white" />
              Run AI Match for Active Project
            </Button>
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors",
                  viewMode === "grid" ? "bg-white dark:bg-gray-700 text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
                data-testid="view-mode-grid"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Grid
              </button>
              <button
                onClick={() => setViewMode("feed")}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors",
                  viewMode === "feed" ? "bg-white dark:bg-gray-700 text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
                data-testid="view-mode-feed"
              >
                <Sparkles className="w-3.5 h-3.5" />
                For You
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] border border-blue-200 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400 opacity-[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white shadow-sm shrink-0">
              <Zap className="w-6 h-6 text-blue-600 fill-blue-600" />
            </div>
            <div>
              <h3 className="font-bold text-blue-900">AI matched 8 candidates to your active project</h3>
              <p className="text-sm text-blue-700 font-medium">ESP32 IoT Dashboard — Budget ₹22,000</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="bg-white border-blue-200 text-blue-700 hover:bg-blue-50 font-semibold shadow-sm relative z-10"
            onClick={() => setShowAiMatch(true)}
            data-testid="button-view-matched-candidates"
          >
            View Matched Candidates →
          </Button>
        </div>

        <AIMatchModal open={showAiMatch} onClose={() => setShowAiMatch(false)} />

        <WeeklyDigestBanner
          feedEntries={feedEntries}
          viewedCount={viewedIds.length}
          invitedCount={invitedIds.length}
          onViewFeed={() => setViewMode("feed")}
        />

        <LiveActivityTicker />

        <ReengagementPanel />

        <div className="bg-card border border-border rounded-xl p-4 shadow-sm sticky top-[88px] z-20 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <input 
                type="text" 
                placeholder="Filter by skill, name..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full h-10 px-3 rounded-md bg-gray-50 border border-border focus:ring-2 focus:ring-primary/20 outline-none text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {DOMAINS.map(domain => (
                <button
                  key={domain}
                  onClick={() => setActiveDomain(domain)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors border ${
                    activeDomain === domain 
                      ? "bg-blue-50 text-blue-700 border-blue-200" 
                      : "bg-white text-muted-foreground border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-semibold text-foreground">Filters</span>
            </div>
            
            <div className="flex flex-col gap-2 w-full max-w-[250px]">
              <div className="flex justify-between text-xs font-medium text-muted-foreground">
                <span>Min TFES Score</span>
                <span className="font-mono font-bold text-[#7C3AED]">{minScore[0]}</span>
              </div>
              <Slider 
                value={minScore} 
                onValueChange={setMinScore} 
                max={100} 
                min={50} 
                step={1} 
                className="w-full"
              />
            </div>

            <div className="flex items-center gap-1.5 ml-auto overflow-x-auto pb-1 md:pb-0 w-full md:w-auto">
              {TIERS.map(tier => (
                <button
                  key={tier}
                  onClick={() => setActiveTier(tier)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider transition-colors border ${
                    activeTier === tier
                      ? "bg-purple-50 text-purple-700 border-purple-200"
                      : "bg-white text-muted-foreground border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredCandidates.length > 0 ? (
          viewMode === "grid" ? (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCandidates.map(candidate => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))}
            </motion.div>
          ) : (
            <div className="flex flex-col gap-1">
              <div className="max-w-[520px] mx-auto w-full mb-2 flex items-center gap-2 text-xs text-muted-foreground font-medium">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                Ranked for you based on what you've viewed, compared, and shortlisted
              </div>
              <AnimatePresence mode="popLayout">
                <motion.div layout className="flex flex-col gap-6">
                  {feedEntries.map(({ candidate, reason }) => (
                    <CandidateFeedCard key={candidate.id} candidate={candidate} reason={reason} />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          )
        ) : (
          <div className="py-20 text-center flex flex-col items-center bg-white rounded-xl border border-dashed border-gray-300">
            <Filter className="w-10 h-10 text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-foreground">No candidates found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
            <Button variant="outline" className="mt-4" onClick={() => {
              setSearch(""); setActiveDomain("All"); setActiveTier("All"); setMinScore([60]);
            }}>
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
