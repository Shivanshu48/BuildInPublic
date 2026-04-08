import { motion } from 'motion/react';
import { ExternalLink, Star, Zap, Globe, Database, Code2, Cloud, Shield, BookOpen, Gift } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type ToolCategory = 'hosting' | 'domain' | 'database' | 'auth' | 'devtools' | 'learning' | 'design' | 'payments';

interface Tool {
  name: string;
  description: string;
  url: string;
  freeTier: string;
  category: ToolCategory;
  tags: string[];
  featured?: boolean;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const TOOLS: Tool[] = [
  // Hosting
  { name: 'Vercel', description: 'Deploy frontend apps instantly. Free tier includes unlimited personal projects, CI/CD, and preview URLs.', url: 'https://vercel.com', freeTier: 'Unlimited personal projects', category: 'hosting', tags: ['frontend', 'CI/CD', 'serverless'], featured: true },
  { name: 'Railway', description: 'Deploy backends, databases, and full-stack apps. $5 free credit monthly — enough for side projects.', url: 'https://railway.app', freeTier: '$5/month free credit', category: 'hosting', tags: ['backend', 'docker', 'postgres'] },
  { name: 'Render', description: 'Free web services, cron jobs, and static sites. Great for Node.js and Python backends.', url: 'https://render.com', freeTier: 'Free web services (spins down)', category: 'hosting', tags: ['backend', 'static', 'cron'] },
  { name: 'Netlify', description: 'Static site hosting with form handling, edge functions, and 100GB bandwidth free.', url: 'https://netlify.com', freeTier: '100GB bandwidth/month', category: 'hosting', tags: ['static', 'forms', 'edge'] },

  // Domain
  { name: 'GoDaddy', description: 'Student-friendly domain registration. .tech and .dev domains often under ₹99 for first year. Free SSL included.', url: 'https://godaddy.com', freeTier: 'Free SSL + DNS management', category: 'domain', tags: ['domain', 'ssl', 'dns'], featured: true },
  { name: 'Freenom', description: 'Free .tk, .ml, .ga domains for prototypes and hackathon demos.', url: 'https://freenom.com', freeTier: 'Free .tk/.ml domains', category: 'domain', tags: ['free', 'prototype', 'hackathon'] },

  // Database
  { name: 'PlanetScale', description: 'Serverless MySQL with branching. Free tier: 5GB storage, 1B row reads/month.', url: 'https://planetscale.com', freeTier: '5GB storage, 1B reads/month', category: 'database', tags: ['mysql', 'serverless', 'branching'] },
  { name: 'Supabase', description: 'Open-source Firebase alternative. Postgres + Auth + Storage + Realtime. 2 free projects.', url: 'https://supabase.com', freeTier: '2 free projects, 500MB DB', category: 'database', tags: ['postgres', 'realtime', 'auth'], featured: true },
  { name: 'MongoDB Atlas', description: 'Free 512MB MongoDB cluster. Perfect for learning NoSQL and building document-based apps.', url: 'https://mongodb.com/atlas', freeTier: '512MB shared cluster', category: 'database', tags: ['mongodb', 'nosql', 'cloud'] },
  { name: 'Redis Cloud', description: 'Free 30MB Redis instance for caching, sessions, and pub/sub.', url: 'https://redis.com/redis-enterprise-cloud', freeTier: '30MB free instance', category: 'database', tags: ['redis', 'cache', 'sessions'] },

  // Auth
  { name: 'Clerk', description: 'Drop-in auth with social login, MFA, and user management. 10,000 MAU free.', url: 'https://clerk.com', freeTier: '10,000 MAU free', category: 'auth', tags: ['oauth', 'mfa', 'user-management'] },
  { name: 'Auth0', description: 'Enterprise-grade auth. 7,500 active users free. Supports 30+ social providers.', url: 'https://auth0.com', freeTier: '7,500 active users', category: 'auth', tags: ['oauth', 'enterprise', 'social'] },

  // Dev Tools
  { name: 'GitHub', description: 'Unlimited public + private repos. GitHub Actions CI/CD: 2,000 minutes/month free.', url: 'https://github.com', freeTier: 'Unlimited repos + 2000 CI mins', category: 'devtools', tags: ['git', 'CI/CD', 'actions'], featured: true },
  { name: 'GitHub Copilot', description: 'Free for verified students via GitHub Student Developer Pack. AI pair programming.', url: 'https://education.github.com/pack', freeTier: 'Free with Student Pack', category: 'devtools', tags: ['AI', 'student', 'copilot'] },
  { name: 'Postman', description: 'API testing and documentation. Free tier includes unlimited requests and collections.', url: 'https://postman.com', freeTier: 'Unlimited requests', category: 'devtools', tags: ['api', 'testing', 'docs'] },
  { name: 'Sentry', description: 'Error monitoring and performance tracking. 5,000 errors/month free.', url: 'https://sentry.io', freeTier: '5,000 errors/month', category: 'devtools', tags: ['monitoring', 'errors', 'performance'] },

  // Learning
  { name: 'freeCodeCamp', description: 'Full-stack curriculum: HTML, CSS, JS, React, Node, Python, SQL. 100% free, certifications included.', url: 'https://freecodecamp.org', freeTier: 'Completely free', category: 'learning', tags: ['curriculum', 'certifications', 'projects'] },
  { name: 'The Odin Project', description: 'Project-based web dev curriculum. Build real projects from day one. Open source.', url: 'https://theodinproject.com', freeTier: 'Completely free', category: 'learning', tags: ['projects', 'open-source', 'web-dev'] },
  { name: 'CS50', description: 'Harvard\'s intro to CS. Best free programming course ever made. Covers C, Python, SQL, JS.', url: 'https://cs50.harvard.edu', freeTier: 'Free audit + certificate', category: 'learning', tags: ['cs', 'harvard', 'fundamentals'] },

  // Design
  { name: 'Figma', description: 'Professional UI design tool. Free for students and open-source projects. 3 projects free.', url: 'https://figma.com', freeTier: '3 projects, unlimited files', category: 'design', tags: ['ui', 'prototyping', 'collaboration'] },
  { name: 'Excalidraw', description: 'Free, open-source whiteboard for architecture diagrams and wireframes. No signup needed.', url: 'https://excalidraw.com', freeTier: 'Completely free', category: 'design', tags: ['diagrams', 'wireframes', 'open-source'] },

  // Payments
  { name: 'Razorpay', description: 'India\'s leading payment gateway. No setup fee, 2% transaction fee. Test mode free forever.', url: 'https://razorpay.com', freeTier: 'Test mode free, 2% live fee', category: 'payments', tags: ['india', 'upi', 'cards'], featured: true },
  { name: 'Stripe', description: 'Global payments. No monthly fee, 2.9% + 30¢ per transaction. Excellent developer experience.', url: 'https://stripe.com', freeTier: 'No monthly fee, pay per txn', category: 'payments', tags: ['global', 'subscriptions', 'api'] },
];

type IconComp = React.FC<{ size?: number; style?: React.CSSProperties; className?: string }>;

const CATEGORY_META: Record<ToolCategory, { label: string; icon: IconComp; color: string }> = {
  hosting:  { label: 'Hosting',    icon: Cloud,     color: '#3178C6' },
  domain:   { label: 'Domains',    icon: Globe,     color: '#F0A500' },
  database: { label: 'Database',   icon: Database,  color: '#4DB33D' },
  auth:     { label: 'Auth',       icon: Shield,    color: '#E05CC7' },
  devtools: { label: 'Dev Tools',  icon: Code2,     color: '#00FF94' },
  learning: { label: 'Learning',   icon: BookOpen,  color: '#68A063' },
  design:   { label: 'Design',     icon: Zap,       color: '#FF6B6B' },
  payments: { label: 'Payments',   icon: Gift,      color: '#F0A500' },
};

// ─── Tool Card ────────────────────────────────────────────────────────────────

function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  const meta = CATEGORY_META[tool.category];
  const Icon = meta.icon;

