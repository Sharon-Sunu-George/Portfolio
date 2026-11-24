export interface SpatialCoordinate {
  x: number
  y: number
}

export interface DestinationNode {
  id: string
  index: string
  title: string
  italicTitle?: string
  subtitle: string
  coords: SpatialCoordinate
  spotlightColor: string
  accentColor: string
  isPrototypeReady: boolean
  summary: string
  disciplines: string[]
  githubUrl: string
}

export const profileData = {
  name: 'Sharon Sunu George',
  degree: 'Information Science & Engineering Student',
  institution: 'Acharya Institute of Technology, Bengaluru',
  email: 'sharonsunugeorge060904@gmail.com',
  github: 'https://github.com/Sharon-Sunu-George',
  linkedin: 'https://www.linkedin.com/in/sharon-sunu-george-42a86a384/',
  statement:
    'Drawn to software engineering, applied AI/ML, and thoughtful web interfaces—learning by building practical systems rather than stopping at theory.',
}

export const destinations: DestinationNode[] = [
  {
    id: 'repo-detective',
    index: '01',
    title: 'Repo',
    italicTitle: 'Detective',
    subtitle: 'GitHub Repository Investigation & Structural Analysis',
    coords: { x: 760, y: -220 },
    spotlightColor: 'rgba(123, 166, 148, 0.16)',
    accentColor: '#7ba694',
    isPrototypeReady: true,
    summary:
      'An investigative interface that examines GitHub repositories—surfacing structural signals, commit rhythm, and architectural clues in one coherent workspace.',
    disciplines: ['TypeScript', 'React', 'GitHub API', 'AST & Tree Analysis'],
    githubUrl: 'https://github.com/Sharon-Sunu-George',
  },
  {
    id: 'cyber-sentinel',
    index: '02',
    title: 'Cyber',
    italicTitle: 'Sentinel',
    subtitle: 'Vulnerability Assessment & Risk Prioritization',
    coords: { x: -740, y: -190 },
    spotlightColor: 'rgba(196, 116, 110, 0.13)',
    accentColor: '#c4746e',
    isPrototypeReady: false,
    summary:
      'A cybersecurity triage workflow designed to evaluate vulnerabilities, contextualize severity, and bring clarity to remediation priorities.',
    disciplines: ['Security Engineering', 'Risk Analysis', 'Python', 'React'],
    githubUrl: 'https://github.com/Sharon-Sunu-George',
  },
  {
    id: 'case-law-library',
    index: '03',
    title: 'CaseLaw',
    italicTitle: 'Library',
    subtitle: 'Structured Legal Research & Precedent Discovery',
    coords: { x: 180, y: 580 },
    spotlightColor: 'rgba(212, 163, 115, 0.13)',
    accentColor: '#d4a373',
    isPrototypeReady: false,
    summary:
      'A calm, search-first legal research environment focused on information hierarchy, judgment readability, and cross-referenced citations.',
    disciplines: ['Information Architecture', 'Search UX', 'TypeScript'],
    githubUrl: 'https://github.com/Sharon-Sunu-George',
  },
]

export interface PipelineStage {
  id: string
  step: string
  title: string
  module: string
  description: string
  inputShape: string
  outputShape: string
}

export const repoDetectiveCaseStudy = {
  title: 'RepoDetective',
  tagline: 'Turning raw repository metadata into an interactive investigation.',
  intro:
    'Before relying on an open-source repository or auditing an unfamiliar codebase, engineers spend significant time jumping between file trees, commit logs, issue threads, and dependency manifests. RepoDetective reframes that fragmented process as a deliberate, detective-inspired investigation.',
  problem:
    'Standard repository views optimize for day-to-day hosting rather than holistic structural comprehension. Useful signals—like whether documentation matches code structure, how concentrated authorship is, or how files are organized—stay buried across disconnected tabs.',
  approach:
    'Instead of dumping tables of raw counts, RepoDetective treats a repository as a case file. The application fetches repository metadata and directory trees on demand, normalizes them into structured structural clues, and lets the user inspect the codebase through interactive lenses.',
  architectureStages: [
    {
      id: 'ingest',
      step: '01',
      title: 'Metadata & Tree Acquisition',
      module: 'githubClient.ts',
      description:
        'Fetches repository metadata, recursive git trees, and recent commit headers while guarding against unauthenticated API rate ceilings through client-side response caching.',
      inputShape: 'owner/repo identifier',
      outputShape: 'Cached RepoSnapshot + GitTreeNode[]',
    },
    {
      id: 'parse',
      step: '02',
      title: 'Structural Clue Extraction',
      module: 'clueAnalyzer.ts',
      description:
        'Walks the file tree to identify project conventions: presence of tests, CI workflows, dependency manifests, documentation coverage, and module depth.',
      inputShape: 'Normalized GitTreeNode[]',
      outputShape: 'Typed ClueSignal[] & FileTaxonomy',
    },
    {
      id: 'rhythm',
      step: '03',
      title: 'Activity & Authorship Mapping',
      module: 'cadenceMapper.ts',
      description:
        'Groups recent commit timestamps and contributor footprints to reveal maintenance cadence and whether knowledge is distributed or concentrated.',
      inputShape: 'CommitHeader[] stream',
      outputShape: 'TemporalBuckets & AuthorshipMap',
    },
    {
      id: 'lens',
      step: '04',
      title: 'Interactive Case Board UI',
      module: 'InvestigationCanvas.tsx',
      description:
        'Renders clues, file architecture, and codebase findings inside a cohesive detective workspace without overwhelming the screen with raw JSON.',
      inputShape: 'InvestigationState',
      outputShape: 'Interactive Lens Views',
    },
  ] as PipelineStage[],
  engineeringDecisions: [
    {
      title: 'Rate-Limit Defensive Caching',
      detail:
        'Unauthenticated GitHub REST API requests are tightly capped. Caching normalized repository snapshots in session state prevents duplicate fetches when switching between investigation lenses.',
    },
    {
      title: 'Lazy Tree Traversal',
      detail:
        'Large repositories can return thousands of tree entries. Clue extraction separates shallow top-level convention checks from deeper directory inspection so the interface stays responsive.',
    },
    {
      title: 'Theme Without Noise',
      detail:
        'A detective metaphor can easily turn cartoonish. Visual restraint—muted verdigris tones, crisp structural hairlines, and typographic hierarchy—keeps the experience sharp and practical.',
    },
  ],
  learnings:
    'Building RepoDetective sharpened my understanding of asynchronous API orchestration, designing state shapes that decouple raw external payloads from UI views, and balancing thematic personality with genuine developer utility.',
  githubUrl: 'https://github.com/Sharon-Sunu-George',
}
