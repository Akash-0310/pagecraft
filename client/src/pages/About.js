import { HiLightningBolt, HiHeart, HiShieldCheck, HiGlobe, HiSparkles, HiUsers, HiCheck } from 'react-icons/hi';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { FaTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ScrollAnimation from '../components/ScrollAnimation';

export default function About() {
  useDocumentTitle('About');

  const values = [
    { icon: <HiLightningBolt />, title: 'Simplicity First', desc: 'We believe powerful tools should be dead simple. No bloat, no feature overload — just clean, focused results that work.' },
    { icon: <HiHeart />, title: 'Built for Creators', desc: 'Designed for freelancers, solopreneurs, and small businesses who need to move fast and look professional doing it.' },
    { icon: <HiShieldCheck />, title: 'Quality Output', desc: 'Every generated page follows modern web standards, ensuring fast load times, accessibility, and search engine friendliness.' },
    { icon: <HiGlobe />, title: 'Universal Access', desc: 'PageCraft is free and works in any browser. No downloads, no installations, no accounts required. Just open and build.' },
    { icon: <HiSparkles />, title: 'Design Excellence', desc: 'We obsess over design details — typography, spacing, color theory — so every generated page looks like it was crafted by a pro.' },
    { icon: <HiUsers />, title: 'Community Driven', desc: 'Our roadmap is shaped by user feedback. We listen, iterate, and build features that our community actually needs.' },
  ];

  const team = [
    { name: 'Alex Chen', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face' },
    { name: 'Sarah Kim', role: 'Lead Designer', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face' },
    { name: 'James Patel', role: 'Lead Engineer', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face' },
    { name: 'Maria Lopez', role: 'Product Manager', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop&crop=face' },
  ];

  const timeline = [
    { year: '2023', title: 'The Idea', desc: 'Frustrated by expensive website builders, we sketched out a simpler approach on a napkin during a hackathon.' },
    { year: '2024', title: 'First Prototype', desc: 'Built the MVP in a weekend. 500 people used it in the first week, validating the concept beyond our expectations.' },
    { year: '2024', title: 'Public Launch', desc: 'Launched publicly with 8 color themes and instant HTML download. Reached 5,000 users within three months.' },
    { year: '2025', title: 'Growing Fast', desc: 'Over 10,000 pages generated. Expanding with multi-page sites, custom fonts, and a professional tier.' },
  ];

  return (
    <>
      <div className="page-hero">
        <ScrollAnimation className="blur-in">
          <h1>About <span className="gradient-text">PageCraft</span></h1>
          <p>We're on a mission to make professional web presence accessible to everyone, everywhere — regardless of budget or technical skill.</p>
        </ScrollAnimation>
      </div>

      {/* Story Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="about-content">
            <ScrollAnimation className="fade-left">
              <div className="about-text">
                <h2>Our <span className="gradient-text">Story</span></h2>
                <p>
                  PageCraft was born from a simple observation: freelancers and small
                  business owners spend too much time, money, and energy trying to get
                  online. We saw talented photographers, consultants, and creators
                  losing clients simply because they didn't have a web presence.
                </p>
                <p>
                  Traditional website builders are either too expensive, too complicated,
                  or both. WordPress requires hosting and maintenance. Squarespace costs
                  $16/month. Hiring a developer starts at $1,000+. For a simple landing
                  page, that's overkill.
                </p>
                <p>
                  So we asked ourselves: what if creating a landing page was as simple as
                  filling out a form? What if it took 30 seconds instead of 3 days? What
                  if it was completely free?
                </p>
                <p>
                  That question became PageCraft — the fastest way to go from nothing to
                  a beautiful, mobile-responsive landing page. Today, over 5,000 users
                  trust PageCraft to power their online presence.
                </p>
              </div>
            </ScrollAnimation>
            <ScrollAnimation className="fade-right" delay={200}>
              <div className="about-image">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop"
                  alt="Team collaborating on product design around a table"
                />
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-section">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>10K+</h3>
                <p>Pages Generated</p>
              </div>
              <div className="stat-item">
                <h3>5,200+</h3>
                <p>Active Users</p>
              </div>
              <div className="stat-item">
                <h3>42</h3>
                <p>Countries Reached</p>
              </div>
              <div className="stat-item">
                <h3>4.9/5</h3>
                <p>User Rating</p>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Mission Section with Image */}
      <section className="section">
        <div className="container">
          <div className="about-content" style={{ direction: 'rtl' }}>
            <ScrollAnimation className="fade-right" delay={0}>
              <div className="about-image" style={{ direction: 'ltr' }}>
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&h=500&fit=crop"
                  alt="Person working on creative design project"
                />
              </div>
            </ScrollAnimation>
            <ScrollAnimation className="fade-left" delay={200}>
              <div className="about-text" style={{ direction: 'ltr' }}>
                <h2>Our <span className="gradient-text">Mission</span></h2>
                <p>
                  We believe that every talented professional deserves an online presence that
                  matches the quality of their work. A personal trainer shouldn't need to learn
                  HTML. A photographer shouldn't spend their creative budget on a website builder.
                </p>
                <p>
                  Our mission is to democratize web design by removing every barrier between
                  an idea and a live landing page. We do this by focusing on three principles:
                </p>
                <ul className="showcase-list">
                  <li><span className="check"><HiCheck /></span> Zero learning curve — if you can fill a form, you can build a page</li>
                  <li><span className="check"><HiCheck /></span> Zero cost — the core tool is and will always be free</li>
                  <li><span className="check"><HiCheck /></span> Zero compromise — every output is production-quality</li>
                </ul>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section" style={{ background: 'var(--gradient-bg)' }}>
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Our Journey</h2>
            <p className="section-subtitle">From a hackathon idea to a tool used by thousands around the world.</p>
          </ScrollAnimation>
          <div className="timeline">
            {timeline.map((item, i) => (
              <ScrollAnimation key={i} delay={i * 100} className={i % 2 === 0 ? 'fade-left' : 'fade-right'}>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-year">{item.year}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">What We Stand For</h2>
            <p className="section-subtitle">The principles that guide every product decision, every design choice, and every line of code we write.</p>
          </ScrollAnimation>
          <div className="values-grid">
            {values.map((v, i) => (
              <ScrollAnimation key={i} delay={i * 80} className="scale-up">
                <div className="value-card card-shine">
                  <div className="value-icon" style={{ color: 'var(--primary)' }}>{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: 'var(--gradient-bg)' }}>
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Meet the Team</h2>
            <p className="section-subtitle">A small but mighty crew of designers, engineers, and dreamers building the future of web creation.</p>
          </ScrollAnimation>
          <div className="team-grid">
            {team.map((t, i) => (
              <ScrollAnimation key={i} delay={i * 100} className="scale-up">
                <div className="team-card">
                  <img src={t.img} alt={t.name} className="team-card-img" />
                  <div className="team-card-body">
                    <h3>{t.name}</h3>
                    <p className="role">{t.role}</p>
                    <div className="team-social">
                      <a href="#twitter" aria-label="Twitter"><FaTwitter /></a>
                      <a href="#linkedin" aria-label="LinkedIn"><FaLinkedinIn /></a>
                      <a href="#github" aria-label="GitHub"><FaGithub /></a>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <ScrollAnimation className="scale-up">
            <div className="cta-section">
              <h2>Join Our Mission</h2>
              <p>Help us make professional web presence accessible to everyone. Start building today.</p>
              <Link to="/generator" className="btn btn-lg">
                Try PageCraft Free
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  );
}
