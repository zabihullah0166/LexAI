export function HeroMockup() {
  return (
    <div className="relative overflow-hidden rounded-card border border-line bg-white p-4 shadow-none">
      <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
        <div>
          <p className="text-xs text-content-muted">Documents</p>
          <p className="font-display text-sm text-content-primary">MSA · Acme Corp</p>
        </div>
        <span className="rounded-full bg-risk-medium-bg px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-risk-medium-text">
          Med risk
        </span>
      </div>
      <div className="grid gap-3 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-2">
          <div className="rounded-lg border border-line bg-surface-secondary/80 p-3">
            <p className="label-caps mb-2">Flagged clauses</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-md border border-line bg-white px-3 py-2">
                <span className="text-xs font-medium text-content-primary">Liability cap</span>
                <span className="rounded-full bg-risk-high-bg px-2 py-0.5 text-[10px] font-semibold uppercase text-risk-high-text">
                  High
                </span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-line bg-white px-3 py-2">
                <span className="text-xs font-medium text-content-primary">IP assignment</span>
                <span className="rounded-full bg-risk-medium-bg px-2 py-0.5 text-[10px] font-semibold uppercase text-risk-medium-text">
                  Med
                </span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-line bg-white px-3 py-2">
                <span className="text-xs font-medium text-content-primary">Termination</span>
                <span className="rounded-full bg-risk-low-bg px-2 py-0.5 text-[10px] font-semibold uppercase text-risk-low-text">
                  Low
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-lg border border-line bg-surface-secondary/80 p-3">
            <p className="label-caps mb-2">Overall risk</p>
            <p className="font-display text-3xl text-risk-medium-text">64</p>
            <div className="mt-2 h-2 rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-red-500 opacity-90" />
          </div>
          <div className="rounded-lg border border-line bg-white p-3">
            <p className="label-caps mb-1">Executive summary</p>
            <p className="text-[11px] leading-relaxed text-content-secondary">
              Three agents flagged <strong>indemnity breadth</strong> and{" "}
              <strong>IP ownership</strong> as primary negotiation levers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
