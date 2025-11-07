"use client"

import Link from "next/link"

interface NavigationProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const sections = ["about", "experience", "projects", "skills", "certifications", "contact"]

  return (
    <nav className="fixed left-0 top-24 hidden lg:flex flex-col gap-8 px-6 py-8 text-sm">
      {sections.map((section) => (
        <Link
          key={section}
          href={`#${section}`}
          onClick={() => setActiveSection(section)}
          className={`transition-colors capitalize ${
            activeSection === section
              ? "text-accent border-l-2 border-accent pl-4"
              : "text-muted-foreground hover:text-foreground pl-4"
          }`}
        >
          {section}
        </Link>
      ))}
    </nav>
  )
}
