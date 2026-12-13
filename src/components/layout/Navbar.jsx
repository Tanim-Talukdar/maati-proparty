
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/#projects" },
  { name: "About", href: "/#about" },
  { name: "Location", href: "/#location" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-5 md:px-8">

      <nav
        className="
          mx-auto flex max-w-7xl items-center justify-between
          rounded-2xl border border-[#171717]/10
          bg-[#F7F6F3]/75 px-5 py-4
          shadow-[0_8px_35px_rgba(0,0,0,0.07)]
          backdrop-blur-2xl
          md:px-8
        "
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex flex-col leading-none"
          onClick={() => setMenuOpen(false)}
        >
          <span className="text-xl font-black tracking-[0.13em] text-[#171717]">
            MAATI<span className="text-[#C9434B]">.</span>
          </span>

          <span className="mt-1 text-[9px] font-semibold tracking-[0.3em] text-[#777]">
            PROPERTIES
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative py-2 text-[13px] font-medium tracking-wide text-[#444] transition-colors duration-300 hover:text-[#C9434B]"
            >
              {link.name}

              <span
                className="
                  absolute bottom-0 left-0 h-[1.5px] w-0
                  bg-[#C9434B] transition-all duration-300
                  group-hover:w-full
                "
              />
            </Link>
          ))}
        </div>

        {/* Desktop contact */}
        <Link
          href="/#contact"
          className="
            hidden items-center gap-2 rounded-lg
            bg-[#C9434B] px-5 py-3
            text-[13px] font-semibold text-white
            transition-all duration-300
            hover:bg-[#A92F38] hover:shadow-lg
            hover:shadow-[#C9434B]/20
            lg:flex
          "
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#171717] transition hover:bg-black/5 lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="
            mx-auto mt-3 max-w-7xl overflow-hidden
            rounded-2xl border border-[#171717]/10
            bg-[#F7F6F3]/95 p-5
            shadow-xl backdrop-blur-2xl lg:hidden
          "
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="
                block border-b border-[#171717]/10
                py-4 text-sm font-medium text-[#333]
                transition-colors hover:text-[#C9434B]
              "
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="
              mt-5 flex items-center justify-center gap-2
              rounded-lg bg-[#C9434B] py-3
              text-sm font-semibold text-white
              transition hover:bg-[#A92F38]
            "
          >
            Let's Talk <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
