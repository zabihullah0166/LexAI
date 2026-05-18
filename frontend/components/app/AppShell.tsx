"use client";

import { useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Sidebar } from "@/components/app/Sidebar";
import { MobileBottomNav } from "@/components/app/MobileBottomNav";
import { useDocuments } from "@/lib/api/queries";
import { useUiStore } from "@/stores/ui-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { data } = useDocuments(0, 20);
  const recent = data?.items ?? [];
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);
  const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1280) setSidebarOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [sidebarOpen, setSidebarOpen]);

  return (
    <div className="flex min-h-screen bg-surface-primary">
      <div
        className={cn(
          "fixed inset-0 z-40 bg-content-primary/30 backdrop-blur-sm transition-opacity xl:hidden",
          sidebarOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!sidebarOpen}
        onClick={() => setSidebarOpen(false)}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-full w-[240px] flex-col border-r border-line bg-white transition-transform xl:static xl:z-0 xl:translate-x-0",
          sidebarOpen ? "translate-x-0 shadow-float" : "-translate-x-full xl:translate-x-0"
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-end border-b border-line px-3 xl:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <Sidebar recent={recent} className="min-h-0 flex-1 overflow-y-auto" />
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-line bg-surface-primary/95 px-4 backdrop-blur md:px-6 xl:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <span className="font-display text-lg text-content-primary">
            Lex<span className="text-accent">AI</span>
          </span>
          <span className="w-10" />
        </header>

        <main className="min-h-0 flex-1 pb-20 md:pb-6">{children}</main>
      </div>

      <MobileBottomNav />
    </div>
  );
}
