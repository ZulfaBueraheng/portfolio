import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const toggleMenu = () => setIsOpen(!isOpen);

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
    <nav className="fixed z-50 w-full text-accent bg-white/50 backdrop-blur-md shadow-md">
      <div className="max-w-6xl mx-auto pr-2 xl:pr-0 py-2 flex items-center justify-between">
        <HashLink
          smooth
          to="/#home"
          className="px-4 xl:px-0 sm:text-lg lg:text-xl font-bold hover:text-secondary transition-colors"
        >
          Zulfa
        </HashLink>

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

        {/* Mobile Toggle */}
        <button className="md:hidden cursor-pointer" onClick={toggleMenu}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-1">
          {navItems.map((item) => (
            <HashLink
              smooth
              key={item.href}
              to={`/${item.href}`}
              onClick={() => setIsOpen(false)}
              className="block text-sm px-4 py-2 rounded-full transition-all duration-200 hover:bg-secondary hover:text-white"
            >
              {item.label}
            </HashLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
