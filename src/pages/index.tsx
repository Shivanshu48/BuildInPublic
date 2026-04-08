import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Zap } from 'lucide-react';
import FastLogModal from '@/components/FastLogModal';
import ProjectFeed from '@/components/ProjectFeed';
import CommunityFirst from '@/components/CommunityFirst';
import TrendingBuilders from '@/components/TrendingBuilders';

// ─── SVG Patterns ────────────────────────────────────────────────────────────

function DotGrid() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="dot-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="#00FF94" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dot-grid)" />
    </svg>
  );
}

function CircuitLines() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="circuit" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M0 40 H30 M50 40 H80" stroke="#00FF94" strokeWidth="0.8" fill="none" />
          <path d="M40 0 V30 M40 50 V80" stroke="#00FF94" strokeWidth="0.8" fill="none" />
          <circle cx="40" cy="40" r="3" fill="none" stroke="#00FF94" strokeWidth="0.8" />
          <circle cx="30" cy="40" r="2" fill="#00FF94" />
          <circle cx="50" cy="40" r="2" fill="#00FF94" />
          <circle cx="40" cy="30" r="2" fill="#00FF94" />
          <circle cx="40" cy="50" r="2" fill="#00FF94" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  );
}

// ─── Typewriter Hook ──────────────────────────────────────────────────────────

function useTypewriter(text: string, speed = 80, startDelay = 400) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    setDone(false);
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

// ─── Count-Up Hook ────────────────────────────────────────────────────────────

function useCountUp(target: number, duration = 1800, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, active]);
  return count;
}

// ─── Terminal Log Lines ───────────────────────────────────────────────────────

const terminalLines = [
  { prefix: '$', text: 'bip init --project="my-saas-app"', color: '#8B949E' },
  { prefix: '✓', text: 'project initialized', color: '#00FF94' },
  { prefix: '✓', text: 'git repository linked', color: '#00FF94' },
  { prefix: '~', text: 'scanning build logs...', color: '#F0A500' },
  { prefix: '✓', text: 'commits tracked: 47', color: '#00FF94' },
  { prefix: '✓', text: 'skill graph updated: React, Node, Mongo', color: '#00FF94' },
  { prefix: '✓', text: 'failure vault: 3 lessons logged', color: '#00FF94' },
  { prefix: '>', text: 'timeline: Week 1 → Week 8 mapped', color: '#8B949E' },
  { prefix: '●', text: 'status: SHIPPING', color: '#00FF94' },
];

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  const { displayed, done } = useTypewriter('Ship. Learn. Repeat.', 80, 600);
  const [termVisible, setTermVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTermVisible(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-background">
      <DotGrid />

      {/* Glow orb */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,255,148,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Headline */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs px-2 py-1 rounded border border-primary/30 text-primary bg-primary/5"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                v2.4.1 — open beta
              </span>
              <span
                className="text-xs text-muted-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                // for student developers
              </span>
            </div>

            <div>
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {displayed}
                <span
                  className={`text-primary ${done ? 'animate-pulse' : 'opacity-100'}`}
                  style={{ animation: done ? 'blink 1s step-end infinite' : 'none' }}
                >
                  |
                </span>
              </h1>
              <p
                className="mt-3 text-base md:text-lg font-semibold text-primary/80"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Proof of Work &gt; Proof of Degree.
              </p>
            </div>

            <p className="text-base text-muted-foreground max-w-md leading-relaxed">
              Document your journey in real-time. Track projects, log failures, visualize skills,
              and build transparently — from first commit to launch.
            </p>

            <div className="flex flex-wrap gap-3 mt-2">
              <a
                href="/login?mode=signup"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-background text-sm font-bold rounded hover:bg-primary/90 transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,255,148,0.4)]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                &gt; Launch My First Log
              </a>
              <a
                href="#feed"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-muted-foreground text-sm font-medium rounded hover:border-primary/50 hover:text-foreground transition-all duration-200"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Explore Student Innovation
              </a>
            </div>
          </div>

          {/* Right: Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' as const }}
            className="rounded-lg border border-border overflow-hidden shadow-2xl"
            style={{ background: '#0A0F14' }}
          >
            {/* Terminal titlebar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span
                className="ml-3 text-xs text-muted-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                bip — build_log
              </span>
            </div>

            {/* Terminal body */}
            <div className="p-5 min-h-[280px]">
              {terminalLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={termVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.2, duration: 0.3, ease: 'easeOut' as const }}
                  className="flex items-start gap-2 mb-2"
                >
                  <span
                    className="text-xs font-bold w-4 shrink-0 mt-0.5"
                    style={{ color: line.color, fontFamily: 'var(--font-heading)' }}
                  >
                    {line.prefix}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: line.color, fontFamily: 'var(--font-heading)' }}
                  >
                    {line.text}
                  </span>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={termVisible ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 + terminalLines.length * 0.2 + 0.3 }}
                className="flex items-center gap-1 mt-3"
              >
                <span className="text-primary text-xs" style={{ fontFamily: 'var(--font-heading)' }}>
                  &gt;
                </span>
                <span
                  className="text-xs text-primary animate-pulse"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  █
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}

