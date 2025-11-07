export default function Experience() {
  const experiences = [
    {
      company: "SYBROS TECH",
      position: "RPA Developer",
      period: "Oct 2024 - Present",
      location: "Pakistan",
      highlights: [
        "Designed, developed, and deployed end-to-end RPA solutions using UiPath",
        "Integrated automations with enterprise platforms (HubSpot, Unleashed, Shopify, MachShip)",
        "Automated complex email-driven workflows using Outlook integration",
        "Built data extraction bots for websites and portals with Excel/Google Sheets automation",
      ],
    },
    {
      company: "Freelance",
      position: "Data Analyst",
      period: "July 2024 - Oct 2024",
      highlights: [
        "Managed data cleaning and preparation using Excel and Python",
        "Created data-driven insights through Power BI visualizations",
        "Applied data modeling and exploratory analysis techniques",
      ],
    },
    {
      company: "University of Central Punjab",
      position: "Final Year Project",
      period: "Mar 2023 - Jul 2024",
      highlights: [
        "Developed intelligent virtual assistant for university admissions using RAG",
        "Implemented real-time speech interaction with vector database search",
        "Integrated Nvidia Audio2Face for context-based responses",
      ],
    },
  ]

  return (
    <section className="max-w-4xl mx-auto w-full">
      <h2 className="text-4xl font-bold mb-12">
        Work <span className="text-accent">Experience</span>
      </h2>
      <div className="space-y-12">
        {experiences.map((exp, idx) => (
          <div key={idx} className="border-l-2 border-accent pl-6 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <h3 className="text-2xl font-bold text-foreground">{exp.position}</h3>
                <p className="text-lg text-accent">{exp.company}</p>
              </div>
              <p className="text-muted-foreground text-sm md:text-base">{exp.period}</p>
            </div>
            <ul className="space-y-2 text-foreground/80">
              {exp.highlights.map((highlight, hIdx) => (
                <li key={hIdx} className="flex gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
