import { Link, useLocation } from "react-router-dom";
import { Camera } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    if (location.pathname !== "/") return; // Only process hash scroll on homepage by default, or redirect.
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md border-b ${
        scrolled
          ? "bg-[#050505]/80 border-white/10 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Camera className="w-6 h-6 text-[#d4af37] group-hover:text-[#fcd34d] transition-colors" />
          <span className="font-heading font-bold text-xl tracking-wide uppercase">
            Thai Son<span className="text-[#d4af37]">.</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wider uppercase text-gray-300">
          <Link
            to="/#gallery"
            className="hover:text-[#d4af37] transition-colors"
            onClick={(e) => {
              if (location.pathname === "/") {
                e.preventDefault();
                handleScrollTo("gallery");
              }
            }}
          >
            Gallery
          </Link>
          <Link
            to="/#projects"
            className="hover:text-[#d4af37] transition-colors"
            onClick={(e) => {
              if (location.pathname === "/") {
                e.preventDefault();
                handleScrollTo("projects");
              }
            }}
          >
            Blog
          </Link>
          <Link
            to="/#contact"
            className="hover:text-[#d4af37] transition-colors"
            onClick={(e) => {
              if (location.pathname === "/") {
                e.preventDefault();
                handleScrollTo("contact");
              }
            }}
          >
            Contact
          </Link>
        </nav>
      </div>
    </motion.header>
  );
}
