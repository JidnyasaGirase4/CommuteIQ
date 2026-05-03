import { useEffect, useRef } from 'react';
import './About.css';

const team = [
  {
    name: 'Anika Desai',
    role: 'CEO & Co-Founder',
    initials: 'AD',
    bio: 'Ex-Google Maps engineer. 8 years in mobility tech. Passionate about solving Bangalore\'s traffic crisis.',
    color: '#10B981',
  },
  {
    name: 'Vikram Patel',
    role: 'CTO & Co-Founder',
    initials: 'VP',
    bio: 'ML researcher from IISc Bangalore. Built real-time traffic prediction models for 3 Indian cities.',
    color: '#3B82F6',
  },
  {
    name: 'Sneha Nair',
    role: 'Head of Product',
    initials: 'SN',
    bio: 'Former Ola product lead. Designed commute solutions used by 2M+ riders across India.',
    color: '#8B5CF6',
  },
  {
    name: 'Rohan Mehta',
    role: 'Head of Data',
    initials: 'RM',
    bio: 'Data scientist with 10+ years in urban mobility. Processes 50M+ data points daily for route optimization.',
    color: '#F59E0B',
  },
];

const milestones = [
  { year: '2023', event: 'Founded in Koramangala, Bangalore' },
  { year: '2024', event: 'Launched beta with 5,000 users across 3 routes' },
  { year: '2025', event: 'Reached 50K+ active commuters, raised Series A' },
  { year: '2026', event: 'Expanded to full Bangalore metro network coverage' },
];

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-in');
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll('.fade-card');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">About Us</span>
          <h2 className="section-title">
            Born in <span className="gradient-text">Bangalore</span>, Built for Bangalore
          </h2>
          <p className="section-desc">
            We experienced the pain of Bangalore traffic firsthand. So we built the solution.
          </p>
        </div>

        <div className="about-story">
          <div className="about-story-content fade-card">
            <h3>Our Story</h3>
            <p>
              CommuteIQ started in 2023 when our founders, stuck in a 3-hour traffic jam on
              Outer Ring Road, decided enough was enough. What began as a side project in a
              Koramangala co-working space is now Bangalore's fastest-growing commute optimization platform.
            </p>
            <p>
              We combine real-time traffic data from BMTC, Namma Metro, Google Maps, and 500+ IoT sensors
              across the city with proprietary AI models trained on millions of Bangalore commute patterns.
              The result? Routes that actually work for this city.
            </p>
          </div>

          <div className="about-milestones fade-card">
            <h3>Our Journey</h3>
            <div className="milestone-list">
              {milestones.map((m, i) => (
                <div key={i} className="milestone-item">
                  <div className="milestone-dot" />
                  <div className="milestone-year">{m.year}</div>
                  <div className="milestone-event">{m.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h3 className="team-heading">Meet the Team</h3>
        <div className="team-grid">
          {team.map((member, i) => (
            <div key={i} className="team-card fade-card" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="team-avatar" style={{ background: member.color }}>
                {member.initials}
              </div>
              <h4>{member.name}</h4>
              <span className="team-role">{member.role}</span>
              <p>{member.bio}</p>
            </div>
          ))}
        </div>

        <div className="about-values fade-card">
          <div className="value-item">
            <div className="value-icon" style={{ background: 'rgba(16,185,129,0.1)', color: '#10B981' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h4>Bangalore First</h4>
            <p>Every feature is designed specifically for Bangalore's unique traffic patterns and transport network.</p>
          </div>
          <div className="value-item">
            <div className="value-icon" style={{ background: 'rgba(59,130,246,0.1)', color: '#3B82F6' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h4>Time is Precious</h4>
            <p>We obsess over saving you every minute. Even 10 minutes daily adds up to 40+ hours per year.</p>
          </div>
          <div className="value-item">
            <div className="value-icon" style={{ background: 'rgba(245,158,11,0.1)', color: '#F59E0B' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h4>Sustainability</h4>
            <p>By promoting metro and carpooling, we've helped reduce 2,400 tons of CO2 emissions this year.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
