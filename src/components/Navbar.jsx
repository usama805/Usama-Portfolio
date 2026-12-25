import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => setIsOpen(false), [location.pathname]);
  useEffect(() => {
    const handlePointer = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) setIsOpen(false);
    };
    const handleKey = (event) => event.key === "Escape" && setIsOpen(false);
    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="nav-shell" ref={navRef}>
      <nav className="container site-nav-custom" aria-label="Main navigation">
        <Link className="brand-mark" to="/" onClick={() => setIsOpen(false)} aria-label="Usama Rabi home">
          <span className="brand-symbol">U<span></span></span><span>Usama Rabi<span className="brand-period"></span></span>
        </Link>
        <button className="mobile-menu-toggle" type="button" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
          <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
        </button>
        <div className={`nav-panel ${isOpen ? "is-open" : ""}`}>
          <div className="nav-links">
            {navItems.map((item) => <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setIsOpen(false)} className={({ isActive }) => `nav-link-custom ${isActive ? "active" : ""}`}>{item.label}</NavLink>)}
          </div>
          <a className="nav-contact" href="mailto:usamarabi22@gmail.com" onClick={() => setIsOpen(false)}>Let&apos;s talk <i className="bi bi-arrow-up-right" /></a>
        </div>
      </nav>
    </header>
  );
}
