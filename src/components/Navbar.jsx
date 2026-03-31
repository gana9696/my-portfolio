import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Ye links navbar mein dikhenge
const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Scroll pe navbar ka background change hoga
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup — component hatne pe listener bhi hatao
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-8 h-16 flex items-center justify-between transition-all duration-300"
      style={{
        background: scrolled ? "rgba(2,12,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,184,148,0.1)" : "none",
      }}
    >
      {/* Logo */}
      <motion.p
        whileHover={{ scale: 1.05 }}
        className="text-xl font-black text-white cursor-pointer"
      >
        Ganesh Gupt<span style={{ color: "#00b894" }}>.</span>
      </motion.p>

      {/* Nav Links — desktop */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link, i) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="text-sm text-white/50 hover:text-white transition-colors duration-200 relative group"
          >
            {link}
            {/* Underline jo hover pe aata hai */}
            <span
              className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
              style={{ background: "#00b894" }}
            />
          </motion.a>
        ))}
      </div>

      {/* Resume Button */}
      <motion.a
        href="/Resume.pdf"
        target="_blank"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="text-sm font-bold px-4 py-2 rounded-lg text-white"
        style={{ background: "#00b894" }}
      >
        Resume
      </motion.a>

    </motion.nav>
  );
}

export default Navbar;