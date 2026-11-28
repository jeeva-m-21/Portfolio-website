import type { WorkItem, ExperienceEntry, AchievementEntry } from '@/types';

export const profile = {
  name: 'Jeeva M',
  role: 'Software Development Engineer',
  headline: 'Software systems built to ship.',
  subline:
    'Integrated M.Tech in Software Engineering at VIT Chennai (9.07 CGPA). Building backend retrieval engines, MCP developer tools, and real-time systems.',
  location: 'Chennai, India',
  replyTime: 'Usually replies within 24 hours',
  email: 'jeeva4772@gmail.com',
  github: 'https://github.com/jeeva-m-21',
  linkedin: 'https://www.linkedin.com/in/jeeva4772/',
  resumeUrl: '/resume.pdf',
  education: {
    institution: 'Vellore Institute of Technology, Chennai',
    degree: 'Integrated M.Tech in Software Engineering',
    cgpa: '9.07 / 10.00',
    graduation: 'Expected June 2028',
  },
};

export const workItems: WorkItem[] = [
  {
    slug: 'lekt',
    title: 'Lekt',
    category: 'platforms',
    kind: 'Editorial Paper Reader',
    year: '2026',
    summary:
      'Daily arXiv preprint reader that turns dense papers into scannable Problem, Method, Results, and Limitations cards.',
    architecture:
      'Daily ingestion pipeline producing structured Problem, Method, Results, and Limitations cards backed by a Next.js App Router reader.',
    metrics: ['Live at lekt.jeeva.website', 'Daily arXiv ingest', 'Progressive disclosure UI'],
    stack: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS'],
    image: '/images/noirlab-hq-server-racks-6v6a0404-cc.jpg',
    imageAlt: 'Compute server racks powering automated literature ingestion',
    imageWidth: 1920,
    imageHeight: 1280,
    github: 'https://github.com/jeeva-m-21/lekt',
    liveUrl: 'https://lekt.jeeva.website/',
  },
  {
    slug: 'orient',
    title: 'Orient',
    category: 'infrastructure',
    kind: 'MCP Codebase Map',
    year: '2026',
    summary:
      'Local-first MCP server that maps any codebase with Tree-sitter so developers and AI coding agents understand architecture without blind exploration.',
    architecture:
      'Three-layer trust architecture combining deterministic Tree-sitter symbol parsing, framework resolvers, and grounded narrative generation with zero telemetry.',
    metrics: ['201 unit + 14 E2E tests', '100% local-first MCP', 'Zero telemetry'],
    stack: ['TypeScript', 'MCP', 'Tree-sitter', 'Next.js'],
    image: '/images/servers-in-a-rack.jpg',
    imageAlt: 'Structured server rack wiring reflecting deterministic system topology',
    imageWidth: 1886,
    imageHeight: 2835,
    github: 'https://github.com/jeeva-m-21/orient',
  },
  {
    slug: 'shopfront',
    title: 'Shopfront',
    category: 'platforms',
    kind: 'PostGIS + MCP Directory',
    year: '2026',
    summary:
      'Chennai local business directory with natural-language spatial search powered by PostgreSQL/PostGIS, reranking, and an official MCP Registry server.',
    architecture:
      'Next.js 15 + PostgreSQL 16 / PostGIS 3.4 backend exposing both a web storefront and a stateless MCP endpoint for AI assistants.',
    metrics: ['234/234 Vitest passing', 'Playwright E2E verified', 'Published on MCP Registry'],
    stack: ['TypeScript', 'Next.js 15', 'PostGIS', 'MCP', 'Vitest'],
    image: '/images/parrys-chennai.jpg',
    imageAlt: 'Parrys Corner commercial district in Chennai',
    imageWidth: 1920,
    imageHeight: 3226,
    github: 'https://github.com/jeeva-m-21/shopfront',
    liveUrl: 'https://shopfront-rouge.vercel.app',
  },
  {
    slug: 'researchos',
    title: 'ResearchOS',
    category: 'platforms',
    kind: 'DDD Backend Platform',
    year: '2026',
    summary:
      'Open-source ML engineering platform for experiment tracking, block notebooks, hybrid semantic search, and an offline-first SDK.',
    architecture:
      'Domain-Driven Design with Hexagonal Architecture, single PostgreSQL + pgvector store with Row-Level Security, and Redis Streams event consumer groups.',
    metrics: ['Hybrid vector + BM25 + trigram RRF', 'Redis Streams event bus', 'Kubernetes & Terraform ready'],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis Streams', 'Next.js'],
    image: '/images/full-wafer-of-intel-quantum-computers.jpg',
    imageAlt: 'Full silicon wafer of processor dies representing distributed ML infrastructure',
    imageWidth: 1920,
    imageHeight: 1343,
    github: 'https://github.com/jeeva-m-21/ResearchOS',
  },
  {
    slug: 'samsung-track3-pathfinder',
    title: 'Path Finder ESKF',
    category: 'infrastructure',
    kind: 'C++17 Inertial Navigation',
    year: '2026',
    summary:
      'Zero-allocation C++17 15-state Error-State Kalman Filter (ESKF) for IMU-only dead-reckoning under heavy sensor degradation.',
    architecture:
      'Deterministic single-thread C++17 estimator with zero dynamic heap allocation in the hot loop, benchmarked across 50 degraded trajectory runs.',
    metrics: ['2.102 m ATE RMSE', '12.80 ms/s single-core latency', '23.52 MB peak RSS'],
    stack: ['C++17', 'Python', '15-State ESKF', 'IMU Dead-Reckoning'],
    image: '/images/kc-135-block-45-glass-cockpit-2017.jpg',
    imageAlt: 'Digital avionics glass cockpit HUD representing inertial navigation and ESKF telemetry',
    imageWidth: 1920,
    imageHeight: 1281,
    github: 'https://github.com/jeeva-m-21/samsung-track3-pathfinder',
  },
  {
    slug: 'heatscape-gcc',
    title: 'HeatScape GCC',
    category: 'platforms',
    kind: 'Geospatial ML Planner',
    year: '2026',
    summary:
      'Urban heat risk map and intervention planner covering all 15 zones and 200 wards of Greater Chennai Corporation.',
    architecture:
      'FastAPI + PostGIS backend paired with XGBoost thermal risk scoring and a Next.js + MapLibre GL interactive ward planner.',
    metrics: ['15 Zones · 200 Wards', 'FastAPI + PostGIS + XGBoost', 'Docker Compose ready'],
    stack: ['TypeScript', 'Next.js', 'FastAPI', 'PostGIS', 'XGBoost'],
    image: '/images/thermal-satellite-imagery-shows-variations-in-northeast.png',
    imageAlt: 'Thermal satellite imagery illustrating urban heat mapping and geospatial ML',
    imageWidth: 1920,
    imageHeight: 1080,
    github: 'https://github.com/jeeva-m-21/HeatScape-GCC',
  },
];

