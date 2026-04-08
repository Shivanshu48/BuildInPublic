import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Terminal, Zap, BookOpen, Code2, Globe, Lock, ChevronRight } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Endpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  auth: boolean;
  params?: { name: string; type: string; required: boolean; description: string }[];
  response: string;
}

// ─── Mock Endpoints ───────────────────────────────────────────────────────────

const ENDPOINTS: Endpoint[] = [
  {
    method: 'GET',
    path: '/api/v1/projects',
    description: 'List all public projects. Supports pagination, filtering by tech stack, and sorting by activity.',
    auth: false,
    params: [
      { name: 'page', type: 'number', required: false, description: 'Page number (default: 1)' },
      { name: 'limit', type: 'number', required: false, description: 'Results per page (max: 50, default: 20)' },
      { name: 'stack', type: 'string', required: false, description: 'Filter by tech (e.g. react,nodejs)' },
      { name: 'stage', type: 'string', required: false, description: 'Filter by stage: idea|building|beta|shipped' },
    ],
    response: `{
  "data": [
    {
      "id": "proj_abc123",
      "name": "devtrack-cli",
      "description": "Terminal-based project tracker",
      "author": { "id": "usr_xyz", "username": "priya_codes" },
      "stack": ["nodejs", "typescript"],
      "stage": "shipped",
      "stars": 47,
      "commits": 312,
      "updatedAt": "2026-04-05T10:30:00Z"
    }
  ],
  "meta": { "page": 1, "limit": 20, "total": 247 }
}`,
  },
  {
    method: 'GET',
    path: '/api/v1/projects/:id',
    description: 'Get a single project by ID including full timeline, skill tags, and failure vault entries.',
    auth: false,
    params: [
      { name: 'id', type: 'string', required: true, description: 'Project ID (e.g. proj_abc123)' },
    ],
    response: `{
  "id": "proj_abc123",
  "name": "devtrack-cli",
  "description": "Terminal-based project tracker with GitHub sync",
  "author": { "id": "usr_xyz", "username": "priya_codes", "avatar": "..." },
  "stack": ["nodejs", "typescript", "github-api"],
  "stage": "shipped",
  "timeline": [ { "week": 1, "commits": 4, "summary": "Scaffolding" } ],
  "skills": ["nodejs", "typescript", "git"],
  "vaultEntries": 2,
  "stars": 47,
  "createdAt": "2026-01-10T00:00:00Z"
}`,
  },
  {
    method: 'GET',
    path: '/api/v1/builders',
    description: 'List builders sorted by build streak, XP, or recent activity. Powers the Trending Builders leaderboard.',
    auth: false,
    params: [
      { name: 'sort', type: 'string', required: false, description: 'Sort by: streak|xp|activity (default: streak)' },
      { name: 'limit', type: 'number', required: false, description: 'Results per page (max: 100)' },
    ],
    response: `{
  "data": [
    {
      "id": "usr_xyz",
      "username": "priya_codes",
      "name": "Priya Sharma",
      "streak": 42,
      "xp": 8400,
      "projects": 7,
      "skills": ["react", "typescript", "nodejs"],
      "rank": 1
    }
  ]
}`,
  },
  {
    method: 'GET',
    path: '/api/v1/vault',
    description: 'Fetch community failure vault entries. Sorted by votes by default.',
    auth: false,
    params: [
      { name: 'category', type: 'string', required: false, description: 'Filter: bug-fix|architecture|devops|security|performance|learning' },
      { name: 'sort', type: 'string', required: false, description: 'Sort by: votes|new|hot' },
    ],
    response: `{
  "data": [
    {
      "id": "vault_001",
      "title": "Deployed without testing env vars",
      "category": "devops",
      "votes": 342,
      "author": "priya_codes",
      "tags": ["deployment", "env-vars"],
      "createdAt": "2026-04-03T00:00:00Z"
    }
  ]
}`,
  },
  {
    method: 'POST',
    path: '/api/v1/logs',
    description: 'Submit a build log entry for a project. Requires authentication.',
    auth: true,
    params: [
      { name: 'projectId', type: 'string', required: true, description: 'Target project ID' },
      { name: 'type', type: 'string', required: true, description: 'Log type: code|screenshot|note' },
      { name: 'content', type: 'string', required: true, description: 'Log content (max 2000 chars)' },
      { name: 'tags', type: 'string[]', required: false, description: 'Optional tags array' },
    ],
    response: `{
  "id": "log_new123",
  "projectId": "proj_abc123",
  "type": "code",
  "content": "...",
  "tags": ["react", "bug-fix"],
  "createdAt": "2026-04-06T10:00:00Z"
}`,
  },
];

const METHOD_COLORS: Record<string, string> = {
  GET: '#00FF94',
  POST: '#3178C6',
  PUT: '#F0A500',
  DELETE: '#FF6B6B',
};

// ─── Code Block ───────────────────────────────────────────────────────────────

function CodeBlock({ code, lang = 'json' }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative rounded-lg border border-border bg-background overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-card">
        <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{lang}</span>
        <button onClick={copy} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
          {copied ? <><Check size={10} className="text-primary" /> copied</> : <><Copy size={10} /> copy</>}
        </button>
      </div>
      <pre className="p-4 text-xs text-foreground/80 overflow-x-auto leading-relaxed" style={{ fontFamily: 'var(--font-heading)' }}>
        {code}
      </pre>
    </div>
  );
}

// ─── Endpoint Card ────────────────────────────────────────────────────────────

