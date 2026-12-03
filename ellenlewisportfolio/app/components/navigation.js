"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CloseIcon, MenuIcon } from "./icons";

const navLinks = [
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "How I work" },
  { id: "volunteering", label: "Volunteering" },
];

export default function Navigation() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const onContact = pathname === "/contact";
  const [heroNameVisible, setHeroNameVisible] = useState(onHome);
  const [activeId, setActiveId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  // The bar's name stays hidden while the big hero name is on screen, then takes over
  useEffect(() => {
    const heroName = onHome ? document.getElementById("hero-name") : null;
    if (!heroName) {
      setHeroNameVisible(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setHeroNameVisible(entry.isIntersecting), { rootMargin: "-76px 0px 0px 0px" });
    observer.observe(heroName);
    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!onHome) {
      setActiveId(null);
      return;
    }
    const sections = navLinks.map((link) => document.getElementById(link.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveId(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    const hero = document.getElementById("hero");
    const heroObserver = hero && new IntersectionObserver(([entry]) => entry.isIntersecting && setActiveId(null), { rootMargin: "-40% 0px -55% 0px" });
    if (hero) heroObserver.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver?.disconnect();
    };
  }, [onHome]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!menuRef.current?.contains(e.target) && !toggleRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const showName = !heroNameVisible;
  const nameTone = onContact && !scrolled ? "text-moon" : "text-lead";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <Link
          href="/"
          aria-hidden={!showName}
          tabIndex={showName ? 0 : -1}
          className={`display rounded-full text-[1.35rem] font-[520] transition-[opacity,transform,color,background-color] duration-300 ease-(--ease-out) motion-reduce:transform-none ${nameTone} ${
            showName ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
          } ${scrolled ? "bg-[rgba(252,240,235,0.72)] px-4 py-1.5 backdrop-blur-md" : ""}`}
        >
          Ellen Lewis
        </Link>

        <nav aria-label="Sections" className="relative">
          <div className="flex items-center gap-1 rounded-full bg-[rgba(252,240,235,0.78)] py-[5px] pr-[5px] pl-2 shadow-[inset_0_1px_0_rgba(255,255,255,.7),0_8px_24px_-16px_rgba(59,34,41,.45)] backdrop-blur-md md:pl-4">
            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <Link
                      href={`/#${link.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative block rounded-full px-3 py-2 font-medium transition-colors duration-200 ${isActive ? "text-lead" : "text-lead-soft hover:text-lead"}`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-rose transition-transform duration-200 ${isActive ? "scale-100" : "scale-0"}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/contact" aria-current={onContact ? "page" : undefined} className="btn ml-1 h-10 px-[18px] text-[0.95rem]">
              Contact
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="icon-link h-10 w-10 text-lead md:hidden"
            >
              {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>

          {menuOpen && (
            <ul
              id="mobile-menu"
              ref={menuRef}
              className="enter absolute top-[calc(100%+8px)] right-0 w-56 origin-top-right rounded-2xl bg-paper p-2 shadow-[0_18px_40px_-18px_rgba(59,34,41,.5)] md:hidden"
            >
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={`/#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={activeId === link.id ? "location" : undefined}
                    className={`block rounded-xl px-4 py-3 font-medium transition-colors hover:bg-wall-light ${activeId === link.id ? "text-rose-deep" : "text-lead"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </div>
    </header>
  );
}
