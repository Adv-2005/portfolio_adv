"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import TypewriterEffect from "./TypewriterEffect";
import { personalInfo } from "@/data/personalInfo";
import { HiArrowDown } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

// Dynamic import for Three.js to avoid SSR issues
const ThreeBackground = dynamic(() => import("./ThreeBackground"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-zinc-100 to-white dark:from-zinc-900 dark:to-zinc-950" />
  ),
});

const roles = [
  "Full-Stack Developer",
  "Software Engineer",
  "Problem Solver",
  "Open Source Contributor",
  "Machine Learning Enthusiast",
  "Applied AI Engineer",
  "Constant Learner"
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <ThreeBackground />

      <div className="container mx-auto px-4 md:px-6 py-20 relative z-10">
        {/* Glass Card Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto backdrop-blur-xl bg-white/30 dark:bg-zinc-900/40 border border-white/20 dark:border-zinc-700/30 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <div className="text-center">
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-accent font-mono text-sm md:text-base mb-4"
            >
              👋 Hello, I&apos;m
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
            >
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            {/* Typewriter Effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-xl md:text-2xl lg:text-3xl text-zinc-600 dark:text-zinc-300 mb-6 h-10"
            >
              <TypewriterEffect words={roles} className="font-medium" />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-zinc-600 dark:text-zinc-300 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
            >
              {personalInfo.tagline}. I craft modern web experiences with clean code
              and thoughtful design.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
            >
              <motion.a
                href="#projects"
                className="px-8 py-3 bg-primary dark:bg-secondary text-white dark:text-primary font-medium rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                className="px-8 py-3 border-2 border-zinc-400/50 dark:border-zinc-500/50 text-zinc-700 dark:text-zinc-200 font-medium rounded-lg hover:border-accent hover:text-accent backdrop-blur-sm transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex items-center justify-center gap-6"
            >
              <motion.a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-secondary transition-colors"
                whileHover={{ scale: 1.2, y: -2 }}
                aria-label="GitHub"
              >
                <FaGithub size={24} />
              </motion.a>
              <motion.a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 dark:text-zinc-400 hover:text-[#0077B5] transition-colors"
                whileHover={{ scale: 1.2, y: -2 }}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={24} />
              </motion.a>
              <motion.a
                href={personalInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 dark:text-zinc-400 hover:text-[#1DA1F2] transition-colors"
                whileHover={{ scale: 1.2, y: -2 }}
                aria-label="Twitter"
              >
                <FaTwitter size={24} />
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-zinc-400 hover:text-accent transition-colors"
        >
          <span className="text-xs font-medium mb-2">Scroll Down</span>
          <HiArrowDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  );
}
