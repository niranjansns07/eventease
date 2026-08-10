import { FormEvent, useState } from 'react';
import { Calendar, CheckCircle2, Lock, Mail, Phone, ShieldCheck, Sparkles, User, UserCheck, X } from 'lucide-react';
import { UserRole } from '../types';

interface LoginRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
  initialRole?: UserRole;
  onLoginSubmit: (data: { email: string; password?: string; role?: UserRole }) => Promise<void>;
  onRegisterSubmit: (data: { fullName: string; email: string; phone: string; password?: string; role: UserRole }) => Promise<void>;
  onQuickDemoLogin: (role: UserRole) => void;
}

export function LoginRegisterModal({
  isOpen,
  onClose,
  initialMode = 'login',
  initialRole = 'participant',
  onLoginSubmit,
  onRegisterSubmit,
  onQuickDemoLogin,
}: LoginRegisterModalProps) {
  if (!isOpen) return null;

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleDemoFill = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'admin') {
      setEmail('admin@eventease.com');
      setPassword('admin123');
    } else if (role === 'organizer') {
      setEmail('organizer@eventease.com');
      setPassword('organizer123');
    } else {
      setEmail('participant@eventease.com');
      setPassword('participant123');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (mode === 'register') {
      if (!fullName || !email || !phone || !password) {
        setErrorMsg('Please fill in all required fields.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
    } else {
      if (!email || !password) {
        setErrorMsg('Please enter both email and password.');
        return;
      }
    }

    try {
      setLoading(true);
      if (mode === 'login') {
        await onLoginSubmit({ email, password, role: selectedRole });
      } else {
        await onRegisterSubmit({ fullName, email, phone, password, role: selectedRole });
      }
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in">
      <div className="relative w-full max-w-md glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-indigo-500/30 flex items-center justify-center">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-extrabold text-white">
            {mode === 'login' ? 'Welcome Back to EventEase' : 'Create EventEase Account'}
          </h3>
          <p className="text-xs text-slate-400">
            {mode === 'login'
              ? 'Select your role and log in to manage or explore events.'
              : 'Sign up to register for events or create your own.'}
          </p>
        </div>

        {/* Quick Demo Credentials Banner */}
        <div className="p-3 rounded-2xl bg-indigo-950/50 border border-indigo-500/30 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-indigo-300">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              1-Click Demo Fill
            </span>
            <span className="text-[10px] text-slate-400">Instant Access</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => {
                handleDemoFill('admin');
                onQuickDemoLogin('admin');
                onClose();
              }}
              className="py-1.5 px-2 rounded-xl text-[11px] font-semibold bg-purple-900/50 hover:bg-purple-800/80 text-purple-200 border border-purple-500/30 transition text-center"
            >
              👑 Admin
            </button>
            <button
              type="button"
              onClick={() => {
                handleDemoFill('organizer');
                onQuickDemoLogin('organizer');
                onClose();
              }}
              className="py-1.5 px-2 rounded-xl text-[11px] font-semibold bg-indigo-900/50 hover:bg-indigo-800/80 text-indigo-200 border border-indigo-500/30 transition text-center"
            >
              📅 Organizer
            </button>
            <button
              type="button"
              onClick={() => {
                handleDemoFill('participant');
                onQuickDemoLogin('participant');
                onClose();
              }}
              className="py-1.5 px-2 rounded-xl text-[11px] font-semibold bg-emerald-900/50 hover:bg-emerald-800/80 text-emerald-200 border border-emerald-500/30 transition text-center"
            >
              🎟️ Participant
            </button>
          </div>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="flex bg-slate-900/80 p-1 rounded-2xl border border-white/10">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'login' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'register' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        {/* Role Selector Pills */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Select Role</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setSelectedRole('admin')}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 border transition ${
                selectedRole === 'admin'
                  ? 'bg-purple-600/90 text-white border-purple-400 shadow-md shadow-purple-500/20'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole('organizer')}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 border transition ${
                selectedRole === 'organizer'
                  ? 'bg-indigo-600/90 text-white border-indigo-400 shadow-md shadow-indigo-500/20'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Organizer
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole('participant')}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 border transition ${
                selectedRole === 'participant'
                  ? 'bg-emerald-600/90 text-white border-emerald-400 shadow-md shadow-emerald-500/20'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              Participant
            </button>
          </div>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="+1 (555) 019-2831"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl glass-button-primary text-xs font-bold text-white shadow-xl flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{mode === 'login' ? 'Sign In to EventEase' : 'Complete Registration'}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
