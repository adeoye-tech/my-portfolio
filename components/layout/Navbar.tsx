
"use client";

import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About Me", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#1d252d]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-16">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight"
        >
          <span className="text-white">Rash</span>
          <span className="text-[#f5a016]">Tech.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden flex-1 items-center justify-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-gray-300 transition-colors duration-300 hover:text-[#f5a016]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden rounded-md bg-[#f5a016] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#dc8b0b] md:inline-flex"
        >
          Contact Me
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white transition hover:border-[#f5a016] hover:text-[#f5a016] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`grid overflow-hidden border-t border-white/10 bg-[#1d252d] transition-all duration-300 md:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] border-transparent opacity-0"
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-1 px-6 py-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="rounded-md px-4 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-[#f5a016]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-3 rounded-md bg-[#f5a016] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#dc8b0b]"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
