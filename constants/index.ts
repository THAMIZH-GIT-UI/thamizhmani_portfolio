import { FaYoutube, FaFacebook } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

// Explicit Type Interfaces for CMS
export interface ProfileData {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  bio: string;
  cgpa: string;
  certificationsCount: string;
}

export interface SkillItem {
  name: string;
  category: "Programming" | "Tools & Technologies" | "AI & Data Science" | "Core Concepts" | "Soft Skills";
  level?: string; // e.g., "Advanced", "Intermediate"
}

export interface ProjectItem {
  title: string;
  description: string;
  image: string;
  github: string;
  live?: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  date: string;
  bullets: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}

export interface PortfolioCMSData {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  certifications: CertificationItem[];
}

// Thamizh mani T Default Resume Data for CMS fallbacks
export const DEFAULT_CMS_DATA: PortfolioCMSData = {
  profile: {
    name: "Thamizh mani T",
    title: "Junior Data Science / AI Engineer",
    phone: "+91 63836 18570",
    email: "thamizh02042005@gmail.com",
    location: "Kattugudalur, Cuddalore, 607805",
    github: "https://github.com/THAMIZH-GIT-UI",
    linkedin: "https://www.linkedin.com/in/thamizhmani02",
    bio: "Aspiring Data Scientist and AI Engineer with strong foundational knowledge in Python, statistics, and machine learning. Trained through a comprehensive Data Science & AI Masters Program with hands-on experience in data analysis, model building, and AI technologies including deep learning and NLP. Passionate about solving real-world problems using data-driven approaches and deploying scalable AI solutions.",
    cgpa: "7.9",
    certificationsCount: "7+",
  },
  skills: [
    // Programming
    { name: "Python", category: "Programming", level: "Advanced" },
    { name: "Java", category: "Programming", level: "Intermediate" },
    { name: "SQL", category: "Programming", level: "Advanced" },
    { name: "HTML", category: "Programming", level: "Advanced" },
    { name: "CSS", category: "Programming", level: "Advanced" },
    
    // Tools & Technologies
    { name: "Jupyter Notebook", category: "Tools & Technologies", level: "Advanced" },
    { name: "Git & GitHub", category: "Tools & Technologies", level: "Advanced" },
    { name: "Supabase", category: "Tools & Technologies", level: "Intermediate" },
    { name: "VS Code", category: "Tools & Technologies", level: "Advanced" },
    { name: "API Integration", category: "Tools & Technologies", level: "Intermediate" },
    { name: "Streamlit", category: "Tools & Technologies", level: "Advanced" },
    { name: "Google Colab", category: "Tools & Technologies", level: "Advanced" },
    
    // AI & Data
    { name: "Generative AI", category: "AI & Data Science", level: "Advanced" },
    { name: "EDA (Exploratory Data Analysis)", category: "AI & Data Science", level: "Advanced" },
    { name: "Natural Language Processing (NLP)", category: "AI & Data Science", level: "Advanced" },
    { name: "Deep Learning", category: "AI & Data Science", level: "Intermediate" },
    { name: "Machine Learning", category: "AI & Data Science", level: "Advanced" },
    
    // Core Concepts
    { name: "Data Structures & Algorithms", category: "Core Concepts", level: "Intermediate" },
    { name: "Statistics & Probability", category: "Core Concepts", level: "Advanced" },
    { name: "Feature Engineering", category: "Core Concepts", level: "Advanced" },
    
    // Soft Skills
    { name: "Problem Solving", category: "Soft Skills", level: "Advanced" },
    { name: "Analytical Thinking", category: "Soft Skills", level: "Advanced" },
    { name: "Team Collaboration", category: "Soft Skills", level: "Advanced" },
    { name: "Adaptability", category: "Soft Skills", level: "Advanced" },
  ],
  projects: [
    {
      title: "AI Resume Analyzer",
      description: "An advanced, AI-based system designed to analyze and optimize professional resumes for applicant tracking systems (ATS). Leverages sophisticated NLP techniques for keyword extraction, alignment matching, and real-time feedback scores.",
      image: "/projects/project-1.png",
      github: "https://github.com/THAMIZH-GIT-UI/RESUME_ANALYZER",
      live: "#",
    },
    {
      title: "AgroVision Crop Prediction System",
      description: "A machine learning and interactive mobile solution built to predict crop yields and analyze soil variables in real time. Incorporates preprocessing algorithms and predictive models to improve farmer yields and optimize local crop planning.",
      image: "/projects/project-2.png",
      github: "https://github.com/vanjil101/AgroVision",
      live: "#",
    },
  ],
  experiences: [
    {
      title: "Hackathon Participant",
      organization: "Genesis 2026 (20 Hrs Hackathon)",
      date: "2026",
      bullets: [
        "Collaborated in a multidisciplinary team to design and develop innovative tech solutions under intense time constraints.",
        "Demonstrated rapid prototyping capabilities, robust presentation skills, and high-pressure software engineering.",
      ],
    },
    {
      title: "Web Design Competitor (2nd Prize)",
      organization: "NEXORA Inter-Campus Event",
      date: "2025",
      bullets: [
        "Designed and presented a high-fidelity responsive web interface under competitive constraints.",
        "Recognized with 2nd Prize for implementing premium UI/UX design, smooth micro-interactions, and accessibility standards.",
      ],
    },
    {
      title: "Machine Learning Workshop",
      organization: "IIT Madras (Top Engineers)",
      date: "2025",
      bullets: [
        "Gained hands-on exposure to core machine learning concepts, statistical frameworks, and model architectures.",
        "Built predictive modules and regression networks during intensive laboratory workshops.",
      ],
    },
  ],
  certifications: [
    { name: "Introduction to Software Engineering", issuer: "IBM (Coursera)", year: "2025" },
    { name: "ICT Academy Learnathon 2024 (8 Courses Completed)", issuer: "ICT Academy", year: "2024" },
    { name: "Data Science & AI Program Certification", issuer: "Masters Program", year: "2024" },
    { name: "Machine Learning Masterclass", issuer: "Top Engineers IITM", year: "2025" },
    { name: "Mastering An road map to Data Analysis", issuer: "Innova Tech (MSME)", year: "2025" },
    { name: "Mastering An road map to cyber security", issuer: "Innova Tech (MSME)", year: "2025" },
    { name: "n8n Automation Webinar Certification", issuer: "Slonix Solutions (Startup India)", year: "2025" },
  ],
};

