import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`sh-loader${done ? ' is-done' : ''}`} aria-hidden={done}>
      <div className="sh-eyebrow" style={{ color: 'var(--fg)' }}>
        {PROFILE.wordmark} <span style={{ color: 'var(--lime)' }}>// init</span>
      </div>
      <div className="sh-loader-bar">
        <div className="sh-loader-fill" />
      </div>
    </div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  linkLabel?: string;
  linkTo?: string;
  lightMode?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  linkLabel,
  linkTo,
  lightMode = false,
}: SectionHeaderProps) {
  return (
    <div className="sh-sec-head">
      <div className="sh-sec-head-left">
        <div className="sh-eyebrow" style={lightMode ? { color: 'rgba(6, 7, 8, 0.72)' } : undefined}>
          {eyebrow}
        </div>
        <h2 className="sh-h2">{title}</h2>
      </div>
      {linkLabel && linkTo && (
        <Link
          to={linkTo}
          className="sh-link-arrow"
          style={lightMode ? { color: 'var(--well)' } : undefined}
        >
          <span>{linkLabel}</span>
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}
