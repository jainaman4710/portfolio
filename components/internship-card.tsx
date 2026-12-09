export type Internship = {
  role?: string
  company?: string
  summary?: string
}

export function InternshipCard({ internship }: { internship: Internship }) {
  const { role, company, summary } = internship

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
    <div className="rounded-[10px] p-6 bg-card border border-border">
      <span className="t-tag inline-block rounded-[6px] px-2 mb-2 text-primary border border-primary">
        Internship
      </span>
      <h3 className="t-card-title text-foreground">{role}</h3>
      <p className="t-meta mb-2">{company}</p>
      <p className="t-body text-fore2">{summary}</p>
    </div>
  )
}
