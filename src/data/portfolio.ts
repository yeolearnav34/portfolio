/**
 * All personal content lives in this file.
 * Bracketed strings are placeholders. Replace them before sharing the site.
 * Copy a contribution object for every submitted pull request.
 * Each skill.evidenceId must match a project id or a contribution id.
 */

export type SectionItem = {
  id: string
  label: string
  index: string
  mobileLabel: string
}

export const sections: SectionItem[] = [
  { id: 'about', label: 'About Me', index: '01', mobileLabel: 'About' },
  { id: 'skills', label: 'Skills', index: '02', mobileLabel: 'Skills' },
  {
    id: 'contributions',
    label: 'S&AI Open-Source Contributions',
    index: '03',
    mobileLabel: 'S&AI',
  },
  { id: 'projects', label: 'Projects', index: '04', mobileLabel: 'Projects' },
  {
    id: 'education',
    label: 'Education and Achievements',
    index: '05',
    mobileLabel: 'Education',
  },
  { id: 'contact', label: 'Contact', index: '06', mobileLabel: 'Contact' },
]

export const sectionIds = sections.map((section) => section.id)

export const profile = {
  name: 'Arnav Kishor Yeole',
  role: 'Student',
  heroLine: 'Passionate about building modern web experiences, creative interactive software, and impactful digital solutions.',
  aboutSentences: [
    'Hi, I’m Arnav Kishor Yeole, a B.Tech CS AI/ML Student at Newton School Of Technology. I’m interested in Data Analytics, Web Development, and I like learning by working and participating in Hackathons and various events.',
    'Before this, I studied in E-pathshala CBSE School, where I built a foundation in Maths. I’m currently developing my skills in AI/ML and Data Analytics and have worked on a project where I have developed an app for the Farmers.',
    'Outside my studies, I enjoy Swimming, Cooking and MMA. I’m excited to keep learning, take on new challenges, and use what I learn to create useful and thoughtful work.',
  ],
}

export type EvidenceKind = 'project' | 'contribution'

export type Skill = {
  id: string
  name: string
  evidenceId?: string
  evidenceKind?: EvidenceKind
}

