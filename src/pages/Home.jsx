import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight, Star, Award, ShieldCheck, Clock, Stethoscope,
  Zap, Activity, Layers, Mail, Phone, Send, MapPin,
  HeartPulse, CheckCircle, Users, Smile, Building2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/hero.png';

/* ── Motion helpers ─────────────────────────────────────────── */
const fadeUp   = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };
const fadeLeft = { hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } };
const scale    = { hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1 } };

const stagger  = (delay = 0.1) => ({
  visible: { transition: { staggerChildren: delay } }
});

function Section({ children, style, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      variants={stagger()}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      style={style}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ── HERO ───────────────────────────────────────────────────── */
function Hero() {
  return (
    <section style={{
      minHeight: '91vh',
      display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      paddingBottom: '2rem',
    }}>
      {/* Background orbs */}
      <div style={{ position: 'absolute', top: '-8rem',  right: '-12rem', width: '60rem', height: '60rem', borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,71,161,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-6rem', left: '-8rem',  width: '42rem', height: '42rem', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,49,120,0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 0.88fr', gap: '4rem', alignItems: 'center' }}>

        {/* ─ Left copy ─ */}
        <Section>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <span className="badge badge-primary" style={{ marginBottom: '1.75rem' }}>✦ Premium Oral Care Since 2009</span>
          </motion.div>

          <motion.h1 variants={fadeUp} transition={{ duration: 0.55, delay: 0.05 }} className="text-display" style={{ fontFamily: 'var(--font-display)', marginBottom: '1.5rem' }}>
            The Sanctuary<br />
            <span style={{ background: 'linear-gradient(135deg, #003178 0%, #1565c0 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              of Smile.
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }} style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.78, maxWidth: '44ch', marginBottom: '2.5rem' }}>
            Experience dental excellence in a curated environment designed for your serenity.
            Precision technology meets meditative clinical care.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.45, delay: 0.15 }} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/booking" className="btn btn-primary" style={{ padding: '0.95rem 2rem' }}>
              Reserve a Session <ArrowRight size={16} />
            </Link>
            <Link to="/services" className="btn btn-outline" style={{ padding: '0.95rem 2rem' }}>
              Explore Services
            </Link>
          </motion.div>

          {/* Trust bar */}
          <motion.div variants={fadeUp} transition={{ duration: 0.45, delay: 0.2 }}
            style={{ display: 'flex', gap: '2.5rem', marginTop: '3rem', paddingTop: '2.5rem', borderTop: '1px solid rgba(0,49,120,0.08)', flexWrap: 'wrap' }}>
            {[
              { icon: Users,    val: '5,000+', label: 'Happy Patients' },
              { icon: Smile,    val: '98%',    label: 'Serenity Score' },
              { icon: Building2, val: '15+',   label: 'Years Practice' },
            ].map(({ icon: Icon, val, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '0.65rem', background: 'var(--primary-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={15} color="var(--primary)" />
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', color: 'var(--primary)', lineHeight: 1 }}>{val}</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: '0.2rem' }}>{label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </Section>

        {/* ─ Right card ─ */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          style={{ position: 'relative' }}
          className="md-hidden"
        >
          <div style={{
            borderRadius: '2.25rem', overflow: 'hidden',
            boxShadow: '0 40px 90px rgba(0,49,120,0.18)',
            border: '1px solid rgba(255,255,255,0.85)',
          }}>
            <img
              src={heroImage}
              alt="Premium dental procedure"
              loading="lazy"
              decoding="async"
              style={{ width: '100%', height: '22rem', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '1.6rem', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: 'var(--primary-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <HeartPulse size={14} color="var(--primary)" />
                </div>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem' }}>AI-Driven Diagnostics</span>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                Preventative care powered by machine learning — outcomes that feel like magic.
              </p>
            </div>
          </div>

          {/* Floating rating card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', bottom: '5.5rem', left: '-2.5rem',
              background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.9)', borderRadius: '1.25rem',
              padding: '0.9rem 1.2rem', boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div style={{ display: 'flex', gap: '2px', marginBottom: '0.3rem' }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={11} fill="#f59e0b" color="#f59e0b" />)}
            </div>
            <p style={{ fontSize: '0.78rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>Rated 4.9 / 5.0</p>
            <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>by 2,400+ verified patients</p>
          </motion.div>

          {/* Award badge */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', top: '2rem', right: '-2rem',
              background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.9)', borderRadius: '1.25rem',
              padding: '0.7rem 1rem', boxShadow: 'var(--shadow-md)',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}
          >
            <Award size={18} color="var(--primary)" />
            <div>
              <p style={{ fontSize: '0.72rem', fontWeight: 800, lineHeight: 1.2 }}>Award Winner</p>
              <p style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>Best Clinic 2025</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── FEATURES STRIP ─────────────────────────────────────────── */
function FeaturesStrip() {
  const items = [
    { icon: ShieldCheck, label: 'Surgical-Grade Sterile' },
    { icon: Clock,       label: 'Zero Waiting Policy' },
    { icon: Award,       label: 'Board-Certified Experts' },
    { icon: Activity,    label: 'AI-Aided Diagnostics' },
    { icon: HeartPulse,  label: 'Anxiety-Free Environment' },
  ];
  return (
    <div style={{ background: 'var(--surface-card)', borderTop: '1px solid rgba(0,49,120,0.06)', borderBottom: '1px solid rgba(0,49,120,0.06)', overflow: 'hidden' }}>
      <div className="container" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1.25rem' }}>
        {items.map(({ icon: Icon, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <div style={{ width: '1.75rem', height: '1.75rem', borderRadius: '0.5rem', background: 'var(--primary-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon size={14} color="var(--primary)" />
            </div>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── SERVICES ───────────────────────────────────────────────── */
const SERVICES = [
  { icon: Zap,         title: 'Laser Restoration',       desc: 'Painless micro-restoration of tooth enamel using precision laser technology — no drill, no anxiety.' },
  { icon: Activity,    title: 'Biological Orthodontics',  desc: 'Align your smile in harmony with facial bone structure and airway anatomy for lifelong health.' },
  { icon: Layers,      title: '3D Porcelain Mastery',     desc: 'Custom-milled porcelain veneers designed to match the natural luminescence and translucency of your teeth.' },
  { icon: ShieldCheck, title: 'Preventative Hygiene',     desc: 'Evidence-based biannual protocols to preserve your oral ecosystem and prevent systemic inflammation.' },
  { icon: Stethoscope, title: 'Sedation Dentistry',       desc: 'A relaxing, anxiety-free clinical experience for those with dental sensitivity or complex procedures.' },
  { icon: HeartPulse,  title: 'Gum Architecture',         desc: 'Sculpting the gum line to enhance smile symmetry, frame your teeth, and support periodontal health.' },
];

function Services() {
  return (
    <section id="services" className="section-lg">
      <div className="container">
        <Section>
          <motion.div variants={fadeUp} className="text-center" style={{ marginBottom: '4rem' }}>
            <span className="eyebrow">What We Offer</span>
            <h2 className="text-h1" style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
              Signature Services
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '52ch', margin: '0 auto', lineHeight: 1.75 }}>
              Bespoke dental care tailored to your unique biological blueprint, aesthetic vision, and long-term wellness goals.
            </p>
          </motion.div>

          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <motion.div key={i} variants={fadeUp} transition={{ duration: 0.45, delay: i * 0.07 }}
                className="service-card">
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.9rem', background: 'var(--primary-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.25s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.querySelector('svg').style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--primary-pale)'; e.currentTarget.querySelector('svg').style.color = 'var(--primary)'; }}>
                  <s.icon size={20} color="var(--primary)" style={{ transition: 'color 0.25s' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', marginTop: '0.25rem' }}>{s.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.75, flex: 1 }}>{s.desc}</p>
                <Link to="/booking" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'gap 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.gap = '0.65rem'}
                  onMouseLeave={e => e.currentTarget.style.gap = '0.4rem'}>
                  Book Now <ArrowRight size={13} />
                </Link>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>
    </section>
  );
}

/* ── ABOUT ──────────────────────────────────────────────────── */
function About() {
  return (
    <section id="about" style={{ background: 'var(--surface-card)', padding: '7rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }} className="md-col-1">

          {/* Image grid */}
          <Section>
            <motion.div variants={scale} transition={{ duration: 0.6 }}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=500"
                alt="Clinic interior" style={{ borderRadius: '1.75rem', objectFit: 'cover', height: '18rem', width: '100%', boxShadow: 'var(--shadow-md)' }} />
              <img src="https://images.unsplash.com/photo-1671721434946-ebcdabb28e87?auto=format&fit=crop&q=80&w=500"
                alt="Dental technology" style={{ borderRadius: '1.75rem', objectFit: 'cover', height: '18rem', width: '100%', marginTop: '2rem', boxShadow: 'var(--shadow-md)' }} />
            </motion.div>
          </Section>

          {/* Copy */}
          <Section>
            <motion.div variants={fadeUp}>
              <span className="eyebrow">Our Philosophy</span>
              <h2 className="text-h1" style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem' }}>
                The Ethereal Clinic Experience
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Our clinic was designed by award-winning architects with one brief: eliminate anxiety through design.
                Every material, texture, and scent is curated to lower cortisol and promote profound calm during treatment.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
              {[
                { val: '15+', label: 'Years of Mastery' },
                { val: '98%', label: 'Patient Serenity' },
                { val: '5K+', label: 'Smiles Crafted' },
                { val: '0',   label: 'Waiting Time Policy' },
              ].map(s => (
                <div key={s.val} style={{ padding: '1.2rem', background: 'var(--surface)', borderRadius: '1.1rem', border: '1px solid rgba(0,49,120,0.06)' }}>
                  <p style={{ fontSize: '1.7rem', fontWeight: 900, fontFamily: 'var(--font-display)', color: 'var(--primary)', lineHeight: 1 }}>{s.val}</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.3rem' }}>{s.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp}>
              <Link to="/booking" className="btn btn-primary">Schedule a Consultation</Link>
            </motion.div>
          </Section>
        </div>
      </div>
    </section>
  );
}

/* ── TESTIMONIALS ───────────────────────────────────────────── */
function Testimonials() {
  const reviews = [
    { name: 'Sarah Chen',   role: 'UX Designer',        text: 'The atmosphere alone is worth the visit. I actually look forward to my appointments now. Truly transformative.', rating: 5 },
    { name: 'Marcus Klein', role: 'Managing Architect',  text: 'Exceptional precision and care. My smile transformation has been life-changing. The highest standard I\'ve experienced.', rating: 5 },
    { name: 'Aisha Patel',  role: 'Cardiologist',        text: "As a medical professional, I'm extremely particular. Aura Dental exceeded every clinical and aesthetic expectation.", rating: 5 },
  ];

  return (
    <section style={{ padding: '7rem 0' }}>
      <div className="container">
        <Section>
          <motion.div variants={fadeUp} className="text-center" style={{ marginBottom: '3.5rem' }}>
            <span className="eyebrow">Patient Voices</span>
            <h2 className="text-h1" style={{ fontFamily: 'var(--font-display)' }}>What Our Patients Say</h2>
          </motion.div>

          <div className="grid-3">
            {reviews.map((r, i) => (
              <motion.div key={i} variants={fadeUp} transition={{ delay: i * 0.1 }}
                className="testimonial-card">
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[...Array(r.rating)].map((_, j) => <Star key={j} size={13} fill="#f59e0b" color="#f59e0b" />)}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.75, flex: 1, fontStyle: 'italic' }}>"{r.text}"</p>
                <div style={{ paddingTop: '0.75rem', borderTop: '1px solid rgba(0,49,120,0.06)' }}>
                  <p style={{ fontWeight: 700, fontSize: '0.9rem', fontFamily: 'var(--font-display)' }}>{r.name}</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{r.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>
    </section>
  );
}

/* ── CONTACT ────────────────────────────────────────────────── */
function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('http://localhost:5000/api/inquiries', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" style={{ background: 'var(--surface-card)', padding: '7rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '5rem', alignItems: 'start' }} className="md-col-1">

          {/* ─ Info ─ */}
          <Section>
            <motion.div variants={fadeLeft}>
              <span className="eyebrow">Get in Touch</span>
              <h2 className="text-h1" style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem' }}>
                Begin Your Journey to Wellness.
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2.5rem' }}>
                Our concierge team is ready to answer your questions and guide you towards the ideal care plan. Expect a response within 24 hours.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { Icon: MapPin, label: 'Our Location',     val: '123 Ethereal Way, Wellness District, AC 94107' },
                { Icon: Phone,  label: 'Rapid Care Line',  val: '+1 (234) 567-890',            href: 'tel:+1234567890' },
                { Icon: Mail,   label: 'Digital Concierge', val: 'concierge@auradental.com',   href: 'mailto:concierge@auradental.com' },
              ].map(({ Icon, label, val, href }) => (
                <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '2.6rem', height: '2.6rem', borderRadius: '0.85rem', background: 'var(--primary-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={16} color="var(--primary)" />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{label}</p>
                    {href ? (
                      <a href={href} style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{val}</a>
                    ) : (
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{val}</p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </Section>

          {/* ─ Form ─ */}
          <Section>
            <motion.div variants={scale} transition={{ duration: 0.5 }}
              style={{ background: 'var(--surface)', borderRadius: '2.25rem', padding: '2.5rem', boxShadow: 'var(--shadow-lg)', border: '1px solid rgba(0,49,120,0.05)' }}>

              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: '2.5rem 0' }}>
                  <div style={{ width: '4.5rem', height: '4.5rem', borderRadius: '50%', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                    <CheckCircle size={32} color="#065f46" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.75rem' }}>Inquiry Received</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    Our concierge team will reach out within 24 hours.
                  </p>
                  <button onClick={() => setStatus('idle')} className="btn btn-outline" style={{ marginTop: '2rem' }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '0.25rem' }}>Send a Message</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>All fields are required.</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input className="form-input" required placeholder="Jane Doe" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input className="form-input" type="email" required placeholder="jane@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">How Can We Help?</label>
                      <textarea className="form-input" required placeholder="Tell us about your needs or concerns…" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                    </div>

                    {status === 'error' && (
                      <p style={{ fontSize: '0.8rem', color: '#dc2626', background: '#fef2f2', padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '1px solid #fecaca' }}>
                        Something went wrong. Please try again shortly.
                      </p>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }} disabled={status === 'loading'}>
                      {status === 'loading'
                        ? <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span className="animate-spin" style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} />
                            Sending…
                          </span>
                        : <><Send size={15} /> Send Inquiry</>
                      }
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </Section>
        </div>
      </div>
    </section>
  );
}

/* ── CTA BANNER ─────────────────────────────────────────────── */
function CTABanner() {
  return (
    <section style={{ padding: '4rem 0 6rem' }}>
      <div className="container">
        <Section>
          <motion.div variants={scale} transition={{ duration: 0.55 }} className="cta-banner">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: '#fff', marginBottom: '1rem', position: 'relative' }}>
              Ready to Transform Your Smile?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.72)', maxWidth: '52ch', margin: '0 auto 2.25rem', lineHeight: 1.75, fontSize: '1rem', position: 'relative' }}>
              Join thousands of patients who have discovered what dental care can truly feel like. Your first step to a better smile starts here.
            </p>
            <Link to="/booking" className="btn btn-white" style={{ position: 'relative' }}>
              Book Your First Session <ArrowRight size={16} />
            </Link>
          </motion.div>
        </Section>
      </div>
    </section>
  );
}

/* ── HOME PAGE ──────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Hero />
      <FeaturesStrip />
      <Services />
      <About />
      <Testimonials />
      <CTABanner />
      <Contact />
    </>
  );
}

export { Services, About, Contact };