export const experiences: ExperienceEntry[] = [
  {
    organization: 'Zevaras',
    role: 'Software Development Engineer Intern',
    location: 'Chennai, India',
    startDate: 'May 2026',
    endDate: 'July 2026',
    contributions: [
      'Built and deployed a FastAPI-based RAG platform serving an internal legal knowledge base across PDF, DOCX, TXT, and Markdown with per-conversation isolation.',
      'Combined dense vector search, BM25 keyword search, Reciprocal Rank Fusion, and a BGE cross-encoder reranker.',
      'Designed a provider interface switching between Amazon Nova, Claude, and DeepSeek without modifying application logic.',
      'Migrated from ChromaDB to PostgreSQL (pgvector) for production deployment, consolidating data services.',
    ],
    technologies: ['FastAPI', 'PostgreSQL', 'pgvector', 'AWS Bedrock', 'RRF', 'BGE Reranker'],
  },
  {
    organization: 'Indian Institute of Science (IISc), Bangalore',
    role: 'AI/ML Engineering Intern · M.S. Bobji Lab',
    location: 'Bangalore, India',
    startDate: 'May 2025',
    endDate: 'June 2025',
    contributions: [
      'Built and trained a 3.1M-parameter YOLOv8 Nano segmentation model on 358 field images and 4,812 annotated leaf polygons.',
      'Reached 0.674 mAP@0.5 and 0.543 mAP@0.5:0.95 under leaf overlap, occlusion, and varying field illumination.',
      'Reduced inference latency to 78 ms on a Qualcomm Snapdragon 855 for near real-time drone crop monitoring.',
    ],
    technologies: ['PyTorch', 'YOLOv8', 'OpenCV', 'Edge AI', 'Snapdragon 855'],
  },
  {
    organization: 'HCLTech',
    role: 'Software Engineering Intern',
    location: 'Chennai, India',
    startDate: '2024',
    endDate: '2024',
    contributions: [
      'Contributed to enterprise-scale software development projects within cross-functional engineering teams.',
      'Applied structured code review, testing, and documentation practices across large codebases.',
    ],
    technologies: ['Software Engineering', 'CI/CD', 'Enterprise Systems'],
  },
];

