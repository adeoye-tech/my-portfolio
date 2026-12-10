
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#1d252d] px-6 py-20 text-white"
    >
      <div className="mx-auto grid min-h-[420px] max-w-7xl items-center gap-12 md:grid-cols-2">

        {/* Introduction */}
        <div className="relative z-10 order-2 md:order-1">
          <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Hi, I'm
            <span className="mt-2 block text-[#f5a016]">
              Adeoye-Taiwo
            </span>
          </h1>

          <p className="mt-4 text-sm font-medium text-gray-200">
            Frontend Developer | Web Developer
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-md bg-[#f5a016] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#dc8b0b]"
            >
              View My Projects
            </a>

            <a
              href="#about"
              className="rounded-md bg-[#f5a016] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#dc8b0b]"
            >
              Learn More About Me
            </a>

            <a
              href="/Adeoye-Taiwo-CV.pdf"
              download
              className="rounded-md border border-[#f5a016] px-5 py-3 text-sm font-semibold text-[#f5a016] transition hover:bg-[#f5a016] hover:text-white"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="relative order-1 flex min-h-[320px] items-center justify-center md:order-2 md:min-h-[390px]">

          {/* Orange Background Panel */}
          <div className="absolute right-[-24px] top-1/2 h-[320px] w-[45%] -translate-y-1/2 bg-[#f5a016] sm:h-[380px]" />

          {/* Dotted Decoration */}
          <div className="absolute z-10 h-[290px] w-[290px] rounded-full border-[7px] border-dotted border-[#f5a016] sm:h-[350px] sm:w-[350px]" />

          {/* Circular Image */}
          <div className="relative z-20 h-[270px] w-[270px] overflow-hidden rounded-full border-[6px] border-[#1d252d] bg-[#1d252d] shadow-2xl sm:h-[320px] sm:w-[320px]">
            <Image
              src="/images/profile.jpg"
              alt="Adeoye-Taiwo - Frontend Developer"
              fill
              priority
              sizes="(max-width: 640px) 270px, 320px"
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
