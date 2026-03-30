"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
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
    <section id="about" className="py-20 md:py-32 bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-6">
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

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image / Visual */}
            <motion.div variants={fadeInUp} className="relative">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                {/* Decorative elements */}
                <div className="absolute inset-0 border-2 border-accent rounded-2xl translate-x-4 translate-y-4" />
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-200 rounded-2xl overflow-hidden">
                  {/* Placeholder for profile image */}
                  <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 bg-zinc-300 rounded-full flex items-center justify-center">
                        <span className="text-4xl">👨‍💻</span>
                      </div>
                      <p className="text-sm">Add your photo here</p>
                      <p className="text-xs text-zinc-400">/public/images/profile.jpg</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-4 -right-4 bg-white shadow-lg rounded-xl p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">{personalInfo.availability}</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold">
                I&apos;m {personalInfo.name}, a passionate {personalInfo.title}
              </h3>
              
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {personalInfo.description}
              </p>

              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                When I&apos;m not coding, you can find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with the
                developer community. I believe in writing clean, maintainable code
                and creating user-centric solutions.
              </p>

              {/* Info Items */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                  <HiMail className="text-accent text-xl" />
                  <span className="text-sm">{personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                  <HiLocationMarker className="text-accent text-xl" />
                  <span className="text-sm">{personalInfo.location}</span>
                </div>
              </div>

              {/* CTA */}
              <motion.a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary dark:bg-secondary text-white dark:text-primary font-medium rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors mt-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <HiDownload />
                Download Resume
              </motion.a>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-zinc-200 dark:border-zinc-800"
          >
            {personalInfo.stats.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
