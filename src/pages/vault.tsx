import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronUp, ChevronDown, Search, Clock,
  BookOpen, Flame, TrendingUp, Plus, X, AlertTriangle,
  Lightbulb, Bug, Wrench, Zap,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Category = 'all' | 'bug-fix' | 'architecture' | 'devops' | 'security' | 'performance' | 'learning';
type SortBy = 'top' | 'new' | 'hot';

interface VaultEntry {
  id: number;
  title: string;
  story: string;
  lesson: string;
  author: string;
  avatar: string;
  category: Category;
  tags: string[];
  votes: number;
  userVote: 1 | -1 | 0;
  comments: number;
  timeAgo: string;
  isHot?: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const INITIAL_ENTRIES: VaultEntry[] = [
  {
    id: 1,
    title: 'Deployed to prod without testing the env vars — took down the entire API for 2 hours',
    story: 'I was rushing to ship a feature before a demo. Pushed directly to main, skipped staging. Turns out STRIPE_SECRET_KEY was missing in prod env. Every payment call 500\'d. Spent 2 hours debugging what I thought was a code issue.',
    lesson: 'Always run a pre-deploy checklist. I now have a .env.example committed and a GitHub Action that validates all required env vars exist before any deployment proceeds.',
    author: 'priya_codes',
    avatar: 'PC',
    category: 'devops',
    tags: ['env-vars', 'deployment', 'checklist'],
    votes: 342,
    userVote: 0,
    comments: 28,
    timeAgo: '3 days ago',
    isHot: true,
  },
  {
    id: 2,
    title: 'useEffect with no dependency array — caused infinite re-renders and a $47 Firebase bill',
    story: 'Built a real-time dashboard that fetched data inside a useEffect. Forgot the dependency array. Every render triggered a fetch, every fetch updated state, every state update triggered a render. Firebase read count went through the roof overnight.',
    lesson: 'Always specify dependency arrays in useEffect. Use ESLint\'s exhaustive-deps rule. Set up Firebase budget alerts — even $1 alerts would have caught this.',
    author: 'dev_arjun',
    avatar: 'DA',
    category: 'bug-fix',
    tags: ['react', 'useEffect', 'firebase', 'performance'],
    votes: 287,
    userVote: 0,
    comments: 41,
    timeAgo: '1 week ago',
    isHot: true,
  },
  {
    id: 3,
    title: 'Stored passwords in plaintext because "it\'s just a side project"',
    story: 'Built a small tool for my college club. Thought bcrypt was overkill for 50 users. Used MD5 (yes, MD5). Someone found the DB dump in a public S3 bucket I\'d misconfigured. Thankfully no real damage but the embarrassment was real.',
    lesson: 'Security is never optional, even for toy projects. Use bcryptjs (pure JS, no native deps). Never store credentials in code. Audit S3 bucket permissions before going live.',
    author: 'null_ptr_ex',
    avatar: 'NP',
    category: 'security',
    tags: ['security', 'passwords', 'hashing', 's3'],
    votes: 198,
    userVote: 0,
    comments: 19,
    timeAgo: '2 weeks ago',
  },
  {
    id: 4,
    title: 'Designed the entire DB schema around a feature that users never actually wanted',
    story: 'Spent 3 weeks building a complex tagging system with many-to-many relationships, full-text search, and tag hierarchies. Launched. Zero users used tags. They just wanted a simple search bar.',
    lesson: 'Talk to users before building. A 30-minute user interview would have saved 3 weeks. Now I validate every feature with at least 3 user conversations before writing a single line of schema.',
    author: 'shreya_builds',
    avatar: 'SB',
    category: 'architecture',
    tags: ['database', 'schema', 'user-research', 'over-engineering'],
    votes: 156,
    userVote: 0,
    comments: 33,
    timeAgo: '3 weeks ago',
  },
  {
    id: 5,
    title: 'N+1 query problem crashed my Node server under 50 concurrent users',
    story: 'Built a blog platform. For each post in the list, I fetched the author separately. 20 posts = 21 DB queries. Under load testing with 50 users, the DB connection pool exhausted and the server hung.',
    lesson: 'Always use JOIN or eager loading for related data. Use a query logger in development to spot N+1 patterns early. Tools like Drizzle ORM make this visible — watch your query counts.',
    author: 'karan_dev',
    avatar: 'KD',
    category: 'performance',
    tags: ['database', 'n+1', 'nodejs', 'orm'],
    votes: 134,
    userVote: 0,
    comments: 22,
    timeAgo: '1 month ago',
  },
  {
    id: 6,
    title: 'Learned TypeScript by ignoring all the errors with `any` — then rewrote everything',
    story: 'Started a TypeScript project but found the type errors annoying. Sprinkled `any` everywhere to "fix" them. 3 months later, had a 10k line codebase with zero type safety. A runtime bug that TypeScript would have caught cost me a weekend.',
    lesson: 'TypeScript errors are the compiler helping you. Treat `any` as a code smell. Use `unknown` when you genuinely don\'t know the type, and narrow it properly. The upfront investment pays off massively.',
    author: 'ts_convert',
    avatar: 'TC',
    category: 'learning',
    tags: ['typescript', 'type-safety', 'best-practices'],
    votes: 112,
    userVote: 0,
    comments: 17,
    timeAgo: '1 month ago',
  },
  {
    id: 7,
    title: 'Wrote a recursive function without a base case — froze the browser tab',
    story: 'Building a tree renderer for a file explorer component. Forgot to add the base case for leaf nodes. Called it on a real directory structure. Stack overflow. Browser tab froze. Lost 20 minutes of unsaved work.',
    lesson: 'Always define your base case first when writing recursion. Add a depth limit as a safety net. Test with the smallest possible input before scaling up.',
    author: 'algo_ananya',
    avatar: 'AA',
    category: 'bug-fix',
    tags: ['recursion', 'javascript', 'debugging'],
    votes: 89,
    userVote: 0,
    comments: 11,
    timeAgo: '6 weeks ago',
  },
  {
    id: 8,
    title: 'Pushed API keys to a public GitHub repo — rotated within 4 minutes of a bot finding them',
    story: 'Accidentally committed a .env file. GitHub secret scanning caught it and emailed me. But a bot had already hit my OpenAI API key 3 times in those 4 minutes. Got a $12 charge before I could rotate.',
    lesson: 'Add .env to .gitignore before your first commit, not after. Use git-secrets or GitHub\'s push protection. Rotate any key that touches a public repo immediately — assume it\'s compromised.',
    author: 'priya_codes',
    avatar: 'PC',
    category: 'security',
    tags: ['api-keys', 'git', 'security', 'env'],
    votes: 76,
    userVote: 0,
    comments: 9,
    timeAgo: '2 months ago',
  },
];

type IconComp = React.FC<{ size?: number; style?: React.CSSProperties; className?: string }>;

const CATEGORY_META: Record<string, { label: string; color: string; icon: IconComp }> = {
  'all':         { label: 'All',          color: '#F5F5F5', icon: BookOpen },
  'bug-fix':     { label: 'Bug Fix',      color: '#FF6B6B', icon: Bug },
  'architecture':{ label: 'Architecture', color: '#3178C6', icon: Wrench },
  'devops':      { label: 'DevOps',       color: '#F0A500', icon: Zap },
  'security':    { label: 'Security',     color: '#E05CC7', icon: AlertTriangle },
  'performance': { label: 'Performance',  color: '#00FF94', icon: TrendingUp },
  'learning':    { label: 'Learning',     color: '#68A063', icon: Lightbulb },
};

// ─── Entry Card ───────────────────────────────────────────────────────────────

function VaultCard({ entry, onVote }: { entry: VaultEntry; onVote: (id: number, dir: 1 | -1) => void }) {
  const [expanded, setExpanded] = useState(false);
  const meta = CATEGORY_META[entry.category];
  const Icon = meta.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' as const }}
      className="rounded-lg border border-border bg-card hover:border-primary/20 transition-colors duration-200"
    >
      <div className="flex gap-0">
        {/* Vote column */}
        <div className="flex flex-col items-center gap-1 px-3 py-4 border-r border-border/50 min-w-[48px]">
          <button
            onClick={() => onVote(entry.id, 1)}
            className={`p-1 rounded transition-colors ${entry.userVote === 1 ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`}
          >
            <ChevronUp size={16} />
          </button>
          <span
            className={`text-sm font-bold tabular-nums ${entry.userVote === 1 ? 'text-primary' : entry.userVote === -1 ? 'text-destructive' : 'text-foreground'}`}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {entry.votes}
          </span>
          <button
            onClick={() => onVote(entry.id, -1)}
            className={`p-1 rounded transition-colors ${entry.userVote === -1 ? 'text-destructive' : 'text-muted-foreground hover:text-destructive'}`}
          >
            <ChevronDown size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 min-w-0">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                style={{
                  color: meta.color,
                  background: `${meta.color}18`,
                  border: `1px solid ${meta.color}30`,
                  fontFamily: 'var(--font-heading)',
                }}
              >
                <Icon size={10} />
                {meta.label}
              </span>
              {entry.isHot && (
                <span className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1 text-secondary bg-secondary/10 border border-secondary/30" style={{ fontFamily: 'var(--font-heading)' }}>
                  <Flame size={10} />
                  hot
                </span>
              )}
            </div>
            <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1" style={{ fontFamily: 'var(--font-heading)' }}>
              <Clock size={10} />
              {entry.timeAgo}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-sm font-semibold text-foreground mb-2 leading-snug cursor-pointer hover:text-primary transition-colors" onClick={() => setExpanded(!expanded)}>
            {entry.title}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {entry.tags.map((tag) => (
              <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border/60" style={{ fontFamily: 'var(--font-heading)' }}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Expanded content */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="border-t border-border/50 pt-3 mb-3">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>// what happened</p>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-4">{entry.story}</p>
                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                    <p className="text-xs text-primary mb-1 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>// lesson learned</p>
                    <p className="text-sm text-foreground leading-relaxed">{entry.lesson}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-5 h-5 rounded text-xs font-bold flex items-center justify-center text-background"
                style={{ background: '#00FF94', fontFamily: 'var(--font-heading)', fontSize: '9px' }}
              >
                {entry.avatar}
              </div>
              <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                {entry.author}
              </span>
              <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                · {entry.comments} comments
              </span>
            </div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {expanded ? (
                <><X size={10} /> collapse</>
              ) : (
                <><BookOpen size={10} /> read story</>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Submit Modal ─────────────────────────────────────────────────────────────

function SubmitModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [lesson, setLesson] = useState('');
  const [category, setCategory] = useState<Category>('bug-fix');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !story.trim() || !lesson.trim()) return;
    setStep('success');
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-lg rounded-xl border border-border bg-card shadow-2xl overflow-hidden"
      >
        {step === 'success' ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4">
              <span className="text-primary text-xl">✓</span>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              vault_entry.submitted
            </h3>
            <p className="text-sm text-muted-foreground mb-6">Your failure story is under review. The community thanks you for your honesty.</p>
            <button onClick={onClose} className="px-4 py-2 text-xs font-bold border border-primary text-primary rounded hover:bg-primary hover:text-background transition-all" style={{ fontFamily: 'var(--font-heading)' }}>
              &gt; close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-0.5" style={{ fontFamily: 'var(--font-heading)' }}>// new_vault_entry</p>
                <h3 className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Submit a Failure Story</h3>
              </div>
              <button type="button" onClick={onClose} className="p-1.5 text-muted-foreground hover:text-foreground rounded hover:bg-muted transition-colors">
                <X size={14} />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-3 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block" style={{ fontFamily: 'var(--font-heading)' }}>category</label>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(CATEGORY_META).filter(k => k !== 'all') as Category[]).map((cat) => {
                    const m = CATEGORY_META[cat];
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className="text-xs px-2 py-1 rounded-full border transition-all"
                        style={{
                          color: category === cat ? m.color : undefined,
                          borderColor: category === cat ? `${m.color}60` : undefined,
                          background: category === cat ? `${m.color}18` : undefined,
                          fontFamily: 'var(--font-heading)',
                        }}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block" style={{ fontFamily: 'var(--font-heading)' }}>title — one sentence summary</label>
                <input
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Deployed without testing env vars..."
                  className="w-full px-3 py-2 rounded border border-border bg-background text-sm text-foreground focus:outline-none focus:border-primary/50 placeholder:text-muted-foreground/50"
                  required
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block" style={{ fontFamily: 'var(--font-heading)' }}>what happened</label>
                <textarea
                  value={story}
                  onChange={e => setStory(e.target.value)}
                  placeholder="Tell the story honestly. What were you doing, what went wrong, what was the impact?"
                  rows={3}
                  className="w-full px-3 py-2 rounded border border-border bg-background text-sm text-foreground focus:outline-none focus:border-primary/50 resize-none placeholder:text-muted-foreground/50"
                  required
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block" style={{ fontFamily: 'var(--font-heading)' }}>lesson learned</label>
                <textarea
                  value={lesson}
                  onChange={e => setLesson(e.target.value)}
                  placeholder="What would you do differently? What's the concrete takeaway for other devs?"
                  rows={3}
                  className="w-full px-3 py-2 rounded border border-border bg-background text-sm text-foreground focus:outline-none focus:border-primary/50 resize-none placeholder:text-muted-foreground/50"
                  required
                />
              </div>
            </div>
            <div className="p-4 border-t border-border flex justify-end gap-2">
              <button type="button" onClick={onClose} className="px-3 py-1.5 text-xs text-muted-foreground border border-border rounded hover:bg-muted transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                cancel
              </button>
              <button type="submit" className="px-4 py-1.5 text-xs font-bold bg-primary text-background rounded hover:opacity-90 transition-opacity" style={{ fontFamily: 'var(--font-heading)' }}>
                &gt; submit_to_vault
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function VaultPage() {
  const [entries, setEntries] = useState<VaultEntry[]>(INITIAL_ENTRIES);
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [sortBy, setSortBy] = useState<SortBy>('top');
  const [search, setSearch] = useState('');
  const [showSubmit, setShowSubmit] = useState(false);

  function handleVote(id: number, dir: 1 | -1) {
    setEntries(prev => prev.map(e => {
      if (e.id !== id) return e;
      const wasVoted = e.userVote === dir;
      const delta = wasVoted ? -dir : (dir - e.userVote);
      return { ...e, votes: e.votes + delta, userVote: wasVoted ? 0 : dir };
    }));
  }

  const filtered = entries
    .filter(e => activeCategory === 'all' || e.category === activeCategory)
    .filter(e => !search || e.title.toLowerCase().includes(search.toLowerCase()) || e.tags.some(t => t.includes(search.toLowerCase())))
    .sort((a, b) => {
      if (sortBy === 'top') return b.votes - a.votes;
      if (sortBy === 'hot') return (b.isHot ? 1 : 0) - (a.isHot ? 1 : 0) || b.votes - a.votes;
      return b.id - a.id; // new
    });

  const totalVotes = entries.reduce((s, e) => s + e.votes, 0);

  return (
    <>
      <title>Failure Vault — BuildInPublic</title>
      <meta name="description" content="Community-voted failure stories and lessons learned from student developers building in public." />

      <div className="min-h-screen bg-background">
        {/* Page header */}
        <div className="border-b border-border bg-card/40">
          <div className="container mx-auto px-4 py-10">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  <span className="text-primary">&gt;_</span>
                  <span className="uppercase tracking-widest">failure_vault.db</span>
                </p>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  The Failure Vault
                </h1>
                <p className="text-muted-foreground text-sm max-w-lg">
                  Real bugs. Real outages. Real lessons. Community-voted stories from developers who shipped, broke things, and learned in public.
                </p>
              </div>
              <button
                onClick={() => setShowSubmit(true)}
                className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-primary text-background rounded-lg hover:opacity-90 transition-opacity shadow-[0_0_16px_rgba(0,255,148,0.3)]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Plus size={13} />
                &gt; add_failure
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-6 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              <span><span className="text-foreground font-bold">{entries.length}</span> entries</span>
              <span><span className="text-foreground font-bold">{totalVotes.toLocaleString()}</span> total votes</span>
              <span><span className="text-foreground font-bold">{entries.reduce((s, e) => s + e.comments, 0)}</span> comments</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-56 shrink-0">
              {/* Sort */}
              <div className="mb-6">
                <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>sort_by</p>
                <div className="flex flex-col gap-1">
                  {(['top', 'hot', 'new'] as SortBy[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSortBy(s)}
                      className={`text-left px-3 py-1.5 rounded text-xs transition-colors ${sortBy === s ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {s === 'top' && '▲ '}{s === 'hot' && '🔥 '}{s === 'new' && '✦ '}{s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>category</p>
                <div className="flex flex-col gap-1">
                  {(Object.entries(CATEGORY_META) as [Category, typeof CATEGORY_META[string]][]).map(([key, meta]) => {
                    const count = key === 'all' ? entries.length : entries.filter(e => e.category === key).length;
                    return (
                      <button
                        key={key}
                        onClick={() => setActiveCategory(key)}
                        className={`flex items-center justify-between px-3 py-1.5 rounded text-xs transition-colors ${activeCategory === key ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        <span>{meta.label}</span>
                        <span className="text-muted-foreground">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Main feed */}
            <div className="flex-1 min-w-0">
              {/* Search */}
              <div className="relative mb-5">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="search entries or #tags..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-card text-sm text-foreground focus:outline-none focus:border-primary/50 placeholder:text-muted-foreground/50"
                  style={{ fontFamily: 'var(--font-heading)' }}
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    <X size={12} />
                  </button>
                )}
              </div>

              {/* Results count */}
              <p className="text-xs text-muted-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                // showing {filtered.length} of {entries.length} entries
              </p>

              {/* Cards */}
              <AnimatePresence mode="popLayout">
                <div className="flex flex-col gap-3">
                  {filtered.length === 0 ? (
                    <div className="text-center py-16 text-muted-foreground">
                      <p className="text-sm" style={{ fontFamily: 'var(--font-heading)' }}>// no_results_found</p>
                      <p className="text-xs mt-1">Try a different search or category</p>
                    </div>
                  ) : (
                    filtered.map((entry) => (
                      <VaultCard key={entry.id} entry={entry} onVote={handleVote} />
                    ))
                  )}
                </div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showSubmit && <SubmitModal onClose={() => setShowSubmit(false)} />}
      </AnimatePresence>
    </>
  );
}
