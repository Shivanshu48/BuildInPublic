import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TrendingUp, Zap, BookOpen, GitBranch, Star,
  ChevronRight, Info, Plus, RefreshCw,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type SkillCategory = 'frontend' | 'backend' | 'devops' | 'language' | 'database' | 'tools';

interface Skill {
  id: string;
  label: string;
  level: number; // 0–100
  category: SkillCategory;
  color: string;
  xp: number;
  commits: number;
  projects: string[];
  trend: 'up' | 'stable' | 'new';
  connections: string[]; // ids of connected skills
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const SKILLS: Skill[] = [
  {
    id: 'react',
    label: 'React',
    level: 87,
    category: 'frontend',
    color: '#61DAFB',
    xp: 4200,
    commits: 312,
    projects: ['devtrack-cli', 'react-form-wizard', 'mongo-visualizer'],
    trend: 'up',
    connections: ['typescript', 'css', 'nodejs'],
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    level: 74,
    category: 'language',
    color: '#3178C6',
    xp: 3100,
    commits: 245,
    projects: ['devtrack-cli', 'react-form-wizard'],
    trend: 'up',
    connections: ['react', 'nodejs'],
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    level: 68,
    category: 'backend',
    color: '#68A063',
    xp: 2800,
    commits: 189,
    projects: ['devtrack-cli'],
    trend: 'stable',
    connections: ['typescript', 'mongodb', 'docker'],
  },
  {
    id: 'css',
    label: 'CSS / Tailwind',
    level: 90,
    category: 'frontend',
    color: '#E05CC7',
    xp: 4600,
    commits: 278,
    projects: ['react-form-wizard', 'mongo-visualizer'],
    trend: 'stable',
    connections: ['react'],
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    level: 55,
    category: 'database',
    color: '#4DB33D',
    xp: 1900,
    commits: 98,
    projects: ['mongo-visualizer'],
    trend: 'up',
    connections: ['nodejs'],
  },
  {
    id: 'docker',
    label: 'Docker',
    level: 32,
    category: 'devops',
    color: '#2496ED',
    xp: 890,
    commits: 34,
    projects: ['devtrack-cli'],
    trend: 'new',
    connections: ['nodejs', 'git'],
  },
  {
    id: 'git',
    label: 'Git',
    level: 82,
    category: 'tools',
    color: '#F05032',
    xp: 3800,
    commits: 890,
    projects: ['devtrack-cli', 'react-form-wizard', 'mongo-visualizer'],
    trend: 'stable',
    connections: ['docker', 'typescript'],
  },
  {
    id: 'python',
    label: 'Python',
    level: 45,
    category: 'language',
    color: '#3572A5',
    xp: 1400,
    commits: 67,
    projects: [],
    trend: 'stable',
    connections: ['mongodb'],
  },
  {
    id: 'firebase',
    label: 'Firebase',
    level: 61,
    category: 'backend',
    color: '#F5820D',
    xp: 2100,
    commits: 112,
    projects: ['react-form-wizard'],
    trend: 'stable',
    connections: ['react', 'nodejs'],
  },
];

const CATEGORY_META: Record<SkillCategory, { label: string; color: string }> = {
  frontend:  { label: 'Frontend',  color: '#61DAFB' },
  backend:   { label: 'Backend',   color: '#68A063' },
  devops:    { label: 'DevOps',    color: '#2496ED' },
  language:  { label: 'Language',  color: '#3178C6' },
  database:  { label: 'Database',  color: '#4DB33D' },
  tools:     { label: 'Tools',     color: '#F05032' },
};

// ─── SVG Graph ────────────────────────────────────────────────────────────────

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  react:      { x: 300, y: 160 },
  typescript: { x: 480, y: 100 },
  nodejs:     { x: 480, y: 280 },
  css:        { x: 140, y: 100 },
  mongodb:    { x: 620, y: 220 },
  docker:     { x: 600, y: 360 },
  git:        { x: 160, y: 320 },
  python:     { x: 680, y: 100 },
  firebase:   { x: 300, y: 360 },
};

