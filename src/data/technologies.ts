export interface Tech {
  name: string;
  icon: string;
  description: string;
}

export const technologies: Tech[] = [
  {
    name: 'Vue',
    icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/vuejs/vuejs-original.svg',
    description: 'Builds interactive and responsive parts of websites.'
  },
  {
    name: 'Tailwind CSS',
    icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg',
    description: 'Styles websites with clean layouts, colors, and consistent designs.'
  },
  {
    name: 'TypeScript',
    icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg',
    description: 'Helps catch coding mistakes and keeps projects organized.'
  },
  {
    name: 'Git & GitHub',
    icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg',
    description: 'Tracks code changes and keeps projects backed up and organized.'
  },
  {
    name: 'Vercel',
    icon: 'https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png',
    description: 'Publishes websites online so others can access them.'
  },
  {
    name: 'Spring Boot (Java)',
    icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/spring/spring-original.svg',
    description: 'Powers the behind-the-scenes features and data handling of applications.'
  },
  {
    name: 'Supabase',
    icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/supabase/supabase-original.svg',
    description: 'Stores application data and handles user accounts and sign-ins.'
  },
  {
    name: 'Docker',
    icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg',
    description: 'Packages applications so they run consistently across different computers.'
  }
];