export interface VerifiedProject {
  id: 'repodetective' | 'cybersentinel' | 'caselawlibrary'
  index: string
  title: string
  discipline: string
  year: string
  tagline: string
  summary: string
  problem: string
  approach: string
  architecture: string[]
  stack: string[]
  githubUrl: string
  liveUrl: string
  previewMotif: 'detective' | 'sentinel' | 'caselaw'
}

export const verifiedProfile = {
  name: 'Sharon Sunu George',
  shortMark: 'Code by Sharon',
  role: 'Information Science & Engineering Student',
  institution: 'Acharya Institute of Technology',
  location: 'Bengaluru, India',
  timezone: 'Asia/Kolkata',
  email: 'sharonsunugeorge060904@gmail.com',
  github: 'https://github.com/Sharon-Sunu-George',
  linkedin: 'https://www.linkedin.com/in/sharon-sunu-george-42a86a384/',
  statement:
    'I am an Information Science & Engineering student drawn to software engineering, AI/ML, and thoughtful web products—learning by shipping real tools instead of stopping at theory.',
}

export const verifiedProjects: VerifiedProject[] = [
  {
    id: 'repodetective',
    index: '01',
    title: 'RepoDetective',
    discipline: 'AI-Powered Codebase Investigation',
    year: '2026',
    tagline: 'Investigate GitHub repositories like a pixel-art detective.',
    summary:
      'A retro pixel-art detective-themed web application that analyses public GitHub repositories, visualizes file relationships on a scrollable game map, and pairs multi-agent Google Gemini explanations with a Sarvam AI voice assistant.',
    problem:
      'New contributors and students opening an unfamiliar repository often get lost across nested directories without understanding entry points, module relationships, or how the codebase fits together.',
    approach:
      'RepoDetective pairs a tactile pixel-art detective office interface with a FastAPI backend that parses repository structure via the GitHub REST API and orchestrates Analyst, AI Teacher, and Verification agents to generate evidence-grounded lessons and guided contribution quests.',
    architecture: [
      'React 19 + TypeScript + Vite frontend featuring an animated CRT office intro, scrollable RepositoryGameMap, CaseBriefing, and DetectiveChatPage.',
      'Python FastAPI backend (github_service.py, repository_parser.py) extracting directory trees, entry points, and file relationships via HTTPX.',
      'Multi-agent Gemini workflow (repository_analyst, ai_teacher, verification_agent) validating findings against actual repository paths.',
      'Optional Sarvam AI speech-to-text (saaras:v4) and text-to-speech (bulbul:v4-flash) voice agent for hands-free investigation.',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Python FastAPI', 'Google Gemini', 'Sarvam AI'],
    githubUrl: 'https://github.com/Sharon-Sunu-George/RepoDetective',
    liveUrl: 'https://repodetective-two.vercel.app',
    previewMotif: 'detective',
  },
  {
    id: 'cybersentinel',
    index: '02',
    title: 'CyberSentinel',
    discipline: 'Quantitative Security Assessment',
    year: '2026',
    tagline: 'Evidence-grounded web security assessment & risk quantification.',
    summary:
      'An AI-powered cybersecurity risk assessment platform featuring paired Attacker and Defender agents that validate web vulnerabilities, quantify loss exposure using the FAIR risk model, and prioritize remediation.',
    problem:
      'Security scanners frequently overwhelm developers with abstract alerts without distinguishing realistic exploit paths or helping teams decide what to remediate first under practical constraints.',
    approach:
      'CyberSentinel combines an offensive reconnaissance module (IP-pinned SafeHttpClient, Playwright headless crawler, SSRF guards, MITRE ATT&CK scenario mapping) with a defensive remediation engine that ranks fixes by risk reduction and supports live follow-up verification.',
    architecture: [
      'Next.js + React 19 + Tailwind CSS 4 web dashboard integrated with a FastAPI backend and SQLite persistence.',
      'Attacker reconnaissance pipeline enforcing RFC1918 SSRF guards and Playwright network inspection.',
      'Defender remediation module applying FAIR quantitative loss modeling and capital-constrained prioritization.',
      'Live follow-up verification workflow confirming fixes against target endpoints.',
    ],
    stack: ['Next.js', 'React 19', 'TypeScript', 'FastAPI', 'Playwright', 'SQLite'],
    githubUrl: 'https://github.com/Sharon-Sunu-George/CyberSentinal',
    liveUrl: 'https://cybersentinal-tau.vercel.app',
    previewMotif: 'sentinel',
  },
  {
    id: 'caselawlibrary',
    index: '03',
    title: 'CaseLawLibrary',
    discipline: 'Legal Research & Search UX',
    year: '2026',
    tagline: 'Calm information organization & discovery for legal research.',
    summary:
      'A legal research and case discovery web interface built with an emphasis on usability, structured information hierarchy, and fast, distraction-free judgment reading.',
    problem:
      'Legal research portals are often visually cluttered and cumbersome on modern screens, turning precedent lookup and long-form judgment reading into high-friction tasks.',
    approach:
      'Designed a clean research workflow prioritizing clear typographic hierarchy, structured metadata organization, and responsive navigation so users can search, browse, and read case records comfortably across desktop and mobile.',
    architecture: [
      'TypeScript + React 19 + Tailwind CSS 4 frontend engineered for fast client responsiveness.',
      'Structured case index and reading layout focused on visual clarity and low-friction discovery.',
      'Responsive ledger and reader patterns tested across desktop and mobile viewports.',
    ],
    stack: ['TypeScript', 'React 19', 'Next.js', 'Tailwind CSS 4'],
    githubUrl: 'https://github.com/Sharon-Sunu-George/CaseLawLibrary',
    liveUrl: 'https://case-law-library.vercel.app',
    previewMotif: 'caselaw',
  },
]
