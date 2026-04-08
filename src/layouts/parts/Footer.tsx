import { Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo + tagline */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-primary" />
              <span
                className="text-sm font-bold text-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                BuildInPublic
              </span>
              <span className="text-primary text-sm animate-pulse" style={{ fontFamily: 'var(--font-heading)' }}>_</span>
            </div>
            <p
              className="text-xs text-muted-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              // Built in public. Always.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-6">
            {['Platform', 'Vault', 'Timeline', 'Skills'].map((item) => (
              <a
                key={item}
                href={`/#${item.toLowerCase()}`}
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <div
            className="text-xs text-muted-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            © {currentYear} BuildInPublic
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 pt-4 border-t border-border flex items-center gap-2">
          <span className="text-primary text-xs" style={{ fontFamily: 'var(--font-heading)' }}>&gt;_</span>
          <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
            student_devs --worldwide | v2.4.1 | MIT License
          </span>
        </div>
      </div>
    </footer>
  );
}
