import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RefreshCcw, Search, Calendar, Clock, Activity,
  MessageSquare, Users, CheckCircle, Users2, Eye,
  TrendingUp, Clipboard, ChevronDown, ChevronUp
} from 'lucide-react';

const API = 'http://localhost:5000/api';

/* ── Stat Card ────────────────────────────────────────────── */
function StatCard({ icon: Icon, label, value, accent, sub }) {
  return (
    <div className="stat-card">
      <div style={{
        width: '2.85rem', height: '2.85rem', borderRadius: '0.85rem',
        background: `${accent}18`, display: 'flex', alignItems: 'center',
        justifyContent: 'center', flexShrink: 0,
      }}>
        <Icon size={20} color={accent} />
      </div>
      <div>
        <p style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
          {label}
        </p>
        <p style={{ fontSize: '1.85rem', fontWeight: 900, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', lineHeight: 1 }}>
          {value}
        </p>
        {sub && <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{sub}</p>}
      </div>
    </div>
  );
}

/* ── Appointment Row ─────────────────────────────────────── */
function ApptRow({ app, idx }) {
  const colors = ['#003178', '#0d47a1', '#1565c0', '#1976d2', '#1e88e5'];
  const color  = colors[idx % colors.length];
  const dateStr = (() => {
    try { return new Date(app.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }); }
    catch { return app.date || '—'; }
  })();
  const timeStr = (() => {
    try { return new Date(app.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
    catch { return '—'; }
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.04 }}
      className="appt-row"
    >
      {/* Avatar + info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: 0, flex: 1 }}>
        <div style={{
          width: '2.75rem', height: '2.75rem', borderRadius: '50%',
          background: `linear-gradient(135deg, ${color}, ${color}bb)`,
          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 900, fontFamily: 'var(--font-display)', fontSize: '1rem', flexShrink: 0,
        }}>
          {app.name.charAt(0).toUpperCase()}
        </div>
        <div style={{ minWidth: 0 }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{app.name}</p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{app.email}</p>
        </div>
      </div>

      {/* Meta */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', flexShrink: 0 }}>
        <div>
          <p style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Date</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.83rem', fontWeight: 600 }}>
            <Calendar size={12} color="var(--primary)" /> {dateStr}
          </div>
        </div>
        <div>
          <p style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Booked at</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.83rem', fontWeight: 600 }}>
            <Clock size={12} color="var(--primary)" /> {timeStr}
          </div>
        </div>
        <span className={`badge ${app.status === 'confirmed' ? 'badge-confirmed' : 'badge-pending'}`}>
          {app.status || 'pending'}
        </span>
      </div>
    </motion.div>
  );
}

/* ── Inquiry Row ─────────────────────────────────────────── */
function InquiryRow({ inq, idx }) {
  const [open, setOpen] = useState(false);
  const dateStr = (() => {
    try { return new Date(inq.created_at).toLocaleDateString(); }
    catch { return '—'; }
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.04 }}
      style={{
        background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)',
        overflow: 'hidden', boxShadow: 'var(--shadow-xs)',
        border: '1px solid rgba(255,255,255,0.8)',
        transition: 'box-shadow 0.28s ease',
      }}
    >
      <div
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem 1.5rem', cursor: 'pointer', gap: '1rem' }}
        onClick={() => setOpen(!open)}
      >
        <div style={{ minWidth: 0 }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.15rem' }}>{inq.name}</p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{inq.email}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{dateStr}</span>
          <div style={{ width: '1.9rem', height: '1.9rem', borderRadius: '50%', background: 'var(--surface-low)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {open ? <ChevronUp size={14} color="var(--text-secondary)" /> : <ChevronDown size={14} color="var(--text-secondary)" />}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '1rem 1.5rem 1.4rem', borderTop: '1px solid rgba(0,49,120,0.06)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.75, background: 'var(--surface)' }}>
              <p style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Message</p>
              {inq.message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── Main Dashboard ─────────────────────────────────────── */
export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [inquiries,    setInquiries]    = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [search,       setSearch]       = useState('');
  const [tab,          setTab]          = useState('appointments');

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [a, b] = await Promise.all([
        fetch(`${API}/appointments`).then(r => r.json()),
        fetch(`${API}/inquiries`).then(r => r.json()),
      ]);
      setAppointments(Array.isArray(a) ? a : []);
      setInquiries(Array.isArray(b) ? b : []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchAll(); }, []);

  const today     = new Date().toDateString();
  const todayCount = appointments.filter(a => { try { return new Date(a.date).toDateString() === today; } catch { return false; } }).length;
  const filtered   = appointments.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: '80vh', padding: '3.5rem 1.5rem 6rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2.75rem', flexWrap: 'wrap', gap: '1.25rem' }}>
          <div>
            <span className="eyebrow">Admin Area</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', letterSpacing: '-0.03em' }}>
              Concierge Hub
            </h1>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              Real-time overview of patient reservations and inquiries.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Search */}
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search patients…"
                style={{
                  paddingLeft: '2.5rem', paddingRight: '1rem',
                  padding: '0.65rem 1rem 0.65rem 2.5rem',
                  background: 'var(--surface-card)',
                  border: '1px solid rgba(0,49,120,0.10)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem', width: '220px', outline: 'none',
                  fontFamily: 'var(--font-body)', color: 'var(--text-primary)',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={e => { e.target.style.borderColor = 'var(--primary-light)'; e.target.style.boxShadow = '0 0 0 3px rgba(13,71,161,0.08)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(0,49,120,0.10)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            {/* Refresh */}
            <button
              onClick={fetchAll}
              title="Refresh"
              style={{
                width: '2.65rem', height: '2.65rem', borderRadius: '50%',
                background: 'var(--surface-card)', boxShadow: 'var(--shadow-xs)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid rgba(0,49,120,0.08)', cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--primary-pale)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--surface-card)'}
            >
              <RefreshCcw size={15} color="var(--text-secondary)" className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
          {[
            { icon: Clipboard,   label: 'Total Sessions',  value: appointments.length, accent: '#003178', sub: 'All time reservations' },
            { icon: Calendar,    label: "Today's Slots",   value: todayCount,           accent: '#059669', sub: `${new Date().toLocaleDateString()}` },
            { icon: MessageSquare, label: 'New Inquiries', value: inquiries.length,     accent: '#d97706', sub: 'Pending responses' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <StatCard {...s} />
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="tab-bar">
            <button
              className={`tab-btn ${tab === 'appointments' ? 'active' : ''}`}
              onClick={() => setTab('appointments')}
            >
              Sessions ({appointments.length})
            </button>
            <button
              className={`tab-btn ${tab === 'inquiries' ? 'active' : ''}`}
              onClick={() => setTab('inquiries')}
            >
              Inquiries ({inquiries.length})
            </button>
          </div>
          {tab === 'appointments' && search && (
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Showing {filtered.length} of {appointments.length} results
            </p>
          )}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>
              <div style={{ width: '2.5rem', height: '2.5rem', border: '3px solid var(--primary-pale)', borderTopColor: 'var(--primary)', borderRadius: '50%', margin: '0 auto 1.25rem', animation: 'spin 0.85s linear infinite' }} />
              <p>Synchronizing records…</p>
            </motion.div>
          ) : tab === 'appointments' ? (
            <motion.div key="appts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4.5rem 0', color: 'var(--text-muted)', background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)' }}>
                  <Clipboard size={32} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                  <p>{search ? `No patients matched "${search}"` : 'No sessions booked yet.'}</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {filtered.map((app, i) => <ApptRow key={app.id} app={app} idx={i} />)}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div key="inquiries" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {inquiries.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4.5rem 0', color: 'var(--text-muted)', background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)' }}>
                  <MessageSquare size={32} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                  <p>No inquiries received yet.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {inquiries.map((inq, i) => <InquiryRow key={inq.id} inq={inq} idx={i} />)}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
