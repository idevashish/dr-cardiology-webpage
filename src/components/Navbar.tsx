import { useState } from 'react';
import { HeartPulse, Phone, Menu, X, AlertCircle } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Dr. Dave', href: '#about' },
  { label: 'Heart Health & Care', href: '#heart-health' },
  { label: 'Hospital & Staff', href: '#hospital' },
  { label: 'Location', href: '#location' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <>
      <div className="emergency-bar">
        <div className="container emergency-bar-inner">
          <span className="emergency-pill">
            <AlertCircle size={14} />
            Chest pain or acute cardiac symptoms? Call 911 immediately.
          </span>
          <span>
            Beacon Heart &amp; Vascular Institute • Boston, MA (USA) • Mon–Fri 8:00 AM – 6:00 PM EST
          </span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="brand-logo">
            <div className="brand-mark" aria-hidden="true">
              <HeartPulse size={22} />
            </div>
            <div className="brand-text">
              <strong>Dr. John Dave, MD</strong>
              <span>FACC • Interventional Cardiology</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="tel:+16175550192" className="btn btn-secondary" style={{ padding: '9px 16px', fontSize: '0.86rem' }}>
              <Phone size={15} />
              (617) 555-0192
            </a>
            <a href="#contact" className="btn btn-primary" style={{ padding: '9px 18px', fontSize: '0.86rem' }}>
              Book Consultation
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={() => setMenuOpen(false)}
          >
            Book Consultation
          </a>
        </div>
      </header>
    </>
  );
}
