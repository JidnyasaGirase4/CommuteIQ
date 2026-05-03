import { useState, useEffect, useRef } from 'react';
import './Dashboard.css';

const routes = [
  {
    mode: 'Car',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M5 17h14v-5l-2-6H7L5 12v5zm0 0v2m14-2v2M8 17h.01M16 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    time: '1h 45m',
    cost: '₹320',
    distance: '18.5 km',
    co2: '4.2 kg',
    traffic: 'Heavy',
    trafficColor: '#EF4444',
    reliability: 45,
    barWidth: 85,
    barColor: '#EF4444',
  },
  {
    mode: 'Metro',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="3" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 10h16M9 21l-2-4m8 4l2-4M12 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    time: '52m',
    cost: '₹60',
    distance: '21 km',
    co2: '0.8 kg',
    traffic: 'None',
    trafficColor: '#0D9488',
    reliability: 92,
    barWidth: 52,
    barColor: '#0D9488',
    recommended: true,
  },
  {
    mode: 'Bike',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="6" cy="17" r="3" stroke="currentColor" strokeWidth="2"/>
        <circle cx="18" cy="17" r="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M6 17l3-7h4l3 7M9 10l3-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    time: '35m',
    cost: '₹0',
    distance: '14 km',
    co2: '0 kg',
    traffic: 'Low',
    trafficColor: '#F59E0B',
    reliability: 78,
    barWidth: 35,
    barColor: '#6366F1',
  },
];

function AnimatedNumber({ value, duration = 1500 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const num = parseInt(value);
          if (isNaN(num)) { setDisplay(value); return; }
          const startTime = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(eased * num));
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

  return <span ref={ref}>{display}</span>;
}

function Dashboard() {
  const [activeRoute, setActiveRoute] = useState(1);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <section className="dashboard-section" id="dashboard">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Live Preview</span>
          <h2 className="section-title">
            Your Smart <span className="gradient-text">Dashboard</span>
          </h2>
          <p className="section-desc">
            Real-time route comparison with AI-powered predictions
          </p>
        </div>

        <div className="dashboard">
          <div className="dashboard-topbar">
            <div className="dash-route-info">
              <span className="dash-label">Route</span>
              <span className="dash-value">Koramangala → Whitefield</span>
            </div>
            <div className="dash-time-info">
              <span className="dash-label">Current Time</span>
              <span className="dash-value live-time">{timeStr}</span>
            </div>
            <div className="dash-status">
              <span className="status-dot" />
              Live
            </div>
          </div>

          <div className="dashboard-body">
            <div className="route-cards">
              {routes.map((route, i) => (
                <div
                  key={route.mode}
                  className={`route-card ${activeRoute === i ? 'active' : ''} ${route.recommended ? 'recommended' : ''}`}
                  onClick={() => setActiveRoute(i)}
                >
                  {route.recommended && (
                    <div className="recommended-badge">AI Recommended</div>
                  )}
                  <div className="route-card-header">
                    <div className="route-icon">{route.icon}</div>
                    <h3>{route.mode}</h3>
                  </div>
                  <div className="route-card-body">
                    <div className="route-metric">
                      <span className="metric-label">Time</span>
                      <span className="metric-value">{route.time}</span>
                    </div>
                    <div className="route-metric">
                      <span className="metric-label">Cost</span>
                      <span className="metric-value">{route.cost}</span>
                    </div>
                    <div className="route-metric">
                      <span className="metric-label">Distance</span>
                      <span className="metric-value">{route.distance}</span>
                    </div>
                    <div className="route-metric">
                      <span className="metric-label">CO2</span>
                      <span className="metric-value">{route.co2}</span>
                    </div>
                  </div>
                  <div className="route-card-footer">
                    <div className="traffic-indicator">
                      <span className="traffic-dot" style={{ background: route.trafficColor }} />
                      <span>Traffic: {route.traffic}</span>
                    </div>
                    <div className="reliability">
                      Reliability: <strong>{route.reliability}%</strong>
                    </div>
                  </div>
                  <div className="route-bar">
                    <div
                      className="route-bar-fill"
                      style={{
                        width: `${route.barWidth}%`,
                        background: route.barColor,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="dashboard-sidebar">
              <div className="sidebar-card">
                <h4>Time Breakdown</h4>
                <div className="time-bars">
                  <div className="time-bar-item">
                    <div className="time-bar-label">
                      <span>Travel</span>
                      <span>{routes[activeRoute].time}</span>
                    </div>
                    <div className="time-bar-track">
                      <div className="time-bar-fill" style={{ width: `${routes[activeRoute].barWidth}%`, background: routes[activeRoute].barColor }} />
                    </div>
                  </div>
                  <div className="time-bar-item">
                    <div className="time-bar-label">
                      <span>Waiting</span>
                      <span>{activeRoute === 1 ? '8m' : activeRoute === 0 ? '0m' : '0m'}</span>
                    </div>
                    <div className="time-bar-track">
                      <div className="time-bar-fill" style={{ width: activeRoute === 1 ? '15%' : '0%', background: '#F59E0B' }} />
                    </div>
                  </div>
                  <div className="time-bar-item">
                    <div className="time-bar-label">
                      <span>Walking</span>
                      <span>{activeRoute === 1 ? '12m' : activeRoute === 2 ? '0m' : '5m'}</span>
                    </div>
                    <div className="time-bar-track">
                      <div className="time-bar-fill" style={{ width: activeRoute === 1 ? '22%' : activeRoute === 0 ? '8%' : '0%', background: '#3B82F6' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="sidebar-card">
                <h4>Weekly Savings</h4>
                <div className="savings-grid">
                  <div className="saving-item">
                    <span className="saving-value">
                      <AnimatedNumber value="12" />h
                    </span>
                    <span className="saving-label">Time Saved</span>
                  </div>
                  <div className="saving-item">
                    <span className="saving-value">
                      ₹<AnimatedNumber value="2400" />
                    </span>
                    <span className="saving-label">Money Saved</span>
                  </div>
                  <div className="saving-item">
                    <span className="saving-value">
                      <AnimatedNumber value="18" />kg
                    </span>
                    <span className="saving-label">CO2 Reduced</span>
                  </div>
                  <div className="saving-item">
                    <span className="saving-value">
                      <AnimatedNumber value="35" />%
                    </span>
                    <span className="saving-label">Faster Commute</span>
                  </div>
                </div>
              </div>

              <div className="sidebar-card ai-insight">
                <div className="ai-badge">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1l2 5h5l-4 3 1.5 5L8 11l-4.5 3L5 9 1 6h5L8 1z" fill="#F59E0B"/>
                  </svg>
                  AI Insight
                </div>
                <p>
                  Taking the <strong>Metro at 8:15 AM</strong> saves you 53 mins compared to driving.
                  Leave by <strong>8:05 AM</strong> to catch the express.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
