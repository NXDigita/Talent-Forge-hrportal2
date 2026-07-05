import { Link, useLocation } from "wouter";
import { Hexagon, Users, LayoutList, CreditCard, ShieldCheck, Headphones, Building2, MessageSquare, Bookmark, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockThreads } from "@/data/mockData";
import { useShortlist } from "@/context/ShortlistContext";

const totalUnread = mockThreads.reduce((s, t) => s + t.unread, 0);

export function Sidebar() {
  const [location] = useLocation();
  const { shortlists } = useShortlist();

  const NAV_ITEMS = [
    { label: "Talent Hub", icon: Users, href: "/" },
    { label: "Hire Pipeline", icon: LayoutList, href: "/pipeline" },
    { label: "Messages", icon: MessageSquare, href: "/messages", badge: totalUnread },
    { label: "Shortlists", icon: Bookmark, href: "/shortlists", badge: shortlists.length },
    { label: "Pay & Analytics", icon: CreditCard, href: "/payments" },
    { label: "Hiring Funnel", icon: TrendingUp, href: "/analytics/funnel" },
    { label: "Verify Credentials", icon: ShieldCheck, href: "/verify/0x9f3a" },
  ];

  const SETTINGS_ITEMS = [
    { label: "Company Settings", icon: Building2 },
    { label: "Team Members", icon: Users },
    { label: "Support", icon: Headphones }
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-[240px] bg-card border-r border-border flex flex-col z-40 hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-border">
        <Hexagon className="w-6 h-6 text-[#7C3AED] fill-[#7C3AED]/20 mr-2" />
        <div className="flex flex-col">
          <span className="font-bold text-foreground leading-tight">TalentForge</span>
          <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
            HR Portal <span className="opacity-60 lowercase normal-case tracking-normal">by Nexoraai</span>
          </span>
        </div>
      </div>

      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shadow-sm">
            AL
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm text-foreground leading-tight">AutoSense Labs</span>
            <span className="text-[11px] text-muted-foreground">autosenselabs.com</span>
          </div>
        </div>
        <div className="mt-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
            Employer Pro
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.label} href={item.href}>
                <button
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors relative",
                    isActive
                      ? "bg-accent text-primary"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-primary rounded-r-full" />
                  )}
                  <item.icon className={cn("w-4 h-4 shrink-0", isActive ? "text-primary" : "text-muted-foreground")} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {"badge" in item && (item as any).badge > 0 && (
                    <span className={cn(
                      "flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full text-white text-[10px] font-bold",
                      item.label === "Shortlists" ? "bg-amber-500" : "bg-primary"
                    )}>
                      {(item as any).badge}
                    </span>
                  )}
                </button>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 mb-4 px-6 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Settings
        </div>
        <nav className="px-3 space-y-1">
          {SETTINGS_ITEMS.map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:bg-accent/60 hover:text-foreground transition-colors"
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">Monthly Spend</span>
          <span className="text-xl font-bold font-mono text-primary tracking-tight">₹3,24,000</span>
          <span className="text-[11px] text-green-600 dark:text-green-400 font-medium">vs ₹8.1L avg — 60% saved</span>
          <div className="w-full h-1.5 bg-border rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '40%' }} />
          </div>
        </div>
      </div>
    </aside>
  );
}
