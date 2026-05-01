import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { BOUQUETS, OCCASIONS } from '../data/bouquets';

/* ---- tiny helpers ---- */
function Reveal({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal${inView ? ' visible' : ''} reveal-delay-${delay} ${className}`}
    >
      {children}
    </div>
  );
}

/* ---- Hero ---- */
function Hero() {
  return (
    <section className="hero">
      <div className="hero__left">
        <span className="hero__label" style={{ animation: 'fadeInUp 0.8s ease 0.1s both' }}>
          Floral Atelier
        </span>
        <h1 className="hero__title" style={{ animation: 'fadeInUp 0.8s ease 0.25s both' }}>
          Arrange your<br /><em>own story.</em>
        </h1>
        <p className="hero__sub" style={{ animation: 'fadeInUp 0.8s ease 0.4s both' }}>
          Curated bouquets, floral subscriptions, and a 3D bouquet builder
          made for personal moments.
        </p>
        <div className="hero__actions" style={{ animation: 'fadeInUp 0.8s ease 0.55s both' }}>
          <Link to="/builder" className="btn btn--primary">Build Your Bouquet</Link>
          <Link to="/bouquets" className="btn btn--outline">Shop Bouquets</Link>
        </div>

        <div className="hero__scroll-hint">
          <span className="hero__scroll-line" />
          Scroll to explore
        </div>
      </div>

      <div className="hero__right">
        <div className="hero__img-wrap">
          <img
            src="https://loremflickr.com/800/1000/bouquet,roses,arrangement,florist?lock=77"
            alt="LALI signature bouquet"
          />
        </div>
        <div className="hero__float-el hero__float-el--1">✿</div>
        <div className="hero__float-el hero__float-el--2">❀</div>
        <div className="hero__float-el hero__float-el--3">✾</div>
        <div className="hero__overlay-text">Signature Compositions</div>
      </div>
    </section>
  );
}

/* ---- Signature Bouquets ---- */
function SignatureBouquets() {
  const [ref, inView] = useInView();
  return (
    <section className="section bouquets-section">
      <div className="container">
        <div className={`section-header reveal${inView ? ' visible' : ''}`} ref={ref}>
          <span className="label">Our Collection</span>
          <div className="divider" />
          <h2 className="headline">Signature Bouquets</h2>
          <p className="body-text" style={{ marginTop: '0.75rem', maxWidth: 480 }}>
            Ready-made arrangements designed for every kind of moment.
          </p>
        </div>

        <div className="bouquets-grid">
          {BOUQUETS.map((b, i) => (
            <Reveal key={b.id} delay={Math.min(i % 3 + 1, 5)}>
              <BouquetCard bouquet={b} />
            </Reveal>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Reveal>
            <Link to="/bouquets" className="btn btn--outline">View All Bouquets</Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function BouquetCard({ bouquet }) {
  return (
    <div className="bouquet-card">
      <div className="bouquet-card__img-wrap">
        <img src={bouquet.img} alt={bouquet.name} loading="lazy" />
      </div>
      <div className="bouquet-card__body">
        <div className="bouquet-card__mood">{bouquet.mood}</div>
        <h3 className="bouquet-card__name">{bouquet.name}</h3>
        <p className="bouquet-card__desc">{bouquet.description}</p>
        <div className="bouquet-card__footer">
          <span className="bouquet-card__price">${bouquet.price}</span>
          <Link to="/bouquets" className="btn btn--outline" style={{ padding: '0.5rem 1.1rem', fontSize: '0.72rem' }}>
            View Bouquet
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---- Occasions ---- */
function Occasions() {
  const [ref, inView] = useInView();
  return (
    <section className="section occasions-section">
      <div className="container">
        <div className={`section-header reveal${inView ? ' visible' : ''}`} ref={ref}>
          <span className="label">Browse By Feeling</span>
          <div className="divider" />
          <h2 className="headline">Choose by Occasion</h2>
        </div>

        <div className="occasions-grid">
          {OCCASIONS.map((occ, i) => (
            <Reveal key={occ.id} delay={Math.min(i + 1, 5)}>
              <div className="occasion-tile">
                <img className="occasion-tile__img" src={occ.img} alt={occ.name} loading="lazy" />
                <div className="occasion-tile__overlay">
                  <h3 className="occasion-tile__name">{occ.name}</h3>
                  <p className="occasion-tile__desc">{occ.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Subscription ---- */
const PLANS = [
  { months: 3, name: 'Ritual Starter', desc: 'Short and sweet. A seasonal introduction to the LALI experience.', from: 49 },
  { months: 6, name: 'Floral Rhythm', desc: 'A longer arrangement of seasons. For spaces that deserve consistency.', from: 45, featured: true },
  { months: 12, name: 'The Full Year', desc: 'A full year of carefully composed seasonal arrangements delivered to you.', from: 39 },
];

function SubscriptionSection() {
  const [ref, inView] = useInView();
  return (
    <section className="section subscription-section">
      <div className="container">
        <div className={`section-header section-header--centered reveal${inView ? ' visible' : ''}`} ref={ref}>
          <span className="label">Recurring Deliveries</span>
          <div className="divider divider--centered" />
          <h2 className="headline">A floral ritual,<br /><em className="text-burgundy">delivered regularly.</em></h2>
          <p className="body-text" style={{ marginTop: '0.75rem' }}>
            Choose a plan and receive fresh seasonal flowers at your door.
          </p>
        </div>

        <div className="subscription-grid">
          {PLANS.map((p, i) => (
            <Reveal key={p.months} delay={i + 1}>
              <div className={`sub-card${p.featured ? ' sub-card--featured' : ''}`}>
                {p.featured && <div className="sub-card__badge">Most Popular</div>}
                <div className="sub-card__num">{p.months}</div>
                <div className="sub-card__unit">Months</div>
                <h3 className="sub-card__name">{p.name}</h3>
                <p className="sub-card__desc">{p.desc}</p>
                <div className="sub-card__from">
                  <span className="sub-card__price">${p.from}</span>
                  <span className="sub-card__per">/ delivery</span>
                </div>
                <Link
                  to="/subscription"
                  className={`btn ${p.featured ? 'btn--ivory' : 'btn--primary'}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Start Subscription
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- 3D Builder Preview ---- */
function BuilderPreview() {
  const [ref, inView] = useInView();

  const dots = [
    { w: 60, h: 60, top: '20%', left: '25%', op: 0.5 },
    { w: 40, h: 40, top: '45%', left: '60%', op: 0.35 },
    { w: 80, h: 80, top: '60%', left: '40%', op: 0.25 },
    { w: 30, h: 30, top: '30%', left: '70%', op: 0.4 },
    { w: 50, h: 50, top: '70%', left: '20%', op: 0.3 },
  ];

  return (
    <section className="builder-preview">
      <div className="builder-preview__inner">
        <div className={`reveal${inView ? ' visible' : ''}`} ref={ref}>
          <span className="label" style={{ color: 'rgba(255,248,242,0.55)' }}>Interactive Feature</span>
          <div style={{ width: 48, height: 1.5, background: 'rgba(255,248,242,0.3)', margin: '1.25rem 0' }} />
          <h2 className="builder-preview__title">Build it<br /><em>stem by stem.</em></h2>
          <p className="builder-preview__sub">
            Create your own bouquet in a 3D space. Place every flower exactly
            where you want it, rotate your composition, and watch the price update live.
          </p>
          <div className="builder-preview__features">
            {[
              'Drag & drop 10 flower types',
              '360° rotation and zoom',
              'Live price updates',
              'Save & order your design',
            ].map(f => (
              <div key={f} className="builder-preview__feature">{f}</div>
            ))}
          </div>
          <Link to="/builder" className="btn btn--ivory">Open 3D Builder</Link>
        </div>

        <Reveal delay={2}>
          <div className="builder-preview__mockup">
            <div className="builder-mockup__panel">
              <div className="builder-mockup__panel-label">Flowers</div>
              {[...Array(5)].map((_, i) => (
                <div key={i} className="builder-mockup__item" />
              ))}
            </div>
            <div className="builder-mockup__canvas">
              {dots.map((d, i) => (
                <div
                  key={i}
                  className="builder-mockup__flower-dot"
                  style={{
                    width: d.w,
                    height: d.h,
                    top: d.top,
                    left: d.left,
                    opacity: d.op,
                    background: i % 2 === 0 ? 'rgba(255,248,242,0.3)' : 'rgba(232,216,210,0.4)',
                    animation: `float ${4 + i}s ease-in-out infinite ${i * 0.5}s`,
                    position: 'absolute',
                  }}
                />
              ))}
              <span style={{
                fontSize: '0.68rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(255,248,242,0.2)',
                position: 'absolute',
                bottom: '1rem',
                left: '50%',
                transform: 'translateX(-50%)',
              }}>
                3D Canvas
              </span>
            </div>
            <div className="builder-mockup__panel">
              <div className="builder-mockup__panel-label">Summary</div>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="builder-mockup__item" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- Atelier Story ---- */
function AtelierStory() {
  const [ref, inView] = useInView();
  return (
    <section className="section atelier-section">
      <div className="container">
        <div className="atelier-inner">
          <Reveal>
            <div className="atelier-img-wrap">
              <img
                src="https://loremflickr.com/700/875/florist,bouquet,arrangement,hands?lock=99"
                alt="Inside the LALI Atelier"
              />
              <div className="atelier-img-accent" />
            </div>
          </Reveal>

          <div className={`atelier-content reveal${inView ? ' visible' : ''}`} ref={ref}>
            <span className="label">Our Story</span>
            <div className="divider" />
            <h2 className="headline">Inside the<br />LALI Atelier</h2>
            <p>
              We believe flowers are not just decoration — they are personal language.
              Every arrangement we compose at LALI begins with a feeling, a moment,
              or a story that deserves to be told beautifully.
            </p>
            <blockquote>
              "Flowers, arranged around your feeling."
            </blockquote>
            <p>
              Our atelier blends editorial design sensibility with the natural artistry
              of seasonal blooms. Whether it is a quiet weekday delivery or a statement
              piece for a significant occasion — each composition is crafted with intention.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <Link to="/bouquets" className="btn btn--primary">Explore Bouquets</Link>
              <Link to="/subscription" className="btn btn--outline">Our Subscriptions</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Home Page ---- */
export default function Home() {
  return (
    <>
      <Hero />
      <div className="line-divider" />
      <SignatureBouquets />
      <div className="line-divider" />
      <Occasions />
      <div className="line-divider" />
      <SubscriptionSection />
      <div className="line-divider" />
      <BuilderPreview />
      <div className="line-divider" />
      <AtelierStory />
    </>
  );
}
