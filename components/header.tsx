"use client"

import Link from "next/link"
import { Linkedin, Mail } from "lucide-react"

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur border-b border-border z-50">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-accent">Hamza Bin Kashif</h1>
        <div className="flex gap-4 items-center">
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
        </div>
      </div>
    </header>
  )
}
