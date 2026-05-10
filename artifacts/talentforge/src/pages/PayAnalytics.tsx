import { motion } from "framer-motion";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { spendChartData, paymentHistory } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { useState } from "react";
import toast from "react-hot-toast";
import { Lock, ArrowUpRight, TrendingDown, CheckCircle2 } from "lucide-react";

export default function PayAnalytics() {
  const [releaseModalOpen, setReleaseModalOpen] = useState(false);
  const [activeEscrowId, setActiveEscrowId] = useState<number | null>(null);

  const handleRelease = () => {
    setReleaseModalOpen(false);
    toast.success("Payment of ₹7,333 released to Arjun K.'s wallet!", { duration: 4000 });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-12 max-w-[1400px] mx-auto flex flex-col gap-6">
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Platform Spend", value: "₹3,24,000", sub: "vs ₹8.1L industry avg", trend: "-60%", positive: true },
          { label: "Projects Completed", value: "18", sub: "Zero failed deliveries", positive: true },
          { label: "Avg Candidate Rating", value: "4.8★", sub: "Across 47 hire events", isAmber: true },
          { label: "Avg Time to Match", value: "48 hrs", sub: "vs 30-60 days traditional", positive: true }
        ].map((s, i) => (
          <div key={i} className="bg-white border border-border rounded-xl p-5 shadow-sm">
            <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
            <h3 className={`text-2xl font-bold font-mono mt-2 mb-1 ${s.isAmber ? 'text-amber-600' : 'text-primary'}`}>{s.value}</h3>
            <p className="text-xs font-semibold flex items-center gap-1">
              {s.trend && <span className="text-green-600 bg-green-50 px-1 rounded">{s.trend}</span>}
              <span className="text-muted-foreground">{s.sub}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-border rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-foreground">Monthly Spend vs Industry Avg</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-500"><div className="w-3 h-3 bg-gray-200 rounded"></div> Industry</span>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-primary"><div className="w-3 h-3 bg-primary rounded"></div> Our Platform</span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendChartData}>
                <defs>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis tickLine={false} axisLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} tickFormatter={v=>`₹${v/1000}k`} />
                <Tooltip />
                <Area type="monotone" dataKey="industry" stroke="#9CA3AF" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                <Area type="monotone" dataKey="spend" stroke="#2563EB" strokeWidth={3} fill="url(#colorSpend)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 shadow-md text-white flex flex-col">
          <div className="flex items-center gap-2 mb-2 text-gray-400">
            <Lock className="w-4 h-4" /> <span className="font-semibold text-sm tracking-wider uppercase">Active Escrow</span>
          </div>
          <h2 className="text-4xl font-mono font-bold text-white tracking-tight">₹85,000</h2>
          <p className="text-sm text-gray-400 mt-1 mb-8">Secured via Smart Contracts</p>

          <div className="flex-1 overflow-y-auto space-y-4">
            <div className="bg-white/10 rounded-lg p-3 border border-white/10">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded">Milestone 2/3</span>
                <span className="font-mono text-sm font-bold">₹22,000</span>
              </div>
              <h4 className="font-medium text-sm text-gray-200">ESP32 IoT Dashboard · Arjun K.</h4>
              <Button className="w-full mt-3 bg-white text-black hover:bg-gray-100 font-bold" size="sm" onClick={()=>setReleaseModalOpen(true)}>
                Review & Release
              </Button>
            </div>
            
            <div className="bg-white/5 rounded-lg p-3 border border-white/5">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">In Progress</span>
                <span className="font-mono text-sm font-bold">₹35,000</span>
              </div>
              <h4 className="font-medium text-sm text-gray-300">Firmware Sensor Array · Priya S.</h4>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-border">
          <h3 className="font-bold text-foreground">Payment History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-xs uppercase text-muted-foreground font-semibold">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Project</th>
                <th className="px-6 py-3">Candidate</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paymentHistory.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/50">
                  <td className="px-6 py-3 whitespace-nowrap text-muted-foreground">{row.date}</td>
                  <td className="px-6 py-3 font-medium text-foreground">{row.project}</td>
                  <td className="px-6 py-3 text-muted-foreground">{row.candidate}</td>
                  <td className="px-6 py-3 font-mono font-bold text-green-700">₹{row.amount.toLocaleString()}</td>
                  <td className="px-6 py-3"><span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-semibold">{row.type}</span></td>
                  <td className="px-6 py-3"><span className="text-green-600 font-semibold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5"/> Completed</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={releaseModalOpen} onOpenChange={setReleaseModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Release Escrow Payment</DialogTitle>
            <DialogDescription>Milestone 2 of 3 · ESP32 IoT Dashboard</DialogDescription>
          </DialogHeader>
          <div className="py-4 flex flex-col gap-4">
            <div className="bg-green-50 text-green-800 p-4 rounded-lg border border-green-200 text-center">
              <span className="block text-sm font-medium mb-1">Amount to Release</span>
              <span className="text-3xl font-mono font-bold">₹7,333</span>
            </div>
            <div className="space-y-2 bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 className="w-4 h-4 text-green-500" /> Auto-verified by CIE Engine</div>
              <div className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 className="w-4 h-4 text-green-500" /> AI code quality score: 94/100</div>
              <div className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 className="w-4 h-4 text-green-500" /> All test suites passing</div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={()=>setReleaseModalOpen(false)}>Request Revision</Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={handleRelease}>Confirm Release ₹7,333 →</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
