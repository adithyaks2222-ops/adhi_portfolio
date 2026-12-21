import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const MAIN_NAV = [
  { num: '01', label: 'Work', to: '/work' },
  { num: '02', label: 'Services', to: '/services' },
  { num: '03', label: 'About', to: '/about' },
  { num: '04', label: 'Lab', to: '/lab' },
  { num: '05', label: 'Writing', to: '/writing' },
];

const MORE_PAGES = [
  { label: 'Stack', to: '/stack' },
  { label: 'Uses', to: '/uses' },
  { label: 'Now', to: '/now' },
  { label: 'Process', to: '/process' },
  { label: 'Resume', to: '/resume' },
  { label: 'Credentials', to: '/reviews' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`sh-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="sh-header-inner">
          <Link to="/" className="sh-brand" aria-label={PROFILE.name}>
            <span>{PROFILE.wordmark}</span>
            <span className="sh-brand-cursor" aria-hidden="true" />
          </Link>

          <nav className="sh-nav" aria-label="Main">
            {MAIN_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `sh-nav-link${isActive ? ' is-active' : ''}`}
              >
                <span>{item.num}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="sh-header-right">
            <div className="sh-status-pill">
              <span className="sh-status-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <Link to="/contact" className="sh-btn-sm">
              Get in touch
            </Link>

            <button
              type="button"
              className="sh-menu-btn"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="sh-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <Link to="/" className="sh-brand" onClick={() => setDrawerOpen(false)}>
              <span>{PROFILE.wordmark}</span>
              <span className="sh-brand-cursor" aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="sh-menu-btn"
              style={{ display: 'inline-flex' }}
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="sh-drawer-main">
            <NavLink
              to="/"
              className={({ isActive }) => `sh-drawer-link${isActive ? ' is-active' : ''}`}
            >
              <span>00</span> Home
            </NavLink>
            {MAIN_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `sh-drawer-link${isActive ? ' is-active' : ''}`}
              >
                <span>{item.num}</span> {item.label}
              </NavLink>
            ))}
          </div>

          <div>
            <div className="sh-eyebrow" style={{ marginBottom: 8 }}>
              // More pages
            </div>
            <div className="sh-drawer-more">
              {MORE_PAGES.map((p) => (
                <Link key={p.to} to={p.to}>
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
