// Central data file for portfolio content.
// Update your details, links, or lists here without changing component JSX.

export const portfolioInfo = {
  name: 'Vedika Mande',
  greeting: 'Hello, there!',
  headline: 'This is Vedika Mande!',
  role: "I'm an aspiring Full Stack Developer",
  location: 'Pune, Maharashtra, India',
  // Place your real PDF file inside the public/ folder (e.g., public/resume.pdf)
  resumeUrl: '/resume.pdf',
  // Replace or add your actual GitHub and LinkedIn profile links
  socialLinks: {
    github: 'https://github.com/vedikamande',
    linkedin: '',
  },
};

export const homeButtonRows = [
  [
    { id: 'projects', label: 'Projects', to: '/projects' },
    { id: 'about', label: 'About Me', to: '/about' },
    { id: 'skills', label: 'Skills', to: '/skills' },
  ],
  [
    { id: 'education', label: 'Education', to: '/education' },
    { id: 'experience', label: 'Experience', to: '/experience' },
    { id: 'contact', label: 'Contact', to: '/contact' },
  ],
];

// Flat list kept for Navbar compatibility
export const homeButtons = homeButtonRows.flat();

export const aboutData = {
  heading: 'About Me',
  subtitle: 'Aspiring Full Stack Developer • Pune, Maharashtra, India',
  sectionLabel: 'About Me',
  description:
    'I am an MCA student and aspiring Full Stack Developer interested in building practical and user-friendly web applications. I enjoy learning new technologies, solving problems, and developing projects that improve my technical skills. I am interested in frontend development, backend development, databases, and cloud technologies.',
  details: [
    { label: 'Name', value: 'Vedika Mande' },
    { label: 'Role', value: 'Aspiring Full Stack Developer' },
    { label: 'Location', value: 'Pune, Maharashtra, India' },
  ],
  educationHeading: 'Education',
  educationTimeline: [
    {
      id: 'mca',
      degree: 'MCA – Master of Computer Applications',
      institution: 'Vishwakarma University',
      duration: 'August 2025 – May 2027',
      status: 'Currently Pursuing',
      score: 'CGPA: 9.2',
    },
    {
      id: 'bcs',
      degree: 'BCS – Bachelor of Computer Science',
      institution: 'MGM University',
      duration: 'September 2022 – May 2025',
      status: 'Completed',
      score: 'CGPA: 8.13',
    },
    {
      id: 'hsc',
      degree: 'HSC – Science (PCMB)',
      institution: 'Deogiri College',
      duration: 'March 2022',
      status: '',
      score: '76.33%',
    },
    {
      id: 'ssc',
      degree: 'SSC',
      institution: 'S.B. High School',
      duration: 'March 2020',
      status: '',
      score: '88.20%',
    },
  ],
  certificationsHeading: 'Certifications',
  certifications: [
    {
      id: 'klic-java',
      title: 'KLiC Java Programming Certification – MKCL',
      points: [
        'Completed 120-hour Core Java certification.',
        'Covered Java fundamentals, OOP concepts, SQL, and IDE tools.',
      ],
    },
    {
      id: 'hackerrank-sql',
      title: 'HackerRank SQL (Basic)',
      points: [
        'SQL queries and database fundamentals.',
        'Data retrieval, filtering, sorting, and joins.',
      ],
    },
    {
      id: 'infosys-python',
      title: 'Infosys Springboard – Basics of Python',
      points: [
        'Python variables, data types, control statements, loops, functions, and problem-solving.',
      ],
    },
    {
      id: 'great-learning-oop',
      title: 'Great Learning – Basics of Object-Oriented Programming',
      points: [
        'Classes, objects, encapsulation, inheritance, and polymorphism.',
      ],
    },
  ],
};

export const skillsData = {
  heading: 'My Technical Skills',
  categories: [
    {
      title: 'Frontend Development',
      items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    },
    {
      title: 'Backend Development',
      items: ['Python', 'Flask', 'REST APIs'],
    },
    {
      title: 'Database',
      items: ['SQLite', 'MySQL'],
    },
    {
      title: 'Cloud & DevOps',
      items: ['AWS', 'Docker', 'Git', 'GitHub'],
    },
    {
      title: 'Development Tools',
      items: ['Visual Studio Code', 'Antigravity'],
    },
  ],
};

export const educationData = {
  heading: 'My Education',
  items: [
    {
      id: 'mca',
      degree: 'Master of Computer Applications (MCA)',
      university: 'Vishwakarma University',
      duration: '2025–2027',
      status: 'Currently Pursuing',
    },
    {
      id: 'bcs',
      degree: 'Bachelor of Computer Science (BCS)',
      university: 'MGM University',
      duration: '2022–2025',
      status: 'Completed',
    },
  ],
};

export const projectsData = {
  heading: 'Projects',
  subtitle: 'Building practical applications through code and creativity.',
  items: [
    {
      id: 'lifesync',
      name: 'LifeSync',
      title: 'Personal Life Management Dashboard',
      description:
        'A personal productivity application designed to manage daily tasks, goals, habits, and personal activities in one place. It helps users organize their daily routines and track their progress.',
      tech: ['React.js', 'JavaScript', 'CSS3'],
    },
    {
      id: 'taskflow',
      name: 'TaskFlow',
      title: 'Task Management Application',
      description:
        'A full-stack task management application that allows users to create, view, update, complete, and delete tasks. It provides an organized dashboard to manage daily activities efficiently.',
      tech: ['React.js', 'Python', 'Flask', 'SQLite', 'REST API'],
    },
    {
      id: 'expenseease',
      name: 'ExpenseEase',
      title: 'Personal Expense Tracker',
      description:
        'A personal expense tracking application designed to record, organize, and monitor expenses. It helps users manage their spending and understand their expense patterns.',
      tech: ['Python', 'Flask', 'SQLite'],
    },
  ],
};

export const experienceData = {
  heading: 'My Experience',
  items: [
    {
      id: 'infinity-tech-resources',
      company: 'Infinity Tech Resources',
      position: 'Internship',
      description:
        'During my internship, I gained practical exposure to working in a professional environment and improved my technical and problem-solving skills.',
    },
  ],
};

export const contactData = {
  heading: "Let's Connect",
  message:
    "I'm always interested in learning, collaborating, and exploring new opportunities. Feel free to get in touch!",
  email: 'vedikamande14@gmail.com',
};