export type SkillGroup = {
  id: string
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'technical',
    title: 'Technical',
    skills: [
      { id: 'tech-python', name: 'Python' },
      { id: 'tech-java', name: 'JAVA' },
      { id: 'tech-html', name: 'HTML' },
    ],
  },
  {
    id: 'creative',
    title: 'Creative',
    skills: [
      { id: 'creative-web-design', name: 'Web Designing' },
      { id: 'creative-prompting', name: 'Prompting' },
    ],
  },
  {
    id: 'people-skills',
    title: 'People Skills',
    skills: [
      { id: 'people-management', name: 'Management' },
      { id: 'people-teamwork', name: 'TeamWork' },
      { id: 'people-communication', name: 'Communication' },
      { id: 'people-leadership', name: 'Leadership' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    skills: [
      { id: 'lang-english', name: 'English' },
      { id: 'lang-marathi', name: 'Marathi' },
      { id: 'lang-hindi', name: 'Hindi' },
    ],
  },
]

export const saiRepository = {
  name: 'S-AI-Projects/git-flight-rules',
  href: 'https://github.com/S-AI-Projects/git-flight-rules',
}

export type Contribution = {
  id: string
  taskId: string
  title: string
  href: string
  changes: string
  rationale: string
}

export const contributions: Contribution[] = [
  {
    id: 'contribution-1',
    taskId: 'R12-T010',
    title: 'R12-T010: Add a prediction-and-verification exercise: I want to add aliases for some Git commands [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/80',
    changes: 'Added a "Worked Exercise" section to README.md under "I want to add aliases for some Git commands", predicted and verified deletion of refs/heads/merged-feature while proving commit objects remain in the store, and added work/R12-T010/check.py (4 passing assertions).',
    rationale: 'Examines ref, index, and worktree consequences of a branch cleanup alias to demonstrate safe repository maintenance without unintended object loss.',
  },
  {
    id: 'contribution-2',
    taskId: 'R12-T009',
    title: 'R12-T009: State the missing setup explicitly: I want to discard specific unstaged changes [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/79',
    changes: 'Added a Precondition Checklist and Minimal Setup Example for git checkout -p to README.md under "I want to discard specific unstaged changes", making prerequisites explicit and clarifying untracked file handling via clean/rm, plus work/R12-T009/check.py (5 passing assertions).',
    rationale: 'Makes file tracking and staging prerequisites explicit so developers avoid silent command failures when attempting to discard unstaged modifications.',
  },
  {
    id: 'contribution-3',
    taskId: 'R12-T008',
    title: 'R12-T008: Make the guide executable as a test: I want to find by author/committer [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/78',
    changes: 'Converted the guide section for filtering commits by author and committer into an isolated, executable integration test in README.md, and added work/R12-T008/check.py (4 passing assertions testing author filtering, committer filtering, and edge cases).',
    rationale: 'Ensures documentation reliability by implementing automated test assertions directly against documented Git queries and edge cases.',
  },
  {
    id: 'contribution-4',
    taskId: 'R12-T007',
    title: 'R12-T007: Explain a real command failure: Stash while keeping unstaged edits [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/77',
    changes: 'Added a troubleshooting section to README.md under "Stash while keeping unstaged edits", explaining why an empty SHA causes git stash store to exit non-zero on a clean working tree along with minimal correction, plus work/R12-T007/check.py (5 passing assertions).',
    rationale: 'Documents real-world edge cases where git stash create yields no commit on clean trees, preventing user confusion with actionable remediation steps.',
  },
  {
    id: 'contribution-5',
    taskId: 'R12-T006',
    title: 'R12-T006: Compare two ways to reach the state: I accidentally committed and pushed files containing sensitive data [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/76',
    changes: 'Added a comparative analysis table to README.md under "I accidentally committed and pushed files containing sensitive data" detailing git commit --amend vs forward-fix commit strategies, commit hash rewrites, and history consequences, plus work/R12-T006/check.py (5 passing assertions).',
    rationale: 'Provides clear architectural and security trade-offs between history rewriting and forward commits when handling leaked secrets in shared remotes.',
  },
  {
    id: 'contribution-6',
    taskId: 'R12-T005',
    title: 'R12-T005: Handle paths and quoting accurately: What did I just commit? [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/75',
    changes: 'Documented precise handling for filenames and directories with spaces in git show and git log using quotes and the -- disambiguation separator, plus work/R12-T005/check.py (4 passing assertions).',
    rationale: 'Prevents shell expansion errors and ambiguous pathspec resolution when working with special characters and spaced paths in Git queries.',
  },
  {
    id: 'contribution-7',
    taskId: 'R12-T004',
    title: 'R12-T004: Clarify branch and remote behavior: I need to change the content of a commit which is not my last [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/74',
    changes: 'Added branch and remote semantics explanation with a before/after ref-state table to README.md under interactive rebase, detailing topic vs master/main branches, plus work/R12-T004/check.py (6 passing assertions).',
    rationale: 'Clarifies git commit graph mutability during interactive rebase, ensuring developers understand which refs are rewritten and which upstream branches remain untouched.',
  },
  {
    id: 'contribution-8',
    taskId: 'R12-T003',
    title: 'R12-T003: Teach recovery from the operation: PowerShell on Windows [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/73',
    changes: 'Added a recovery exercise to README.md demonstrating how to recover from an accidental commit drop in rebase using git reflog and git reset --hard HEAD@{N}, plus work/R12-T003/check.py (6 passing assertions).',
    rationale: 'Empowers developers to safely undo destructive rebasing mistakes using reflog while clarifying unrecoverable metadata like commit timestamps.',
  },
  {
    id: 'contribution-9',
    taskId: 'R12-T002',
    title: 'R12-T002: Show the Git state transition: I want to create a new remote branch from current local one [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/72',
    changes: 'Added before/after Git state diagram and transition table to README.md under git push -u <remote> HEAD distinguishing HEAD, branch refs, staged files, and worktree, plus work/R12-T002/check.py (6 passing assertions).',
    rationale: 'Visualizes internal Git state transitions to help engineers understand upstream tracking, ref updates, and remote branch creation mechanics.',
  },
  {
    id: 'contribution-10',
    taskId: 'R12-T001',
    title: 'R12-T001: Make the command example reproducible: Delete/remove arbitrary commit [README.md]',
    href: 'https://github.com/S-AI-Projects/git-flight-rules/pull/71',
    changes: 'Added a fully reproducible, self-contained example in README.md for git rebase --onto with a synthetic test repository, dynamic SHA capture, and work/R12-T001/check.py (5 passing assertions).',
    rationale: 'Replaces incomplete or context-dependent snippets with reproducible, deterministic examples that can be tested and verified independently.',
  },
]

export type Accent = 'coral' | 'violet' | 'teal' | 'gold'

export type Project = {
  id: string
  title: string
  timelineLabel: string
  problem: string
  solution: string
  stack: string
  contribution: string
  repositoryLabel: string
  repositoryHref: string
  docsLabel: string
  docsHref: string
  accent: Accent
}

export const projects: Project[] = [
  {
    id: 'cropcare-ai',
    title: 'CropCare AI — Smart Farming, Healthier Crops',
    timelineLabel: 'October 2026',
    problem:
      'Indian farmers and agronomists face crop yield loss from foliar diseases due to delayed diagnosis, lack of localized Integrated Pest Management (IPM) guidance, and language barriers.',
    solution:
      'Trilingual AI diagnostic web application detecting foliar crop diseases across 10 crops using Hugging Face vision models via Supabase Edge Functions, featuring localized IPM guidance, hyperlocal agri-weather fungal risk alerts via Open-Meteo, offline-first scan history, and Kisan Call Center dialer.',
    stack:
      'React 18, TypeScript, Vite, Tailwind CSS, Supabase Edge Functions & PostgreSQL, Hugging Face Vision Models, Open-Meteo API, Vercel',
    contribution:
      'Designed and engineered core frontend application, integrated AI inference pipeline with Canvas pre-processing, implemented automated GitHub Pages/Vercel CI/CD workflows, and deployed the production app.',
    repositoryLabel: 'yeolearnav34/AY_Hacktober_26',
    repositoryHref: 'https://github.com/yeolearnav34/AY_Hacktober_26',
    docsLabel: 'Live Demo (ay-hacktober-26.vercel.app)',
    docsHref: 'https://ay-hacktober-26.vercel.app',
    accent: 'coral',
  },
  {
    id: 'ai-chatbot',
    title: 'AI ChatBot — Ultra-Fast LLM Inference',
    timelineLabel: 'November 2026',
    problem:
      'Accessing high-speed LLM inference in modern web applications often suffers from latency bottlenecks and complex client-side API key management.',
    solution:
      'Full-stack Next.js App Router streaming AI chat application powered by Groq’s low-latency inference engine. Features a GroqCloud-inspired landing page and real-time streaming chat UI with dynamic model switching (Qwen 3.8 27B, GPT-OSS 20B/120B, Allam 2 7B) through secure server-side route handlers using ReadableStream.',
    stack:
      'Next.js 15, React 18, TypeScript, Tailwind CSS, Groq SDK, Lucide React, Vercel',
    contribution:
      'Architected and built the full-stack Next.js application, engineered real-time token streaming with custom stream decoders, built multi-model switching, and deployed the live app to Vercel.',
    repositoryLabel: 'yeolearnav34/AI-ChatBot',
    repositoryHref: 'https://github.com/yeolearnav34/AI-ChatBot',
    docsLabel: 'Live Demo (ai-chatbot-two-mu.vercel.app)',
    docsHref: 'https://ai-chatbot-two-mu.vercel.app/',
    accent: 'violet',
  },
  {
    id: 'perplexity-explorer',
    title: 'Perplexity Explorer — In-Browser LLM Uncertainty Tool',
    timelineLabel: 'November 2026',
    problem:
      'Perplexity in NLP is often taught abstractly, making it difficult to intuitively understand how per-token probabilities combine into language model uncertainty.',
    solution:
      'Zero-backend, client-side interactive tool running an 8-bit quantized DistilGPT-2 model in-browser via Transformers.js (WebAssembly). Visualizes per-token probabilities, mathematical step-by-step derivations, top-8 next-token predictions, and includes an interactive manual probability simulator with log-space numerical stability.',
    stack:
      'Transformers.js v3, WebAssembly (Wasm), Xenova/distilgpt2 (q8), HTML5, CSS3, JavaScript, Vercel',
    contribution:
      'Architected and implemented the single-file in-browser tool, engineered Wasm-based model inference with numerically stable log-space calculations, resolved Transformers.js v3 attention mask compatibility, and deployed to Vercel.',
    repositoryLabel: 'yeolearnav34/Perplexity-Explorer',
    repositoryHref: 'https://github.com/yeolearnav34/Perplexity-Explorer',
    docsLabel: 'Live Demo (perplexity-explorer-two.vercel.app)',
    docsHref: 'https://perplexity-explorer-two.vercel.app/',
    accent: 'teal',
  },
]

export const education = {
  degree: 'B-Tech CS AI/ML',
  institution: 'Newton School Of Technology',
  graduation: '2026 - 2030',
}

export type Achievement = {
  id: string
  date: string
  title: string
  detail: string
  verifyLabel: string
  verifyHref: string
}

export const achievements: Achievement[] = [
  {
    id: 'achievement-1',
    date: 'October 2026',
    title: 'Participated in Hacktoberfest',
    detail: 'Participated in open-source development and built CropCare AI for the Hacktoberfest initiative.',
    verifyLabel: 'View Hacktoberfest Repository',
    verifyHref: 'https://github.com/yeolearnav34/AY_Hacktober_26',
  },
]

export type ContactLink = {
  id: string
  label: string
  display: string
  href: string
}

export const contactLinks: ContactLink[] = [
  {
    id: 'email',
    label: 'Professional email',
    display: 'yeole.arnav34@gmail.com',
    href: 'mailto:yeole.arnav34@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    display: 'https://github.com/yeolearnav34',
    href: 'https://github.com/yeolearnav34',
  },
]

const placeholderHrefs = new Set([
  'https://github.com/',
  'https://www.linkedin.com/',
  'https://example.com/',
  'mailto:your.email@example.com',
])

export function isPlaceholderText(value: string) {
  return value.trim().startsWith('[')
}

export function isPlaceholderHref(href: string) {
  return placeholderHrefs.has(href)
}

export function evidenceFor(skill: Skill) {
  if (!skill.evidenceId) return undefined
  if (skill.evidenceKind === 'project') {
    const project = projects.find((item) => item.id === skill.evidenceId)
    return {
      href: `#${skill.evidenceId}`,
      label: project?.title ?? '[Missing project]',
    }
  }

  const contribution = contributions.find((item) => item.id === skill.evidenceId)
  return {
    href: `#${skill.evidenceId}`,
    label: contribution?.title ?? '[Missing pull request]',
  }
}
