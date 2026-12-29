// Single source of truth. The page, /llms.txt, /profile.json, /api/mcp and the
// fit check all read from here, so update facts in this file only.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
export const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, '') || (vercel ? `https://${vercel}` : 'http://localhost:3000')

export const profile = {
  name: 'Shreya Reddy Alluri',
  title: 'Full-stack engineer shipping AI-powered products',
  location: 'Atlanta, GA',
  relocation: 'Open to relocating anywhere in the US or Canada',
  // Intro line on the page. {Words} in braces become buttons; {Shown|Skill} links a different skill.
  pitch: "I like building things people actually use. Most days that means {React} and {TypeScript} up front, with {Node.js} and {AWS} behind them. Lately I've been using {AI|LLMs} to take care of the boring bits.",
  summary:
    'I build web products end to end with React, TypeScript, Node.js and AWS serverless, and lately I have been using LLMs to take care of repetitive work. Currently a Software Engineer at Georgia State University, with an M.S. in Computer Science.',
  email: 'shreyareddyalluri03@gmail.com',
  links: {
    github: 'https://github.com/Shreyareddyalluri',
    linkedin: 'https://www.linkedin.com/in/shreya-reddy-alluri-a9665523a/',
    leetcode: 'https://leetcode.com/u/alluri852/',
    resume: 'https://drive.google.com/file/d/1dxl1wJx33gMYQbEiLkFCycjLkUGT6Ihb/view?usp=sharing',
  },
}

// The three facts under the headline.
export const highlights = [
  { big: '4+ years', small: 'full-stack experience' },
  { big: 'M.S. CS', small: 'Georgia State, GPA 3.99' },
  { big: 'Best Paper', small: 'Springer award, 2023' },
]

// Animated cards below them: what goes in, what comes out. Keep each one defensible.
export const tricks = [
  { from: 'hand signs', to: 'words', title: 'Read sign language', how: 'YOLOv5 computer vision', badge: 'Springer Best Paper, 2023' },
  { from: 'inbox', to: 'status', title: 'Track job applications', how: 'An LLM sorts Gmail into statuses' },
  { from: 'code', to: 'warnings', title: 'Review code for security', how: 'RAG inside a CI/CD pipeline' },
  { from: 'scans', to: 'stones', title: 'Spot kidney stones', how: 'Edge detection and a neural network' },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Georgia State University',
    start: '2026-07',
    end: null,
    period: 'Jul 2026 – Present',
    points: [
      'Building a one-stop platform for the university, as web and mobile apps.',
      'Develop React and TypeScript features backed by AWS Lambda, S3 and Cognito.',
    ],
  },
  {
    role: 'Application Developer / Graduate Assistant',
    company: 'Georgia State University',
    start: '2025-01',
    end: '2026-05',
    period: 'Jan 2025 – May 2026',
    points: [
      'Worked on the Robinson Country Intelligence Index, a country-risk intelligence platform.',
      'Built reusable React and TypeScript components and REST APIs with authentication and role-based access control.',
      'Deployed serverless services on AWS Lambda, S3 and Cognito.',
    ],
  },
  {
    role: 'Software Development Engineer',
    company: 'Persistent Systems',
    start: '2022-01',
    end: '2024-07',
    period: 'Jan 2022 – Jul 2024',
    points: [
      'Developed production web applications with React, Angular and TypeScript.',
      'Designed REST and GraphQL APIs with Spring Boot (Java) and Node.js.',
      'Wrote tests with Jest and Cypress, and contributed to CI/CD and production troubleshooting.',
    ],
  },
]

export const projects = [
  {
    name: 'Robinson Country Intelligence Index',
    kind: 'University platform',
    summary: 'Country-risk intelligence platform served from a serverless AWS stack.',
    stack: ['React', 'Angular', 'TypeScript', 'Node.js', 'AWS Lambda', 'S3', 'Cognito', 'CloudFront'],
    links: [{ label: 'Live site', href: 'https://rcii.gsu.edu' }],
    featured: true,
    flow: ['React + Angular web app', 'Cognito sign-in', 'Lambda APIs', 'S3 data'],
  },
  {
    name: 'AI Job Application Tracker',
    kind: 'Personal project',
    summary: 'Reads job emails through the Gmail API, classifies them with an LLM and keeps each application status up to date.',
    featured: true,
    flow: ['Gmail API', 'Node.js sync', 'LLM classifier', 'MongoDB', 'React dashboard'],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gmail API', 'OAuth 2.0', 'Server-Sent Events', 'LLM classification'],
    links: [],
  },
  {
    name: 'LLM Code Security Auditor',
    kind: 'Personal project',
    summary: 'Uses retrieval-augmented generation to review code for security issues inside a CI/CD pipeline.',
    featured: true,
    flow: ['CI pipeline', 'FastAPI', 'LangChain + RAG', 'GPT-4 / Llama 2', 'Findings'],
    stack: ['Python', 'FastAPI', 'LangChain', 'RAG', 'GPT-4', 'Llama 2', 'CI/CD'],
    links: [],
  },
  {
    name: 'Sign Language Recognition',
    kind: 'Research · Springer Best Paper Award, 2023',
    summary: 'Computer vision platform using YOLOv5 to help people communicate through sign language.',
    stack: ['Python', 'YOLOv5', 'PyTorch', 'OpenCV', 'Django'],
    links: [],
  },
  {
    name: 'Kidney Stone Detection',
    kind: 'Academic project',
    summary: 'Detects kidney stones in medical images with Canny edge detection and a convolutional network.',
    stack: ['Python', 'OpenCV', 'TensorFlow', 'SQLite'],
    links: [],
  },
  {
    name: 'Responsive E-Commerce Website',
    kind: 'Project',
    summary: 'Online store with a React front end, a Node.js and Express API and a layout that adapts to any screen size.',
    stack: ['React', 'Node.js', 'Express.js', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    links: [],
  },
]

export const education = [
  { degree: 'M.S. Computer Science', level: 'M.S.', area: 'Computer Science', start: '2024-08', end: '2026-05', score: '3.99/4.00', school: 'Georgia State University', detail: 'Aug 2024 – May 2026 · GPA 3.99/4.00' },
  { degree: 'B.Tech Computer Science', level: 'B.Tech', area: 'Computer Science', score: '9.1/10', school: 'Gokaraju Rangaraju Institute of Engineering and Technology', detail: 'CGPA 9.1/10' },
]

export const skills = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Angular', 'HTML', 'CSS'],
  Backend: ['Node.js', 'Python', 'Java', 'Spring Boot', 'FastAPI', 'Django', 'REST APIs', 'GraphQL'],
  'AI / ML': ['LangChain', 'OpenAI API', 'RAG', 'Vector embeddings', 'PyTorch', 'TensorFlow', 'OpenCV'],
  'Cloud and data': ['AWS Lambda', 'S3', 'Cognito', 'CloudFront', 'PostgreSQL', 'MongoDB', 'MySQL'],
  Delivery: ['Git', 'CI/CD', 'Docker', 'Jest', 'Cypress'],
}
