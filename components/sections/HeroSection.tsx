
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center px-6 py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">
        {/* Introduction */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Hello, I'm
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Adeoye-Taiwo
            <span className="mt-2 block text-primary">
              Frontend Developer.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            I build responsive, user-friendly and engaging web
            applications using modern frontend technologies.
            I'm passionate about turning ideas into meaningful
            digital experiences.
          </p>

          <p className="mt-4 text-sm font-medium text-primary-light">
            Open to Frontend Development Opportunities
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-primary px-6 py-3 font-semibold text-background transition hover:bg-primary-light"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-border px-6 py-3 font-semibold text-foreground transition hover:border-primary hover:text-primary"
            >
              Contact Me
            </a>

            <a
              href="/Adeoye-Taiwo-CV.pdf"
              download
              className="rounded-full border border-primary px-6 py-3 font-semibold text-primary transition hover:bg-primary hover:text-background"
            >
              Download CV ↓
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm text-muted">
            <span>React</span>
            <span>•</span>
            <span>Next.js</span>
            <span>•</span>
            <span>TypeScript</span>
          </div>
        </div>

        {/* Profile Picture */}
        <div className="flex justify-center md:justify-end">
          <div className="relative h-64 w-64 sm:h-80 sm:w-80">
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl" />

            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-primary/60 shadow-[0_0_45px_rgba(167,139,250,0.25)]">
              <Image
                src="/images/profile.jpg"
                alt="Adeoye-Taiwo - Frontend Developer"
                fill
                priority
                sizes="(max-width: 640px) 256px, 320px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
