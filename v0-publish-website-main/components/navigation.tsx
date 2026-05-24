"use client"

import { useState } from "react"
import Link from "next/link"

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#achievements", label: "Achievements" },
    { href: "#leadership", label: "Leadership" },
    { href: "#certifications", label: "Certifications" },
  ]

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[300] h-[60px] flex items-center justify-between px-6 md:px-14 bg-[rgba(8,14,23,0.82)] backdrop-blur-[20px] border-b border-[rgba(200,168,75,0.08)]">
        <Link href="#hero" className="font-serif text-[1.1rem] text-[var(--gold)] tracking-[0.04em]">
          SS
        </Link>
        
        <ul className="hidden md:flex gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[0.74rem] font-medium tracking-[0.12em] uppercase text-[var(--sub)] hover:text-[var(--gold)] transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="#contact">
              <button className="text-[0.72rem] font-semibold tracking-[0.1em] uppercase border border-[var(--gold-b)] text-[var(--gold)] px-4 py-1.5 rounded-[var(--r)] hover:bg-[var(--gold)] hover:text-[var(--bg)] transition-all cursor-pointer bg-transparent">
                Contact
              </button>
            </Link>
          </li>
        </ul>

        <button
          className="md:hidden bg-transparent border-none text-[var(--gold)] text-[1.3rem] cursor-pointer"
          onClick={() => setMobileOpen(true)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Nav */}
      <div
        className={`${
          mobileOpen ? "flex" : "hidden"
        } fixed inset-0 z-[290] bg-[rgba(8,14,23,0.97)] backdrop-blur-[20px] flex-col items-center justify-center gap-9`}
      >
        <button
          className="absolute top-5 right-6 bg-transparent border-none text-[var(--sub)] text-[1.5rem] cursor-pointer"
          onClick={() => setMobileOpen(false)}
        >
          ✕
        </button>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-[1.1rem] font-medium text-[var(--sub)] tracking-[0.1em] uppercase hover:text-[var(--gold)] transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="#contact"
          className="text-[1.1rem] font-medium text-[var(--sub)] tracking-[0.1em] uppercase hover:text-[var(--gold)] transition-colors"
          onClick={() => setMobileOpen(false)}
        >
          Contact
        </Link>
      </div>
    </>
  )
}
