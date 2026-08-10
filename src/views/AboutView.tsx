import { Calendar, CheckCircle2, ShieldCheck, Sparkles, Users, Zap } from 'lucide-react';

export function AboutView() {
  return (
    <div className="max-w-5xl mx-auto px-4 lg:px-8 space-y-16 pb-16">
      {/* Header Banner */}
      <div className="text-center space-y-4 pt-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-indigo-500/30 text-xs font-semibold text-indigo-300">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>About EventEase Platform</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
          Empowering Event <span className="text-gradient">Creation & Community</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          EventEase is a modern Glassmorphism event platform built to seamlessly connect Participants, Event Organizers, and System Administrators into a unified ecosystem.
        </p>
      </div>

      {/* Purpose Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-8 space-y-4 border border-indigo-500/20">
          <div className="p-3 w-fit rounded-2xl bg-indigo-500/20 text-indigo-400 font-bold">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">How It Helps Organizers</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Organizers gain a comprehensive toolkit to publish events, manage maximum seat counts, track participant contact rosters, edit schedules, and analyze real-time attendance metrics.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 space-y-4 border border-purple-500/20">
          <div className="p-3 w-fit rounded-2xl bg-purple-500/20 text-purple-400 font-bold">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">How It Helps Participants</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Participants enjoy an effortless event discovery interface with keyword search, category filtering, instant 1-click ticket generation, and a centralized dashboard for managing active registrations.
          </p>
        </div>
      </div>

      {/* Role Hierarchy Overview */}
      <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6">
        <div className="text-center space-y-1">
          <h3 className="text-xl font-extrabold text-white">Platform Role Governance</h3>
          <p className="text-xs text-slate-400">Clear separation of responsibilities guarantees system security and data privacy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-purple-500/30 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-400">System Admin</div>
            <p className="text-xs text-slate-300">
              Highest authority. Manages users, approves/rejects pending events, oversees categories, and monitors platform-wide statistics.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-indigo-500/30 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">Event Organizer</div>
            <p className="text-xs text-slate-300">
              Creates and manages owned events, sets participant limits, views registered attendee lists, and tracks event metrics.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-emerald-500/30 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">Participant</div>
            <p className="text-xs text-slate-300">
              Browses approved events, registers for seats, receives unique digital ticket codes, and cancels bookings if plans change.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
