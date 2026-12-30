/**
 * Standalone static data powering `/about` (intentionally decoupled from the backend API
 * so the page renders instantaneously with zero spinners or errors).
 * Structured cleanly for straightforward API re-wiring later.
 */

export type SkillLogoKey =
  | 'python'
  | 'fastapi'
  | 'javascript'
  | 'sql'
  | 'graphql'
  | 'postgresql'
  | 'redis'
  | 'sqlalchemy'
  | 'celery'
  | 'qdrant'
  | 'langchain'
  | 'rag'
  | 'react'
  | 'aws'
  | 'docker'
  | 'git';

export interface SkillGroup {
  category: string;
  items: { key: SkillLogoKey; label: string }[];
}

export interface ContactItem {
  id: 'instagram' | 'linkedin' | 'gmail' | 'whatsapp';
  label: string;
  href: string;
  tooltip: string;
  external: boolean;
}

export interface EducationItem {
  institution: string;
  credential: string;
  period: string;
}

export interface HobbyItem {
  label: string;
  description: string;
}

export interface FocusItem {
  title: string;
  description: string;
}

export const aboutData = {
  heading: 'ABOUT ME',
  availability:
    'Open to Backend & AI Engineering roles — eager to learn fast, own systems, and ship.',
  paragraphs: [
    "I'm Devarya Sen, a backend and AI/ML engineer based in Kolkata (B.Tech CSE AI/ML, VIT Bhopal) focused on building FastAPI services, PostgreSQL & Redis pipelines, and AWS cloud infrastructure that stay clean and predictable under real workloads.",
    "I'm deeply drawn to Agentic RAG and applied AI—not flashy weekend wrappers, but retrieval pipelines, tool-using agents, reranking, guardrails, and measurable evaluations built to solve actual business problems (like turning raw operational reports into structured insights, cutting manual review time, and making massive technical knowledge bases reliably searchable).",
    "I care about understanding systems down to the mechanics, picking up unfamiliar stacks quickly, and working on hard engineering problems with people who take craft seriously. Whether it's migrating workloads to AWS, designing strict RBAC and multi-tenant backends, or tuning retrieval precision from the ground up, I'm here to learn relentlessly and ship work that actually matters.",
  ],
  focusItems: [
    {
      title: 'Agentic RAG & Retrieval Quality',
      description:
        'Building multi-step retrieval and reasoning workflows with LangChain, Qdrant, cross-encoder reranking, LLM guardrails, and automated faithfulness/relevancy evals.',
    },
    {
      title: 'Production Backend Systems',
      description:
        'Architecting event-driven FastAPI backends, fine-grained RBAC, multi-tenant data isolation, async Celery/Redis queues, and clean PostgreSQL schemas.',
    },
    {
      title: 'Cloud & Engineering Depth',
      description:
        'Applying AWS architecture patterns (SAA-C03), containerizing services with Docker, and constantly sharpening algorithms, system design, and real-world product execution.',
    },
  ] as FocusItem[],
  portraitQuote:
    "Well, if you've come here, either you love me or you want to hire me. For either, contact me.",
  skillGroups: [
    {
      category: 'Backend & Languages',
      items: [
        { key: 'python', label: 'Python' },
        { key: 'fastapi', label: 'FastAPI' },
        { key: 'javascript', label: 'JavaScript' },
        { key: 'sql', label: 'SQL' },
        { key: 'graphql', label: 'GraphQL' },
      ],
    },
    {
      category: 'Data & Async',
      items: [
        { key: 'postgresql', label: 'PostgreSQL' },
        { key: 'redis', label: 'Redis' },
        { key: 'sqlalchemy', label: 'SQLAlchemy' },
        { key: 'celery', label: 'Celery' },
        { key: 'qdrant', label: 'Qdrant' },
      ],
    },
    {
      category: 'AI / ML',
      items: [
        { key: 'langchain', label: 'LangChain' },
        { key: 'rag', label: 'RAG / LLMs' },
      ],
    },
    {
      category: 'Frontend & Cloud / DevOps',
      items: [
        { key: 'react', label: 'React' },
        { key: 'aws', label: 'AWS' },
        { key: 'docker', label: 'Docker' },
        { key: 'git', label: 'Git' },
      ],
    },
  ] as SkillGroup[],
  contacts: [
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/devarya.sen1/',
      tooltip: '@devarya.sen1',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/devaryasen', // TODO: verify LinkedIn handle
      tooltip: 'LinkedIn',
      external: true,
    },
    {
      id: 'gmail',
      label: 'Gmail',
      href: 'mailto:devarya.sen1@gmail.com',
      tooltip: 'devarya.sen1@gmail.com',
      external: false,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://wa.me/917829153399',
      tooltip: 'Chat on WhatsApp',
      external: true,
    },
  ] as ContactItem[],
  education: [
    {
      institution: 'VIT Bhopal (Vellore Institute of Technology)',
      credential: 'B.Tech — Computer Science & Engineering (AI/ML)',
      period: '2024 – 2028',
    },
    {
      institution: 'Kendriya Vidyalaya (KV)',
      credential: 'Primary, Secondary & Senior Secondary',
      period: '2012 – 2024',
    },
  ] as EducationItem[],
  hobbies: [
    {
      label: 'Books',
      description:
        'Philosophy & fiction with bite: Kant, Voltaire, Dostoevsky, Kafka, Camus, Marcus Aurelius.',
    },
    {
      label: 'Movies',
      description:
        'From Satyajit Ray & Ritwik Ghatak to Fincher, Scorsese, Coppola, Nolan, and Bong Joon-ho.',
    },
    {
      label: 'Music',
      description:
        'Late-night listening, timeless records, and whatever keeps the terminal flowing.',
    },
  ] as HobbyItem[],
} as const;
