
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1d252d] px-6 py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">

        {/* Logo */}
        <a href="#home" className="text-xl font-bold">
          Rash<span className="text-[#f5a016]">Tech.</span>
        </a>

        {/* Copyright */}
        <p className="text-center text-sm text-gray-400">
          © 2026 RashTech. Built with passion and code.
        </p>

        {/* Social Links */}
        <div className="flex gap-6 text-sm text-gray-400">
          <a
            href="https://github.com/adeoye-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#f5a016]"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/adeoye-taiwo-77a63430b/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#f5a016]"
          >
            LinkedIn
          </a>
        </div>

      </div>
    </footer>
  );
}
