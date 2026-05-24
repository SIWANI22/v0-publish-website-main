const leadership = [
  {
    icon: "🌐",
    role: "Rotary Foundation Chair",
    org: "Rotary Club · Rotary Year 2023–2024",
    description: "Led initiatives promoting women entrepreneurship and financial literacy among women and high school students."
  },
  {
    icon: "💼",
    role: "Treasurer",
    org: "Rotaract Club Madhyapur · Rotary Year 2024–2025",
    description: "Managed financial operations and budgeting for community service initiatives as club treasurer."
  },
  {
    icon: "❤️",
    role: "Volunteer",
    org: "Nepal Red Cross Society",
    description: "Contributed to humanitarian initiatives and community health outreach programs."
  }
]

export function Leadership() {
  return (
    <section id="leadership" className="py-16 md:py-20 px-5 md:px-14">
      <div className="text-[0.65rem] font-bold tracking-[0.32em] uppercase text-[var(--gold)] mb-2">Community & Service</div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-[1.15]">Leadership & Involvement</h2>
      <div className="w-9 h-[1.5px] bg-[var(--gold)] mt-4 mb-12" />

      <div className="flex flex-col gap-3">
        {leadership.map((item, i) => (
          <div
            key={i}
            className="reveal border border-[rgba(200,168,75,0.09)] rounded-[var(--r)] p-4 md:p-5 bg-[var(--surface)] flex gap-5 items-start hover:border-[var(--gold-b)] transition-colors"
          >
            <span className="text-[var(--gold)] text-[1.1rem] flex-shrink-0 mt-0.5">{item.icon}</span>
            <div>
              <div className="font-semibold text-[0.9rem] text-[var(--white)] mb-1">{item.role}</div>
              <div className="text-[0.78rem] text-[var(--sub)] mb-1">{item.org}</div>
              <div className="text-[0.81rem] text-[rgba(221,230,240,0.6)] leading-relaxed">{item.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
