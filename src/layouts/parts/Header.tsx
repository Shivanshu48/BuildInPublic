import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Terminal, LogIn, User, LogOut, Zap } from 'lucide-react';
import { useState } from 'react';
import { useSession, signOut, signIn } from '@/lib/auth/auth-client';

export default function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();

  const navItems = [
    { href: '/vault',    label: 'Vault' },
    { href: '/timeline', label: 'Timeline' },
    { href: '/skills',   label: 'Skills' },
    { href: '/toolkit',  label: 'Toolkit' },
    { href: '/api-docs', label: 'API' },
  ];

  async function handleGoogleLogin() {
    await signIn.social({ provider: 'google', callbackURL: '/profile' });
  }

  async function handleSignOut() {
    await signOut();
    window.location.href = '/';
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Terminal size={16} className="text-primary" />
            <span
              className="text-sm font-bold text-foreground tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              BuildInPublic
            </span>
            <span className="text-primary text-sm" style={{ fontFamily: 'var(--font-heading)', animation: 'blink 1s step-end infinite' }}>_</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
              const isInternal = item.href.startsWith('/') && !item.href.includes('#');
              const isActive = isInternal && location.pathname === item.href;
              const cls = `px-3 py-1.5 text-xs font-medium transition-colors rounded hover:text-primary hover:bg-muted ${isActive ? 'text-primary' : 'text-muted-foreground'}`;
              return isInternal ? (
                <Link key={item.href} to={item.href} className={cls} style={{ fontFamily: 'var(--font-heading)' }}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.href} href={item.href} className={cls} style={{ fontFamily: 'var(--font-heading)' }}>
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Fast log shortcut */}
            {session && (
              <button
                onClick={() => {
                  // Trigger the floating button's modal via custom event
                  window.dispatchEvent(new CustomEvent('open-fast-log'));
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border text-muted-foreground rounded hover:border-primary/40 hover:text-primary transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Zap size={11} />
                log_update
              </button>
            )}

            {isPending ? (
              <div className="w-6 h-6 rounded-full border border-border animate-pulse bg-muted" />
            ) : session ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border text-muted-foreground rounded hover:border-primary/40 hover:text-foreground transition-colors"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  <User size={11} />
                  {session.user?.name?.split(' ')[0] ?? 'profile'}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="p-1.5 text-muted-foreground hover:text-foreground transition-colors rounded hover:bg-muted"
                  title="Sign out"
                >
                  <LogOut size={13} />
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border text-muted-foreground rounded hover:border-primary/40 hover:text-foreground transition-colors"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  <LogIn size={11} />
                  sign_in
                </Link>
                <Link
                  to="/login?mode=signup"
                  className="px-4 py-1.5 text-xs font-bold border border-primary text-primary rounded hover:bg-primary hover:text-background transition-all duration-200"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  &gt; get_started
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border py-3">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isInternal = item.href.startsWith('/') && !item.href.includes('#');
                const isActive = isInternal && location.pathname === item.href;
                const cls = `text-xs font-medium py-2 px-2 rounded hover:bg-muted transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`;
                return isInternal ? (
                  <Link key={item.href} to={item.href} className={cls} style={{ fontFamily: 'var(--font-heading)' }} onClick={() => setIsMobileMenuOpen(false)}>
                    {item.label}
                  </Link>
                ) : (
                  <a key={item.href} href={item.href} className={cls} style={{ fontFamily: 'var(--font-heading)' }} onClick={() => setIsMobileMenuOpen(false)}>
                    {item.label}
                  </a>
                );
              })}
              {session ? (
                <>
                  <Link
                    to="/profile"
                    className="text-xs font-medium text-muted-foreground hover:text-primary py-2 px-2 rounded hover:bg-muted transition-colors"
                    style={{ fontFamily: 'var(--font-heading)' }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    profile
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="text-left text-xs font-medium text-muted-foreground hover:text-primary py-2 px-2 rounded hover:bg-muted transition-colors"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    sign_out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleGoogleLogin}
                    className="text-left text-xs font-medium text-muted-foreground hover:text-primary py-2 px-2 rounded hover:bg-muted transition-colors"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    sign_in --google
                  </button>
                  <a
                    href="#join"
                    className="mt-2 px-3 py-2 text-xs font-bold border border-primary text-primary rounded hover:bg-primary hover:text-background transition-all"
                    style={{ fontFamily: 'var(--font-heading)' }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    &gt; get_started
                  </a>
                </>
              )}
            </nav>
          </div>
        )}
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </header>
  );
}
