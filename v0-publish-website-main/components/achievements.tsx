const achievements = [
  {
    icon: "🥈",
    title: "1st Runner-Up — HULT Prize Idea Studio",
    description: "Contributed as idea creator for a business concept focused on introducing Nepali local food globally through scalable fast-food operations using local resources."
  },
  {
    icon: "🏆",
    title: "Rising Star Award — Daraz 11.11 Campaign",
    description: "Recognized as top analytical performer during the platform's highest-revenue annual sales event at Daraz (Alibaba Group)."
  },
  {
    icon: "🎓",
    title: "GPA 3.90 / 4.00 — MS Business Analytics",
    description: "Maintained near-perfect GPA at Webster University while working part-time as Operations Analyst concurrently with studies."
  }
]

export function Achievements() {
  return (
    <section id="achievements" className="py-16 md:py-20 px-5 md:px-14 bg-[var(--surface)]">
      <div className="text-[0.65rem] font-bold tracking-[0.32em] uppercase text-[var(--gold)] mb-2">Recognition</div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-[1.15]">Achievements</h2>
      <div className="w-9 h-[1.5px] bg-[var(--gold)] mt-4 mb-12" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((ach, i) => (
          <div
            key={i}
            className="reveal border border-[rgba(200,168,75,0.1)] rounded-[var(--r)] p-5 bg-[var(--surface2)] flex gap-4 items-start hover:border-[var(--gold-b)] transition-colors"
          >
            <div className="w-10 h-10 rounded-[var(--r)] bg-[var(--gold-dim)] flex items-center justify-center text-[1.1rem] flex-shrink-0">
              {ach.icon}
            </div>
            <div>
              <div className="font-semibold text-[0.9rem] mb-1 text-[var(--white)]">{ach.title}</div>
              <div className="text-[0.76rem] text-[var(--sub)] leading-[1.55]">{ach.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
