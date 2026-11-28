export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'cv', label: 'CV' },
  { id: 'contact', label: 'Contact' },
];

export const cvConfig = {
  path: import.meta.env.VITE_CV_PATH || '/files/Saeed-CV.pdf',
  fileName: 'Saeed-CV.pdf',
  displayName: 'M_Saeed_Uz_Zaman_CV.pdf',
};

export const personalInfo = {
  name: 'M. Saeed Uz Zaman',
  title: 'Software Engineer & Full Stack Developer',
  tagline: 'Engineering scalable full-stack applications with modern web and mobile technologies',
  academicLevel: '8th Semester',
  degree: 'BS Software Engineering',
  university: 'COMSATS University Islamabad, Vehari Campus',
  email: 'raouzzaman678@gmail.com',
  phone: '+92-XXX-XXXXXXX',
  location: 'Vehari / Pakistan',
  github: 'https://github.com/raouzzaman678-lang',
  linkedin: 'https://www.linkedin.com/in/m-saeed-uz-zaman-288722414/',
  resumeUrl: cvConfig.path,
};

// Required skills: HTML, CSS, JavaScript, React, Node.js, Python, MongoDB, MySQL, Git and GitHub, Flutter
// Grouped into clean domains without invented percentages or exaggerated claims
export const skillCategories = [
  {
    name: 'Frontend & UI',
    description: 'Modern reactive interfaces and styling',
    color: 'blue',
    skills: [
      { name: 'React', description: 'Component-driven UI & hooks', icon: 'Atom' },
      { name: 'JavaScript', description: 'ES6+, Async, DOM manipulation', icon: 'Code2' },
      { name: 'HTML', description: 'Semantic markup & accessibility', icon: 'FileCode' },
      { name: 'CSS', description: 'Modern layouts, flexbox, grid', icon: 'Palette' },
    ],
  },
  {
    name: 'Backend & APIs',
    description: 'Server environments & application logic',
    color: 'purple',
    skills: [
      { name: 'Node.js', description: 'Event-driven server runtime', icon: 'Server' },
      { name: 'Python', description: 'Backend development & scripting', icon: 'Terminal' },
    ],
  },
  {
    name: 'Databases & Storage',
    description: 'Structured & document data management',
    color: 'cyan',
    skills: [
      { name: 'MongoDB', description: 'NoSQL document database', icon: 'Database' },
      { name: 'MySQL', description: 'Relational data modeling & SQL', icon: 'Table' },
    ],
  },
  {
    name: 'Mobile & Tooling',
    description: 'Cross-platform app development & version control',
    color: 'emerald',
    skills: [
      { name: 'Flutter', description: 'Cross-platform mobile apps', icon: 'Smartphone' },
      { name: 'Git and GitHub', description: 'Version control, branching & collaboration', icon: 'GitBranch' },
    ],
  },
];

// Flat list of the 10 core skills
export const coreSkills = [
  { name: 'HTML', category: 'Frontend', icon: 'FileCode' },
  { name: 'CSS', category: 'Frontend', icon: 'Palette' },
  { name: 'JavaScript', category: 'Frontend', icon: 'Code2' },
  { name: 'React', category: 'Frontend', icon: 'Atom' },
  { name: 'Node.js', category: 'Backend', icon: 'Server' },
  { name: 'Python', category: 'Backend', icon: 'Terminal' },
  { name: 'MongoDB', category: 'Database', icon: 'Database' },
  { name: 'MySQL', category: 'Database', icon: 'Table' },
  { name: 'Git and GitHub', category: 'Tools', icon: 'GitBranch' },
  { name: 'Flutter', category: 'Mobile', icon: 'Smartphone' },
];

