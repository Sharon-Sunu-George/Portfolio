export interface Project {
  id: string
  title: string
  subtitle: string
  category: string
  year: string
  status: 'Active' | 'Complete' | 'In Development'
  summary: string
  problemStatement: string
  architecturalSolution: string
  technologies: { name: string; purpose: string }[]
  keyFeatures: string[]
  engineeringDecisions: string[]
  illustrativePreviewType: 'repo-detective' | 'cyber-sentinel' | 'case-law' | 'smart-tracking'
  githubUrl: string
  liveUrl?: string
  caseStudy: {
    overview: string
    challenges: string[]
    architectureNotes: string
    learnings: string
  }
}

export interface SkillItem {
  name: string
  category: 'Languages' | 'Frontend' | 'Backend & Cloud' | 'Tools & Engineering'
  notes?: string
}

export interface SkillTier {
  tier: 'Proficient' | 'Familiar & In Practice' | 'Currently Exploring'
  description: string
  skills: SkillItem[]
}

export interface LabExperiment {
  id: string
  title: string
  tag: string
  status: 'Tinkering' | 'Prototyping' | 'Reading Paper'
  summary: string
  tech: string[]
}

export const siteConfig = {
  name: 'Sharon Sunu George',
  shortName: 'Sharon',
  title: 'Information Science & Engineering Student',
  institution: 'Acharya Institute of Technology',
  degree: 'B.E. Information Science & Engineering',
  location: 'Bangalore, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST (UTC+5:30)',
  email: 'sharonsunugeorge060904@gmail.com',
  status: 'Open for SDE & AI/ML Internships',
  headline: 'Engineering curious systems, responsive interfaces, and practical software tools.',
  subheadline: 'Information Science & Engineering student at Acharya Institute of Technology, Bangalore. Passionate about building functional products that solve concrete problems rather than just collecting theory.',
}

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Sharon-Sunu-George',
    handle: '@Sharon-Sunu-George',
    type: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sharon-sunu-george-42a86a384/',
    handle: 'Sharon Sunu George',
    type: 'linkedin',
  },
  {
    name: 'Email',
    url: `mailto:${siteConfig.email}`,
    handle: siteConfig.email,
    type: 'email',
  },
]

export const radarDomains = [
  {
    id: 'web-engineering',
    label: 'Web Engineering',
    tag: 'Systems & UI',
    statement: 'Building resilient, performant client applications with clean state boundaries, type safety, and thoughtful human interfaces.',
    highlightTech: ['TypeScript', 'React', 'Tailwind CSS', 'Vite', 'Next.js concepts'],
    sampleProject: 'RepoDetective',
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    tag: 'Curiosity & Applied ML',
    statement: 'Exploring practical machine learning pipelines, evaluation heuristics, and intelligent data interfaces that augment human workflows.',
    highlightTech: ['Python', 'Data Analytics', 'Model Evaluation', 'Information Extraction'],
    sampleProject: 'CyberSentinel',
  },
  {
    id: 'software-systems',
    label: 'Software Architecture',
    tag: 'Fundamentals & Data',
    statement: 'Deepening core computer science foundations: data structures, relational modeling, network protocols, and reliable API contracts.',
    highlightTech: ['C++', 'Python', 'Relational Databases', 'REST Architectures', 'Git'],
    sampleProject: 'CaseLawLibrary',
  },
]

