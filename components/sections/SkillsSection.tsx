
const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building interactive and responsive web applications.",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    title: "Styling & UI",
    description: "Creating clean, accessible and responsive interfaces.",
    skills: ["Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Tools & Workflow",
    description: "Managing code and working with development tools.",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            My capabilities
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Technologies I <span className="text-primary">work with.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-muted">
            These are the tools and technologies I use to build,
            style and manage modern web applications.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="rounded-2xl border border-border bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/60"
            >
              <span className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary">
                0{index + 1}
              </span>

              <h3 className="mb-3 text-xl font-semibold">
                {group.title}
              </h3>

              <p className="mb-7 text-sm leading-7 text-muted">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border px-3 py-2 text-xs font-medium text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
