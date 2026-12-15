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
    title: "Medical Professionalism Simulation (MedPro)",
    date: "Dec 2026 - Jan 2027 (Expected)",
    description:
      "Developing a scenario-based learning platform for the Faculty of Medicine, Chiang Mai University, to teach medical professionalism through realistic clinical scenarios, decision-making exercises, and expert feedback.",
    tech: [""],
    link: "",
    
  },
  {
    title: "Large Spotted Civet Monitoring System",
    date: "Sept 2026 - Nov 2026",
    description:
      "A computer vision-based monitoring system for Chiang Mai Zoo to track the activity and behavior of the endangered Large-Spotted Civet using CCTV footage.",
    tech: ["Python", "OpenCV", "Ultralytics YOLO11n", "Roboflow", "OpenPyXL"],
    link: "",
    component: "CivetProject",
  },
    {
    title: "NYC Taxi Trip Duration Prediction",
    date: "Sept 2025 - Oct 2025",
    description:
      "A machine learning project that predicts taxi trip durations in New York City using trip data and two models: a self-developed Simple Neural Network and LightGBM.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "LightGBM"],
    link: "",
    
  },
  {
    title: "The Social Anti-Fake News System",
    date: "Aug 2025 - Oct 2025",
    description:
      "A community-driven news platform that helps readers judge whether articles are true or false through user voting and discussion.",
    tech: ["Vue.js", "TypeScript", "Tailwind CSS", "Pinia", "Spring Boot (Java)", "Supabase (PostgreSQL)", "Axios"],
    link: "",
  },
  {
    title: "Online Game Webstore",
    date: "Jan 2025 - Mar 2025",
    description:
      "An online game store where users can browse games, manage their carts and personal libraries, while administrators manage game listings and categories through a dedicated dashboard.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "jQuery", "Node.js", "Express.js", "MySQL"],
    link: "",
  },

];