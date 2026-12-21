import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function ExperienceSection() {
  const secRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const lightHeadRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const timeline = timelineRef.current;
    const track = trackRef.current;
    const lineFill = lineFillRef.current;
    const lightHead = lightHeadRef.current;
    if (!timeline || !track || !lineFill || !lightHead) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let markerRatios: number[] = [];

    const measureMarkers = () => {
      const trackRect = track.getBoundingClientRect();
      const trackH = Math.max(1, trackRect.height);
      markerRatios = PROFILE.experienceLog.map((_, idx) => {
        const dot = dotRefs.current[idx];
        if (!dot) return idx / Math.max(1, PROFILE.experienceLog.length - 1);
        const dotRect = dot.getBoundingClientRect();
        const dotCenter = dotRect.top + dotRect.height / 2;
        return clamp((dotCenter - trackRect.top) / trackH, 0, 1);
      });
    };

    const applyProgress = (p: number) => {
      const clampedP = clamp(p, 0, 1);
      lineFill.style.transform = `scaleY(${clampedP.toFixed(4)})`;

      const headOpacity = clampedP <= 0.002 ? 0 : clampedP >= 0.995 ? 0.35 : 1;
      lightHead.style.top = `${(clampedP * 100).toFixed(2)}%`;
      lightHead.style.opacity = `${headOpacity}`;

      PROFILE.experienceLog.forEach((_, idx) => {
        const m = markerRatios[idx] ?? 0;
        // Progressive activation window as the liquid light crosses the marker
        const localFill = clamp((clampedP - (m - 0.035)) / 0.07, 0, 1);
        const dot = dotRefs.current[idx];
        const card = itemRefs.current[idx];

        if (dot) {
          const pulse = Math.sin(localFill * Math.PI) * 0.22;
          const scale = 1 + localFill * 0.06 + pulse;
          dot.style.setProperty('--dot-fill', localFill.toFixed(3));
          dot.style.transform = `scale(${scale.toFixed(3)})`;
        }

        if (card) {
          card.style.setProperty('--card-active', localFill.toFixed(3));
          card.style.opacity = (0.58 + localFill * 0.42).toFixed(3);
        }
      });
    };

    measureMarkers();

    if (prefersReduced) {
      applyProgress(1);
      return;
    }

    applyProgress(0);

    const ro = new ResizeObserver(() => {
      measureMarkers();
      ScrollTrigger.refresh();
    });
    ro.observe(timeline);

    const st = ScrollTrigger.create({
      trigger: timeline,
      start: 'top 68%',
      end: 'bottom 68%',
      scrub: true,
      invalidateOnRefresh: true,
      onRefresh: () => {
        measureMarkers();
      },
      onUpdate: (self) => {
        applyProgress(self.progress);
      },
    });

    return () => {
      ro.disconnect();
      st.kill();
    };
  }, []);

  return (
    <section className="sh-pad" id="experience" ref={secRef}>
      <div className="sh-wrap">
        <div className="sh-sec-head">
          <div className="sh-sec-head-left">
            <div className="sh-eyebrow">// git log --career</div>
            <h2 className="sh-h2">Education, leadership &amp; labs committed.</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/resume" className="sh-btn-sm">
              <FileText size={15} />
              <span>Full Resume</span>
            </Link>
            <Link to="/about" className="sh-link-arrow">
              <span>01 More about me</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="shlg-timeline" ref={timelineRef}>
          <div className="shlg-track" ref={trackRef} aria-hidden="true">
            <div className="shlg-line-base" />
            <div className="shlg-line-fill" ref={lineFillRef} />
            <div className="shlg-light-head" ref={lightHeadRef} />
          </div>

          {PROFILE.experienceLog.map((entry, idx) => (
            <article
              key={entry.hash}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="sh-plate shlg-item"
            >
              <span
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                className="shlg-dot"
                aria-hidden="true"
              >
                <span className="shlg-dot-core" />
              </span>
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                  }}
                >
                  <span style={{ color: 'var(--lime)' }}>{entry.hash}</span>
                  <span className="sh-chip" style={{ color: 'var(--fg)', borderColor: 'var(--lime)' }}>
                    {entry.branch}
                  </span>
                  <span style={{ color: 'var(--muted)' }}>{entry.period}</span>
                  <span style={{ color: 'var(--muted)' }}>· {entry.kind}</span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 24,
                    fontWeight: 600,
                    marginTop: 12,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {entry.title}
                </h3>
                <p
                  style={{
                    color: 'var(--muted)',
                    fontSize: 14.5,
                    lineHeight: 1.65,
                    marginTop: 8,
                    maxWidth: 660,
                  }}
                >
                  {entry.summary}
                </p>
              </div>

              <div className="shlg-tags">
                {entry.tags.map((t) => (
                  <span key={t} className="sh-chip">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
