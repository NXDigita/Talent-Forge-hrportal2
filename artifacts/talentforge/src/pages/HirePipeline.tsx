import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pipelineProjects } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { FileText, MoreHorizontal, CheckCircle2, CircleDashed, LayoutGrid, List } from "lucide-react";

export default function HirePipeline() {
  const [view, setView] = useState<"table"|"kanban">("table");

  const STAGES = [
    { label: "Posted", count: 1, color: "bg-gray-500" },
    { label: "AI Matched", count: 3, color: "bg-teal-500" },
    { label: "Invites Sent", count: 2, color: "bg-purple-500" },
    { label: "Applications", count: 17, color: "bg-blue-500" },
    { label: "In Review", count: 2, color: "bg-amber-500" },
    { label: "Working", count: 1, color: "bg-indigo-500" },
    { label: "Completed", count: 8, color: "bg-green-500" },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hire Pipeline</h1>
          <p className="text-muted-foreground mt-1">Manage active projects and applicant flows.</p>
        </div>
        <div className="flex bg-white border border-border rounded-lg p-1">
          <Button variant={view==="table"?"default":"ghost"} size="sm" onClick={()=>setView("table")} className="h-8">
            <List className="w-4 h-4 mr-2" /> Table
          </Button>
          <Button variant={view==="kanban"?"default":"ghost"} size="sm" onClick={()=>setView("kanban")} className="h-8">
            <LayoutGrid className="w-4 h-4 mr-2" /> Kanban
          </Button>
        </div>
      </div>

      <div className="w-full overflow-x-auto pb-6 mb-2">
        <div className="flex items-center gap-3 min-w-max">
          {STAGES.map((stage, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="bg-white border border-border rounded-full px-4 py-2 shadow-sm flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${stage.color}`}></div>
                <span className="text-sm font-semibold text-foreground">{stage.label}</span>
                <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-bold">{stage.count}</span>
              </div>
              {i < STAGES.length - 1 && <div className="w-8 h-[2px] bg-gray-200"></div>}
            </div>
          ))}
        </div>
      </div>

      {view === "table" ? (
        <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b border-border text-xs uppercase text-muted-foreground font-semibold">
              <tr>
                <th className="px-6 py-4 w-8"></th>
                <th className="px-6 py-4">Project Title</th>
                <th className="px-6 py-4">Budget</th>
                <th className="px-6 py-4">Candidates</th>
                <th className="px-6 py-4">Stage</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pipelineProjects.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className={`w-2.5 h-2.5 rounded-full bg-${p.color}-500 ring-4 ring-${p.color}-50`}></div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-foreground text-base">{p.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{p.daysLeft > 0 ? `${p.daysLeft} days left` : 'Finished'}</div>
                  </td>
                  <td className="px-6 py-4 font-mono font-bold text-gray-700">
                    ₹{p.budget.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    {p.candidates > 0 ? (
                      <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2.5 py-1 rounded font-semibold text-xs border border-blue-100">
                        <FileText className="w-3.5 h-3.5" /> {p.candidates} Apps
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-700">{p.stage}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant={p.status === 'COMPLETE' ? 'default' : 'outline'} size="sm" className="font-semibold">
                      {p.status === 'COMPLETE' ? 'Pay Now' : p.status === 'WORKING' ? 'Manage' : 'Review'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-5 gap-4 overflow-x-auto min-w-[1000px] items-start">
          {["Posted", "Invited", "In Review", "Working", "Complete"].map(stage => {
            const items = pipelineProjects.filter(p => p.stage === stage || (stage === "Invited" && p.stage === "Invited"));
            return (
              <div key={stage} className="bg-gray-50 rounded-xl border border-border p-3 flex flex-col gap-3 h-full min-h-[400px]">
                <div className="flex items-center justify-between mb-1 px-1">
                  <h3 className="font-bold text-sm text-foreground">{stage}</h3>
                  <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2 py-0.5 rounded">{items.length}</span>
                </div>
                {items.map(p => (
                  <motion.div layoutId={p.id} key={p.id} className="bg-white border border-border rounded-lg p-3 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-${p.color}-50 text-${p.color}-700`}>{p.status}</span>
                      <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <h4 className="font-semibold text-sm leading-tight mb-3 text-foreground">{p.title}</h4>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-mono text-xs font-bold text-gray-600">₹{p.budget/1000}k</span>
                      {p.candidates > 0 && <span className="text-xs font-semibold text-blue-600">{p.candidates} Apps</span>}
                    </div>
                  </motion.div>
                ))}
              </div>
            )
          })}
        </div>
      )}
    </div>
  );
}
