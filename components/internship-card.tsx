export type InternshipImpact = { value: string; label: string }

export type Internship = {
  role?: string
  company?: string
  summary?: string
  period?: string // e.g. "May 2026 \u2013 Jul 2026"
  impact?: InternshipImpact[] // optional; omit for internships without numbers
}

export function InternshipCard({ internship }: { internship: Internship }) {
  const { role, company, summary, period, impact } = internship

  if (!role) {
    return (
      <div className="rounded-[10px] p-6 bg-card border border-dashed border-border">
        <span className="t-tag inline-block rounded-[6px] px-2 mb-2 text-fore2 border border-border">
          Internship
        </span>
        <p className="t-body text-fore2">Details to be added</p>
      </div>
    )
  }

  return (
    <div className="h-full rounded-[10px] p-6 bg-card border border-border">
      <span className="t-tag inline-block rounded-[6px] px-2 mb-2 text-primary border border-primary">
        Internship
      </span>
      <h3 className="t-card-title text-foreground">{role}</h3>
      <p className="t-meta tnum mb-2">
        {company}
        {period ? ` · ${period}` : ""}
      </p>
      <p className="t-body text-fore2">{summary}</p>
      {impact && impact.length > 0 && (
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-4">
          {impact.map((item) => (
            <div key={item.label} className="flex min-w-0 flex-col gap-1">
              <span className="tnum text-[16px] font-semibold leading-[1.35] text-foreground">{item.value}</span>
              <span className="t-label [overflow-wrap:anywhere]">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
