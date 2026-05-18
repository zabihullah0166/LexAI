import Link from "next/link";
import { ArrowRight, FileText, Layers, Sparkles } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Button } from "@/components/ui/button";
import { MotionPage } from "@/components/motion-page";
import { HeroMockup } from "@/components/landing/HeroMockup";

const features = [
  {
    title: "Clause Extraction",
    body: "Identifies every significant clause: liability, IP, non-compete, termination, and more",
  },
  {
    title: "Risk Scoring",
    body: "Each clause scored 0–100 with explanation and negotiation advice",
  },
  {
    title: "Plain-English Summary",
    body: "Executive summary written for founders, not lawyers",
  },
  {
    title: "LangSmith Observability",
    body: "Every agent decision is traced and auditable",
  },
  {
    title: "Export & Share",
    body: "Download PDF reports or share links with your team",
  },
  {
    title: "Multi-format Support",
    body: "PDF, DOCX, and TXT files up to 50MB",
  },
];

const steps = [
  {
    title: "Upload your document",
    body: "Drag in a PDF or DOCX — we keep your contract private and encrypted in transit.",
    icon: FileText,
  },
  {
    title: "Three AI agents analyze in parallel",
    body: "Parser, clause extractor, and risk scorer coordinate through a LangGraph pipeline.",
    icon: Layers,
  },
  {
    title: "Clause-level report in under 30 seconds",
    body: "See prioritized risks, plain-English rationale, and ready-to-send redlines.",
    icon: Sparkles,
  },
];

const quotes = [
  {
    quote:
      "LexAI cut our vendor review cycle from days to under an hour. The risk badges are eerily accurate.",
    name: "Jordan Lee",
    role: "Founder, B2B SaaS",
  },
  {
    quote:
      "Finally a tool that speaks business English but still respects legal nuance. Our paralegals live in it.",
    name: "Priya Desai",
    role: "Paralegal, Series C startup",
  },
  {
    quote:
      "We use LexAI before every board pack. The LangSmith traces give us the audit trail we need.",
    name: "Marcus Cole",
    role: "VP Legal, Fintech",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-primary">
      <Navbar />
      <MotionPage>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="label-caps mb-4 text-accent">LexAI</p>
            <h1 className="font-display text-[40px] leading-[1.05] tracking-[-0.02em] text-content-primary md:text-[52px]">
              Legal contracts analyzed in seconds, not hours
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-content-secondary">
              Three specialized AI agents extract clauses, score risk, and explain every term — so
              you can negotiate with confidence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/analyze">
                  Start analyzing free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="#how-it-works">See how it works</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-content-muted">
              Trusted by 500+ startups and legal teams
            </p>
          </div>
          <div className="rounded-card border border-line bg-surface-secondary p-4 md:p-6">
            <HeroMockup />
          </div>
        </section>

        <section id="how-it-works" className="border-t border-line bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-3xl text-content-primary">How it works</h2>
            <p className="mt-2 max-w-2xl text-content-secondary">
              A disciplined pipeline designed for real agreements — not toy demos.
            </p>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.title} className="rounded-card border border-line bg-surface-primary p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-display text-xl text-content-primary">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-content-secondary">{s.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="features" className="border-t border-line py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-3xl text-content-primary">Everything you need</h2>
            <p className="mt-2 max-w-2xl text-content-secondary">
              Purpose-built workflows for NDAs, MSAs, employment agreements, and vendor paper.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {features.map((f) => (
                <div key={f.title} className="rounded-card border border-line bg-white p-6">
                  <h3 className="font-display text-lg text-content-primary">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-content-secondary">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="border-t border-line bg-surface-secondary py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-3xl text-content-primary">Loved by lean legal teams</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {quotes.map((q) => (
                <figure
                  key={q.name}
                  className="rounded-card border border-line bg-white p-6"
                >
                  <blockquote className="font-display text-lg italic leading-relaxed text-content-primary">
                    “{q.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-content-secondary">
                    <span className="font-medium text-content-primary">{q.name}</span> · {q.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-accent py-16 text-white">
          <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 px-6 md:flex-row md:items-center md:justify-between">
            <h2 className="font-display text-3xl tracking-tight">
              Ready to stop reading contracts manually?
            </h2>
            <Button variant="white" size="lg" asChild>
              <Link href="/analyze">Start analyzing free</Link>
            </Button>
          </div>
        </section>

        <footer id="company" className="border-t border-line bg-white py-12">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:justify-between">
            <div>
              <p className="font-display text-2xl text-content-primary">
                Lex<span className="text-accent">AI</span>
              </p>
              <p className="mt-2 max-w-xs text-sm text-content-secondary">
                Multi-agent contract intelligence for modern legal and business teams.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm md:grid-cols-3">
              <div className="space-y-2">
                <p className="label-caps">Product</p>
                <a className="block text-content-secondary hover:text-content-primary" href="#features">
                  Features
                </a>
                <Link className="block text-content-secondary hover:text-content-primary" href="/dashboard">
                  Dashboard
                </Link>
              </div>
              <div className="space-y-2">
                <p className="label-caps">Resources</p>
                <a className="block text-content-secondary hover:text-content-primary" href="#docs">
                  Docs
                </a>
                <a className="block text-content-secondary hover:text-content-primary" href="#blog">
                  Blog
                </a>
              </div>
              <div className="space-y-2">
                <p className="label-caps">Company</p>
                <a className="block text-content-secondary hover:text-content-primary" href="#company">
                  About
                </a>
                <a className="block text-content-secondary hover:text-content-primary" href="#pricing">
                  Pricing
                </a>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-line px-6 pt-6 text-xs text-content-muted md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} LexAI. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#privacy" className="hover:text-content-secondary">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-content-secondary">
                Terms
              </a>
            </div>
          </div>
        </footer>
      </MotionPage>
    </div>
  );
}
