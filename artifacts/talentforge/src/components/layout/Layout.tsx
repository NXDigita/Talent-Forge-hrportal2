import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { CompareTray } from "@/components/talent/CompareTray";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 md:ml-[240px]">
        <Navbar />
        <main className="flex-1 p-6 pt-[88px] overflow-auto">
          {children}
        </main>
      </div>
      <CompareTray />
    </div>
  );
}
