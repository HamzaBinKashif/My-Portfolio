export default function Skills() {
  const skillCategories = [
    {
      category: "RPA & Automation",
      skills: ["UiPath Studio", "UiPath Orchestrator", "Process Automation", "Workflow Design"],
    },
    {
      category: "Programming",
      skills: ["VB.NET", "Python", "JavaScript", "SQL"],
    },
    {
      category: "Integration & APIs",
      skills: ["REST APIs", "JSON", "Webhooks", "HubSpot", "Shopify", "Google Workspace"],
    },
    {
      category: "Data & Automation",
      skills: ["Excel Automation", "Google Sheets", "Data Extraction", "Web Scraping", "Power BI"],
    },
    {
      category: "Email & Communication",
      skills: ["Outlook Automation", "Email Workflow", "Ticket Management"],
    },
    {
      category: "Soft Skills",
      skills: ["Problem Solving", "Team Leadership", "Communication", "Process Optimization"],
    },
  ]

  return (
    <section className="max-w-4xl mx-auto w-full">
      <h2 className="text-4xl font-bold mb-12">
        Technical <span className="text-accent">Skills</span>
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((category) => (
          <div key={category.category} className="space-y-3">
            <h3 className="text-lg font-bold text-accent">{category.category}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-card border border-border rounded-lg text-foreground hover:border-accent transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