// Legacy visual mapping arrays for star background template fallback compatibility
export const SKILL_DATA = [
  { skill_name: "Python", image: "js.png", width: 80, height: 80 },
  { skill_name: "SQL", image: "mysql.png", width: 80, height: 80 },
  { skill_name: "HTML", image: "html.png", width: 80, height: 80 },
  { skill_name: "CSS", image: "css.png", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.png", width: 65, height: 65 },
] as const;

export const FRONTEND_SKILL = [
  { skill_name: "HTML", image: "html.png", width: 80, height: 80 },
  { skill_name: "CSS", image: "css.png", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.png", width: 65, height: 65 },
  { skill_name: "Tailwind CSS", image: "tailwind.png", width: 80, height: 80 },
  { skill_name: "React", image: "react.png", width: 80, height: 80 },
  { skill_name: "TypeScript", image: "ts.png", width: 80, height: 80 },
  { skill_name: "Next.js 14", image: "next.png", width: 80, height: 80 },
] as const;

export const BACKEND_SKILL = [
  { skill_name: "Node.js", image: "node.png", width: 80, height: 80 },
  { skill_name: "MongoDB", image: "mongodb.png", width: 40, height: 40 },
  { skill_name: "Firebase", image: "firebase.png", width: 55, height: 55 },
  { skill_name: "PostgreSQL", image: "postgresql.png", width: 70, height: 70 },
  { skill_name: "MySQL", image: "mysql.png", width: 70, height: 70 },
] as const;

export const FULLSTACK_SKILL = [
  { skill_name: "Docker", image: "docker.png", width: 70, height: 70 },
  { skill_name: "Figma", image: "figma.png", width: 50, height: 50 },
] as const;

export const OTHER_SKILL = [
  { skill_name: "Go", image: "go.png", width: 60, height: 60 },
] as const;

export const PROJECTS = [
  {
    title: "AI Resume Analyzer",
    description: "An advanced, AI-based system designed to analyze and optimize professional resumes for applicant tracking systems (ATS). Leverages sophisticated NLP techniques.",
    image: "/projects/project-1.png",
    link: "https://github.com/THAMIZH-GIT-UI/RESUME_ANALYZER",
  },
  {
    title: "AgroVision Crop Prediction System",
    description: "A machine learning and interactive mobile solution built to predict crop yields and analyze soil variables in real time.",
    image: "/projects/project-2.png",
    link: "https://github.com/vanjil101/AgroVision",
  },
] as const;

export const SOCIALS = [
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/thamizhmani02",
  },
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/THAMIZH-GIT-UI",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Connect",
    data: [
      { name: "LinkedIn", icon: RxLinkedinLogo, link: "https://www.linkedin.com/in/thamizhmani02" },
      { name: "GitHub", icon: RxGithubLogo, link: "https://github.com/THAMIZH-GIT-UI" },
    ],
  },
] as const;

export const NAV_LINKS = [
  { title: "About me", link: "#about-me" },
  { title: "Skills", link: "#skills" },
  { title: "Experience", link: "#experience" },
  { title: "Projects", link: "#projects" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/THAMIZH-GIT-UI",
};
