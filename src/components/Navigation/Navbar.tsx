"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from "@/components/shared/ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Detect active section
      const sections = navLinks.map(link => link.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 py-4"
    >
      <nav className="container mx-auto px-4 md:px-6">
        {/* Desktop Navigation - Centered Glass Pill */}
        <div className="hidden md:flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1 px-2 py-2 backdrop-blur-xl bg-white/40 dark:bg-zinc-900/50 border border-white/30 dark:border-zinc-700/40 rounded-full shadow-lg"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  activeSection === link.href.replace("#", "")
                    ? "bg-primary dark:bg-secondary text-white dark:text-primary"
                    : "text-zinc-600 dark:text-zinc-300 hover:text-primary dark:hover:text-secondary hover:bg-white/50 dark:hover:bg-zinc-800/50"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Divider */}
            <div className="w-px h-6 bg-zinc-300/50 dark:bg-zinc-600/50 mx-2" />
            
            {/* Theme Toggle inside glass */}
            <ThemeToggle />
          </motion.div>

          {/* Let's Talk Button - Positioned absolute right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="absolute right-6"
          >
            <Link
              href="#contact"
              className="px-5 py-2.5 bg-primary dark:bg-secondary text-white dark:text-primary text-sm font-medium rounded-full hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-lg"
            >
              Let&apos;s Talk
            </Link>
          </motion.div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-between">
          {/* Logo for mobile */}
          <Link href="#home">
            <motion.span
              className="text-xl font-bold tracking-tight"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-accent">&lt;</span>
              Dev
              <span className="text-accent">/&gt;</span>
            </motion.span>
          </Link>

          {/* Mobile Menu Button & Theme Toggle */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-primary dark:hover:text-secondary backdrop-blur-lg bg-white/30 dark:bg-zinc-800/30 rounded-full"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-2 mx-4"
          >
            <div className="backdrop-blur-xl bg-white/40 dark:bg-zinc-900/50 border border-white/30 dark:border-zinc-700/40 rounded-2xl shadow-lg overflow-hidden">
              <ul className="px-4 py-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={`block py-3 px-4 rounded-xl transition-colors ${
                        activeSection === link.href.replace("#", "")
                          ? "bg-primary dark:bg-secondary text-white dark:text-primary"
                          : "text-zinc-600 dark:text-zinc-300 hover:bg-white/50 dark:hover:bg-zinc-800/50"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <Link
                    href="#contact"
                    className="block py-3 px-4 bg-accent text-white text-center font-medium rounded-xl"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Let&apos;s Talk
                  </Link>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