export const projects: Project[] = [
  {
    id: 'repo-detective',
    title: 'RepoDetective',
    subtitle: 'Interactive GitHub repository analysis & code health inspector',
    category: 'Developer Tooling / Web Systems',
    year: '2026',
    status: 'In Development',
    summary: 'A detective-themed repository inspector that analyzes GitHub codebases to uncover commit trends, contributor dynamics, dependency health, and structural hygiene.',
    problemStatement: 'When evaluating new open-source repositories or auditing project health, standard GitHub pages scatter vital signals across tabs. Developers struggle to quickly assess repository vitality, maintenance cadence, and dependency freshness.',
    architecturalSolution: 'Constructed an analytical interface that pulls repository metadata via GitHub APIs, parses file trees, aggregates commit temporal distributions, and presents findings in a cohesive investigative dossier.',
    technologies: [
      { name: 'TypeScript', purpose: 'Strict typings for API payloads and analytic aggregations' },
      { name: 'React', purpose: 'Component-based interactive UI with responsive state isolation' },
      { name: 'Tailwind CSS', purpose: 'High-density, Swiss-inspired inspector styling' },
      { name: 'GitHub REST API', purpose: 'Repository metrics, tree retrieval, and commit event streams' },
    ],
    keyFeatures: [
      'Repository Dossier view summarizing velocity, top languages, and licensing',
      'Commit Cadence Heatmap highlighting active maintenance windows',
      'Contributor Distribution Chart detecting bus-factor risks',
      'Interactive Clue Board flagging unmaintained dependencies and missing docs',
    ],
    engineeringDecisions: [
      'Client-side caching of API responses to stay within GitHub unauthenticated rate limits',
      'Asynchronous tree parsing with progress feedback for repositories with large file indices',
      'Defensive error handling for truncated git commit histories and sparse metadata',
    ],
    illustrativePreviewType: 'repo-detective',
    githubUrl: 'https://github.com/Sharon-Sunu-George',
    caseStudy: {
      overview: 'RepoDetective emerged from the frustration of needing to rapidly vet open-source libraries before integrating them into student projects. The goal was to build a tool that felt like an investigative workspace—turning raw GitHub API payloads into actionable health diagnostics.',
      challenges: [
        'Handling GitHub unauthenticated rate limits (60 req/hour) gracefully by minimizing redundant network requests.',
        'Normalizing uneven contributor statistics for repos with single-author spikes versus distributed teams.',
        'Designing a detective visual theme that remains clean, modern, and readable without devolving into childish skeuomorphism.',
      ],
      architectureNotes: 'The application uses a staged pipeline: ingestion -> metric normalization -> diagnostic rule evaluation -> visual rendering. Diagnostic rules check for indicators such as recent release tags, active issue closing ratio, and README/license presence.',
      learnings: 'Deepened practical knowledge of asynchronous JavaScript data transformation, token-bucket rate limiting strategies, and designing data-dense developer tooling.',
    },
  },
  {
    id: 'cyber-sentinel',
    title: 'CyberSentinel',
    subtitle: 'Vulnerability assessment & risk prioritization console',
    category: 'Security Engineering / Systems',
    year: '2026',
    status: 'In Development',
    summary: 'A security analysis tool focused on evaluating system vulnerabilities, calculating contextual CVSS severity ratings, and prioritizing remediation queues for engineering teams.',
    problemStatement: 'Automated vulnerability scanners often produce overwhelming alert dumps. Without intelligent triage, developers waste hours on low-impact CVEs while critical attack vectors remain unaddressed.',
    architecturalSolution: 'Engineered a triage console that groups security vulnerabilities by threat vector, factors in environmental exposure to score relative risk, and generates structured mitigation checklists.',
    technologies: [
      { name: 'Python', purpose: 'Vulnerability scoring algorithms and CVE metadata ingestion' },
      { name: 'TypeScript / React', purpose: 'Interactive security triage board and severity matrices' },
      { name: 'Tailwind CSS', purpose: 'Clean status indicators, severity badges, and contrast-checked dark UI' },
      { name: 'Security Data Schemas', purpose: 'Normalized CVSS v3.1 vector calculation logic' },
    ],
    keyFeatures: [
      'Multi-tier risk calculation weighing base CVSS against exploit availability',
      'Interactive Threat Matrix organizing vulnerabilities by severity and attack complexity',
      'Actionable remediation queue with one-click dependency patch recommendations',
      'Exportable security posture summaries for engineering retrospectives',
    ],
    engineeringDecisions: [
      'Strict separation between raw CVE telemetry and contextual risk scores',
      'Deterministic calculation engine to ensure reproducible scores across runs',
      'High-contrast status badges (Critical, High, Medium, Low) following WCAG AAA guidelines for urgency identification',
    ],
    illustrativePreviewType: 'cyber-sentinel',
    githubUrl: 'https://github.com/Sharon-Sunu-George',
    caseStudy: {
      overview: 'CyberSentinel was built to explore the bridge between cybersecurity concepts and developer-friendly tooling. Rather than just listing CVE identifiers, the application helps engineers understand which patches matter most today.',
      challenges: [
        'Accurately modeling the CVSS v3.1 vector string scoring specification without external paid libraries.',
        'Designing an interface that conveys urgency without visual chaos or alarm fatigue.',
        'Structuring data models to accommodate partial vulnerability reports where exploit details are incomplete.',
      ],
      architectureNotes: 'The engine evaluates vulnerabilities through a 3-stage weighting model: (1) Base CVSS Score, (2) Exploit Maturity in the wild, and (3) Asset Scope Exposure, producing an actionable "Remediation Priority Score" from 0 to 100.',
      learnings: 'Gained a rigorous understanding of security vulnerability taxonomy, CVSS vector parsing, and how to construct focused workflows for engineering operations.',
    },
  },
  {
    id: 'case-law-library',
    title: 'CaseLawLibrary',
    subtitle: 'Legal discovery & structured precedent research interface',
    category: 'Information Architecture / Search UX',
    year: '2026',
    status: 'In Development',
    summary: 'A research portal designed for legal discovery, focusing on information density, semantic precedent cross-referencing, and distraction-free document reading.',
    problemStatement: 'Legal research involves navigating dense case judgements, jurisdictional hierarchies, and nested citations. Existing portals are frequently clunky, paywalled, or hard to navigate on modern screens.',
    architecturalSolution: 'Built a structured search and reading environment featuring faceted filtering (court, jurisdiction, year), interactive citation callouts, and an ergonomic split-screen reading view.',
    technologies: [
      { name: 'TypeScript', purpose: 'Type-safe document schemas, citation models, and search state' },
      { name: 'React', purpose: 'Split-view document reader and dynamic query highlight engines' },
      { name: 'Tailwind CSS', purpose: 'High-legibility typography scale for long-form legal documents' },
      { name: 'Information Extraction', purpose: 'Regex and rule-based parser for legal citation formats' },
    ],
    keyFeatures: [
      'Faceted query engine filtering by jurisdiction, bench, year, and verdict category',
      'Interactive Citation Links that preview referenced precedents in an inline popover',
      'Dual-pane reader: document text on the left, procedural history and references on the right',
      'Keyboard-driven navigation for rapid browsing across search results',
    ],
    engineeringDecisions: [
      'Typographic tuning with optimized line-height and line-length for dense statutory texts',
      'In-memory document index for sub-50ms client-side search filtering across cached cases',
      'Clean URL query synchronization enabling bookmarkable, shareable search states',
    ],
    illustrativePreviewType: 'case-law',
    githubUrl: 'https://github.com/Sharon-Sunu-George',
    caseStudy: {
      overview: 'CaseLawLibrary originated from observing how cumbersome and uninviting academic legal research tools can be. The goal was to apply modern web ergonomics—clean type, clear visual hierarchy, and instant search feedback—to dense legal repositories.',
      challenges: [
        'Formatting complex, multi-page legal opinions with block quotes and statutory cross-references cleanly.',
        'Building an intuitive citation linker that connects judgements without disrupting reading flow.',
        'Ensuring high accessibility and readability during extended reading sessions.',
      ],
      architectureNotes: 'Employs a custom markdown-to-legal-AST renderer that detects standard case citation formats (e.g., AIR, SCC, or US Reports) and automatically wraps them in interactive citation components.',
      learnings: 'Deepened expertise in typography for long-form content, information hierarchy, and state synchronization with browser URL parameters.',
    },
  },
  {
    id: 'smart-tracking',
    title: 'Smart Tracking',
    subtitle: 'Collaborative location tracking & rendezvous coordination app',
    category: 'Collaborative Web Application',
    year: '2025',
    status: 'Complete',
    summary: 'A responsive web application built with React, TypeScript, and Firebase for real-time location sharing, itinerary planning, and solo/group travel coordination.',
    problemStatement: 'Coordinating group travels, meetups, and solo commuter safety usually requires switching between chat apps, map apps, and separate note tools.',
    architecturalSolution: 'Designed a unified single-page web app integrating Firebase Realtime Database and Cloud Firestore for low-latency participant location updates and collaborative itinerary checklists.',
    technologies: [
      { name: 'React', purpose: 'Component hierarchy and dynamic itinerary state management' },
      { name: 'TypeScript', purpose: 'Type safety across location updates and user session schemas' },
      { name: 'Firebase', purpose: 'Authentication, Firestore real-time listeners, and static hosting' },
      { name: 'Geolocation API', purpose: 'Browser-native geolocation streaming with accuracy fallbacks' },
    ],
    keyFeatures: [
      'Real-time group member location markers on an interactive map canvas',
      'Collaborative itinerary builder with live status updates across devices',
      'Solo traveler safety check-ins with automated emergency ping capabilities',
      'Lightweight responsive interface designed for low-bandwidth mobile connections',
    ],
    engineeringDecisions: [
      'Debounced location broadcast updates to preserve mobile battery and reduce Firebase write quotas',
      'Optimistic UI updates for checklist items ensuring snappy feel on intermittent mobile data',
    ],
    illustrativePreviewType: 'smart-tracking',
    githubUrl: 'https://github.com/Sharon-Sunu-George',
    liveUrl: 'https://smart-tracking-25-06.web.app/',
    caseStudy: {
      overview: 'Developed as a collaborative project to tackle the real-world friction of group coordination during trips. Focused on establishing dependable real-time synchronization with minimal overhead.',
      challenges: [
        'Managing erratic browser geolocation signals in transit without visual marker jumping.',
        'Preventing excessive Firebase Firestore read/write spikes through smart throttling.',
      ],
      architectureNotes: 'Architecture utilizes Firebase Firestore snapshots connected directly to localized React state hooks, with an intermediary throttling layer ensuring coordinate broadcasts stay within 5-second intervals.',
      learnings: 'Hands-on mastery of Firebase reactive patterns, Geolocation web APIs, and responsive mobile-first interface development.',
    },
  },
]

