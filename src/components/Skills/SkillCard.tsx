"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/data/skills";

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-sm border border-zinc-100 dark:border-zinc-700 hover:shadow-lg hover:border-accent/20 transition-all duration-300"
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Icon */}
        <div className="w-16 h-16 rounded-lg bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
          <Icon className="w-8 h-8 text-zinc-600 dark:text-zinc-400 group-hover:text-accent transition-colors" />
        </div>

        {/* Name */}
        <h3 className="font-semibold text-lg">{skill.name}</h3>
      </div>
    </motion.div>
  );
}
