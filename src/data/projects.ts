export interface Project {
  title: string;
  description: string;
  tech: string[];
  date?: string;
  link?: string;
  component?: string;
}

export const projects: Project[] = [
  {
    title: "Large Spotted Civet Monitoring System",
    date: "Sept 2026 – Nov 2026",
    description:
      "A computer vision-based monitoring system for Chiang Mai Zoo to track the activity and behavior of endangered large-spotted civets using CCTV footage.",
    tech: ["Python", "YOLO11n", "OpenCV"],
    link: "",
    component: "CivetProject",
  },
  {
    title: "Personal Portfolio",
    date: "Jan 2026 – Present",
    description:
      "A personal portfolio designed to showcase my projects, highlight my skills, and share how I explore and bring ideas to life.",
    tech: ["Vue 3", "TypeScript", "Tailwind CSS", "Vite"],
    link: "",
    
  },
    {
    title: "NYC Taxi Trip Duration Prediction",
    date: "Sept 2025 – Oct 2025",
    description:
      "A machine learning project that predicts taxi trip durations in New York City using trip data and two models: a self-developed Simple Neural Network and LightGBM.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "LightGBM"],
    link: "",
    
  },
  {
    title: "The Social Anti-Fake News System",
    date: "Aug 2025 – Oct 2025",
    description:
      "A community-driven news platform that helps readers judge whether articles are true or false through user voting and discussion.",
    tech: ["Vue.js", "Spring Boot (Java)", "PostgreSQL"],
    link: "",
    
  },

];