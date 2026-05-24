const certifications = [
  { name: "Financial Modeling & Valuation Analyst (FMVA)", issuer: "Corporate Finance Institute" },
  { name: "Business Intelligence & Data Analyst (BIDA)", issuer: "Corporate Finance Institute" },
  { name: "Commercial Banking & Credit Analyst (CBCA)", issuer: "Corporate Finance Institute" },
  { name: "Financial Planning & Analysis (FP&A)", issuer: "Corporate Finance Institute" },
  { name: "SQL Certification", issuer: "Corporate Finance Institute" },
  { name: "Power BI Certification", issuer: "Corporate Finance Institute" },
  { name: "Tableau Certification", issuer: "Corporate Finance Institute" },
  { name: "SAP Certification", issuer: "SAP" },
  { name: "Microsoft Azure", issuer: "Microsoft" },
  { name: "AWS Certification", issuer: "Amazon Web Services" },
  { name: "Agile Certification", issuer: "Agile Alliance" },
  { name: "Google Analytics", issuer: "Google" }
]

export function Certifications() {
  return (
    <section id="certifications" className="py-16 md:py-20 px-5 md:px-14 bg-[var(--surface)]">
      <div className="text-[0.65rem] font-bold tracking-[0.32em] uppercase text-[var(--gold)] mb-2">Credentials</div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-[1.15]">Certifications</h2>
      <div className="w-9 h-[1.5px] bg-[var(--gold)] mt-4 mb-12" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {certifications.map((cert, i) => (
          <div
            key={i}
            className="reveal border border-[rgba(200,168,75,0.09)] rounded-[var(--r)] p-4 bg-[var(--surface2)] flex gap-3 items-center hover:border-[var(--gold-b)] transition-colors"
          >
            <div className="w-2 h-2 rounded-full bg-[var(--gold)] flex-shrink-0" />
            <div>
              <div className="text-[0.83rem] font-medium text-[var(--text)] leading-[1.35]">{cert.name}</div>
              <div className="text-[0.7rem] text-[var(--sub2)] mt-0.5">{cert.issuer}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
