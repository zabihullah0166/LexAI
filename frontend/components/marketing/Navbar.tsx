import Link from "next/link";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#features", label: "Product" },
  { href: "#pricing", label: "Pricing" },
  { href: "#docs", label: "Docs" },
  { href: "#blog", label: "Blog" },
  { href: "#company", label: "Company" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface-primary/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-display text-xl tracking-tight text-content-primary">
          Lex<span className="text-accent">AI</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-content-secondary transition-colors hover:text-content-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">Sign in</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/analyze">Start free</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
