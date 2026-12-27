
export interface Tech {
  name: string
  icon: string
  description: string
  /** Turns a black logo white so it shows on the dark background */
  invert?: boolean
}

export interface TechCategory {
  category: string
  technologies: Tech[]
}

const devicon =
  'https://raw.githubusercontent.com/devicons/devicon/master/icons'

export const techCategories: TechCategory[] = [
  {
    category: 'Frontend Development',
    technologies: [
      {
        name: 'HTML',
        icon: `${devicon}/html5/html5-original.svg`,
        description: 'Structures website content and defines its elements.',
      },
      {
        name: 'CSS',
        icon: `${devicon}/css3/css3-original.svg`,
        description: 'Styles web pages with layouts, colors, and visual effects.',
      },
      {
        name: 'JavaScript',
        icon: `${devicon}/javascript/javascript-original.svg`,
        description: 'Adds interactivity and dynamic behavior to websites.',
      },
      {
        name: 'TypeScript',
        icon: `${devicon}/typescript/typescript-original.svg`,
        description: 'Adds static typing to JavaScript for more reliable and maintainable code.',
      },
      {
        name: 'Vue',
        icon: `${devicon}/vuejs/vuejs-original.svg`,
        description: 'Builds interactive and responsive user interfaces.',
      },
      {
        name: 'Tailwind CSS',
        icon: `${devicon}/tailwindcss/tailwindcss-original.svg`,
        description: 'Styles websites with utility classes for consistent and responsive designs.',
      },
    ],
  },
  {
    category: 'Backend Development',
    technologies: [
      {
        name: 'Java',
        icon: `${devicon}/java/java-original.svg`,
        description: 'Develops application logic and backend functionality.',
      },
      {
        name: 'Spring Boot',
        icon: `${devicon}/spring/spring-original.svg`,
        description: 'Builds backend services and REST APIs with Java.',
      },
      {
        name: 'Python',
        icon: `${devicon}/python/python-original.svg`,
        description: 'Supports scripting, automation, and application development.',
      },
      {
        name: 'MySQL',
        icon: `${devicon}/mysql/mysql-original.svg`,
        description: 'Stores and manages structured application data using relational databases.',
      },
      {
        name: 'PostgreSQL',
        icon: 'https://cdn.simpleicons.org/postgresql/4169E1',
        description: 'Manages relational data with advanced database features.',
      },
      {
        name: 'Supabase',
        icon: `${devicon}/supabase/supabase-original.svg`,
        description: 'Provides database, authentication, and backend services.',
      },
    ],
  },
  {
    category: 'Development Tools & Deployment',
    technologies: [
      {
        name: 'Git & GitHub',
        icon: `${devicon}/github/github-original.svg`,
        description: 'Tracks code changes and supports collaborative development.',
        invert: true,
      },
      {
        name: 'Fork',
        icon: 'https://www.git-fork.com/images/logo.png',
        description: 'Provides a visual interface for managing Git repositories and branches.',
      },
      {
        name: 'Docker',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
        description: 'Packages applications to run consistently across environments.',
      },
      {
        name: 'Apidog',
        icon: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/apidog/default.svg',
        description: 'Designs, tests, and documents APIs.',
      },
      {
        name: 'Vercel',
        icon: `${devicon}/vercel/vercel-original.svg`,
        description: 'Deploys and hosts websites and web applications.',
        invert: true,
      },
      {
        name: 'Render',
        icon: 'https://cdn.simpleicons.org/render',
        description: 'Deploys and hosts web applications and backend services.',
        invert: true,
      },
    ],
  },
  {
    category: 'AI & Design Tools',
    technologies: [
      {
        name: 'Claude',
        icon: 'https://cdn.simpleicons.org/claude',
        description: 'Handles complex tasks, design exploration, and creative assets.',
      },
      {
        name: 'ChatGPT',
        icon: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/chatgpt.svg',
        description: 'Helps with everyday tasks, research, and brainstorming.',
      },
      {
        name: 'Figma',
        icon: `${devicon}/figma/figma-original.svg`,
        description: 'Creates interface designs, prototypes, and visual layouts.',
      },
      {
        name: 'draw.io',
        icon: 'https://cdn.simpleicons.org/diagramsdotnet/F08705',
        description: 'Creates diagrams, flowcharts, and system architecture designs.',
      },
    ],
  },
  {
    category: 'Data Science & Machine Learning',
    technologies: [
      {
        name: 'OpenCV',
        icon: `${devicon}/opencv/opencv-original.svg`,
        description: 'Processes images and video for computer vision applications.',
      },
      {
        name: 'Ultralytics YOLO',
        icon: 'https://cdn.simpleicons.org/ultralytics',
        description: 'Detects and tracks objects in images and video.',
      },
      {
        name: 'NumPy',
        icon: `${devicon}/numpy/numpy-original.svg`,
        description: 'Handles numerical computing and multidimensional arrays.',
      },
      {
        name: 'Scikit-learn',
        icon: `${devicon}/scikitlearn/scikitlearn-original.svg`,
        description: 'Builds and evaluates machine learning models.',
      },
      {
        name: 'Roboflow',
        icon: 'https://cdn.simpleicons.org/roboflow',
        description: 'Manages and prepares datasets for computer vision models.',
      },
    ],
  },
]
