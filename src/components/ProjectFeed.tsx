import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GitBranch, Users, Star, Filter, Search, UserPlus, ChevronDown, Coffee, X } from 'lucide-react';

// ─── Data ─────────────────────────────────────────────────────────────────────

const TECH_STACKS = ['All', 'React', 'Firebase', 'Node.js', 'MongoDB', 'TypeScript', 'Python', 'Next.js'];
const STAGES = ['All Stages', 'Ideation', 'Building', 'Beta', 'Shipped'];

interface Project {
  id: number;
  name: string;
  author: string;
  avatar: string;
  desc: string;
  stack: string[];
  stage: 'Ideation' | 'Building' | 'Beta' | 'Shipped';
  stars: number;
  contributors: number;
  commits: number;
  open: boolean;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    name: 'devtrack-cli',
    author: 'priya_codes',
    avatar: 'PC',
    desc: 'A terminal-based project tracker that syncs with GitHub and auto-generates changelogs from commit messages.',
    stack: ['Node.js', 'TypeScript'],
    stage: 'Beta',
    stars: 84,
    contributors: 3,
    commits: 112,
    open: true,
  },
  {
    id: 2,
    name: 'firebase-kanban',
    author: 'nullpointer_k',
    avatar: 'NK',
    desc: 'Real-time Kanban board with Firebase Firestore. Drag-and-drop, team collaboration, and offline support.',
    stack: ['React', 'Firebase', 'TypeScript'],
    stage: 'Building',
    stars: 47,
    contributors: 2,
    commits: 63,
    open: true,
  },
  {
    id: 3,
    name: 'ml-grade-predictor',
    author: 'tensor_tanya',
    avatar: 'TT',
    desc: 'Predicts student grades using historical data. Built with scikit-learn and a React dashboard.',
    stack: ['Python', 'React'],
    stage: 'Ideation',
    stars: 22,
    contributors: 1,
    commits: 18,
    open: true,
  },
  {
    id: 4,
    name: 'openresume',
    author: 'dev_arjun',
    avatar: 'DA',
    desc: 'Open-source resume builder with LaTeX export, ATS scoring, and GitHub project import.',
    stack: ['Next.js', 'MongoDB', 'TypeScript'],
    stage: 'Shipped',
    stars: 203,
    contributors: 7,
    commits: 341,
    open: false,
  },
  {
    id: 5,
    name: 'studybuddy-ai',
    author: 'learnloop_s',
    avatar: 'LS',
    desc: 'AI-powered study partner that generates quizzes from your notes using GPT-4 and spaced repetition.',
    stack: ['React', 'Node.js', 'MongoDB'],
    stage: 'Beta',
    stars: 91,
    contributors: 4,
    commits: 178,
    open: true,
  },
  {
    id: 6,
    name: 'gitpulse',
    author: 'commit_queen',
    avatar: 'CQ',
    desc: 'Visualizes your GitHub contribution graph as a 3D landscape. Built for portfolio flex.',
    stack: ['React', 'TypeScript', 'Node.js'],
    stage: 'Building',
    stars: 56,
    contributors: 2,
    commits: 89,
    open: true,
  },
];

const STAGE_COLORS: Record<string, string> = {
  Ideation: '#8B949E',
  Building: '#F0A500',
  Beta: '#3178C6',
  Shipped: '#00FF94',
};

// ─── Tip Modal ────────────────────────────────────────────────────────────────

const TIP_AMOUNTS = [10, 20, 50, 100];

function TipModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [amount, setAmount] = useState(20);
  const [custom, setCustom] = useState('');
  const [step, setStep] = useState<'pick' | 'confirm' | 'success'>('pick');

  const finalAmount = custom ? parseInt(custom) || 0 : amount;

  function handlePay() {
    // Razorpay integration point — opens payment gateway
    // In production: load Razorpay script and open checkout
    setStep('success');
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-sm rounded-xl border border-border bg-card shadow-2xl overflow-hidden"
        >
          {step === 'success' ? (
            <div className="p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4 text-2xl">
                ☕
              </div>
              <h3 className="text-base font-bold text-foreground mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                tip_sent.success
              </h3>
              <p className="text-sm text-muted-foreground mb-1">
                ₹{finalAmount} sent to <span className="text-primary">@{project.author}</span>
              </p>
              <p className="text-xs text-muted-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                // you just fueled a builder's next commit
              </p>
              <button onClick={onClose} className="px-4 py-2 text-xs font-bold border border-primary text-primary rounded hover:bg-primary hover:text-background transition-all" style={{ fontFamily: 'var(--font-heading)' }}>
                &gt; close
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5" style={{ fontFamily: 'var(--font-heading)' }}>// support_the_builder</p>
                  <h3 className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                    Buy @{project.author} a coffee
                  </h3>
                </div>
                <button onClick={onClose} className="p-1.5 text-muted-foreground hover:text-foreground rounded hover:bg-muted transition-colors">
                  <X size={14} />
                </button>
              </div>

              <div className="p-4">
                <p className="text-xs text-muted-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  // project: <span className="text-foreground">{project.name}</span>
                </p>

                {/* Amount picker */}
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {TIP_AMOUNTS.map(a => (
                    <button
                      key={a}
                      onClick={() => { setAmount(a); setCustom(''); }}
                      className={`py-2 text-xs font-bold rounded border transition-all ${!custom && amount === a ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'}`}
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      ₹{a}
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  value={custom}
                  onChange={e => setCustom(e.target.value)}
                  placeholder="Custom amount (₹)"
                  className="w-full px-3 py-2 rounded border border-border bg-muted/40 text-sm text-foreground focus:outline-none focus:border-primary/60 placeholder:text-muted-foreground/50 mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                />

                <button
                  onClick={handlePay}
                  disabled={finalAmount <= 0}
                  className="w-full py-2.5 bg-primary text-background text-sm font-bold rounded hover:opacity-90 disabled:opacity-40 transition-all hover:shadow-[0_0_16px_rgba(0,255,148,0.3)] flex items-center justify-center gap-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  <Coffee size={13} />
                  Pay ₹{finalAmount || '?'} via Razorpay
                </button>

                <p className="text-center text-xs text-muted-foreground mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  // powered by Razorpay · UPI / Cards / NetBanking
                </p>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── Join Request State ───────────────────────────────────────────────────────

function JoinButton({ open, projectName }: { open: boolean; projectName: string }) {
  const [state, setState] = useState<'idle' | 'sent'>('idle');

  if (!open) {
    return (
      <span
        className="text-xs text-muted-foreground px-2 py-1 rounded border border-border"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        closed
      </span>
    );
  }

  return (
    <button
      onClick={() => setState('sent')}
      disabled={state === 'sent'}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition-all duration-200 ${
        state === 'sent'
          ? 'bg-primary/10 text-primary border border-primary/30 cursor-default'
          : 'border border-primary/50 text-primary hover:bg-primary hover:text-background hover:shadow-[0_0_12px_rgba(0,255,148,0.3)]'
      }`}
      style={{ fontFamily: 'var(--font-heading)' }}
      title={`Request to join ${projectName}`}
    >
      <UserPlus size={11} />
      {state === 'sent' ? '✓ request sent' : 'join team'}
    </button>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [showTip, setShowTip] = useState(false);

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.07, ease: 'easeOut' as const }}
      className="group rounded-lg border border-border bg-card p-4 sm:p-5 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(0,255,148,0.06)] transition-all duration-200 flex flex-col gap-3"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-foreground shrink-0"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {project.avatar}
          </div>
          <div>
            <p
              className="text-sm font-bold text-foreground group-hover:text-primary transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {project.name}
            </p>
            <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              @{project.author}
            </p>
          </div>
        </div>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium shrink-0"
          style={{
            color: STAGE_COLORS[project.stage],
            background: `${STAGE_COLORS[project.stage]}18`,
            border: `1px solid ${STAGE_COLORS[project.stage]}40`,
            fontFamily: 'var(--font-heading)',
          }}
        >
          {project.stage}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground leading-relaxed">{project.desc}</p>

      {/* Stack tags */}
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border/60"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Stats + Actions */}
      <div className="flex items-center justify-between pt-1 border-t border-border/50 gap-2 flex-wrap">
        <div className="flex items-center gap-3 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
          <span className="flex items-center gap-1">
            <Star size={10} className="text-secondary" />
            {project.stars}
          </span>
          <span className="flex items-center gap-1">
            <Users size={10} />
            {project.contributors}
          </span>
          <span className="flex items-center gap-1">
            <GitBranch size={10} />
            {project.commits}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowTip(true)}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs text-muted-foreground border border-border hover:border-secondary/40 hover:text-secondary transition-colors"
            style={{ fontFamily: 'var(--font-heading)' }}
            title="Support this builder"
          >
            <Coffee size={10} />
            tip
          </button>
          <JoinButton open={project.open} projectName={project.name} />
        </div>
      </div>
    </motion.div>
    {showTip && <TipModal project={project} onClose={() => setShowTip(false)} />}
    </>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ProjectFeed() {
  const [search, setSearch] = useState('');
  const [activeTech, setActiveTech] = useState('All');
  const [activeStage, setActiveStage] = useState('All Stages');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = PROJECTS.filter((p) => {
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.desc.toLowerCase().includes(search.toLowerCase()) ||
      p.author.toLowerCase().includes(search.toLowerCase());
    const matchTech = activeTech === 'All' || p.stack.includes(activeTech);
    const matchStage = activeStage === 'All Stages' || p.stage === activeStage;
    return matchSearch && matchTech && matchStage;
  });

  return (
    <section id="feed" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-primary text-sm" style={{ fontFamily: 'var(--font-heading)' }}>&gt;_</span>
          <span className="text-xs text-muted-foreground uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
            project feed
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="mb-8">
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-3"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Discover what's being built.
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl">
            Filter by tech stack or stage. Find open-source student projects to contribute to.
          </p>
        </div>

        {/* Search + Filter bar */}
        <div className="flex flex-col gap-3 mb-8">
          <div className="flex gap-3 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="search projects..."
                className="w-full pl-8 pr-4 py-2 rounded border border-border bg-card text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded border text-xs font-medium transition-colors ${
                showFilters || activeTech !== 'All' || activeStage !== 'All Stages'
                  ? 'border-primary text-primary bg-primary/5'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <Filter size={11} />
              filters
              {(activeTech !== 'All' || activeStage !== 'All Stages') && (
                <span className="ml-1 px-1 rounded bg-primary text-background text-xs font-bold">
                  {[activeTech !== 'All', activeStage !== 'All Stages'].filter(Boolean).length}
                </span>
              )}
              <ChevronDown size={11} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Expanded filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-col gap-3 p-4 rounded-lg border border-border bg-card"
            >
              {/* Tech stack */}
              <div>
                <p className="text-xs text-muted-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  // tech_stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {TECH_STACKS.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => setActiveTech(tech)}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-all duration-150 ${
                        activeTech === tech
                          ? 'bg-primary text-background'
                          : 'border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stage */}
              <div>
                <p className="text-xs text-muted-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  // project_stage
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STAGES.map((stage) => (
                    <button
                      key={stage}
                      onClick={() => setActiveStage(stage)}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-all duration-150 ${
                        activeStage === stage
                          ? 'bg-primary text-background'
                          : 'border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Results count */}
        <p className="text-xs text-muted-foreground mb-5" style={{ fontFamily: 'var(--font-heading)' }}>
          // showing {filtered.length} of {PROJECTS.length} projects
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span className="text-3xl text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              404
            </span>
            <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              // no projects match your filters
            </p>
            <button
              onClick={() => { setActiveTech('All'); setActiveStage('All Stages'); setSearch(''); }}
              className="text-xs text-primary hover:underline"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              reset --filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
