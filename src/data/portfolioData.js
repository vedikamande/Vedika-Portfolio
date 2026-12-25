// Central data file for portfolio content.
// Update your details, links, or lists here without changing component JSX.

export const portfolioInfo = {
  name: 'Vedika Mande',
  headline: "Hello, I'm Vedika Mande.",
  role: 'Aspiring Full Stack Developer',
  shortIntro: 'MCA student from Pune, Maharashtra, India.',
  location: 'Pune, Maharashtra, India',
  // Place your real PDF file inside the public/ folder (e.g., public/resume.pdf)
  resumeUrl: '/resume.pdf',
  socialLinks: {
    github: 'https://github.com/vedikamande',
    linkedin: 'https://www.linkedin.com/in/vedikamande14',
  },
};

export const homeButtons = [
  { id: 'about', label: 'About', to: '/about' },
  { id: 'skills', label: 'Skills', to: '/skills' },
  { id: 'education', label: 'Education', to: '/education' },
  { id: 'projects', label: 'Projects', to: '/projects' },
  { id: 'experience', label: 'Experience', to: '/experience' },
  { id: 'resume', label: 'Resume', to: '/resume' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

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
  eyebrow: 'GET TO KNOW ME',
  heading: 'About Me',
  subtitle: 'Aspiring Full Stack Developer',
  photoUrl: '/passport_image.jpeg',
  profile: {
    name: 'Vedika Mande',
    role: 'Aspiring Full Stack Developer',
    introduction:
      'I am an MCA student and aspiring Full Stack Developer interested in building web applications. I have beginner-level knowledge of HTML, CSS, JavaScript, React, Python, Flask, and SQL. I enjoy learning new technologies and developing practical projects.',
    location: 'Pune, Maharashtra, India',
    email: 'vedikamande14@gmail.com',
    github: 'https://github.com/vedikamande',
    linkedin: 'https://www.linkedin.com/in/vedikamande14',
  },
  experienceHeading: 'Work Experience',
  experience: {
    role: 'Website Development Team Member',
    project: 'Placement Consultancy Website',
    platform: 'Wix',
    duration: 'January 2025 – April 2025',
    type: 'Academic / Team Project',
    responsibilities: [
      'Collaborated with a team to design and develop a Placement Consultancy Website using Wix.',
      'Created professional documents and content plans using MS Word.',
      'Designed and presented the project pitch using MS PowerPoint.',
      'Improved teamwork, documentation, and presentation skills.',
    ],
  },
  educationHeading: 'Education',
  educationCards: [
    {
      id: 'mca',
      level: "Master's Degree",
      institution: 'Vishwakarma University',
      degree: 'Master of Computer Applications (MCA)',
      duration: 'August 2025 – May 2027',
      status: 'Currently Pursuing',
      score: 'CGPA: 9.2',
    },
    {
      id: 'bcs',
      level: "Bachelor's Degree",
      institution: 'MGM University',
      degree: 'Bachelor of Computer Science (BCS)',
      duration: 'September 2022 – May 2025',
      status: '',
      score: 'CGPA: 8.13',
    },
    {
      id: 'hsc',
      level: 'Higher Secondary Certificate (12th)',
      institution: 'Deogiri College',
      degree: 'Science (PCMB)',
      duration: 'March 2022',
      status: '',
      score: '76.33%',
    },
    {
      id: 'ssc',
      level: 'Secondary School Certificate (10th)',
      institution: 'S.B. High School',
      degree: '',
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
      issuer: 'MKCL',
    },
    {
      id: 'hackerrank-sql',
      title: 'HackerRank SQL (Basic)',
      issuer: 'HackerRank',
    },
    {
      id: 'infosys-python',
      title: 'Infosys Springboard – Basics of Python',
      issuer: 'Infosys Springboard',
    },
    {
      id: 'great-learning-oop',
      title: 'Great Learning – Basics of Object-Oriented Programming',
      issuer: 'Great Learning',
    },
    {
      id: 'udemy-python-basics',
      title: 'Udemy – Python for Everyone Master the Basics of Programming',
      issuer: 'Udemy',
    },
    {
      id: 'canva-work-smarter-ai',
      title: 'Canva Design School – Work smarter with AI',
      issuer: 'Canva Design School',
    },
  ],
};

export const skillsData = {
  heading: 'My Technical Skills',
  subtitle: 'Core beginner-level technologies and tools I use.',
  categories: [
    {
      title: 'Frontend',
      items: [
        { id: 'html5', name: 'HTML' },
        { id: 'css3', name: 'CSS' },
        { id: 'javascript', name: 'JavaScript' },
        { id: 'react', name: 'React.js' },
      ],
    },
    {
      title: 'Backend',
      items: [
        { id: 'python', name: 'Python' },
        { id: 'flask', name: 'Flask Basics' },
        { id: 'rest-api', name: 'REST API Basics' },
      ],
    },
    {
      title: 'Programming',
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
      title: 'Cloud',
      items: [{ id: 'aws', name: 'AWS Basics' }],
    },
    {
      title: 'Tools',
      items: [
        { id: 'git', name: 'Git' },
        { id: 'github', name: 'GitHub' },
        { id: 'vscode', name: 'VS Code' },
        { id: 'postman', name: 'Postman' },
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
    {
      id: 'student-registration-portal',
      name: 'Student Registration Portal',
      title: 'Group Project – Web-Based Registration & Admin Portal',
      description:
        'Collaborated on a group project to build a web-based Student Registration Portal featuring validated student registration, CET application, and enquiry forms, an admin dashboard to manage student records, secure JWT authentication, and a responsive interface across desktop and mobile devices.',
      tech: ['Python', 'FastAPI', 'MongoDB', 'HTML', 'CSS', 'JavaScript', 'JWT'],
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
        'Collaborated with a team to develop a Placement Consultancy Website using Wix.',
        'Prepared professional documents and content plans using MS Word.',
        'Created and presented the project pitch using MS PowerPoint.',
        'Improved teamwork, documentation, and presentation skills.',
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
