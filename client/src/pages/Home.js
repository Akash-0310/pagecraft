import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { HiArrowRight, HiLightningBolt, HiCode, HiDownload, HiColorSwatch, HiDeviceMobile, HiClock, HiCheck, HiStar } from 'react-icons/hi';
import { FaRocket } from 'react-icons/fa';
import ScrollAnimation from '../components/ScrollAnimation';

export default function Home() {
  useDocumentTitle('Build Landing Pages in Seconds');

  const features = [
    { icon: <HiLightningBolt />, title: 'Instant Generation', desc: 'Fill a simple form and watch a stunning landing page materialize before your eyes. No waiting, no complexity — pure speed.' },
    { icon: <HiCode />, title: 'Clean HTML Output', desc: 'Download production-ready, semantic HTML5 with embedded CSS. Zero dependencies, fast load times, SEO-optimized out of the box.' },
    { icon: <HiDownload />, title: 'One-Click Download', desc: 'Preview your page live with real-time updates, then download the complete HTML file instantly. Deploy anywhere in seconds.' },
    { icon: <HiColorSwatch />, title: '8 Color Themes', desc: 'Choose from carefully curated color palettes — from bold blues to warm oranges. Each theme is designed for maximum visual impact.' },
    { icon: <HiDeviceMobile />, title: 'Mobile Responsive', desc: 'Every generated page is fully responsive across all devices. Your site looks flawless on phones, tablets, laptops, and desktops.' },
    { icon: <HiClock />, title: 'Save Hours of Work', desc: 'What used to take days of design and development now takes under 60 seconds. Focus on growing your business, not building websites.' },
  ];

  const steps = [
    { num: '1', title: 'Fill the Form', desc: 'Enter your business name, tagline, up to three services, and pick your perfect color theme from 8 options.' },
    { num: '2', title: 'Preview Live', desc: 'Watch your landing page come alive in real-time as you type. Every change updates the preview instantly.' },
    { num: '3', title: 'Download & Deploy', desc: 'Download a single, self-contained HTML file. Upload it to Netlify, Vercel, or any web host — done.' },
  ];

  const testimonials = [
    {
      text: "PageCraft saved me 3 days of work. I needed a landing page for a client pitch and had it ready in under a minute. The output is clean, professional, and exactly what I needed.",
      name: "Sarah Mitchell",
      role: "Freelance Designer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
    },
    {
      text: "As a photographer, I'm not a coder. PageCraft let me create a beautiful portfolio landing page without touching a single line of code. My clients are impressed every time.",
      name: "David Chen",
      role: "Professional Photographer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      text: "I've tried Wix, Squarespace, and WordPress. Nothing beats the simplicity of PageCraft for quick landing pages. I use it for all my client proposals now. Absolutely brilliant tool.",
      name: "Emma Rodriguez",
      role: "Marketing Consultant",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const logos = ['Acme Corp', 'TechFlow', 'DesignLab', 'StartupX', 'CloudBase', 'PixelPro'];

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="bg-blob bg-blob-1"></div>
        <div className="bg-blob bg-blob-2"></div>
        <div className="bg-blob bg-blob-3"></div>
        <div className="container">
          <div className="hero-content">
            <ScrollAnimation>
              <div className="hero-badge">
                <span className="dot"></span>
                Now in Public Beta — Free Forever
              </div>
              <h1>
                Build Stunning<br />
                Landing Pages{' '}
                <span className="gradient-text">In Seconds</span>
              </h1>
              <p>
                The simplest way for freelancers and small businesses to create
                beautiful, professional landing pages. No design skills, no coding
                knowledge, no monthly subscriptions. Just instant results.
              </p>
              <div className="hero-buttons">
                <Link to="/generator" className="btn btn-primary btn-lg">
                  Start Building Free <HiArrowRight />
                </Link>
                <Link to="/about" className="btn btn-secondary btn-lg">
                  See How It Works
                </Link>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <h3>10K+</h3>
                  <p>Pages Created</p>
                </div>
                <div className="hero-stat">
                  <h3>5K+</h3>
                  <p>Happy Users</p>
                </div>
                <div className="hero-stat">
                  <h3>30s</h3>
                  <p>Avg. Build Time</p>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          <div className="hero-visual">
            <ScrollAnimation className="fade-right" delay={200}>
              <div className="hero-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
                  alt="Dashboard showing landing page builder interface"
                />
                <div className="hero-image-overlay"></div>
              </div>
              <div className="floating-badge one animate-float">
                <FaRocket style={{ marginRight: 6 }} /> No Code Needed
              </div>
              <div className="floating-badge two animate-float">
                <HiDownload style={{ marginRight: 6 }} /> Download HTML
              </div>
              <div className="floating-badge three animate-float">
                <HiCheck style={{ marginRight: 6 }} /> 100% Free
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="logos-section">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <p>Trusted by freelancers & businesses worldwide</p>
            <div className="logos-row">
              {logos.map((logo, i) => (
                <span className="logo-item" key={i}>{logo}</span>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Features */}
      <section className="section" id="features">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Everything You Need, Nothing You Don't</h2>
            <p className="section-subtitle">
              Powerful features wrapped in radical simplicity. Create professional landing
              pages without the steep learning curve or the hefty price tag.
            </p>
          </ScrollAnimation>
          <div className="features-grid">
            {features.map((f, i) => (
              <ScrollAnimation key={i} delay={i * 100} className="scale-up">
                <div className="feature-card card-shine">
                  <div className="feature-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase 1 */}
      <section className="section" style={{ background: 'var(--gradient-bg)' }}>
        <div className="container">
          <div className="showcase">
            <ScrollAnimation className="fade-left">
              <div className="showcase-image">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&h=450&fit=crop"
                  alt="Developer working on a laptop creating a website"
                />
              </div>
            </ScrollAnimation>
            <ScrollAnimation className="fade-right" delay={200}>
              <div className="showcase-text">
                <h2>Designed for <span className="gradient-text">Freelancers</span></h2>
                <p>
                  Whether you're a photographer, consultant, designer, or personal trainer —
                  PageCraft gives you a polished online presence in under a minute. No more
                  spending thousands on web designers or wrestling with complicated builders.
                </p>
                <p>
                  Each page is crafted with modern design principles: clean typography,
                  generous whitespace, and smooth animations that make your business
                  look established and trustworthy.
                </p>
                <ul className="showcase-list">
                  <li><span className="check"><HiCheck /></span> Professional design that builds trust</li>
                  <li><span className="check"><HiCheck /></span> Works perfectly on all screen sizes</li>
                  <li><span className="check"><HiCheck /></span> SEO-ready semantic HTML structure</li>
                  <li><span className="check"><HiCheck /></span> Lightning-fast page load speeds</li>
                </ul>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Showcase 2 */}
      <section className="section">
        <div className="container">
          <div className="showcase reverse">
            <ScrollAnimation className="fade-right">
              <div className="showcase-image">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=700&h=450&fit=crop"
                  alt="Team collaborating on web design projects"
                />
              </div>
            </ScrollAnimation>
            <ScrollAnimation className="fade-left" delay={200}>
              <div className="showcase-text">
                <h2>Built for <span className="gradient-text">Speed & Quality</span></h2>
                <p>
                  Our generator produces clean, minified HTML that scores 95+ on Google
                  PageSpeed Insights. No bloated frameworks, no unnecessary JavaScript —
                  just pure, fast-loading web pages.
                </p>
                <p>
                  The output is a single HTML file with embedded CSS. Upload it anywhere —
                  Netlify, Vercel, GitHub Pages, AWS S3, or even a basic shared hosting plan.
                  Your page goes live in seconds, not hours.
                </p>
                <ul className="showcase-list">
                  <li><span className="check"><HiCheck /></span> Single-file HTML output</li>
                  <li><span className="check"><HiCheck /></span> Deploy to any hosting provider</li>
                  <li><span className="check"><HiCheck /></span> Google PageSpeed 95+ scores</li>
                  <li><span className="check"><HiCheck /></span> No vendor lock-in whatsoever</li>
                </ul>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ background: 'var(--gradient-bg)' }}>
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Three Steps to Launch</h2>
            <p className="section-subtitle">
              From zero to a polished landing page in under 60 seconds.
              No account needed. No credit card required.
            </p>
          </ScrollAnimation>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <ScrollAnimation key={i} delay={i * 150} className="scale-up">
                <div className="step-card tilt-hover">
                  <div className="step-number">{s.num}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Loved by Thousands</h2>
            <p className="section-subtitle">
              Don't just take our word for it. Here's what our users have to say about
              building landing pages with PageCraft.
            </p>
          </ScrollAnimation>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <ScrollAnimation key={i} delay={i * 120} className="scale-up">
                <div className="testimonial-card card-shine">
                  <div className="testimonial-stars">
                    <HiStar /><HiStar /><HiStar /><HiStar /><HiStar />
                  </div>
                  <p>"{t.text}"</p>
                  <div className="testimonial-author">
                    <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                    <div className="testimonial-info">
                      <h4>{t.name}</h4>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>10,000+</h3>
                <p>Pages Generated</p>
              </div>
              <div className="stat-item">
                <h3>5,200+</h3>
                <p>Active Users</p>
              </div>
              <div className="stat-item">
                <h3>98%</h3>
                <p>Satisfaction Rate</p>
              </div>
              <div className="stat-item">
                <h3>30 Sec</h3>
                <p>Average Build Time</p>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Showcase 3 - Wide Image */}
      <section className="section">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Beautiful on Every Screen</h2>
            <p className="section-subtitle">
              Every page is automatically optimized for mobile, tablet, and desktop.
              Your visitors get a perfect experience no matter how they browse.
            </p>
          </ScrollAnimation>
          <ScrollAnimation className="scale-up" delay={200}>
            <div className="showcase-image" style={{ maxWidth: '100%' }}>
              <img
                src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&h=500&fit=crop"
                alt="Responsive web design displayed on multiple devices"
                style={{ height: 440, width: '100%' }}
              />
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Pricing */}
      <section className="section" style={{ background: 'var(--gradient-bg)' }}>
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Simple, Transparent Pricing</h2>
            <p className="section-subtitle">
              Start free and upgrade as you grow. No hidden fees, no surprises.
            </p>
          </ScrollAnimation>
          <div className="pricing-grid">
            <ScrollAnimation delay={0} className="scale-up">
              <div className="pricing-card tilt-hover">
                <h3>Starter</h3>
                <div className="pricing-price">$0<span>/forever</span></div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>Perfect for getting started</p>
                <ul className="pricing-features">
                  <li><HiCheck className="check-icon" /> Unlimited page generation</li>
                  <li><HiCheck className="check-icon" /> 8 color themes</li>
                  <li><HiCheck className="check-icon" /> HTML download</li>
                  <li><HiCheck className="check-icon" /> Mobile responsive output</li>
                  <li><HiCheck className="check-icon" /> Community support</li>
                </ul>
                <Link to="/generator" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                  Get Started Free
                </Link>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={100} className="scale-up">
              <div className="pricing-card featured tilt-hover">
                <span className="pricing-badge">Most Popular</span>
                <h3>Professional</h3>
                <div className="pricing-price">$12<span>/month</span></div>
                <p style={{ opacity: 0.85, marginBottom: 20 }}>For growing businesses</p>
                <ul className="pricing-features">
                  <li><HiCheck className="check-icon" /> Everything in Starter</li>
                  <li><HiCheck className="check-icon" /> Custom fonts & colors</li>
                  <li><HiCheck className="check-icon" /> Multi-page websites</li>
                  <li><HiCheck className="check-icon" /> Contact form integration</li>
                  <li><HiCheck className="check-icon" /> Priority email support</li>
                  <li><HiCheck className="check-icon" /> Remove PageCraft branding</li>
                </ul>
                <button className="btn" style={{ width: '100%', justifyContent: 'center', background: '#fff', color: 'var(--primary)', fontWeight: 700 }}>
                  Coming Soon
                </button>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={200} className="scale-up">
              <div className="pricing-card tilt-hover">
                <h3>Agency</h3>
                <div className="pricing-price">$39<span>/month</span></div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>For teams and agencies</p>
                <ul className="pricing-features">
                  <li><HiCheck className="check-icon" /> Everything in Pro</li>
                  <li><HiCheck className="check-icon" /> Team collaboration</li>
                  <li><HiCheck className="check-icon" /> Client management</li>
                  <li><HiCheck className="check-icon" /> White-label export</li>
                  <li><HiCheck className="check-icon" /> API access</li>
                  <li><HiCheck className="check-icon" /> Dedicated account manager</li>
                </ul>
                <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                  Coming Soon
                </button>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <ScrollAnimation className="scale-up">
            <div className="cta-section">
              <h2>Ready to Build Your Page?</h2>
              <p>Join 5,000+ freelancers who create stunning landing pages in seconds. No sign-up needed.</p>
              <Link to="/generator" className="btn btn-lg">
                Start Building Now <HiArrowRight />
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  );
}