function SkillGraph({ skills, selected, onSelect }: {
  skills: Skill[];
  selected: Skill | null;
  onSelect: (s: Skill) => void;
}) {
  const svgRef = useRef<SVGSVGElement>(null);

  const edges: Array<{ from: string; to: string }> = [];
  skills.forEach(s => {
    s.connections.forEach(cid => {
      if (!edges.find(e => (e.from === s.id && e.to === cid) || (e.from === cid && e.to === s.id))) {
        edges.push({ from: s.id, to: cid });
      }
    });
  });

  function isHighlighted(skillId: string) {
    if (!selected) return true;
    return selected.id === skillId || selected.connections.includes(skillId);
  }

  return (
    <div className="relative w-full rounded-xl border border-border bg-card overflow-hidden" style={{ height: 460 }}>
      {/* Dot grid bg */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none">
        <defs>
          <pattern id="sg-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#00FF94" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sg-dots)" />
      </svg>

      <svg ref={svgRef} className="absolute inset-0 w-full h-full" viewBox="0 0 800 460" preserveAspectRatio="xMidYMid meet">
        {/* Edges */}
        {edges.map(({ from, to }) => {
          const a = NODE_POSITIONS[from];
          const b = NODE_POSITIONS[to];
          if (!a || !b) return null;
          const highlighted = !selected || (isHighlighted(from) && isHighlighted(to));
          return (
            <line
              key={`${from}-${to}`}
              x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke={highlighted ? '#00FF94' : '#333'}
              strokeWidth={highlighted ? 1.5 : 0.5}
              strokeOpacity={highlighted ? 0.35 : 0.15}
              strokeDasharray={highlighted ? undefined : '4 4'}
            />
          );
        })}

        {/* Nodes */}
        {skills.map((skill) => {
          const pos = NODE_POSITIONS[skill.id];
          if (!pos) return null;
          const r = 14 + (skill.level / 100) * 18;
          const highlighted = isHighlighted(skill.id);
          const isSelected = selected?.id === skill.id;

          return (
            <g
              key={skill.id}
              transform={`translate(${pos.x}, ${pos.y})`}
              onClick={() => onSelect(skill)}
              className="cursor-pointer"
            >
              {/* Glow ring for selected */}
              {isSelected && (
                <circle r={r + 8} fill="none" stroke={skill.color} strokeWidth="1.5" strokeOpacity="0.4" />
              )}
              {/* Main circle */}
              <circle
                r={r}
                fill={`${skill.color}${highlighted ? '28' : '10'}`}
                stroke={skill.color}
                strokeWidth={isSelected ? 2 : 1}
                strokeOpacity={highlighted ? 1 : 0.3}
              />
              {/* Level arc */}
              <circle
                r={r - 3}
                fill="none"
                stroke={skill.color}
                strokeWidth="2"
                strokeOpacity={highlighted ? 0.6 : 0.15}
                strokeDasharray={`${(skill.level / 100) * 2 * Math.PI * (r - 3)} ${2 * Math.PI * (r - 3)}`}
                strokeDashoffset={2 * Math.PI * (r - 3) * 0.25}
                transform="rotate(-90)"
              />
              {/* Label */}
              <text
                textAnchor="middle"
                dy="0.35em"
                fontSize={r > 22 ? 11 : 9}
                fill={highlighted ? skill.color : '#666'}
                fontFamily="var(--font-heading)"
                fontWeight="700"
              >
                {skill.label.split(' ')[0]}
              </text>
              {/* Level badge */}
              <text
                textAnchor="middle"
                dy={r + 14}
                fontSize="9"
                fill={highlighted ? '#aaa' : '#555'}
                fontFamily="var(--font-heading)"
              >
                {skill.level}%
              </text>
            </g>
          );
        })}
      </svg>

      {/* Hint */}
      <div className="absolute bottom-3 left-3 text-xs text-muted-foreground flex items-center gap-1" style={{ fontFamily: 'var(--font-heading)' }}>
        <Info size={10} />
        click a node to inspect
      </div>
      {selected && (
        <button
          onClick={() => onSelect(selected)} // deselect
          className="absolute bottom-3 right-3 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          <RefreshCw size={10} />
          reset
        </button>
      )}
    </div>
  );
}

// ─── Skill Detail Panel ───────────────────────────────────────────────────────

