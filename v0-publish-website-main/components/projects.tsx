"use client"

import { useState } from "react"

const projects = [
  {
    idx: "01",
    cat: "ML · Credit Risk",
    title: "ML Credit Risk Assessment & Loan Default Prediction",
    short: "Predictive models identifying loan default risk using Lending Club data — AUC 0.98 with Random Forest.",
    stack: ["RapidMiner", "Random Forest", "AUC: 0.98", "SMOTE"],
    modal: {
      cat: "ML · Credit Risk · Webster University, 2026",
      inst: "Webster University · 2026",
      points: [
        "Built Logistic Regression (AUC: 0.71) and Random Forest (AUC: 0.98) classification models on the Lending Club dataset using RapidMiner.",
        "Identified top default predictors — debt-to-income ratio, loan amount, and interest rate — directly applicable to credit underwriting decisions.",
        "Delivered a full analytical report with F1 scores, confusion matrix, feature importance rankings, and SMOTE-based class balancing."
      ],
      stack: ["RapidMiner", "Logistic Regression", "Random Forest", "AUC: 0.98", "SMOTE", "Credit Risk Modeling"]
    }
  },
  {
    idx: "02",
    cat: "Financial Modeling",
    title: "3-Year Financial Statement Analysis — Coca-Cola (NYSE: KO)",
    short: "End-to-end 3-statement model, DCF valuation with WACC sensitivity, and comparable company analysis from 10-K filings.",
    stack: ["Excel", "DCF", "WACC", "10-K"],
    modal: {
      cat: "Financial Modeling",
      inst: "Independent Project",
      points: [
        "Constructed a complete 3-statement financial model from SEC 10-K filings across three fiscal years.",
        "Performed DCF valuation with WACC sensitivity analysis and comparable company (comps) analysis.",
        "Applied horizontal and vertical ratio analysis, demonstrating end-to-end financial modeling and business reporting capability."
      ],
      stack: ["Advanced Excel", "DCF", "WACC", "M&A Comps", "10-K Filings", "Sensitivity Analysis", "Valuation"]
    }
  },
  {
    idx: "03",
    cat: "🏆 Hackathon Winner",
    title: "Smart Microgrid Neighborhoods — Business Innovation",
    short: "Award-winning financial model for a community solar subscription platform — 70% household energy cost reduction projected.",
    stack: ["CAPEX/OPEX", "IRR/NPV", "DSCR: 1.24x"],
    modal: {
      cat: "🏆 Hackathon Winner — Business Innovation",
      inst: "Team Taurus · 2026",
      points: [
        "Led financial modeling for a subscription-based community solar platform as part of Team Taurus.",
        "Built full CAPEX/OPEX unit economics with a 70/30 debt/equity capital structure and 1.24x DSCR.",
        "Developed a 20-year IRR/NPV analysis and tiered pricing strategy projecting 70% household energy cost reduction.",
        "Awarded Business Innovation category at the hackathon."
      ],
      stack: ["Financial Modeling", "CAPEX/OPEX", "IRR / NPV", "DSCR: 1.24x", "Unit Economics", "Capital Structure"]
    }
  },
  {
    idx: "04",
    cat: "Research · Thesis",
    title: "Data-Driven Decision-Making in Bank Marketing Campaigns",
    short: "Statistical analysis quantifying marketing ROI and guiding strategic budget allocation using regression & hypothesis testing.",
    stack: ["Regression", "Hypothesis Testing", "Marketing ROI"],
    modal: {
      cat: "Research · MBS Thesis · Tribhuvan University, 2024",
      inst: "MBS Thesis · Tribhuvan University · 2024",
      points: [
        "Applied regression analysis and hypothesis testing on customer and campaign data to quantify marketing ROI.",
        "Guided strategic budget allocation decisions using statistical rigor and executive-level financial storytelling.",
        "Demonstrated ability to bridge quantitative analysis with business strategy in a regulated banking environment."
      ],
      stack: ["Regression Analysis", "Hypothesis Testing", "Marketing Analytics", "ROI Quantification", "Statistical Modeling"]
    }
  },
  {
    idx: "05",
    cat: "Research · Social",
    title: "Work-Life Balance of Women in the Banking Sector",
    short: "Research study on workplace challenges, career barriers, and retention issues faced by women professionals in Nepal's banking sector.",
    stack: ["Data Analysis", "Research", "HR Analytics"],
    modal: {
      cat: "Research · Social Analytics · Nepal Commerce Campus, TU, 2020",
      inst: "Nepal Commerce Campus, TU · 2020",
      points: [
        "Conducted research on workplace challenges faced by women professionals in Nepal's banking sector.",
        "Identified work-life balance issues, workplace barriers, and career growth limitations through structured data collection.",
        "Analyzed data related to household responsibilities, workplace pressure, and employee retention among women professionals."
      ],
      stack: ["Research Design", "Data Analysis", "HR Analytics", "Survey Analysis", "Workplace Analytics"]
    }
  }
]

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="py-16 md:py-20 px-5 md:px-14">
      <div className="text-[0.65rem] font-bold tracking-[0.32em] uppercase text-[var(--gold)] mb-2">{"What I've Built"}</div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-[1.15]">Projects</h2>
      <div className="w-9 h-[1.5px] bg-[var(--gold)] mt-4 mb-12" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project) => (
          <div
            key={project.idx}
            onClick={() => setSelectedProject(project)}
            className="reveal border border-[rgba(200,168,75,0.1)] rounded-[var(--r)] p-6 bg-[var(--surface2)] cursor-pointer relative overflow-hidden group hover:border-[var(--gold-b)] hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(0,0,0,0.3)] transition-all"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--gold)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="font-serif text-[2.8rem] text-[rgba(200,168,75,0.08)] leading-none mb-1">{project.idx}</div>
            <span className="text-[0.61rem] font-bold tracking-[0.14em] uppercase text-[var(--bg)] bg-[var(--gold)] px-2.5 py-0.5 rounded-full inline-block mb-3">
              {project.cat}
            </span>
            <div className="font-serif text-[1.2rem] font-normal leading-[1.3] mb-3">{project.title}</div>
            <div className="text-[0.82rem] leading-[1.68] text-[rgba(221,230,240,0.6)] mb-4">{project.short}</div>
            
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="text-[0.65rem] font-semibold tracking-[0.05em] px-2 py-1 rounded border border-[rgba(200,168,75,0.14)] text-[var(--sub)]">
                  {tech}
                </span>
              ))}
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-3 text-center text-[0.7rem] font-semibold tracking-[0.08em] uppercase text-[var(--gold)] bg-gradient-to-t from-[var(--surface2)] via-[var(--surface2)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              Click to view details →
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[500] bg-[rgba(5,10,18,0.88)] backdrop-blur-[14px] flex items-center justify-center p-8"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[var(--surface)] border border-[var(--gold-b)] rounded-xl w-full max-w-[600px] max-h-[85vh] overflow-y-auto p-8 relative animate-[fadeUp_0.3s_ease]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-5 bg-transparent border-none text-[var(--sub)] text-[1.2rem] cursor-pointer hover:text-[var(--gold)] transition-colors"
            >
              ✕
            </button>

            <div className="text-[0.62rem] font-bold tracking-[0.14em] uppercase text-[var(--gold)] mb-2">
              {selectedProject.modal.cat}
            </div>
            <div className="font-serif text-[1.5rem] mb-1">{selectedProject.title}</div>
            <div className="text-[0.8rem] text-[var(--sub)] mb-5">{selectedProject.modal.inst}</div>
            
            <div className="h-px bg-[var(--gold-b)] mb-5" />

            <ul className="list-none flex flex-col gap-2 mb-5">
              {selectedProject.modal.points.map((point, i) => (
                <li key={i} className="pl-4 relative text-[rgba(221,230,240,0.76)] text-[0.85rem] leading-[1.68]">
                  <span className="absolute left-0 top-[2px] text-[var(--gold)] text-[0.62rem]">▸</span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mt-5">
              {selectedProject.modal.stack.map((tech) => (
                <span key={tech} className="text-[0.65rem] font-semibold tracking-[0.05em] px-2 py-1 rounded border border-[rgba(200,168,75,0.14)] text-[var(--sub)]">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