export const skillTiers: SkillTier[] = [
  {
    tier: 'Proficient',
    description: 'Technologies I use regularly to build working software, write clean code, and reason about architecture.',
    skills: [
      { name: 'TypeScript', category: 'Languages', notes: 'Type safety, generics, interfaces, strict mode' },
      { name: 'JavaScript (ES6+)', category: 'Languages', notes: 'Async/await, DOM APIs, event loop, functional patterns' },
      { name: 'React', category: 'Frontend', notes: 'Hooks, custom state logic, component composition' },
      { name: 'HTML5 & Modern CSS', category: 'Frontend', notes: 'Semantic markup, accessible forms, flexbox, CSS grid' },
      { name: 'Git & GitHub', category: 'Tools & Engineering', notes: 'Branching, PR workflows, code review, merge resolution' },
      { name: 'C / C++', category: 'Languages', notes: 'Pointer arithmetic, memory models, data structure implementations' },
    ],
  },
  {
    tier: 'Familiar & In Practice',
    description: 'Tools and stacks I have practical project experience with and actively develop with.',
    skills: [
      { name: 'Python', category: 'Languages', notes: 'Data manipulation, algorithmic problem solving, scripting' },
      { name: 'Tailwind CSS', category: 'Frontend', notes: 'Utility design systems, responsive tokens, fluid typography' },
      { name: 'Firebase', category: 'Backend & Cloud', notes: 'Firestore, Authentication, Hosting, real-time listeners' },
      { name: 'RESTful API Design', category: 'Backend & Cloud', notes: 'HTTP methods, status codes, payload structuring' },
      { name: 'VS Code & DevTools', category: 'Tools & Engineering', notes: 'Debugging, performance profiling, network inspection' },
      { name: 'Linux / Bash Basics', category: 'Tools & Engineering', notes: 'Shell navigation, CLI tooling, scripting fundamentals' },
    ],
  },
  {
    tier: 'Currently Exploring',
    description: 'Areas of active technical study, coursework, and hands-on experimentation.',
    skills: [
      { name: 'AI / LLM Integration Patterns', category: 'Backend & Cloud', notes: 'Prompt orchestration, structured JSON outputs, RAG concepts' },
      { name: 'Next.js App Router', category: 'Frontend', notes: 'Server components, streaming SSR, route handlers' },
      { name: 'System Design Fundamentals', category: 'Tools & Engineering', notes: 'Caching strategies, database indexing, horizontal scaling' },
      { name: 'Web Performance Optimization', category: 'Frontend', notes: 'Core Web Vitals, bundle reduction, lazy loading' },
    ],
  },
]

