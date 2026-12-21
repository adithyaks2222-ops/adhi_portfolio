import { CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from '../components/Common';

export function ReviewsSection() {
  return (
    <section className="sh-pad" id="credentials">
      <div className="sh-wrap">
        <SectionHeader
          eyebrow="// Credentials & verification"
          title="Verified providers, honest records."
          linkLabel="05 All credentials"
          linkTo="/reviews"
        />

        <div className="shrv-editor">
          <div className="shrv-topbar">
            <div className="shrv-tab">credentials/verified.md</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--lime)' }}>
              <CheckCircle2 size={14} />
              <span>{PROFILE.certifications.length} of {PROFILE.certifications.length} active</span>
            </div>
          </div>

          <div className="shrv-rows">
            {PROFILE.certifications.map((item, idx) => (
              <div key={item.id} className="shrv-row">
                <div className="shrv-gutter">{String(idx + 1).padStart(2, '0')}</div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        background: 'var(--well)',
                        border: '0.8px solid var(--line-22)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: 'var(--lime)',
                      }}
                    >
                      {item.badge}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{item.provider}</div>
                      <div className="sh-eyebrow" style={{ fontSize: 12 }}>
                        {item.role}
                      </div>
                    </div>
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.65 }}>
                    {item.quote}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sh-chip"
                      style={{ color: 'var(--fg)' }}
                    >
                      Verify &#8599;
                    </a>
                  )}
                  <span className="sh-chip" style={{ color: 'var(--lime)', boxShadow: 'inset 0 0 0 1px rgba(198,255,61,0.35)' }}>
                    &#10003; {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
