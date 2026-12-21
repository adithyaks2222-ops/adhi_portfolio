import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const KINDS = ['Full-stack build', 'Backend / API', 'Security lab', 'Collaboration'];
const SCOPES = ['Internship', 'Project collab', 'Open source', 'Academic'];

export function StartProject() {
  const [kind, setKind] = useState<string | null>(null);
  const [scope, setScope] = useState<string | null>(null);
  const [sender, setSender] = useState('');

  return (
    <section className="sh-well sh-pad" id="start-project">
      <div className="sh-wrap">
        <div className="sh-sec-head">
          <div className="sh-sec-head-left">
            <div className="sh-eyebrow">// Start a conversation</div>
            <h2 className="sh-h2">Tell me what you are building.</h2>
          </div>
        </div>

        <div className="shct-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div>
              <div className="sh-eyebrow">01 What are we working on?</div>
              <div className="shct-chips">
                {KINDS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`shct-chip-btn${kind === k ? ' is-selected' : ''}`}
                    onClick={() => setKind((prev) => (prev === k ? null : k))}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="sh-eyebrow">02 Context or engagement</div>
              <div className="shct-chips">
                {SCOPES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`shct-chip-btn${scope === s ? ' is-selected' : ''}`}
                    onClick={() => setScope((prev) => (prev === s ? null : s))}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="brief-name" className="sh-eyebrow">
                03 Your name or organization
              </label>
              <input
                id="brief-name"
                type="text"
                maxLength={120}
                className="shct-input"
                placeholder="e.g. Priya Nair · Engineering Team"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
              />
            </div>
          </div>

          <div className="sh-plate" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
              <span style={{ color: 'var(--fg)' }}>brief.ts</span>
              <span style={{ color: 'var(--muted)' }}>draft, not sent</span>
            </div>

            <pre
              style={{
                background: 'var(--well)',
                padding: 18,
                borderRadius: 10,
                fontFamily: 'var(--font-mono)',
                fontSize: 12.5,
                lineHeight: 1.7,
                color: 'var(--muted)',
                overflowX: 'auto',
              }}
            >
              <code>
                <span style={{ color: 'var(--lime)' }}>export const</span> brief = {'{\n'}
                {'  '}kind: {kind ? <span style={{ color: 'var(--fg)' }}>'{kind}'</span> : 'null'},{'\n'}
                {'  '}context: {scope ? <span style={{ color: 'var(--fg)' }}>'{scope}'</span> : 'null'},{'\n'}
                {'  '}from: {sender.trim() ? <span style={{ color: 'var(--fg)' }}>'{sender.trim()}'</span> : 'null'},{'\n'}
                {'}'};
              </code>
            </pre>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
              <Link
                to={`/contact${kind || scope || sender ? `?kind=${encodeURIComponent(kind ?? '')}&context=${encodeURIComponent(scope ?? '')}&from=${encodeURIComponent(sender)}` : ''}`}
                className="sh-btn-primary"
              >
                <span>Continue to contact</span>
                <span className="sh-btn-box">
                  <ArrowUpRight size={16} />
                </span>
              </Link>

              <a
                href={`mailto:${PROFILE.email}`}
                style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--muted)' }}
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
