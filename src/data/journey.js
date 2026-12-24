/**
 * "The Move to AI" timeline.
 *
 * type:
 *   'role'  — a card with period, title, subtitle, summary and highlights
 *   'quote' — a large serif statement (the shift / the goal)
 * variant (role cards): 'default' | 'highlight' | 'featured'
 * accent (quotes): 'violet' | 'lavender'; emphasis: medium-weight text
 * tone: colour tweaks for an individual entry (kept from the original design).
 */
export const journeyIntro = {
  eyebrow: '02 - the journey',
  title: 'The Move to AI',
  lead: 'A journey from software engineering to AI, building intelligent systems through industry experience, research, and hands-on projects',
};

export const journey = [
  {
    type: 'role',
    variant: 'default',
    icon: 'server',
    period: 'Aug 2022 - Aug 2023',
    title: 'Learning to build reliable systems',
    subtitle: 'Graduate Software Engineer · IG Group (FTSE 100), Bangalore',
    summary:
      'My first role after university involved building backend systems for an online trading platform, working on services that supported critical financial workflows.',
    highlights: [
      'Built Spring Boot microservices for financial-instrument lifecycle inside a distributed architecture of 20+ services',
      'Contributed to systems processing ~1.5M transactions daily, gaining experience with scalable, production-grade engineering',
    ],
    tone: {
      subtitle: '#D3C8F3',
      summary: '#E2DFED',
      highlights: ['#EAE7F4', '#D5D0E4'],
    },
  },
  {
    type: 'role',
    variant: 'highlight',
    icon: 'sparkles',
    period: 'Sep 2023 - Aug 2025',
    title: 'Expanding into AI',
    subtitle: 'Associate Software Engineer, AI & Backend · IG Group (FTSE 100), Bangalore',
    summary:
      'As I grew into the role, I started taking on AI-focused initiatives alongside my backend work. Building GenAI features in production sparked my interest in understanding how these systems could be designed, integrated, and scaled beyond experimentation.',
    highlights: [
      'Shipped a production GenAI feature (LLM APIs + prompt engineering) that cut content turnaround ~40%',
      'Designed RAG retrieval pipelines with embeddings + semantic search, cutting manual lookups ~30%',
      'Built GitLab CI/CD with automated testing & security scanning, halving release cycles in a regulated environment',
    ],
    tone: {
      subtitle: '#F8EFF7',
      summary: '#E3DFF1',
      highlights: ['#DFDBED', '#DFDBED', '#DFDBED'],
    },
  },
  {
    type: 'quote',
    icon: 'lightbulb',
    accent: 'violet',
    label: 'the shift',
    emphasis: true,
    text: 'Building GenAI features shifted my curiosity from using models to understanding them. I wanted to explore how these systems were designed, trained, and brought into real-world applications.',
  },
  {
    type: 'role',
    variant: 'featured',
    icon: 'plane',
    period: '2025 — present',
    title: 'Deepening AI Foundations',
    subtitle: 'MSc Advanced Artificial Intelligence · University College Dublin · 2025–2026',
    summary:
      'After working with GenAI in industry, I decided to go deeper into the foundations behind the technology. I moved to Dublin to study AI more formally and exploring the models, methods, and engineering principles behind the systems.',
    highlights: [
      'Diving into machine learning, deep learning, NLP, transformers, generative AI, and the foundations behind modern AI models',
      'Exploring responsible AI, explainability, AI ethics, and human-centred approaches to designing intelligent systems',
      'Applying these concepts through practical projects involving LLMs, Fine-tuning, RAG, AI workflows, and real-world use cases',
    ],
    tone: {
      subtitle: '#E8E2F8',
      summary: '#F5F5F7',
      highlights: ['#D8D0F1', '#D8D0F1', '#D8D0F1'],
    },
  },
  {
    type: 'quote',
    icon: 'target',
    accent: 'lavender',
    label: 'the goal',
    emphasis: false,
    text: 'To build AI systems that combine strong engineering foundations with modern AI, creating products that are practical, scalable, and useful in the real world.',
  },
];

/** Sidebar: work experience. */
export const experience = {
  company: 'IG Group',
  companyNote: '(FTSE 100)',
  location: 'Bangalore, India',
  roles: [
    {
      period: 'SEP 2023 - AUG 2025',
      title: 'Associate Software Engineer',
      team: '(AI & Backend)',
      description:
        'Developed backend services and AI-driven features, while improving engineering workflows through CI/CD automation, supporting cloud initiatives, and providing production on-call support.',
      color: '#DFDBED',
    },
    {
      period: 'AUG 2022 - AUG 2023',
      title: 'Graduate Software Engineer',
      description:
        'Built backend services using Java and Spring Boot while learning software development practices in a large-scale financial technology environment, including debugging, testing, and production support.',
      color: '#E5E1F3',
      // The original design ends this paragraph with two line breaks.
      trailingBreaks: true,
    },
  ],
};

/** Sidebar: education. */
export const education = [
  {
    period: '2025 - 2026',
    degree: 'MSc Advanced Artificial Intelligence',
    school: 'University College Dublin, Ireland',
    schoolFontSize: '12.5px',
  },
  {
    period: '2018 - 2022',
    degree: 'B.E. Information Science',
    school: 'Nitte Meenakshi Institute of Technology · Bangalore',
    schoolFontSize: '12px',
  },
];
