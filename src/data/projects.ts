
export interface Project {
  title: string;
  description: string;
  tech: string[];
  date?: string;
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Large Spotted Civet Monitoring System",
    date: "Sept 2026 – Nov 2026", // Update to actual period
    description:
      "A computer vision-based monitoring system for Chiang Mai Zoo to track the activity and behavior of endangered large-spotted civets using CCTV footage.",
    tech: ["Python", "YOLO11n", "OpenCV"],
    link: "https://github.com/ApLiesC",
  },
  {
    title: "The Social Anti-Fake News System",
    date: "Aug 2025 – Oct 2025", // Update to actual period
    description:
      "A community-driven news platform that helps readers judge whether articles are true or false through user voting and discussion.",
    tech: ["Vue.js", "Spring Boot (Java)", "PostgresSQL"],
    link: "https://github.com/ApLiesC",
  },
  {
    title: "Personal Portfolio",
    date: "Jan 2026 – Present",
    description:
      "I built this portfolio to document my journey as a developer, highlight my skills and projects, and share how I turn ideas into real, working solutions.",
    tech: ["Vue 3", "TypeScript", "Tailwind CSS", "Vite"],
    link: "https://github.com/ApLiesC",
  },
];
