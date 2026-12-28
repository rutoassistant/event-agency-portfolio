"use client";
import { useEffect, useState } from "react";

const LEFT = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Experiences", href: "#experiences" },
];
const RIGHT = [
  { label: "Destination", href: "#experiences" },
  { label: "Plan With Us", href: "#process" },
  { label: "Journal", href: "#journal" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`nav ${solid || open ? "nav--solid" : ""}`} aria-label="Main">
        <div className="nav__left">
          {LEFT.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
        <a className="nav__logo" href="#top" aria-label="Aurelia Events — home">
          <span className="nav__word">
            aurelia<span className="dot" aria-hidden="true"></span>
          </span>
          <span className="nav__sub">events</span>
        </a>
        <div className="nav__right">
          {RIGHT.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
        <button
          className="nav__burger"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
      <div className={`nav__menu ${open ? "is-open" : ""}`}>
        {[...LEFT, ...RIGHT, { label: "Contact", href: "#contact" }].map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </div>
    </>
  );
}
