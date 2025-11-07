"use client"

import Link from "next/link"
import { Linkedin, Mail, ArrowUp } from "lucide-react"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-card border-t border-border py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="font-bold text-foreground mb-2">Hamza Bin Kashif</h3>
            <p className="text-muted-foreground text-sm">RPA Developer & Automation Specialist</p>
          </div>

          <div className="flex gap-6">
            <Link
              href="https://linkedin.com/in/hamzabinkashif/"
              target="_blank"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link
              href="mailto:hamzabinnkashif@gmail.com"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </Link>
            <button
              onClick={scrollToTop}
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Hamza Bin Kashif. Built with Next.js & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
