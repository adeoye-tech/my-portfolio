
import Image from "next/image";

const projects = [
  {
    name: "CareerFlow",
    category: "Career & Recruitment Platform",
    description:
      "A career and recruitment platform connecting job seekers with opportunities and helping employers manage their recruitment process.",
    image: "/projects/careerflow.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
    ],
    liveUrl: "https://careerflow-self.vercel.app/",
    githubUrl: "https://github.com/adeoye-tech/careerflow",
  },
  {
    name: "WayClear",
    category: "Community Reporting Platform",
    description:
      "A community-powered platform for sharing and verifying local reports about flooding, traffic, power outages and other community conditions.",
    image: "/projects/wayclear.png",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://way-clear.vercel.app/",
    githubUrl: "https://github.com/adeoye-tech/WayClear",
  },
  {
    name: "TraceDoc",
    category: "Application & Document Tracking",
    description:
      "A platform that helps users organize applications, manage important documents and monitor application progress and deadlines.",
    image: "/projects/tracedoc.png",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
    ],
    liveUrl: "https://tracedoc-coral.vercel.app/",
    githubUrl: "https://github.com/adeoye-tech/tracedoc",
  },
  {
    name: "AuthPage",
    category: "Authentication Interface",
    description:
      "An authentication interface project showcasing account access and user registration pages.",
    image: "/projects/authpage.png",
    technologies: [
      "React",
      "TypeScript",
      "React Hook Form",
      "Tailwind CSS",
      "Vite",
    ],
    liveUrl: "https://reactauthpages.netlify.app/",
    githubUrl: "https://github.com/adeoye-tech/auth-pages",
  },
  {
    name: "Personal Expense Tracker",
    category: "Finance Dashboard",
    description:
      "A personal finance dashboard for recording income and expenses, viewing balances and organizing transaction history.",
    image: "/projects/personalexpense.png",
    technologies: ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://adeoye-expense-tracker.netlify.app/",
    githubUrl: "",
  },
  {
    name: "Student Dashboard",
    category: "Dashboard Application",
    description:
      "A dashboard project focused on structuring data-heavy layouts, creating intuitive navigation and delivering a responsive experience across screen sizes.",
    image: "/projects/student dashboard.png",
    technologies: ["Tailwind CSS", "Netlify"],
    liveUrl: "https://adeoye-student-dashboard.netlify.app/",
    githubUrl: "https://github.com/adeoye-tech/Student_Dashboard",
  },
  {
    name: "EduBridge Academy",
    category: "Education Website",
    description:
      "An educational website focused on readable content, organized layouts, semantic HTML and accessibility for an education-focused audience.",
    image: "/projects/edubridge.png",
    technologies: ["HTML5", "CSS3", "Netlify"],
    liveUrl: "https://adeoye-edubridge-academy.netlify.app/",
    githubUrl: "https://github.com/adeoye-tech/edubridge-academy",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-surface/40 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            My work
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Projects I've <span className="text-primary">built.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-muted">
            A collection of projects showcasing my experience
            building web applications, dashboards and digital
            experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const isFeatured = index === 0;

            return (
              <article
                key={project.name}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-primary/60 ${
                  isFeatured
                    ? "lg:col-span-2 lg:grid lg:grid-cols-2"
                    : ""
                }`}
              >
                {/* Project Preview */}
                <div
                  className={`relative overflow-hidden bg-[#1B1B25] ${
                    isFeatured
                      ? "h-64 p-3 sm:h-80 lg:h-full lg:min-h-[420px]"
                      : "h-44"
                  }`}
                >
                  {isFeatured ? (
                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                      <Image
                        src={project.image}
                        alt={`${project.name} website preview`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <Image
                      src={project.image}
                      alt={`${project.name} website preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                {/* Project Details */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  {isFeatured && (
                    <span className="mb-5 w-fit rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold tracking-widest text-primary-light">
                      ★ FEATURED PROJECT
                    </span>
                  )}

                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.category}
                  </p>

                  <h3
                    className={`mb-3 font-bold ${
                      isFeatured
                        ? "text-2xl sm:text-3xl"
                        : "text-xl"
                    }`}
                  >
                    {project.name}
                  </h3>

                  <p className="mb-5 flex-1 text-sm leading-7 text-muted">
                    {isFeatured
                      ? "A career and recruitment platform connecting job seekers with opportunities and helping employers manage their recruitment process. I worked across the frontend, backend, authentication, database integration and deployment."
                      : project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary-light"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-background transition hover:bg-primary-light"
                    >
                      Live Demo
                    </a>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
