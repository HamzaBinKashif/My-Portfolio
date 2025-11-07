export default function Contact() {
  return (
    <section className="max-w-4xl mx-auto w-full text-center">
      <h2 className="text-4xl font-bold mb-6">
        Let's <span className="text-accent">Connect</span>
      </h2>
      <p className="text-lg text-foreground/80 mb-12 max-w-2xl mx-auto">
        I'm always interested in discussing automation solutions, technical challenges, and new opportunities. Feel free
        to reach out!
      </p>

      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <a
            href="mailto:hamzabinnkashif@gmail.com"
            className="px-8 py-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-medium text-lg"
          >
            Email Me
          </a>
          <a
            href="https://linkedin.com/in/hamzabinkashif/"
            target="_blank"
            className="px-8 py-4 border border-accent text-accent rounded-lg hover:bg-accent/10 transition-colors font-medium text-lg"
            rel="noreferrer"
          >
            LinkedIn Profile
          </a>
        </div>

        <div className="bg-card border border-border rounded-lg p-8 space-y-4">
          <div>
            <h3 className="font-bold text-foreground mb-2">Email</h3>
            <a href="mailto:hamzabinnkashif@gmail.com" className="text-accent hover:underline">
              hamzabinnkashif@gmail.com
            </a>
          </div>
          <div>
            <h3 className="font-bold text-foreground mb-2">Phone</h3>
            <a href="tel:+923330664144" className="text-accent hover:underline">
              +92 333 0664144
            </a>
          </div>
          <div>
            <h3 className="font-bold text-foreground mb-2">Location</h3>
            <p className="text-foreground/80">Lahore, Pakistan</p>
          </div>
        </div>
      </div>
    </section>
  )
}
