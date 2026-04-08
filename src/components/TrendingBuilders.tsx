import { motion } from 'motion/react';
import { Flame, TrendingUp, Zap, GitCommit } from 'lucide-react';
import { Link } from 'react-router-dom';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const BUILDERS = [
  {
    rank: 1,
    username: 'priya_codes',
    name: 'Priya Sharma',
    initials: 'PS',
    college: 'IIT Bombay',
    streak: 42,
    xp: 8400,
    projects: 7,
    skills: ['React', 'TypeScript', 'Node.js'],
    color: '#00FF94',
    badge: '🔥 On Fire',
  },
  {
    rank: 2,
    username: 'dev_arjun',
    name: 'Arjun Mehta',
    initials: 'AM',
    college: 'BITS Pilani',
    streak: 38,
    xp: 7200,
    projects: 5,
    skills: ['Python', 'FastAPI', 'Docker'],
    color: '#F0A500',
    badge: '⚡ Consistent',
  },
  {
    rank: 3,
    username: 'shreya_builds',
    name: 'Shreya Nair',
    initials: 'SN',
    college: 'NIT Trichy',
    streak: 31,
    xp: 6100,
    projects: 6,
    skills: ['Vue.js', 'Go', 'PostgreSQL'],
    color: '#3178C6',
    badge: '🚀 Rising',
  },
  {
    rank: 4,
    username: 'karan_dev',
    name: 'Karan Patel',
    initials: 'KP',
    college: 'VIT Vellore',
    streak: 27,
    xp: 5400,
    projects: 4,
    skills: ['React Native', 'Firebase', 'Redux'],
    color: '#E05CC7',
    badge: '💡 Innovator',
  },
  {
    rank: 5,
    username: 'null_ptr_ex',
    name: 'Rohan Gupta',
    initials: 'RG',
    college: 'DTU Delhi',
    streak: 24,
    xp: 4800,
    projects: 8,
    skills: ['Rust', 'WebAssembly', 'C++'],
    color: '#FF6B6B',
    badge: '🛠 Hacker',
  },
];

// ─── Streak Bar ───────────────────────────────────────────────────────────────

function StreakBar({ streak, max, color }: { streak: number; max: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${(streak / max) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
          className="h-full rounded-full"
          style={{ background: color, boxShadow: `0 0 6px ${color}60` }}
        />
      </div>
      <span className="text-xs font-bold tabular-nums" style={{ color, fontFamily: 'var(--font-heading)', minWidth: '2.5rem', textAlign: 'right' }}>
        {streak}d
      </span>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function TrendingBuilders() {
  const maxStreak = Math.max(...BUILDERS.map(b => b.streak));

  return (
    <section className="py-16 border-t border-border bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-8 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-primary text-sm" style={{ fontFamily: 'var(--font-heading)' }}>&gt;_</span>
              <span className="text-xs text-muted-foreground uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
                trending_builders
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              Trending Builders
            </h2>
            <p className="text-sm text-muted-foreground mt-1 max-w-md">
              Ranked by <span className="text-primary font-medium">build consistency streak</span> — not followers, not likes. Ship daily, climb the board.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground px-3 py-1.5 rounded-full border border-border bg-card" style={{ fontFamily: 'var(--font-heading)' }}>
            <Flame size={11} className="text-secondary" />
            streak = consecutive days with a build log
          </div>
        </div>

        {/* Leaderboard */}
        <div className="flex flex-col gap-3">
          {BUILDERS.map((builder, i) => (
            <motion.div
              key={builder.username}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.07, ease: 'easeOut' as const }}
              className={`group rounded-lg border bg-card p-4 hover:border-primary/20 transition-all duration-200 ${i === 0 ? 'border-primary/30 bg-primary/[0.03]' : 'border-border'}`}
            >
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    background: i === 0 ? 'rgba(0,255,148,0.15)' : i === 1 ? 'rgba(240,165,0,0.12)' : i === 2 ? 'rgba(49,120,198,0.12)' : 'rgba(255,255,255,0.05)',
                    color: i === 0 ? '#00FF94' : i === 1 ? '#F0A500' : i === 2 ? '#3178C6' : '#888',
                    border: `1px solid ${i < 3 ? builder.color + '40' : '#333'}`,
                  }}
                >
                  #{builder.rank}
                </div>

                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-background shrink-0"
                  style={{ background: builder.color, fontFamily: 'var(--font-heading)' }}
                >
                  {builder.initials}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <span className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                      {builder.name}
                    </span>
                    <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                      @{builder.username}
                    </span>
                    <span className="text-xs px-1.5 py-0 rounded bg-muted text-muted-foreground border border-border/60" style={{ fontFamily: 'var(--font-heading)' }}>
                      {builder.college}
                    </span>
                    <span className="text-xs" style={{ fontFamily: 'var(--font-heading)' }}>{builder.badge}</span>
                  </div>

                  {/* Streak bar */}
                  <StreakBar streak={builder.streak} max={maxStreak} color={builder.color} />

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {builder.skills.map(s => (
                      <span key={s} className="text-xs px-1.5 py-0 rounded bg-muted text-muted-foreground border border-border/60" style={{ fontFamily: 'var(--font-heading)' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="hidden sm:flex items-center gap-4 shrink-0 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center mb-0.5">
                      <Zap size={10} style={{ color: builder.color }} />
                      <span className="font-bold text-foreground">{builder.xp.toLocaleString()}</span>
                    </div>
                    <span>XP</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center mb-0.5">
                      <GitCommit size={10} className="text-muted-foreground" />
                      <span className="font-bold text-foreground">{builder.projects}</span>
                    </div>
                    <span>projects</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center mb-0.5">
                      <Flame size={10} className="text-secondary" />
                      <span className="font-bold" style={{ color: builder.color }}>{builder.streak}</span>
                    </div>
                    <span>day streak</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
          <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
            // updated daily · based on build log activity
          </p>
          <Link
            to="/login?mode=signup"
            className="flex items-center gap-2 text-xs font-bold text-primary border border-primary/30 px-4 py-2 rounded hover:bg-primary/10 transition-colors"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <TrendingUp size={11} />
            &gt; start your streak
          </Link>
        </div>
      </div>
    </section>
  );
}