function SkillDetail({ skill, onClose }: { skill: Skill; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.2 }}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full" style={{ background: skill.color }} />
            <h3 className="text-base font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{skill.label}</h3>
            {skill.trend === 'new' && (
              <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/30" style={{ fontFamily: 'var(--font-heading)' }}>new</span>
            )}
            {skill.trend === 'up' && (
              <TrendingUp size={12} className="text-primary" />
            )}
          </div>
          <span className="text-xs text-muted-foreground capitalize" style={{ fontFamily: 'var(--font-heading)' }}>
            {CATEGORY_META[skill.category].label}
          </span>
        </div>
        <button onClick={onClose} className="text-xs text-muted-foreground hover:text-foreground transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
          ✕ close
        </button>
      </div>

      {/* Level bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>proficiency</span>
          <span className="text-sm font-bold" style={{ color: skill.color, fontFamily: 'var(--font-heading)' }}>{skill.level}%</span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${skill.level}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' as const }}
            className="h-full rounded-full"
            style={{ background: skill.color, boxShadow: `0 0 8px ${skill.color}60` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { icon: Zap, label: 'XP', value: skill.xp.toLocaleString() },
          { icon: GitBranch, label: 'commits', value: skill.commits },
          { icon: Star, label: 'projects', value: skill.projects.length },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-lg bg-muted/40 border border-border/50 p-2.5 text-center">
            <Icon size={12} className="text-muted-foreground mx-auto mb-1" />
            <p className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{value}</p>
            <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Projects */}
      {skill.projects.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>used in</p>
          <div className="flex flex-wrap gap-1.5">
            {skill.projects.map(p => (
              <span key={p} className="text-xs px-2 py-1 rounded bg-muted border border-border text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                {p}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Connected skills */}
      <div>
        <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>connected to</p>
        <div className="flex flex-wrap gap-1.5">
          {skill.connections.map(cid => {
            const s = SKILLS.find(sk => sk.id === cid);
            if (!s) return null;
            return (
              <span key={cid} className="text-xs px-2 py-1 rounded border flex items-center gap-1" style={{ color: s.color, borderColor: `${s.color}40`, background: `${s.color}10`, fontFamily: 'var(--font-heading)' }}>
                <ChevronRight size={9} />
                {s.label}
              </span>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SkillsPage() {
  const [selected, setSelected] = useState<Skill | null>(null);
  const [filterCat, setFilterCat] = useState<SkillCategory | 'all'>('all');

  function handleSelect(skill: Skill) {
    setSelected(prev => prev?.id === skill.id ? null : skill);
  }

  const filteredSkills = filterCat === 'all' ? SKILLS : SKILLS.filter(s => s.category === filterCat);
  const totalXp = SKILLS.reduce((s, sk) => s + sk.xp, 0);
  const avgLevel = Math.round(SKILLS.reduce((s, sk) => s + sk.level, 0) / SKILLS.length);

  return (
    <>
      <title>Skill Graph — BuildInPublic</title>
      <meta name="description" content="Auto-generated skill graph from your build logs and commit history. Visualize your tech stack growth." />

      <div className="min-h-screen bg-background">
        {/* Page header */}
        <div className="border-b border-border bg-card/40">
          <div className="container mx-auto px-4 py-10">
            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <span className="text-primary">&gt;_</span>
              <span className="uppercase tracking-widest">skill_graph --auto-detect</span>
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Skill Graph
            </h1>
            <p className="text-muted-foreground text-sm max-w-lg">
              Auto-generated from your build logs and commit history. Node size = proficiency. Edges = co-usage in projects.
            </p>

            {/* Summary stats */}
            <div className="flex items-center gap-6 mt-5 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              <span><span className="text-foreground font-bold">{SKILLS.length}</span> skills tracked</span>
              <span><span className="text-foreground font-bold">{totalXp.toLocaleString()}</span> total XP</span>
              <span><span className="text-foreground font-bold">{avgLevel}%</span> avg proficiency</span>
              <span className="flex items-center gap-1 text-primary">
                <TrendingUp size={10} />
                <span className="text-primary font-bold">{SKILLS.filter(s => s.trend === 'up').length}</span> skills growing
              </span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setFilterCat('all')}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${filterCat === 'all' ? 'border-primary/40 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground hover:bg-muted'}`}
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              All
            </button>
            {(Object.entries(CATEGORY_META) as [SkillCategory, typeof CATEGORY_META[SkillCategory]][]).map(([cat, meta]) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${filterCat === cat ? 'border-opacity-60 text-opacity-100' : 'border-border text-muted-foreground hover:text-foreground hover:bg-muted'}`}
                style={{
                  fontFamily: 'var(--font-heading)',
                  ...(filterCat === cat ? { color: meta.color, borderColor: `${meta.color}60`, background: `${meta.color}18` } : {}),
                }}
              >
                {meta.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col xl:flex-row gap-6">
            {/* Graph */}
            <div className="flex-1 min-w-0">
              <SkillGraph skills={filteredSkills} selected={selected} onSelect={handleSelect} />

              {/* Skill bars below graph */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredSkills
                  .sort((a, b) => b.level - a.level)
                  .map((skill) => (
                    <motion.button
                      key={skill.id}
                      onClick={() => handleSelect(skill)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className={`text-left p-3 rounded-lg border transition-all duration-200 ${
                        selected?.id === skill.id
                          ? 'border-primary/40 bg-primary/5'
                          : 'border-border bg-card hover:border-border/80'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ background: skill.color }} />
                          <span className="text-xs font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{skill.label}</span>
                          {skill.trend === 'new' && (
                            <span className="text-xs px-1 py-0 rounded bg-primary/10 text-primary" style={{ fontFamily: 'var(--font-heading)' }}>new</span>
                          )}
                          {skill.trend === 'up' && <TrendingUp size={10} className="text-primary" />}
                        </div>
                        <span className="text-xs font-bold" style={{ color: skill.color, fontFamily: 'var(--font-heading)' }}>{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, ease: 'easeOut' as const }}
                          className="h-full rounded-full"
                          style={{ background: skill.color }}
                        />
                      </div>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                        <span>{skill.xp.toLocaleString()} XP</span>
                        <span>{skill.commits} commits</span>
                        <span className="capitalize">{CATEGORY_META[skill.category].label}</span>
                      </div>
                    </motion.button>
                  ))}
              </div>
            </div>

            {/* Detail panel */}
            <div className="xl:w-72 shrink-0">
              <AnimatePresence mode="wait">
                {selected ? (
                  <SkillDetail key={selected.id} skill={selected} onClose={() => setSelected(null)} />
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border border-dashed border-border p-8 text-center"
                  >
                    <BookOpen size={24} className="text-muted-foreground mx-auto mb-3" />
                    <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                      // select_skill_to_inspect
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Click any node or card to see detailed stats
                    </p>
                    <button className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors mx-auto" style={{ fontFamily: 'var(--font-heading)' }}>
                      <Plus size={11} />
                      add_skill_manually
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
