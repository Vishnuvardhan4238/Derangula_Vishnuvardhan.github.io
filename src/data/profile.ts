export const profile = {
  name: 'DERANGULA VISHNUVARDHAN',
  firstName: 'DERANGULA',
  lastName: 'VISHNUVARDHAN',
  role: 'AI & Machine Learning Engineering Student | Software Developer',
  location: 'Guntur, Andhra Pradesh, India',
  email: 'eaglekpbh2323@gmail.com',
  phone: '+91 9618698941',
  phoneHref: '+919618698941',
  github: 'https://github.com/Vishnuvardhan4238',
  linkedin: 'https://www.linkedin.com/in/vishnuvardhan-derangula',
  resume: '/resume.pdf',
  roles: ['AI & ML Engineer', 'Software Developer', 'Full-Stack AI Developer'],
} as const

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export const aboutParagraphs = [
  'I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, interested in building practical AI applications and intelligent software systems.',
  'I work with Python, machine learning, LLM integration, retrieval-based systems, backend APIs, databases, and modern frontend technologies.',
  'I enjoy transforming ideas into working applications, exploring AI technologies, and building projects that combine intelligent systems with real-world software engineering.',
]

export const focusAreas = [
  'Applied AI & LLM integration',
  'Retrieval-augmented generation',
  'Backend APIs & data modelling',
  'Full-stack product delivery',
]

export type SkillGroup = {
  title: string
  icon: 'code' | 'brain' | 'server' | 'database' | 'chart' | 'layout' | 'terminal'
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    icon: 'code',
    items: ['Python', 'SQL', 'Java', 'JavaScript'],
  },
  {
    title: 'AI & Machine Learning',
    icon: 'brain',
    items: [
      'Large Language Models (LLMs)',
      'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
      'Embeddings',
      'Semantic Search',
      'Machine Learning',
      'Deep Learning',
      'Neural Network Training',
      'Predictive Modeling',
    ],
  },
  {
    title: 'Backend & APIs',
    icon: 'server',
    items: ['FastAPI', 'REST APIs', 'API Integration', 'SQLAlchemy'],
  },
  {
    title: 'Databases & Search',
    icon: 'database',
    items: ['PostgreSQL', 'Database Design', 'FAISS', 'Vector Search'],
  },
  {
    title: 'Machine Learning Libraries',
    icon: 'chart',
    items: ['PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    items: ['React', 'TypeScript', 'Vite', 'HTML', 'CSS'],
  },
  {
    title: 'Tools & Deployment',
    icon: 'terminal',
    items: ['Git', 'GitHub', 'Linux', 'AWS', 'Supabase', 'Vercel', 'Render', 'Neon PostgreSQL'],
  },
]

export type Project = {
  index: string
  slug: 'recallai' | 'space-invaders' | 'stock'
  title: string
  shortTitle: string
  tagline: string
  description: string
  tech: string[]
  highlights: string[]
  links: { label: string; href: string; primary?: boolean }[]
  accent: 'blue' | 'cyan' | 'violet'
}

export const projects: Project[] = [
  {
    index: '01',
    slug: 'recallai',
    title: 'RecallAI — AI-Powered Document Intelligence Platform',
    shortTitle: 'RecallAI',
    tagline: 'Document intelligence, grounded in retrieval',
    description:
      'A full-stack AI-powered document intelligence application integrating conversational AI and knowledge retrieval.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Gemini', 'FAISS', 'RAG'],
    highlights: [
      'AI-powered document interaction',
      'Conversational AI',
      'Context-aware information processing',
      'Retrieval-Augmented Generation',
      'Embeddings & vector search',
      'FAISS similarity index',
      'Backend REST APIs',
      'PostgreSQL + SQLAlchemy',
      'Alembic migrations',
      'Cloud deployment',
    ],
    links: [
      { label: 'Live Demo', href: 'https://recall-ai-lac.vercel.app', primary: true },
      { label: 'View GitHub', href: 'https://github.com/Vishnuvardhan4238/RecallAI' },
    ],
    accent: 'blue',
  },
  {
    index: '02',
    slug: 'space-invaders',
    title: 'Space Invaders — Interactive Arcade Game',
    shortTitle: 'Space Invaders',
    tagline: 'A complete arcade loop, written from scratch',
    description:
      'An interactive arcade game built using Python and Pygame with player controls, enemy movement, shooting mechanics, collision detection, scoring, and game-state management.',
    tech: ['Python', 'Pygame', 'Object-Oriented Programming'],
    highlights: [
      'Player input & movement',
      'Enemy formation logic',
      'Shooting & collision detection',
      'Score tracking',
      'Game-state management',
    ],
    links: [
      {
        label: 'Play Live',
        href: 'https://aihub-vvit.github.io/projects/Space_Invaders/SpaceInvaders.html',
        primary: true,
      },
      { label: 'GitHub', href: 'https://github.com/Vishnuvardhan4238/SpaceInvaders' },
    ],
    accent: 'cyan',
  },
  {
    index: '03',
    slug: 'stock',
    title: 'Stock Price Prediction System',
    shortTitle: 'Stock Price Prediction',
    tagline: 'An end-to-end regression pipeline',
    description:
      'Machine learning pipeline for stock price prediction using historical financial data, preprocessing, predictive modeling, and comparison of machine learning algorithms.',
    tech: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Ridge Regression',
      'Random Forest',
      'XGBoost',
    ],
    highlights: [
      'Historical financial data ingestion',
      'Feature preparation & preprocessing',
      'Ridge Regression baseline',
      'Random Forest & XGBoost models',
      'Algorithm comparison',
    ],
    links: [
      { label: 'View GitHub', href: 'https://github.com/Vishnuvardhan4238/Stock-Prize-Predictions', primary: true },
    ],
    accent: 'violet',
  },
]

export const experience = {
  role: 'AWS Cloud Computing & DevOps Internship',
  org: 'Andhra Pradesh State Skill Development Corporation (APSSDC)',
  period: 'Summer 2026',
  location: 'Andhra Pradesh, India',
  description:
    'Gained practical exposure to cloud infrastructure, Linux environments, DevOps workflows, infrastructure provisioning, deployment processes, and cloud architecture fundamentals.',
  tags: ['AWS', 'Linux', 'DevOps workflows', 'Cloud architecture', 'Deployment'],
}

export const education = {
  institution: 'Vasireddy Venkatadri Institute of Technology',
  degree: 'B.Tech Computer Science and Engineering',
  specialization: 'Artificial Intelligence & Machine Learning',
  period: '2023 – 2027',
  cgpa: '8.4 / 10',
  location: 'Guntur, Andhra Pradesh',
}

export const certifications = [
  { title: 'Introduction to Large Language Models', issuer: 'NPTEL' },
  { title: 'Machine Learning using Python Programming', issuer: 'NPTEL' },
  { title: 'Deep Learning Fundamentals', issuer: 'WorldQuant University' },
  { title: 'The Complete Python Developer', issuer: 'Udemy' },
]
