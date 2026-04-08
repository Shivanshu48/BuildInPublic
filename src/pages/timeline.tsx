import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GitCommit, GitBranch, Tag, Plus, ChevronDown,
  ChevronRight, Clock, CheckCircle2, Circle, AlertCircle,
  Zap, Code2, Bug, Rocket, BookOpen, Star,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type CommitType = 'feat' | 'fix' | 'docs' | 'refactor' | 'chore' | 'perf' | 'milestone';
type ProjectStage = 'idea' | 'building' | 'beta' | 'shipped';

interface Commit {
  hash: string;
  type: CommitType;
  message: string;
  body?: string;
  timestamp: string;
  linesAdded: number;
  linesRemoved: number;
  tags?: string[];
}

interface Week {
  id: number;
  label: string;
  stage: ProjectStage;
  summary: string;
  commits: Commit[];
  milestone?: string;
}

interface Project {
  id: number;
  name: string;
  description: string;
  stack: string[];
  color: string;
  weeks: Week[];
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const PROJECTS: Project[] = [
  {
    id: 1,
    name: 'devtrack-cli',
    description: 'Terminal-based project tracker with GitHub sync',
    stack: ['Node.js', 'TypeScript', 'GitHub API'],
    color: '#00FF94',
    weeks: [
      {
        id: 1,
        label: 'Week 1',
        stage: 'idea',
        summary: 'Ideation & scaffolding. Defined the core CLI commands and project structure.',
        milestone: 'Project initialized',
        commits: [
          { hash: 'a1b2c3d', type: 'chore', message: 'init: scaffold CLI project with TypeScript', timestamp: 'Mon 9:12 AM', linesAdded: 847, linesRemoved: 0 },
          { hash: 'e4f5g6h', type: 'feat', message: 'feat: add basic CLI argument parser', timestamp: 'Tue 2:30 PM', linesAdded: 124, linesRemoved: 12, body: 'Implemented yargs-based argument parsing with --help and --version flags.' },
          { hash: 'i7j8k9l', type: 'docs', message: 'docs: write initial README with usage examples', timestamp: 'Wed 11:00 AM', linesAdded: 89, linesRemoved: 0 },
          { hash: 'm1n2o3p', type: 'chore', message: 'chore: configure ESLint and Prettier', timestamp: 'Wed 3:45 PM', linesAdded: 56, linesRemoved: 3 },
        ],
      },
      {
        id: 2,
        label: 'Week 2',
        stage: 'building',
        summary: 'Core features. Built project tracking, status commands, and local storage.',
        commits: [
          { hash: 'q4r5s6t', type: 'feat', message: 'feat: implement project init command', timestamp: 'Mon 10:00 AM', linesAdded: 203, linesRemoved: 14 },
          { hash: 'u7v8w9x', type: 'feat', message: 'feat: add local JSON storage for project state', timestamp: 'Tue 1:15 PM', linesAdded: 178, linesRemoved: 0, body: 'Uses ~/.devtrack/projects.json for persistence. Handles concurrent writes with file locking.' },
          { hash: 'y1z2a3b', type: 'fix', message: 'fix: resolve path resolution bug on Windows', timestamp: 'Wed 9:30 AM', linesAdded: 23, linesRemoved: 18, tags: ['bug'] },
          { hash: 'c4d5e6f', type: 'feat', message: 'feat: add status command with colored output', timestamp: 'Thu 4:00 PM', linesAdded: 156, linesRemoved: 0 },
          { hash: 'g7h8i9j', type: 'perf', message: 'perf: lazy-load GitHub API client', timestamp: 'Fri 2:00 PM', linesAdded: 34, linesRemoved: 67 },
        ],
      },
      {
        id: 3,
        label: 'Week 3',
        stage: 'building',
        summary: 'GitHub integration. Synced local state with GitHub issues and PRs.',
        milestone: 'GitHub sync working',
        commits: [
          { hash: 'k1l2m3n', type: 'feat', message: 'feat: integrate GitHub REST API for issue sync', timestamp: 'Mon 11:00 AM', linesAdded: 312, linesRemoved: 0 },
          { hash: 'o4p5q6r', type: 'fix', message: 'fix: handle GitHub rate limiting with exponential backoff', timestamp: 'Tue 3:30 PM', linesAdded: 67, linesRemoved: 12, tags: ['bug', 'api'] },
          { hash: 's7t8u9v', type: 'feat', message: 'feat: add PR status tracking', timestamp: 'Thu 10:00 AM', linesAdded: 189, linesRemoved: 23 },
          { hash: 'w1x2y3z', type: 'refactor', message: 'refactor: extract API client into separate module', timestamp: 'Fri 1:00 PM', linesAdded: 45, linesRemoved: 134 },
        ],
      },
      {
        id: 4,
        label: 'Week 4 — Launch',
        stage: 'shipped',
        summary: 'Polish, testing, and npm publish. Shipped v1.0.0.',
        milestone: '🚀 v1.0.0 shipped to npm',
        commits: [
          { hash: 'a4b5c6d', type: 'feat', message: 'feat: add interactive TUI mode with ink', timestamp: 'Mon 9:00 AM', linesAdded: 445, linesRemoved: 12 },
          { hash: 'e7f8g9h', type: 'docs', message: 'docs: complete API documentation', timestamp: 'Tue 2:00 PM', linesAdded: 234, linesRemoved: 0 },
          { hash: 'i1j2k3l', type: 'fix', message: 'fix: edge case in project name validation', timestamp: 'Wed 11:30 AM', linesAdded: 12, linesRemoved: 8, tags: ['bug'] },
          { hash: 'm4n5o6p', type: 'chore', message: 'chore: configure npm publish workflow', timestamp: 'Thu 3:00 PM', linesAdded: 78, linesRemoved: 0 },
          { hash: 'q7r8s9t', type: 'milestone', message: 'release: v1.0.0 🚀', timestamp: 'Fri 5:00 PM', linesAdded: 0, linesRemoved: 0, tags: ['release', 'v1.0.0'] },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'react-form-wizard',
    description: 'Multi-step form library with validation and animations',
    stack: ['React', 'TypeScript', 'Zod'],
    color: '#3178C6',
    weeks: [
      {
        id: 1,
        label: 'Week 1',
        stage: 'idea',
        summary: 'API design and core hook implementation.',
        commits: [
          { hash: 'aa1bb2c', type: 'chore', message: 'init: create library scaffold with Vite', timestamp: 'Mon 10:00 AM', linesAdded: 512, linesRemoved: 0 },
          { hash: 'dd3ee4f', type: 'feat', message: 'feat: implement useFormWizard core hook', timestamp: 'Wed 2:00 PM', linesAdded: 267, linesRemoved: 0 },
        ],
      },
      {
        id: 2,
        label: 'Week 2',
        stage: 'building',
        summary: 'Validation integration and step components.',
        milestone: 'Core API stable',
        commits: [
          { hash: 'gg5hh6i', type: 'feat', message: 'feat: integrate Zod schema validation per step', timestamp: 'Tue 11:00 AM', linesAdded: 189, linesRemoved: 34 },
          { hash: 'jj7kk8l', type: 'feat', message: 'feat: add animated step transitions', timestamp: 'Thu 3:00 PM', linesAdded: 145, linesRemoved: 0 },
          { hash: 'mm9nn0o', type: 'milestone', message: 'release: v0.1.0-beta 🎉', timestamp: 'Fri 4:30 PM', linesAdded: 0, linesRemoved: 0, tags: ['beta'] },
        ],
      },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

type IconComp = React.FC<{ size?: number; style?: React.CSSProperties; className?: string }>;

const COMMIT_META: Record<CommitType, { color: string; label: string; icon: IconComp }> = {
  feat:      { color: '#00FF94', label: 'feat',      icon: Zap },
  fix:       { color: '#FF6B6B', label: 'fix',       icon: Bug },
  docs:      { color: '#3178C6', label: 'docs',      icon: BookOpen },
  refactor:  { color: '#F0A500', label: 'refactor',  icon: Code2 },
  chore:     { color: '#888',    label: 'chore',     icon: GitCommit },
  perf:      { color: '#E05CC7', label: 'perf',      icon: Rocket },
  milestone: { color: '#FFD700', label: 'milestone', icon: Star },
};

const STAGE_META: Record<ProjectStage, { label: string; color: string; icon: IconComp }> = {
  idea:     { label: 'Idea',     color: '#888',    icon: Circle },
  building: { label: 'Building', color: '#F0A500', icon: AlertCircle },
  beta:     { label: 'Beta',     color: '#3178C6', icon: GitBranch },
  shipped:  { label: 'Shipped',  color: '#00FF94', icon: CheckCircle2 },
};

function shortHash(hash: string) {
  return hash.slice(0, 7);
}

// ─── Commit Row ───────────────────────────────────────────────────────────────

function CommitRow({ commit }: { commit: Commit }) {
  const [expanded, setExpanded] = useState(false);
  const meta = COMMIT_META[commit.type];
  const Icon = meta.icon;

  return (
    <div className="group">
      <div
        className="flex items-start gap-3 py-2 px-3 rounded hover:bg-muted/40 transition-colors cursor-pointer"
        onClick={() => commit.body && setExpanded(!expanded)}
      >
        {/* Commit dot */}
        <div className="mt-0.5 shrink-0 flex flex-col items-center">
          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center" style={{ borderColor: meta.color, background: `${meta.color}18` }}>
            <Icon size={9} style={{ color: meta.color }} />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold" style={{ color: meta.color, fontFamily: 'var(--font-heading)' }}>
              {meta.label}
            </span>
            <span className="text-xs text-foreground/90 flex-1 min-w-0 truncate">{commit.message.replace(/^[a-z]+:\s/, '')}</span>
          </div>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="text-xs text-muted-foreground font-mono">{shortHash(commit.hash)}</span>
            <span className="text-xs text-muted-foreground flex items-center gap-1" style={{ fontFamily: 'var(--font-heading)' }}>
              <Clock size={9} />
              {commit.timestamp}
            </span>
            <span className="text-xs text-green-500/70" style={{ fontFamily: 'var(--font-heading)' }}>+{commit.linesAdded}</span>
            {commit.linesRemoved > 0 && (
              <span className="text-xs text-red-500/70" style={{ fontFamily: 'var(--font-heading)' }}>-{commit.linesRemoved}</span>
            )}
            {commit.tags?.map(tag => (
              <span key={tag} className="text-xs px-1.5 py-0 rounded bg-muted text-muted-foreground border border-border/60" style={{ fontFamily: 'var(--font-heading)' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {commit.body && (
          <ChevronRight size={12} className={`text-muted-foreground shrink-0 mt-1 transition-transform ${expanded ? 'rotate-90' : ''}`} />
        )}
      </div>

      <AnimatePresence>
        {expanded && commit.body && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden"
          >
            <div className="ml-8 mr-3 mb-2 px-3 py-2 rounded bg-muted/40 border border-border/50">
              <p className="text-xs text-muted-foreground leading-relaxed">{commit.body}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Week Block ───────────────────────────────────────────────────────────────

function WeekBlock({ week, isLast }: { week: Week; isLast: boolean }) {
  const [open, setOpen] = useState(true);
  const stageMeta = STAGE_META[week.stage];
  const StageIcon = stageMeta.icon;
  const totalAdded = week.commits.reduce((s, c) => s + c.linesAdded, 0);
  const totalRemoved = week.commits.reduce((s, c) => s + c.linesRemoved, 0);

  return (
    <div className="relative flex gap-4">
      {/* Timeline spine */}
      <div className="flex flex-col items-center shrink-0 w-8">
        <div
          className="w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 bg-card"
          style={{ borderColor: stageMeta.color }}
        >
          <StageIcon size={14} style={{ color: stageMeta.color }} />
        </div>
        {!isLast && <div className="flex-1 w-px bg-border mt-1" />}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8 min-w-0">
        {/* Week header */}
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-start justify-between gap-3 mb-2 group"
        >
          <div className="text-left">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                {week.label}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  color: stageMeta.color,
                  background: `${stageMeta.color}18`,
                  border: `1px solid ${stageMeta.color}30`,
                  fontFamily: 'var(--font-heading)',
                }}
              >
                {stageMeta.label}
              </span>
              {week.milestone && (
                <span className="text-xs px-2 py-0.5 rounded-full text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 flex items-center gap-1" style={{ fontFamily: 'var(--font-heading)' }}>
                  <Tag size={9} />
                  {week.milestone}
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">{week.summary}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0 mt-0.5">
            <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              {week.commits.length} commits
            </span>
            <span className="text-xs text-green-500/70" style={{ fontFamily: 'var(--font-heading)' }}>+{totalAdded}</span>
            <span className="text-xs text-red-500/70" style={{ fontFamily: 'var(--font-heading)' }}>-{totalRemoved}</span>
            <ChevronDown size={13} className={`text-muted-foreground transition-transform ${open ? '' : '-rotate-90'}`} />
          </div>
        </button>

        {/* Commits */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="rounded-lg border border-border bg-card overflow-hidden">
                {week.commits.map((commit, i) => (
                  <div key={commit.hash} className={i < week.commits.length - 1 ? 'border-b border-border/50' : ''}>
                    <CommitRow commit={commit} />
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TimelinePage() {
  const [activeProject, setActiveProject] = useState(PROJECTS[0]);

  const totalCommits = activeProject.weeks.reduce((s, w) => s + w.commits.length, 0);
  const totalAdded = activeProject.weeks.flatMap(w => w.commits).reduce((s, c) => s + c.linesAdded, 0);
  const totalRemoved = activeProject.weeks.flatMap(w => w.commits).reduce((s, c) => s + c.linesRemoved, 0);

  return (
    <>
      <title>Project Timeline — BuildInPublic</title>
      <meta name="description" content="Visual Git-style commit history for your BuildInPublic projects. Week by week, from idea to launch." />

      <div className="min-h-screen bg-background">
        {/* Page header */}
        <div className="border-b border-border bg-card/40">
          <div className="container mx-auto px-4 py-10">
            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <span className="text-primary">&gt;_</span>
              <span className="uppercase tracking-widest">git log --all --graph</span>
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Project Timeline
            </h1>
            <p className="text-muted-foreground text-sm max-w-lg">
              Visual commit history from idea to launch. Every week, every decision, every bug — documented in public.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar — project selector */}
            <aside className="lg:w-64 shrink-0">
              <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>your_projects</p>
              <div className="flex flex-col gap-2">
                {PROJECTS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveProject(p)}
                    className={`text-left p-3 rounded-lg border transition-all duration-200 ${
                      activeProject.id === p.id
                        ? 'border-primary/40 bg-primary/5'
                        : 'border-border bg-card hover:border-border/80 hover:bg-muted/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                      <span className="text-xs font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{p.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2 leading-snug">{p.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {p.stack.map(s => (
                        <span key={s} className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border/60" style={{ fontFamily: 'var(--font-heading)' }}>{s}</span>
                      ))}
                    </div>
                  </button>
                ))}

                <button className="flex items-center gap-2 p-3 rounded-lg border border-dashed border-border text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors text-xs" style={{ fontFamily: 'var(--font-heading)' }}>
                  <Plus size={12} />
                  new_project
                </button>
              </div>

              {/* Legend */}
              <div className="mt-6">
                <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>commit_types</p>
                <div className="flex flex-col gap-1.5">
                  {(Object.entries(COMMIT_META) as [CommitType, typeof COMMIT_META[CommitType]][]).map(([type, meta]) => {
                    const Icon = meta.icon;
                    return (
                      <div key={type} className="flex items-center gap-2">
                        <Icon size={11} style={{ color: meta.color }} />
                        <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{meta.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Main timeline */}
            <div className="flex-1 min-w-0">
              {/* Project stats */}
              <div className="flex items-center gap-6 mb-6 p-4 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: activeProject.color }} />
                  <span className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{activeProject.name}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground ml-auto" style={{ fontFamily: 'var(--font-heading)' }}>
                  <span><span className="text-foreground font-bold">{activeProject.weeks.length}</span> weeks</span>
                  <span><span className="text-foreground font-bold">{totalCommits}</span> commits</span>
                  <span className="text-green-500/80">+{totalAdded.toLocaleString()}</span>
                  <span className="text-red-500/80">-{totalRemoved.toLocaleString()}</span>
                </div>
              </div>

              {/* Timeline */}
              <div className="pl-2">
                {activeProject.weeks.map((week, i) => (
                  <WeekBlock
                    key={week.id}
                    week={week}
                    isLast={i === activeProject.weeks.length - 1}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
