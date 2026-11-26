
export default function ContactSection() {
  return (
    <section
      id="contact"
      className="px-6 py-28 sm:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Decorative background glow */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative z-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Have a project or opportunity?
            </p>

            <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-5xl">
              Let's create something
              <br />
              <span className="text-primary">meaningful together.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted">
              I'm open to frontend development opportunities,
              internships, collaborations and exciting projects.
              Whether you have an opportunity or simply want to
              connect, feel free to reach out.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:adeoyetaiwo95@gmail.com"
                className="rounded-full bg-primary px-8 py-4 font-semibold text-background transition duration-300 hover:bg-primary-light hover:scale-105"
              >
                Let's Talk <span className="ml-2"></span>
              </a>

              <a
                href="https://www.linkedin.com/in/adeoye-taiwo-77a63430b/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border px-8 py-4 font-semibold text-foreground transition duration-300 hover:border-primary hover:text-primary"
              >
                LinkedIn 
              </a>

              <a
                href="https://github.com/adeoye-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border px-8 py-4 font-semibold text-foreground transition duration-300 hover:border-primary hover:text-primary"
              >
                GitHub 
              </a>
            </div>

            <div className="mt-12 border-t border-border pt-8">
              <p className="text-sm text-muted">
                Prefer email?
              </p>

              <a
                href="mailto:adeoyetaiwo95@gmail.com"
                className="mt-2 inline-block text-base font-medium text-primary transition hover:text-primary-light"
              >
                adeoyetaiwo95@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
