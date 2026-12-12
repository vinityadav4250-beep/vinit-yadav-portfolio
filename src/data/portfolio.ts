/**
 * ALL editable content lives here. Change text, links and lists without touching components.
 */

export const profile = {
  name: 'Vinit Yadav',
  brand: 'vinit.dev',
  designation: '.NET Full Stack Developer',
  experience: '4+ Years',
  company: 'EBIXCASH',
  location: 'Noida, India',
  /** set to false to hide the "available" badge */
  available: true,
  availableLabel: 'Available for opportunities',
  email: 'Vinityadav4250@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vinit-yadav-21ba641a5',
  github: 'https://github.com/vinityadav4250-beep',
  resumeUrl: `${import.meta.env.BASE_URL}resume/Vinit_Yadav_Resume.pdf`,
  resumeFileName: 'Vinit_Yadav_DotNet_Resume.pdf',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  lines: ['Building Digital', 'Experiences That', 'Make an Impact.'],
  /** the line that receives the gradient treatment (0-based) */
  gradientLine: 2,
  subtitle:
    "I'm a Full Stack .NET Developer specializing in scalable backend systems, modern web applications and powerful API integrations.",
}

export const about = {
  heading: 'Engineering Ideas Into Reality.',
  paragraphs: [
    "I'm a Full Stack Software Engineer at EBIXCASH with 4+ years of experience building the systems behind insurance and CRM platforms that handle thousands of daily transactions. Most of my work lives in C#, .NET Core and ASP.NET Core on the backend, with React on the front end.",
    'My journey started on the Vehicle Insurance platform, writing features for quotes, policy issuance and renewals. In 2024 I moved to the Life Insurance platform, and since 2025 I have been part of the CRM revamp, each step widening my scope into API design, third-party integrations and cross-team API contracts.',
    'I am at my best when something is broken in production: trace the request end to end, check what external services actually returned, find the edge case nobody planned for, and fix it so it stays fixed.',
  ],
  strengths: [
    'Third-party API integrations',
    'Enterprise application development',
    'Database optimization',
    'Insurance domain applications',
    'Backend architecture',
    'Full-stack development',
  ],
}

/** Only resume-backed numbers. */
export const stats = [
  { value: 4, suffix: '+', label: 'Years of professional experience' },
  { value: 30, suffix: '%', label: 'Fewer data retrieval errors across insurance modules' },
  { value: 25, suffix: '%', label: 'Faster API responses through database optimization' },
  { value: 40, suffix: '%', label: 'Less manual processing in life insurance workflows' },
  { value: 20, suffix: '%', label: 'Higher development velocity with AI-assisted practices' },
]

