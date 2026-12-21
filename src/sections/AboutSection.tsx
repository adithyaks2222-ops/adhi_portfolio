import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisual';

export function AboutSection() {
  return (
    <section className="sh-pad" id="about">
      <div className="sh-wrap">
        <div className="sh-eyebrow" style={{ marginBottom: 20 }}>
          // About
        </div>

        <div className="shab-grid">
          <h2 className="shab-statement">
            Software is only half the craft; understanding how systems fail, scale, and defend
            themselves{' '}
            <span>is what turns code into reliable engineering.</span>
          </h2>

          <div className="shab-photo-wrap">
            <div className="shab-photo">
              <ProjectVisual variant="desk" />
            </div>
            <div className="sh-eyebrow" style={{ fontSize: 12 }}>
              &mdash; {PROFILE.name} · {PROFILE.location}
            </div>
          </div>
        </div>

        <div className="shab-now">
          {PROFILE.now.map((item) => (
            <div key={item.label}>
              <div className="shab-now-label">{item.label}</div>
              <div className="shab-now-val">{item.value}</div>
            </div>
          ))}
        </div>

        <div className="shab-foot">
          <span className="sh-eyebrow">DiST Angamaly · Integrated MCA</span>
          <Link to="/about" className="sh-link-arrow">
            <span>03 More about me</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
