
export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#1d252d] px-6 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-3xl text-center">

        {/* Section Heading */}
        <h2 className="mb-10 font-serif text-3xl font-bold sm:text-4xl">
          About <span className="text-[#f5a016]">Me</span>
        </h2>

        {/* Introduction */}
        <div className="space-y-6 text-sm leading-8 text-gray-300 sm:text-base">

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
            I enjoy turning ideas into meaningful digital experiences,
            solving problems through technology and continuously
            improving my development skills.
          </p>

          <p>
            I'm always looking for opportunities to grow, collaborate
            with other developers and contribute to projects that
            make a difference.
          </p>

        </div>
      </div>
    </section>
  );
}
