export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    title: "project 1",
    description: "description",
    tech: ["tech1","tech2"],
    link: "https://github.com/ApLiesC"
  }
];