export default function About() {
  return (
    <section className="max-w-4xl mx-auto w-full">
      <div className="space-y-8">
        <div>
          <h2 className="text-4xl font-bold mb-8">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="space-y-6 text-lg text-foreground/90 leading-relaxed">
            <p>
              I'm a results-driven RPA Developer and Computer Science graduate with hands-on expertise in UiPath
              automation, API integration, and data-driven process optimization. I'm passionate about leveraging
              intelligent automation to streamline operations and deliver measurable business value.
            </p>
            <p>
              Currently working as an RPA Developer at SYBROS TECH, I design and deploy end-to-end automation solutions
              across sales, logistics, and finance operations. My experience spans UiPath Studio & Orchestrator, VB.NET
              & Python scripting, REST API integration, and complex workflow automation.
            </p>
            <p>
              Beyond work, I actively contribute to my community through initiatives like tree plantation drives and
              have demonstrated leadership capabilities through team management and strategic planning.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 pt-8">
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-2xl font-bold text-accent mb-2">2+</h3>
            <p className="text-muted-foreground">Years in Automation</p>
          </div>
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-2xl font-bold text-accent mb-2">10+</h3>
            <p className="text-muted-foreground">Projects Completed</p>
          </div>
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-2xl font-bold text-accent mb-2">15+</h3>
            <p className="text-muted-foreground">Enterprise Integrations</p>
          </div>
        </div>
      </div>
    </section>
  )
}
