export const SEED_SKILLS = [
  { name: 'C++', category: 'Programming' },
  { name: 'Python', category: 'Programming' },
  { name: 'JavaScript', category: 'Programming' },
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'Django', category: 'Backend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'SQLite', category: 'Database' },
];

export const SEED_PROJECTS = [
  {
    title: 'BreatheGrid / AirVerse',
    category: 'Full Stack',
    status: 'In Progress',
    description:
      'An air quality monitoring and pollution awareness platform designed to provide accessible environmental information and help people understand pollution levels.',
    problemStatement:
      'Local air quality metrics and pollution drivers are often fragmented or difficult for everyday citizens to interpret and act upon.',
    solution:
      'Built an accessible environmental platform pairing a React interface with a FastAPI + SQLite/SQLAlchemy backend to surface AQI data, pollution context, health guidance, and environmental issue reporting.',
    myContribution:
      'Full-stack architecture, frontend UI development in React, and backend API & database modeling using FastAPI and SQLAlchemy.',
    technologies: ['React', 'FastAPI', 'Python', 'SQLite', 'SQLAlchemy'],
    implementedFeatures: [
      'AQI monitoring',
      'Air pollution information',
      'Health-related awareness',
      'Possible pollution causes',
      'Environmental complaint generation',
    ],
    upcomingFeatures: [
      'Predictive air quality trend modeling (Upcoming)',
      'Expanded hyper-local sensor integrations (Upcoming)',
    ],
    image: '',
    githubUrl: '[GITHUB_REPOSITORY_PLACEHOLDER]',
    liveUrl: '[LIVE_DEMO_PLACEHOLDER]',
  },
  {
    title: 'Zero Feast Waste',
    category: 'Software Development',
    status: 'Concept',
    description:
      'A smart food waste reduction concept for wedding and event catering using guest-driven attendance and dish estimation.',
    problemStatement:
      'Large weddings and catered events frequently over-prepare food due to uncertain guest turnout and missing dietary preference insights.',
    solution:
      'Designed a QR-based guest RSVP workflow capturing adult and child counts alongside food preferences to compute per-dish quantity estimates with a small safety buffer for a caterer dashboard.',
    myContribution:
      'Concept design, RSVP estimation workflow, and caterer dashboard data planning.',
    technologies: ['[ADD ACTUAL TECHNOLOGIES]'],
    implementedFeatures: [],
    upcomingFeatures: [
      'QR-based guest RSVP (Concept)',
      'Adult and child guest counts (Concept)',
      'Food preferences tracking (Concept)',
      'Per-dish quantity estimation with safety buffer (Concept)',
      'Caterer dashboard (Concept)',
    ],
    image: '',
    githubUrl: '[GITHUB_REPOSITORY_PLACEHOLDER]',
    liveUrl: '[LIVE_DEMO_PLACEHOLDER]',
  },
  {
    title: 'CrowdShield',
    category: 'Artificial Intelligence',
    status: 'Concept',
    description:
      'An AI-based crowd safety and stampede risk monitoring concept focused on technology-assisted public safety.',
    problemStatement:
      'High-density public gatherings face severe crowd crush and stampede hazards when rising density anomalies go undetected.',
    solution:
      'Conceptualized an AI-assisted risk monitoring pipeline oriented around early warning indicators and proactive crowd safety insights.',
    myContribution:
      'Problem framing, AI risk-monitoring concept architecture, and early-warning workflow definition.',
    technologies: ['[ADD ACTUAL TECHNOLOGIES]'],
    implementedFeatures: [],
    upcomingFeatures: [
      'Crowd safety monitoring (Concept)',
      'Density & stampede risk assessment (Concept)',
      'Early warning alert concepts (Concept)',
      'Technology-assisted public safety dashboard (Concept)',
    ],
    image: '',
    githubUrl: '[GITHUB_REPOSITORY_PLACEHOLDER]',
    liveUrl: '[LIVE_DEMO_PLACEHOLDER]',
  },
];

export const SEED_ACHIEVEMENTS = [
  {
    title: 'Cisco Python Certifications',
    organization: 'Cisco Networking Academy [EDITABLE PLACEHOLDER]',
    description:
      'Editable entry for Cisco Python certification credentials and verified badges.',
    date: '[DATE PLACEHOLDER]',
    verificationUrl: '',
    category: 'Certification',
  },
  {
    title: 'NPTEL Certifications',
    organization: 'NPTEL / IIT [EDITABLE PLACEHOLDER]',
    description:
      'Editable entry for NPTEL coursework and proctored examination certifications.',
    date: '[DATE PLACEHOLDER]',
    verificationUrl: '',
    category: 'Certification',
  },
  {
    title: 'AI / ML Courses',
    organization: '[ORGANIZATION PLACEHOLDER]',
    description:
      'Editable entry for Artificial Intelligence and Machine Learning specializations or coursework.',
    date: '[DATE PLACEHOLDER]',
    verificationUrl: '',
    category: 'Coursework',
  },
  {
    title: 'Hackathon Participation',
    organization: '[EVENT / ORGANIZER PLACEHOLDER]',
    description:
      'Editable entry for hackathon builds, team prototypes, and problem-solving sprints.',
    date: '[DATE PLACEHOLDER]',
    verificationUrl: '',
    category: 'Hackathon',
  },
  {
    title: 'Technical Competitions & Coding Achievements',
    organization: '[PLATFORM / INSTITUTION PLACEHOLDER]',
    description:
      'Editable entry for technical contests, coding challenges, and engineering milestones.',
    date: '[DATE PLACEHOLDER]',
    verificationUrl: '',
    category: 'Competition',
  },
];
