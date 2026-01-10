export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Dormitory Bill Auto-Sender",
    description: "A mobile web app created for my father's university dormitory business, this tool automates monthly billing by calculating rent from electricity meter readings and fixed costs, then instantly delivering invoices to tenants via LINE.",
    tech: ["tech1","tech2"],
    link: "https://github.com/ApLiesC"
  },  
  {
    title: "The Social Anti-Fake News System ",
    description: "A collaborative social platform that crowdsources user reports, votes, comments, and evidence to verify news credibility, classify content as fake or non-fake, and transparently present verdicts through searchable, filterable, and moderated news listings.",
    tech: ["tech1","tech2"],
    link: "https://github.com/ApLiesC"
  },

  {
title: "Personal Portfolio",
    description: "I built this portfolio to document my journey as a developer, highlight my skills and projects, and share how I turn ideas into real, working solutions.",
    tech: ["Vue 3", "TypeScript", "Tailwind v4", "Vite"],
    link: "https://github.com/ApLiesC",
  },
];