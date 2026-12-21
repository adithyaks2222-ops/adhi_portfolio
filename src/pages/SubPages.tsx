import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  FULL_STACK_GROUPS,
  LAB_ITEMS,
  PROFILE,
  SERVICES,
  WRITING_POSTS,
} from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisual';
import { StartProject } from '../components/StartProject';
import { ExperienceSection } from '../sections/ExperienceSection';
import { StackSection } from '../sections/StackSection';
import { FaqSection } from '../sections/FaqSection';
import { ReviewsSection } from '../sections/ReviewsSection';

export function ServicesPage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Services</span>
          </div>
          <h1 className="sh-h1">
            Engineering &amp; security <span style={{ color: 'var(--lime)' }}>capabilities.</span>
          </h1>
          <p className="shh-sub" style={{ marginTop: 20 }}>
            Core technical areas across full-stack development, backend databases, network security, and automation.
          </p>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-grid-2">
            {SERVICES.map((svc) => (
              <article key={svc.slug} className="sh-plate" style={{ padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
                <div>
                  <div className="sh-eyebrow" style={{ color: 'var(--lime)' }}>
                    {svc.index} · {svc.scopeLabel}
                  </div>
                  <h2 className="sh-h3" style={{ fontSize: 32, marginTop: 12 }}>
                    {svc.title}
                  </h2>
                  <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.65, marginTop: 12 }}>
                    {svc.summary}
                  </p>
                  <div className="shsv-includes">
                    {svc.includes.map((inc) => (
                      <div key={inc} className="shsv-inc-item">
                        <Check size={15} color="var(--lime)" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <Link to={`/services/${svc.slug}`} className="sh-link-arrow">
                    <span>Open capability</span>
                    <ArrowRight size={15} />
                  </Link>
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

export function ServiceDetailPage() {
  const { slug } = useParams();
  const svc = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];

  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <Link to="/services">Services</Link> / <span>{svc.title}</span>
          </div>
          <div className="sh-eyebrow" style={{ color: 'var(--lime)', marginBottom: 14 }}>
            // {svc.index} · {svc.scopeLabel}
          </div>
          <h1 className="sh-h1">{svc.title}</h1>
          <p className="shh-sub" style={{ marginTop: 20 }}>
            {svc.summary}
          </p>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-case-body">
            <div className="sh-eyebrow">Overview</div>
            <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75 }}>{svc.details}</p>
          </div>
          <div className="sh-case-body" style={{ borderBottom: 'none' }}>
            <div className="sh-eyebrow">Included</div>
            <div className="shsv-includes" style={{ marginTop: 0 }}>
              {svc.includes.map((inc) => (
                <div key={inc} className="shsv-inc-item">
                  <Check size={16} color="var(--lime)" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StartProject />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>About</span>
          </div>
          <div className="sh-eyebrow" style={{ marginBottom: 14 }}>
            // {PROFILE.positioning}
          </div>
          <h1 className="sh-h1">{PROFILE.name}</h1>
          <p className="shh-sub" style={{ marginTop: 20 }}>
            Pursuing {PROFILE.degree} at {PROFILE.institution}, expected graduation {PROFILE.graduationYear}.
          </p>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="shab-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 className="sh-h3">Building at the intersection of software engineering and cybersecurity.</h2>
              <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75 }}>
                My academic path combines foundational systems programming (C, C++, Java) with modern web and backend
                engineering (Python, Flask, React, Node.js, ASP.NET) and hands-on security practice (Linux, Kali Linux,
                Wireshark, Digital Forensics).
              </p>
              <div className="shwk-tags" style={{ marginTop: 8 }}>
                {PROFILE.interests.map((interest) => (
                  <span key={interest} className="sh-chip">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="shab-photo-wrap">
              <div className="shab-photo">
                <ProjectVisual variant="desk" />
              </div>
              <div className="sh-eyebrow" style={{ fontSize: 12 }}>
                &mdash; {PROFILE.location}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExperienceSection />
      <StartProject />
    </>
  );
}

export function LabPage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Lab</span>
          </div>
          <h1 className="sh-h1">
            Experiments &amp; <span style={{ color: 'var(--lime)' }}>tooling.</span>
          </h1>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-grid-3">
            {LAB_ITEMS.map((item) => (
              <article key={item.slug} className="sh-plate" style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="shlb-media">
                  <span className="sh-pill-lime shwk-card-badge">{item.tag}</span>
                  <ProjectVisual variant={item.visualVariant} label={item.title} />
                </div>
                <div style={{ padding: '6px 10px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>{item.title}</h2>
                  <p style={{ color: 'var(--muted)', fontSize: 13.5, lineHeight: 1.55 }}>{item.summary}</p>
                  <Link to={`/lab/${item.slug}`} className="sh-link-arrow" style={{ marginTop: 4 }}>
                    <span>Open</span>
                    <ArrowRight size={14} />
                  </Link>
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

export function LabDetailPage() {
  const { slug } = useParams();
  const item = LAB_ITEMS.find((l) => l.slug === slug) ?? LAB_ITEMS[0];

  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <Link to="/lab">Lab</Link> / <span>{item.title}</span>
          </div>
          <div className="sh-eyebrow" style={{ color: 'var(--lime)', marginBottom: 12 }}>
            // {item.kind} · {item.meta}
          </div>
          <h1 className="sh-h1">{item.title}</h1>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-plate" style={{ padding: 10, marginBottom: 36 }}>
            <div style={{ borderRadius: 9, overflow: 'hidden', maxHeight: 460 }}>
              <ProjectVisual variant={item.visualVariant} label={item.title} />
            </div>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75, maxWidth: 740 }}>
            {item.notes}
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <a href={item.repoUrl} target="_blank" rel="noopener noreferrer" className="sh-btn-sm">
              GitHub Repository &#8599;
            </a>
            {item.demoUrl && (
              <a href={item.demoUrl} target="_blank" rel="noopener noreferrer" className="sh-btn-sm">
                Live Demo &#8599;
              </a>
            )}
          </div>
        </div>
      </section>

      <StartProject />
    </>
  );
}

export function WritingPage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Writing</span>
          </div>
          <h1 className="sh-h1">
            Notes from the <span style={{ color: 'var(--lime)' }}>build.</span>
          </h1>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-grid-2">
            {WRITING_POSTS.map((post) => (
              <Link key={post.slug} to={`/writing/${post.slug}`} className="sh-plate" style={{ padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <div className="sh-eyebrow" style={{ fontSize: 12 }}>
                    {post.category} · {post.date} · {post.readTime}
                  </div>
                  <h2 className="sh-h3" style={{ fontSize: 28, marginTop: 12 }}>
                    {post.title}
                  </h2>
                  <p style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.6, marginTop: 10 }}>
                    {post.summary}
                  </p>
                </div>
                <span className="sh-link-arrow">
                  <span>Read note</span>
                  <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function WritingDetailPage() {
  const { slug } = useParams();
  const post = WRITING_POSTS.find((p) => p.slug === slug) ?? WRITING_POSTS[0];

  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <Link to="/writing">Writing</Link> / <span>{post.title}</span>
          </div>
          <div className="sh-eyebrow" style={{ marginBottom: 14 }}>
            {post.category} · {post.date} · {post.readTime}
          </div>
          <h1 className="sh-h1" style={{ fontSize: 'clamp(32px, 4.4vw, 62px)' }}>
            {post.title}
          </h1>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap" style={{ maxWidth: 780, marginLeft: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {post.body.map((para, idx) => (
              <p key={idx} style={{ color: 'var(--muted)', fontSize: 16.5, lineHeight: 1.8 }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ResumePage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Resume</span>
          </div>
          <div className="sh-eyebrow" style={{ marginBottom: 14 }}>
            // Curriculum Vitae
          </div>
          <h1 className="sh-h1">{PROFILE.name}</h1>
          <p className="shh-sub" style={{ marginTop: 16 }}>
            {PROFILE.positioning}
          </p>
        </div>
      </section>

      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-case-body">
            <div className="sh-eyebrow">Education</div>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 600 }}>
                {PROFILE.degree}
              </h2>
              <p style={{ color: 'var(--muted)', marginTop: 6 }}>
                {PROFILE.institution} · Expected Graduation: {PROFILE.graduationYear}
              </p>
            </div>
          </div>

          <div className="sh-case-body">
            <div className="sh-eyebrow">Technical Skills</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {FULL_STACK_GROUPS.map((g) => (
                <div key={g.title}>
                  <div className="sh-eyebrow" style={{ color: 'var(--fg)', marginBottom: 8 }}>
                    {g.title}
                  </div>
                  <div className="shwk-tags">
                    {g.items.map((item) => (
                      <span key={item} className="sh-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sh-case-body">
            <div className="sh-eyebrow">Certifications</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {PROFILE.certifications.map((c) => (
                <div key={c.id} className="sh-plate" style={{ padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{c.provider}</div>
                    <div style={{ color: 'var(--muted)', fontSize: 13.5, marginTop: 4 }}>{c.role} · {c.quote}</div>
                  </div>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="sh-btn-sm">
                      Verify &#8599;
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="sh-case-body" style={{ borderBottom: 'none' }}>
            <div className="sh-eyebrow">Leadership &amp; Activities</div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>
                President — Rotaract Club of De Paul Institute of Science and Technology (2026–2027)
              </h3>
              <p style={{ color: 'var(--muted)', marginTop: 6 }}>
                Leading student initiatives, team coordination, and collegiate technology &amp; community service activities (extracurricular leadership, not corporate employment).
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function StackPage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Stack</span>
          </div>
          <h1 className="sh-h1">
            Full technical <span style={{ color: 'var(--lime)' }}>stack.</span>
          </h1>
        </div>
      </section>

      <StackSection />

      <section className="sh-pad" style={{ paddingTop: 0 }}>
        <div className="sh-wrap">
          <div className="sh-grid-2">
            {FULL_STACK_GROUPS.map((group) => (
              <div key={group.title} className="sh-plate" style={{ padding: 24 }}>
                <div className="sh-eyebrow" style={{ color: 'var(--lime)', marginBottom: 14 }}>
                  {group.title}
                </div>
                <div className="shwk-tags">
                  {group.items.map((item) => (
                    <span key={item} className="sh-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqPage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>FAQ</span>
          </div>
          <h1 className="sh-h1">Questions &amp; answers.</h1>
        </div>
      </section>
      <FaqSection />
    </>
  );
}

export function NowPage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Now</span>
          </div>
          <h1 className="sh-h1">What I am focused on now.</h1>
        </div>
      </section>
      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-grid-2">
            {PROFILE.now.map((n) => (
              <div key={n.label} className="sh-plate" style={{ padding: 24 }}>
                <div className="sh-eyebrow" style={{ color: 'var(--lime)' }}>{n.label}</div>
                <div style={{ fontSize: 18, fontWeight: 600, marginTop: 10 }}>{n.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function UsesPage() {
  const tools = [
    { cat: 'Editors & IDEs', items: ['VS Code', 'Visual Studio'] },
    { cat: 'Version Control', items: ['Git', 'GitHub'] },
    { cat: 'Operating Systems & VMs', items: ['Linux', 'Kali Linux', 'VMware'] },
    { cat: 'Network & Security', items: ['Wireshark', 'Networking fundamentals', 'Digital Forensics'] },
  ];
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Uses</span>
          </div>
          <h1 className="sh-h1">Tools &amp; environment.</h1>
        </div>
      </section>
      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-grid-2">
            {tools.map((t) => (
              <div key={t.cat} className="sh-plate" style={{ padding: 24 }}>
                <div className="sh-eyebrow" style={{ color: 'var(--lime)', marginBottom: 14 }}>{t.cat}</div>
                <div className="shwk-tags">
                  {t.items.map((i) => (
                    <span key={i} className="sh-chip">{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ProcessPage() {
  const steps = [
    { num: '01', title: 'Understand the problem', desc: 'Clarify system requirements, constraints, and security boundaries before writing code.' },
    { num: '02', title: 'Design data & architecture', desc: 'Model relational or document schemas and clean API/module boundaries.' },
    { num: '03', title: 'Implement & verify', desc: 'Build modularly with Git version control, testing edge cases and network/security behavior.' },
    { num: '04', title: 'Document clearly', desc: 'Maintain readable code, setup steps, and honest technical notes.' },
  ];
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Process</span>
          </div>
          <h1 className="sh-h1">How I build.</h1>
        </div>
      </section>
      <section className="sh-pad">
        <div className="sh-wrap">
          <div className="sh-grid-2">
            {steps.map((s) => (
              <div key={s.num} className="sh-plate" style={{ padding: 28 }}>
                <div className="sh-eyebrow" style={{ color: 'var(--lime)' }}>{s.num}</div>
                <h2 className="sh-h3" style={{ fontSize: 28, marginTop: 10 }}>{s.title}</h2>
                <p style={{ color: 'var(--muted)', marginTop: 10, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ReviewsPage() {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>Credentials</span>
          </div>
          <h1 className="sh-h1">Verified credentials.</h1>
        </div>
      </section>
      <ReviewsSection />
    </>
  );
}

export function LegalPage({ title }: { title: string }) {
  return (
    <>
      <section className="sh-page-hero">
        <div className="sh-wrap">
          <div className="sh-breadcrumb">
            <Link to="/">~</Link> / <span>{title}</span>
          </div>
          <h1 className="sh-h1">{title}</h1>
        </div>
      </section>
      <section className="sh-pad">
        <div className="sh-wrap" style={{ maxWidth: 740, marginLeft: 0 }}>
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75 }}>
            This personal portfolio belongs to {PROFILE.name}. No third-party tracking cookies or analytics
            beacons are used by default. Contact form drafts remain in your browser unless you choose to
            send an email directly to {PROFILE.email}.
          </p>
        </div>
      </section>
    </>
  );
}
