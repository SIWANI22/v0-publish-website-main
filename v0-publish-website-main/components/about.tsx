export function About() {
  const items = [
    { icon: "📍", content: <><strong>St. Louis, MO</strong> — Open to relocation</> },
    { icon: "🎓", content: <><strong>MS Business Analytics</strong> — Webster University, GPA 3.90/4.00 (May 2026)</> },
    { icon: "🏦", content: <>Experience across <strong>Banking · FinTech · Capital Markets · E-Commerce</strong></> },
    { icon: "✉️", content: <a href="mailto:siwani.sapkota06@gmail.com" className="text-[var(--gold)]">siwani.sapkota06@gmail.com</a> },
  ]

  const kpis = [
    { value: "5+", label: "Years Experience" },
    { value: "3.90", label: "GPA / 4.00" },
    { value: "500+", label: "Accounts Managed" },
    { value: "5", label: "Roles Across Industries" },
  ]

  return (
    <section id="about" className="py-16 md:py-20 px-5 md:px-14 bg-[var(--surface)]">
      <div className="text-[0.65rem] font-bold tracking-[0.32em] uppercase text-[var(--gold)] mb-2">Who I Am</div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-[1.15]">About Me</h2>
      <div className="w-9 h-[1.5px] bg-[var(--gold)] mt-4 mb-12" />

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-20 items-start">
        <div>
          <p className="text-[0.95rem] leading-[1.85] text-[rgba(221,230,240,0.78)] mb-4">
            Business Analytics professional with 5+ years spanning banking, FinTech, capital markets, and operations across Nepal and the United States. I specialize in turning complex data into strategic decisions — bridging the gap between business requirements and analytical deliverables for executive stakeholders.
          </p>
          <p className="text-[0.95rem] leading-[1.85] text-[rgba(221,230,240,0.78)] mb-4">
            Experienced in financial systems, KYC/AML compliance, dashboarding, and process improvement. Adept at stakeholder management, user story development, and building solutions that scale.
          </p>

          <div className="mt-7 flex flex-col gap-3">
            {items.map((item, i) => (
              <div
                key={i}
                className="reveal flex items-start gap-3 text-[0.84rem] text-[var(--sub)] px-4 py-3 border border-[rgba(200,168,75,0.08)] rounded-[var(--r)] hover:border-[var(--gold-b)] transition-colors"
              >
                <span className="text-[var(--gold)] flex-shrink-0 mt-px text-[0.95rem]">{item.icon}</span>
                <span className="text-[var(--text)]">{item.content}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {kpis.map((kpi, i) => (
            <div
              key={i}
              className="reveal border border-[var(--gold-b)] rounded-[var(--r)] p-5 bg-[var(--gold-dim)] hover:border-[rgba(200,168,75,0.35)] transition-colors"
            >
              <div className="font-serif text-[2.2rem] text-[var(--gold)] leading-none">{kpi.value}</div>
              <div className="text-[0.65rem] font-semibold tracking-[0.1em] uppercase text-[var(--sub2)] mt-2">{kpi.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
