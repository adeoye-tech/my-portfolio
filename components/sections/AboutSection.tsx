
const highlights = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive, user-friendly interfaces with React, Next.js, TypeScript and Tailwind CSS.",
  },
  {
    number: "02",
    title: "Problem Solving",
    description:
      "Turning ideas and design concepts into practical web applications that solve real problems.",
  },
  {
    number: "03",
    title: "Continuous Learning",
    description:
      "Exploring new technologies, improving my development skills and learning through hands-on projects.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="px-6 py-24 sm:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            About <span className="text-primary">Me.</span>
          </h2>
        </div>

        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="mb-6 text-2xl font-semibold leading-relaxed text-foreground sm:text-3xl">
              I enjoy turning ideas into meaningful digital experiences.
            </h3>

            <div className="space-y-5 text-base leading-8 text-muted">
              <p>
                I'm Adeoye-Taiwo, a frontend developer passionate about
                building modern, responsive and user-friendly web
                applications.
              </p>

              <p>
                I work with technologies such as React, Next.js,
                TypeScript and Tailwind CSS to create clean interfaces
                and functional web experiences. Through projects like
                CareerFlow, WayClear and TraceDoc, I've gained practical
                experience building and improving real-world applications.
              </p>

              <p>
                I'm always looking for opportunities to grow, collaborate
                with other developers and contribute to projects that
                make a difference.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {highlights.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:border-primary/60"
              >
                <div className="mb-4 flex items-center gap-4">
                  <span className="text-sm font-semibold text-primary">
                    {item.number}
                  </span>

                  <h4 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h4>
                </div>

                <p className="text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
