"use client"

import { useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Certifications from "@/components/certifications"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Navigation from "@/components/navigation"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")

  return (
    <div className="bg-background text-foreground">
      <Header />
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <section id="about" className="min-h-screen flex items-center py-20 px-4 md:px-0">
          <About />
        </section>
        <section id="experience" className="min-h-screen flex items-center py-20 px-4 md:px-0">
          <Experience />
        </section>
        <section id="projects" className="min-h-screen flex items-center py-20 px-4 md:px-0">
          <Projects />
        </section>
        <section id="skills" className="min-h-screen flex items-center py-20 px-4 md:px-0">
          <Skills />
        </section>
        <section id="certifications" className="min-h-screen flex items-center py-20 px-4 md:px-0">
          <Certifications />
        </section>
        <section id="contact" className="min-h-screen flex items-center py-20 px-4 md:px-0">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}
