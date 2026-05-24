import Link from "next/link"

export function Hero() {
  const tags = [
    "Business Analysis",
    "Financial Systems",
    "SQL & Power BI",
    "FinTech",
    "Agile / Scrum",
    "KYC/AML",
    "FP&A",
    "Capital Markets",
  ]

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center px-5 md:px-14 pt-32 pb-20 relative overflow-hidden"
    >
      {/* Noise background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.06'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(200,168,75,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(200,168,75,.03) 1px,transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: "-10%",
          top: "10%",
          width: "60%",
          height: "80%",
          background: "radial-gradient(ellipse,rgba(200,168,75,0.055) 0%,transparent 68%)",
        }}
      />

      <div className="relative z-10 max-w-[820px]">
        <div className="inline-flex items-center gap-2.5 text-[0.68rem] font-semibold tracking-[0.28em] uppercase text-[var(--gold)] mb-8">
          <span className="w-6 h-px bg-[var(--gold)]" />
          Business Analyst · FinTech · Analytics
          <span className="w-6 h-px bg-[var(--gold)]" />
        </div>

        <h1 className="font-serif text-[clamp(3.4rem,8.5vw,7rem)] leading-[0.95] tracking-[-0.02em] font-normal mb-4">
          Siwani
          <br />
          <em className="text-[var(--gold)] italic">Sapkota</em>
        </h1>

        <div className="text-[0.75rem] font-semibold tracking-[0.24em] uppercase text-[var(--sub)] mb-8 flex items-center gap-4">
          Business Analyst · Financial Systems · Data Analytics
          <span className="flex-1 max-w-[80px] h-px bg-[var(--gold-b)]" />
        </div>

        <p className="font-serif italic text-[clamp(1rem,2.2vw,1.3rem)] text-[var(--white)] leading-relaxed mb-3">
          Driving cross-sector growth by combining domain expertise with advanced business analytics. Powered by Tools, Techniques + AI
        </p>

        <p className="text-[0.88rem] font-light text-[rgba(221,230,240,0.65)] leading-[1.75] max-w-[600px] mb-10">
          Business Analytics graduate with 5+ years of experience focused on problem-solving, process improvement, and translating complex business requirements into actionable user stories.
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[0.68rem] font-medium tracking-[0.05em] px-3 py-1 rounded-full border border-[var(--gold-b)] text-[var(--sub)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[var(--gold-dim)] transition-all cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-3 flex-wrap">
          <Link
            href="#projects"
            className="text-[0.72rem] font-semibold tracking-[0.1em] uppercase px-8 py-3 rounded-[var(--r)] bg-[var(--gold)] text-[var(--bg)] hover:bg-[var(--gold-l)] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(200,168,75,0.25)] transition-all whitespace-nowrap inline-block"
          >
            View Projects
          </Link>
          <Link
            href="/Siwani_Sapkota_BA_Resume.pdf"
            className="text-[0.72rem] font-semibold tracking-[0.1em] uppercase px-8 py-3 rounded-[var(--r)] border border-[var(--gold-b)] text-[var(--text)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:-translate-y-0.5 transition-all whitespace-nowrap inline-block"
          >
            Download Resume ↓
          </Link>
          <Link
            href="https://www.linkedin.com/in/siwani-sapkota/"
            target="_blank"
            rel="noopener"
            className="text-[0.72rem] font-semibold tracking-[0.1em] uppercase px-8 py-3 rounded-[var(--r)] border border-[var(--gold-b)] text-[var(--text)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:-translate-y-0.5 transition-all whitespace-nowrap inline-block"
          >
            LinkedIn ↗
          </Link>
        </div>
      </div>

      {/* Stats - hidden on mobile */}
      <div className="hidden lg:flex absolute right-14 top-1/2 -translate-y-1/2 flex-col gap-10 text-right">
        <div>
          <div className="font-serif text-[2.8rem] text-[var(--gold)] leading-none">5+</div>
          <div className="text-[0.63rem] font-semibold tracking-[0.14em] uppercase text-[var(--sub2)] mt-1">Years Experience</div>
        </div>
        <div>
          <div className="font-serif text-[2.8rem] text-[var(--gold)] leading-none">3.90</div>
          <div className="text-[0.63rem] font-semibold tracking-[0.14em] uppercase text-[var(--sub2)] mt-1">Graduate GPA</div>
        </div>
        <div>
          <div className="font-serif text-[2.8rem] text-[var(--gold)] leading-none">10+</div>
          <div className="text-[0.63rem] font-semibold tracking-[0.14em] uppercase text-[var(--sub2)] mt-1">Certifications</div>
        </div>
      </div>
    </section>
  )
}
