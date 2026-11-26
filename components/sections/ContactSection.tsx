export default function ContactSection() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
          Get in touch
        </p>

        <h2 className="text-3xl font-bold sm:text-5xl">
          Let's build something{" "}
          <span className="text-primary">together.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted">
          I'm open to frontend development opportunities,
          collaborations and interesting projects.
          If you have an opportunity or would like to connect,
          I'd love to hear from you.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:adeoyetaiwo95@gmail.com"
            className="rounded-full bg-primary px-7 py-3.5 font-semibold text-background transition hover:bg-primary-light"
          >
            Email Me
          </a>

          <a
            href="https://github.com/adeoye-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-7 py-3.5 font-semibold transition hover:border-primary hover:text-primary"
          >
            GitHub Profile ↗
          </a>
        </div>
      </div>
    </section>
  );
}