export interface SkillGroup {
  id: string
  title: string
  accent: 'violet' | 'electric' | 'sunset' | 'blush'
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  { id: 'backend', title: 'Backend', accent: 'violet', skills: ['C#', '.NET Core', 'ASP.NET Core', 'Web API', 'Entity Framework', 'LINQ'] },
  { id: 'frontend', title: 'Frontend', accent: 'electric', skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { id: 'database', title: 'Database', accent: 'blush', skills: ['SQL Server', 'MySQL', 'MongoDB', 'PostgreSQL'] },
  { id: 'cloud', title: 'Cloud & Tools', accent: 'sunset', skills: ['Azure', 'Git', 'Postman', 'DevOps'] },
]

export const otherTools = [
  'ADO.NET',
  'Redux',
  'Vite',
  'REST APIs',
  'Azure DevOps',
  'Docker',
  'GitLab CI/CD',
  'AWS (Basic)',
  'GitHub',
  'GitLab',
  'Visual Studio',
  'VS Code',
  'GitHub Copilot',
  'Cursor',
]

export interface Project {
  id: string
  title: string
  kind: string
  description: string
  tech: string[]
  features: string[]
  architecture: string[]
  note: string
  accent: SkillGroup['accent']
  status?: string
  /** photo in public/. When missing, a drawn preview is used instead. */
  image?: string
  imageAlt?: string
}

export const featuredProjects: Project[] = [
  {
    id: 'vehicle-crm',
    title: 'Vehicle Insurance CRM',
    kind: 'Enterprise insurance platform',
    description:
      'Enterprise vehicle insurance CRM with multi-insurer integrations, quotation management, proposal workflows, payment processing, KYC and policy document handling.',
    tech: ['C#', 'ASP.NET Core', 'Web API', 'MySQL', 'React'],
    features: [
      'Multi-insurer integrations',
      'Quotation management',
      'Proposal workflows',
      'Payment processing',
      'KYC handling',
      'Policy document handling',
      'Renewals & endorsements',
    ],
    architecture: [
      'REST and SOAP provider integration services',
      'Caching for real-time premium calculation',
      'Data sync and compliance with external providers',
    ],
    note: 'Company project: the source code and a live demo are not public.',
    accent: 'violet',
    image: 'projects/vehicle-insurance.webp',
    imageAlt: 'Illustrative photo of a car on an open road at sunset',
  },
  {
    id: 'driveiq',
    title: 'DriveIQ AI',
    kind: 'Product concept',
    status: 'In progress',
    description:
      'Vehicle insurance and finance technology product concept focused on intelligent workflows and SaaS capabilities.',
    tech: ['.NET', 'React', 'AI integrations', 'Databases (where implemented)'],
    features: ['Vehicle finance insights', 'Insurance intelligence', 'Risk assessment signals', 'AI-assisted recommendations'],
    architecture: ['Concept stage: architecture being designed', 'Builds on insurance-domain experience'],
    note: 'Independent concept in development, not a released product.',
    accent: 'electric',
    image: 'projects/driveiq.webp',
    imageAlt: 'Illustrative photo of an in-car touchscreen showing navigation',
  },
  {
    id: 'api-integrations',
    title: 'Third-Party API Integrations',
    kind: 'Integration engineering',
    description: 'Integration engineering involving insurer quotation, proposal, KYC, payment and policy download workflows.',
    tech: ['C#', 'REST APIs', 'JSON', 'SQL', 'Encryption', 'Third-party services'],
    features: ['Insurer quotation', 'Proposal submission', 'KYC verification', 'Payment processing', 'Policy download'],
    architecture: ['Request/response validation against external contracts', 'Error handling and edge-case coverage', 'Encrypted payload exchange'],
    note: 'Company work: integration code and provider details are confidential.',
    accent: 'blush',
  },
]

export const moreProjects: Project[] = [
  {
    id: 'crm-revamp',
    title: 'CRM System Revamp',
    kind: 'Enterprise CRM · 2025 to present',
    description:
      'REST APIs for user management, leads, ticketing and customer lifecycle, secured with JWT role-based access and multi-tenant data isolation.',
    tech: ['.NET Core', 'ASP.NET Core', 'React', 'SQL Server', 'JWT'],
    features: ['User management', 'Lead tracking', 'Ticketing system', 'Customer lifecycle', 'Multi-tenant architecture', 'Role-based authentication', 'Server-side pagination & filtering'],
    architecture: ['ASP.NET Core + EF Core REST API layer', 'JWT RBAC with per-tenant data isolation', 'SQL Server stored procedures for heavy queries'],
    note: 'Company project: the source code and a live demo are not public.',
    accent: 'sunset',
    image: 'projects/crm-revamp.webp',
    imageAlt: 'Illustrative photo of analytics charts on a laptop screen',
  },
  {
    id: 'life-insurance',
    title: 'Life Insurance Management System',
    kind: 'Insurance platform · 2024 to present',
    description:
      'Policy administration, claims and CRM platform. Integrated multiple insurer APIs for verification, premium calculation and claim status, reducing manual processing by 40%.',
    tech: ['.NET Core', 'ASP.NET MVC', 'SQL Server', 'REST APIs'],
    features: ['Policy administration', 'Claims management', 'Premium calculation', 'Insurer API integrations', 'Policy verification', 'Automated workflows'],
    architecture: ['Layered architecture with repository pattern', 'Dependency injection for testable services', 'Adapter layer per insurer API'],
    note: 'Company project: the source code and a live demo are not public.',
    accent: 'electric',
    image: 'projects/life-insurance.webp',
    imageAlt: 'Illustrative photo of a family at sunset',
  },
]

export const experience = {
  company: 'EBIXCASH',
  role: 'Backend / Full-Stack Engineer (.NET Core)',
  period: 'September 2022 to Present',
  location: 'Noida, India',
  technologies: ['C#', 'ASP.NET Core', 'EF Core', 'React', 'Redux', 'SQL Server', 'MySQL', 'Azure DevOps', 'GitLab CI/CD', 'Docker'],
  milestones: [
    { year: '2022', title: 'Vehicle Insurance Platform', text: 'Feature development for 4W/2W quotes, issuance, renewals and endorsements.' },
    { year: '2024', title: 'Life Insurance Platform', text: 'Policy administration, claims and insurer API integrations.' },
    { year: '2025', title: 'CRM Revamp', text: 'API design, multi-tenant role-based access and cross-team API contracts.' },
  ],
  responsibilities: [
    'Developed production REST APIs using C#, ASP.NET Core and Entity Framework Core for insurance and CRM platforms.',
    'Built React and Redux front-end modules with reusable components, integrated with .NET APIs.',
    'Integrated third-party REST and SOAP APIs, including insurer, payment and KYC services.',
    'Optimized SQL queries, stored procedures and database operations on SQL Server and MySQL.',
    'Implemented OAuth 2.0, JWT authentication and role-based access control.',
    'Troubleshot production API, database and integration failures by tracing request flows.',
    'Worked with Azure DevOps, GitLab CI/CD and Docker for testing and deployments.',
    'Reviewed peer-written and AI-generated code and used AI-assisted tools to speed up delivery.',
  ],
}

export interface Certification {
  title: string
  issuer: string
  platform: string
  kind: string
  date: string
  isoDate: string
  skills: string[]
  url: string
}

export const certifications: Certification[] = [
  {
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn',
    platform: 'LinkedIn Learning',
    kind: 'Learning path',
    date: 'Sep 29, 2026',
    isoDate: '2026-09-29',
    skills: ['Microsoft Copilot', 'Generative AI', 'Responsible AI'],
    url: 'https://www.linkedin.com/learning/certificates/3b5e2a8022d47b2ba64739cccdf79fa6ddb5d66488068b03138cd1729ca7ff7b',
  },
  {
    title: 'Microsoft Azure AI Essentials Professional Certificate',
    issuer: 'Microsoft & LinkedIn',
    platform: 'LinkedIn Learning',
    kind: 'Professional certificate',
    date: 'Sep 22, 2026',
    isoDate: '2026-09-22',
    skills: ['Machine Learning', 'Azure AI Studio', 'Generative AI'],
    url: 'https://lnkd.in/dGwZ-KCs',
  },
  {
    title: 'Introduction to Generative AI and Agents',
    issuer: 'Microsoft',
    platform: 'Microsoft Learn',
    kind: 'Course badge',
    date: 'Aug 3, 2026',
    isoDate: '2026-08-03',
    skills: ['Generative AI', 'AI Agents', 'Azure AI'],
    url: 'https://learn.microsoft.com/api/achievements/share/en-us/VinitYadav-4064/NQDQU82F?sharingId=3376AD0349DF726D',
  },
  {
    title: 'Describe the Core Architectural Components of Azure',
    issuer: 'Microsoft',
    platform: 'Microsoft Learn',
    kind: 'Course badge',
    date: 'Aug 3, 2026',
    isoDate: '2026-08-03',
    skills: ['Microsoft Azure', 'Cloud Architecture', 'Cloud Computing'],
    url: 'https://learn.microsoft.com/api/achievements/share/en-us/VinitYadav-4064/WMBM9D3N?sharingId=3376AD0349DF726D',
  },
]
