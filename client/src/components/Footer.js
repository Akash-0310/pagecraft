import { Link } from 'react-router-dom';
import { MdRocketLaunch } from 'react-icons/md';
import { FaTwitter, FaGithub, FaLinkedinIn, FaDribbble, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="navbar-logo">
              <div className="logo-icon"><MdRocketLaunch /></div>
              <span>PageCraft</span>
            </Link>
            <p>
              The fastest way to create beautiful landing pages. Built for freelancers,
              loved by thousands. No code, no cost, no compromise.
            </p>
            <div className="social-links">
              <a href="#twitter" className="social-link" aria-label="Twitter"><FaTwitter /></a>
              <a href="#github" className="social-link" aria-label="GitHub"><FaGithub /></a>
              <a href="#linkedin" className="social-link" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href="#dribbble" className="social-link" aria-label="Dribbble"><FaDribbble /></a>
              <a href="#youtube" className="social-link" aria-label="YouTube"><FaYoutube /></a>
            </div>
            <div className="footer-newsletter">
              <p>Subscribe to our newsletter</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Enter your email" />
                <button>Subscribe</button>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <Link to="/">Home</Link>
            <Link to="/generator">Generator</Link>
            <Link to="/about">About</Link>
            <Link to="/resources">Resources</Link>
            <Link to="/faq">FAQ</Link>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <Link to="/resources">Guides</Link>
            <Link to="/resources">Templates</Link>
            <Link to="/resources">Tutorials</Link>
            <Link to="/resources">Case Studies</Link>
            <Link to="/faq">Help Center</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/about">Our Team</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/faq">Support</Link>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} PageCraft. All rights reserved. Made with passion in San Francisco.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#cookies">Cookies</a>
            <a href="#sitemap">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
