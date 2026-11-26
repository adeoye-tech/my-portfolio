
export default function AboutSection() {
  const interests = [
    "Building web applications",
    "Learning new technologies",
    "Solving problems",
    "Creating useful digital experiences",
  ];

  return (
    <section id="about" className="bg-surface/40 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            A little about <span className="text-primary">me.</span>
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          <div>
            <h3 className="mb-6 text-2xl font-semibold leading-relaxed">
              I'm passionate about building digital experiences
              that are both useful and enjoyable.
            </h3>

            <p className="mb-5 leading-8 text-muted">
              My journey in web development has been shaped by
              curiosity, consistent learning and hands-on practice.
              I enjoy taking ideas and turning them into responsive,
              functional web applications.
            </p>

            <p className="leading-8 text-muted">
              I work with modern frontend technologies and continue
              to strengthen my skills through personal projects,
              practical challenges and exploring new tools.
              Every project gives me an opportunity to grow as a
              developer and become better at solving problems.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8">
            <h3 className="mb-6 text-xl font-semibold">
              What drives me
            </h3>

            <div className="space-y-5">
              {interests.map((interest, index) => (
                <div key={interest} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    0{index + 1}
                  </span>

                  <p className="text-muted">{interest}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
