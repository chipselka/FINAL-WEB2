import { Link } from 'react-router-dom';

export default function Footer() {
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/bouquets', label: 'Bouquets' },
    { to: '/subscription', label: 'Subscription' },
    { to: '/builder', label: 'Build Your Bouquet' },
  ];

  const infoLinks = [
    { label: 'About the Atelier' },
    { label: 'Our Process' },
    { label: 'Seasonal Flowers' },
    { label: 'Gift Cards' },
  ];

  const supportLinks = [
    { label: 'FAQ' },
    { label: 'Delivery Info' },
    { label: 'Returns' },
    { label: 'Contact Us' },
  ];

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <div className="footer__logo">LALI</div>
          <p className="footer__tagline">"Arrange your own story."</p>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,248,242,0.45)', fontWeight: 300, lineHeight: 1.7, marginBottom: '1.5rem' }}>
            A modern floral atelier where bouquets<br />are personal compositions.
          </p>
          <div className="footer__socials">
            <a href="#" className="footer__social-link" aria-label="Instagram">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#" className="footer__social-link" aria-label="Pinterest">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.852 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.476 1.806 1.771 0 3.135-1.869 3.135-4.563 0-2.385-1.716-4.052-4.164-4.052-2.834 0-4.496 2.124-4.496 4.319 0 .855.329 1.771.74 2.272.08.098.092.184.068.284-.075.313-.242.995-.275 1.134-.044.183-.146.222-.337.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
              </svg>
            </a>
            <a href="mailto:hello@lali.studio" className="footer__social-link" aria-label="Email">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 7 10 7 10-7" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <div className="footer__col-title">Navigate</div>
          <ul className="footer__links">
            {navLinks.map(l => (
              <li key={l.to}>
                <Link to={l.to} className="footer__link">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer__col-title">Atelier</div>
          <ul className="footer__links">
            {infoLinks.map(l => (
              <li key={l.label}>
                <a href="#" className="footer__link">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer__col-title">Support</div>
          <ul className="footer__links">
            {supportLinks.map(l => (
              <li key={l.label}>
                <a href="#" className="footer__link">{l.label}</a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '1.5rem' }}>
            <div className="footer__col-title" style={{ marginBottom: '0.5rem' }}>Contact</div>
            <a href="mailto:hello@lali.studio" className="footer__link">hello@lali.studio</a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2026 LALI Floral Atelier. All rights reserved.</span>
        <span>Crafted with care.</span>
      </div>
    </footer>
  );
}
