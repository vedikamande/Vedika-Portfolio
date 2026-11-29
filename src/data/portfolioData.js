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
    linkedin: 'https://www.linkedin.com/in/vedikamande14',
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

export const educationRecords = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Vishwakarma University',
    stream: '',
    duration: 'August 2025 – May 2027 (Pursuing)',
    status: 'Pursuing',
    score: 'CGPA: 9.2',
  },
  {
    id: 'bcs',
    degree: 'Bachelor of Computer Science (BCS)',
    institution: 'MGM University',
    stream: '',
    duration: 'September 2022 – May 2025',
    status: 'Completed',
    score: 'CGPA: 8.13',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC) – 12th',
    institution: 'Deogiri College',
    stream: 'Science (PCMB)',
    duration: 'March 2022',
    status: '',
    score: 'Percentage: 76.33%',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC) – 10th',
    institution: 'S.B. High School',
    stream: '',
    duration: 'March 2020',
    status: '',
    score: 'Percentage: 88.20%',
  },
];

export const aboutData = {
  heading: 'About Me',
  subtitle: 'Aspiring Full Stack Developer • Pune, Maharashtra, India',
  // Personal photograph path served from public/images/profile.jpg
  photoUrl: '/images/profile.jpg',
  profile: {
    name: 'Vedika Mande',
    role: 'Aspiring Full Stack Developer',
    location: 'Pune, Maharashtra, India',
    education: 'MCA Student at Vishwakarma University',
    introduction:
      'I am an MCA student and aspiring Full Stack Developer passionate about building practical and user-friendly web applications. I enjoy learning new technologies, solving problems, and improving my programming skills through hands-on projects. I am interested in frontend development, backend development, database management, and cloud computing.',
  },
  personalDetailsHeading: 'Personal Details',
  details: [
    { label: 'Full Name', value: 'Vedika Mande' },
    { label: 'Location', value: 'Pune, Maharashtra, India' },
    { label: 'Degree', value: 'Master of Computer Applications' },
    { label: 'University', value: 'Vishwakarma University' },
    { label: 'Graduation', value: '2027 (Expected)' },
    { label: 'Career Interest', value: 'Full Stack Development' },
  ],
  educationHeading: 'Education',
  educationTimeline: educationRecords,
  certificationsHeading: 'Certifications',
  certifications: [
    {
      id: 'klic-java',
      title: 'KLiC Java Programming – MKCL',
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
  subtitle: 'Technologies and tools I learn and use as an MCA student and aspiring developer.',
  categories: [
    {
      title: 'Frontend Development',
      items: [
        { id: 'html5', name: 'HTML5' },
        { id: 'css3', name: 'CSS3' },
        { id: 'javascript', name: 'JavaScript' },
        { id: 'react', name: 'React.js' },
      ],
    },
    {
      title: 'Backend Development',
      items: [
        { id: 'python', name: 'Python' },
        { id: 'flask', name: 'Flask (Basics)' },
        { id: 'rest-api', name: 'REST API Basics' },
      ],
    },
    {
      title: 'Programming Languages',
      items: [
        { id: 'python', name: 'Python' },
        { id: 'java', name: 'Java' },
        { id: 'javascript', name: 'JavaScript' },
      ],
    },
    {
      title: 'Database',
      items: [
        { id: 'sqlite', name: 'SQLite' },
        { id: 'mysql', name: 'MySQL' },
        { id: 'sql', name: 'SQL' },
      ],
    },
    {
      title: 'Cloud Computing',
      items: [{ id: 'aws', name: 'AWS (Basics)' }],
    },
    {
      title: 'Development Tools',
      items: [
        { id: 'git', name: 'Git' },
        { id: 'github', name: 'GitHub' },
        { id: 'vscode', name: 'Visual Studio Code' },
        { id: 'postman', name: 'Postman' },
      ],
    },
    {
      title: 'Other Skills',
      items: [
        { id: 'responsive', name: 'Responsive Web Design' },
        { id: 'json', name: 'JSON' },
      ],
    },
  ],
};

export const educationData = {
  heading: 'My Education',
  subtitle: 'Academic qualifications in reverse chronological order.',
  items: educationRecords,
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
  subtitle: 'Academic and team-based project experience.',
  items: [
    {
      id: 'placement-consultancy-website',
      project: 'Placement Consultancy Website',
      duration: 'January 2025 – April 2025',
      role: 'Website Development Team Member',
      platform: 'Wix',
      experienceType: 'Academic / Team Project',
      description:
        'Collaborated with a team to design and develop a Placement Consultancy Website using Wix. The website aimed to connect students with recruiters and provide placement support services.',
      responsibilities: [
        'Participated in designing and developing a Placement Consultancy Website using Wix as part of a team project.',
        'Prepared professional project documents and content plans using MS Word.',
        'Created and presented the project pitch using MS PowerPoint, explaining the project goals, features, and expected outcomes.',
        'Improved teamwork, documentation, communication, and presentation skills.',
      ],
    },
  ],
};

export const resumeData = {
  heading: 'My Resume',
  subtitle: 'Explore my educational background, technical skills, projects, and certifications.',
  fileUrl: '/resume.pdf',
  downloadName: 'Vedika_Mande_Resume.pdf',
};

export const contactData = {
  heading: "Let's Connect",
  message:
    "I'm always interested in learning, collaborating, and exploring new opportunities. Feel free to get in touch!",
  email: 'vedikamande14@gmail.com',
};
