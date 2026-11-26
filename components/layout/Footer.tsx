export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <a href="#home" className="text-xl font-bold">
          Rash<span className="text-primary">Tech.</span>
        </a>

        <p className="text-center text-sm text-muted">
         © 2026 RashTech. Built with passion and code.
        </p>

        <div className="flex gap-6 text-sm text-muted">
          <a
            href="https://github.com/adeoye-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-primary"
          >
            GitHub
          </a>

          <a
           href="https://www.linkedin.com/in/adeoye-taiwo-77a63430b/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-primary"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}