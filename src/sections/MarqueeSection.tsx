import { PROFILE } from '../data/portfolio';

export function MarqueeSection() {
  const items = [...PROFILE.marqueeItems, ...PROFILE.marqueeItems];

  return (
    <section className="shmk" aria-label="Core Focus Areas">
      <div className="sh-wrap">
        <div className="shmk-inner">
          <div style={{ minWidth: 0 }}>
            <div className="sh-eyebrow">// Focus areas</div>
            <div className="shmk-track-wrap">
              <div className="shmk-track">
                {items.map((item, idx) => (
                  <span key={`${item}-${idx}`} className="shmk-item">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="shmk-meta">
            <span style={{ color: 'var(--fg)' }}>{PROFILE.timezoneLabel}</span>
            <span>DiST Angamaly · IMCA 2029</span>
          </div>
        </div>
      </div>
    </section>
  );
}