// ─── Section Divider ──────────────────────────────────────────────────────────

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 mb-12">
      <span className="text-primary text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
        &gt;_
      </span>
      <span
        className="text-xs text-muted-foreground uppercase tracking-widest"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {label}
      </span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

// ─── Mini Dashboard Card ──────────────────────────────────────────────────────

function MiniDashboard() {
  const [tab, setTab] = useState(0);
  const tabs = ['Active', 'Tasks', 'Logs'];
  const content = [
    [
      { name: 'saas-app', status: 'shipping', commits: 47 },
      { name: 'cli-tool', status: 'building', commits: 12 },
    ],
    [
      { task: 'Write API docs', priority: 'high' },
      { task: 'Fix auth bug', priority: 'critical' },
      { task: 'Deploy to prod', priority: 'medium' },
    ],
    [
      '12:04 — build success',
      '11:58 — tests passed (24/24)',
      '11:42 — pushed 3 commits',
    ],
  ];

  return (
    <div className="text-xs" style={{ fontFamily: 'var(--font-heading)' }}>
      <div className="flex gap-1 mb-3">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={`px-2 py-1 rounded text-xs transition-colors ${
              tab === i
                ? 'bg-primary text-background font-bold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="space-y-1.5">
        {tab === 0 &&
          (content[0] as { name: string; status: string; commits: number }[]).map((p, i) => (
            <div key={i} className="flex items-center justify-between py-1 border-b border-border/50">
              <span className="text-foreground">{p.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-primary">{p.commits} commits</span>
                <span className="text-muted-foreground">{p.status}</span>
              </div>
            </div>
          ))}
        {tab === 1 &&
          (content[1] as { task: string; priority: string }[]).map((t, i) => (
            <div key={i} className="flex items-center justify-between py-1 border-b border-border/50">
              <span className="text-foreground">{t.task}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded ${
                  t.priority === 'critical'
                    ? 'bg-red-500/20 text-red-400'
                    : t.priority === 'high'
                    ? 'text-secondary'
                    : 'text-muted-foreground'
                }`}
              >
                {t.priority}
              </span>
            </div>
          ))}
        {tab === 2 &&
          (content[2] as string[]).map((l, i) => (
            <div key={i} className="text-muted-foreground py-0.5">
              <span className="text-primary mr-1">›</span> {l}
            </div>
          ))}
      </div>
    </div>
  );
}

// ─── Mini Timeline Card ───────────────────────────────────────────────────────