  return (
    <motion.a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.25, delay: index * 0.04, ease: 'easeOut' as const }}
      whileHover={{ y: -2 }}
      className={`group block rounded-lg border bg-card p-4 hover:border-primary/30 transition-all duration-200 ${tool.featured ? 'border-primary/20' : 'border-border'}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          {tool.featured && (
            <Star size={10} className="text-primary fill-primary shrink-0 mt-0.5" />
          )}
          <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
            {tool.name}
          </h3>
        </div>
        <ExternalLink size={11} className="text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-0.5" />
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{tool.description}</p>

      <div className="flex items-center justify-between">
        <span
          className="text-xs px-2 py-0.5 rounded-full"
          style={{ color: '#00FF94', background: 'rgba(0,255,148,0.1)', border: '1px solid rgba(0,255,148,0.2)', fontFamily: 'var(--font-heading)' }}
        >
          ✓ {tool.freeTier}
        </span>
        <span
          className="text-xs px-2 py-0.5 rounded-full"
          style={{ color: meta.color, background: `${meta.color}15`, border: `1px solid ${meta.color}30`, fontFamily: 'var(--font-heading)' }}
        >
          <Icon size={9} className="inline mr-1" />
          {meta.label}
        </span>
      </div>

      <div className="flex flex-wrap gap-1 mt-2">
        {tool.tags.map(tag => (
          <span key={tag} className="text-xs px-1.5 py-0 rounded bg-muted text-muted-foreground border border-border/60" style={{ fontFamily: 'var(--font-heading)' }}>
            #{tag}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ToolkitPage() {
  const categories = Object.keys(CATEGORY_META) as ToolCategory[];

  return (
    <>
      <title>Builder Toolkit — BuildInPublic</title>
      <meta name="description" content="Free-tier tools and resources for student developers. Build your entire stack for ₹0." />

      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="border-b border-border bg-card/40">
          <div className="container mx-auto px-4 py-10">
            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <span className="text-primary">&gt;_</span>
              <span className="uppercase tracking-widest">toolkit --free-tier-only</span>
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Builder Toolkit
            </h1>
            <p className="text-muted-foreground text-sm max-w-lg">
              Build your entire stack for ₹0. Curated free-tier services that student developers actually use — from domain to deployment.
            </p>
            <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              <span><span className="text-foreground font-bold">{TOOLS.length}</span> tools</span>
              <span><span className="text-foreground font-bold">{TOOLS.filter(t => t.featured).length}</span> featured</span>
              <span><span className="text-primary font-bold">100%</span> free tier available</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {categories.map(cat => {
            const catTools = TOOLS.filter(t => t.category === cat);
            if (!catTools.length) return null;
            const meta = CATEGORY_META[cat];
            const CatIcon = meta.icon;
            return (
              <div key={cat} className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <CatIcon size={14} style={{ color: meta.color }} />
                  <h2 className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{meta.label}</h2>
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{catTools.length} tools</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {catTools.map((tool, i) => <ToolCard key={tool.name} tool={tool} index={i} />)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