function EndpointCard({ ep, index }: { ep: Endpoint; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const color = METHOD_COLORS[ep.method];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      className="rounded-lg border border-border bg-card overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 hover:bg-muted/30 transition-colors text-left"
      >
        <span
          className="text-xs font-bold px-2 py-0.5 rounded shrink-0"
          style={{ color, background: `${color}18`, border: `1px solid ${color}30`, fontFamily: 'var(--font-heading)' }}
        >
          {ep.method}
        </span>
        <code className="text-sm text-foreground flex-1 font-mono">{ep.path}</code>
        {ep.auth && (
          <span className="text-xs px-1.5 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/30 flex items-center gap-1 shrink-0" style={{ fontFamily: 'var(--font-heading)' }}>
            <Lock size={9} />
            auth
          </span>
        )}
        <ChevronRight size={13} className={`text-muted-foreground shrink-0 transition-transform ${open ? 'rotate-90' : ''}`} />
      </button>

      {open && (
        <div className="border-t border-border p-4 flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">{ep.description}</p>

          {ep.params && ep.params.length > 0 && (
            <div>
              <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>parameters</p>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="text-left px-3 py-2 text-muted-foreground font-medium" style={{ fontFamily: 'var(--font-heading)' }}>name</th>
                      <th className="text-left px-3 py-2 text-muted-foreground font-medium" style={{ fontFamily: 'var(--font-heading)' }}>type</th>
                      <th className="text-left px-3 py-2 text-muted-foreground font-medium" style={{ fontFamily: 'var(--font-heading)' }}>required</th>
                      <th className="text-left px-3 py-2 text-muted-foreground font-medium" style={{ fontFamily: 'var(--font-heading)' }}>description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ep.params.map((p, i) => (
                      <tr key={p.name} className={i < ep.params!.length - 1 ? 'border-b border-border/50' : ''}>
                        <td className="px-3 py-2 font-mono text-primary">{p.name}</td>
                        <td className="px-3 py-2 text-secondary font-mono">{p.type}</td>
                        <td className="px-3 py-2">
                          {p.required
                            ? <span className="text-primary" style={{ fontFamily: 'var(--font-heading)' }}>yes</span>
                            : <span className="text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>no</span>}
                        </td>
                        <td className="px-3 py-2 text-muted-foreground">{p.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div>
            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>response</p>
            <CodeBlock code={ep.response} lang="json" />
          </div>
        </div>
      )}
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ApiDocsPage() {
  const BASE_URL = 'https://api.buildinpublic.dev';

  const curlExample = `curl -X GET "${BASE_URL}/api/v1/projects?stage=shipped&limit=10" \\
  -H "Accept: application/json"`;

  const jsExample = `// Fetch trending builders
const res = await fetch('${BASE_URL}/api/v1/builders?sort=streak&limit=10');
const { data } = await res.json();

data.forEach(builder => {
  console.log(\`\${builder.username}: \${builder.streak} day streak\`);
});`;

  return (
    <>
      <title>Public API — BuildInPublic</title>
      <meta name="description" content="BuildInPublic Public API — fetch project data, builder profiles, and vault entries for your student tools." />

      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="border-b border-border bg-card/40">
          <div className="container mx-auto px-4 py-10">
            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <span className="text-primary">&gt;_</span>
              <span className="uppercase tracking-widest">buildinpublic_public_api v1</span>
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Public API
            </h1>
            <p className="text-muted-foreground text-sm max-w-lg">
              Fetch project data, builder profiles, and vault entries for your student tools. Build on top of the BuildInPublic ecosystem.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-5">
              <span className="text-xs px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary flex items-center gap-1.5" style={{ fontFamily: 'var(--font-heading)' }}>
                <Zap size={10} />
                REST API
              </span>
              <span className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                Base URL: {BASE_URL}
              </span>
              <span className="text-xs px-3 py-1.5 rounded-full border border-secondary/30 bg-secondary/5 text-secondary flex items-center gap-1.5" style={{ fontFamily: 'var(--font-heading)' }}>
                <Globe size={10} />
                Coming Soon
              </span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-56 shrink-0">
              <div className="sticky top-20">
                <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>quick_links</p>
                <div className="flex flex-col gap-1">
                  {[
                    { icon: BookOpen, label: 'Getting Started' },
                    { icon: Code2, label: 'Endpoints' },
                    { icon: Lock, label: 'Authentication' },
                    { icon: Terminal, label: 'Rate Limits' },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2 px-3 py-1.5 rounded text-xs text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                      <Icon size={11} />
                      {label}
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-3 rounded-lg border border-secondary/20 bg-secondary/5">
                  <p className="text-xs font-bold text-secondary mb-1" style={{ fontFamily: 'var(--font-heading)' }}>// status</p>
                  <p className="text-xs text-muted-foreground">API is in design phase. Endpoints shown are planned — not yet live.</p>
                </div>
              </div>
            </aside>

            {/* Main */}
            <div className="flex-1 min-w-0 flex flex-col gap-8">
              {/* Getting Started */}
              <section>
                <h2 className="text-lg font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Getting Started</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <CodeBlock code={curlExample} lang="bash" />
                  <CodeBlock code={jsExample} lang="javascript" />
                </div>
                <div className="rounded-lg border border-border bg-card p-4">
                  <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>rate_limits</p>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {[
                      { label: 'Unauthenticated', value: '60 req/min' },
                      { label: 'Authenticated', value: '300 req/min' },
                      { label: 'Response format', value: 'JSON' },
                      { label: 'API version', value: 'v1 (planned)' },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-center justify-between p-2 rounded bg-muted/40 border border-border/50">
                        <span className="text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{label}</span>
                        <span className="text-foreground font-bold" style={{ fontFamily: 'var(--font-heading)' }}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Endpoints */}
              <section>
                <h2 className="text-lg font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Endpoints</h2>
                <div className="flex flex-col gap-3">
                  {ENDPOINTS.map((ep, i) => <EndpointCard key={ep.path} ep={ep} index={i} />)}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
