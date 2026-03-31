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
    title: "DocuGenAI",
    description: "AI-powered documentation system that semantically analyzes codebases, Git history, and PRs to auto generate onboarding, architecture, and API docs.",
    longDescription: `• Designed a production grade, scalable pipeline using Firebase, serverless jobs, webhooks, and CI/CD-based
documentation updates.
\n • Implemented NLP-driven semantic analysis using embedding-based techniques and automated the documentation
update pipeline on every merge, reducing documentation generation time by 50% and improving accuracy
\n • Added automated testing for documentation generation modules using unit tests, mocked GitHub events to validate
doc outputs across edge cases (large repos, empty commits, PR conflicts).
\n • Built validation checks for generated docs to ensure consistency and reduce hallucinated/incorrect sections.
\n • Benchmarked real world impact by simulating users to measure onboarding time reduction, documentation
coverage, and estimated cost savings.`,
    image: "/images/project-1.jpg",
    tags: ["Next.js", "TypeScript", "Webhooks", "Firestore"],
    liveUrl: "https://ai-docgen-sable.vercel.app/",
    githubUrl: "https://github.com/Adv-2005/ai-docgen",
    featured: true,
  },
  {
    id: "project-2",
    title: "WanderLust",
    description: " a fullstack lodging rental platform using the MVC pattern with Node.js, Express.js, and MongoDB,enabling users to perform full CRUD operations with RESTful APIs on property listings and reviews.",
    longDescription: `• Engineered a user authentication system, implementing session management and protected routes to ensure data
privacy and application security
\n • Integrated third party APIs, including Cloudinary for cloud-based image storage and Mapbox for interactive
property mapping, enhancing the platform’s functionality and user experience.
\n • Wrote API test cases for core routes (listings/reviews/auth) to validate CRUD correctness, auth protection, and
error responses (invalid ID, missing fields, unauthorized access).`,
    image: "/images/project-2.jpg",
    tags: ["JavaScript", "Node.js", "Express.Js", "MongoDB"],
    liveUrl: "https://wanderlust-taue.onrender.com/listings",
    githubUrl: "https://github.com/Adv-2005/WanderLust",
    featured: true,
  },
  {
    id: "project-3",
    title: "Sales Data Analysis",
    description: "A production-quality Python data analysis project demonstrating end-to-end skills: data cleaning - EDA - visualisation - business insights.",
    longDescription: `• Cleaned and transformed raw sales dataset (10k+ records). 
    • Performed exploratory data analysis to identify trends and patterns.
    • Built visualizations to communicate insights. 
    • Derived business recommendations from data.`,
    image: "/images/project-3.jpg",
    tags: ["Python", "Pandas", "MatPlotLib"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Adv-2005/sales_data_analysis",
    featured: true,
  },
  {
    id: "project-4",
    title: "Nimbus",
    description: "A Weather App designed with React.",
    longDescription: `• Live Weather Search: Get real-time weather updates by city name using OpenWeatherMap API.
  • Glassmorphic UI: Sleek, semi-transparent cards and input fields with blur effects.
  • Responsive Design: Fully optimized for mobile, tablet, and desktop`,
    image: "/images/project-4.jpg",
    tags: ["React.js"],
    githubUrl: "https://github.com/Adv-2005/react-weather",
    featured: false,
  },
  {
    id: "project-5",
    title: "Taskify",
    description: "A To-do App made with React.",
    longDescription: `• Full CRUD functionality for tasks
 • Persistent data using browser local storage
 • Responsive, real-time UI with React`,
    image: "/images/project-5.jpg",
    tags: ["React.js"],
    githubUrl: "https://github.com/Adv-2005/react-todo",
    featured: false,
  },
  {
    id: "project-6",
    title: "Etch-A-Sketch",
    description: "Canvas Coloring",
    longDescription: `Just a Fun learning Project`,
    image: "/images/project-6.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://adv-2005.github.io/etch-a-sketch/",
    featured: false,
  },
  
];
