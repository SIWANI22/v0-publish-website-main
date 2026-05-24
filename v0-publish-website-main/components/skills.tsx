"use client"

import { useState } from "react"

const skillData = {
  ba: {
    label: "Business Analysis",
    skills: [
      "Requirements Gathering", "Stakeholder Management", "User Stories", "Process Mapping",
      "Gap Analysis", "Workflow Analysis", "UAT Support", "Defect Documentation",
      "Agile / Scrum", "JIRA", "Root Cause Analysis", "Process Improvement"
    ]
  },
  fin: {
    label: "Finance & FP&A",
    skills: [
      "DCF · LBO · 3-Statement", "WACC · NPV · IRR", "M&A Comps", "Sensitivity Analysis",
      "Budget vs. Actual", "Variance & Flux Analysis", "P&L Reporting", "KPI Dashboards",
      "GAAP Compliance", "Executive Reporting", "Capital Markets", "Trade Lifecycle"
    ]
  },
  data: {
    label: "Data & Programming",
    skills: [
      "SQL", "Python (Pandas · Scikit-learn)", "R (Intermediate)", "VBA / Macros",
      "Power Query", "XLOOKUP · PivotTables", "Advanced Excel Formulas"
    ]
  },
  bi: {
    label: "BI & Analytics",
    skills: [
      "Power BI (DAX)", "Tableau", "Dashboarding", "Predictive Modeling",
      "Regression Analysis", "A/B Testing", "Hypothesis Testing", "Cohort Analysis",
      "Forecasting", "SMOTE", "OLAP", "Data Analytics"
    ]
  },
  erp: {
    label: "ERP & Cloud",
    skills: [
      "SAP MM", "SAP SD", "Procure-to-Pay", "Order-to-Cash",
      "Microsoft Azure", "AWS", "Google Analytics", "ERP Systems"
    ]
  },
  risk: {
    label: "Risk & Compliance",
    skills: [
      "KYC/AML Compliance", "CDD", "Credit Risk Modeling", "PD / LGD Estimation",
      "Fraud Detection", "Anomaly Detection", "Loan Loss Reserve", "Banking Operations",
      "Data Governance"
    ]
  }
}

export function Skills() {
  const [activeTab, setActiveTab] = useState<keyof typeof skillData>("ba")

  return (
    <section id="skills" className="py-16 md:py-20 px-5 md:px-14">
      <div className="text-[0.65rem] font-bold tracking-[0.32em] uppercase text-[var(--gold)] mb-2">What I Work With</div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-[1.15]">Skills & Tools</h2>
      <div className="w-9 h-[1.5px] bg-[var(--gold)] mt-4 mb-12" />

      <div className="flex flex-wrap gap-2 mb-8">
        {Object.entries(skillData).map(([key, data]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key as keyof typeof skillData)}
            className={`text-[0.7rem] font-semibold tracking-[0.08em] uppercase px-4 py-1.5 rounded-full border cursor-pointer transition-all ${
              activeTab === key
                ? "bg-[var(--gold)] text-[var(--bg)] border-[var(--gold)]"
                : "border-[var(--gold-b)] text-[var(--sub)] hover:bg-[var(--gold)] hover:text-[var(--bg)] hover:border-[var(--gold)]"
            }`}
          >
            {data.label}
          </button>
        ))}
      </div>

      <div className="animate-[fadeUp_0.3s_ease]">
        <div className="flex flex-wrap gap-2">
          {skillData[activeTab].skills.map((skill) => (
            <span
              key={skill}
              className="text-[0.78rem] font-normal tracking-[0.03em] px-3.5 py-1.5 rounded-[var(--r)] border border-[rgba(200,168,75,0.12)] text-[rgba(221,230,240,0.72)] bg-[rgba(255,255,255,0.018)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
