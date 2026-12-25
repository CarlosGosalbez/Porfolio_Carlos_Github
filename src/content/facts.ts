// Language-neutral facts. Wording lives in es.ts and en.ts, keyed by the ids used here.
import type { IconName } from '../site/components/Icon'

export const experience = [
  { id: 'lead', from: '2026-01', to: null, company: 'accenture', stack: ['Cypress', 'Playwright'] },
  { id: 'architecture', from: '2024-08', to: '2025-12', company: 'accenture' },
  { id: 'automation', from: '2021-03', to: '2024-07', company: 'accenture' },
  { id: 'rpa', from: '2019-11', to: '2021-02', company: 'accenture' },
  { id: 'rpaTesting', from: '2018-09', to: '2019-10', company: 'everis' },
] as const

export const highlights = [
  { id: 'agents', icon: 'smart_toy' },
  { id: 'years', icon: 'trending_up' },
  { id: 'audits', icon: 'verified' },
  { id: 'regression', icon: 'bolt' },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName }>

/** How the autonomous testing works, in order. */
export const aiPipeline = [
  { id: 'rules', icon: 'rule' },
  { id: 'agents', icon: 'smart_toy' },
  { id: 'run', icon: 'play_circle' },
  { id: 'coverage', icon: 'task_alt' },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName }>

export const sectors = [
  { id: 'health', icon: 'health_and_safety' },
  { id: 'transport', icon: 'directions_bus' },
  { id: 'retail', icon: 'shopping_bag' },
  { id: 'banking', icon: 'account_balance' },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName }>

export const skills = [
  { id: 'automation', icon: 'bolt', items: ['Cypress', 'Playwright', 'Selenium', 'Katalon Studio', 'XRAY'] },
  { id: 'quality', icon: 'verified', items: ['Silk Central', 'Jira', 'Agile / Scrum'] },
  { id: 'code', icon: 'code', items: ['Java', 'Python', 'Groovy', 'TypeScript'] },
  { id: 'ai', icon: 'smart_toy', items: ['UiPath', 'BluePrism', 'Claude', 'Codex'] },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName; items: readonly string[] }>

export const careerPaths = [
  { id: 'qa', icon: 'verified', roles: ['QA Lead', 'QA Analyst', 'Test Automation Engineer'] },
  { id: 'ai', icon: 'smart_toy', roles: ['AI Test Automation', 'AI Quality', 'LLM Evaluation'] },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName; roles: readonly string[] }>

export const approach = [
  { id: 'understand', icon: 'search' },
  { id: 'quality', icon: 'shield' },
  { id: 'judgement', icon: 'psychology' },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName }>

export const education = [
  { id: 'web', icon: 'school' },
  { id: 'anthropic', icon: 'smart_toy' },
  { id: 'languages', icon: 'translate' },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName }>

export const projects = [
  {
    id: 'kickoff',
    image: { src: 'kickoff-feature.webp', width: 960, height: 960 },
    logo: 'kickoff-icon.webp',
    link: 'https://kickoff-rouge-ten.vercel.app/',
    stack: ['TypeScript', 'React Native', 'Expo', 'Supabase', 'PostgreSQL', 'RevenueCat', 'Jest'],
  },
  {
    id: 'memento',
    image: { src: 'projects/memento-1280.webp', small: 'projects/memento-640.webp', width: 1280, height: 720 },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'scikit-learn', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'financialAi',
    image: { src: 'projects/financial-ai-1280.webp', small: 'projects/financial-ai-640.webp', width: 1280, height: 720 },
    stack: ['Go', 'Rust', 'TypeScript', 'Vue', 'PostgreSQL', 'Cloudflare'],
  },
] as const
