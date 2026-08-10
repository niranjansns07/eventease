import { FormEvent, useState } from 'react';
import { Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';

interface ContactViewProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export function ContactView({ onShowToast }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      onShowToast('Please fill in your name, email, and message.', 'error');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onShowToast('Thank you! Your message has been sent to EventEase Support.', 'success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 space-y-12 pb-16 pt-8">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-indigo-500/30 text-xs font-semibold text-indigo-300">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>We're Here To Help</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Contact EventEase Team</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Have questions about organizing an event, account permissions, or platform features? Reach out anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Info Panel */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-6">
          <h3 className="text-base font-bold text-white">Get in Touch</h3>

          <div className="space-y-4 text-xs text-slate-300">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Email Support</span>
                <span className="font-medium text-white">support@eventease.com</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Phone Hotline</span>
                <span className="font-medium text-white">+1 (800) 555-EVENT</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-pink-500/20 text-pink-400 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Global HQ</span>
                <span className="font-medium text-white">San Francisco, CA, USA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="md:col-span-2 glass-card rounded-3xl p-6 sm:p-8 border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Your Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="glass-input w-full px-4 py-2.5 rounded-xl text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Email Address</label>
                <input
                  type="email"
                  placeholder="sarah@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="glass-input w-full px-4 py-2.5 rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Subject</label>
              <input
                type="text"
                placeholder="Inquiry about organizing a multi-day conference"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="glass-input w-full px-4 py-2.5 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Your Message</label>
              <textarea
                rows={4}
                placeholder="Describe your question or feedback..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="glass-input w-full p-3 rounded-xl text-xs"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl glass-button-primary text-xs font-bold text-white shadow-xl flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Sending Message...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
