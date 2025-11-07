export default function Certifications() {
  const certs = [
    {
      title: "UiPath Certified RPA Developer",
      issuer: "UiPath Academy",
    },
    {
      title: "Automation Developer Associate",
      issuer: "UiPath Academy",
    },
    {
      title: "Data Analytics and Visualization Certification",
      issuer: "Accenture North America",
    },
  ]

  const education = [
    {
      degree: "Bachelor of Computer Science",
      school: "University of Central Punjab",
      period: "2020 - 2024",
    },
    {
      degree: "Intermediate in Pre-Engineering",
      school: "Punjab Group Of Colleges",
      period: "2018 - 2020",
    },
  ]

  return (
    <section className="max-w-4xl mx-auto w-full">
      <h2 className="text-4xl font-bold mb-12">
        Certifications & <span className="text-accent">Education</span>
      </h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-foreground">Certifications</h3>
          <div className="space-y-4">
            {certs.map((cert, idx) => (
              <div key={idx} className="bg-card p-4 rounded-lg border border-border">
                <h4 className="font-bold text-accent mb-1">{cert.title}</h4>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-foreground">Education</h3>
          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div key={idx} className="bg-card p-4 rounded-lg border border-border">
                <h4 className="font-bold text-accent mb-1">{edu.degree}</h4>
                <p className="text-sm text-foreground/80 mb-1">{edu.school}</p>
                <p className="text-sm text-muted-foreground">{edu.period}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 bg-card border border-border p-6 rounded-lg">
        <h3 className="font-bold text-accent mb-3">Notable Achievement</h3>
        <p className="text-foreground/80">
          Qualified and recommended for ISSB 2022 • Led teams in multiple tasks and initiatives • Active contributor to
          community development projects
        </p>
      </div>
    </section>
  )
}
