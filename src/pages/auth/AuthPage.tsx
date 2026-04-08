/**
 * BuildInPublic — Auth Page
 * Manual login + full signup with profile fields
 */

import { useState, FormEvent } from 'react';
import { Navigate, useNavigate, useLocation, Link } from 'react-router-dom';
import { signIn, signUp, useSession } from '@/lib/auth/auth-client';
import { Terminal, Eye, EyeOff, Github, Globe, Twitter, Linkedin, Phone, MapPin, User, Mail, Lock, ChevronRight } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type AuthMode = 'login' | 'signup';

interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  mobile: string;
  state: string;
  location: string;
  github: string;
  twitter: string;
  linkedin: string;
  website: string;
}

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Chandigarh','Other',
];

// ─── Field Component ──────────────────────────────────────────────────────────

function Field({
  icon: Icon, label, id, type = 'text', value, onChange, placeholder, required, hint, prefix,
}: {
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  label: string; id: string; type?: string; value: string;
  onChange: (v: string) => void; placeholder?: string;
  required?: boolean; hint?: string; prefix?: string;
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-muted-foreground mb-1.5" style={{ fontFamily: 'var(--font-heading)' }}>
        {label}{required && <span className="text-primary ml-0.5">*</span>}
      </label>
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 pointer-events-none">
            <Icon size={13} className="text-muted-foreground" />
          </div>
        )}
        {prefix && (
          <span className="absolute left-3 text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{prefix}</span>
        )}
        <input
          id={id}
          type={isPassword ? (show ? 'text' : 'password') : type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={`w-full py-2.5 rounded border border-border bg-muted/40 text-sm text-foreground focus:outline-none focus:border-primary/60 placeholder:text-muted-foreground/50 transition-colors ${Icon ? 'pl-9' : prefix ? 'pl-8' : 'pl-3'} ${isPassword ? 'pr-9' : 'pr-3'}`}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3 text-muted-foreground hover:text-foreground transition-colors">
            {show ? <EyeOff size={13} /> : <Eye size={13} />}
          </button>
        )}
      </div>
      {hint && <p className="mt-1 text-xs text-muted-foreground/70" style={{ fontFamily: 'var(--font-heading)' }}>{hint}</p>}
    </div>
  );
}

// ─── Login Form ───────────────────────────────────────────────────────────────

