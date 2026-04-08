import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Code2, ImageIcon, Zap } from 'lucide-react';

interface FastLogModalProps {
  open: boolean;
  onClose: () => void;
}

const LOG_TYPES = [
  { id: 'snippet', label: 'Code Snippet', icon: Code2 },
  { id: 'screenshot', label: 'Screenshot', icon: ImageIcon },
  { id: 'update', label: 'Progress Note', icon: Zap },
];

const TAGS = ['#react', '#node', '#bug-fix', '#shipped', '#learning', '#firebase', '#typescript', '#css'];

export default function FastLogModal({ open, onClose }: FastLogModalProps) {
  const [logType, setLogType] = useState('snippet');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  function handleSubmit() {
    if (!content.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setContent('');
      setSelectedTags([]);
      onClose();
    }, 1400);
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' as const }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="w-full max-w-lg rounded-xl border border-border bg-card shadow-2xl pointer-events-auto overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <Zap size={14} className="text-primary" />
                  <span
                    className="text-sm font-bold text-foreground"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    fast_log --now
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded hover:bg-muted"
                >
                  <X size={14} />
                </button>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 gap-3"
                >
                  <div className="text-3xl text-primary" style={{ fontFamily: 'var(--font-heading)' }}>✓</div>
                  <p className="text-sm font-bold text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                    logged successfully
                  </p>
                  <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                    // update pushed to your timeline
                  </p>
                </motion.div>
              ) : (
                <div className="p-5 flex flex-col gap-4">
                  {/* Log type selector */}
                  <div className="flex gap-2">
                    {LOG_TYPES.map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        onClick={() => setLogType(id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all duration-150 ${
                          logType === id
                            ? 'bg-primary text-background'
                            : 'border border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                        }`}
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        <Icon size={11} />
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Content area */}
                  {logType === 'screenshot' ? (
                    <div
                      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
                      onClick={() => fileRef.current?.click()}
                      className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed py-10 cursor-pointer transition-colors ${
                        dragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
                      }`}
                    >
                      <Upload size={20} className="text-muted-foreground" />
                      <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                        drop screenshot or click to upload
                      </p>
                      <input ref={fileRef} type="file" accept="image/*" className="hidden" />
                    </div>
                  ) : (
                    <div className="relative">
                      <div
                        className="absolute top-2.5 left-3 text-primary text-xs select-none"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        &gt;
                      </div>
                      <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={
                          logType === 'snippet'
                            ? '// paste your code snippet here...'
                            : '// what did you just build or learn?'
                        }
                        rows={6}
                        className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-border bg-background text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      />
                    </div>
                  )}

                  {/* Tags */}
                  <div>
                    <p
                      className="text-xs text-muted-foreground mb-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      // tag your update
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {TAGS.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-2 py-0.5 rounded text-xs transition-all duration-150 ${
                            selectedTags.includes(tag)
                              ? 'bg-primary/15 text-primary border border-primary/40'
                              : 'border border-border text-muted-foreground hover:border-primary/30 hover:text-foreground'
                          }`}
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="flex items-center justify-between pt-1">
                    <span
                      className="text-xs text-muted-foreground"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {content.length} chars
                    </span>
                    <button
                      onClick={handleSubmit}
                      disabled={!content.trim() && logType !== 'screenshot'}
                      className="px-4 py-2 bg-primary text-background text-xs font-bold rounded hover:bg-primary/90 transition-all duration-200 hover:shadow-[0_0_16px_rgba(0,255,148,0.35)] disabled:opacity-40 disabled:cursor-not-allowed"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      &gt; push_log
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
