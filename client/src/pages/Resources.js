import { HiArrowRight } from 'react-icons/hi';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { Link } from 'react-router-dom';
import ScrollAnimation from '../components/ScrollAnimation';

const resources = [
  {
    tag: 'guide',
    title: 'Landing Page Best Practices for 2025',
    desc: 'Learn the key principles behind high-converting landing pages — from headline writing to CTA placement and visual hierarchy.',
    img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'tutorial',
    title: 'Customizing Your Generated Page',
    desc: 'A step-by-step walkthrough of modifying the HTML and CSS of your downloaded page — colors, fonts, layout, and more.',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'template',
    title: 'Portfolio Template Pack',
    desc: 'Three pre-designed portfolio layouts perfect for photographers, designers, and creative professionals.',
    img: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'video',
    title: 'PageCraft in 2 Minutes',
    desc: 'Watch the complete workflow — from opening the tool to deploying a live landing page — in under two minutes.',
    img: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'guide',
    title: 'SEO for Landing Pages: The Complete Guide',
    desc: 'Essential SEO tips to make sure your landing page ranks well on Google and drives organic traffic to your business.',
    img: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'tutorial',
    title: 'Deploying to Netlify in 3 Minutes',
    desc: 'Learn how to take your downloaded HTML file and deploy it live on Netlify for free. Includes custom domain setup.',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'case-study',
    title: 'How Sarah Grew Her Freelance Business 3x',
    desc: 'A real case study of how a freelance designer used PageCraft to create landing pages for 20+ clients in a single month.',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'guide',
    title: 'Color Psychology in Web Design',
    desc: 'Understand how color choices impact user behavior and conversions. Pick the right theme for your industry.',
    img: 'https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'video',
    title: 'Advanced Customization Techniques',
    desc: 'Deep dive into HTML/CSS techniques to add animations, custom sections, and interactive elements to your page.',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'template',
    title: 'Restaurant & Food Template',
    desc: 'A beautiful template for restaurants, cafes, and food businesses with menu grid, hours, and location sections.',
    img: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'tutorial',
    title: 'Adding a Contact Form with Formspree',
    desc: 'Step-by-step guide to adding a working contact form to your static HTML page using Formspree — no backend needed.',
    img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=350&fit=crop',
    link: '#'
  },
  {
    tag: 'case-study',
    title: 'Agency Workflow: 50 Pages in a Week',
    desc: 'How a small marketing agency used PageCraft to rapidly prototype landing pages for A/B testing campaigns.',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=350&fit=crop',
    link: '#'
  },
];

export default function Resources() {
  useDocumentTitle('Resources');

  return (
    <>
      <div className="page-hero">
        <ScrollAnimation className="blur-in">
          <h1>Resources & <span className="gradient-text">Learning</span></h1>
          <p>Guides, tutorials, templates, and case studies to help you create the perfect landing page and grow your business online.</p>
        </ScrollAnimation>
      </div>

      {/* Featured Resource */}
      <section style={{ paddingBottom: 60 }}>
        <div className="container">
          <ScrollAnimation className="scale-up">
            <div className="featured-resource">
              <img
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=700&h=450&fit=crop"
                alt="Laptop on desk with coffee and notebook - getting started guide"
              />
              <div className="featured-resource-body">
                <span className="resource-tag guide">Featured Guide</span>
                <h2>The Ultimate Guide to Building Your First Landing Page</h2>
                <p>
                  New to landing pages? This comprehensive guide covers everything from
                  choosing the right headline and call-to-action to picking colors that
                  convert. Includes real examples, design tips, and a step-by-step
                  walkthrough of the PageCraft generator.
                </p>
                <a href="#guide" className="btn btn-primary">
                  Read the Guide <HiArrowRight />
                </a>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* All Resources */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">All Resources</h2>
            <p className="section-subtitle">Browse our growing library of guides, tutorials, templates, and case studies.</p>
          </ScrollAnimation>

          <div className="resources-grid">
            {resources.map((r, i) => (
              <ScrollAnimation key={i} delay={i * 60} className="scale-up">
                <div className="resource-card card-shine">
                  <div className="img-zoom">
                    <img src={r.img} alt={r.title} className="resource-card-img" />
                  </div>
                  <div className="resource-card-body">
                    <span className={`resource-tag ${r.tag}`}>{r.tag.replace('-', ' ')}</span>
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                    <a href={r.link} className="resource-link">
                      Read More <HiArrowRight />
                    </a>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section" style={{ background: 'var(--gradient-bg)', paddingBottom: 60 }}>
        <div className="container" style={{ maxWidth: 700, textAlign: 'center' }}>
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Stay Updated</h2>
            <p className="section-subtitle">Get new templates, guides, and product updates delivered to your inbox. No spam, ever.</p>
            <div style={{ display: 'flex', gap: 12, maxWidth: 480, margin: '0 auto' }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  flex: 1,
                  padding: '14px 20px',
                  borderRadius: 50,
                  border: '1.5px solid var(--border)',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text)',
                  fontSize: '0.95rem',
                  fontFamily: 'inherit',
                  outline: 'none',
                }}
              />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <ScrollAnimation className="scale-up">
            <div className="cta-section">
              <h2>Ready to Put These to Use?</h2>
              <p>Take what you've learned and create your landing page now. It takes under 60 seconds.</p>
              <Link to="/generator" className="btn btn-lg">
                Open Generator <HiArrowRight />
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  );
}
