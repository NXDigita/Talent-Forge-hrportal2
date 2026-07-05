import { motion } from "framer-motion";
import { useParams, Link } from "wouter";
import { useEffect } from "react";
import { mockCandidates } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { MessageSquare, Mail, Award, CheckCircle2, FileText, ChevronRight, ExternalLink } from "lucide-react";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart, CartesianGrid, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import toast from "react-hot-toast";
import { LiveViewerCount } from "@/components/talent/LiveViewerCount";
import { LiveSignalDot } from "@/components/talent/LiveSignal";
import { useActivity } from "@/context/ActivityContext";

export default function CandidateJourney() {
  const { id } = useParams();
  const candidate = mockCandidates.find(c => c.id === id) || mockCandidates[0];
  const { recordView, recordInvite } = useActivity();

  useEffect(() => {
    recordView(candidate.id);
  }, [candidate.id]);

  const onInvite = () => {
    recordInvite(candidate.id);
    toast.success(`Invitation sent to ${candidate.name}!`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="pb-24">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
        
        {/* HEADER CARD */}
        <div className="bg-white rounded-xl shadow-md border border-border p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          
          <div className="flex items-center gap-5 z-10">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-3xl font-bold text-primary shadow-sm border border-white">
              {candidate.avatar}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-foreground">{candidate.name}</h1>
                <span className="px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-purple-100 text-purple-700">
                  {candidate.tier} Tier
                </span>
                <span className="px-2.5 py-1 rounded text-xs font-bold bg-green-100 text-green-700">
                  {candidate.tfes}/100 TFES
                </span>
              </div>
              <p className="text-muted-foreground mt-1 font-medium">{candidate.title}</p>
              <div className="flex items-center gap-3 mt-3 text-sm font-medium text-foreground">
                <span><strong className="text-primary">{candidate.simsRun}</strong> simulations</span>
                <span className="text-gray-300">•</span>
                <span><strong className="text-primary">{candidate.projects}</strong> projects</span>
                <span className="text-gray-300">•</span>
                <span><strong className="text-primary">{candidate.badges}</strong> NFT badges</span>
                <span className="text-gray-300">•</span>
                <span className="font-mono text-green-600 font-bold tracking-tight">₹{(candidate.earned/100000).toFixed(2)}L earned</span>
              </div>
              {(candidate as any).liveSignal && (
                <LiveSignalDot
                  type={(candidate as any).liveSignal.type}
                  label={(candidate as any).liveSignal.label}
                  className="mt-2"
                />
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-3 w-full md:w-auto z-10">
            <LiveViewerCount candidateId={candidate.id} />
            <div className="flex w-full md:w-auto gap-2">
              <Button variant="outline" className="flex-1 md:flex-none font-semibold">
                <MessageSquare className="w-4 h-4 mr-2" /> Message
              </Button>
              <Button className="flex-1 md:flex-none font-semibold shadow-sm" onClick={onInvite}>
                <Mail className="w-4 h-4 mr-2" /> Invite to Project
              </Button>
            </div>
            <p className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Last active {candidate.lastActive} · Response rate: {candidate.responseRate}%
            </p>
          </div>
        </div>

        {/* TFES BREAKDOWN */}
        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-border bg-gray-50/50">
            <h2 className="text-lg font-bold text-foreground">Talent Forge Employability Score (TFES)</h2>
          </div>
          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="flex flex-col items-center border-b lg:border-b-0 lg:border-r border-gray-100 pb-6 lg:pb-0">
              <ScoreGauge score={candidate.tfes} size={180} />
              <div className="mt-4 px-3 py-1 bg-green-50 text-green-700 text-sm font-bold rounded-full flex items-center gap-1">
                ↑ +5 this month
              </div>
            </div>
            
            <div className="space-y-4 px-2">
              <ProgressBar label="Technical Aptitude" progress={candidate.scoreBreakdown.technical} />
              <ProgressBar label="Domain Knowledge" progress={candidate.scoreBreakdown.domain} />
              <ProgressBar label="Problem Solving" progress={candidate.scoreBreakdown.problemSolving} />
              <ProgressBar label="Communication" progress={candidate.scoreBreakdown.communication} />
              <ProgressBar label="Collaboration" progress={candidate.scoreBreakdown.collaboration} />
              <ProgressBar label="Consistency" progress={candidate.scoreBreakdown.consistency} />
            </div>

            <div className="h-[250px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={[
                  { subject: 'Tech', A: candidate.scoreBreakdown.technical, fullMark: 100 },
                  { subject: 'Domain', A: candidate.scoreBreakdown.domain, fullMark: 100 },
                  { subject: 'Problem', A: candidate.scoreBreakdown.problemSolving, fullMark: 100 },
                  { subject: 'Comm', A: candidate.scoreBreakdown.communication, fullMark: 100 },
                  { subject: 'Collab', A: candidate.scoreBreakdown.collaboration, fullMark: 100 },
                  { subject: 'Consist', A: candidate.scoreBreakdown.consistency, fullMark: 100 },
                ]}>
                  <PolarGrid stroke="#E5E7EB" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B7280', fontSize: 11 }} />
                  <Radar name="Candidate" dataKey="A" stroke="#2563EB" fill="#3B82F6" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* CHARTS & TABLES GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-border rounded-xl shadow-sm p-6">
            <h3 className="text-base font-bold text-foreground mb-6">TFES Progression — Last 12 Months</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={candidate.progression.map((s:number, i:number) => ({ month: ['J','F','M','A','M','J','J','A','S','O','N','D'][i], score: s }))}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                  <YAxis domain={[50, 100]} axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Area type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" activeDot={{ r: 6, fill: '#2563EB', stroke: '#fff', strokeWidth: 2 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-border bg-gray-50/50 flex justify-between items-center">
              <h3 className="text-base font-bold text-foreground">Simulation History</h3>
              <Button variant="ghost" size="sm" className="h-8 text-xs font-semibold text-primary">View All <ChevronRight className="w-3 h-3 ml-1" /></Button>
            </div>
            <div className="flex-1 overflow-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-white border-b border-border">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Run #</th>
                    <th className="px-6 py-3 font-semibold">Project</th>
                    <th className="px-6 py-3 font-semibold">Score</th>
                    <th className="px-6 py-3 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {candidate.simHistory.map((sim:any, i:number) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-3 font-mono text-xs text-muted-foreground">{sim.run}</td>
                      <td className="px-6 py-3 font-medium text-foreground">{sim.project}</td>
                      <td className="px-6 py-3">
                        <span className={`font-mono font-bold ${sim.score >= 90 ? 'text-green-600' : sim.score >= 80 ? 'text-blue-600' : 'text-amber-600'}`}>
                          {sim.score}/100
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right">
                        {sim.status === 'Minted' ? (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-semibold bg-green-50 text-green-700">
                            <CheckCircle2 className="w-3 h-3" /> Minted
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-semibold bg-amber-50 text-amber-700">
                            ⚠ Partial
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {candidate.simHistory.length === 0 && (
                     <tr><td colSpan={4} className="text-center py-8 text-muted-foreground">No recent simulation data</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* NFT WALL */}
        {candidate.credentials.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Award className="w-6 h-6 text-purple-600" />
              Verified Credentials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {candidate.credentials.map((cred:any, i:number) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                >
                  <div className="absolute -right-6 -top-6 w-20 h-20 bg-purple-100 rounded-full blur-xl group-hover:bg-purple-200 transition-colors"></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-2">
                      <div className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-xl">
                        {i === 0 ? '⚡' : i === 1 ? '🔧' : i === 2 ? '📡' : '🤖'}
                      </div>
                      <span className="font-mono text-xs font-bold text-[#7C3AED] bg-purple-50 px-2 py-0.5 rounded">{cred.score}/100</span>
                    </div>
                    <h4 className="font-bold text-foreground text-sm leading-tight mb-1">{cred.title}</h4>
                    <p className="text-xs text-muted-foreground font-mono truncate mb-3">{cred.id}</p>
                    
                    <div className="flex flex-col gap-1.5 pt-3 border-t border-gray-100">
                      <span className="text-[10px] font-semibold text-green-700 bg-green-50 px-2 py-1 rounded flex items-center gap-1 uppercase tracking-wider">
                        <CheckCircle2 className="w-3 h-3" /> CIE Engine Certified
                      </span>
                      <Link href={`/verify/${cred.id.replace('...', '')}`} className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 group-hover:underline">
                        <ExternalLink className="w-3 h-3" /> Verify on Chain
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* FIXED BOTTOM ACTION BAR */}
      <div className="fixed bottom-0 left-0 md:left-[240px] right-0 bg-white border-t border-border p-4 shadow-[0_-4px_15px_-3px_rgba(0,0,0,0.05)] z-40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="hidden sm:flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold text-sm">
            {candidate.avatar}
          </div>
          <div>
            <h4 className="font-bold text-sm text-foreground">{candidate.name}</h4>
            <p className="text-xs font-medium text-muted-foreground">{candidate.tier} {candidate.domain} · TFES {candidate.tfes}</p>
          </div>
        </div>
        
        <div className="flex flex-1 sm:flex-none w-full sm:w-auto items-center gap-3">
          <div className="flex items-center bg-gray-50 border border-border rounded-md px-3 h-10 hidden md:flex">
            <span className="text-muted-foreground font-semibold mr-1">₹</span>
            <input type="number" placeholder="Budget" className="bg-transparent w-24 outline-none font-mono text-sm font-bold" />
          </div>
          <Button size="lg" className="w-full sm:w-auto font-bold shadow-sm" onClick={onInvite}>
            💼 Post Project & Invite {candidate.name.split(' ')[0]} →
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
