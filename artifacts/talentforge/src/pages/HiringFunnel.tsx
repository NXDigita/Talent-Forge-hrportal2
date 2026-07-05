import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, Legend,
} from "recharts";
import { mockCandidates, funnelTrendData, hiredCandidates } from "@/data/mockData";
import { useActivity } from "@/context/ActivityContext";
import { useShortlist } from "@/context/ShortlistContext";
import { OpportunitiesPanel } from "@/components/talent/OpportunitiesPanel";
import { TrendingUp, Users, Eye, Send, Bookmark, CheckCircle2, Clock } from "lucide-react";

const DOMAIN_COLORS = ["#2563EB", "#7C3AED", "#0891B2", "#16A34A", "#D97706", "#E11D48"];

export default function HiringFunnel() {
  const { viewedIds, invitedIds } = useActivity();
  const { totalCandidates: shortlistedCount } = useShortlist();

  const totalPool = mockCandidates.length;
  const BASE = { discovered: 42, viewed: 27, shortlisted: 14, invited: 9, interviewed: 5 };
  const totalHired = hiredCandidates.length;

  const stages = [
    { label: "Discovered", value: BASE.discovered + totalPool, icon: Users, color: "#94A3B8" },
    { label: "Viewed", value: BASE.viewed + viewedIds.length, icon: Eye, color: "#2563EB" },
    { label: "Shortlisted", value: BASE.shortlisted + shortlistedCount, icon: Bookmark, color: "#7C3AED" },
    { label: "Invited", value: BASE.invited + invitedIds.length, icon: Send, color: "#D97706" },
    { label: "Interviewed", value: BASE.interviewed, icon: Clock, color: "#0891B2" },
    { label: "Hired", value: totalHired, icon: CheckCircle2, color: "#16A34A" },
  ];

  const funnelChartData = stages.map(s => ({ name: s.label, value: s.value, fill: s.color }));

  const overallConversion = ((totalHired / stages[0].value) * 100).toFixed(1);
  const inviteToHireConversion = ((totalHired / stages[3].value) * 100).toFixed(1);

  const domainCounts = hiredCandidates.reduce<Record<string, number>>((acc, c) => {
    acc[c.domain] = (acc[c.domain] || 0) + 1;
    return acc;
  }, {});
  const domainData = Object.entries(domainCounts).map(([domain, count]) => ({ domain, count }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-12 max-w-[1400px] mx-auto flex flex-col gap-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-foreground">Hiring Funnel Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Track how candidates move from discovery to hire, and where the drop-off happens.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-border rounded-xl p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Overall Conversion</p>
          <h3 className="text-2xl font-bold font-mono mt-2 mb-1 text-primary">{overallConversion}%</h3>
          <p className="text-xs font-semibold text-muted-foreground">Discovered → Hired</p>
        </div>
        <div className="bg-white border border-border rounded-xl p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Invite → Hire Rate</p>
          <h3 className="text-2xl font-bold font-mono mt-2 mb-1 text-amber-600">{inviteToHireConversion}%</h3>
          <p className="text-xs font-semibold text-muted-foreground">Of invited candidates get hired</p>
        </div>
        <div className="bg-white border border-border rounded-xl p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Avg Time to Hire</p>
          <h3 className="text-2xl font-bold font-mono mt-2 mb-1 text-green-600">48 hrs</h3>
          <p className="text-xs font-semibold flex items-center gap-1">
            <span className="text-green-600 bg-green-50 px-1 rounded">-92%</span>
            <span className="text-muted-foreground">vs 30-60 days traditional</span>
          </p>
        </div>
      </div>

      <OpportunitiesPanel />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-foreground mb-1">Candidate Funnel</h3>
          <p className="text-xs text-muted-foreground mb-6">
            Live counts reflect your current session activity, layered on top of platform history.
          </p>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelChartData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F3F4F6" />
                <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  width={90}
                  tick={{ fill: "#374151", fontSize: 13, fontWeight: 600 }}
                />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={28}>
                  {funnelChartData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-4">
            {stages.map((s, i) => {
              const prev = i > 0 ? stages[i - 1].value : s.value;
              const pct = i > 0 ? ((s.value / prev) * 100).toFixed(0) : "100";
              return (
                <div key={s.label} className="text-center border border-border rounded-lg py-2 px-1 bg-gray-50/50">
                  <s.icon className="w-3.5 h-3.5 mx-auto mb-1" style={{ color: s.color }} />
                  <p className="text-[11px] font-semibold text-foreground">{s.value}</p>
                  <p className="text-[10px] text-muted-foreground">{i > 0 ? `${pct}%` : "start"}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-border rounded-xl p-6 shadow-sm flex flex-col">
          <h3 className="font-bold text-foreground mb-1">Hires by Domain</h3>
          <p className="text-xs text-muted-foreground mb-4">Distribution of successful hires so far</p>
          <div className="flex-1 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={domainData}
                  dataKey="count"
                  nameKey="domain"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={2}
                >
                  {domainData.map((_, i) => (
                    <Cell key={i} fill={DOMAIN_COLORS[i % DOMAIN_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => <span className="text-xs text-foreground">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-bold text-foreground">Weekly Pipeline Activity</h3>
            <p className="text-xs text-muted-foreground mt-1">Invites sent vs. interviews vs. hires closed</p>
          </div>
          <div className="flex gap-3">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-600">
              <div className="w-3 h-3 bg-amber-500 rounded" /> Invited
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-cyan-600">
              <div className="w-3 h-3 bg-cyan-600 rounded" /> Interviewed
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-green-600">
              <div className="w-3 h-3 bg-green-600 rounded" /> Hired
            </span>
          </div>
        </div>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={funnelTrendData}>
              <defs>
                <linearGradient id="colorInvited" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D97706" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#D97706" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorInterviewed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0891B2" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#0891B2" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorHired" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16A34A" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="week" tickLine={false} axisLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Area type="monotone" dataKey="invited" stroke="#D97706" strokeWidth={2} fill="url(#colorInvited)" />
              <Area type="monotone" dataKey="interviewed" stroke="#0891B2" strokeWidth={2} fill="url(#colorInterviewed)" />
              <Area type="monotone" dataKey="hired" stroke="#16A34A" strokeWidth={3} fill="url(#colorHired)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-5 flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h4 className="font-bold text-indigo-900 text-sm">Biggest drop-off: Shortlisted → Invited</h4>
          <p className="text-sm text-indigo-700/90 mt-0.5">
            Candidates you shortlist convert to invites at a lower rate than other stages. Try using the
            suggested outreach drafts in the "For You" feed to close this gap faster.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
