"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/analyze", label: "Analyze", icon: UploadCloud },
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/dashboard#recent-activity", label: "Docs", icon: FileText },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 flex border-t border-line bg-white px-2 py-2 md:hidden">
      {items.map((item) => {
        const Icon = item.icon;
        const active =
          item.href.split("#")[0] === pathname ||
          (pathname?.startsWith("/analyze") && item.href === "/analyze");
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-[11px] font-medium transition-colors",
              active ? "text-accent" : "text-content-muted"
            )}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
