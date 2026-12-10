export const profile = {
  name: 'Jeeva M',
  role: 'Software Development Engineer',
  location: 'Chennai, India',
  email: 'jeeva4772@gmail.com',
  github: 'https://github.com/jeeva-m-21',
  linkedin: 'https://www.linkedin.com/in/jeeva4772/',
  resumeUrl: '/resume.pdf',
  siteUrl: 'https://www.jeeva.website',
  education: {
    institution: 'Vellore Institute of Technology, Chennai',
    degree: 'Integrated M.Tech in Software Engineering',
    cgpa: '9.07 / 10.00',
    graduation: 'Expected June 2028',
  },
};

export interface Metric {
  value: string;
  label: string;
}

export interface Featured {
  slug: string;
  name: string;
  tagline: string;
  kind: string;
  description: string;
  icon: string;
  metrics: Metric[];
  highlights: string[];
  stack: string[];
  live?: { label: string; href: string };
  github: string;
  extra?: { label: string; href: string };
  badges: string[];
}

export const lekt: Featured = {
  slug: 'lekt',
  name: 'Lekt',
  kind: 'Full-stack · Web + Android · LLM pipeline',
  tagline: 'A daily research-paper feed whose AI summaries are checked against the paper before you see them.',
  description:
    'Thousands of ML papers hit arXiv every week. Lekt harvests them daily, admits the ones worth reading, and turns each into a 30-second Problem · Method · Results · Caveats card. Every LLM claim must cite a quote from the paper; a verifier checks the quote and every number before a card ships.',
  icon: '/projects/lekt/icon.svg',
  metrics: [
    { value: '58→95%', label: 'cards fully grounded after the verifier gate' },
    { value: '34→0%', label: 'malformed cards in the live feed' },
    { value: '4–5×', label: 'faster reads on Redis cache hit' },
    { value: '1.5s→0.35s', label: 'page load after region co-location' },
  ],
  highlights: [
    'Multi-source harvest (arXiv OAI-PMH, Hugging Face Daily Papers, Hacker News) merged by arXiv ID; ~1,363 papers per run, ~960 admitted.',
    'Admission gate scores significance (OpenAlex h-index, citations) and reader interest; defers brand-new papers instead of guessing.',
    'Hybrid lexical + vector ranking with Reciprocal Rank Fusion, taste vectors and MMR diversity.',
    'Two-layer reader with KaTeX, figures, glossary popovers, 60-second audio briefs and an offline Expo Android app.',
    '165 API tests, migration round-trip in CI, CodeQL, and a post-deploy smoke test against the live API.',
  ],
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'Next.js', 'TypeScript', 'React', 'Docker', 'Vercel'],
  live: { label: 'Open live app', href: 'https://lekt.jeeva.website/' },
  github: 'https://github.com/jeeva-m-21/lekt',
  extra: { label: 'Android APK', href: 'https://github.com/jeeva-m-21/lekt/releases/latest' },
  badges: ['Live in production', 'Daily ingest on GitHub Actions', 'Android release'],
};

export const kenwise: Featured = {
  slug: 'kenwise',
  name: 'Kenwise',
  kind: 'Developer tool · MCP server + CLI · npm',
  tagline: 'Know the code your AI wrote. Folder notes that are verified against the code and flagged when they go stale.',
  description:
    'Coding agents write most of the code, and you lose track of what is in your own repo. Kenwise has the agent leave a note on every folder it touches, rejects made-up paths, fingerprints the files under each note, and reports a note as out of date the moment the code changes. Runs fully local over stdio.',
  icon: '/projects/kenwise/icon.svg',
  metrics: [
    { value: '−43%', label: 'agent cost across 17 tasks (95% CI −54% to −22%)' },
    { value: '53→15', label: 'tool calls per orientation question' },
    { value: '204', label: 'passing tests across 31 files' },
    { value: '625', label: 'npm downloads in the last 30 days' },
  ],
  highlights: [
    'Benchmarked A/B on the documenso repository with a real agent loop; reports confidence intervals and the results that were not significant.',
    'Path-safety validation, secret-file exclusion and noise filtering by design; notes live in .kenwise/ and are reviewed through git.',
    'MCP tools: get_map, get_folder, find_for_task, report. SQLite FTS5 task search. kenwise ci fails builds when too many notes are stale.',
    'Compact MCP payloads: get_map response cut from 4,407 to 631 tokens versus v0.1.',
  ],
  stack: ['TypeScript', 'MCP', 'SQLite', 'Zod', 'Vitest', 'Node.js'],
  live: { label: 'Visit website', href: 'https://kenwise.jeeva.website' },
  github: 'https://github.com/jeeva-m-21/kenwise',
  extra: { label: 'npm package', href: 'https://www.npmjs.com/package/kenwise' },
  badges: ['Published on npm', 'MIT licensed', 'Works with Claude Code'],
};

