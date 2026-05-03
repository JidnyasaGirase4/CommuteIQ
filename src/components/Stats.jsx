import { useEffect, useRef, useState } from 'react';
import './Stats.css';

const stats = [
  { value: 2.3, suffix: 'M+', label: 'Routes Analyzed', prefix: '' },
  { value: 35, suffix: '%', label: 'Avg Time Saved', prefix: '' },
  { value: 50, suffix: 'K+', label: 'Active Users', prefix: '' },
  { value: 4.8, suffix: '/5', label: 'User Rating', prefix: '' },
];

function CountUp({ value, suffix, prefix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(eased * value);
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);

  const display = value % 1 !== 0 ? count.toFixed(1) : Math.floor(count);

  return (
    <span ref={ref} className="stat-number">
      {prefix}{display}{suffix}
    </span>
  );
}

function Stats() {
  return (
    <section className="stats-section" id="stats">
      <div className="section-container">
        <div className="stats-bg-text">COMMUTEIQ</div>
        <div className="section-header">
          <span className="section-tag">Impact</span>
          <h2 className="section-title">
            Numbers That <span className="gradient-text">Speak</span>
          </h2>
          <p className="section-desc">
            Trusted by thousands of Bangalore commuters every day
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <CountUp value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              <span className="stat-label">{stat.label}</span>
              <div className="stat-underline" style={{ transitionDelay: `${i * 0.2}s` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
