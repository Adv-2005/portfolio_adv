import { 
  SiReact, SiNextdotjs, SiTypescript, SiJavascript,
  SiTailwindcss, SiNodedotjs, SiPython, SiPostgresql,
  SiMongodb, SiGit, SiDocker, SiFigma,
  SiGraphql, SiPrisma, SiRedis
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  level: number; // 0-100
  category: "frontend" | "backend" | "tools" | "other";
}

export const skills: Skill[] = [
  // Frontend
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
  { name: "GraphQL", icon: SiGraphql, level: 70, category: "backend" },
  { name: "Prisma", icon: SiPrisma, level: 75, category: "backend" },
  { name: "Redis", icon: SiRedis, level: 65, category: "backend" },
  
  // Tools
  { name: "Git", icon: SiGit, level: 88, category: "tools" },
  { name: "Docker", icon: SiDocker, level: 70, category: "tools" },
  { name: "AWS", icon: FaAws, level: 65, category: "tools" },
  { name: "Figma", icon: SiFigma, level: 72, category: "tools" },
];

export const skillCategories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools & Others" },
];
