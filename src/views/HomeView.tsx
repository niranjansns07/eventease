import { useState } from 'react';
import { ArrowRight, Calendar, CheckCircle, Cpu, Globe, GraduationCap, Heart, Music, Palette, ShieldCheck, Sparkles, Ticket, Users, Zap } from 'lucide-react';
import { EventCard } from '../components/EventCard';
import { ICategory, IEvent, IUser } from '../types';

interface HomeViewProps {
  events: IEvent[];
  categories: ICategory[];
  user: IUser | null;
  onViewDetails: (event: IEvent) => void;
  onRegister: (event: IEvent) => void;
  onNavigate: (view: string) => void;
  onOpenCreateEvent: () => void;
  userRegistrationIds: string[];
}

export function HomeView({
  events,
  categories,
  user,
  onViewDetails,
  onRegister,
  onNavigate,
  onOpenCreateEvent,
  userRegistrationIds,
}: HomeViewProps) {
  const [selectedCat, setSelectedCat] = useState('All');

  const featuredEvents = events.filter(e => e.featured || e.registeredCount > 50).slice(0, 3);
  const upcomingEvents = events.slice(0, 6);

  const getCategoryIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'tech & ai': return <Cpu className="w-5 h-5 text-indigo-400" />;
      case 'music & festivals': return <Music className="w-5 h-5 text-pink-400" />;
      case 'business & networking': return <Globe className="w-5 h-5 text-sky-400" />;
      case 'arts & culture': return <Palette className="w-5 h-5 text-purple-400" />;
      case 'health & wellness': return <Heart className="w-5 h-5 text-emerald-400" />;
      case 'education & workshops': return <GraduationCap className="w-5 h-5 text-amber-400" />;
      default: return <Calendar className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="space-y-24 pb-16">
      {/* HERO SECTION */}
      <section className="relative pt-12 lg:pt-20 text-center max-w-5xl mx-auto px-4">
        {/* Top Glow Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-indigo-500/30 text-xs font-semibold text-indigo-300 mb-8 shadow-xl">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>The Premier Glassmorphism Event Management Platform</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
          Where Events Come <br />
          <span className="text-gradient">Alive & Unforgettable</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-300/90 max-w-2xl mx-auto leading-relaxed">
          Discover, create, and participate in world-class conferences, concerts, workshops, and networking summits with role-based real-time dashboard analytics.
        </p>

        {/* Hero CTA Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('events')}
            className="glass-button-primary px-8 py-4 rounded-2xl text-sm font-bold text-white shadow-2xl flex items-center gap-2 group"
          >
            <span>Explore Events</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => {
              if (!user) {
                onNavigate('events');
              } else if (user.role === 'participant') {
                onNavigate('events');
              } else {
                onOpenCreateEvent();
              }
            }}
            className="glass-button-secondary px-8 py-4 rounded-2xl text-sm font-bold flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-indigo-400" />
            <span>Create Event</span>
          </button>
        </div>

        {/* Live Platform Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 glass-card rounded-3xl border border-white/10 shadow-2xl">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-white">500+</div>
            <div className="text-xs text-slate-400 font-medium">Active Events</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-indigo-400">12,400+</div>
            <div className="text-xs text-slate-400 font-medium">Registered Attendees</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-purple-400">1,200+</div>
            <div className="text-xs text-slate-400 font-medium">Verified Organizers</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">99.8%</div>
            <div className="text-xs text-slate-400 font-medium">Satisfaction Rate</div>
          </div>
        </div>
      </section>

      {/* FEATURED EVENTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1">
              Curated Highlights
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Featured Glassmorphism Events</h2>
          </div>
          <button
            onClick={() => onNavigate('events')}
            className="text-xs font-bold text-indigo-300 hover:text-indigo-200 flex items-center gap-1"
          >
            <span>View All Events ({events.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              onViewDetails={onViewDetails}
              onRegister={onRegister}
              isRegistered={userRegistrationIds.includes(event.id)}
            />
          ))}
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-purple-400">Diversity in Themes</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Explore By Category</h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            From tech hackathons to soulful acoustic festivals, find the exact experience tailored to your passion.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <div
              key={cat.id}
              onClick={() => onNavigate('events')}
              className="glass-card glass-card-hover rounded-2xl p-5 text-center flex flex-col items-center gap-3 cursor-pointer group"
            >
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                {getCategoryIcon(cat.name)}
              </div>
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {cat.name}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW EVENTEASE WORKS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">Structured Ecosystem</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How EventEase Works</h2>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            EventEase operates on a clear 3-tier role hierarchy designed for maximum governance and effortless experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Admin Role */}
          <div className="glass-card rounded-3xl p-6 space-y-4 border border-purple-500/20 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-purple-950/80 border border-purple-500/40 text-purple-400 flex items-center justify-center font-bold text-lg">
              👑
            </div>
            <h3 className="text-lg font-bold text-white">1. Admin Control</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Maintains complete platform oversight. Approves or rejects new events, manages organizers and participants, views global analytics, and safeguards system integrity.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-white/10">
              <li className="flex items-center gap-2">✓ Global User Management</li>
              <li className="flex items-center gap-2">✓ Event & Category Approvals</li>
              <li className="flex items-center gap-2">✓ Real-time Platform Statistics</li>
            </ul>
          </div>

          {/* Organizer Role */}
          <div className="glass-card rounded-3xl p-6 space-y-4 border border-indigo-500/20 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-indigo-950/80 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold text-lg">
              📅
            </div>
            <h3 className="text-lg font-bold text-white">2. Organizer Portal</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Creates, edits, and manages hosted events. Sets seat capacities, tracks participant registration rosters, and monitors venue statistics effortlessly.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-white/10">
              <li className="flex items-center gap-2">✓ Full Event Lifecycle Control</li>
              <li className="flex items-center gap-2">✓ Seat Capacity Management</li>
              <li className="flex items-center gap-2">✓ Live Attendee Roster</li>
            </ul>
          </div>

          {/* Participant Role */}
          <div className="glass-card rounded-3xl p-6 space-y-4 border border-emerald-500/20 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold text-lg">
              🎟️
            </div>
            <h3 className="text-lg font-bold text-white">3. Participant Experience</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Explores upcoming events, filters by category/location, registers for seats with one click, receives digital ticket codes, and manages bookings.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-white/10">
              <li className="flex items-center gap-2">✓ 1-Click Seat Reservation</li>
              <li className="flex items-center gap-2">✓ Unique Ticket Codes</li>
              <li className="flex items-center gap-2">✓ Personal Attendance Records</li>
            </ul>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EVENTEASE */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="glass-card rounded-3xl p-8 lg:p-12 border border-white/15 bg-gradient-to-r from-slate-900/90 via-indigo-950/50 to-slate-900/90 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Built for Excellence
            </span>
            <h2 className="text-3xl font-extrabold text-white">Why Modern Event Hosts Trust EventEase</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              With ultra-fast search, transparent seat progress counters, role-based security, and glassmorphic UI, EventEase elevates every gathering into an unforgettable experience.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-200 pt-2">
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle className="w-4 h-4" /> 100% Reliable
              </span>
              <span className="flex items-center gap-1 text-indigo-400">
                <ShieldCheck className="w-4 h-4" /> Role Protected
              </span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('events')}
            className="glass-button-primary px-8 py-4 rounded-2xl text-sm font-bold text-white shadow-2xl shrink-0"
          >
            Explore Events Now
          </button>
        </div>
      </section>
    </div>
  );
}
