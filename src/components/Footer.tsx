import { Calendar, Heart, Mail, MapPin, Phone, ShieldCheck, Sparkles } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export function Footer({ setCurrentView }: FooterProps) {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-slate-950/80 backdrop-blur-2xl text-slate-300 pt-16 pb-12 overflow-hidden">
      {/* Decorative Glow Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Event<span className="text-gradient">Ease</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              EventEase is the next-generation event management platform empowering Participants, Organizers, and Admins with seamless discovery, glassmorphic analytics, and seat ticketing.
            </p>
            <div className="flex items-center gap-2 text-xs text-indigo-300 font-semibold bg-indigo-950/50 p-2 rounded-xl border border-indigo-500/20 w-fit">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Role-Based Access Control Active</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentView('home')} className="hover:text-indigo-400 transition">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('events')} className="hover:text-indigo-400 transition">
                  Explore Events
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('about')} className="hover:text-indigo-400 transition">
                  About Platform
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('contact')} className="hover:text-indigo-400 transition">
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Role Portals */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">System Portals</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                <span className="text-slate-300 font-medium">Admin Control Panel</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                <span className="text-slate-300 font-medium">Organizer Event Hub</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span className="text-slate-300 font-medium">Participant Booking Portal</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Contact info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact & Updates</h4>
            <div className="space-y-1.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>support@eventease.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span>+1 (800) 555-EVENT</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                <span>San Francisco, CA & Global Cloud</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex gap-1.5">
                <input
                  type="email"
                  placeholder="Enter email for event updates..."
                  className="glass-input px-3 py-1.5 rounded-xl text-xs flex-1"
                />
                <button className="glass-button-primary px-3 py-1.5 rounded-xl text-xs font-bold text-white shrink-0">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 EventEase Management Inc. All Rights Reserved.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>and Glassmorphism UI for Modern Events</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
