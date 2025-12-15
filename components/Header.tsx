"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function Header() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => {
      if (!headerRef.current) return;

      const scrolled = window.scrollY > 20;

      gsap.to(headerRef.current, {
        paddingTop: scrolled ? 8 : 16,
        paddingBottom: scrolled ? 8 : 16,
        backgroundColor: scrolled ? "rgba(0,0,0,0.45)" : "rgba(0,0,0,0)",
        backdropFilter: scrolled ? "blur(14px)" : "blur(0px)",
        boxShadow: scrolled
          ? "0 10px 40px rgba(0,0,0,0.35)"
          : "0 0 0 rgba(0,0,0,0)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader);
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <>
      {/* HEADER (FULL WIDTH) */}
      <header
        ref={headerRef}
        className="fixed top-0 inset-x-0 z-50 pointer-events-none flex justify-center "
      >
        {/* INNER CONTAINER (CENTERED) */}
        <div
          className="
            pointer-events-auto
            w-[90%]
            max-w-7xl
            rounded-2xl
            px-6
            py-4
          "
        >
          <div className="flex items-center justify-between">
            {/* LOGO */}
            <Link href="/" className="text-white font-semibold text-lg">
              Advanced Team®
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex gap-8 text-lg text-gray-300 font-bold">
              {["Work", "Services", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-white transition"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* MOBILE BUTTON */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden text-white text-2xl"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed inset-0 z-40 bg-black/90 backdrop-blur-lg
          flex flex-col items-center justify-center gap-8
          transition-opacity duration-300
          ${
            menuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }
        `}
      >
        {["Work", "Services", "About", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-bold text-white hover:text-gray-300 transition"
          >
            {item}
          </a>
        ))}
      </div>
    </>
  );
}
