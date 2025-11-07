export default function Projects() {
  const projects = [
    {
      title: "Email-Driven Workflow Automation",
      description:
        "Automated complex email workflows using Outlook integration for automatic ticket creation, categorization via LLM prompts, and CRM updates.",
      tech: ["UiPath", "VB.NET", "Outlook", "LLM Integration"],
    },
    {
      title: "Multi-Platform Data Synchronization",
      description:
        "Built enterprise automation integrating HubSpot, Unleashed, Shopify, and MachShip with real-time API and webhook synchronization.",
      tech: ["UiPath", "REST APIs", "Webhooks", "JavaScript"],
    },
    {
      title: "Mobile App Data Extraction Bot",
      description:
        "Developed UiPath workflow to scrape and extract structured data directly from mobile app interface, improving data collection efficiency.",
      tech: ["UiPath", "Web Scraping", "Data Extraction"],
    },
    {
      title: "Intelligent Virtual Assistant",
      description:
        "Final year project: Built AI-powered admission assistant using RAG, speech recognition, vector database search, and Nvidia Audio2Face.",
      tech: ["Python", "Flask", "Mistral 7B", "HTML/CSS", "Nvidia Audio2Face"],
    },
  ]

  return (
    <section className="max-w-4xl mx-auto w-full">
      <h2 className="text-4xl font-bold mb-12">
        Featured <span className="text-accent">Projects</span>
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors space-y-4"
          >
            <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
            <p className="text-foreground/80">{project.description}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {project.tech.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-accent/20 text-accent rounded text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
