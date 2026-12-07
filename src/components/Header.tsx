import { useState } from "react";
import { config } from "../config";
import { openWhatsApp } from "../utils";
import logoImg from "../assets/logo.jpeg";

const navLinks = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

// Smooth scroll to a section with header offset
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const headerHeight = 88;
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#211815]/80 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[84px] max-w-[1280px] items-center justify-between px-6 py-3 lg:px-16">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); scrollToSection("home"); setActiveLink("Home"); }}
          className="flex shrink-0 items-center gap-3"
        >
          <img
            src={logoImg}
            alt={config.name}
            className="h-12 w-12 rounded-full border border-[#e7a875]/45 object-cover shadow-md md:h-14 md:w-14"
          />
          <span className="hidden text-sm font-semibold tracking-[0.16em] text-white sm:block">NEW LOOK <span className="text-[#e7a875]">SALON</span></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex lg:gap-9">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                setActiveLink(link.label);
                scrollToSection(link.href.replace("#", ""));
              }}
              className={`text-sm font-semibold transition-colors duration-200 hover:text-[#e7a875] ${
                activeLink === link.label ? "text-[#e7a875]" : "text-white/80"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Book Now Button */}
        <button
          onClick={() => openWhatsApp()}
          className="hidden rounded-full bg-[#d9945f] px-6 py-3 text-sm font-bold text-[#211815] transition hover:bg-[#f0b98c] md:block"
        >
          Book Now
        </button>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-[5px] p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-[2px] w-6 bg-white transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block h-[2px] w-6 bg-white transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-6 bg-white transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#211815] px-6 py-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                setActiveLink(link.label);
                setMenuOpen(false);
                // Wait for menu to close, then scroll smoothly with header offset
                setTimeout(() => {
                  scrollToSection(link.href.replace("#", ""));
                }, 150);
              }}
              className={`text-sm font-semibold transition-colors duration-200 ${
                activeLink === link.label ? "text-[#e7a875]" : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { openWhatsApp(); setMenuOpen(false); }}
            className="mt-2 w-full rounded-full bg-[#d9945f] px-8 py-3.5 text-center text-sm font-bold text-[#211815]"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}
