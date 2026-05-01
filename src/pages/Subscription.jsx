import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const PLANS = [
  {
    months: 3,
    name: 'Ritual Starter',
    shortDesc: 'Short and sweet seasonal flowers.',
    fullDesc: 'A beautiful way to begin a floral ritual. Three months of curated seasonal arrangements, delivered at a rhythm that suits your life.',
    pricePerDelivery: { weekly: 49, biweekly: 45, monthly: 40 },
  },
  {
    months: 6,
    name: 'Floral Rhythm',
    shortDesc: 'A longer floral rhythm for your space.',
    fullDesc: 'Six months of seasonal compositions that evolve with the changing palette of nature. The perfect commitment for spaces that deserve consistent beauty.',
    pricePerDelivery: { weekly: 45, biweekly: 42, monthly: 36 },
    featured: true,
  },
  {
    months: 12,
    name: 'The Full Year',
    shortDesc: 'A full year of seasonal arrangements.',
    fullDesc: 'A year-long floral ritual. Twelve months of intentional compositions crafted to reflect every season — and every mood within it.',
    pricePerDelivery: { weekly: 39, biweekly: 36, monthly: 30 },
  },
];

const DELIVERY_FREQ = [
  { id: 'weekly', label: 'Weekly', deliveries: { 3: 12, 6: 24, 12: 48 } },
  { id: 'biweekly', label: 'Bi-Weekly', deliveries: { 3: 6, 6: 12, 12: 24 } },
  { id: 'monthly', label: 'Monthly', deliveries: { 3: 3, 6: 6, 12: 12 } },
];

const STYLES = [
  { id: 'romantic', label: 'Romantic' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'wild', label: 'Wild' },
  { id: 'seasonal', label: 'Seasonal' },
  { id: 'designer', label: "Designer's Choice" },
];

const SIZES = [
  { id: 'small', label: 'Small', mult: 1 },
  { id: 'medium', label: 'Medium', mult: 1.3 },
  { id: 'large', label: 'Large', mult: 1.65 },
];

function PageHero() {
  const [ref, inView] = useInView();
  return (
    <div className={`sub-page__header container reveal${inView ? ' visible' : ''}`} ref={ref}>
      <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>Recurring Delivery</span>
      <h1 className="headline">Your floral ritual.</h1>
      <p className="body-text" style={{ marginTop: '1rem' }}>
        Build a delivery plan that fits your life. Choose your plan, your rhythm,
        and your style — and let fresh seasonal arrangements arrive at your door.
      </p>
    </div>
  );
}

