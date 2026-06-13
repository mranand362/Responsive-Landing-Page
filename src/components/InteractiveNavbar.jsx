// Navbar.jsx
import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      // Change navbar background when scrolled past 50px
      setScrolled(window.scrollY > 50);
      
      // Track active section based on scroll position
      const sections = ["home", "about", "services", "contact"];
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Services", href: "#services", id: "services" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  // Smooth scroll handler
  const handleSmoothScroll = (e, href, id) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
      setMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-xl py-3 border-b border-gray-100"
          : "bg-gradient-to-b from-black/30 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleSmoothScroll(e, "#home", "home")}
          className="group cursor-pointer"
        >
          <h1
            className={`text-2xl font-bold transition-all duration-300 ${
              scrolled
                ? "text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text"
                : "text-white"
            } group-hover:scale-105 transform transition-transform`}
          >
           Apex
            <span className="text-blue-500">.</span>
          </h1>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href, link.id)}
                className={`
                  relative px-4 lg:px-5 py-2 rounded-lg font-medium 
                  transition-all duration-300 text-sm lg:text-base
                  hover:scale-105 hover:bg-white/10
                  ${
                    scrolled
                      ? "text-gray-700 hover:text-blue-600"
                      : "text-white/90 hover:text-white"
                  }
                  ${activeSection === link.id ? (scrolled ? "text-blue-600" : "text-white") : ""}
                `}
              >
                {link.name}
                
                {/* Active section indicator */}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-blue-500 rounded-full" />
                )}
                
                {/* Hover underline animation */}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-blue-400 rounded-full transition-all duration-300 group-hover:w-6" />
              </a>
            </li>
          ))}
          
          {/* CTA Button */}
          <li className="ml-4">
           <button
  onClick={() =>
    document
      .getElementById("get-started")
      ?.scrollIntoView({ behavior: "smooth" })
  }
  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold"
>
  Get Started →
</button>
          </li>
        </ul>

        {/* Mobile Menu Button - Improved Hamburger */}
        <button
          className={`md:hidden p-2 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            scrolled ? "hover:bg-gray-100" : "hover:bg-white/10"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg
            className={`w-6 h-6 transition-colors duration-300 ${
              scrolled ? "text-gray-700" : "text-white"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu - Improved with Animation */}
      <div
        className={`
          md:hidden fixed left-0 right-0 top-[72px] z-40
          transition-all duration-400 ease-in-out
          ${
            menuOpen
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-6 pointer-events-none"
          }
        `}
      >
        <div className="bg-white/98 backdrop-blur-xl shadow-2xl rounded-2xl mx-6 p-6 border border-gray-100">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href, link.id)}
                  className={`
                    block px-5 py-3 rounded-xl font-medium transition-all duration-300
                    ${
                      activeSection === link.id
                        ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 border-l-4 border-blue-500"
                        : "text-gray-700 hover:bg-gray-50 hover:translate-x-1"
                    }
                  `}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <button
                className="
                  w-full bg-gradient-to-r from-blue-600 to-indigo-600 
                  text-white px-5 py-3 rounded-xl font-semibold 
                  transition-all duration-300 hover:shadow-lg 
                  transform hover:scale-[1.02]
                "
              >
                Get Started
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;