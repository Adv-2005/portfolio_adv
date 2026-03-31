"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { personalInfo } from "@/data/personalInfo";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { HiDownload, HiMail, HiLocationMarker } from "react-icons/hi";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-100px"
  });

  return (
    <section id="about" className="py-20 md:py-32 bg-zinc-50/50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-accent font-mono text-sm">01. About Me</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Get to know me
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          </motion.div>

          {/* Glass Container for main content */}
          <motion.div 
            variants={fadeInUp}
            className="backdrop-blur-xl bg-white/40 dark:bg-zinc-900/40 border border-white/30 dark:border-zinc-700/30 rounded-3xl p-6 md:p-10 shadow-xl"
          >
            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Image / Visual */}
              <div className="relative">
                <div className="relative w-full aspect-square max-w-md mx-auto">
                  {/* Decorative elements */}
                  <div className="absolute inset-0 border-2 border-accent rounded-2xl translate-x-4 translate-y-4" />
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 rounded-2xl overflow-hidden">
                    {/* Profile Image */}
                    <Image
                      src="/images/profile.jpg"
                      alt={personalInfo.name}
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 100vw, 448px"
                    />
                  </div>
                  
                  {/* Floating badge */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -bottom-4 -right-4 backdrop-blur-lg bg-white/70 dark:bg-zinc-800/70 border border-white/30 dark:border-zinc-700/30 shadow-lg rounded-xl p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{personalInfo.availability}</span>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-zinc-800 dark:text-zinc-100">
                  I&apos;m {personalInfo.name}, a passionate {personalInfo.title}
                </h3>
                
                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {personalInfo.description}
                </p>

                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  When I&apos;m not coding, you can find me exploring new technologies,
                  contributing to open-source projects, or sharing knowledge with the
                  developer community. I believe in writing clean, maintainable code
                  and creating user-centric solutions.
                </p>

                {/* Info Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-300">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <HiMail className="text-accent text-xl" />
                    </div>
                    <span className="text-sm">{personalInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-300">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <HiLocationMarker className="text-accent text-xl" />
                    </div>
                    <span className="text-sm">{personalInfo.location}</span>
                  </div>
                </div>

                {/* CTA */}
                <motion.a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary dark:bg-secondary text-white dark:text-primary font-medium rounded-full hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors mt-4 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <HiDownload />
                  Download Resume
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