export interface Project {
  title: string;
  kind: string;
  summary: string;
  metrics: Metric[];
  stack: string[];
  github: string;
  live?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: 'Shopfront',
    kind: 'PostGIS + MCP directory',
    summary:
      'Chennai local-business directory with natural-language spatial search: PostGIS retrieval, an LLM reranker with a fail-open circuit breaker, and a stateless MCP server published on the official MCP Registry.',
    metrics: [
      { value: '234', label: 'Vitest tests passing' },
      { value: '22 ms', label: 'p50 retrieval latency' },
      { value: 'κ 0.864', label: 'inter-annotator agreement' },
    ],
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'MCP', 'Vitest'],
    github: 'https://github.com/jeeva-m-21/shopfront',
    live: 'https://shopfront-rouge.vercel.app',
    image: '/images/parrys-chennai.jpg',
  },
  {
    title: 'Path Finder ESKF',
    kind: 'C++17 inertial navigation',
    summary:
      'Zero-allocation 15-state Error-State Kalman Filter for IMU-only dead-reckoning under heavy sensor degradation, evaluated across 50 trajectories (drones and pedestrians).',
    metrics: [
      { value: '−63.7%', label: 'ATE error vs baseline (2.10 m)' },
      { value: '78×', label: 'real-time, 12.8 ms per second' },
      { value: '272', label: 'tests (215 unit + 57 fuzz)' },
    ],
    stack: ['C++17', 'Python'],
    github: 'https://github.com/jeeva-m-21/samsung-track3-pathfinder',
    image: '/images/kc-135-block-45-glass-cockpit-2017.jpg',
  },
  {
    title: 'HeatScape GCC',
    kind: 'Geospatial ML planner',
    summary:
      'Urban heat-risk map and intervention planner for Greater Chennai: 100 m analytical grid over all zones, XGBoost thermal scoring with TreeSHAP explanations, and a MapLibre scenario planner.',
    metrics: [
      { value: '15 / 200', label: 'zones / wards covered' },
      { value: '100 m', label: 'grid resolution' },
      { value: '91', label: 'backend tests passing' },
    ],
    stack: ['TypeScript', 'Next.js', 'FastAPI', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/jeeva-m-21/HeatScape-GCC',
    image: '/projects/heatscape.png',
  },
  {
    title: 'ResearchOS',
    kind: 'DDD backend platform',
    summary:
      'ML engineering platform: experiment tracking, block notebooks and hybrid semantic search (vector + BM25 + trigram fused with RRF) on a single PostgreSQL + pgvector store with row-level security and Redis Streams.',
    metrics: [
      { value: '75+', label: 'tests passing' },
      { value: '<100 ms', label: 'p99 search target' },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'Kubernetes'],
    github: 'https://github.com/jeeva-m-21/ResearchOS',
  },
  {
    title: 'Traffic Violation Detector',
    kind: 'Computer vision · FastAPI',
    summary:
      'Real-time violation detection and ANPR on YOLO11: wrong-way kinematics, helmet enforcement, plate super-resolution and OCR correction for Indian plates, with an audit-trail dashboard.',
    metrics: [
      { value: '36', label: 'tests passing' },
      { value: 'YOLO11', label: 'detection backbone' },
    ],
    stack: ['Python', 'PyTorch', 'FastAPI'],
    github: 'https://github.com/jeeva-m-21/traffic-violation-detector',
  },
];

