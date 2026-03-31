import { 
  SiReact, SiNextdotjs, SiTypescript, SiJavascript,
  SiTailwindcss, SiNodedotjs, SiPython, SiPostgresql,
  SiMongodb, SiGit, SiRedis, SiExpress, SiPandas, SiNumpy, SiScikitlearn, SiHtml5
} from "react-icons/si";
import {FaJava} from "react-icons/fa"

export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  level: number; // 0-100
  category: "frontend" | "backend" | "tools" | "other";
}

export const skills: Skill[] = [
  // Frontend
  { name: "HTML", icon: SiHtml5, level: 65, category: "backend" },
  { name: "React", icon: SiReact, level: 90, category: "frontend" },
  { name: "Next.js", icon: SiNextdotjs, level: 85, category: "frontend" },
  { name: "TypeScript", icon: SiTypescript, level: 88, category: "frontend" },
  { name: "JavaScript", icon: SiJavascript, level: 92, category: "frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, level: 90, category: "frontend" },
  
  // Backend
  { name: "Node.js", icon: SiNodedotjs, level: 85, category: "backend" },
  { name: "Python", icon: SiPython, level: 80, category: "backend" },
  { name: "PostgreSQL", icon: SiPostgresql, level: 75, category: "backend" },
  { name: "MongoDB", icon: SiMongodb, level: 78, category: "backend" },
  { name: "Express", icon: SiExpress, level: 70, category: "backend" },
  { name: "Java", icon: FaJava, level: 75, category: "backend" },
  
  
  // Tools
  { name: "Git", icon: SiGit, level: 88, category: "tools" },
  { name: "Pandas", icon: SiPandas, level: 70, category: "tools" },
  { name: "Numpy", icon: SiNumpy, level: 65, category: "tools" },
  { name: "Scikit-learn", icon: SiScikitlearn, level: 72, category: "tools" },
];

export const skillCategories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools & Others" },
];
