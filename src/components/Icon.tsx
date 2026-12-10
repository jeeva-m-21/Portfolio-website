import {
  siPython, siTypescript, siCplusplus, siPostgresql, siFastapi, siNextdotjs, siPytorch, siRedis,
  siDocker, siKubernetes, siReact, siTailwindcss, siVitest, siGithub, siVercel, siNodedotjs,
  siSqlite, siZod, siGithubactions, siNpm, siOpencv, siModelcontextprotocol, siSupabase, siJavascript,
  type SimpleIcon,
} from 'simple-icons';

const MAP: Record<string, SimpleIcon> = {
  Python: siPython, TypeScript: siTypescript, 'C++17': siCplusplus, PostgreSQL: siPostgresql,
  pgvector: siPostgresql, FastAPI: siFastapi, 'Next.js': siNextdotjs, PyTorch: siPytorch,
  Redis: siRedis, Docker: siDocker, Kubernetes: siKubernetes, React: siReact, Tailwind: siTailwindcss,
  Vitest: siVitest, GitHub: siGithub, Vercel: siVercel, 'Node.js': siNodedotjs, SQLite: siSqlite,
  Zod: siZod, 'GitHub Actions': siGithubactions, npm: siNpm, OpenCV: siOpencv, MCP: siModelcontextprotocol,
  Supabase: siSupabase, JavaScript: siJavascript, YOLOv8: siPytorch,
};

export function hasIcon(name: string) { return name in MAP; }

export function Icon({ name, size = 16, colored = false }: { name: string; size?: number; colored?: boolean }) {
  const i = MAP[name];
  if (!i) return null;
  return (
    <svg role="img" aria-hidden viewBox="0 0 24 24" width={size} height={size} fill={colored ? `#${i.hex}` : 'currentColor'}>
      <path d={i.path} />
    </svg>
  );
}

export function Tag({ name }: { name: string }) {
  return (
    <span className="chip">
      <Icon name={name} size={12} colored />
      {name}
    </span>
  );
}

export function GithubMark({ size = 16 }: { size?: number }) {
  return <Icon name="GitHub" size={size} />;
}
export function LinkedinMark({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