export default function Subscription() {
  const [selectedPlan, setSelectedPlan] = useState(1); // index
  const [freq, setFreq] = useState('biweekly');
  const [style, setStyle] = useState('romantic');
  const [size, setSize] = useState('medium');

  const plan = PLANS[selectedPlan];
  const freqObj = DELIVERY_FREQ.find(f => f.id === freq);
  const sizeObj = SIZES.find(s => s.id === size);
  const pricePerDelivery = Math.round(plan.pricePerDelivery[freq] * sizeObj.mult);
  const totalDeliveries = freqObj.deliveries[plan.months];
  const totalPrice = pricePerDelivery * totalDeliveries;

  return (
    <div className="sub-page">
      <PageHero />

      <div className="line-divider" />

      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '6rem' }}>

        {/* Plan Selection */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="label" style={{ display: 'block', marginBottom: '1.25rem' }}>01 — Choose Your Plan</span>
          <div className="sub-plans-grid">
            {PLANS.map((p, i) => (
              <PlanCard
                key={p.months}
                plan={p}
                selected={selectedPlan === i}
                onSelect={() => setSelectedPlan(i)}
                priceFrom={p.pricePerDelivery.biweekly}
              />
            ))}
          </div>
        </div>

        {/* Customizer */}
        <div className="sub-customizer">
          <h3>Customise Your Ritual</h3>

          <div className="sub-option-group">
            <div className="sub-option-group__label">02 — Delivery Frequency</div>
            <div className="sub-option-group__pills">
              {DELIVERY_FREQ.map(f => (
                <button
                  key={f.id}
                  className={`sub-pill${freq === f.id ? ' active' : ''}`}
                  onClick={() => setFreq(f.id)}
                >
                  {f.label} &mdash; {f.deliveries[plan.months]} deliveries
                </button>
              ))}
            </div>
          </div>

          <div className="sub-option-group">
            <div className="sub-option-group__label">03 — Bouquet Style</div>
            <div className="sub-option-group__pills">
              {STYLES.map(s => (
                <button
                  key={s.id}
                  className={`sub-pill${style === s.id ? ' active' : ''}`}
                  onClick={() => setStyle(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sub-option-group" style={{ marginBottom: 0 }}>
            <div className="sub-option-group__label">04 — Bouquet Size</div>
            <div className="sub-option-group__pills">
              {SIZES.map(s => (
                <button
                  key={s.id}
                  className={`sub-pill${size === s.id ? ' active' : ''}`}
                  onClick={() => setSize(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gift Note */}
        <div style={{ marginBottom: '2.5rem', background: 'var(--ivory)', borderRadius: 'var(--radius-xl)', padding: '2rem' }}>
          <span className="label" style={{ display: 'block', marginBottom: '1.25rem' }}>05 — Optional Gift Note</span>
          <textarea
            placeholder="Write a personal note for the first delivery..."
            rows={3}
            style={{
              width: '100%',
              padding: '1rem',
              border: '1.5px solid rgba(90,15,28,0.15)',
              borderRadius: 'var(--radius-md)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.88rem',
              fontWeight: 300,
              color: 'var(--charcoal)',
              background: 'var(--cream)',
              resize: 'vertical',
              outline: 'none',
              lineHeight: 1.7,
            }}
            onFocus={e => (e.target.style.borderColor = 'var(--burgundy)')}
            onBlur={e => (e.target.style.borderColor = 'rgba(90,15,28,0.15)')}
          />
        </div>

        {/* Summary */}
        <div className="sub-summary">
          <div>
            <div className="sub-summary__label">Your Ritual Plan</div>
            <div className="sub-summary__plan">
              {plan.name} &mdash; {plan.months} months
            </div>
            <div className="sub-summary__details">
              {DELIVERY_FREQ.find(f => f.id === freq).label} delivery &middot;&nbsp;
              {STYLES.find(s => s.id === style).label} style &middot;&nbsp;
              {SIZES.find(s => s.id === size).label} size &middot;&nbsp;
              {totalDeliveries} deliveries total
            </div>
          </div>
          <div className="sub-summary__price-wrap">
            <div className="sub-summary__total-label">Estimated Total</div>
            <div className="sub-summary__total">${totalPrice.toLocaleString()}</div>
            <div className="sub-summary__per">${pricePerDelivery} per delivery</div>
            <button className="btn btn--ivory" style={{ marginTop: '1.25rem', fontSize: '0.78rem' }}>
              Start Subscription
            </button>
          </div>
        </div>

        {/* What's Included */}
        <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {[
            { icon: '✿', title: 'Seasonal Stems', desc: 'Every arrangement uses the freshest flowers of the season, curated weekly.' },
            { icon: '◈', title: 'Free Delivery', desc: 'All subscriptions include complimentary delivery to your door.' },
            { icon: '❋', title: 'Pause Anytime', desc: 'Life happens. Pause or reschedule your deliveries without penalty.' },
          ].map(item => (
            <div key={item.title} style={{
              background: 'var(--ivory)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              textAlign: 'center',
              border: '1px solid rgba(90,15,28,0.07)',
            }}>
              <div style={{ fontSize: '1.75rem', color: 'var(--burgundy)', marginBottom: '0.75rem' }}>{item.icon}</div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.title}</h4>
              <p style={{ fontSize: '0.82rem', fontWeight: 300, color: '#6a5a5a', lineHeight: 1.7 }}>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

function PlanCard({ plan, selected, onSelect, priceFrom }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`sub-plan-card reveal${inView ? ' visible' : ''}${selected ? ' selected' : ''}`}
      onClick={onSelect}
    >
      <div className="sub-plan-card__check">{selected ? '✓' : ''}</div>
      <div style={{ fontSize: '4.5rem', fontFamily: 'var(--font-serif)', fontWeight: 300, color: 'var(--blush)', lineHeight: 1, marginBottom: '-0.25rem', letterSpacing: '-0.04em' }}>
        {plan.months}
      </div>
      <div style={{ fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--burgundy)', marginBottom: '0.75rem' }}>
        Months
      </div>
      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>{plan.name}</h3>
      <p style={{ fontSize: '0.83rem', fontWeight: 300, lineHeight: 1.65, color: '#6a5a5a', marginBottom: '1rem' }}>
        {plan.fullDesc}
      </p>
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 500, color: 'var(--burgundy)' }}>
        from ${priceFrom}
        <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-sans)', fontWeight: 300, color: '#8a7a7a', marginLeft: '0.25rem' }}>
          / delivery
        </span>
      </div>
    </div>
  );
}
