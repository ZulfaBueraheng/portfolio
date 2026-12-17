import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  const toggleMenu = () => setIsOpen((open) => !open);

  // While the mobile menu is open: close it on a tap outside the navbar
  // or on Escape (and give focus back to the menu button).
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const navItems = [
    { href: "#home", label: "HOME" },
    { href: "#about", label: "ABOUT" },
    { href: "#experience", label: "EXPERIENCE" },
    { href: "#projects", label: "PROJECT" },
    { href: "#contact", label: "CONTACT" },
  ];

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    // Shrink the observed area to a 1px line across the middle of the
    // viewport, so whichever section crosses that line is the active one.
    // This works no matter how tall a section is.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed z-50 w-full text-brand-ink bg-surface/50 backdrop-blur-md shadow-md"
    >
      <div className="max-w-6xl mx-auto pr-2 xl:pr-0 py-2 flex items-center justify-between">
        <HashLink
          smooth
          to="/#home"
          className="px-4 xl:px-0 sm:text-lg lg:text-xl font-bold hover:text-secondary transition-colors"
        >
          Zulfa
        </HashLink>

        <div className="flex items-center gap-1 md:gap-3">
        {/* Desktop */}
        <div className="hidden md:flex space-x-1">
          {navItems.map((item) => (
            <HashLink
              smooth
              key={item.href}
              to={`/${item.href}`}
              className={`px-2 text-sm xl:text-base rounded-full transition-all duration-200
                ${
                  isHome && active === item.href
                    ? "bg-secondary text-white"
                    : "hover:text-secondary"
                }`}
            >
              {item.label}
            </HashLink>
          ))}
        </div>

        <ThemeToggle />

        {/* Mobile Toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="md:hidden cursor-pointer p-1 rounded-full hover:text-secondary transition-colors"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <span className="relative block w-6 h-6">
            <Menu
              className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
              }`}
            />
            <X
              className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
              }`}
            />
          </span>
        </button>
        </div>
      </div>

      {/* Mobile Menu: slides open by animating the grid row from 0fr to 1fr */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 space-y-1">
            {navItems.map((item) => (
              <HashLink
                smooth
                key={item.href}
                to={`/${item.href}`}
                onClick={() => setIsOpen(false)}
                className={`block text-sm px-4 py-2 rounded-full transition-all duration-200 ${
                  isHome && active === item.href
                    ? "bg-secondary text-white"
                    : "hover:bg-secondary hover:text-white"
                }`}
              >
                {item.label}
              </HashLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
