import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MaskedHeading from './MaskedHeading';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr('--:--');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="sh-footer">
      <div className="sh-wrap">
        <div className="sh-footer-top">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600 }}>
              {PROFILE.roleShort}, {PROFILE.location}
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--lime)' }}
            >
              {PROFILE.email}
            </a>
            <div className="sh-status-pill" style={{ marginTop: 6 }}>
              <span className="sh-status-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>
          </div>

          <div>
            <div className="sh-footer-col-title">// Site</div>
            <div className="sh-footer-links">
              <Link to="/">Home</Link>
              <Link to="/work">Work</Link>
              <Link to="/services">Services</Link>
              <Link to="/lab">Lab</Link>
              <Link to="/writing">Writing</Link>
            </div>
          </div>

          <div>
            <div className="sh-footer-col-title">// About</div>
            <div className="sh-footer-links">
              <Link to="/about">About</Link>
              <Link to="/stack">Stack</Link>
              <Link to="/process">Process</Link>
              <Link to="/resume">Resume</Link>
              <Link to="/reviews">Credentials</Link>
            </div>
          </div>

          <div>
            <div className="sh-footer-col-title">// More</div>
            <div className="sh-footer-links">
              <Link to="/now">Now</Link>
              <Link to="/uses">Uses</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/privacy">Privacy</Link>
            </div>
          </div>

          <div>
            <div className="sh-footer-col-title">// Elsewhere</div>
            <div className="sh-footer-links">
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                GitHub <ArrowUpRight size={13} />
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <Link to="/terms">Terms</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
        </div>

        <div className="sh-footer-meta">
          <span>
            Local time, Angamaly {timeStr} IST
          </span>
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; GSAP.
          </span>
        </div>

        <div className="sh-footer-wordmark" aria-hidden="true">
          <MaskedHeading
            text={PROFILE.wordmark}
            tag="div"
            mediaType="image"
            src={`${import.meta.env.BASE_URL}lab/wordmark-fill.svg`}
            fillScale={1.3}
            parallax={72}
            reveal="fade"
            trigger="view"
            spotlight
            spotlightRadius={180}
            outline
            outlineColor="rgba(241, 242, 236, 0.28)"
            stagger={0.18}
            drift={56}
            saturation={2}
            lineHeight={1.05}
            textScale={0.145}
            tracking={-0.055}
            weight={700}
            tint="#84cc16"
          />
        </div>
      </div>
    </footer>
  );
}
