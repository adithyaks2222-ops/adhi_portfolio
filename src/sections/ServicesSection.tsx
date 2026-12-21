import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import { SERVICES } from '../data/portfolio';
import { SectionHeader } from '../components/Common';

export function ServicesSection() {
  const [openSlug, setOpenSlug] = useState<string>(SERVICES[0].slug);

  return (
    <section className="sh-pad" id="services">
      <div className="sh-wrap">
        <SectionHeader
          eyebrow="// Capabilities"
          title="Four ways to put me to work."
          linkLabel="04 All capabilities"
          linkTo="/services"
        />

        <div className="shsv-list">
          {SERVICES.map((svc) => {
            const isOpen = openSlug === svc.slug;
            return (
              <div key={svc.slug} className="shsv-row">
                <button
                  type="button"
                  className="shsv-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenSlug(isOpen ? '' : svc.slug)}
                >
                  <div className="shsv-trigger-left">
                    <span className="shsv-idx">{svc.index}</span>
                    <span className="shsv-title">{svc.title}</span>
                  </div>
                  <span className={`shfq-icon${isOpen ? ' is-open' : ''}`} aria-hidden="true">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="shsv-body">
                    <div>
                      <p style={{ color: 'var(--muted)', fontSize: 15.5, lineHeight: 1.65, maxWidth: 580 }}>
                        {svc.summary}
                      </p>

                      <div className="shsv-includes">
                        {svc.includes.map((inc) => (
                          <div key={inc} className="shsv-inc-item">
                            <Check size={15} color="var(--lime)" />
                            <span>{inc}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{ marginTop: 26 }}>
                        <Link to={`/services/${svc.slug}`} className="sh-btn-primary">
                          <span>See the details</span>
                          <span className="sh-btn-box">
                            <ArrowUpRight size={16} />
                          </span>
                        </Link>
                      </div>
                    </div>

                    <div className="sh-plate shsv-meta-box">
                      <div>
                        <div className="sh-eyebrow">Engagement</div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, marginTop: 6 }}>
                          {svc.scopeLabel}
                        </div>
                      </div>
                      <div style={{ paddingTop: 16, borderTop: '0.8px solid var(--line-14)' }}>
                        <div className="sh-eyebrow">Timeline</div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--fg)', marginTop: 6 }}>
                          {svc.timelineLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