export const achievements: AchievementEntry[] = [
  {
    id: 'hackathon',
    title: 'First Prize · HCLTech Embedded Systems Hackathon',
    subtitle: 'AI-assisted firmware generation for ESP32 & Arduino',
    year: '2024',
    description:
      'Built an AI-assisted embedded code generation workflow for resource-constrained microcontrollers.',
  },
  {
    id: 'merit',
    title: 'Merit Student Award (Twice) · VIT Chennai',
    subtitle: 'Integrated M.Tech in Software Engineering',
    year: '2024–2025',
    description:
      'Awarded twice for academic excellence (9.07 / 10.00 CGPA).',
  },
  {
    id: 'acm',
    title: 'Coordinator · Frontend Kickstart',
    subtitle: 'Office of Student Welfare, ACM VIT Chapter',
    year: '2024',
    description:
      'Organized and mentored hands-on frontend engineering sessions for undergraduate students.',
  },
];

export const proofColumns = [
  {
    heading: 'Languages',
    items: ['Python', 'TypeScript', 'C / C++17', 'Java', 'SQL'],
  },
  {
    heading: 'Backend & AI',
    items: ['FastAPI', 'Next.js', 'PyTorch', 'LangGraph', 'MCP', 'BGE Reranking'],
  },
  {
    heading: 'Data & Infra',
    items: ['PostgreSQL', 'pgvector', 'PostGIS', 'Redis Streams', 'Docker', 'Kubernetes'],
  },
  {
    heading: 'Quality & Edge',
    items: ['Vitest', 'Playwright', 'Tree-sitter', 'YOLOv8', '15-State ESKF'],
  },
];

export const imageCredits = [
  {
    title: 'SAIL cockpit interior (JSC2011-E-067676)',
    author: 'NASA / Smiley N. Pool',
    licence: 'Public Domain',
    licenceUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:SAIL_cockpit_interior_(JSC2011-E-067676).jpg',
  },
  {
    title: 'KC-135 Block 45 glass cockpit 2017',
    author: 'Master Sgt. Vincent De Groot',
    licence: 'Public Domain',
    licenceUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:KC-135_Block_45_glass_cockpit_2017.jpg',
  },
  {
    title: 'Full wafer of Intel quantum computers',
    author: 'Steve Jurvetson',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:Full_wafer_of_Intel_quantum_computers.jpg',
  },
  {
    title: 'Parrys, Chennai',
    author: 'Abinayasekar357',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:Parrys,_Chennai.jpg',
  },
  {
    title: 'Thermal Satellite Imagery (NESDIS 2016-09-13)',
    author: 'NOAA / NASA',
    licence: 'Public Domain',
    licenceUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:Thermal_Satellite_Imagery_shows_Variations_in_Northeast_U_S_(NESDIS_2016-09-13).png',
  },
  {
    title: 'NOIRLab HQ Server Racks (6V6A0404-CC)',
    author: 'NOIRLab/NSF/AURA/T. Slovinský',
    licence: 'CC BY 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    pageUrl: 'https://commons.wikimedia.org/w/index.php?curid=134195917',
  },
  {
    title: 'Servers in a Rack',
    author: 'Abigor',
    licence: 'CC BY-SA 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:Servers_in_a_Rack.jpg',
  },
];
