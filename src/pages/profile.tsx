import { useState } from 'react';
import { motion } from 'motion/react';
import {
  GitBranch, Star, Zap, BookOpen, Edit3, MapPin, Link2,
  Twitter, Github, Calendar, Award,
} from 'lucide-react';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_USER = {
  name: 'Priya Sharma',
  username: 'priya_codes',
  avatar: 'PS',
  bio: 'CS junior @ IIT Delhi. Building in public since 2023. I break things, document why, and ship anyway.',
  location: 'New Delhi, India',
  website: 'priyacodes.dev',
  twitter: '@priya_codes',
  github: 'priya-sharma',
  joinedDate: 'Jan 2024',
  streak: 14,
  level: 'Builder',
  xp: 2840,
  nextLevelXp: 3000,
};

const SKILL_NODES = [
  { label: 'React', level: 87, color: '#61DAFB' },
  { label: 'TypeScript', level: 74, color: '#3178C6' },
  { label: 'Node.js', level: 68, color: '#68A063' },
  { label: 'MongoDB', level: 55, color: '#4DB33D' },
  { label: 'Firebase', level: 61, color: '#F5820D' },
  { label: 'Docker', level: 32, color: '#2496ED' },
  { label: 'Python', level: 45, color: '#3572A5' },
  { label: 'CSS', level: 90, color: '#E05CC7' },
];

const PROJECTS = [
  {
    name: 'devtrack-cli',
    desc: 'Terminal-based project tracker with GitHub sync.',
    stage: 'Beta',
    stageColor: '#3178C6',
    commits: 112,
    stars: 84,
    stack: ['Node.js', 'TypeScript'],
  },
  {
    name: 'react-form-wizard',
    desc: 'Multi-step form library with validation and animations.',
    stage: 'Shipped',
    stageColor: '#00FF94',
    commits: 67,
    stars: 41,
    stack: ['React', 'TypeScript'],
  },
  {
    name: 'mongo-visualizer',
    desc: 'Visual schema explorer for MongoDB collections.',
    stage: 'Building',
    stageColor: '#F0A500',
    commits: 28,
    stars: 12,
    stack: ['React', 'MongoDB'],
  },
];

const VAULT_ENTRIES = [
  {
    title: 'Never skip input validation on the client side',
    tag: 'security',
    votes: 142,
    date: '2 weeks ago',
  },
  {
    title: 'useEffect cleanup prevents memory leaks in React',
    tag: 'react',
    votes: 89,
    date: '1 month ago',
  },
  {
    title: 'Always test your Docker image on the target OS',
    tag: 'devops',
    votes: 56,
    date: '2 months ago',
  },
];

