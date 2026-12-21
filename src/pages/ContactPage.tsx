import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { FaqSection } from '../sections/FaqSection';

const KINDS = ['Full-stack build', 'Backend / API', 'Security lab', 'Collaboration'];
const SCOPES = ['Internship', 'Project collab', 'Open source', 'Academic'];

export function ContactPage() {
  const [params] = useSearchParams();
  const [kind, setKind] = useState<string>(params.get('kind') || '');
  const [context, setContext] = useState<string>(params.get('context') || '');
  const [name, setName] = useState<string>(params.get('from') || '');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Contact</span>
          </div>

          <div className="shct-grid" style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <div>
                <div className="sh-eyebrow" style={{ marginBottom: 14 }}>
                  // Contact
                </div>
                <h1 className="sh-h1">Tell me what you are building.</h1>
              </div>

              <div className="sh-plate" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                  <span style={{ color: 'var(--muted)' }}>Email</span>
                  <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--lime)' }}>
                    {PROFILE.email}
                  </a>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                  <span style={{ color: 'var(--muted)' }}>Institution</span>
                  <span>DiST, Angamaly</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                  <span style={{ color: 'var(--muted)' }}>Based in</span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <form className="sh-plate" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }} onSubmit={handleSubmit}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                <span>message.md</span>
                <span style={{ color: 'var(--muted)' }}>{sent ? 'ready' : 'draft'}</span>
              </div>

              <div>
                <div className="sh-eyebrow">01 What do you need?</div>
                <div className="shct-chips">
                  {KINDS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={`shct-chip-btn${kind === k ? ' is-selected' : ''}`}
                      onClick={() => setKind(kind === k ? '' : k)}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="sh-eyebrow">02 Engagement context</div>
                <div className="shct-chips">
                  {SCOPES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`shct-chip-btn${context === s ? ' is-selected' : ''}`}
                      onClick={() => setContext(context === s ? '' : s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="c-name" className="sh-eyebrow">Your name *</label>
                <input
                  id="c-name"
                  required
                  maxLength={120}
                  className="shct-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="c-email" className="sh-eyebrow">Email *</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  maxLength={254}
                  className="shct-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="c-msg" className="sh-eyebrow">Your message *</label>
                <textarea
                  id="c-msg"
                  required
                  rows={4}
                  maxLength={2000}
                  className="shct-input"
                  style={{ height: 'auto', padding: 14 }}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Project, internship, or collaboration details..."
                />
              </div>

              {sent ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--lime)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                  <CheckCircle2 size={16} />
                  <span>Message drafted locally. You can also email {PROFILE.email} directly.</span>
                </div>
              ) : (
                <button type="submit" className="sh-btn-primary">
                  <span>Prepare message</span>
                  <span className="sh-btn-box">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              )}
            </form>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
