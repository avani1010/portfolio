/**
 * "What I work with" toolkit. Each group renders as a card of chips.
 * `icon` (optional) is a logo shown inside the chip.
 * variant: 'default' | 'accent' (the highlighted lime card).
 */
import python from '../assets/icons/python.svg';
import typescript from '../assets/icons/typescript.svg';
import java from '../assets/icons/java.svg';
import javascript from '../assets/icons/javascript.svg';
import mcp from '../assets/icons/mcp.png';
import huggingFace from '../assets/icons/hugging-face.svg';
import pytorch from '../assets/icons/pytorch.svg';
import springBoot from '../assets/icons/spring-boot.svg';
import kafka from '../assets/icons/kafka.svg';
import docker from '../assets/icons/docker.svg';
import kubernetes from '../assets/icons/kubernetes.svg';
import gitlab from '../assets/icons/ci-cd-gitlab.svg';
import gcp from '../assets/icons/gcp.svg';
import terraform from '../assets/icons/terraform.svg';
import opentelemetry from '../assets/icons/opentelemetry.svg';

export const skillsIntro = {
  eyebrow: '04 - toolkit',
  title: 'What I work with',
};

export const skillGroups = [
  {
    title: 'Languages',
    icon: 'code',
    iconColor: 'var(--color-accent)',
    variant: 'default',
    items: [
      { name: 'Python', icon: python },
      { name: 'TypeScript', icon: typescript },
      { name: 'Java', icon: java },
      { name: 'JavaScript', icon: javascript },
      { name: 'SQL' },
    ],
  },
  {
    title: 'AI Engineering',
    icon: 'cpu',
    iconColor: 'var(--color-accent)',
    variant: 'accent',
    items: [
      { name: 'LLM APIs' },
      { name: 'RAG' },
      { name: 'Agentic Workflows' },
      { name: 'MCP', icon: mcp },
      { name: 'Function Calling' },
      { name: 'Embeddings' },
      { name: 'Vector DBs' },
      { name: 'AI Evaluation' },
    ],
  },
  {
    title: 'ML / NLP',
    icon: 'sparkle',
    iconColor: 'var(--color-lavender)',
    variant: 'default',
    items: [
      { name: 'Hugging Face', icon: huggingFace },
      { name: 'PyTorch', icon: pytorch },
      { name: 'LoRA / QLoRA' },
      { name: 'Text Classification' },
      { name: 'Reranking' },
    ],
  },
  {
    title: 'Backend & Platform',
    icon: 'server',
    iconColor: 'var(--color-violet)',
    variant: 'default',
    items: [
      { name: 'Spring Boot', icon: springBoot },
      { name: 'Microservices' },
      { name: 'REST APIs' },
      { name: 'Kafka', icon: kafka },
      { name: 'Docker', icon: docker },
      { name: 'Kubernetes', icon: kubernetes },
      { name: 'CI/CD (GitLab)', icon: gitlab },
      { name: 'AWS' },
      { name: 'GCP', icon: gcp },
      { name: 'Terraform', icon: terraform },
      { name: 'OpenTelemetry', icon: opentelemetry },
    ],
  },
];
