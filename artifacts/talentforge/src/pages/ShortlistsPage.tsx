import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  Bookmark, Plus, Trash2, Users, ArrowLeft, X,
  CheckCircle2, Award, Zap, GitCompareArrows
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShortlist, ShortlistColor } from "@/context/ShortlistContext";
import { useCompare } from "@/context/CompareContext";
import { mockCandidates } from "@/data/mockData";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

const COLOR_OPTIONS: { value: ShortlistColor; label: string }[] = [
  { value: "#2563EB", label: "Blue" },
  { value: "#7C3AED", label: "Purple" },
  { value: "#0891B2", label: "Teal" },
  { value: "#16A34A", label: "Green" },
  { value: "#D97706", label: "Amber" },
  { value: "#E11D48", label: "Rose" },
  { value: "#4F46E5", label: "Indigo" },
  { value: "#DB2777", label: "Pink" },
];

const EMOJI_OPTIONS = ["📋", "🔌", "⚙️", "📊", "🚀", "🏆", "🔬", "💡", "🧩", "🎯"];

function CreateModal({ onClose, onCreated }: { onClose: () => void; onCreated: (id: string) => void }) {
  const { createShortlist } = useShortlist();
  const [name, setName] = useState("");
  const [color, setColor] = useState<ShortlistColor>("#2563EB");
  const [emoji, setEmoji] = useState("📋");

  const handleCreate = () => {
    if (!name.trim()) { toast.error("Please enter a list name"); return; }
    const list = createShortlist(name.trim(), color, emoji);
    toast.success(`"${list.name}" created!`);
    onCreated(list.id);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.93, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.93, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 flex flex-col gap-5"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">New Shortlist</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Organise candidates into a named collection</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">List Name</label>
          <input
            autoFocus
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleCreate()}
            placeholder="e.g. Q2 Embedded Hires"
            className="h-10 px-3 rounded-lg border border-border bg-gray-50 focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Emoji</label>
          <div className="flex flex-wrap gap-2">
            {EMOJI_OPTIONS.map(e => (
              <button
                key={e}
                onClick={() => setEmoji(e)}
                className={cn(
                  "w-9 h-9 rounded-lg text-lg flex items-center justify-center transition-all border",
                  emoji === e ? "border-primary bg-blue-50 shadow-sm scale-110" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                )}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Colour</label>
          <div className="flex gap-2 flex-wrap">
            {COLOR_OPTIONS.map(c => (
              <button
                key={c.value}
                onClick={() => setColor(c.value)}
                title={c.label}
                className={cn(
                  "w-7 h-7 rounded-full border-2 transition-all",
                  color === c.value ? "border-gray-800 scale-110 shadow" : "border-transparent hover:border-gray-400"
                )}
                style={{ backgroundColor: c.value }}
              />
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="flex items-center gap-3 p-3 rounded-xl border border-border bg-gray-50">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: color + "22" }}>
            {emoji}
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">{name || "Untitled List"}</p>
            <p className="text-xs text-muted-foreground">0 candidates · created today</p>
          </div>
          <div className="ml-auto w-2 h-8 rounded-full" style={{ backgroundColor: color }} />
        </div>

        <div className="flex gap-3 pt-1">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1 font-bold" onClick={handleCreate}>
            Create List
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CandidateMiniCard({ candidateId, shortlistId }: { candidateId: string; shortlistId: string }) {
  const { removeFromShortlist } = useShortlist();
  const { toggle, isPinned } = useCompare();
  const candidate = mockCandidates.find(c => c.id === candidateId);
  if (!candidate) return null;
  const pinned = isPinned(candidate.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white border border-border rounded-xl p-4 flex flex-col gap-3 group hover:shadow-sm transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-primary flex items-center justify-center font-bold text-sm border border-blue-200">
            {candidate.avatar}
          </div>
          <div>
            <p className="font-bold text-sm text-foreground leading-tight">{candidate.name}</p>
            <p className="text-xs text-muted-foreground">{candidate.location}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-[#7C3AED] font-mono">
          <span className="text-lg font-bold">{candidate.tfes}</span>
          <span className="text-[10px] text-muted-foreground">/100</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-50 text-blue-700 border border-blue-100">
          {candidate.domain}
        </span>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-teal-50 border border-teal-100">
          <Zap className="w-3 h-3 text-teal-600" />
          <span className="text-[10px] font-bold text-teal-700">{candidate.aiMatch}% match</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-green-700 font-mono bg-green-50/60 p-1.5 rounded">
        <Award className="w-3.5 h-3.5 text-green-600" />
        <span className="font-semibold">₹{candidate.earned.toLocaleString()}</span>
        <span className="text-[10px] font-sans text-green-600">earned</span>
      </div>

      <div className="flex gap-2 pt-1">
        <Link href={`/candidate/${candidate.id}`} className="flex-1">
          <Button size="sm" variant="outline" className="w-full text-xs bg-white font-semibold">
            View Profile
          </Button>
        </Link>
        <button
          onClick={() => { toggle(candidate as any); }}
          title={pinned ? "Remove from compare" : "Add to compare"}
          className={cn(
            "p-2 rounded-md border transition-colors text-xs",
            pinned
              ? "bg-primary/5 border-primary/30 text-primary"
              : "border-gray-200 text-muted-foreground hover:border-primary/30 hover:text-primary"
          )}
        >
          <GitCompareArrows className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => {
            removeFromShortlist(shortlistId, candidateId);
            toast.success("Removed from list");
          }}
          title="Remove from list"
          className="p-2 rounded-md border border-gray-200 text-muted-foreground hover:border-red-200 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

export default function ShortlistsPage() {
  const { shortlists, deleteShortlist } = useShortlist();
  const [showCreate, setShowCreate] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(shortlists[0]?.id ?? null);

  const selected = shortlists.find(s => s.id === selectedId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-6 max-w-[1400px] mx-auto pb-10"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <Bookmark className="w-7 h-7 text-primary" />
            Saved Shortlists
          </h1>
          <p className="text-muted-foreground mt-2 text-base">
            Curated candidate collections for your hiring pipeline. <span className="font-semibold text-foreground">{shortlists.length} lists</span> · <span className="font-semibold text-foreground">{new Set(shortlists.flatMap(s => s.candidateIds)).size} unique candidates</span>
          </p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="gap-2 font-bold shadow-sm" data-testid="create-shortlist-button">
          <Plus className="w-4 h-4" />
          New List
        </Button>
      </div>

      {shortlists.length === 0 ? (
        <div className="py-24 flex flex-col items-center gap-4 bg-white rounded-xl border border-dashed border-gray-300">
          <Bookmark className="w-12 h-12 text-gray-300" />
          <h2 className="text-xl font-bold text-foreground">No shortlists yet</h2>
          <p className="text-muted-foreground text-center max-w-sm">Create your first list to start organising candidates into named collections.</p>
          <Button onClick={() => setShowCreate(true)} className="gap-2 mt-1 font-bold">
            <Plus className="w-4 h-4" /> Create First List
          </Button>
        </div>
      ) : (
        <div className="flex gap-5 items-start">

          {/* Left: shortlist cards */}
          <div className="flex flex-col gap-3 w-[280px] shrink-0">
            {shortlists.map(list => {
              const isActive = list.id === selectedId;
              const avatars = list.candidateIds
                .slice(0, 4)
                .map(id => mockCandidates.find(c => c.id === id)?.avatar ?? "?");

              return (
                <motion.button
                  key={list.id}
                  layout
                  onClick={() => setSelectedId(list.id)}
                  className={cn(
                    "w-full text-left rounded-xl border transition-all p-4 flex flex-col gap-3",
                    isActive
                      ? "border-primary/40 bg-blue-50/60 shadow-sm ring-1 ring-primary/20"
                      : "border-border bg-white hover:shadow-sm hover:border-gray-300"
                  )}
                  data-testid={`shortlist-item-${list.id}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
                      style={{ backgroundColor: list.color + "22" }}
                    >
                      {list.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={cn("font-bold text-sm leading-tight truncate", isActive ? "text-primary" : "text-foreground")}>
                        {list.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {list.candidateIds.length} candidate{list.candidateIds.length !== 1 ? "s" : ""} · {list.createdAt}
                      </p>
                    </div>
                    <div className="w-1.5 h-full min-h-[36px] rounded-full shrink-0" style={{ backgroundColor: list.color }} />
                  </div>

                  {avatars.length > 0 && (
                    <div className="flex items-center gap-1">
                      {avatars.map((av, i) => (
                        <div
                          key={i}
                          className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-primary border-2 border-white flex items-center justify-center text-[10px] font-bold -ml-1 first:ml-0 shadow-sm"
                        >
                          {av}
                        </div>
                      ))}
                      {list.candidateIds.length > 4 && (
                        <span className="text-[10px] text-muted-foreground font-semibold ml-1">
                          +{list.candidateIds.length - 4} more
                        </span>
                      )}
                    </div>
                  )}
                </motion.button>
              );
            })}

            <button
              onClick={() => setShowCreate(true)}
              className="w-full rounded-xl border-2 border-dashed border-gray-200 p-4 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-blue-50/30 transition-all"
            >
              <Plus className="w-4 h-4" />
              Create new list
            </button>
          </div>

          {/* Right: candidate detail panel */}
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col gap-4 min-w-0"
              >
                {/* Panel header */}
                <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
                  <div className="p-5 flex items-center justify-between gap-4" style={{ borderBottom: `3px solid ${selected.color}` }}>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                        style={{ backgroundColor: selected.color + "22" }}
                      >
                        {selected.emoji}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-foreground">{selected.name}</h2>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {selected.candidateIds.length} candidate{selected.candidateIds.length !== 1 ? "s" : ""} · Created {selected.createdAt}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {selected.candidateIds.length >= 2 && (
                        <Link href="/compare">
                          <Button size="sm" variant="outline" className="gap-1.5 font-semibold text-xs">
                            <GitCompareArrows className="w-3.5 h-3.5" />
                            Compare All
                          </Button>
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${selected.name}"?`)) {
                            deleteShortlist(selected.id);
                            setSelectedId(shortlists.find(s => s.id !== selected.id)?.id ?? null);
                            toast.success("Shortlist deleted");
                          }
                        }}
                        className="p-2 rounded-lg border border-gray-200 text-muted-foreground hover:border-red-200 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Delete shortlist"
                        data-testid={`delete-shortlist-${selected.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 divide-x divide-border px-2 py-3">
                    {[
                      {
                        label: "Avg TFES",
                        value: selected.candidateIds.length
                          ? Math.round(
                              selected.candidateIds.reduce((s, id) => {
                                const c = mockCandidates.find(x => x.id === id);
                                return s + (c?.tfes ?? 0);
                              }, 0) / selected.candidateIds.length
                            )
                          : "—",
                        unit: "/100",
                        color: "#7C3AED",
                      },
                      {
                        label: "Avg AI Match",
                        value: selected.candidateIds.length
                          ? Math.round(
                              selected.candidateIds.reduce((s, id) => {
                                const c = mockCandidates.find(x => x.id === id);
                                return s + (c?.aiMatch ?? 0);
                              }, 0) / selected.candidateIds.length
                            )
                          : "—",
                        unit: "%",
                        color: "#0891B2",
                      },
                      {
                        label: "Total Earned",
                        value: "₹" + (
                          selected.candidateIds.reduce((s, id) => {
                            const c = mockCandidates.find(x => x.id === id);
                            return s + (c?.earned ?? 0);
                          }, 0) / 1000
                        ).toFixed(0) + "K",
                        unit: "",
                        color: "#16A34A",
                      },
                    ].map(stat => (
                      <div key={stat.label} className="flex flex-col items-center py-2 px-4">
                        <span className="font-mono font-bold text-xl" style={{ color: stat.color }}>
                          {stat.value}{stat.unit}
                        </span>
                        <span className="text-[11px] font-medium text-muted-foreground mt-0.5">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Candidate cards */}
                {selected.candidateIds.length === 0 ? (
                  <div className="py-16 flex flex-col items-center gap-3 bg-white rounded-xl border border-dashed border-gray-300">
                    <Users className="w-10 h-10 text-gray-300" />
                    <h3 className="font-bold text-foreground">No candidates yet</h3>
                    <p className="text-sm text-muted-foreground text-center max-w-xs">
                      Use the "Save to List" button on any candidate card to add them here.
                    </p>
                    <Link href="/">
                      <Button variant="outline" className="gap-2 mt-1 font-semibold">
                        <ArrowLeft className="w-4 h-4" /> Browse Talent Hub
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    <AnimatePresence>
                      {selected.candidateIds.map(id => (
                        <CandidateMiniCard key={id} candidateId={id} shortlistId={selected.id} />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {showCreate && (
          <CreateModal
            onClose={() => setShowCreate(false)}
            onCreated={id => setSelectedId(id)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
