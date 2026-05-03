import { useEffect, useRef } from 'react';
import './Features.css';

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 2C8.48 2 4 6.48 4 12c0 7.5 10 14 10 14s10-6.5 10-14c0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
        <circle cx="14" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: 'Smart Route Prediction',
    desc: 'AI analyzes historical traffic patterns, weather, and events to predict the fastest route for your exact departure time.',
    color: '#10B981',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 7v7l5 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Peak-Hour Avoidance',
    desc: 'Get notified about the best departure times. Our AI learns your schedule and suggests optimal windows to avoid congestion.',
    color: '#3B82F6',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="8" width="9" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
        <rect x="16" y="4" width="9" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M5.5 18h4M18.5 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Multi-Transport Comparison',
    desc: 'Compare car, metro, bus, bike, and auto side-by-side. See time, cost, CO2 emissions, and reliability at a glance.',
    color: '#8B5CF6',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20l6-6 4 4 10-12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Live Traffic Analytics',
    desc: 'Real-time traffic data from 500+ sensors across Bangalore. Know exactly what to expect before you leave.',
    color: '#EF4444',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M21 15v4a2 2 0 01-2 2H9a2 2 0 01-2-2v-4M14 3v12m0 0l-4-4m4 4l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Calendar Integration',
    desc: 'Syncs with Google Calendar and Outlook. Automatically plans your commute based on meeting locations and times.',
    color: '#F59E0B',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Team Carpooling',
    desc: 'Match with colleagues heading the same way. Coordinate rides, split costs, and reduce your carbon footprint together.',
    color: '#06B6D4',
  },
];

function Features() {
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

    const cards = sectionRef.current?.querySelectorAll('.feature-card');
    cards?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="features-section" id="features" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Features</span>
          <h2 className="section-title">
            Everything You Need for a <span className="gradient-text">Smarter Commute</span>
          </h2>
          <p className="section-desc">
            Powered by AI and real-time data to transform your daily travel
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, i) => (
            <div
              key={i}
              className="feature-card"
              style={{ '--feature-color': feature.color, transitionDelay: `${i * 0.1}s` }}
            >
              <div className="feature-icon" style={{ background: `${feature.color}12`, color: feature.color }}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
              <div className="feature-glow" style={{ background: feature.color }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
