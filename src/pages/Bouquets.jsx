import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BOUQUETS } from '../data/bouquets';
import { useInView } from '../hooks/useInView';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'romantic', label: 'Romantic' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'bold', label: 'Bold' },
  { id: 'seasonal', label: 'Seasonal' },
  { id: 'burgundy', label: 'Burgundy' },
  { id: 'cream', label: 'Cream' },
  { id: 'gift', label: 'Gift' },
  { id: 'home-decor', label: 'Home Decor' },
  { id: 'celebration', label: 'Celebration' },
];

function BouquetModal({ bouquet, onClose }) {
  if (!bouquet) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <img className="modal__img" src={bouquet.img} alt={bouquet.name} />
        <div className="modal__body">
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
          <div className="modal__mood label">{bouquet.mood}</div>
          <h2 className="modal__name">{bouquet.name}</h2>
          <p className="modal__desc">{bouquet.description}</p>
          <div className="modal__flowers">
            {bouquet.flowers.map(f => (
              <span key={f} className="modal__flower-tag">{f}</span>
            ))}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.4)', marginBottom: '0.5rem' }}>
              Size Options
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['Small', 'Medium', 'Large'].map(s => (
                <button key={s} style={{
                  padding: '0.35rem 0.85rem',
                  borderRadius: '50px',
                  border: '1.5px solid rgba(90,15,28,0.2)',
                  fontSize: '0.78rem',
                  background: 'transparent',
                  cursor: 'pointer',
                  color: '#5a4a4a',
                  fontFamily: 'var(--font-sans)',
                }}>{s}</button>
              ))}
            </div>
          </div>
          <div className="modal__footer">
            <span className="modal__price">${bouquet.price}</span>
            <button className="btn btn--primary" style={{ fontSize: '0.78rem', padding: '0.7rem 1.4rem' }}>
              Order Bouquet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PageHero() {
  const [ref, inView] = useInView();
  return (
    <div className="page-hero container">
      <div className={`reveal${inView ? ' visible' : ''}`} ref={ref}>
        <span className="label page-hero__label">Our Collection</span>
        <h1 className="headline" style={{ marginTop: '0.75rem' }}>Signature Bouquets</h1>
        <p style={{ marginTop: '0.75rem' }}>Signature arrangements for every mood.</p>
      </div>
    </div>
  );
}

export default function Bouquets() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedBouquet, setSelectedBouquet] = useState(null);
  const [sort, setSort] = useState('default');

  const filtered = BOUQUETS
    .filter(b => activeFilter === 'all' || b.filters.includes(activeFilter))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      return 0;
    });

  return (
    <>
      <PageHero />

      <div className="line-divider" />

      <section className="bouquets-page section">
        <div className="container">

          {/* Filter Bar */}
          <div className="filters-bar">
            <span className="filter-label">Filter:</span>
            {FILTERS.map(f => (
              <button
                key={f.id}
                className={`filter-btn${activeFilter === f.id ? ' active' : ''}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="filter-label">Sort:</span>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                style={{
                  padding: '0.45rem 0.85rem',
                  border: '1px solid rgba(90,15,28,0.2)',
                  borderRadius: '50px',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-sans)',
                  background: 'transparent',
                  color: '#5a4a4a',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'rgba(26,26,26,0.35)' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                No bouquets found for this filter.
              </p>
            </div>
          ) : (
            <div className="bouquets-grid">
              {filtered.map((b, i) => (
                <BouquetGridCard
                  key={b.id}
                  bouquet={b}
                  delay={i % 3 + 1}
                  onOpen={() => setSelectedBouquet(b)}
                />
              ))}
            </div>
          )}

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: '4rem', padding: '3rem', background: 'var(--blush)', borderRadius: 'var(--radius-xl)' }}>
            <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>Can't find what you're looking for?</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '1rem' }}>
              Build your own composition.
            </h3>
            <p className="body-text" style={{ marginBottom: '1.5rem', maxWidth: 400, margin: '0 auto 1.5rem' }}>
              Use our 3D bouquet builder to create a completely custom arrangement from scratch.
            </p>
            <Link to="/builder" className="btn btn--primary">Open 3D Builder</Link>
          </div>

        </div>
      </section>

      {selectedBouquet && (
        <BouquetModal bouquet={selectedBouquet} onClose={() => setSelectedBouquet(null)} />
      )}
    </>
  );
}

function BouquetGridCard({ bouquet, delay, onOpen }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`bouquet-card reveal reveal-delay-${delay}${inView ? ' visible' : ''}`}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onOpen()}
    >
      <div className="bouquet-card__img-wrap">
        <img src={bouquet.img} alt={bouquet.name} loading="lazy" />
      </div>
      <div className="bouquet-card__body">
        <div className="bouquet-card__mood">{bouquet.mood}</div>
        <h3 className="bouquet-card__name">{bouquet.name}</h3>
        <p className="bouquet-card__desc">{bouquet.description}</p>
        <div className="bouquet-card__footer">
          <span className="bouquet-card__price">${bouquet.price}</span>
          <button className="btn btn--outline" style={{ padding: '0.5rem 1.1rem', fontSize: '0.72rem' }}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