function MiniTimeline() {
  const commits = [
    { week: 'Week 1', msg: 'initial commit', hash: 'a1b2c3', color: '#8B949E' },
    { week: 'Week 3', msg: 'auth system added', hash: 'd4e5f6', color: '#00FF94' },
    { week: 'Week 5', msg: 'API v1 complete', hash: 'g7h8i9', color: '#00FF94' },
    { week: 'Week 7', msg: 'beta deployed', hash: 'j0k1l2', color: '#F0A500' },
    { week: 'Launch', msg: '🚀 shipped to prod', hash: 'm3n4o5', color: '#00FF94' },
  ];

  return (
    <div className="relative pl-4" style={{ fontFamily: 'var(--font-heading)' }}>
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
      {commits.map((c, i) => (
        <div key={i} className="relative flex items-start gap-3 mb-3">
          <div
            className="absolute -left-[1px] top-1.5 w-3 h-3 rounded-full border-2 border-background"
            style={{ background: c.color }}
          />
          <div className="ml-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold" style={{ color: c.color }}>
                {c.week}
              </span>
              <span className="text-xs text-muted-foreground">{c.hash}</span>
            </div>
            <p className="text-xs text-foreground/80">{c.msg}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Mini Failure Vault Card ──────────────────────────────────────────────────

function MiniVault() {
  const lessons = [
    {
      title: 'Never skip input validation',
      votes: 142,
      tag: 'security',
      author: 'dev_priya',
    },
    {
      title: 'useEffect cleanup matters',
      votes: 89,
      tag: 'react',
      author: 'nullpointer_k',
    },
  ];

  return (
    <div className="space-y-3" style={{ fontFamily: 'var(--font-heading)' }}>
      {lessons.map((l, i) => (
        <div key={i} className="p-2.5 rounded border border-border/60 bg-background/50">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <p className="text-xs text-foreground font-medium leading-tight">{l.title}</p>
            <div className="flex flex-col items-center shrink-0">
              <span className="text-primary text-xs">▲</span>
              <span className="text-xs font-bold text-foreground">{l.votes}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary">
              #{l.tag}
            </span>
            <span className="text-xs text-muted-foreground">@{l.author}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Mini Skill Graph Card ────────────────────────────────────────────────────

function MiniSkillGraph() {
  const nodes = [
    { label: 'React', x: 50, y: 20, size: 28, color: '#61DAFB' },
    { label: 'Node', x: 15, y: 55, size: 24, color: '#68A063' },
    { label: 'MongoDB', x: 80, y: 55, size: 22, color: '#4DB33D' },
    { label: 'TypeScript', x: 50, y: 80, size: 20, color: '#3178C6' },
    { label: 'Docker', x: 20, y: 20, size: 16, color: '#2496ED' },
    { label: 'Redis', x: 82, y: 20, size: 14, color: '#DC382D' },
  ];

  const edges = [
    [0, 1], [0, 2], [0, 3], [1, 3], [2, 3],
  ];

  return (
    <div className="relative w-full h-36">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={`${nodes[a].x}%`}
            y1={`${nodes[a].y}%`}
            x2={`${nodes[b].x}%`}
            y2={`${nodes[b].y}%`}
            stroke="#30363D"
            strokeWidth="0.8"
          />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <div
          key={i}
          className="absolute flex items-center justify-center rounded-full text-background font-bold cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-lg"
          style={{
            left: `${n.x}%`,
            top: `${n.y}%`,
            width: n.size,
            height: n.size,
            background: n.color,
            transform: 'translate(-50%, -50%)',
            fontSize: n.size > 20 ? '7px' : '6px',
            fontFamily: 'var(--font-heading)',
            boxShadow: `0 0 8px ${n.color}40`,
          }}
          title={n.label}
        >
          {n.label.slice(0, 2)}
        </div>
      ))}
    </div>
  );
}

// ─── Features Section ─────────────────────────────────────────────────────────

const featureCards = [
  {
    id: '01',
    slug: 'command_center',
    title: 'Command Center',
    desc: 'Toggle between Active Projects, Pending Tasks, and Live Logs in a unified modular dashboard.',
    content: <MiniDashboard />,
  },
  {
    id: '02',
    slug: 'project_timeline',
    title: 'Project Timeline',
    desc: 'Visual Git-style commit history mapping your project evolution from Week 1 to Launch.',
    content: <MiniTimeline />,
  },
  {
    id: '03',
    slug: 'failure_vault',
    title: 'Failure Vault',
    desc: 'Community-voted debugging stories and lessons learned. Transparency is a feature.',
    content: <MiniVault />,
  },
  {
    id: '04',
    slug: 'skill_graph',
    title: 'Skill Graph',
    desc: 'Auto-generated tech stack visualization built from your actual build logs and commits.',
    content: <MiniSkillGraph />,
  },
];

function FeaturesSection() {
  return (
    <section id="platform" className="relative py-24 bg-background overflow-hidden">
      <DotGrid />
      <div className="container mx-auto px-4 relative z-10">
        <SectionDivider label="platform features" />

        <div className="mb-10">
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-3"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Four pillars. One ecosystem.
          </h2>
          <p className="text-muted-foreground max-w-xl">
            Every tool you need to build transparently, learn systematically, and ship confidently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featureCards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' as const }}
              className="group relative rounded-lg border border-border bg-card p-5 overflow-hidden cursor-pointer transition-all duration-200 hover:border-primary/50 hover:shadow-[0_0_24px_rgba(0,255,148,0.08)]"
            >
              {/* Card label */}
              <div
                className="text-xs text-muted-foreground mb-3"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                // {card.id} {card.slug}
              </div>

              {/* Title */}
              <h3
                className="text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {card.title}
              </h3>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{card.desc}</p>

              {/* Mini UI preview */}
              <div className="rounded border border-border/50 bg-background/60 p-3">
                {card.content}
              </div>

              {/* Hover glow accent */}
              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: 'radial-gradient(circle at top left, rgba(0,255,148,0.04), transparent 60%)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stats Section ────────────────────────────────────────────────────────────

function StatItem({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(value, 1600, inView);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <span
        className="text-3xl md:text-4xl font-bold text-primary"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {count.toLocaleString()}{suffix}
      </span>
      <span
        className="text-xs text-muted-foreground uppercase tracking-widest"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {label}
      </span>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="py-16 border-y border-border bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
          <StatItem value={247} label="projects shipped" />
          <div className="hidden md:block text-border text-2xl mx-8 select-none">|</div>
          <StatItem value={1204} label="bugs documented" />
          <div className="hidden md:block text-border text-2xl mx-8 select-none">|</div>
          <StatItem value={89} label="skills mapped" />
          <div className="hidden md:block text-border text-2xl mx-8 select-none">|</div>
          <StatItem value={3200} label="student devs" suffix="+" />
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ─────────────────────────────────────────────────────────────

function CTASection() {
  const [email, setEmail] = useState('');

  return (
    <section id="join" className="relative py-24 overflow-hidden" style={{ background: '#161B22' }}>
      <CircuitLines />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <SectionDivider label="early access" />
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Start building<br />
              <span className="text-primary">in public</span> today.
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Join thousands of student developers who ship projects, document failures, and grow their skills — transparently.
            </p>
            <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              <span className="text-primary">✓</span> Free for students
              <span className="text-border">|</span>
              <span className="text-primary">✓</span> No credit card
              <span className="text-border">|</span>
              <span className="text-primary">✓</span> Open source
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="rounded-lg border border-border bg-background p-6"
          >
            <div
              className="text-xs text-muted-foreground mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              // request_access --beta
            </div>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 rounded border border-border bg-muted text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              />
              <a
                href="/login?mode=signup"
                className="w-full px-4 py-2.5 bg-primary text-background text-sm font-bold rounded hover:bg-primary/90 transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,255,148,0.35)] text-center block"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                &gt; Launch My First Log
              </a>
              <a
                href="#feed"
                className="w-full px-4 py-2.5 border border-border text-muted-foreground text-sm font-medium rounded hover:border-primary/40 hover:text-foreground transition-all duration-200 text-center block"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Explore Student Innovation
              </a>
            </div>
            <p className="mt-3 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              // no spam. just build logs.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

// ─── Floating Fast-Log Button ─────────────────────────────────────────────────

function FloatingLogButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.3, type: 'spring' }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-background text-xs font-bold shadow-[0_0_24px_rgba(0,255,148,0.45)] hover:shadow-[0_0_32px_rgba(0,255,148,0.6)] transition-shadow duration-200"
        style={{ fontFamily: 'var(--font-heading)' }}
        aria-label="Fast Log Update"
      >
        <Zap size={13} />
        &gt; log_update
      </motion.button>
      <FastLogModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <title>BuildInPublic — Ship. Learn. Repeat.</title>
      <meta
        name="description"
        content="A technical ecosystem for student developers to track projects, document failures, visualize skills, and build transparently."
      />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <TrendingBuilders />
      <ProjectFeed />
      <CommunityFirst />
      <CTASection />
      <FloatingLogButton />
    </>
  );
}
