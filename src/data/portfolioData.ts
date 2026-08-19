import { Skill, ExperienceItem, EducationItem, ProjectItem } from '../types';

export const PERSONAL_INFO = {
  name: 'ABIHA MALIK',
  title: 'Computer Science Student & Software Engineer',
  subtitle: 'Specializing in Artificial Intelligence, Machine Learning & Responsive Frontend Engineering',
  email: 'abiha7141@gmail.com',
  phone: '03426029443',
  handle: '@aabihamalikk',
  linkedinName: 'Abiha Malik',
  university: 'University of Engineering and Technology, Lahore',
  degree: 'B.S. in Computer Science',
  period: '2024 - Present',
  location: 'Lahore, Pakistan',
  aboutBio: `I am a dedicated Computer Science student at UET Lahore with a strong foundation in Artificial Intelligence, Data Structures, Algorithms, and Frontend Web Development. Driven by problem-solving and algorithmic thinking, I build efficient AI models, interactive web applications, and network systems. My experience spans hands-on AI and Frontend engineering internships at CodeAlpha alongside organizational leadership as Event Management Director for the MUN Society.`,
};

export const SKILLS_DATA: Skill[] = [
  {
    name: 'C++',
    category: 'Languages',
    level: 90,
    iconName: 'Code',
    description: 'High-performance programming, Data Structures & Systems development',
    color: 'from-slate-700 to-slate-900 dark:from-slate-300 dark:to-slate-100',
  },
  {
    name: 'Python',
    category: 'Languages',
    level: 92,
    iconName: 'Terminal',
    description: 'AI/ML development, search algorithms, socket programming & scripting',
    color: 'from-slate-800 to-blue-900 dark:from-blue-300 dark:to-slate-200',
  },
  {
    name: 'HTML, CSS & JavaScript',
    category: 'Languages',
    level: 88,
    iconName: 'Globe',
    description: 'Responsive web interfaces, ES6+, DOM manipulation & modern styling',
    color: 'from-slate-700 to-slate-800 dark:from-slate-300 dark:to-slate-200',
  },
  {
    name: 'SQL',
    category: 'Core CS',
    level: 85,
    iconName: 'Database',
    description: 'Relational query design, indexing, join operations & database schema logic',
    color: 'from-slate-800 to-slate-900 dark:from-slate-200 dark:to-slate-100',
  },
  {
    name: 'DBMS',
    category: 'Core CS',
    level: 86,
    iconName: 'Server',
    description: 'Database management principles, normalization, ACID properties & optimization',
    color: 'from-slate-700 to-slate-900 dark:from-slate-300 dark:to-slate-100',
  },
  {
    name: 'Artificial Intelligence',
    category: 'Specializations',
    level: 90,
    iconName: 'Cpu',
    description: 'Search algorithms, ML solutions, constraint satisfaction & heuristic evaluation',
    color: 'from-slate-800 to-blue-950 dark:from-blue-200 dark:to-slate-100',
  },
  {
    name: 'Data Structures & Analysis',
    category: 'Core CS',
    level: 92,
    iconName: 'Layers',
    description: 'Trees, Graphs, Sorting, Time/Space Complexity analysis & Optimization',
    color: 'from-slate-900 to-slate-800 dark:from-slate-100 dark:to-slate-300',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    title: 'Artificial Intelligence Intern',
    organization: 'CodeAlpha',
    period: 'July 2026 - August 2026',
    type: 'Internship',
    skills: ['Python', 'Machine Learning', 'Artificial Intelligence', 'Algorithm Design'],
    description: 'Developing AI-based projects, implementing machine learning models and Python-based algorithmic solutions.',
    bulletPoints: [
      'Engineered intelligent search & optimization algorithms for AI problem solving.',
      'Implemented machine learning techniques and Python workflows for predictive modeling.',
      'Analyzed algorithm performance, benchmarking execution efficiency and memory complexity.'
    ],
    badgeColor: 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
  },
  {
    id: 'exp-2',
    title: 'Frontend Development Intern',
    organization: 'CodeAlpha',
    period: 'July 2026 - August 2026',
    type: 'Internship',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX'],
    description: 'Building responsive web interfaces using HTML, CSS and JavaScript, developing interactive and user-friendly frontend applications.',
    bulletPoints: [
      'Crafted sleek, mobile-first web applications using modular HTML, CSS, and modern JavaScript.',
      'Integrated external REST APIs for dynamic live data updating and real-time state synchronization.',
      'Enhanced web accessibility, loading performance, and interactive UI component animations.'
    ],
    badgeColor: 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
  },
  {
    id: 'exp-3',
    title: 'Event Management Director',
    organization: 'MUN Society, UET NC',
    period: 'Oct 2025 - Present',
    type: 'Leadership',
    skills: ['Leadership', 'Event Planning', 'Public Relations', 'Logistics', 'Team Management'],
    description: 'Organized and coordinated Model United Nations (MUN) conferences and society events, ensuring smooth planning, logistics, and execution.',
    bulletPoints: [
      'Directed event planning and logistical execution for university-wide MUN conferences.',
      'Supervised cross-functional teams managing delegate registration, venue setups, and event schedules.',
      'Cultivated leadership, problem-solving, and communication skills through high-stakes event coordination.'
    ],
    badgeColor: 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'B.S. in Computer Science',
    institution: 'University of Engineering and Technology (UET), Lahore',
    period: '2024 - Present',
    description: 'Focusing on Core Computer Science principles, Data Structures, Artificial Intelligence, Database Management Systems, and Software Engineering.',
    highlights: [
      'Event Management Director at MUN Society, UET NC',
      'Strong academic performance in Data Structures, Algorithms & AI',
      'Active participant in university technical competitions and coding activities'
    ]
  },
  {
    id: 'edu-2',
    degree: 'Intermediate in Computer Science (ICS)',
    institution: 'Kinnaird College for Women University',
    period: '2022 - 2024',
    description: 'Rigorous foundation in Mathematics, Computer Science, and Physics.',
    highlights: [
      'Graduated with distinction in Computer Science & Mathematics',
      'Participated in academic tech showcases and leadership activities'
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'sudoku-solver',
    title: 'AI Powered Multi-Level Sudoku Solver and Evaluator',
    shortDesc: 'Multi-algorithm AI Sudoku solver in Python with Easy to Expert difficulty benchmarking and constraint evaluation.',
    fullDesc: 'Developed an intelligent Sudoku solver applying and comparing multiple AI search techniques including Backtracking search, Minimum Remaining Values (MRV) heuristic, Forward Checking, and Breadth/Depth-First search across Easy, Medium, Hard, and Expert puzzle grid levels.',
    category: 'AI / ML',
    technologies: ['Python', 'Artificial Intelligence', 'Backtracking', 'Constraint Satisfaction', 'MRV Heuristic'],
    highlights: [
      'Compares performance metrics across 4 difficulty tiers: Easy, Medium, Hard, Expert.',
      'Evaluates solver efficiency via backtrack counters, node expansion stats, and execution timing.',
      'Implements Constraint Satisfaction Problem (CSP) optimization techniques for zero invalid moves.'
    ],
    demoType: 'sudoku'
  },
  {
    id: 'chat-app',
    title: 'Multi-User Chat Application',
    shortDesc: 'Real-time socket-based networking app supporting group chat, private messaging, file transfer, and voice notes.',
    fullDesc: 'Built a multi-threaded network chat application in Python using TCP socket programming and threading. Features multi-room group conversations, direct private messaging, file sharing with buffer management, and voice message transfer.',
    category: 'Systems & Networking',
    technologies: ['Python', 'Socket Programming', 'TCP/IP', 'Multi-Threading', 'Network Protocols'],
    highlights: [
      'Multi-threaded server architecture capable of handling multiple concurrent client connections.',
      'Support for private client-to-client whispering and public channel broadcasts.',
      'Integrated binary chunking protocol for smooth file sharing and voice clip transport.'
    ],
    demoType: 'chat'
  },
  {
    id: 'currency-converter',
    title: 'Responsive Currency Converter',
    shortDesc: 'Dynamic web application performing real-time currency conversion with live exchange rates API integration.',
    fullDesc: 'Developed a user-friendly and responsive currency conversion tool in HTML, CSS, and JavaScript that fetches current foreign exchange rates from a RESTful API and computes instant conversions across 30+ global currencies.',
    category: 'Web Dev',
    technologies: ['JavaScript (ES6)', 'HTML5', 'CSS3', 'REST API', 'Responsive UI'],
    highlights: [
      'Instant real-time currency conversion with rate caching for low latency.',
      'Custom flag badges and clean input controls with quick swap functionality.',
      'Fully responsive UI styled with clean CSS media queries and interactive hover effects.'
    ],
    demoType: 'currency'
  }
];
