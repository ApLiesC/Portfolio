export interface Education {
  institution: string;
  degree?: string;
  duration?: string;
  location?: string;
  faculty?: string;      // Optional Specific Faculty/College
  details?: string[];  // Optional: Bullet points
  courses?: string[];  // Optional: relevant university courses
}

export const educationData: Education[] = [
  {
    institution: "Chiang Mai University",
    faculty: "College of Arts, Media and Technology (CAMT)",
    degree: "B.Sc. in Software Engineering",
    duration: "2023 — Present",
    courses: [
      'Software Design & Architecture',
      'Algorithms Design & Analysis',
      'Database System & Design',
      'Software Construction and Testing',
      'Basic Dev Ops',
      'Visual Design for Digital User Interface',
      'Digital Image Processing',
      'AI for Software Engineering',
    ],
  },
  {
    institution: "Nakornpayap International School",
    faculty: "Advanced Placement (AP) Program",
    degree: "High School Diploma",
    duration: "2011 — 2023",
  }
];