import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GAUGES = [
  { num: '01', label: 'Public GitHub Repos', value: 12, display: '12', pct: 92 },
  { num: '02', label: 'Featured Projects', value: 8, display: '08', pct: 85 },
  { num: '03', label: 'Verified Credentials', value: 5, display: '05', pct: 100 },
  { num: '04', label: 'IMCA Graduation', value: 2029, display: '2029', pct: 75 },
];

export function NumbersSection() {
  const secRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !secRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.shbn-gauge-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: secRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, secRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="sh-lime sh-pad shbn" ref={secRef}>
      <div className="sh-wrap">
        <div className="sh-eyebrow" style={{ marginBottom: 14 }}>
          // Profile snapshot
        </div>
        <h2 className="sh-h2">
          Facts, not <span className="shbn-pill">adjectives.</span>
        </h2>

        <div className="shbn-gauges">
          {GAUGES.map((g) => {
            const radius = 56;
            const circumference = 2 * Math.PI * radius;
            const dashOffset = circumference * (1 - g.pct / 100);

            return (
              <div key={g.num} className="shbn-gauge-card">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'rgba(6, 7, 8, 0.7)',
                  }}
                >
                  {g.num}
                </span>

                <div className="shbn-ring">
                  <svg width="132" height="132" viewBox="0 0 132 132" style={{ position: 'absolute', inset: 0 }}>
                    <circle
                      cx="66"
                      cy="66"
                      r={radius}
                      fill="none"
                      stroke="rgba(6, 7, 8, 0.15)"
                      strokeWidth="6"
                      strokeDasharray="3 5"
                    />
                    <circle
                      cx="66"
                      cy="66"
                      r={radius}
                      fill="none"
                      stroke="#060708"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      transform="rotate(-90 66 66)"
                    />
                  </svg>
                  <span className="shbn-ring-val">{g.display}</span>
                </div>

                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600 }}>
                  {g.label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="shbn-cwv">
          <div>
            <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>
              Academic Track
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, marginTop: 4 }}>
              IMCA · 2024–2029
            </div>
          </div>
          <div>
            <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>
              Leadership (2026–27)
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, marginTop: 4 }}>
              Rotaract President
            </div>
          </div>
          <div>
            <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>
              Project Stack
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, marginTop: 4 }}>
              Python · JS · Flask
            </div>
          </div>
          <div>
            <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>
              Credentials
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, marginTop: 4 }}>
              HackerRank · Cisco · IBM
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