const ACTIVITY = [
  { day: 'Mon', count: 3 },
  { day: 'Tue', count: 7 },
  { day: 'Wed', count: 2 },
  { day: 'Thu', count: 9 },
  { day: 'Fri', count: 5 },
  { day: 'Sat', count: 1 },
  { day: 'Sun', count: 4 },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-primary text-xs" style={{ fontFamily: 'var(--font-heading)' }}>&gt;_</span>
      <span className="text-xs text-muted-foreground uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
        {label}
      </span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

function SkillBar({ label, level, color }: { label: string; level: number; color: string }) {
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{label}</span>
        <span className="text-xs font-bold" style={{ color, fontFamily: 'var(--font-heading)' }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' as const }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const TABS = ['projects', 'skills', 'vault', 'activity'];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('projects');
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(MOCK_USER.bio);

  const xpPct = Math.round((MOCK_USER.xp / MOCK_USER.nextLevelXp) * 100);

  return (
    <>
      <title>{MOCK_USER.name} — BuildInPublic Profile</title>
      <meta name="description" content={`${MOCK_USER.name}'s developer profile on BuildInPublic.`} />

      <div className="min-h-screen bg-background">
        {/* Hero banner */}
        <div className="relative h-32 overflow-hidden" style={{ background: '#0A0F14' }}>
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="p-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="#00FF94" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#p-dots)" />
          </svg>
        </div>

        <div className="container mx-auto px-4">
          {/* Profile header */}
          <div className="relative -mt-12 mb-8">
            <div className="flex flex-col md:flex-row md:items-end gap-4">
              {/* Avatar */}
              <div
                className="w-20 h-20 rounded-xl border-4 border-background bg-primary flex items-center justify-center text-background text-xl font-bold shrink-0"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {MOCK_USER.avatar}
              </div>

              {/* Info */}
              <div className="flex-1 pb-1">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <h1
                      className="text-xl font-bold text-foreground"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {MOCK_USER.name}
                    </h1>
                    <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                      @{MOCK_USER.username}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs px-2 py-1 rounded border border-primary/40 text-primary bg-primary/5"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {MOCK_USER.level}
                    </span>
                    <button
                      onClick={() => setEditing(!editing)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      <Edit3 size={11} />
                      {editing ? 'save' : 'edit profile'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-4 max-w-2xl">
              {editing ? (
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded border border-primary/40 bg-card text-sm text-foreground focus:outline-none resize-none"
                  style={{ fontFamily: 'var(--font-heading)' }}
                />
              ) : (
                <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
              )}
            </div>

            {/* Meta links */}
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1" style={{ fontFamily: 'var(--font-heading)' }}>
                <MapPin size={11} /> {MOCK_USER.location}
              </span>
              <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                <Link2 size={11} /> {MOCK_USER.website}
              </a>
              <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                <Twitter size={11} /> {MOCK_USER.twitter}
              </a>
              <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                <Github size={11} /> {MOCK_USER.github}
              </a>
              <span className="flex items-center gap-1" style={{ fontFamily: 'var(--font-heading)' }}>
                <Calendar size={11} /> Joined {MOCK_USER.joinedDate}
              </span>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            {[
              { icon: GitBranch, label: 'projects', value: PROJECTS.length, color: '#00FF94' },
              { icon: Zap, label: 'day streak', value: `${MOCK_USER.streak}d`, color: '#F0A500' },
              { icon: BookOpen, label: 'vault entries', value: VAULT_ENTRIES.length, color: '#E05CC7' },
              { icon: Star, label: 'total stars', value: PROJECTS.reduce((a, p) => a + p.stars, 0), color: '#3178C6' },
            ].map(({ icon: Icon, label, value, color }) => (
              <div
                key={label}
                className="rounded-lg border border-border bg-card p-4 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded flex items-center justify-center" style={{ background: `${color}18` }}>
                  <Icon size={14} style={{ color }} />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{value}</p>
                  <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* XP bar */}
          <div className="rounded-lg border border-border bg-card p-4 mb-8">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Award size={13} className="text-secondary" />
                <span className="text-xs font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  {MOCK_USER.level} — {MOCK_USER.xp.toLocaleString()} XP
                </span>
              </div>
              <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                {MOCK_USER.nextLevelXp - MOCK_USER.xp} XP to Architect
              </span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${xpPct}%` }}
                transition={{ duration: 1, ease: 'easeOut' as const }}
                className="h-full rounded-full bg-primary"
                style={{ boxShadow: '0 0 8px rgba(0,255,148,0.5)' }}
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 border-b border-border pb-0">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="pb-16">
            {/* Projects */}
            {activeTab === 'projects' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {PROJECTS.map((p, i) => (
                  <motion.div
                    key={p.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.3, ease: 'easeOut' as const }}
                    className="rounded-lg border border-border bg-card p-4 hover:border-primary/40 transition-all duration-200 hover:shadow-[0_0_16px_rgba(0,255,148,0.06)]"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                        {p.name}
                      </p>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          color: p.stageColor,
                          background: `${p.stageColor}18`,
                          border: `1px solid ${p.stageColor}40`,
                          fontFamily: 'var(--font-heading)',
                        }}
                      >
                        {p.stage}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{p.desc}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {p.stack.map((t) => (
                        <span key={t} className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border/60" style={{ fontFamily: 'var(--font-heading)' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                      <span className="flex items-center gap-1"><GitBranch size={10} /> {p.commits}</span>
                      <span className="flex items-center gap-1"><Star size={10} className="text-secondary" /> {p.stars}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Skills */}
            {activeTab === 'skills' && (
              <div className="max-w-xl">
                <SectionLabel label="skill_graph" />
                {SKILL_NODES.map((s) => (
                  <SkillBar key={s.label} {...s} />
                ))}
                <p className="text-xs text-muted-foreground mt-4" style={{ fontFamily: 'var(--font-heading)' }}>
                  // auto-generated from build logs & commit history
                </p>
              </div>
            )}

            {/* Vault */}
            {activeTab === 'vault' && (
              <div className="max-w-2xl">
                <SectionLabel label="failure_vault" />
                <div className="flex flex-col gap-3">
                  {VAULT_ENTRIES.map((v, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.3, ease: 'easeOut' as const }}
                      className="rounded-lg border border-border bg-card p-4 flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm text-foreground font-medium mb-1.5">{v.title}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                            #{v.tag}
                          </span>
                          <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{v.date}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-center shrink-0">
                        <span className="text-primary text-xs">▲</span>
                        <span className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{v.votes}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Activity */}
            {activeTab === 'activity' && (
              <div className="max-w-2xl">
                <SectionLabel label="build_activity" />
                <div className="rounded-lg border border-border bg-card p-5">
                  <div className="flex items-end gap-2 h-24">
                    {ACTIVITY.map((a) => (
                      <div key={a.day} className="flex flex-col items-center gap-1 flex-1">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${(a.count / 10) * 100}%` }}
                          transition={{ duration: 0.5, ease: 'easeOut' as const }}
                          className="w-full rounded-sm bg-primary/60 hover:bg-primary transition-colors cursor-pointer"
                          style={{ minHeight: 4 }}
                          title={`${a.count} logs`}
                        />
                        <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                          {a.day}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-4" style={{ fontFamily: 'var(--font-heading)' }}>
                    // {MOCK_USER.streak}-day build streak — keep shipping
                  </p>
                </div>

                {/* Recent logs */}
                <div className="mt-6">
                  <p className="text-xs text-muted-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>// recent_logs</p>
                  {[
                    { time: '2h ago', msg: 'Fixed auth bug in devtrack-cli', tag: '#bug-fix' },
                    { time: '5h ago', msg: 'Pushed API v2 endpoints', tag: '#shipped' },
                    { time: '1d ago', msg: 'Learned about useCallback memoization', tag: '#learning' },
                    { time: '2d ago', msg: 'Added Docker support to mongo-visualizer', tag: '#devops' },
                  ].map((log, i) => (
                    <div key={i} className="flex items-start gap-3 py-2.5 border-b border-border/50 last:border-0">
                      <span className="text-primary text-xs mt-0.5" style={{ fontFamily: 'var(--font-heading)' }}>›</span>
                      <div className="flex-1">
                        <p className="text-xs text-foreground">{log.msg}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary" style={{ fontFamily: 'var(--font-heading)' }}>{log.tag}</span>
                          <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{log.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
