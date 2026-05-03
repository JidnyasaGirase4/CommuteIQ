import './Footer.css';

function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-cta-section">
        <div className="section-container">
          <h2>Ready to Beat the Traffic?</h2>
          <p>Join 50,000+ Bangalore commuters saving time every day.</p>
          <a href="#pricing" className="btn-primary" onClick={(e) => scrollTo(e, 'pricing')}>
            Start Your Free Trial
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div className="footer-main">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#home" className="footer-logo" onClick={(e) => scrollTo(e, 'home')}>
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                  <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#footerGrad)" />
                  <path d="M10 16L14.5 20.5L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="footerGrad" x1="2" y1="2" x2="30" y2="30">
                      <stop stopColor="#6366F1" />
                      <stop offset="1" stopColor="#0EA5E9" />
                    </linearGradient>
                  </defs>
                </svg>
                <span>CommuteIQ</span>
              </a>
              <p>AI-powered commute optimization for Bangalore. Save time, money, and the planet.</p>
            </div>

            <div className="footer-links">
              <h4>Product</h4>
              <a href="#home" onClick={(e) => scrollTo(e, 'home')}>Home</a>
              <a href="#dashboard" onClick={(e) => scrollTo(e, 'dashboard')}>Dashboard</a>
              <a href="#features" onClick={(e) => scrollTo(e, 'features')}>Features</a>
              <a href="#pricing" onClick={(e) => scrollTo(e, 'pricing')}>Pricing</a>
            </div>

            <div className="footer-links">
              <h4>Resources</h4>
              <a href="#stats" onClick={(e) => scrollTo(e, 'stats')}>Analytics</a>
              <a href="#dashboard" onClick={(e) => scrollTo(e, 'dashboard')}>Live Demo</a>
              <a href="#stats" onClick={(e) => scrollTo(e, 'stats')}>Testimonials</a>
              <a href="#blog" onClick={(e) => scrollTo(e, 'blog')}>Blog</a>
            </div>

            <div className="footer-links">
              <h4>Company</h4>
              <a href="#about" onClick={(e) => scrollTo(e, 'about')}>About</a>
              <a href="#careers" onClick={(e) => scrollTo(e, 'careers')}>Careers</a>
              <a href="#contact" onClick={(e) => scrollTo(e, 'contact')}>Contact</a>
              <a href="#pricing" onClick={(e) => scrollTo(e, 'pricing')}>Pricing</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 CommuteIQ. All rights reserved.</p>
            <div className="footer-socials">
              <a href="#home" aria-label="Twitter" onClick={(e) => e.preventDefault()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5 0-.28-.03-.56-.08-.83A7.72 7.72 0 0023 3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#home" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#home" aria-label="GitHub" onClick={(e) => e.preventDefault()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
