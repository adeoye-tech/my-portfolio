
import Image from "next/image";

const projects = [
  {
    name: "CareerFlow",
    description:
      "A career and recruitment platform connecting job seekers with opportunities and helping employers manage recruitment.",
    image: "/projects/careerflow.png",
    liveUrl: "https://careerflow-self.vercel.app/",
    githubUrl: "https://github.com/adeoye-tech/careerflow",
  },
  {
    name: "WayClear",
    description:
      "A community-powered platform for sharing and verifying reports about flooding, traffic, power outages and local conditions.",
    image: "/projects/wayclear.png",
    liveUrl: "https://way-clear.vercel.app/",
    githubUrl: "https://github.com/adeoye-tech/WayClear",
  },
  {
    name: "TraceDoc",
    description:
      "A platform that helps users organize applications, manage documents and monitor application progress and deadlines.",
    image: "/projects/tracedoc.png",
    liveUrl: "https://tracedoc-coral.vercel.app/",
    githubUrl: "https://github.com/adeoye-tech/tracedoc",
  },
  {
    name: "AuthPage",
    description:
      "An authentication interface showcasing account access and user registration pages.",
    image: "/projects/authpage.png",
    liveUrl: "https://reactauthpages.netlify.app/",
    githubUrl: "https://github.com/adeoye-tech/auth-pages",
  },
  {
    name: "Personal Expense Tracker",
    description:
      "A personal finance dashboard for recording income, tracking expenses and organizing transaction history.",
    image: "/projects/personalexpense.png",
    liveUrl: "https://adeoye-expense-tracker.netlify.app/",
    githubUrl: "",
  },
  {
    name: "Student Dashboard",
    description:
      "A responsive dashboard focused on organizing data, intuitive navigation and clean layouts.",
    image: "/projects/student dashboard.png",
    liveUrl: "https://adeoye-student-dashboard.netlify.app/",
    githubUrl: "https://github.com/adeoye-tech/Student_Dashboard",
  },
  {
    name: "EduBridge Academy",
    description:
      "An educational website featuring organized content, accessible layouts and a responsive user experience.",
    image: "/projects/edubridge.png",
    liveUrl: "https://adeoye-edubridge-academy.netlify.app/",
    githubUrl: "https://github.com/adeoye-tech/edubridge-academy",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-[#1d252d] px-6 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <h2 className="mb-12 text-center font-serif text-3xl font-bold sm:text-4xl">
          My <span className="text-[#f5a016]">Projects</span>
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col rounded-lg bg-[#242424] p-4 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Project Image */}
              <div className="relative h-44 w-full overflow-hidden rounded-md bg-[#1a1a1a]">
                <Image
                  src={project.image}
                  alt={`${project.name} project preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col items-center pt-4 text-center">

                <h3 className="font-serif text-xl font-bold text-white">
                  {project.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-gray-300">
                  {project.description}
                </p>

                {/* View Project Button */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 rounded-md bg-[#f5a016] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#dc8b0b]"
                >
                  View Project
                </a>

                {/* GitHub Link */}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 text-xs text-gray-400 transition hover:text-[#f5a016]"
                  >
                    View Source Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
