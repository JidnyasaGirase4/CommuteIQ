import { useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    text: 'CommuteIQ cut my Koramangala to Whitefield commute from 2 hours to just 45 minutes. The metro + auto suggestion was a game changer!',
    name: 'Rahul Kumar',
    role: 'Software Engineer',
    location: 'Koramangala, Bangalore',
    initials: 'RK',
    route: 'Koramangala → Whitefield',
    saved: '1h 15m saved daily',
    stars: 5,
  },
  {
    text: 'I used to spend ₹18,000/month on cab rides from Indiranagar to Electronic City. CommuteIQ showed me a metro + bus combo that costs ₹2,400. Absolute lifesaver!',
    name: 'Priya Sharma',
    role: 'Product Manager',
    location: 'Indiranagar, Bangalore',
    initials: 'PS',
    route: 'Indiranagar → Electronic City',
    saved: '₹15,600 saved monthly',
    stars: 5,
  },
  {
    text: 'The peak-hour alerts are incredibly accurate. I now leave from HSR Layout at 8:10 AM instead of 8:30 AM and reach Manyata Tech Park 40 mins faster. The AI really knows Bangalore traffic!',
    name: 'Arjun Reddy',
    role: 'Data Analyst',
    location: 'HSR Layout, Bangalore',
    initials: 'AR',
    route: 'HSR Layout → Manyata Tech Park',
    saved: '40m saved daily',
    stars: 5,
  },
];

function StarRating({ count }) {
  return (
    <div className="star-rating">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 1l2 4.5h4.5l-3.5 3 1.2 4.5L8 10.5 3.8 13l1.2-4.5-3.5-3H6L8 1z" fill="#F59E0B" />
        </svg>
      ))}
    </div>
  );
}

function Testimonials() {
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
    const cards = sectionRef.current?.querySelectorAll('.testimonial-card');
    cards?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="testimonials-section" id="testimonials" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">
            Loved by <span className="gradient-text">Bangalore</span> Commuters
          </h2>
          <p className="section-desc">
            Real stories from real people beating Bangalore traffic every day
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card" style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="testimonial-top">
                <StarRating count={t.stars} />
                <div className="testimonial-route-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#0D9488"/>
                    <circle cx="12" cy="9" r="2.5" fill="white"/>
                  </svg>
                  {t.route}
                </div>
              </div>

              <p className="testimonial-text">"{t.text}"</p>

              <div className="testimonial-saving">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="#0D9488" strokeWidth="2"/>
                  <path d="M8 12l3 3 5-5" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {t.saved}
              </div>

              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div className="author-info">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                  <span className="author-location">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                    {t.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
