import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisual';
import { StartProject } from '../components/StartProject';

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Software',
  'Security',
  'Tooling',
  'Experiment',
];

export function WorkPage() {
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Work</span>
          </div>
          <h1 className="sh-h1">
            Eight builds, <span style={{ color: 'var(--lime)' }}>verified in code.</span>
          </h1>
          <div className="shh-metrics" style={{ maxWidth: 680, marginTop: 36 }}>
            <div>
              <div className="shh-metric-val">0{PROJECTS.length}</div>
              <div className="shh-metric-lbl">Portfolio projects</div>
            </div>
            <div>
              <div className="shh-metric-val">04</div>
              <div className="shh-metric-lbl">Categories</div>
            </div>
            <div>
              <div className="shh-metric-val">IMCA</div>
              <div className="shh-metric-lbl">DiST Angamaly</div>
            </div>
          </div>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-filter-bar" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`sh-filter-btn${filter === cat ? ' is-active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat} {count}
                </button>
              );
            })}
          </div>

          <div className="sh-grid-2">
            {filtered.map((project) => (
              <article key={project.slug} className="sh-plate" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="shlb-media" style={{ height: 280 }}>
                  <span className="sh-pill-lime shwk-card-badge">{project.badge}</span>
                  <ProjectVisual variant={project.visualVariant} label={project.title} />
                </div>

                <div style={{ padding: '8px 16px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="sh-eyebrow" style={{ fontSize: 12 }}>
                    {project.index} · {project.context} · {project.year}
                  </div>
                  <h2 className="sh-h3" style={{ fontSize: 32 }}>
                    {project.title}
                  </h2>
                  <p style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.6 }}>
                    {project.summary}
                  </p>
                  <div className="shwk-tags">
                    {project.tags.map((t) => (
                      <span key={t} className="sh-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <Link to={`/work/${project.slug}`} className="sh-link-arrow">
                      <span>Open case</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StartProject />
    </>
  );
}
