import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisual';
import { StartProject } from '../components/StartProject';

export function WorkDetailPage() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[idx] ?? PROJECTS[0];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <Link to="/work">Work</Link> / <span>{project.title}</span>
          </div>

          <div className="sh-eyebrow" style={{ marginBottom: 14 }}>
            // Case study
          </div>
          <h1 className="sh-h1">{project.title}</h1>

          <div className="sh-plate sh-case-meta-plate">
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
              <div className="sh-eyebrow">{project.metricLabel}</div>
              <div className="shwk-metric-shift" style={{ fontSize: 28 }}>
                <span className="shwk-metric-before">{project.metricBefore}</span>
                <span style={{ color: 'var(--muted)' }}>&rarr;</span>
                <span className="shwk-metric-after">{project.metricAfter}</span>
              </div>
            </div>

            <div className="sh-case-kv-grid">
              <div>
                <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>Context</div>
                <div style={{ marginTop: 4, fontWeight: 600 }}>{project.context}</div>
              </div>
              <div>
                <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>Status</div>
                <div style={{ marginTop: 4, fontWeight: 600 }}>{project.year}</div>
              </div>
              <div>
                <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>Role</div>
                <div style={{ marginTop: 4, fontWeight: 600 }}>{project.role}</div>
              </div>
              <div>
                <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>Kind</div>
                <div style={{ marginTop: 4, fontWeight: 600 }}>{project.category}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-plate" style={{ padding: 10, marginBottom: 48 }}>
            <div style={{ borderRadius: 9, overflow: 'hidden', maxHeight: 520 }}>
              <ProjectVisual variant={project.visualVariant} label={project.title} />
            </div>
          </div>

          <div className="sh-case-body">
            <div className="sh-eyebrow">01 The problem</div>
            <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75 }}>{project.problem}</p>
          </div>

          <div className="sh-case-body">
            <div className="sh-eyebrow">02 The approach</div>
            <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75 }}>{project.approach}</p>
          </div>

          <div className="sh-case-body">
            <div className="sh-eyebrow">03 The result</div>
            <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75 }}>{project.result}</p>
          </div>

          <div className="sh-case-body" style={{ borderBottom: 'none' }}>
            <div className="sh-eyebrow">Built with &amp; Links</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="shwk-tags">
                {project.tags.map((t) => (
                  <span key={t} className="sh-chip">
                    {t}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="sh-btn-sm">
                  GitHub Repository &#8599;
                </a>
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="sh-btn-sm">
                    Live Demo &#8599;
                  </a>
                )}
              </div>
            </div>
          </div>

          <Link
            to={`/work/${nextProject.slug}`}
            className="sh-plate"
            style={{
              marginTop: 40,
              padding: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <div className="sh-eyebrow">Next case</div>
              <div className="sh-h3" style={{ marginTop: 6 }}>
                {nextProject.title}
              </div>
            </div>
            <ArrowRight size={22} color="var(--lime)" />
          </Link>
        </div>
      </section>

      <StartProject />
    </>
  );
}