export const education = {
  institution: 'Acharya Institute of Technology',
  degree: 'Bachelor of Engineering in Information Science & Engineering (ISE)',
  location: 'Bangalore, Karnataka, India',
  period: 'Undergraduate Program',
  status: 'In Progress',
  coreSubjects: [
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Object-Oriented Programming',
    'Computer Networks',
    'Operating Systems',
    'Software Engineering Methodologies',
  ],
  philosophy: 'Approaching computer science through deliberate construction: pairing academic foundational principles with tangible code and working software prototypes.',
}

export const labExperiments: LabExperiment[] = [
  {
    id: 'exp-1',
    title: 'AST-Based Code Smell Detector',
    tag: 'Web Tooling',
    status: 'Prototyping',
    summary: 'Testing lightweight client-side JavaScript parsers to detect excessive nesting and cyclomatic complexity directly in the browser.',
    tech: ['TypeScript', 'Babel Parser', 'Web Workers'],
  },
  {
    id: 'exp-2',
    title: 'CVSS Score Vector Builder',
    tag: 'Cybersecurity',
    status: 'Tinkering',
    summary: 'Building a standalone micro-utility for calculating base and environmental CVSS 3.1 metrics with instant visual breakdown.',
    tech: ['React', 'CVSS Spec', 'Tailwind CSS'],
  },
  {
    id: 'exp-3',
    title: 'Semantic Legal Citation Regex Engine',
    tag: 'Information Retrieval',
    status: 'Reading Paper',
    summary: 'Evaluating regular expressions and rule-based extractors for Indian court citation styles (AIR, SCC, SCR).',
    tech: ['Python', 'Regex', 'Corpus Testing'],
  },
]
