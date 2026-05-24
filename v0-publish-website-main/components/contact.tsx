import Link from "next/link"

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 px-5 md:px-14">
      <div className="text-[0.65rem] font-bold tracking-[0.32em] uppercase text-[var(--gold)] mb-2">Get In Touch</div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-[1.15]">{"Let's Connect"}</h2>
      <div className="w-9 h-[1.5px] bg-[var(--gold)] mt-4 mb-12" />

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-20 items-start">
        <div>
          <p className="font-serif italic text-[1.15rem] leading-[1.75] text-[rgba(221,230,240,0.8)] mb-7">
            {"Seeking opportunities in Business Analytics, FinTech, Financial Analysis, and Banking Operations. Whether you'd like to discuss a role, collaborate on a project, or simply connect — I'd love to hear from you."}
          </p>
          <Link
            href="#"
            className="text-[0.72rem] font-semibold tracking-[0.1em] uppercase px-8 py-3 rounded-[var(--r)] bg-[var(--gold)] text-[var(--bg)] hover:bg-[var(--gold-l)] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(200,168,75,0.25)] transition-all whitespace-nowrap inline-block"
          >
            Download Resume ↓
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href="mailto:siwani.sapkota06@gmail.com"
            className="flex items-center gap-4 p-4 border border-[rgba(200,168,75,0.1)] rounded-[var(--r)] hover:border-[var(--gold-b)] hover:bg-[var(--gold-dim)] transition-all"
          >
            <span className="text-[var(--gold)] text-[1rem] flex-shrink-0">✉️</span>
            <div>
              <span className="text-[0.62rem] text-[var(--sub2)] tracking-[0.1em] uppercase block mb-0.5">Email</span>
              <span className="text-[0.88rem] text-[var(--text)]">siwani.sapkota06@gmail.com</span>
            </div>
          </Link>

          <div className="flex items-center gap-4 p-4 border border-[rgba(200,168,75,0.1)] rounded-[var(--r)]">
            <span className="text-[var(--gold)] text-[1rem] flex-shrink-0">📍</span>
            <div>
              <span className="text-[0.62rem] text-[var(--sub2)] tracking-[0.1em] uppercase block mb-0.5">Location</span>
              <span className="text-[0.88rem] text-[var(--text)]">St. Louis, MO — Open to Relocation</span>
            </div>
          </div>

          <div className="flex gap-3 mt-2">
            <Link
              href="https://www.linkedin.com/in/siwani-sapkota/"
              target="_blank"
              rel="noopener"
              className="w-11 h-11 rounded-[var(--r)] border border-[rgba(200,168,75,0.15)] flex items-center justify-center text-[var(--sub)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[var(--gold-dim)] hover:-translate-y-0.5 transition-all"
              title="LinkedIn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </Link>
            <Link
              href="https://github.com/"
              target="_blank"
              rel="noopener"
              className="w-11 h-11 rounded-[var(--r)] border border-[rgba(200,168,75,0.15)] flex items-center justify-center text-[var(--sub)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[var(--gold-dim)] hover:-translate-y-0.5 transition-all"
              title="GitHub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </Link>
            <Link
              href="https://public.tableau.com/app/profile/eve.sap/vizzes"
              target="_blank"
              rel="noopener"
              className="w-11 h-11 rounded-[var(--r)] border border-[rgba(200,168,75,0.15)] flex items-center justify-center text-[var(--sub)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[var(--gold-dim)] hover:-translate-y-0.5 transition-all"
              title="Tableau Public"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10.9 2.1h2.2v3.6h3.6v2.2h-3.6v3.6h-2.2V7.9H7.3V5.7h3.6V2.1zm6.5 6.5h1.8v2.7h2.7v1.8h-2.7v2.7h-1.8v-2.7H14.7v-1.8h2.7V8.6zM4.6 8.6h1.8v2.7h2.7v1.8H6.4v2.7H4.6v-2.7H1.9v-1.8h2.7V8.6zm6.3 6.3h2.2v3.6h3.6v2.2h-3.6V24h-2.2v-3.3H7.3v-2.2h3.6v-3.6zM2.5 2.5h1.4v2.1h2.1v1.4H3.9v2.1H2.5V6H.4V4.6h2.1V2.5zm17.5 0h1.4v2.1H23.4v1.4h-2.1v2.1H20V6h-2.1V4.6H20V2.5zm0 13.5h1.4v2.1h2.1v1.4h-2.1v2.1H20v-2.1h-2.1v-1.4H20V16zM2.5 16h1.4v2.1h2.1v1.4H3.9v2.1H2.5v-2.1H.4v-1.4h2.1V16z"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
