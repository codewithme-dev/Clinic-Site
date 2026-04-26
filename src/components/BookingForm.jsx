import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Calendar, User, Mail, Phone, MessageSquare, CheckCircle } from 'lucide-react';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', phone: '', date: '', message: '' });
      }
    } catch (error) {
      console.error('Booking error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="tonal-card ambient-shadow max-w-2xl mx-auto p-8 lg:p-12">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form 
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit} 
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-3xl font-display">Reserve Your Sanctuary.</h2>
              <p className="text-on-surface/60 text-sm">Fill in the details below to schedule your premium dental session.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-40 flex items-center gap-2">
                  <User size={14} /> Full Name
                </label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-surface-container border-none p-4 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-40 flex items-center gap-2">
                  <Mail size={14} /> Email Address
                </label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-surface-container border-none p-4 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-40 flex items-center gap-2">
                  <Phone size={14} /> Phone Number
                </label>
                <input 
                  type="tel" 
                  className="w-full bg-surface-container border-none p-4 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-40 flex items-center gap-2">
                  <Calendar size={14} /> Preferred Date
                </label>
                <input 
                  type="date" 
                  required
                  className="w-full bg-surface-container border-none p-4 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold opacity-40 flex items-center gap-2">
                <MessageSquare size={14} /> Additional Note
              </label>
              <textarea 
                className="w-full bg-surface-container border-none p-4 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all min-h-[120px]"
                placeholder="Any specific concerns or requests..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg"
            >
              {isSubmitting ? 'Processing...' : 'Confirm Reservation'} <Send size={18} />
            </button>
          </motion.form>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 space-y-6"
          >
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} />
            </div>
            <h2 className="text-4xl font-display">Success!</h2>
            <p className="text-on-surface/60 max-w-sm mx-auto">
              Your appointment request has been received. Our concierge will contact you shortly to finalize your visit.
            </p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="btn-secondary"
            >
              Book Another Session
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookingForm;
