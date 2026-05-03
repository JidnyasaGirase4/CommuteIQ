import { useEffect, useRef } from 'react';
import './Pricing.css';

const plans = [
  {
    name: 'Free',
    price: '0',
    desc: 'Perfect for trying out CommuteIQ',
    features: [
      'Basic route comparison',
      'Up to 3 saved routes',
      'Daily traffic alerts',
      'Standard support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '299',
    desc: 'For daily commuters who want the best',
    features: [
      'AI-powered predictions',
      'Unlimited saved routes',
      'Peak-hour avoidance',
      'Calendar integration',
      'Real-time notifications',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Teams',
    price: '799',
    desc: 'For companies optimizing employee commutes',
    features: [
      'Everything in Pro',
      'Team carpooling',
      'Admin dashboard',
      'Fleet analytics',
      'Custom integrations',
      'Dedicated support',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

function Pricing() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.pricing-card');
    cards?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="pricing-section" id="pricing" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Pricing</span>
          <h2 className="section-title">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="section-desc">
            Start free, upgrade when you need more power
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <div className="pricing-header">
                <h3>{plan.name}</h3>
                <div className="pricing-amount">
                  <span className="currency">&#8377;</span>
                  <span className="price">{plan.price}</span>
                  <span className="period">/mo</span>
                </div>
                <p className="pricing-desc">{plan.desc}</p>
              </div>
              <ul className="pricing-features">
                {plan.features.map((feature, j) => (
                  <li key={j}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M4 9l3.5 3.5L14 5" stroke={plan.popular ? '#0D9488' : '#6366F1'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`pricing-cta ${plan.popular ? 'primary' : 'secondary'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