export const projects = [
  {
    id: 'iron-store-pos',
    title: 'Iron Store POS',
    subtitle: 'Offline Desktop POS System',
    category: 'Desktop & POS',
    status: 'Completed',
    statusType: 'completed',
    description:
      'An offline desktop Point of Sale system engineered for hardware retailers to manage inventory, customer ledgers, and fast invoice generation without internet dependency.',
    longDescription:
      'Developed specifically for wholesale and retail iron hardware stores where reliable offline operation is critical. It features local database persistence, weight-to-unit cost calculations, customer credit account management, and instant receipt printing.',
    tags: ['Desktop Application', 'Python', 'MySQL / SQLite', 'Local Database', 'Inventory Engine'],
    architecture: 'Offline-First Architecture • Local Relational DB • Event-Driven POS Controller',
    keyFeatures: [
      'Offline-first operational capability with local data storage',
      'Inventory tracking with weight, unit, and bundle quantity calculations',
      'Customer credit / debit ledger management with payment history',
      'Instant thermal and standard printable invoice generation',
      'Daily profit and sales auditing summaries',
    ],
    github: 'https://github.com/raouzzaman678-lang/iron-store-pos',
    live: '#',
  },
  {
    id: 'pharmacy-pos',
    title: 'Pharmacy POS',
    subtitle: 'Pharmacy Management System',
    category: 'Desktop & POS',
    status: 'Completed',
    statusType: 'completed',
    description:
      'A dedicated pharmacy management system designed for prescription handling, medicine batch tracking, expiry date monitoring, and daily sales auditing.',
    longDescription:
      'Built to automate the end-to-end workflow of a retail pharmacy. Handles multi-supplier inventory, automatic warnings for expiring medications, formula searches for generic alternatives, and structured point-of-sale receipt issuance.',
    tags: ['Desktop System', 'Management System', 'Database Design', 'Batch Tracking', 'SQL'],
    architecture: 'Modular Desktop Core • Relational Schema • Batch Auditing Engine',
    keyFeatures: [
      'Medicine inventory with batch numbers, rack locations, and formula mapping',
      'Automated alerts for near-expiry and out-of-stock medications',
      'Fast barcode-friendly billing and prescription entry',
      'Supplier account management and purchase order tracking',
      'Detailed financial reporting and shift-based sales audit logs',
    ],
    github: 'https://github.com/raouzzaman678-lang/pharmacy-pos',
    live: '#',
  },
  {
    id: 'smart-traffic-simulation',
    title: 'Smart Traffic Simulation',
    subtitle: 'Python Simulation Project',
    category: 'Simulation',
    status: 'Completed',
    statusType: 'completed',
    description:
      'An algorithmic simulation modeling vehicle movement dynamics, adaptive traffic signal scheduling, and intersection congestion mitigation in Python.',
    longDescription:
      'Engineered to simulate urban road network intersections using algorithmic scheduling. Models realistic vehicle arrival distributions, turning probabilities, and queue bottlenecks to demonstrate the efficiency of dynamic signal phase adjustments over static timers.',
    tags: ['Python', 'Simulation', 'Algorithms', 'Queueing Models', 'Pygame / GUI'],
    architecture: 'Discrete Time-Step Engine • Algorithmic Signal Controller • Vehicle Physics',
    keyFeatures: [
      'Dynamic multi-lane intersection traffic flow modeling',
      'Adaptive signal switching algorithm based on real-time lane queue length',
      'Visual representation of vehicle velocity, braking distances, and flow density',
      'Comparative metrics: average waiting time, throughput, and bottleneck formation',
      'Customizable traffic parameters (arrival rates, signal cycle lengths)',
    ],
    github: 'https://github.com/raouzzaman678-lang/smart-traffic-simulation',
    live: '#',
  },
  {
    id: 'ai-fake-news-detection',
    title: 'AI Fake News Detection',
    subtitle: 'Machine Learning & Fact-Checking System',
    category: 'AI & ML',
    status: 'Work in Progress',
    statusType: 'wip',
    description:
      'A machine learning and natural language processing system trained to classify text veracity, evaluate linguistic credibility signals, and assist in fact-checking news articles.',
    longDescription:
      'An active artificial intelligence research project aimed at combating digital misinformation. The system processes raw text through NLP tokenization, extracts TF-IDF and linguistic vector representations, and classifies article veracity using supervised machine learning models.',
    tags: ['Python', 'Machine Learning', 'NLP', 'Scikit-Learn', 'Text Classification'],
    architecture: 'NLP Preprocessing Pipeline • Feature Extraction (TF-IDF) • Supervised Classifier',
    keyFeatures: [
      'Natural language text cleaning, stop-word removal, and lemmatization pipeline',
      'Feature extraction using TF-IDF and n-gram linguistic representations',
      'Supervised classification models evaluated with accuracy, precision, and recall metrics',
      'Credibility scoring indicators showing confidence breakdown',
      'Web interface prototype for pasting and analyzing article text in real time',
    ],
    github: 'https://github.com/raouzzaman678-lang/ai-fake-news-detection',
    live: '#',
  },
  {
    id: 'bank-queue-simulation',
    title: 'Bank Queue Simulation',
    subtitle: 'Modeling & Simulation Project',
    category: 'Simulation',
    status: 'Completed',
    statusType: 'completed',
    description:
      'A discrete-event modeling and simulation project analyzing multi-teller service queues, customer wait time distributions, and optimal staffing efficiency.',
    longDescription:
      'Created as a mathematical and computational modeling project exploring Queueing Theory (M/M/c systems). Simulates customer arrival processes, transaction durations, and teller utilization rates to calculate the equilibrium between customer satisfaction and operational costs.',
    tags: ['Python', 'Modeling & Simulation', 'Queueing Theory', 'Statistics', 'Probability'],
    architecture: 'Discrete-Event Scheduler • Stochastic Distribution Engine • Statistical Aggregator',
    keyFeatures: [
      'Stochastic customer inter-arrival time simulation using Poisson distributions',
      'Variable service durations across single and multiple teller windows',
      'Empirical distribution analysis for customer wait times and queue lengths',
      'Teller idle time and workload saturation statistics',
      'Optimization module determining ideal teller staffing based on customer volume',
    ],
    github: 'https://github.com/raouzzaman678-lang/bank-queue-simulation',
    live: '#',
  },
  {
    id: 'charity-management-app',
    title: 'Charity Management Application',
    subtitle: 'Mobile & Web Application',
    category: 'Web & Mobile',
    status: 'Work in Progress',
    statusType: 'wip',
    description:
      'A cross-platform mobile and web application connecting donors with verified beneficiaries, featuring donation tracking, request verification, and transparent fund allocation.',
    longDescription:
      'An active full-stack initiative designed to streamline charitable campaigns and humanitarian aid. Built with a Flutter mobile client for donors and beneficiaries, complemented by a React web admin dashboard and a Node.js REST API backend.',
    tags: ['Flutter', 'React', 'Node.js', 'MongoDB', 'Mobile & Web', 'REST API'],
    architecture: 'Cross-Platform Mobile (Flutter) • Web Admin (React) • REST API (Node.js/Express) • MongoDB',
    keyFeatures: [
      'Multi-tier role architecture for Donors, Beneficiaries, and Aid Coordinators',
      'Campaign creation, verification workflows, and progress tracking',
      'Cross-platform Flutter mobile app with intuitive donation submission',
      'Admin verification console for beneficiary aid requests and compliance',
      'RESTful backend with JWT authentication and secure MongoDB data models',
    ],
    github: 'https://github.com/raouzzaman678-lang/charity-management-app',
    live: '#',
  },
];