export interface Experience {
  organization: string;
  role: string;
  location: string;
  period: string;
  points: string[];
  stack: string[];
  stat: Metric;
}

export const experiences: Experience[] = [
  {
    organization: 'Zevaras',
    role: 'Software Development Engineer Intern',
    location: 'Chennai, India',
    period: 'May 2026 – Jul 2026',
    stat: { value: '4', label: 'retrieval stages in production' },
    points: [
      'Built and deployed a FastAPI RAG platform over an internal legal knowledge base (PDF, DOCX, TXT, Markdown) with per-conversation isolation.',
      'Combined dense vector search, BM25, Reciprocal Rank Fusion and a BGE cross-encoder reranker.',
      'Designed a provider interface that swaps Amazon Nova, Claude and DeepSeek without touching application logic.',
      'Migrated ChromaDB to PostgreSQL + pgvector for production, consolidating data services.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'AWS Bedrock', 'RRF'],
  },
  {
    organization: 'Indian Institute of Science (IISc)',
    role: 'AI/ML Engineering Intern · M.S. Bobji Lab',
    location: 'Bangalore, India',
    period: 'May 2025 – Jun 2025',
    stat: { value: '78 ms', label: 'on-device inference' },
    points: [
      'Trained a 3.1M-parameter YOLOv8 Nano segmentation model on 358 field images and 4,812 annotated leaf polygons.',
      'Reached 0.674 mAP@0.5 and 0.543 mAP@0.5:0.95 under overlap, occlusion and varying field lighting.',
      'Cut inference to 78 ms on a Qualcomm Snapdragon 855 for near real-time drone crop monitoring.',
    ],
    stack: ['PyTorch', 'YOLOv8', 'OpenCV', 'Edge AI'],
  },
];

export const recent = [
  { date: 'Dec 2026', text: 'Released prisma-v8-codemod on npm: 2,000+ downloads in its first week', href: '#maintainer' },
  { date: 'Dec 2026', text: 'Docs PR merged into Apache Polaris', href: '#open-source' },
  { date: 'Dec 2026', text: 'Transcript import merged into ClickHouse Loom (+4,100 lines)', href: '#open-source' },
  { date: 'Dec 2026', text: 'Lekt grounding gate: 58% → 95% fully grounded cards', href: '#lekt' },
  { date: 'Jul 2026', text: 'Finished SDE internship at Zevaras (production RAG)', href: '#experience' },
  { date: 'Feb 2026', text: 'First prize, HCLTech Embedded Systems Hackathon', href: '#hackathon' },
];

export const heroStats: Metric[] = [
  { value: '−43%', label: 'agent cost with Kenwise' },
  { value: '95%', label: 'grounded cards in Lekt' },
  { value: '9', label: 'merged PRs upstream (Apache, ClickHouse…)' },
  { value: '1st', label: 'prize · HCLTech hackathon' },
];

export const achievements = [
  { title: 'First Prize · HCLTech Embedded Systems Hackathon', detail: 'ForgeMCU Studio: multi-agent firmware generation', year: 'Feb 2026' },
  { title: 'Merit Student Award (twice)', detail: 'VIT Chennai, academic excellence', year: '2024–25' },
  { title: 'Coordinator · Frontend Kickstart', detail: 'ACM VIT Chapter, mentored undergraduates', year: '2024' },
];

export const skills: { heading: string; items: string[] }[] = [
  { heading: 'Languages', items: ['Python', 'TypeScript', 'C++17', 'Java', 'SQL'] },
  { heading: 'Backend & AI', items: ['FastAPI', 'Next.js', 'PyTorch', 'MCP', 'RAG & reranking'] },
  { heading: 'Data & Infra', items: ['PostgreSQL', 'pgvector', 'PostGIS', 'Redis', 'Docker', 'Kubernetes'] },
  { heading: 'Quality', items: ['Vitest', 'Playwright', 'pytest', 'GitHub Actions', 'CodeQL'] },
];

export const imageCredits = [
  { title: 'Parrys, Chennai', author: 'Abinayasekar357', licence: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Parrys,_Chennai.jpg' },
  { title: 'KC-135 Block 45 glass cockpit', author: 'Master Sgt. Vincent De Groot', licence: 'Public Domain', url: 'https://commons.wikimedia.org/wiki/File:KC-135_Block_45_glass_cockpit_2017.jpg' },
];

export interface OssPR { title: string; number: number; url: string; merged: string; add: number; del: number; files: number }
export interface OssRepo { repo: string; org: string; logo: string; stars: number; blurb: string; prs: OssPR[] }

const pr = (repo: string, number: number, title: string, merged: string, add: number, del: number, files: number): OssPR => ({
  title, number, merged, add, del, files, url: `https://github.com/${repo}/pull/${number}`,
});

/** Merged upstream PRs, pulled from GitHub (gh search prs --author jeeva-m-21 --merged). */
export const ossRepos: OssRepo[] = [
  {
    repo: 'apache/polaris', org: 'Apache Software Foundation', logo: '/oss/apache.png', stars: 2137,
    blurb: 'Interoperable open-source catalog for Apache Iceberg.',
    prs: [pr('apache/polaris', 6309, 'docs: troubleshooting page for credential vending and authorization', 'Dec 2026', 92, 6, 3)],
  },
  {
    repo: 'ClickHouse/loom', org: 'ClickHouse', logo: '/oss/clickhouse.png', stars: 304,
    blurb: 'Shared long-term memory and code index for AI agents, self-hosted on ClickHouse.',
    prs: [
      pr('ClickHouse/loom', 2121, 'ingest-transcript imports Claude and ChatGPT data exports', 'Dec 2026', 4100, 202, 41),
      pr('ClickHouse/loom', 2049, 'CLI import commands print help text for --org and --namespace', 'Dec 2026', 28, 11, 5),
      pr('ClickHouse/loom', 2050, 'CLI tracker, decisions and knowledge commands print help for --org', 'Dec 2026', 20, 12, 5),
    ],
  },
  {
    repo: 'neomjs/neo', org: 'neo.mjs', logo: '/oss/neomjs.png', stars: 3313,
    blurb: 'Multi-threaded web application framework.',
    prs: [
      pr('neomjs/neo', 23519, 'refactor(css): modernize legacy Apps and Examples CSS', 'Dec 2026', 107, 135, 20),
      pr('neomjs/neo', 23532, 'fix(covid): map N. Korea flag alias to the right asset', 'Dec 2026', 81, 29, 2),
    ],
  },
  {
    repo: 'git-cola/git-cola', org: 'git-cola', logo: '/oss/git-cola.png', stars: 2596,
    blurb: 'The highly caffeinated Git GUI.',
    prs: [pr('git-cola/git-cola', 1664, 'Clamp saved dialog geometry within desktop bounds', 'Dec 2026', 116, 11, 2)],
  },
  {
    repo: 'Paca-AI/paca', org: 'Paca', logo: '/oss/paca-ai.png', stars: 2174,
    blurb: 'Open-source, AI-native project board where humans and agents work together.',
    prs: [pr('Paca-AI/paca', 864, 'feat(plugins): allow CGNAT addresses for listed private hosts', 'Dec 2026', 150, 17, 13)],
  },
  {
    repo: 'optiland/optiland', org: 'Optiland', logo: '/oss/optiland.png', stars: 1118,
    blurb: 'Optical design and differentiable ray tracing in Python.',
    prs: [pr('optiland/optiland', 1269, 'feat(analysis): add ThermalFocusShift analysis', 'Dec 2026', 515, 0, 7)],
  },
];

export const ossTotals = (() => {
  const prs = ossRepos.flatMap((r) => r.prs);
  return {
    prs: prs.length,
    repos: ossRepos.length,
    stars: ossRepos.reduce((s, r) => s + r.stars, 0),
    add: prs.reduce((s, p) => s + p.add, 0),
    del: prs.reduce((s, p) => s + p.del, 0),
  };
})();

export const hackathon = {
  prize: 'First Prize',
  date: 'February 2026',
  event: 'HCLTech Embedded Systems Hackathon',
  project: 'ForgeMCU Studio',
  pitch: 'A governed multi-agent pipeline that turns one JSON spec into production-style embedded C/C++ firmware, unit tests, quality reports and build artifacts.',
  github: 'https://github.com/jeeva-m-21/ForgeMCU',
  stats: [
    { value: '5', label: 'specialised agents: architecture, code, test, quality, build' },
    { value: '6', label: 'MCU families: STM32, ESP32, Nordic, RP2040, Microchip, TI' },
    { value: '12', label: 'embedded-systems docs grounding every generation (RAG)' },
    { value: '1', label: 'JSON spec in, firmware + tests + build out' },
  ],
  points: [
    'LangGraph StateGraph orchestration with typed state, conditional routing and checkpoints.',
    'Model Context Protocol layer validates every agent input and output against safety and architecture rules.',
    'FastAPI backend (REST + WebSocket) and a React dashboard for live runs, artifacts and builds; headless CLI for CI.',
  ],
  stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'MCP'],
};

export const codemod = {
  name: 'prisma-v8-codemod',
  role: 'Author & maintainer',
  pkg: 'prisma-v8-codemod',
  tagline: 'Migrates Prisma 7 queries to Prisma 8’s new fluent ORM API, safely.',
  description:
    'Prisma 8 replaces the whole client API with a fluent query builder, so every query in an app has to be rewritten by hand. I built an AST codemod on ts-morph that rewrites them file by file, reads schema.prisma for exact model names, and type-checks its own output against Prisma 8 in CI. Anything it cannot rewrite unambiguously is left alone and reported with file:line:column.',
  github: 'https://github.com/jeeva-m-21/prisma-v8-codemod',
  npm: 'https://www.npmjs.com/package/prisma-v8-codemod',
  upstream: { label: 'Reported a Prisma 8 behaviour change upstream (prisma/orm #31381)', href: 'https://github.com/prisma/orm/issues/31381' },
  fallbackDownloads: 2025,
  stats: [
    { value: '80%', label: 'of real queries auto-rewritten (64 of 80, 7 codebases)' },
    { value: '11', label: 'npm releases, latest v0.3.6' },
    { value: '17', label: 'Prisma 7 → 8 query patterns supported' },
  ],
  practices: [
    'Dry-run diffs by default; --write only on request',
    'Output type-checked in CI against @prisma/orm-postgres 8.0.0-rc.28',
    'Flags legacy P20xx error handling instead of faking it',
    'Automated npm release workflow, CHANGELOG, CONTRIBUTING and SECURITY policy',
    'Ships a SKILL.md so coding agents can run it and resolve review items',
  ],
  before: `const users = await prisma.user.findMany({
  where: { active: true, age: { gt: 18 } },
  select: { id: true, email: true },
  orderBy: { createdAt: 'desc' },
  take: 10,
});`,
  after: `const users = await db.orm.public.User
  .where({ active: true })
  .where((u) => u.age.gt(18))
  .select('id', 'email')
  .orderBy((u) => u.createdAt.desc())
  .limit(10)
  .all();`,
};

/** npm downloads over the last 30 days, refreshed daily via ISR; falls back to the last known value if npm is unreachable. */
export async function npmDownloads(pkg: string, fallback: number): Promise<number> {
  try {
    const r = await fetch(`https://api.npmjs.org/downloads/point/last-month/${pkg}`, { next: { revalidate: 86400 } });
    if (!r.ok) return fallback;
    const d = (await r.json()) as { downloads?: number };
    return typeof d.downloads === 'number' ? d.downloads : fallback;
  } catch {
    return fallback;
  }
}
