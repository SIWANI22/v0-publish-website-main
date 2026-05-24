"use client"

import { useState } from "react"

const experiences = [
  {
    role: "Operations Analyst",
    badge: { type: "pt", label: "Part-Time" },
    company: "American Dining Creations",
    location: "St. Louis, MO",
    date: "Oct 2024 – May 2026",
    points: [
      "Tracked and analyzed daily P&L metrics including sales volume, inventory, and labor KPIs; produced Excel-based operational reports supporting cost center analysis and inventory control.",
      "Maintained accurate transaction records and account reconciliations, supporting data integrity and operational reporting workflows."
    ]
  },
  {
    role: "Financial & Data Analytics Associate",
    badge: { type: "ft", label: "Full-Time" },
    company: "Siddhartha Bank Ltd.",
    location: "Kathmandu, Nepal · 500+ accounts",
    date: "Aug 2022 – Aug 2024",
    points: [
      "Led behavioral segmentation and CLV analysis across a 500+ account portfolio; produced monthly and quarterly FP&A packages including budget-vs.-actual variance, KPI dashboards, and flux analysis for senior management.",
      "Collaborated with business and technology stakeholders to define data requirements for CDD/KYC compliance pipelines and digital banking operations; validated data outputs against business acceptance criteria.",
      "Coordinated third-party digital platform integration reviews — gathering business requirements, analyzing financial and operational performance data, and communicating findings to vendors and internal stakeholders.",
      "Led fraud and anomaly detection workstreams covering 10%+ of client base; performed root-cause analysis and delivered structured executive reports with findings and remediation steps.",
      "Maintained regulatory reporting frameworks and data governance standards, ensuring traceability across digital banking systems and strengthening internal controls."
    ]
  },
  {
    role: "Digital Business Analyst",
    badge: { type: "ft", label: "Full-Time" },
    award: "🏆 Rising Star Award",
    company: "Daraz (Alibaba Group)",
    location: "Nepal",
    date: "Sep 2021 – Aug 2022",
    points: [
      "Analyzed conversion and profitability metrics during the platform's highest-revenue annual event (11.11 sales); identified optimization opportunities yielding a 5% improvement in campaign ROI and supported real-time pricing decisions.",
      "Built and maintained Power BI dashboards monitoring customer cohort behavior, order volume trends, and seller performance KPIs; enabled A/B test analysis for pricing strategy across business and product teams.",
      "Produced sales forecasting models, funnel analysis reports, and executive-ready KPI summaries; identified data gaps, implemented corrective actions, and documented process improvements to support stakeholder alignment."
    ]
  },
  {
    role: "Capital Market Intern",
    badge: { type: "int", label: "Internship" },
    company: "Nagarik Stock Dealers",
    location: "Kathmandu, Nepal",
    date: "Apr 2021 – Jul 2021",
    points: [
      "Learned trading infrastructure concepts including OMS, EMS, and OEMS systems.",
      "Assisted in understanding order execution workflows and capital market operations.",
      "Gained exposure to brokerage operations, trade lifecycle management, and financial systems."
    ]
  },
  {
    role: "Operational Intern",
    badge: { type: "int", label: "Internship" },
    company: "Rastriya Banijya Bank",
    location: "Bhaktapur, Nepal",
    date: "Jun 2020 – Aug 2020",
    points: [
      "Assisted with loan processing documentation and operational workflows.",
      "Supported senior staff in managing and forwarding loan data for approvals.",
      "Gained hands-on exposure to KYC/AML compliance, cash management, and client onboarding processes."
    ]
  }
]

const badgeStyles: Record<string, string> = {
  ft: "bg-[rgba(200,168,75,0.12)] text-[var(--gold)] border border-[var(--gold-b)]",
  pt: "bg-[rgba(100,160,255,0.08)] text-[#82a8e0] border border-[rgba(130,168,224,0.18)]",
  int: "bg-[rgba(100,200,150,0.08)] text-[#7dc4a0] border border-[rgba(125,196,160,0.2)]",
  award: "bg-[var(--gold)] text-[var(--bg)]"
}

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="experience" className="py-16 md:py-20 px-5 md:px-14 bg-[var(--surface)]">
      <div className="text-[0.65rem] font-bold tracking-[0.32em] uppercase text-[var(--gold)] mb-2">Career Journey</div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-[1.15]">Experience</h2>
      <div className="w-9 h-[1.5px] bg-[var(--gold)] mt-4 mb-12" />

      <div className="flex flex-col gap-3">
        {experiences.map((exp, i) => (
          <div
            key={i}
            className={`reveal border rounded-[var(--r)] bg-[var(--surface)] overflow-hidden transition-colors ${
              openIndex === i ? "border-[var(--gold-b)]" : "border-[rgba(200,168,75,0.1)] hover:border-[var(--gold-b)]"
            }`}
          >
            <div
              className="flex items-center justify-between p-5 cursor-pointer gap-4"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-semibold text-[0.97rem] text-[var(--white)]">{exp.role}</span>
                  <span className={`text-[0.6rem] font-bold tracking-[0.1em] uppercase px-2.5 py-0.5 rounded-full ${badgeStyles[exp.badge.type]}`}>
                    {exp.badge.label}
                  </span>
                  {exp.award && (
                    <span className={`text-[0.6rem] font-bold tracking-[0.1em] uppercase px-2.5 py-0.5 rounded-full ${badgeStyles.award}`}>
                      {exp.award}
                    </span>
                  )}
                </div>
                <div className="text-[0.8rem] text-[var(--sub)] flex items-center gap-2">
                  {exp.company} <span className="text-[var(--sub2)]">· {exp.location}</span>
                </div>
              </div>
              <div className="text-[0.72rem] text-[var(--sub2)] tracking-[0.06em] flex-shrink-0 text-right whitespace-nowrap">
                {exp.date}
              </div>
              <span className={`text-[var(--gold)] text-[0.75rem] flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}>
                ▼
              </span>
            </div>

            <div className={`overflow-hidden transition-all ${openIndex === i ? "max-h-[600px] px-5 pb-5" : "max-h-0 px-5"}`}>
              <div className="h-px bg-[rgba(200,168,75,0.08)] mb-5" />
              <ul className="list-none flex flex-col gap-2">
                {exp.points.map((point, j) => (
                  <li key={j} className="text-[0.84rem] leading-[1.7] text-[rgba(221,230,240,0.7)] pl-4 relative">
                    <span className="absolute left-0 top-[2px] text-[var(--gold)] text-[0.62rem]">▸</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
