import { useEffect, useRef } from 'react';
import './Blog.css';

const posts = [
  {
    tag: 'Guide',
    tagColor: '#10B981',
    title: 'The Ultimate Bangalore Metro Guide for Daily Commuters (2026)',
    excerpt: 'Everything you need to know about Namma Metro routes, timings, fares, and how to combine metro with last-mile options for the fastest commute.',
    date: 'Mar 15, 2026',
    readTime: '8 min read',
    author: 'Anika Desai',
    initials: 'AD',
  },
  {
    tag: 'Data',
    tagColor: '#3B82F6',
    title: 'We Analyzed 2.3M Bangalore Commutes. Here\'s What We Found.',
    excerpt: 'Peak hours, worst corridors, hidden shortcuts, and the surprising truth about Outer Ring Road traffic patterns that most commuters don\'t know.',
    date: 'Mar 8, 2026',
    readTime: '12 min read',
    author: 'Rohan Mehta',
    initials: 'RM',
  },
  {
    tag: 'Tips',
    tagColor: '#F59E0B',
    title: '5 Routes Where Metro + Auto Beats Driving Every Single Time',
    excerpt: 'Our data shows these 5 Bangalore routes where ditching your car for metro + auto saves 45+ minutes. Number 3 will surprise you.',
    date: 'Feb 28, 2026',
    readTime: '6 min read',
    author: 'Sneha Nair',
    initials: 'SN',
  },
  {
    tag: 'Product',
    tagColor: '#8B5CF6',
    title: 'Introducing AI Peak-Hour Predictions for Silk Board Junction',
    excerpt: 'Our new ML model predicts Silk Board traffic with 94% accuracy, 30 minutes in advance. Here\'s how we built it and how it helps you.',
    date: 'Feb 20, 2026',
    readTime: '10 min read',
    author: 'Vikram Patel',
    initials: 'VP',
  },
  {
    tag: 'Sustainability',
    tagColor: '#06B6D4',
    title: 'How Bangalore Commuters Saved 2,400 Tons of CO2 with CommuteIQ',
    excerpt: 'By shifting from solo car rides to metro and carpooling, our community has made a measurable environmental impact. Here are the numbers.',
    date: 'Feb 12, 2026',
    readTime: '7 min read',
    author: 'Anika Desai',
    initials: 'AD',
  },
  {
    tag: 'News',
    tagColor: '#EF4444',
    title: 'CommuteIQ Raises Series A to Expand Across Bangalore',
    excerpt: 'We\'re excited to announce our Series A funding to cover all major Bangalore corridors, including the upcoming metro Phase 3 routes.',
    date: 'Jan 30, 2026',
    readTime: '4 min read',
    author: 'Vikram Patel',
    initials: 'VP',
  },
];

function Blog() {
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
    const cards = sectionRef.current?.querySelectorAll('.blog-card');
    cards?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="blog-section" id="blog" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Blog</span>
          <h2 className="section-title">
            Latest from <span className="gradient-text">CommuteIQ</span>
          </h2>
          <p className="section-desc">
            Insights, tips, and data-driven stories about Bangalore commuting
          </p>
        </div>

        <div className="blog-grid">
          {posts.map((post, i) => (
            <article key={i} className="blog-card" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="blog-card-top">
                <span className="blog-tag" style={{ background: `${post.tagColor}15`, color: post.tagColor, borderColor: `${post.tagColor}30` }}>
                  {post.tag}
                </span>
                <span className="blog-read-time">{post.readTime}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="blog-card-footer">
                <div className="blog-author">
                  <div className="blog-author-avatar">{post.initials}</div>
                  <span>{post.author}</span>
                </div>
                <span className="blog-date">{post.date}</span>
              </div>
              <div className="blog-read-link">
                Read Article
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;
