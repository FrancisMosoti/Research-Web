import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaChevronDown,
} from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Events", path: "/events" },
  { name: "Gallery", path: "/gallery" },
  { name: "Agenda", path: "/agenda" },
  { name: "Abstracts", path: "/abstracts" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* Top bar */}
      <div className="hidden bg-brand-blue text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-5 text-sm">
            <a
              href="mailto:info@afrehealth.org"
              className="flex items-center gap-2 hover:text-orange-300"
            >
              <FaEnvelope />
              Contact Us
            </a>

            <span className="text-blue-200">
              Advancing Health Through Collaboration
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" aria-label="Facebook" className="hover:text-orange-300">
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-orange-300"
            >
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-orange-300">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center"
        >
          <img
            src="/images/tvetcdacc.png"
            alt="TVET Curriculum Development Assessment and Certification Council"
            className="h-10 w-auto max-w-[70vw] object-contain md:h-12 md:max-w-none"
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive
                    ? "text-brand-orange"
                    : "text-brand-blue hover:text-brand-orange"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/abstracts"
            className="rounded-lg bg-brand-orange px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Submit Abstract
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-lg bg-brand-blue p-3 text-white lg:hidden"
        >
          {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="border-t border-slate-100 bg-white px-6 py-5 shadow-lg lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 font-semibold transition ${
                    isActive
                      ? "bg-brand-light text-brand-orange"
                      : "text-brand-blue hover:bg-brand-light hover:text-brand-orange"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/abstracts"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg bg-brand-orange px-5 py-3 text-center font-bold text-white hover:bg-orange-600"
            >
              Submit Abstract
            </Link>
          </div>

          <div className="mt-5 flex justify-center gap-6 border-t border-slate-100 pt-5 text-xl text-brand-blue">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="mailto:info@afrehealth.org" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
