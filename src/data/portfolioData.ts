import {
  ConsultingOffering,
  ExperienceRole,
  NavItem,
  ProjectItem,
  ServiceCard,
  TechCategory,
  WhyWorkWithMePoint,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Rajib Sengupta',
  headline: 'Independent Consultant & AI Solutions Builder',
  tagline: 'AI Solutions | Workflow Automation | Digital Transformation | AI-Assisted Web Development',
  missionStatement:
    'Helping small businesses with Websites and Automation | AI Workflow Automation (n8n) | Digital Transformation | Building Practical AI Solutions',
  heroDescription:
    '20+ years of enterprise IT, ERP consulting and program leadership — now helping businesses use AI, automation and modern web technologies to solve practical business problems.',
  availabilityStatus: 'Available for Consulting & Freelance Projects',
  quote:
    "I don't believe in technology for technology's sake. I focus on finding practical applications of technology that create measurable business value.",
  email: 'rajib.sengupta.09@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rajibsengupta',
  linkedinDisplay: 'linkedin.com/in/rajibsengupta',
  resumePath: '/Profile.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'tech', label: 'AI & Tech', href: '#tech' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'why-me', label: 'Why Work With Me', href: '#why-me' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    description:
      'Practical AI applications using LLMs, prompt engineering, and emerging AI technologies tailored to solve real operational bottlenecks.',
    iconName: 'BrainCircuit',
    deliverables: [
      'Custom LLM application prototyping',
      'Context-grounded prompt architectures',
      'Domain-specific workflow agents',
      'Knowledge retrieval (RAG) setups',
    ],
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    description:
      'Designing robust business workflows using n8n, AI agents, and integration tools to eliminate repetitive manual tasks.',
    iconName: 'Workflow',
    deliverables: [
      'n8n orchestration pipelines',
      'Cross-platform API integrations',
      'Automated data ingestion & alerts',
      'Error-resilient background processing',
    ],
  },
  {
    id: 'ai-assisted-web-dev',
    title: 'AI-Assisted Web Development',
    description:
      'Building modern, responsive websites and web applications with rapid delivery using AI-assisted development and vibe coding methods.',
    iconName: 'CodeXml',
    deliverables: [
      'High-performance static & dynamic sites',
      'Clean modern component architecture',
      'Tailwind CSS & responsive layouts',
      'Rapid interactive prototyping',
    ],
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation',
    description:
      'Guiding small businesses and organizations to transition seamlessly from manual, disconnected processes to efficient digital workflows.',
    iconName: 'Sparkles',
    deliverables: [
      'Current-state process mapping',
      'Tool consolidation & digital roadmaps',
      'Change enablement & adoption',
      'Cloud & web tool rollouts',
    ],
  },
  {
    id: 'ai-content-marketing',
    title: 'AI Content & Marketing',
    description:
      'Implementing AI-assisted content pipelines, structured digital marketing workflows, and targeted campaign support.',
    iconName: 'Megaphone',
    deliverables: [
      'AI content generation workflows',
      'Campaign pipeline automation',
      'Multi-channel messaging consistency',
      'Marketing asset organization',
    ],
  },
  {
    id: 'process-improvement',
    title: 'Business Process Improvement',
    description:
      'Applying structured enterprise process thinking and lean technology to simplify operations and elevate organizational efficiency.',
    iconName: 'TrendingUp',
    deliverables: [
      'Bottleneck elimination & cycle reduction',
      'Operational SOP digitalization',
      'Structured handoff optimization',
      'Measurable efficiency metrics',
    ],
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    description: 'Modern generative AI architectures, prompt design, and retrieval systems applied to practical use cases.',
    accentColor: 'indigo',
    skills: [
      'Generative AI',
      'Large Language Models (LLMs)',
      'Prompt Engineering',
      'RAG (Retrieval-Augmented Generation)',
      'LangChain',
    ],
  },
  {
    id: 'automation',
    name: 'Automation',
    description: 'Autonomous event-driven pipelines and orchestration engines that connect business applications.',
    accentColor: 'blue',
    skills: [
      'n8n',
      'AI Workflow Automation',
      'Workflow Orchestration',
      'Webhook & API Integration',
      'Data Transformation',
    ],
  },
  {
    id: 'web-dev',
    name: 'Web & Development',
    description: 'Modern web stack leveraging AI-assisted coding paradigms for high velocity and pristine code quality.',
    accentColor: 'teal',
    skills: [
      'Next.js',
      'React',
      'JavaScript',
      'TypeScript',
      'Tailwind CSS',
      'AI-assisted development',
      'Vibe Coding',
      'Low-Code Development',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Technology',
    description: 'Decades of foundational ERP, supply chain, and financial systems experience across global enterprises.',
    accentColor: 'slate',
    skills: [
      'Oracle',
      'SAP',
      'PeopleSoft',
      'ERP Systems',
      'Finance Workflows',
      'Supply Chain Management',
    ],
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'cognizant',
    company: 'Cognizant',
    role: 'Associate Director / Delivery Manager',
    period: '2004 – 2020',
    duration: '15+ Years',
    summary:
      'Led large-scale global IT delivery organizations, managing multi-million dollar portfolios and complex enterprise ERP implementations for international tier-1 clients.',
    highlights: [
      'Managed global IT delivery programs spanning multi-national client engagements.',
      'Managed an approximately $7M/year portfolio across 15 accounts with strong governance and SLA delivery.',
      'Led an 80+ FTE global delivery organization across diverse technical and functional practices.',
      'Drove SAP QA and ERP delivery across major international enterprise clients.',
      'Deep functional and technical delivery across SAP Finance, MM/SRM, HCM, and related enterprise technologies.',
    ],
    technologies: ['SAP ERP', 'SAP Finance', 'SAP MM/SRM', 'SAP HCM', 'Program Governance', 'Global Delivery'],
  },
  {
    id: 'covansys',
    company: 'Covansys',
    role: 'Functional Lead',
    period: '2003 – 2004',
    duration: '1 Year',
    summary:
      'Served as PeopleSoft Functional Lead supporting critical enterprise Finance and Supply Chain application environments.',
    highlights: [
      'Led PeopleSoft Functional track for Finance and Supply Chain application support.',
      'Executed business process improvement and operational stabilization initiatives.',
      'Established knowledge management frameworks and best-practice documentation.',
      'Managed structured regression testing and functional release validation.',
    ],
    technologies: ['PeopleSoft', 'Finance Modules', 'Supply Chain', 'Process Improvement', 'QA & Regression Testing'],
  },
  {
    id: 'quest-syscon',
    company: 'Quest Syscon International',
    role: 'Project Lead',
    period: '2000 – 2002',
    duration: '2 Years',
    summary:
      'Led core project execution for financial ERP implementations and legacy system integrations.',
    highlights: [
      'Spearheaded end-to-end Financial ERP implementations for corporate clients.',
      'Designed and deployed integrated Finance and Supply Chain business modules.',
      'Architected ERP and legacy system integration bridges to ensure clean data transitions.',
    ],
    technologies: ['Financial ERP', 'Supply Chain Modules', 'Legacy System Integration', 'Project Leadership'],
  },
  {
    id: 'tata-steel',
    company: 'Tata Steel',
    role: 'Supply Chain Functional',
    period: '1987 – 2000',
    duration: '13 Years',
    summary:
      'Built foundational business process expertise across purchasing, inventory, and comprehensive enterprise computerisation initiatives.',
    highlights: [
      'Led purchasing and inventory operational functional tracks in large-scale industrial operations.',
      'Key contributor to business process computerisation transitions across core departments.',
      'Deep functional ownership across Requisitioning, Purchase Enquiry, and Purchase Orders.',
      'Streamlined physical receiving, inspection flows, and central stock management operations.',
    ],
    technologies: ['Purchasing Operations', 'Inventory Control', 'Process Computerisation', 'Stock Management'],
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'personal-portfolio',
    title: 'Rajib Sengupta Personal Website',
    category: 'AI-Assisted Web & Personal Brand',
    badge: 'AI-Assisted Web',
    description:
      'AI-assisted development of a modern personal website combining professional experience, technology interests, projects, and structured consulting offerings.',
    longDescription:
      'A responsive, high-performance static website architected with Next.js paradigms, TypeScript, and Tailwind CSS. Built utilizing AI-assisted development and vibe coding to iterate rapidly on layout, typography, and interactive components while maintaining pristine performance and clean semantic structure.',
    tags: ['AI-assisted Development', 'Full Stack', 'Web', 'Vibe Coding'],
    problemSolved:
      'Presenting 20+ years of high-level enterprise IT and program management experience alongside modern AI experimentation and automation capabilities in an approachable, polished format.',
    solutionArchitecture: [
      'Single-page architecture with smooth-scrolling section navigation',
      'Accessible dark/light color themes using CSS design tokens',
      'Component-driven modular architecture for easy maintenance',
      'Fully static build with zero server overhead and instant load times',
    ],
    workflowSteps: [
      { step: '1. Brand Positioning', detail: 'Framed narrative bridging 20+ yrs enterprise IT to practical AI.' },
      { step: '2. Component Design', detail: 'Built interactive visual timeline, service cards, and tech chips.' },
      { step: '3. AI-Assisted Iteration', detail: 'Rapidly coded and refined interactive state with AI tooling.' },
      { step: '4. Optimization', detail: 'Verified zero-dependency static deployment compatibility for Vercel.' },
    ],
    keyOutcomes: [
      'Sub-second load times with zero server requirements',
      'Clear, trust-inspiring positioning for consulting clients',
      'Accessible across mobile, tablet, and widescreen viewports',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Vite / Next.js Patterns'],
  },
  {
    id: 'training-education-portal',
    title: 'Training & Education Digital Platform',
    category: 'Digital Platform & Marketing Workflows',
    badge: 'Digital Workflows',
    description:
      'A comprehensive digital platform incorporating AI-assisted content creation, structured digital workflows, and Meta Ads-based marketing pipelines.',
    longDescription:
      'An end-to-end digital enablement solution designed for training and educational delivery. Combines an engaging web interface with automated AI content generation pipelines and Meta Ads integration to streamline course promotion and student onboarding.',
    tags: ['AI', 'Digital Workflows', 'Marketing', 'Automation'],
    problemSolved:
      'Educational offerings often face bottlenecks in content turnaround, manual campaign setup, and fragmented student communication.',
    solutionArchitecture: [
      'AI-assisted content drafting for course modules and promotional collateral',
      'Structured webhook triggers connecting ad leads to onboarding flows',
      'Responsive web portal with clear curriculum display and registration paths',
      'Automated email and notification triggers for enrolled participants',
    ],
    workflowSteps: [
      { step: '1. Workflow Mapping', detail: 'Mapped student journey from ad impression to course completion.' },
      { step: '2. AI Content Engine', detail: 'Integrated LLM prompts to assist syllabus creation and marketing copy.' },
      { step: '3. Lead Automation', detail: 'Configured webhook pipelines capturing ad leads into active workflows.' },
      { step: '4. Portal Launch', detail: 'Deployed mobile-optimized frontend for accessible user onboarding.' },
    ],
    keyOutcomes: [
      'Reduced manual content formatting time significantly',
      'Seamless lead-to-onboarding automation pipeline',
      'Unified digital presence for educational programs',
    ],
    technologies: ['AI Prompt Workflows', 'n8n Automation', 'Meta Ads Integration', 'Web Platform'],
  },
  {
    id: 'ai-workflow-automation',
    title: 'AI-Powered Workflow Automation',
    category: 'Orchestration & Agentic Systems',
    badge: 'n8n & LLM Systems',
    description:
      'Exploration and implementation of practical business automation workflows using n8n orchestration and Generative AI agents.',
    longDescription:
      'Practical enterprise-grade automation flows that leverage n8n as the orchestrator to ingest unstructured inputs (emails, documents, forms), process them through LLM reasoning steps, and update downstream databases and business tools reliably.',
    tags: ['n8n', 'Generative AI', 'Automation', 'LLM'],
    problemSolved:
      'Businesses waste hundreds of hours manually parsing emails, categorizing inquiries, and copying data between disconnected business applications.',
    solutionArchitecture: [
      'n8n node orchestrator with webhook endpoints and scheduled cron triggers',
      'LLM reasoning nodes executing structured prompt templates with JSON schema outputs',
      'Conditional branching logic for edge-case handling and human-in-the-loop review',
      'Downstream API connectors updating CRM, communication channels, and spreadsheets',
    ],
    workflowSteps: [
      { step: '1. Ingestion', detail: 'Listen for inbound webhooks, emails, or scheduled trigger events.' },
      { step: '2. AI Extraction', detail: 'Prompt LLM to extract structured fields, intent, and priority tags.' },
      { step: '3. Validation', detail: 'Verify payload against strict schema and validate routing rules.' },
      { step: '4. Dispatch', detail: 'Automatically push updates to target systems and dispatch notifications.' },
    ],
    keyOutcomes: [
      'End-to-end automation of complex multi-step data tasks',
      'Zero manual data re-entry errors across integrated tools',
      'Scalable, low-maintenance workflow architecture',
    ],
    technologies: ['n8n', 'Generative AI', 'REST APIs', 'Prompt Engineering', 'JSON Schema'],
  },
];

export const WHY_WORK_WITH_ME: WhyWorkWithMePoint[] = [
  {
    id: 'enterprise-experience',
    title: '20+ Years of Enterprise Experience',
    subtitle: 'Deep Foundation',
    description:
      'Deep understanding of business processes, ERP systems, and enterprise technology derived from two decades leading global programs at top-tier organizations.',
    iconName: 'Building2',
    keyPillars: [
      'Global delivery governance ($7M+ portfolio leadership)',
      'Enterprise ERP, Finance, and Supply Chain mastery',
      'Process maturity, QA standards, and risk mitigation',
    ],
  },
  {
    id: 'practical-ai-mindset',
    title: 'Practical AI Mindset',
    subtitle: 'Real-World Value',
    description:
      'Focus on useful, measurable applications of AI that solve concrete business problems rather than chasing hype or experimenting for its own sake.',
    iconName: 'Target',
    keyPillars: [
      'Pragmatic ROI-driven AI implementation',
      'Elimination of operational friction points',
      'No unnecessary complexity or over-engineering',
    ],
  },
  {
    id: 'business-technology-bridge',
    title: 'Business + Technology',
    subtitle: 'Dual Fluency',
    description:
      'Rare ability to speak both languages fluently — translating executive business goals and operational nuances directly into robust technical implementation.',
    iconName: 'Layers',
    keyPillars: [
      'Clear translation between stakeholders & technical builders',
      'Process-first architecture before tool selection',
      'Strategic digital roadmapping with tangible steps',
    ],
  },
  {
    id: 'hands-on-builder',
    title: 'Hands-On Builder',
    subtitle: 'Active Practitioner',
    description:
      'Actively experimenting with and building real solutions every day using modern AI tools, n8n automation, and rapid web development frameworks.',
    iconName: 'Wrench',
    keyPillars: [
      'Daily hands-on building with n8n, LLMs, and modern web',
      'Fast prototyping and agile delivery cycles',
      'Continuous adoption of best-in-class practical tech',
    ],
  },
];

export const CONSULTING_SERVICES: ConsultingOffering[] = [
  {
    id: 'ai-website-dev',
    title: 'AI-Assisted Website Development',
    category: 'Web & Digital',
    description: 'High-speed development of responsive, modern business websites and landing pages.',
    badge: 'Popular',
  },
  {
    id: 'ai-workflow-auto',
    title: 'AI Workflow Automation',
    category: 'AI & Automation',
    description: 'Automating multi-step operational tasks by embedding LLM intelligence into daily workflows.',
    badge: 'Core Focus',
  },
  {
    id: 'n8n-automation',
    title: 'n8n Automation Architecture',
    category: 'AI & Automation',
    description: 'Design and deployment of robust, self-hosted or cloud n8n integration pipelines.',
    badge: 'Specialty',
  },
  {
    id: 'ai-content-workflows',
    title: 'AI Content Workflows',
    category: 'AI & Automation',
    description: 'Structured pipelines for creating, organizing, and distributing marketing and educational material.',
  },
  {
    id: 'llm-apps',
    title: 'LLM-Based Applications',
    category: 'AI & Automation',
    description: 'Custom AI applications tailored to domain-specific business queries and customer interactions.',
  },
  {
    id: 'rag-solutions',
    title: 'Basic RAG Solutions',
    category: 'AI & Automation',
    description: 'Knowledge base grounding to let AI interact safely and accurately with company documents.',
  },
  {
    id: 'digital-enablement',
    title: 'Digital Enablement for Small Businesses',
    category: 'Web & Digital',
    description: 'Helping entrepreneurs and professionals adopt modern digital tools to streamline operations.',
  },
  {
    id: 'training-edu-tech',
    title: 'Training & Education Technology Solutions',
    category: 'Web & Digital',
    description: 'Digital platform setups, course delivery architecture, and student workflow automation.',
  },
  {
    id: 'process-improvement-consulting',
    title: 'Business Process Improvement',
    category: 'Enterprise & Process',
    description: 'Operational analysis to eliminate manual waste, reduce cycle times, and optimize handoffs.',
  },
  {
    id: 'erp-advisory',
    title: 'ERP Advisory & Transformation',
    category: 'Enterprise & Process',
    description: 'Strategic advisory drawing on 20+ years of SAP, PeopleSoft, and enterprise ERP leadership.',
  },
];
