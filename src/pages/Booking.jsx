import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Mail, Phone, MessageSquare, Send, CheckCircle, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const SERVICES = [
  'Laser Restoration',
  'Biological Orthodontics',
  '3D Porcelain Veneers',
  'Preventative Hygiene',
  'Sedation Dentistry',
  'Gum Architecture',
  'General Consultation',
];

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

const STEPS = ['Personal Info', 'Appointment', 'Confirm'];

export default function Booking() {
  const [step, setStep]     = useState(0);
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [form, setForm]     = useState({
    name: '', email: '', phone: '',
    service: '', date: '', time: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const update = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const validateStep = () => {
    const errs = {};
    if (step === 0) {
      if (!form.name.trim())  errs.name  = 'Full name is required';
      if (!form.email.trim()) errs.email = 'Email address is required';
      else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    }
    if (step === 1) {
      if (!form.service) errs.service = 'Please select a service';
      if (!form.date)    errs.date    = 'Please choose a date';
      if (!form.time)    errs.time    = 'Please select a time slot';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => { if (validateStep()) setStep(s => s + 1); };
  const back = () => setStep(s => s - 1);

  const submit = async () => {
    setStatus('loading');
    try {
      const res = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, date: `${form.date} ${form.time}` }),
      });
      if (res.ok) setStatus('success');
      else setStatus('idle');
    } catch {
      setStatus('idle');
    }
  };

  /* ─ Success State ─ */
  if (status === 'success') {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring' }}>
          <div style={{ width: '5rem', height: '5rem', borderRadius: '50%', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.75rem' }}>
            <CheckCircle size={36} color="#065f46" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', marginBottom: '1rem' }}>Reservation Confirmed!</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '42ch', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Your appointment request for <strong>{form.service}</strong> on <strong>{form.date}</strong> at <strong>{form.time}</strong> has been received.
            Our team will contact you at <strong>{form.email}</strong> to finalize your session.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => { setStatus('idle'); setStep(0); setForm({ name:'',email:'',phone:'',service:'',date:'',time:'',message:'' }); }}
              className="btn btn-outline">
              Book Another
            </button>
            <Link to="/admin" className="btn btn-primary">View Dashboard</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ─ Form Layout ─ */
  return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '4rem 1.5rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '50ch' }}>
        <span className="eyebrow">Reservation System</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', marginBottom: '0.75rem' }}>
          Reserve Your Sanctuary
        </h1>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Complete the form below to schedule your premium dental session.
        </p>
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0', marginBottom: '3rem' }}>
        {STEPS.map((label, i) => (
          <React.Fragment key={label}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{
                width: '2.25rem', height: '2.25rem', borderRadius: '50%',
                background: i <= step ? 'var(--gradient-primary)' : 'var(--surface-mid)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', fontWeight: 700, color: i <= step ? '#fff' : 'var(--text-muted)',
                transition: 'all 0.3s ease',
                boxShadow: i === step ? '0 4px 16px rgba(0,49,120,0.25)' : 'none',
              }}>
                {i < step ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: i === step ? 'var(--primary)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ width: '4rem', height: '2px', background: i < step ? 'var(--primary)' : 'var(--surface-mid)', transition: 'background 0.3s ease', margin: '0 0.5rem', marginTop: '-1rem' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Form card */}
      <div style={{ width: '100%', maxWidth: '640px', background: 'var(--surface-card)', borderRadius: '2rem', padding: '2.5rem', boxShadow: 'var(--shadow-lg)' }}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.75rem', fontSize: '1.25rem' }}>Personal Information</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <Field label="Full Name" icon={User} error={errors.name}>
                  <input className="form-input" placeholder="Jane Doe" value={form.name} onChange={e => update('name', e.target.value)} />
                </Field>
                <Field label="Email Address" icon={Mail} error={errors.email}>
                  <input className="form-input" type="email" placeholder="jane@example.com" value={form.email} onChange={e => update('email', e.target.value)} />
                </Field>
                <Field label="Phone Number (optional)" icon={Phone}>
                  <input className="form-input" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => update('phone', e.target.value)} />
                </Field>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.75rem', fontSize: '1.25rem' }}>Select Your Session</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <Field label="Service Requested" error={errors.service}>
                  <div style={{ position: 'relative' }}>
                    <select className="form-input" style={{ appearance: 'none', cursor: 'pointer' }} value={form.service} onChange={e => update('service', e.target.value)}>
                      <option value="">Choose a service…</option>
                      {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={16} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }} />
                  </div>
                </Field>
                <Field label="Preferred Date" icon={Calendar} error={errors.date}>
                  <input className="form-input" type="date" value={form.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => update('date', e.target.value)} />
                </Field>
                <Field label="Preferred Time" error={errors.time}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                    {TIME_SLOTS.map(t => (
                      <button key={t} type="button" onClick={() => update('time', t)} style={{
                        padding: '0.5rem 0.25rem', borderRadius: '0.6rem', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
                        border: '1.5px solid',
                        borderColor: form.time === t ? 'var(--primary)' : 'transparent',
                        background: form.time === t ? 'var(--primary-pale)' : 'var(--surface-low)',
                        color: form.time === t ? 'var(--primary)' : 'var(--text-secondary)',
                        transition: 'all 0.2s',
                      }}>
                        {t}
                      </button>
                    ))}
                  </div>
                  {errors.time && <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.4rem' }}>{errors.time}</p>}
                </Field>
                <Field label="Additional Notes (optional)" icon={MessageSquare}>
                  <textarea className="form-input" placeholder="Any specific concerns or requests…" value={form.message} onChange={e => update('message', e.target.value)} style={{ minHeight: '100px' }} />
                </Field>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.75rem', fontSize: '1.25rem' }}>Confirm & Reserve</h3>
              <div style={{ background: 'var(--surface)', borderRadius: '1.25rem', padding: '1.75rem', marginBottom: '1.5rem' }}>
                {[
                  { label: 'Name',    val: form.name },
                  { label: 'Email',   val: form.email },
                  { label: 'Phone',   val: form.phone || '—' },
                  { label: 'Service', val: form.service },
                  { label: 'Date',    val: form.date },
                  { label: 'Time',    val: form.time },
                ].map(({ label, val }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid rgba(0,49,120,0.05)' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{val}</span>
                  </div>
                ))}
              </div>
              {form.message && (
                <div style={{ background: 'var(--surface)', borderRadius: '1rem', padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Note: </strong>{form.message}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          {step > 0 && (
            <button onClick={back} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
              Back
            </button>
          )}
          {step < 2 ? (
            <button onClick={next} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              Continue
            </button>
          ) : (
            <button onClick={submit} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} disabled={status === 'loading'}>
              {status === 'loading' ? 'Reserving…' : <><Send size={16} /> Confirm Reservation</>}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Shared Field component ─────────────────────────────────── */
function Field({ label, icon: Icon, error, children }) {
  return (
    <div className="form-group">
      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
        {Icon && <Icon size={12} />} {label}
      </label>
      {children}
      {error && <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem' }}>{error}</p>}
    </div>
  );
}
