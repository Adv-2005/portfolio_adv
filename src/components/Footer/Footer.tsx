"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/personalInfo";
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-primary text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            {/* Logo */}
            <motion.a
              href="#home"
              className="text-2xl font-bold"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-accent">&lt;</span>
              Dev
              <span className="text-accent">/&gt;</span>
            </motion.a>

            {/* Navigation */}
            <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
              {["Home", "About", "Skills", "Projects", "Contact"].map(
                (item) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-zinc-400 hover:text-white transition-colors"
                    whileHover={{ y: -2 }}
                  >
                    {item}
                  </motion.a>
                )
              )}
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <motion.a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                whileHover={{ y: -2 }}
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                whileHover={{ y: -2 }}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </motion.a>
              <motion.a
                href={personalInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                whileHover={{ y: -2 }}
                aria-label="Twitter"
              >
                <FaTwitter size={20} />
              </motion.a>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-zinc-800 mb-8" />

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-400">
            <p>
              © {currentYear} {personalInfo.name}. All rights reserved.
            </p>
            <p className="flex items-center gap-2">
              Made with <FaHeart className="text-red-500" size={14} /> using
              Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
