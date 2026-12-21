import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WRITING_POSTS } from '../data/portfolio';
import { SectionHeader } from '../components/Common';
import { ProjectVisual } from '../components/ProjectVisual';

export function WritingSection() {
  const [latest, ...earlier] = WRITING_POSTS;

  return (
    <section className="sh-pad" id="writing">
      <div className="sh-wrap">
        <SectionHeader
          eyebrow="// Writing & study notes"
          title="Notes from the build."
          linkLabel={`0${WRITING_POSTS.length} All notes`}
          linkTo="/writing"
        />

        <div className="shwr-grid">
          <Link to={`/writing/${latest.slug}`} className="sh-plate shwr-featured">
            <div className="shlb-media" style={{ height: 260 }}>
              <span className="sh-pill-lime shwk-card-badge">Latest</span>
              <ProjectVisual variant="phisheye" label={latest.category} />
            </div>

            <div style={{ padding: '8px 14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="sh-chip">{latest.category}</span>
                <span className="sh-eyebrow" style={{ fontSize: 12 }}>
                  {latest.date} · {latest.readTime}
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em' }}>
                {latest.title}
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.6 }}>
                {latest.summary}
              </p>
            </div>
          </Link>

          <div className="shwr-list">
            <div className="sh-eyebrow" style={{ marginBottom: 8 }}>
              // Earlier notes
            </div>
            {earlier.map((post) => (
              <Link key={post.slug} to={`/writing/${post.slug}`} className="shwr-item">
                <div>
                  <div className="sh-eyebrow" style={{ fontSize: 11.5 }}>
                    {post.category} · {post.date} · {post.readTime}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 600, marginTop: 6 }}>
                    {post.title}
                  </div>
                </div>
                <ArrowRight size={18} color="var(--lime)" style={{ flexShrink: 0 }} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
