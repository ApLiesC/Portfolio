export interface Education {
  institution: string;
  degree?: string;
  duration?: string;
  location: string;
  faculty?: string;      // Optional Specific Faculty/College
  details?: string[];  // Optional: Bullet points
  link?: string;       // Optional: Website
}

export const educationData: Education[] = [
  {
    institution: "Chiang Mai University",
    faculty: "College of Arts, Media and Technology (CAMT)",
    degree: "Bachelor of Science (Software Engineering)",
    duration: "2023 — Present",
    location: "Chiang Mai, Thailand",
    link: "https://www.camt.cmu.ac.th"
  },
  {
    institution: "Nakornpayap International School",
    degree: "High School Diploma",
    duration: "2011 — 2023",
    location: "Chiang Mai, Thailand",
  }
];