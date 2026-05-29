import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import { BsSunFill, BsMoonFill } from 'react-icons/bs';
import { MdRocketLaunch } from 'react-icons/md';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { dark, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/faq', label: 'FAQ' },
    { to: '/resources', label: 'Resources' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <Link to="/" className="navbar-logo">
            <div className="logo-icon"><MdRocketLaunch /></div>
            <span>PageCraft</span>
          </Link>

          <div className="nav-links">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={location.pathname === link.to ? 'active' : ''}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav-right">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {dark ? <BsSunFill /> : <BsMoonFill />}
            </button>
            <Link to="/contact" className="btn btn-primary" style={{ padding: '10px 22px', fontSize: '0.85rem' }}>
              Get Started
            </Link>
            <button className="mobile-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <HiOutlineMenuAlt3 />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
          <HiX />
        </button>
        {links.map(link => (
          <Link key={link.to} to={link.to}>{link.label}</Link>
        ))}
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {dark ? <BsSunFill /> : <BsMoonFill />}
        </button>
      </div>
    </>
  );
}
