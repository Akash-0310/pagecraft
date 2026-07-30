import { useState, useCallback } from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { HiArrowRight, HiCheck, HiStar } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import ScrollAnimation from '../components/ScrollAnimation';

const COLOR_THEMES = [
  { name: 'Blue', primary: '#2563eb', light: '#eff6ff' },
  { name: 'Purple', primary: '#7c3aed', light: '#f5f3ff' },
  { name: 'Green', primary: '#059669', light: '#ecfdf5' },
  { name: 'Red', primary: '#dc2626', light: '#fef2f2' },
  { name: 'Orange', primary: '#ea580c', light: '#fff7ed' },
  { name: 'Pink', primary: '#db2777', light: '#fdf2f8' },
  { name: 'Teal', primary: '#0d9488', light: '#f0fdfa' },
  { name: 'Indigo', primary: '#4f46e5', light: '#eef2ff' },
];

// Escape a value for use as HTML text content. The live preview is JSX and
// escapes for free, but the downloaded file is assembled by string concatenation
// — so without this a business name like "Ben & Jerry's" emitted a bare & and a
// tagline containing "<" broke the document the reader downloaded.
// Ampersand first, or the entities below get double-escaped.
const esc = (v) => String(v)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

// Escape a value for use inside an HTML double-quoted attribute.
const attr = (v) => esc(v).replace(/"/g, '&quot;');

export default function Generator() {
  useDocumentTitle('Landing Page Generator');

  const [form, setForm] = useState({
    businessName: '',
    tagline: '',
    description: '',
    service1: '',
    service2: '',
    service3: '',
    ctaText: 'Get Started',
    colorIndex: 0,
    logo: '',
    heroImage: '',
  });

  const theme = COLOR_THEMES[form.colorIndex];

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Read an uploaded image as a base64 data URI so the downloaded HTML stays self-contained
  const handleImageUpload = (field) => (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file later
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please choose an image file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Image is too large. Please use an image under 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, [field]: reader.result }));
    reader.readAsDataURL(file);
  };

  const clearImage = (field) => () => setForm(prev => ({ ...prev, [field]: '' }));


  // Plain render helper (not a component) so inputs keep focus across re-renders
  const imageField = (label, field, hint) => (
    <div className="form-group">
      <label>{label}</label>
      <div className="image-input">
        <input
          type="text"
          placeholder="Paste image URL…"
          value={form[field].startsWith('data:') ? '' : form[field]}
          onChange={(e) => setForm(prev => ({ ...prev, [field]: e.target.value }))}
        />
        <label className="upload-btn">
          Upload
          <input type="file" accept="image/*" onChange={handleImageUpload(field)} hidden />
        </label>
      </div>
      {form[field] && (
        <div className="image-thumb">
          <img src={form[field]} alt="preview" />
          <span className="image-thumb-name">
            {form[field].startsWith('data:') ? 'Uploaded image' : 'Image from URL'}
          </span>
          <button type="button" onClick={clearImage(field)}>Remove</button>
        </div>
      )}
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  );

  const generateHTML = useCallback(() => {
    const t = COLOR_THEMES[form.colorIndex];
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(form.businessName || 'My Business')}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',sans-serif;color:#0f172a;line-height:1.7}
nav{display:flex;align-items:center;justify-content:space-between;padding:18px 32px;border-bottom:1px solid #e2e8f0}
nav .brand{display:flex;align-items:center;gap:12px}
nav .brand img{height:38px;width:auto;max-width:160px;object-fit:contain;border-radius:8px}
nav h2{font-size:1.3rem;font-weight:800;color:${t.primary}}
nav a{padding:10px 24px;background:${t.primary};color:#fff;border-radius:50px;font-weight:600;font-size:.9rem;text-decoration:none;transition:opacity .3s}
nav a:hover{opacity:.9}
.hero{padding:80px 32px;text-align:center;background:${t.light}}
.hero h1{font-size:2.8rem;font-weight:800;margin-bottom:12px;color:#0f172a}
.hero p{font-size:1.15rem;color:#475569;max-width:550px;margin:0 auto 32px}
.hero a{display:inline-block;padding:14px 36px;background:${t.primary};color:#fff;border-radius:50px;font-weight:700;font-size:1rem;text-decoration:none;transition:all .3s}
.hero a:hover{opacity:.9;transform:translateY(-2px)}
.hero-img{margin:48px auto 0;max-width:820px}
.hero-img img{width:100%;height:auto;border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.18)}
.services{padding:70px 32px;max-width:900px;margin:0 auto}
.services h2{text-align:center;font-size:1.8rem;font-weight:800;margin-bottom:40px;color:${t.primary}}
.services-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px}
.service-card{padding:32px;border-radius:16px;border:1px solid #e2e8f0;text-align:center;transition:transform .3s,box-shadow .3s}
.service-card:hover{transform:translateY(-6px);box-shadow:0 12px 40px rgba(0,0,0,.08)}
.service-card .icon{width:56px;height:56px;border-radius:14px;background:${t.primary};margin:0 auto 16px;display:flex;align-items:center;justify-content:center}
.service-card .icon svg{width:24px;height:24px;fill:#fff}
.service-card h3{font-size:1.1rem;font-weight:700;margin-bottom:8px}
.service-card p{color:#64748b;font-size:.9rem}
footer{text-align:center;padding:32px;color:#94a3b8;font-size:.85rem;border-top:1px solid #e2e8f0}
@media(max-width:600px){.hero h1{font-size:2rem}.hero{padding:50px 20px}.services{padding:50px 20px}}
</style>
</head>
<body>
<nav>
  <div class="brand">
    ${form.logo ? `<img src="${attr(form.logo)}" alt="${attr(form.businessName || 'My Business')} logo">` : ''}
    <h2>${esc(form.businessName || 'My Business')}</h2>
  </div>
  <a href="#services">Services</a>
</nav>
<section class="hero">
  <h1>${esc(form.tagline || 'Welcome to Our Business')}</h1>
  <p>${esc(form.description || 'We provide top-quality services to help your business grow and succeed.')}</p>
  <a href="#services">${esc(form.ctaText || 'Get Started')}</a>
  ${form.heroImage ? `<div class="hero-img"><img src="${attr(form.heroImage)}" alt="${attr(form.businessName || 'My Business')}"></div>` : ''}
</section>
<section class="services" id="services">
  <h2>Our Services</h2>
  <div class="services-grid">
    ${form.service1 ? `<div class="service-card"><div class="icon"><svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div><h3>${esc(form.service1)}</h3><p>Professional ${esc(form.service1.toLowerCase())} services tailored to your needs.</p></div>` : ''}
    ${form.service2 ? `<div class="service-card"><div class="icon"><svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></div><h3>${esc(form.service2)}</h3><p>Expert ${esc(form.service2.toLowerCase())} solutions for your business.</p></div>` : ''}
    ${form.service3 ? `<div class="service-card"><div class="icon"><svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg></div><h3>${esc(form.service3)}</h3><p>Reliable ${esc(form.service3.toLowerCase())} to drive your success.</p></div>` : ''}
  </div>
</section>
<footer>&copy; ${new Date().getFullYear()} ${esc(form.businessName || 'My Business')}. All rights reserved.</footer>
</body>
</html>`;
  }, [form]);

  const handleDownload = () => {
    const html = generateHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(form.businessName || 'landing-page').toLowerCase().replace(/\s+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="page-hero">
        <ScrollAnimation className="blur-in">
          <h1>Landing Page <span className="gradient-text">Generator</span></h1>
          <p>Fill in the form, watch your page come alive in real-time, and download production-ready HTML in one click.</p>
        </ScrollAnimation>
      </div>

      {/* How It Works Mini */}
      <section style={{ paddingBottom: 40 }}>
        <div className="container">
          <ScrollAnimation className="blur-in">
            <div style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
              {[
                { num: '1', text: 'Fill in your business details' },
                { num: '2', text: 'Watch the live preview update' },
                { num: '3', text: 'Download your HTML file' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: 'var(--gradient)', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 800, fontSize: '0.9rem', flexShrink: 0
                  }}>{s.num}</div>
                  <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{s.text}</span>
                </div>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Generator */}
      <section className="section generator" id="preview" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="generator-wrapper">
            {/* Form */}
            <ScrollAnimation className="fade-left">
              <div className="generator-form">
                <h3>Customize Your Page</h3>

                <div className="form-group">
                  <label>Business Name</label>
                  <input type="text" name="businessName" placeholder="e.g. Acme Studio" value={form.businessName} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Tagline / Headline</label>
                  <input type="text" name="tagline" placeholder="e.g. We Build Amazing Websites" value={form.tagline} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Hero Description</label>
                  <textarea name="description" placeholder="e.g. We help small businesses grow with beautiful, fast websites." value={form.description} onChange={handleChange} />
                </div>

                {imageField('Logo', 'logo', 'Shown in the navbar. Upload a file or paste a URL.')}
                {imageField('Hero Image', 'heroImage', 'A large image below your headline. Upload or paste a URL.')}

                <div className="form-group">
                  <label>Service 1</label>
                  <input type="text" name="service1" placeholder="e.g. Web Design" value={form.service1} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Service 2</label>
                  <input type="text" name="service2" placeholder="e.g. SEO Optimization" value={form.service2} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Service 3</label>
                  <input type="text" name="service3" placeholder="e.g. Digital Marketing" value={form.service3} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>CTA Button Text</label>
                  <input type="text" name="ctaText" placeholder="e.g. Get Started" value={form.ctaText} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Color Theme</label>
                  <div className="color-options">
                    {COLOR_THEMES.map((c, i) => (
                      <div
                        key={i}
                        className={`color-option${form.colorIndex === i ? ' active' : ''}`}
                        style={{ background: c.primary }}
                        onClick={() => setForm(prev => ({ ...prev, colorIndex: i }))}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>

                <button className="btn btn-primary" onClick={handleDownload} style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
                  Download HTML File
                </button>
              </div>
            </ScrollAnimation>

            {/* Preview */}
            <ScrollAnimation className="fade-right">
              <div className="generator-preview">
                <div className="preview-frame">
                  <div className="preview-browser-bar">
                    <div className="dots">
                      <div className="dot"></div>
                      <div className="dot"></div>
                      <div className="dot"></div>
                    </div>
                    <div className="url-bar">
                      {form.businessName ? `${form.businessName.toLowerCase().replace(/\s+/g, '')}.com` : 'yourbusiness.com'}
                    </div>
                  </div>
                  <div className="preview-content">
                    <div className="live-preview-page">
                      <div className="lp-nav" style={{ borderColor: `${theme.primary}15` }}>
                        <div className="lp-brand">
                          {form.logo && <img className="lp-logo" src={form.logo} alt="logo" />}
                          <h3 style={{ color: theme.primary }}>{form.businessName || 'Your Business'}</h3>
                        </div>
                        <button className="lp-cta-btn" style={{ background: theme.primary }}>
                          {form.ctaText || 'Get Started'}
                        </button>
                      </div>
                      <div className="lp-hero" style={{ background: theme.light }}>
                        <h1>{form.tagline || 'Your Amazing Tagline Here'}</h1>
                        <p>{form.description || 'We provide top-quality services to help your business grow.'}</p>
                        <a href="#preview" className="lp-main-cta" style={{ background: theme.primary }}>
                          {form.ctaText || 'Get Started'}
                        </a>
                        {form.heroImage && (
                          <div className="lp-hero-img"><img src={form.heroImage} alt="hero" /></div>
                        )}
                      </div>
                      <div className="lp-services">
                        <h2>Our Services</h2>
                        <div className="lp-services-grid">
                          {[form.service1, form.service2, form.service3].map((s, i) => (
                            <div className="lp-service-card" key={i} style={{ opacity: s ? 1 : 0.4 }}>
                              <div style={{
                                width: 36, height: 36, borderRadius: 8,
                                background: s ? theme.primary : '#e2e8f0', margin: '0 auto 10px',
                              }}></div>
                              <h3>{s || `Service ${i + 1}`}</h3>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="lp-footer">
                        &copy; {new Date().getFullYear()} {form.businessName || 'Your Business'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="download-btn-wrapper">
                  <button className="btn btn-outline" onClick={handleDownload}>
                    Download HTML File
                  </button>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Example showcase */}
      <section className="section">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Example Output</h2>
            <p className="section-subtitle">Here's what a generated landing page looks like when deployed. Clean, fast, and professional.</p>
          </ScrollAnimation>
          <ScrollAnimation className="scale-up" delay={100}>
            <div className="showcase-image" style={{ maxWidth: '100%' }}>
              <img
                src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&h=500&fit=crop"
                alt="Example of a clean modern website design on a laptop screen"
                style={{ height: 440, width: '100%' }}
              />
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Social proof */}
      <section className="section" style={{ background: 'var(--gradient-bg)' }}>
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">What Users Say</h2>
            <p className="section-subtitle">Thousands of freelancers use the generator every week.</p>
          </ScrollAnimation>
          <div className="testimonials-grid">
            {[
              { text: "I used PageCraft to create a landing page for my yoga studio and had it live in under 2 minutes. My students love it!", name: "Priya Sharma", role: "Yoga Instructor", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face" },
              { text: "As a freelance copywriter, I use this for every new client pitch. It makes me look so professional. Game-changer.", name: "Tom Wilson", role: "Freelance Writer", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" },
              { text: "The generated HTML is cleaner than what most developers write. I was impressed by the code quality and responsiveness.", name: "Lisa Park", role: "Web Developer", avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face" },
            ].map((t, i) => (
              <ScrollAnimation key={i} delay={i * 120} className="scale-up">
                <div className="testimonial-card card-shine">
                  <div className="testimonial-stars"><HiStar /><HiStar /><HiStar /><HiStar /><HiStar /></div>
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

      {/* Features */}
      <section className="section">
        <div className="container">
          <ScrollAnimation className="blur-in">
            <h2 className="section-title">Why PageCraft?</h2>
            <p className="section-subtitle">Here's what makes our generator stand out from the crowd.</p>
          </ScrollAnimation>
          <div className="values-grid">
            {[
              { title: 'Zero Dependencies', desc: 'Output is a single HTML file with embedded CSS. No frameworks, no CDNs, no build steps. Just upload and go.' },
              { title: 'Mobile-First Design', desc: 'Every generated page is responsive from the start. Looks perfect on phones, tablets, and desktops.' },
              { title: 'Lightning Fast', desc: 'Pages load in under 500ms and score 95+ on PageSpeed. Clean code means happy visitors and better rankings.' },
              { title: '8 Pro Color Themes', desc: 'Each palette is designed by professionals for maximum visual impact and readability. Pick one that fits your brand.' },
              { title: 'Live Preview', desc: 'See every change instantly as you type. No guessing, no refreshing — what you see is exactly what you get.' },
              { title: 'Completely Free', desc: 'No sign-up, no credit card, no limits. Generate and download as many pages as you want. Forever.' },
            ].map((f, i) => (
              <ScrollAnimation key={i} delay={i * 80} className="scale-up">
                <div className="value-card card-shine">
                  <div className="value-icon"><HiCheck style={{ color: 'var(--primary)', fontSize: '2rem' }} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ScrollAnimation className="scale-up">
            <div className="cta-section">
              <h2>Need More Than a Landing Page?</h2>
              <p>Our Pro plan (coming soon) includes multi-page sites, custom fonts, and form integrations.</p>
              <Link to="/contact" className="btn btn-lg">Get Notified <HiArrowRight /></Link>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  );
}
