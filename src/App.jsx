import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Sparkles, Phone, Menu, X, Globe, Share2, MapPin } from 'lucide-react';
import Home, { Services, About, Contact } from './pages/Home';
import Booking from './pages/Booking';
import AdminDashboard from './pages/AdminDashboard';
import BookingForm from './components/BookingForm';

/* ── Scroll to hash / top on route change ───────────────────── */
function ScrollHandler() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);
  return null;
}

/* ── Navbar ──────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Home',     to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About',    to: '/about' },
  { label: 'Contact',  to: '/contact' },
  { label: 'Booking',  to: '/booking' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header className="navbar" style={{ padding: scrolled ? '0.55rem 0' : '1rem 0' }}>
        <div className="container">
          <div className="nav-inner" style={{
            boxShadow: scrolled
              ? '0 8px 32px rgba(0,49,120,0.12), inset 0 0 0 1px rgba(255,255,255,0.35)'
              : '0 2px 14px rgba(0,49,120,0.07), inset 0 0 0 1px rgba(255,255,255,0.35)',
          }}>
            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
              <span style={{
                width: '2.1rem', height: '2.1rem', borderRadius: '50%',
                background: 'linear-gradient(135deg, #003178, #1565c0)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(0,49,120,0.3)',
                flexShrink: 0,
              }}>
                <Sparkles size={13} color="#fff" />
              </span>
              <span style={{
                fontFamily: 'var(--font-display)', fontWeight: 900,
                fontSize: '1.1rem', color: 'var(--primary)', letterSpacing: '-0.03em',
              }}>
                Aura Dental
              </span>
            </Link>

            {/* Desktop links */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: '0.1rem' }} className="md-hidden">
              {NAV_LINKS.map(l => (
                <Link key={l.label} to={l.to} className="nav-link">
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
              <a href="tel:+1234567890"
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.82rem' }}
                className="lg-hidden">
                <Phone size={14} /> +1 234 567 890
              </a>
              <Link to="/booking" className="btn btn-primary" style={{ padding: '0.58rem 1.3rem', fontSize: '0.85rem' }}>
                Book Session
              </Link>
              {/* Hamburger – visible on mobile */}
              <button
                onClick={() => setOpen(!open)}
                style={{
                  width: '2.1rem', height: '2.1rem', borderRadius: '50%',
                  background: 'var(--surface-low)',
                  display: 'none',
                  alignItems: 'center', justifyContent: 'center',
                  border: '1px solid rgba(0,49,120,0.1)',
                }}
                className="md-show"
                aria-label="Toggle menu"
              >
                {open ? <X size={15} /> : <Menu size={15} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {open && (
        <div className="mobile-menu" onClick={() => setOpen(false)}>
          <div className="mobile-menu-panel" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--surface-low)' }}>
              <span style={{ width: '1.8rem', height: '1.8rem', borderRadius: '50%', background: 'linear-gradient(135deg, #003178, #1565c0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={11} color="#fff" />
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--primary)', fontSize: '1rem' }}>Aura Dental</span>
            </div>
            {NAV_LINKS.map(l => (
              <Link key={l.label} to={l.to} className="mobile-menu-link" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--surface-low)' }}>
              <a href="tel:+1234567890" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                <Phone size={15} /> +1 (234) 567-890
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ── Footer ──────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: 'var(--surface-card)', borderTop: '1px solid rgba(0,49,120,0.07)', paddingTop: '4rem' }}>
      <div className="container" style={{ paddingBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr 1.4fr', gap: '3rem' }} className="md-col-1">

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <span style={{ width: '1.9rem', height: '1.9rem', borderRadius: '50%', background: 'linear-gradient(135deg, #003178, #1565c0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={12} color="#fff" />
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--primary)', fontSize: '1rem', letterSpacing: '-0.02em' }}>
                Aura Dental
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '28ch' }}>
              Redefining clinical care through curated sanctuaries, biological science, and uncompromising excellence since 2009.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.5rem' }}>
              {[Share2, Globe].map((Icon, i) => (
                <button key={i} style={{
                  width: '2.1rem', height: '2.1rem', borderRadius: '50%',
                  background: 'var(--surface-low)', border: '1px solid rgba(0,49,120,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary-pale)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface-low)'; }}>
                  <Icon size={13} color="var(--text-secondary)" />
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.18em', color: 'var(--text-muted)', marginBottom: '1.1rem' }}>Experience</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { label: 'Signature Services', to: '/services' },
                { label: 'Our Philosophy',     to: '/about' },
                { label: 'Reserve a Session',  to: '/booking' },
                { label: 'Get in Touch',       to: '/contact' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admin */}
          <div>
            <p style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.18em', color: 'var(--text-muted)', marginBottom: '1.1rem' }}>Admin</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { label: 'Concierge Hub',      to: '/admin' },
                { label: 'Session Registry',   to: '/admin' },
                { label: 'Patient Inquiries',  to: '/admin' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.18em', color: 'var(--text-muted)', marginBottom: '1.1rem' }}>Find Us</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { Icon: MapPin, text: '123 Ethereal Way, Wellness District, AC 94107' },
                { Icon: Phone,  text: '+1 (234) 567-890', href: 'tel:+1234567890' },
                { Icon: Globe,  text: 'concierge@auradental.com', href: 'mailto:concierge@auradental.com' },
              ].map(({ Icon, text, href }) => (
                <div key={text} style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '1.8rem', height: '1.8rem', borderRadius: '0.55rem', background: 'var(--primary-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '0.05rem' }}>
                    <Icon size={12} color="var(--primary)" />
                  </div>
                  {href ? (
                    <a href={href} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 600 }}>{text}</a>
                  ) : (
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{text}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className="divider" style={{ margin: '2.5rem 0 1.5rem' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>© 2026 Aura Dental Sanctuary. Professional-grade clinical care.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map(t => (
              <span key={t} style={{ fontSize: '0.73rem', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── App Root ────────────────────────────────────────────────── */
export default function App() {
  return (
    <Router>
      <ScrollHandler />
      <div className="page-bg" />
      <Navbar />
      <main style={{ paddingTop: '5.5rem' }}>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/services"   element={<Services />} />
          <Route path="/about"      element={<About />} />
          <Route path="/contact"    element={<Contact />} />
          <Route path="/booking"    element={<Booking />} />
          <Route path="/booking-form" element={<BookingForm />} />
          <Route path="/admin"      element={<AdminDashboard />} />
          <Route path="*" element={
            <div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', textAlign: 'center', padding: '2rem' }}>
              <p style={{ fontSize: '6rem', fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--primary)', lineHeight: 1, opacity: 0.15, marginBottom: '-1rem' }}>404</p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>Page Not Found</h1>
              <p style={{ color: 'var(--text-secondary)' }}>The page you're looking for doesn't exist.</p>
              <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>Return Home</Link>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
