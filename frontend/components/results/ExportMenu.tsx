"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, Copy, FileDown } from "lucide-react";

export function ExportMenu({
  onExportPdf,
  onCopyLink,
}: {
  onExportPdf?: () => void;
  onCopyLink?: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="border border-line" size="default">
          Export PDF
          <ChevronDown className="h-4 w-4 opacity-70" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 border border-line bg-white shadow-float">
        <DropdownMenuLabel className="text-xs font-medium text-content-muted">
          Report actions
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-line" />
        <DropdownMenuItem
          className="gap-2 text-sm"
          onSelect={(e) => {
            e.preventDefault();
            onExportPdf?.();
          }}
        >
          <FileDown className="h-4 w-4" />
          Download PDF
        </DropdownMenuItem>
        <DropdownMenuItem
          className="gap-2 text-sm"
          onSelect={(e) => {
            e.preventDefault();
            onCopyLink?.();
          }}
        >
          <Copy className="h-4 w-4" />
          Copy share link
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
