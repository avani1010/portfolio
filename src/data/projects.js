/**
 * "Things I've built". Each project renders as a card with a screenshot
 * gallery on the right. Add a project by appending an object here and
 * dropping its screenshots into src/assets/images/projects.
 */
import financeOverview from '../assets/images/projects/finance-autopilot-overview.png';
import financeDcf from '../assets/images/projects/finance-autopilot-dcf-model.png';
import financeFunding from '../assets/images/projects/finance-autopilot-funding-readiness.png';
import financeCompetitive from '../assets/images/projects/finance-autopilot-competitive-intel.png';
import routerDecision from '../assets/images/projects/ticket-router-routing-decision.png';
import routerTrace from '../assets/images/projects/ticket-router-pipeline-trace.png';
import jobDashboard from '../assets/images/projects/job-agent-dashboard.png';
import jobTrace from '../assets/images/projects/job-agent-mcp-trace.png';

export const workIntro = {
  eyebrow: '03 - selected work',
  title: "Things I've built",
};

export const projects = [
  {
    id: 'corporate-finance-autopilot',
    year: '2026',
    tag: 'RAG',
    award: '🏆 3rd · Assiduous Hackathon',
    title: 'Corporate Finance Autopilot',
    url: 'https://github.com/avani1010',
    bulletColor: '#FAE9E9',
    bullets: [
      'Built an AI-driven corporate finance copilot that uses a hybrid RAG pipeline to ingest real financial documents for automated, deep company analysis.',
      'Leverages LLMs to generate customized insights including DCF models, risk assessments, and competitive intelligence-tailored for equity investors, debt investors, and founders.',
      'Maintains highly reliable, source-grounded responses validated by rigorous RAGAS evaluation metrics (Faithfulness: 1.0, Context Precision: 0.75).',
    ],
    stack: ['Python', 'Hybrid RAG', 'ChromaDB', 'SQLite', 'RAGAS'],
    gallery: {
      videoUrl: 'https://www.youtube.com/watch?v=2TcihupsvF0',
      items: [
        { src: financeOverview, caption: 'Overview — equity-investor thesis' },
        { src: financeDcf, caption: 'DCF scenario model' },
        { src: financeFunding, caption: 'Funding-readiness scoring' },
        { src: financeCompetitive, caption: 'Competitive intelligence' },
      ],
    },
  },
  {
    id: 'customer-support-ticket-router',
    year: '2026',
    tag: 'ML · NLP',
    title: 'Customer Support Ticket Router',
    url: 'https://github.com/avani1010',
    bulletColor: '#f3f0fb',
    bullets: [
      'Built an end-to-end AI system that uses an LLM to transform unstructured customer support messages into clean, structured data for automated triage and routing.',
      'Integrates a fine-tuned DistilBERT classifier with a hybrid RAG pipeline to predict issue priority and retrieve relevant departmental guidelines.',
      'Utilizes an LLM reasoning layer to combine predictions and context, outputting the assigned department (across 8 categories), priority level, and an explainable rationale.',
    ],
    stack: ['Python', 'DistilBERT', 'FAISS', 'BM25', 'FastAPI'],
    gallery: {
      items: [
        { src: routerDecision, caption: 'Incident ticket router — live routing decision' },
        { src: routerTrace, caption: 'Pipeline trace & dept-RAG vote breakdown' },
      ],
    },
  },
  {
    id: 'job-search-agent-system',
    year: '2026',
    tag: 'Agents · MCP',
    title: 'Job-Search Agent System',
    url: 'https://github.com/avani1010',
    bulletColor: '#FAE9E9',
    bullets: [
      'Aggregates listings from major job boards (via JobSpy) and monitors targeted companies directly through the Greenhouse API using scheduled cron jobs.',
      'Uses any LLM with a persistent memory of your CV and experience to perform semantic matching and surface high-fit opportunities.',
      'Utilizes a FastAPI backend and MCP integrations to automate application tasks with human-in-the-loop review, all managed from a centralized tracking dashboard.',
    ],
    stack: ['Python', 'MCP Server', 'FastAPI', 'LLM APIs', 'SQLite'],
    gallery: {
      items: [
        { src: jobDashboard, caption: 'Saved-roles dashboard' },
        { src: jobTrace, caption: 'Agent run — MCP tool trace' },
      ],
    },
  },
];
