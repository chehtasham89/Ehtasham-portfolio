"use client";
import { useEffect, useState } from "react";

const links = [
  ["Experience", "experience"],
  ["Work", "work"],
  ["Services", "services"],
  ["About", "about"],
  ["Process", "process"],
  ["Contact", "contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // highlight the section that crosses the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((a) => (a === e.target.id ? "" : a));
        }),
      { rootMargin: "-45% 0px -54% 0px" }
    );
    links.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${open ? "nav--open" : ""}`}>
      <div className="nav__pill">
        <a href="#top" className="nav__logo" onClick={close} aria-label="Back to top">
          EH<span>.</span>
        </a>
        <nav className="nav__links">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={close} className={active === id ? "is-active" : ""}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn--gold btn--sm nav__cta" onClick={close}>
          Let&apos;s talk
        </a>
        <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
