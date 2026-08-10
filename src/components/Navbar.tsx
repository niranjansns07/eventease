import { useState } from 'react';
import { Calendar, LayoutDashboard, LogIn, LogOut, Menu, Sparkles, User, UserCheck, X } from 'lucide-react';
import { IUser } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  user: IUser | null;
  onOpenAuthModal: (mode?: 'login' | 'register', defaultRole?: 'admin' | 'organizer' | 'participant') => void;
  onLogout: () => void;
  onQuickDemoLogin: (role: 'admin' | 'organizer' | 'participant') => void;
}

export function Navbar({
  currentView,
  setCurrentView,
  user,
  onOpenAuthModal,
  onLogout,
  onQuickDemoLogin,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);

  const navigateTo = (view: string) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  const getDashboardViewName = () => {
    if (!user) return 'dashboard';
    if (user.role === 'admin') return 'admin-dashboard';
    if (user.role === 'organizer') return 'organizer-dashboard';
    return 'participant-dashboard';
  };

  return (
    <nav className="sticky top-0 z-40 glass-nav px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => navigateTo('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition">
            <div className="w-full h-full bg-slate-950/80 rounded-[10px] backdrop-blur-md flex items-center justify-center">
              <Calendar className="w-5 h-5 text-indigo-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
              Event<span className="text-gradient">Ease</span>
            </span>
            <span className="text-[10px] tracking-widest uppercase text-slate-400 font-semibold">
              Event Management Platform
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
          <button
            onClick={() => navigateTo('home')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              currentView === 'home'
                ? 'bg-indigo-600/80 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigateTo('events')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              currentView === 'events'
                ? 'bg-indigo-600/80 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Explore Events
          </button>
          <button
            onClick={() => navigateTo('about')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              currentView === 'about'
                ? 'bg-indigo-600/80 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            About
          </button>
          <button
            onClick={() => navigateTo('contact')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              currentView === 'contact'
                ? 'bg-indigo-600/80 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Contact
          </button>
        </div>

        {/* Right Section Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Quick Demo Role Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDemoMenuOpen(!demoMenuOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-950/60 text-indigo-300 border border-indigo-500/30 hover:border-indigo-400/60 transition shadow-inner"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Demo Login</span>
            </button>

            {demoMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 glass-card rounded-2xl p-2 border border-white/15 shadow-2xl z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 mb-1">
                  Instant Test Accounts
                </div>
                <button
                  onClick={() => {
                    onQuickDemoLogin('admin');
                    setDemoMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-purple-200 hover:bg-purple-900/40 flex items-center justify-between group transition"
                >
                  <span className="flex items-center gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-purple-400" />
                    Admin Role
                  </span>
                  <span className="text-[10px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded">
                    Full
                  </span>
                </button>

                <button
                  onClick={() => {
                    onQuickDemoLogin('organizer');
                    setDemoMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-indigo-200 hover:bg-indigo-900/40 flex items-center justify-between group transition"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    Organizer Role
                  </span>
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded">
                    Create
                  </span>
                </button>

                <button
                  onClick={() => {
                    onQuickDemoLogin('participant');
                    setDemoMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-emerald-200 hover:bg-emerald-900/40 flex items-center justify-between group transition"
                >
                  <span className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-emerald-400" />
                    Participant Role
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">
                    Register
                  </span>
                </button>
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigateTo(getDashboardViewName())}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition shadow-lg ${
                  currentView.includes('dashboard')
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-indigo-500/25'
                    : 'glass-button-secondary'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </button>

              <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                  {user.fullName.charAt(0)}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-semibold text-slate-200 leading-tight">
                    {user.fullName.split(' ')[0]}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  title="Logout"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition ml-1"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuthModal('login')}
                className="glass-button-secondary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5 text-indigo-400" />
                Login
              </button>

              <button
                onClick={() => onOpenAuthModal('register')}
                className="glass-button-primary px-4 py-2 rounded-xl text-xs font-semibold text-white"
              >
                Register
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-300 hover:bg-white/10"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
          <button
            onClick={() => navigateTo('home')}
            className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
          >
            Home
          </button>
          <button
            onClick={() => navigateTo('events')}
            className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
          >
            Explore Events
          </button>
          <button
            onClick={() => navigateTo('about')}
            className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
          >
            About
          </button>
          <button
            onClick={() => navigateTo('contact')}
            className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
          >
            Contact
          </button>

          {user ? (
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => navigateTo(getDashboardViewName())}
                className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 text-white flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                My Dashboard ({user.role})
              </button>
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out ({user.fullName})
              </button>
            </div>
          ) : (
            <div className="pt-2 border-t border-white/10 flex gap-2">
              <button
                onClick={() => {
                  onOpenAuthModal('login');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 glass-button-secondary py-2.5 rounded-xl text-xs font-semibold text-center"
              >
                Login
              </button>
              <button
                onClick={() => {
                  onOpenAuthModal('register');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 glass-button-primary py-2.5 rounded-xl text-xs font-semibold text-center text-white"
              >
                Register
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
