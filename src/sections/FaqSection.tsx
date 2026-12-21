import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolio';
import { PROFILE } from '../data/portfolio';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<string>(FAQ_ITEMS[0].index);

  return (
    <section className="sh-pad" id="faq">
      <div className="sh-wrap">
        <div className="shfq-grid">
          <div className="shfq-sticky">
            <div>
              <div className="sh-eyebrow" style={{ marginBottom: 14 }}>
                // Questions
              </div>
              <h2 className="sh-h2">Asked before the first call.</h2>
            </div>

            <div className="sh-plate" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600 }}>
                Something else?
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>
                Send a note directly for internship inquiries, academic collaborations, or project questions.
              </p>
              <div>
                <a href={`mailto:${PROFILE.email}`} className="sh-btn-sm">
                  Ask by email &rarr;
                </a>
              </div>
            </div>
          </div>

          <div>
            {FAQ_ITEMS.map((item) => {
              const isOpen = openIndex === item.index;
              return (
                <div key={item.index} className="shfq-row">
                  <button
                    type="button"
                    className="shfq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? '' : item.index)}
                  >
                    <span>
                      <span className="sh-eyebrow" style={{ color: 'var(--lime)', marginRight: 12 }}>
                        {item.index}
                      </span>
                      {item.question}
                    </span>
                    <span className={`shfq-icon${isOpen ? ' is-open' : ''}`} aria-hidden="true">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                  {isOpen && (
                    <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.65, paddingBottom: 22 }}>
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