function LoginForm({ onSwitch, onSuccess }: { onSwitch: () => void; onSuccess: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await signIn.email({ email, password });
      if (result.error) { setError(result.error.message || 'Invalid credentials'); return; }
      onSuccess();
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field icon={Mail} label="Email" id="login-email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
      <Field icon={Lock} label="Password" id="login-password" type="password" value={password} onChange={setPassword} placeholder="••••••••" required />

      {error && (
        <div className="px-3 py-2 rounded border border-destructive/40 bg-destructive/10 text-xs text-destructive" style={{ fontFamily: 'var(--font-heading)' }}>
          // error: {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-primary text-background text-sm font-bold rounded hover:opacity-90 disabled:opacity-50 transition-all hover:shadow-[0_0_20px_rgba(0,255,148,0.3)]"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {loading ? '// authenticating...' : '> sign_in --manual'}
      </button>

      <p className="text-center text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
        no account?{' '}
        <button type="button" onClick={onSwitch} className="text-primary hover:underline">
          create_profile
        </button>
      </p>
    </form>
  );
}

// ─── Signup Form ──────────────────────────────────────────────────────────────

function SignupForm({ onSwitch, onSuccess }: { onSwitch: () => void; onSuccess: () => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SignupData>({
    name: '', email: '', password: '', confirmPassword: '',
    mobile: '', state: '', location: '',
    github: '', twitter: '', linkedin: '', website: '',
  });

  function set(field: keyof SignupData) {
    return (v: string) => setData(prev => ({ ...prev, [field]: v }));
  }

  function validateStep1(): string | null {
    if (!data.name.trim()) return 'Name is required';
    if (!data.email.trim()) return 'Email is required';
    if (data.password.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(data.password)) return 'Password needs an uppercase letter';
    if (!/[0-9]/.test(data.password)) return 'Password needs a number';
    if (data.password !== data.confirmPassword) return 'Passwords do not match';
    return null;
  }

  function handleNext(e: FormEvent) {
    e.preventDefault();
    const err = validateStep1();
    if (err) { setError(err); return; }
    setError('');
    setStep(2);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await signUp.email({
        email: data.email,
        password: data.password,
        name: data.name,
      });
      if (result.error) { setError(result.error.message || 'Signup failed'); return; }
      onSuccess();
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {[1, 2].map(s => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${step >= s ? 'bg-primary text-background' : 'bg-muted text-muted-foreground border border-border'}`}
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {s}
            </div>
            <span className={`text-xs ${step === s ? 'text-foreground' : 'text-muted-foreground'}`} style={{ fontFamily: 'var(--font-heading)' }}>
              {s === 1 ? 'account' : 'profile'}
            </span>
            {s < 2 && <ChevronRight size={12} className="text-muted-foreground" />}
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-4 px-3 py-2 rounded border border-destructive/40 bg-destructive/10 text-xs text-destructive" style={{ fontFamily: 'var(--font-heading)' }}>
          // error: {error}
        </div>
      )}

      {step === 1 ? (
        <form onSubmit={handleNext} className="flex flex-col gap-4">
          <Field icon={User} label="Full Name" id="name" value={data.name} onChange={set('name')} placeholder="Arjun Sharma" required />
          <Field icon={Mail} label="Email" id="email" type="email" value={data.email} onChange={set('email')} placeholder="you@college.edu" required />
          <Field icon={Lock} label="Password" id="password" type="password" value={data.password} onChange={set('password')} placeholder="Min 8 chars, A-Z, 0-9" required hint="Must include uppercase, number, and special character" />
          <Field icon={Lock} label="Confirm Password" id="confirm" type="password" value={data.confirmPassword} onChange={set('confirmPassword')} placeholder="••••••••" required />

          <button type="submit" className="w-full py-2.5 bg-primary text-background text-sm font-bold rounded hover:opacity-90 transition-all hover:shadow-[0_0_20px_rgba(0,255,148,0.3)]" style={{ fontFamily: 'var(--font-heading)' }}>
            next → profile_setup
          </button>

          <p className="text-center text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
            have an account?{' '}
            <button type="button" onClick={onSwitch} className="text-primary hover:underline">sign_in</button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
            // optional — helps other builders find you
          </p>

          <div className="grid grid-cols-2 gap-3">
            <Field icon={Phone} label="Mobile" id="mobile" type="tel" value={data.mobile} onChange={set('mobile')} placeholder="+91 98765 43210" />
            <div>
              <label htmlFor="state" className="block text-xs font-medium text-muted-foreground mb-1.5" style={{ fontFamily: 'var(--font-heading)' }}>State</label>
              <select
                id="state"
                value={data.state}
                onChange={e => set('state')(e.target.value)}
                className="w-full px-3 py-2.5 rounded border border-border bg-muted/40 text-sm text-foreground focus:outline-none focus:border-primary/60 transition-colors"
              >
                <option value="">Select state</option>
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <Field icon={MapPin} label="City / College" id="location" value={data.location} onChange={set('location')} placeholder="Mumbai — IIT Bombay" />

          <div className="border-t border-border/50 pt-3">
            <p className="text-xs text-muted-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>// portfolio_links</p>
            <div className="flex flex-col gap-3">
              <Field icon={Github} label="GitHub" id="github" value={data.github} onChange={set('github')} placeholder="github.com/username" prefix="gh/" />
              <Field icon={Twitter} label="Twitter / X" id="twitter" value={data.twitter} onChange={set('twitter')} placeholder="@handle" />
              <Field icon={Linkedin} label="LinkedIn" id="linkedin" value={data.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/username" />
              <Field icon={Globe} label="Portfolio / Website" id="website" value={data.website} onChange={set('website')} placeholder="yoursite.dev" />
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => { setStep(1); setError(''); }}
              className="flex-1 py-2.5 border border-border text-muted-foreground text-sm rounded hover:bg-muted transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              ← back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 bg-primary text-background text-sm font-bold rounded hover:opacity-90 disabled:opacity-50 transition-all hover:shadow-[0_0_20px_rgba(0,255,148,0.3)]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {loading ? '// creating...' : '> launch_profile'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AuthPage() {
  const { data: session, isPending } = useSession();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/profile';

  const queryMode = new URLSearchParams(location.search).get('mode');
  const [mode, setMode] = useState<AuthMode>(queryMode === 'signup' ? 'signup' : 'login');

  if (!isPending && session) return <Navigate to={from} replace />;

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-6 h-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <>
      <title>{mode === 'login' ? 'Sign In' : 'Create Profile'} — BuildInPublic</title>

      <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
        {/* Dot grid bg */}
        <svg className="fixed inset-0 w-full h-full opacity-[0.04] pointer-events-none">
          <defs>
            <pattern id="auth-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#00FF94" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#auth-dots)" />
        </svg>

        <div className="relative w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
              <Terminal size={16} className="text-primary" />
              <span className="text-sm font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>BuildInPublic</span>
              <span className="text-primary text-sm" style={{ fontFamily: 'var(--font-heading)', animation: 'blink 1s step-end infinite' }}>_</span>
            </Link>
            <h1 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
              {mode === 'login' ? '> sign_in' : '> create_profile'}
            </h1>
            <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              {mode === 'login'
                ? '// welcome back, builder'
                : '// proof of work > proof of degree'}
            </p>
          </div>

          {/* Card */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-2xl">
            {/* Tab switcher */}
            <div className="flex rounded-lg bg-muted p-1 mb-6">
              {(['login', 'signup'] as AuthMode[]).map(m => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded transition-all ${mode === m ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {m === 'login' ? 'sign_in' : 'register'}
                </button>
              ))}
            </div>

            {mode === 'login' ? (
              <LoginForm onSwitch={() => setMode('signup')} onSuccess={() => navigate(from, { replace: true })} />
            ) : (
              <SignupForm onSwitch={() => setMode('login')} onSuccess={() => navigate(from, { replace: true })} />
            )}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6" style={{ fontFamily: 'var(--font-heading)' }}>
            // free for students · no credit card · open source
          </p>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>
    </>
  );
}