export const education = [
  {
    degree: 'BS Software Engineering',
    institution: 'COMSATS University Islamabad, Vehari Campus',
    level: '8th Semester',
    period: 'Current Academic Level: 8th Semester (Final Year)',
    description:
      'Pursuing Bachelor of Science in Software Engineering at COMSATS University Islamabad (Vehari Campus), with focused coursework in software architecture, algorithms, database engineering, and full-stack development.',
    courses: [
      'Data Structures & Algorithms',
      'Database Systems (SQL & NoSQL)',
      'Object-Oriented Software Engineering',
      'Web Technologies & Distributed Systems',
      'Mobile Application Development',
      'Software Design & Architecture',
    ],
  },
];

export const experience = [
  {
    role: 'Full Stack & Software Engineering Student',
    company: 'COMSATS University Islamabad, Vehari Campus',
    period: '8th Semester / Final Year',
    description:
      'Developing web and mobile solutions with React, Node.js, Python, Flutter, and database systems. Actively building modular systems and collaborating on software development lifecycles.',
    highlights: [
      'Developing full-stack web applications with React, Node.js, and MongoDB/MySQL',
      'Practicing version control and collaborative workflows with Git and GitHub',
      'Building cross-platform mobile prototypes with Flutter and REST APIs',
    ],
  },
];

export const contactInfo = {
  name: 'M. Saeed Uz Zaman',
  email: 'raouzzaman678@gmail.com',
  phone: '+92-XXX-XXXXXXX',
  location: 'Vehari / Pakistan',
  github: 'https://github.com/raouzzaman678-lang',
  linkedin: 'https://www.linkedin.com/in/m-saeed-uz-zaman-288722414/',
  socials: [
    { name: 'GitHub', url: 'https://github.com/raouzzaman678-lang', label: 'GitHub Profile' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/m-saeed-uz-zaman-288722414/', label: 'LinkedIn Profile' },
    { name: 'Email', url: 'mailto:raouzzaman678@gmail.com', label: 'Direct Email' },
  ],
};
