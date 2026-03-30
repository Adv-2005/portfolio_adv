"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import SkillCard from "./SkillCard";
import { skills, skillCategories } from "@/data/skills";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-100px"
  });

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-20 md:py-32 bg-zinc-50 dark:bg-zinc-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <span className="text-accent font-mono text-sm">02. Skills</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              My Technical Toolkit
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              I&apos;ve worked with a variety of technologies in the web development
              ecosystem. Here are the tools and technologies I&apos;m proficient in.
            </p>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Category Filter */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {skillCategories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? "bg-primary dark:bg-secondary text-white dark:text-primary shadow-md"
                    : "bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Skills Grid */}
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <SkillCard skill={skill} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Additional note */}
          <motion.p
            variants={fadeInUp}
            className="text-center text-zinc-500 text-sm mt-12"
          >
            ...and always learning more! 🚀
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
