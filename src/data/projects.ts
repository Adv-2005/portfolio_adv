export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "project-1",
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with real-time inventory management and payment processing.",
    longDescription: `Built a comprehensive e-commerce solution featuring user authentication, 
      product catalog management, shopping cart functionality, and secure payment processing 
      with Stripe. The platform includes an admin dashboard for inventory management and 
      order tracking.`,
    image: "/images/project-1.jpg",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project",
    featured: true,
  },
  {
    id: "project-2",
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team features.",
    longDescription: `Developed a real-time collaborative task management application using 
      WebSocket technology. Features include drag-and-drop task organization, team collaboration, 
      file attachments, and progress tracking with analytics dashboard.`,
    image: "/images/project-2.jpg",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "Redux"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project",
    featured: true,
  },
  {
    id: "project-3",
    title: "AI Content Generator",
    description: "An AI-powered content generation tool for marketing teams and content creators.",
    longDescription: `Created an AI-powered content generation platform that helps marketing 
      teams create blog posts, social media content, and ad copy. Integrates with OpenAI's 
      GPT API and includes content scheduling and analytics features.`,
    image: "/images/project-3.jpg",
    tags: ["Python", "FastAPI", "React", "OpenAI", "Redis"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project",
    featured: true,
  },
  {
    id: "project-4",
    title: "Finance Dashboard",
    description: "A personal finance dashboard with data visualization and budget tracking.",
    longDescription: `Built a comprehensive personal finance dashboard featuring expense 
      tracking, budget management, and interactive data visualizations. Includes bank 
      account integration via Plaid API and automated categorization of transactions.`,
    image: "/images/project-4.jpg",
    tags: ["Next.js", "D3.js", "Plaid API", "PostgreSQL", "Tailwind"],
    githubUrl: "https://github.com/yourusername/project",
    featured: false,
  },
  {
    id: "project-5",
    title: "Social Media Analytics",
    description: "A social media analytics platform for tracking engagement and growth metrics.",
    longDescription: `Developed a social media analytics tool that aggregates data from 
      multiple platforms to provide insights on engagement, follower growth, and content 
      performance. Features automated reporting and competitor analysis.`,
    image: "/images/project-5.jpg",
    tags: ["React", "Python", "FastAPI", "Chart.js", "AWS"],
    liveUrl: "https://example.com",
    featured: false,
  },
  {
    id: "project-6",
    title: "Real-time Chat App",
    description: "A modern real-time chat application with file sharing and video calls.",
    longDescription: `Created a feature-rich chat application with real-time messaging, 
      file sharing, voice messages, and WebRTC-based video calling. Includes end-to-end 
      encryption and message search functionality.`,
    image: "/images/project-6.jpg",
    tags: ["React", "WebRTC", "Socket.io", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/yourusername/project",
    featured: false,
  },
];
