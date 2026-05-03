import { useEffect, useRef } from 'react';
import './Hero.css';

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-in');
        });
      },
      { threshold: 0.1 }
    );
    const elements = heroRef.current?.querySelectorAll('.fade-up');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-bg">
        <div className="grid-lines" />
        <div className="glow-orb orb-1" />
        <div className="glow-orb orb-2" />
        <div className="glow-orb orb-3" />
        <div className="floating-routes">
          <svg className="route-line route-1" viewBox="0 0 400 200" fill="none">
            <path d="M0 100 Q100 20 200 80 T400 60" stroke="rgba(99,102,241,0.15)" strokeWidth="2" strokeDasharray="8 6" />
          </svg>
          <svg className="route-line route-2" viewBox="0 0 400 200" fill="none">
            <path d="M0 150 Q150 50 250 120 T400 100" stroke="rgba(14,165,233,0.12)" strokeWidth="2" strokeDasharray="12 8" />
          </svg>
          <svg className="route-line route-3" viewBox="0 0 400 200" fill="none">
            <path d="M0 50 Q100 150 200 100 T400 140" stroke="rgba(249,115,22,0.1)" strokeWidth="2" strokeDasharray="6 10" />
          </svg>
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-badge fade-up">
          <span className="badge-dot" />
          AI-Powered Commute Planning
        </div>

        <h1 className="hero-title fade-up">
          Save <span className="gradient-text">10+ Hours</span>/Week
          <br />On Commuting
        </h1>

        <p className="hero-subtitle fade-up">
          Beat Bangalore traffic with AI-powered commute planning.
          Compare routes, predict delays, and optimize your daily travel.
        </p>

        <div className="hero-cta-group fade-up">
          <a href="#pricing" className="btn-primary">
            Start Free Trial
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#dashboard" className="btn-secondary">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <polygon points="6,4 16,10 6,16" fill="currentColor" />
            </svg>
            View Live Demo
          </a>
        </div>

        <div className="hero-stats fade-up">
          <div className="hero-stat">
            <span className="hero-stat-number">2.3M+</span>
            <span className="hero-stat-label">Routes Analyzed</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-number">35%</span>
            <span className="hero-stat-label">Avg Time Saved</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-number">50K+</span>
            <span className="hero-stat-label">Happy Commuters</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
