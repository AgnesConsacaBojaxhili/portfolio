import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return (
    <header className="fixed top-0 left-0 z-50 w-full">

      <svg width="0" height="0" className="absolute">
        <filter id="glass-distortion" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves="2" seed="92" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="blurred" />
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="70" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>


      <div className="flex items-center justify-between px-6 py-5 md:px-10">
        <a href="#home" className="flex items-center gap-3">
          {/* logo image here */}
          <img
            src="/me.jpg"
            alt="Agnes"
            className="h-9 w-9 rounded-full object-cover"
          />
          <span className="font-semibold">Agnes</span>
        </a>

        {/* desktop nav */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 gap-1 rounded-full border border-white/10 bg-black/40 p-1 text-sm backdrop-blur md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 transition hover:text-white ${active === l.href.slice(1)
                ? "bg-white/10 text-white"
                : "text-white/60 hover:bg-white/10"
                }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-black transition hover:bg-orange-400 sm:block"
          >
            Let's Talk
          </a>

          {/* hamburger (mobile only) */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full liquid-glass md:hidden"
            aria-label="Toggle menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <nav className="mx-6 flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/80 p-3 backdrop-blur md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl bg-orange-500 px-4 py-3 text-center font-semibold text-black"
          >
            Let's Talk
          </a>
        </nav>
      )}
    </header>
  );
}