export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center pt-24 px-4 md:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold text-balance">
          <span className="text-accent">RPA Developer</span> & Automation Specialist
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground text-balance">
          Designing and deploying intelligent automation solutions that streamline operations and drive digital
          transformation.
        </p>
        <p className="text-lg text-foreground/80">Currently at SYBROS TECH | University of Central Punjab Graduate</p>
        <div className="flex gap-4 justify-center pt-8">
          <a
            href="#contact"
            className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-medium"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="px-8 py-3 border border-accent text-accent rounded-lg hover:bg-accent/10 transition-colors font-medium"
          >
            View Work
          </a>
        </div>
      </div>
    </section>
  )
}
