import { useState } from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { HiMail, HiLocationMarker, HiPhone, HiClock } from 'react-icons/hi';
import { FaTwitter, FaLinkedinIn, FaGithub, FaDribbble } from 'react-icons/fa';
import ScrollAnimation from '../components/ScrollAnimation';

export default function Contact() {
  useDocumentTitle('Contact');

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus({ type: 'success', msg: data.message });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', msg: data.error });
      }
    } catch {
      setStatus({ type: 'error', msg: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-hero">
        <ScrollAnimation className="blur-in">
          <h1>Get In <span className="gradient-text">Touch</span></h1>
          <p>Have a question, feedback, or partnership idea? We'd love to hear from you. Our team responds within 24 hours.</p>
        </ScrollAnimation>
      </div>

      {/* Hero Image */}
      <section style={{ paddingBottom: 40 }}>
        <div className="container">
          <ScrollAnimation className="scale-up">
            <div className="showcase-image" style={{ maxWidth: 900, margin: '0 auto' }}>
              <img
                src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1000&h=380&fit=crop"
                alt="Person working at a modern desk with phone and laptop"
                style={{ height: 320, width: '100%', objectFit: 'cover' }}
              />
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="contact-wrapper">
            <ScrollAnimation className="fade-left">
              <div className="contact-info">
                <h2>Let's Talk</h2>
                <p>
                  Whether you have a question about features, need help customizing
                  your page, want to report a bug, or have a partnership idea —
                  our team is always ready to help.
                </p>

                <div className="contact-detail">
                  <div className="icon-box"><HiMail /></div>
                  <div className="detail-text">
                    <h4>Email Us</h4>
                    <p>hello@pagecraft.io</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="icon-box"><HiPhone /></div>
                  <div className="detail-text">
                    <h4>Call Us</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="icon-box"><HiLocationMarker /></div>
                  <div className="detail-text">
                    <h4>Visit Us</h4>
                    <p>123 Innovation Drive, San Francisco, CA 94107</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="icon-box"><HiClock /></div>
                  <div className="detail-text">
                    <h4>Business Hours</h4>
                    <p>Mon - Fri: 9AM - 6PM PST</p>
                  </div>
                </div>

                <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                  <p style={{ opacity: 0.8, fontSize: '0.9rem', marginBottom: 12 }}>Follow us on social media</p>
                  <div style={{ display: 'flex', gap: 12 }}>
                    {[FaTwitter, FaLinkedinIn, FaGithub, FaDribbble].map((Icon, i) => (
                      <a
                        key={i}
                        href="#social"
                        style={{
                          width: 40, height: 40, borderRadius: 10,
                          background: 'rgba(255,255,255,0.15)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: '#fff', fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                        aria-label="Social link"
                      >
                        <Icon />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation className="fade-right" delay={200}>
              <div className="contact-form-card">
                <h3>Send a Message</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      name="message"
                      placeholder="Tell us more about your question or feedback..."
                      rows="6"
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>

                  {status && (
                    <div className={`form-status ${status.type}`}>
                      {status.msg}
                    </div>
                  )}
                </form>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Map Image */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ScrollAnimation className="scale-up">
            <div className="contact-map">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200&h=400&fit=crop"
                alt="San Francisco city aerial view"
              />
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* FAQ Quick */}
      <section className="section" style={{ background: 'var(--gradient-bg)', paddingTop: 60 }}>
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Quick Answers</h2>
            <p className="section-subtitle">Common questions we get asked through the contact form.</p>
          </ScrollAnimation>
          <div className="values-grid" style={{ maxWidth: 900, margin: '0 auto' }}>
            {[
              { title: 'Response Time', desc: 'We respond to all messages within 24 hours during business days. Urgent issues are prioritized.', icon: <HiClock /> },
              { title: 'Technical Support', desc: 'Need help customizing your page? Include your HTML file or a screenshot and we\'ll help you out.', icon: <HiMail /> },
              { title: 'Partnerships', desc: 'Interested in integrating PageCraft or becoming a reseller? We\'re open to conversations.', icon: <HiLocationMarker /> },
            ].map((item, i) => (
              <ScrollAnimation key={i} delay={i * 100} className="scale-up">
                <div className="value-card card-shine">
                  <div className="value-icon" style={{ color: 'var(--primary)' }}>{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
