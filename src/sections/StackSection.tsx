import { useState } from 'react';
import { STACK_KEYS } from '../data/portfolio';
import { SectionHeader } from '../components/Common';

const GROUPS: Array<typeof STACK_KEYS[number]['group']> = [
  'Used in Projects',
  'Web & Data',
  'Coursework',
  'Security & Tools',
];

export function StackSection() {
  const [activeId, setActiveId] = useState(STACK_KEYS[0].id); // Python active initially
  const activeIndex = STACK_KEYS.findIndex((k) => k.id === activeId);
  const activeKey = STACK_KEYS[activeIndex] ?? STACK_KEYS[0];

  return (
    <section className="sh-pad" id="stack">
      <div className="sh-wrap">
        <SectionHeader
          eyebrow={`// ${STACK_KEYS.length} tools · 4 groups`}
          title="The keys I press every day."
          linkLabel="02 The full stack"
          linkTo="/stack"
        />

        <div className="shst-board">
          <div className="sh-plate shst-keys-panel">
            {GROUPS.map((group) => {
              const items = STACK_KEYS.filter((k) => k.group === group);
              return (
                <div key={group}>
                  <div className="shst-group-head">
                    <span>{group}</span>
                    <span>0{items.length}</span>
                  </div>
                  <div className="shst-key-row">
                    {items.map((item) => {
                      const isActive = item.id === activeKey.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`shst-keycap${isActive ? ' is-active' : ''}`}
                          onMouseEnter={() => setActiveId(item.id)}
                          onFocus={() => setActiveId(item.id)}
                          onClick={() => setActiveId(item.id)}
                        >
                          {item.keyLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="sh-plate shst-inspector">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)' }}>
                <span>
                  key {String(activeIndex + 1).padStart(2, '0')} of {STACK_KEYS.length}
                </span>
                <span style={{ color: 'var(--lime)' }}>{activeKey.group}</span>
              </div>

              <h3 className="sh-h3" style={{ marginTop: 22 }}>
                {activeKey.name}
              </h3>

              <div style={{ marginTop: 14, fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--muted)' }}>
                {activeKey.levelLabel}
              </div>

              <div className="shst-bar-track">
                <div
                  className="shst-bar-fill"
                  style={{ width: `${activeKey.proficiencyPct}%` }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.65 }}>
                {activeKey.description}
              </p>

              <div
                style={{
                  paddingTop: 14,
                  borderTop: '0.8px solid var(--line-14)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                }}
              >
                <span style={{ color: 'var(--muted)' }}>Usage</span>
                <span style={{ color: 'var(--fg)' }}>{activeKey.frequency}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
