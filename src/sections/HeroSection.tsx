import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Code2, FileText, GitCommitHorizontal } from 'lucide-react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisual';

const HERO_SOURCE = `export interface EngineerProfile {
  name: 'Adithya K. S.';
  program: 'Integrated MCA (DiST, Angamaly)';
  expectedGraduation: 2029;
  focus: ['Software Engineering', 'Cybersecurity', 'Cloud'];
}

export function buildSystem(target: 'web' | 'security' | 'backend') {
  return {
    languages: ['C', 'C++', 'C#', 'Java', 'Python', 'JS'],
    databases: ['MySQL', 'SQL Server', 'MongoDB', 'PL/SQL'],
    security: ['Linux', 'Kali Linux', 'Wireshark', 'Forensics'],
    status: 'ready' as const,
  };
}`;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [showSource, setShowSource] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.shh-anim', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!cursorPos) return;
    const clearCursor = () => setCursorPos(null);
    window.addEventListener('scroll', clearCursor, { passive: true });
    return () => window.removeEventListener('scroll', clearCursor);
  }, [cursorPos]);

  return (
    <section className="shh" ref={heroRef}>
      <div className="sh-wrap">
        <div className="shh-grid">
          <div className="shh-left">
            <div className="sh-eyebrow shh-anim">
              // {PROFILE.positioning}
            </div>

            <h1 className="sh-h1 shh-anim">
              Software developer building systems that{' '}
              <span className="shh-title-accent">hold up.</span>
            </h1>

            <p className="shh-sub shh-anim">
              Integrated MCA student at {PROFILE.institution} (Class of {PROFILE.graduationYear}).
              Focused on full-stack engineering, backend architecture, and practical cybersecurity.
            </p>

            <div className="shh-ctas shh-anim">
              <Link to="/work" className="sh-btn-primary">
                <span>See the work</span>
                <span className="sh-btn-box">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link to="/resume" className="sh-btn-ghost">
                <FileText size={16} />
                <span>View Resume</span>
              </Link>
            </div>

            <div className="shh-metrics shh-anim">
              <div>
                <div className="shh-metric-val">12</div>
                <div className="shh-metric-lbl">Public GitHub repos</div>
              </div>
              <div>
                <div className="shh-metric-val">2029</div>
                <div className="shh-metric-lbl">IMCA graduation</div>
              </div>
              <div>
                <div className="shh-metric-val">05</div>
                <div className="shh-metric-lbl">Verified credentials</div>
              </div>
            </div>
          </div>

          <div className="shh-right shh-anim">
            <div
              className="shh-visual-frame"
              onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setCursorPos(null)}
              onClick={() => setShowSource((v) => !v)}
            >
              {!photoFailed ? (
                <img
                  src={PROFILE.photoUrl}
                  alt={PROFILE.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <ProjectVisual variant="hero" />
              )}

              <button
                type="button"
                className={`shh-source-toggle${showSource ? ' is-active' : ''}`}
                aria-pressed={showSource}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSource((v) => !v);
                }}
              >
                <Code2 size={14} />
                <span>{showSource ? 'Hide source' : 'View source'}</span>
              </button>

              {showSource && (
                <div className="shh-source-overlay">
                  <code>
                    <span className="shh-source-hl">// adithya-ks.profile.ts</span>
                    {'\n\n'}
                    {HERO_SOURCE}
                  </code>
                </div>
              )}

              <div className="shh-commit-card">
                <div className="shh-commit-meta">
                  <GitCommitHorizontal size={14} color="var(--lime)" />
                  <span>main · adithyaks2222-ops</span>
                </div>
                <div className="shh-commit-msg">
                  feat(builds): CAPX, PhishEye, JARVX, StarkForge &amp; CodeBurner
                </div>
              </div>
            </div>

            <div className="shh-caption">
              <span>Click or toggle to inspect source</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>
      </div>

      {cursorPos && (
        <div
          className="shh-cursor-pill"
          style={{ left: cursorPos.x, top: cursorPos.y }}
          aria-hidden="true"
        >
          {showSource ? 'view frame' : 'decompile'}
        </div>
      )}
    </section>
  );
}
