import { motion } from 'motion/react';
import { ShieldOff, DollarSign, Users, Heart } from 'lucide-react';

const pillars = [
  {
    icon: ShieldOff,
    label: 'zero_ads',
    title: 'Zero Ads. Ever.',
    desc: 'No banner ads, no sponsored posts, no algorithmic manipulation. Your feed is yours.',
    color: '#00FF94',
  },
  {
    icon: DollarSign,
    label: 'zero_fees',
    title: 'Free for Students.',
    desc: 'Every feature — dashboards, timelines, skill graphs, the vault — is free for student developers. No paywalls.',
    color: '#F0A500',
  },
  {
    icon: Users,
    label: 'peer_powered',
    title: 'Peer-Powered.',
    desc: 'Moderation, curation, and support come from the community. We build the tools; you build the culture.',
    color: '#3178C6',
  },
  {
    icon: Heart,
    label: 'open_source',
    title: 'Open Source Core.',
    desc: 'The platform itself is open source. Audit it, fork it, contribute to it. Transparency goes both ways.',
    color: '#E05CC7',
  },
];

export default function CommunityFirst() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: '#0A0F14' }}>
      {/* Subtle grid bg */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="cf-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0 L0 0 0 40" fill="none" stroke="#00FF94" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cf-grid)" />
      </svg>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-primary text-sm" style={{ fontFamily: 'var(--font-heading)' }}>&gt;_</span>
          <span className="text-xs text-muted-foreground uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
            community model
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: headline */}
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Not a product.<br />
              <span className="text-primary">A commitment.</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md mb-6">
              BuildInPublic runs on a community-first model. No venture capital. No ad revenue. No premium tiers that gate essential features. Just developers helping developers ship.
            </p>

            {/* Terminal manifest */}
            <div className="rounded-lg border border-border bg-card p-4" style={{ fontFamily: 'var(--font-heading)' }}>
              <p className="text-xs text-muted-foreground mb-3">// community_manifest.md</p>
              {[
                { key: 'ads', value: 'false', color: '#00FF94' },
                { key: 'student_fees', value: 'false', color: '#00FF94' },
                { key: 'data_selling', value: 'false', color: '#00FF94' },
                { key: 'open_source', value: 'true', color: '#00FF94' },
                { key: 'peer_moderation', value: 'true', color: '#00FF94' },
              ].map(({ key, value, color }) => (
                <div key={key} className="flex items-center gap-2 mb-1.5">
                  <span className="text-muted-foreground text-xs">{key}:</span>
                  <span className="text-xs font-bold" style={{ color }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08, ease: 'easeOut' as const }}
                className="group rounded-lg border border-border bg-card p-4 hover:border-primary/30 transition-all duration-200 hover:shadow-[0_0_16px_rgba(0,255,148,0.05)]"
              >
                <div
                  className="w-8 h-8 rounded flex items-center justify-center mb-3"
                  style={{ background: `${p.color}18` }}
                >
                  <p.icon size={14} style={{ color: p.color }} />
                </div>
                <p
                  className="text-xs text-muted-foreground mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  // {p.label}
                </p>
                <h3
                  className="text-sm font-bold text-foreground mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {p.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
