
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
  {
    title: "Backend & Database",
    description: "Working with server-side logic and data management.",
    skills: ["Prisma", "PostgreSQL", "Firebase"],
  },
];

const icons = ["</>", "✦", "⌘", "◈"];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#1d252d] px-6 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <h2 className="mb-12 text-center font-serif text-3xl font-bold sm:text-4xl">
          My <span className="text-[#f5a016]">Skills</span>
        </h2>

        {/* Skills Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className="rounded-lg bg-[#242424] px-5 py-8 text-center shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="mb-5 text-3xl font-bold text-[#f5a016]">
                {icons[index]}
              </div>

              {/* Title */}
              <h3 className="mb-3 font-serif text-lg font-bold text-white">
                {group.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-6 text-gray-300">
                {group.description}
              </p>

              {/* Skills */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 px-2.5 py-1.5 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
