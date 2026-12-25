import type { Content } from './es'

export const en: Content = {
  meta: {
    title: 'Carlos Gosálbez, QA Lead and AI test automation',
    description: 'QA Lead based in Alicante, Spain, with more than {years} years in automation and quality. Autonomous testing with AI agents on Cypress and Playwright for a banking project.',
    locale: 'en_GB',
    loading: 'Loading portfolio',
  },
  a11y: { skip: 'Skip to content', nav: 'Main navigation', menu: 'Menu', close: 'Close', language: 'Language', footerNav: 'Footer navigation', toDark: 'Switch to dark mode', toLight: 'Switch to light mode', stack: 'Technologies' },
  nav: { ai: 'AI in QA', experience: 'Experience', projects: 'Projects', skills: 'Skills', approach: 'How I work', contact: 'Contact' },
  actions: { contact: 'Contact me', linkedin: 'LinkedIn', top: 'Back to top' },
  location: 'Alicante, Spain',
  hero: {
    titleStart: 'QA Lead and',
    titleAccent: 'test automation',
    titleEnd: 'with AI',
    intro: 'More than {years} years at Everis (NTT DATA) and Accenture. Today I automate testing for a banking project with AI agents that run it autonomously.',
  },
  highlights: {
    years: { title: '{years} years', body: 'of process automation, testing and quality' },
    audits: { title: 'Audits and risk', body: 'I lead quality on architecture and development projects' },
    agents: { title: 'Autonomous AI testing', body: 'Agents on Cypress and Playwright for a banking project' },
    regression: { title: 'Shorter regression', body: 'I helped cut regression times and widen coverage on my current project' },
  },
  ai: {
    title: 'AI agents that test autonomously',
    intro: 'On a banking project, I am part of a team automating QA testing with AI agents: regression, smoke and every other test type, run autonomously.',
    steps: {
      rules: { title: 'Skills and instructions', body: 'Each agent works with its own skills, instructions and rules.' },
      agents: { title: 'AI agents', body: 'They take those rules and handle the testing.' },
      run: { title: 'Cypress and Playwright', body: 'Tests run autonomously.' },
      coverage: { title: 'Every test type', body: 'Regression, smoke and the rest of QA testing.' },
    },
  },
  experience: {
    title: 'From automating processes to leading quality',
    present: 'Present',
    companies: { accenture: 'Accenture Spain', everis: 'Everis Spain (NTT DATA)' },
    items: {
      lead: { stage: 'Leadership', role: 'QA Lead, Architecture and Quality', detail: 'On a banking project, I am part of a team automating QA testing (regression, smoke and more) with AI agents, each with its skills, instructions and rules, that run the tests autonomously with Cypress or Playwright. I also lead quality audits and risk management, automate with XRAY and Selenium and manage manual testing with Silk Central.' },
      architecture: { stage: 'Architecture', role: 'QA Analyst, Architecture and Quality', detail: 'Quality assurance on architecture and development projects. I designed and configured AI agents with GPT and Copilot to support audits and test analysis in Jira and Xray.' },
      automation: { stage: 'Automation', role: 'QA Analyst and Test Automation Engineer', detail: 'Web and desktop automation frameworks with Katalon Studio, using Java, Groovy and Python in Agile/Scrum teams.' },
      rpa: { stage: 'RPA', role: 'RPA Developer', detail: 'Process automation with BluePrism and UiPath.' },
      rpaTesting: { stage: 'Start', role: 'RPA and testing developer', detail: 'Automation and testing with Selenium, Java and Python in multicultural teams.' },
    },
    sectorsTitle: 'Industries I have contributed to',
    sectors: { health: 'Healthcare', transport: 'Transport', retail: 'Retail', banking: 'Banking' },
  },
  projects: {
    title: 'Personal projects',
    aside: 'I define the product, direct AI agents that write the code and validate every delivery.',
    labels: { problem: 'Challenge', role: 'My role', result: 'Outcome', visit: 'Visit website' },
    items: {
      kickoff: { name: 'Kickoff', category: 'Mobile sports app', status: 'Preparing for launch', headline: 'Organise your team, not your group chat', problem: 'Amateur sport is organised through lists, spreadsheets and messages that get lost.', role: 'Product, design and development end to end, for iOS and Android.', result: 'Each group sees only its own data, data stays consistent when several people edit at once, and the app ships in Spanish and English.' },
      memento: { name: 'Memento-F-tbol', category: 'Data-driven prediction', status: 'In maintenance', headline: 'It predicts, and warns you when not to trust it', problem: 'Not even the best models get much more than half of football results right.', role: 'I define, test and review the platform in short cycles.', result: 'Every prediction shows its confidence and is checked against real results. Improvements that do not prove their value are dropped.' },
      financialAi: { name: 'Financial AI', category: 'Personal finance', status: 'In development', headline: 'A private dashboard for money decisions', problem: 'Money spread across banks, investments and paperwork makes decisions hard.', role: 'I define the product rules and review each phase.', result: 'A read-only dashboard that never moves money, flags missing or outdated data and only shows forecasts tested against past data.' },
    },
  },
  skills: {
    title: 'Skills',
    aside: 'Tools from my professional experience and my own projects.',
    groups: { automation: 'Automation', quality: 'Quality and delivery', code: 'Languages', ai: 'RPA and AI' },
  },
  career: {
    title: 'Where I can contribute',
    items: {
      qa: { level: 'Established experience', title: 'QA leadership and automation', body: 'Quality from the architecture stage, audits, risk analysis and automated testing, now with AI agents on Cypress and Playwright.' },
      ai: { level: 'Growth direction', title: 'Quality for AI products', body: 'Evaluating AI experiences, defining quality criteria and turning findings into improvements, building on the testing and audit agents I work on and on my projects.' },
    },
  },
  approach: {
    title: 'Quality starts before testing',
    story: 'I started automating processes with RPA and moved into quality assurance and test automation. Outside work I take projects from the idea onwards: I research, learn what I need and build in stages.',
    items: {
      understand: { title: 'Understand before building', body: 'I research the problem, context and options before choosing a technical direction.' },
      quality: { title: 'Quality by design', body: 'I connect risks, acceptance criteria and testing from the earliest decisions.' },
      judgement: { title: 'Judgement before tools', body: 'I challenge every suggestion, from a person or an AI, and validate the decisions.' },
    },
  },
  education: {
    title: 'Education and languages',
    items: {
      web: { title: 'Higher Technician Diploma in Web Application Development', detail: 'IES Mare Nostrum, Alicante, 2016 to 2018' },
      anthropic: { title: 'Anthropic official AI training', detail: 'In progress' },
      languages: { title: 'Languages', detail: 'Native Spanish. Basic English, actively improving.' },
    },
  },
  contact: {
    title: 'Shall we talk about your next quality challenge?',
    intro: 'Tell me about the role in the form or find me on LinkedIn. I reply as soon as I can.',
    fields: {
      name: { label: 'Your name', placeholder: 'Full name' },
      email: { label: 'Your email', placeholder: 'name@company.com' },
      company: { label: 'Company (optional)', placeholder: 'Company name' },
      role: { label: 'Role', placeholder: 'Role you are hiring for' },
      description: { label: 'Description and requirements', placeholder: 'Context, responsibilities and requirements' },
      website: { label: 'Website' },
    },
    privacyLink: 'Privacy and data handling',
    privacyTitle: 'How your data is handled',
    close: 'Close',
    privacy: 'I will use these details only to reply to this opportunity. They are stored in a private Cloudflare D1 database in the EU and reach me by email through Resend. The database copy is deleted after {retention} days (plus up to one hour) and Cloudflare recovery copies may last {recovery} more days. I keep the email copy only while we are in touch. You can ask me for access, correction or deletion on LinkedIn.',
    consent: 'I agree that {name} may use these details to reply to me.',
    submit: 'Send',
    sending: 'Sending',
    error: 'It could not be sent. Please try again or find me on LinkedIn.',
    tooMany: 'Too many messages in a row. Wait a minute and try again.',
    sentTitle: 'Message received',
    sentBody: 'Thanks for getting in touch. I will reply as soon as I can.',
    again: 'Send another message',
  },
}
