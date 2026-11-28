import {
  siPython,
  siTypescript,
  siCplusplus,
  siPostgresql,
  siFastapi,
  siNextdotjs,
  siPytorch,
  siRedis,
  siDocker,
  siKubernetes,
  siReact,
  siTailwindcss,
  siVitest,
  siLinux,
  siGit,
  siGithub,
  type SimpleIcon,
} from 'simple-icons';

const ICON_MAP: Record<string, SimpleIcon> = {
  Python: siPython,
  TypeScript: siTypescript,
  'C / C++17': siCplusplus,
  'C++17': siCplusplus,
  PostgreSQL: siPostgresql,
  pgvector: siPostgresql,
  PostGIS: siPostgresql,
  FastAPI: siFastapi,
  'Next.js': siNextdotjs,
  PyTorch: siPytorch,
  Redis: siRedis,
  'Redis Streams': siRedis,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  React: siReact,
  'Tailwind CSS': siTailwindcss,
  Vitest: siVitest,
  Linux: siLinux,
  Git: siGit,
  GitHub: siGithub,
};

interface StackIconProps {
  name: string;
  size?: number;
  className?: string;
}

/** Renders an official Simple Icons SVG mark for known stack technologies. */
export function StackIcon({ name, size = 16, className = '' }: StackIconProps) {
  const icon = ICON_MAP[name];
  if (!icon) return null;

  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}
