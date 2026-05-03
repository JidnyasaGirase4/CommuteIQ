import { useEffect, useRef } from 'react';
import './Careers.css';

const openings = [
  {
    title: 'Senior ML Engineer',
    team: 'AI & Data',
    type: 'Full-time',
    location: 'Koramangala, Bangalore',
    tags: ['Python', 'TensorFlow', 'Real-time ML'],
    color: '#10B981',
  },
  {
    title: 'Senior React Developer',
    team: 'Frontend',
    type: 'Full-time',
    location: 'Koramangala, Bangalore',
    tags: ['React', 'TypeScript', 'Mapbox'],
    color: '#3B82F6',
  },
  {
    title: 'Product Designer',
    team: 'Design',
    type: 'Full-time',
    location: 'Koramangala, Bangalore',
    tags: ['Figma', 'UX Research', 'Design Systems'],
    color: '#8B5CF6',
  },
  {
    title: 'Backend Engineer',
    team: 'Platform',
    type: 'Full-time',
    location: 'Koramangala, Bangalore',
    tags: ['Node.js', 'PostgreSQL', 'Redis'],
    color: '#F59E0B',
  },
  {
    title: 'Data Analyst',
    team: 'AI & Data',
    type: 'Full-time',
    location: 'Hybrid - Bangalore',
    tags: ['SQL', 'Python', 'Tableau'],
    color: '#06B6D4',
  },
  {
    title: 'Growth Marketing Manager',
    team: 'Marketing',
    type: 'Full-time',
    location: 'Hybrid - Bangalore',
    tags: ['SEO', 'Content', 'Analytics'],
    color: '#EF4444',
  },
];

const perks = [
  { icon: '🏠', title: 'Hybrid Work', desc: '3 days in our Koramangala office, 2 from home' },
  { icon: '🚇', title: 'Commute Covered', desc: 'Free CommuteIQ Pro + metro pass for all employees' },
  { icon: '📚', title: 'Learning Budget', desc: '₹1L/year for courses, conferences, and books' },
  { icon: '🏥', title: 'Health Insurance', desc: 'Comprehensive coverage for you and your family' },
  { icon: '🍕', title: 'Free Meals', desc: 'Lunch and snacks at the office every day' },
  { icon: '📈', title: 'ESOPs', desc: 'Ownership in the company from day one' },
];

function Careers() {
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
    const cards = sectionRef.current?.querySelectorAll('.career-card, .perk-card');
    cards?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="careers-section" id="careers" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Careers</span>
          <h2 className="section-title">
            Join the <span className="gradient-text">CommuteIQ</span> Team
          </h2>
          <p className="section-desc">
            Help us solve Bangalore's biggest daily challenge. We're hiring!
          </p>
        </div>

        <div className="careers-intro">
          <div className="careers-intro-stat">
            <span className="intro-number">25+</span>
            <span className="intro-label">Team Members</span>
          </div>
          <div className="careers-intro-stat">
            <span className="intro-number">6</span>
            <span className="intro-label">Open Roles</span>
          </div>
          <div className="careers-intro-stat">
            <span className="intro-number">4.9</span>
            <span className="intro-label">Glassdoor Rating</span>
          </div>
        </div>

        <h3 className="careers-sub-heading">Open Positions</h3>
        <div className="careers-grid">
          {openings.map((job, i) => (
            <div key={i} className="career-card" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="career-card-top">
                <div className="career-team-badge" style={{ background: `${job.color}12`, color: job.color, borderColor: `${job.color}30` }}>
                  {job.team}
                </div>
                <span className="career-type">{job.type}</span>
              </div>
              <h4>{job.title}</h4>
              <div className="career-location">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="9" r="2" stroke="currentColor" strokeWidth="2"/>
                </svg>
                {job.location}
              </div>
              <div className="career-tags">
                {job.tags.map((tag, j) => (
                  <span key={j} className="career-skill-tag">{tag}</span>
                ))}
              </div>
              <button className="career-apply-btn">
                Apply Now
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                  <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <h3 className="careers-sub-heading">Why Work With Us</h3>
        <div className="perks-grid">
          {perks.map((perk, i) => (
            <div key={i} className="perk-card" style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className="perk-icon">{perk.icon}</span>
              <h4>{perk.title}</h4>
              <p>{perk.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Careers;
