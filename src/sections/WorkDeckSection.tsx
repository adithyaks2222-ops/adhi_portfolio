import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/portfolio';
import { SectionHeader } from '../components/Common';
import { ProjectVisual } from '../components/ProjectVisual';

gsap.registerPlugin(ScrollTrigger);

export function WorkDeckSection() {
  const deckRef = useRef<HTMLElement>(null);
  const featured = PROJECTS.filter((p) => p.featuredInDeck);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !deckRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.shwk-card').forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, deckRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="sh-pad" id="work" ref={deckRef}>
      <div className="sh-wrap">
        <SectionHeader
          eyebrow="// Selected work"
          title="Five candidates, structured to ship."
          linkLabel={`0${PROJECTS.length} All projects`}
          linkTo="/work"
        />

        <div className="shwk-deck">
          {featured.map((project, idx) => (
            <div
              key={project.slug}
              className="shwk-card-sticky"
              style={{ zIndex: idx + 1 }}
            >
              <article className="sh-plate shwk-card">
                <div className="shwk-card-left">
                  <div>
                    <div className="shwk-card-top">
                      <span>
                        {project.index} of 0{featured.length}
                      </span>
                      <span>
                        {project.context} · {project.year}
                      </span>
                    </div>

                    <h3 className="sh-h3" style={{ marginTop: 18 }}>
                      {project.title}
                    </h3>
                    <p className="shwk-card-summary">{project.summary}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="shwk-metric-box">
                      <div className="shwk-metric-shift">
                        <span className="shwk-metric-before">{project.metricBefore}</span>
                        <span style={{ color: 'var(--muted)' }}>&rarr;</span>
                        <span className="shwk-metric-after">{project.metricAfter}</span>
                      </div>
                      <span className="sh-eyebrow" style={{ fontSize: 11.5 }}>
                        {project.metricLabel}
                      </span>
                    </div>

                    <div className="shwk-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="sh-chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div>
                      <Link to={`/work/${project.slug}`} className="sh-link-arrow">
                        <span>Open case</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="shwk-card-media">
                  <span className="sh-pill-lime shwk-card-badge">{project.badge}</span>
                  <ProjectVisual variant={project.visualVariant} label={project.title} />
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
