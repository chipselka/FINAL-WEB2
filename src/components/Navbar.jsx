import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/bouquets', label: 'Bouquets' },
    { to: '/subscription', label: 'Subscription' },
    { to: '/builder', label: 'Build Your Bouquet' },
  ];

  return (
    <>
      <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <Link to="/" className="navbar__logo">LALI</Link>

        <nav className="navbar__nav">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/builder" className="btn btn--primary navbar__cta">
            Open Builder
          </Link>
        </nav>

        <button
          className="navbar__toggle"
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span style={{ transform: mobileOpen ? 'rotate(45deg) translate(4.5px, 4.5px)' : undefined }} />
          <span style={{ opacity: mobileOpen ? 0 : 1 }} />
          <span style={{ transform: mobileOpen ? 'rotate(-45deg) translate(4.5px, -4.5px)' : undefined }} />
        </button>
      </header>

      <nav className={`navbar__mobile${mobileOpen ? ' open' : ''}`}>
        {links.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        <Link to="/builder" className="btn btn--primary" style={{ marginTop: '0.5rem' }} onClick={() => setMobileOpen(false)}>
          Open 3D Builder
        </Link>
      </nav>
    </>
  );
}
