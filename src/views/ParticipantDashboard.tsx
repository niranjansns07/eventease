import { useState } from 'react';
import {
  Calendar,
  Clock,
  Compass,
  LayoutDashboard,
  LogOut,
  MapPin,
  Ticket,
  User,
  XCircle,
} from 'lucide-react';
import { IEvent, IRegistration, IUser } from '../types';

interface ParticipantDashboardProps {
  user: IUser;
  registrations: IRegistration[];
  events: IEvent[];
  onCancelRegistration: (id: string) => void;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

export function ParticipantDashboard({
  user,
  registrations,
  events,
  onCancelRegistration,
  onNavigate,
  onLogout,
}: ParticipantDashboardProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'my-registrations' | 'upcoming' | 'profile'>('dashboard');

  const myRegs = registrations.filter(r => r.participantId === user.id);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Glass Sidebar */}
        <div className="lg:col-span-1 glass-sidebar rounded-3xl p-6 space-y-6 h-fit border border-white/10">
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{user.fullName}</h3>
              <span className="text-[10px] text-emerald-400 font-semibold uppercase">Participant</span>
            </div>
          </div>

          <nav className="space-y-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'dashboard' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('my-registrations')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'my-registrations' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Ticket className="w-4 h-4" />
                My Registrations
              </span>
              <span className="bg-emerald-950 text-emerald-300 font-bold text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/30">
                {myRegs.length}
              </span>
            </button>

            <button
              onClick={() => onNavigate('events')}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-indigo-300 hover:bg-indigo-500/10 transition"
            >
              <Compass className="w-4 h-4" />
              <span>Browse Events Catalog</span>
            </button>
          </nav>

          <div className="pt-4 border-t border-white/10">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Workspace */}
        <div className="lg:col-span-4 space-y-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Stat Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">My Registrations</span>
                  <div className="text-2xl font-black text-emerald-400">{myRegs.length}</div>
                  <span className="text-[10px] text-emerald-300 font-semibold">Active Event Tickets</span>
                </div>

                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Upcoming Events</span>
                  <div className="text-2xl font-black text-indigo-400">{myRegs.length}</div>
                  <span className="text-[10px] text-slate-400">Scheduled to Attend</span>
                </div>

                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Pass Status</span>
                  <div className="text-2xl font-black text-white">Confirmed</div>
                  <span className="text-[10px] text-purple-400 font-semibold">Ready for Check-In</span>
                </div>
              </div>

              {/* My Registered Tickets List */}
              <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-emerald-400" />
                    My Active Event Tickets
                  </h3>
                  <button
                    onClick={() => onNavigate('events')}
                    className="glass-button-primary px-4 py-2 rounded-xl text-xs font-bold text-white"
                  >
                    + Discover More Events
                  </button>
                </div>

                {myRegs.length > 0 ? (
                  <div className="space-y-4">
                    {myRegs.map(reg => (
                      <div
                        key={reg.id}
                        className="p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold bg-emerald-950/80 text-emerald-300 px-2.5 py-0.5 rounded border border-emerald-500/30">
                              Ticket: {reg.ticketCode}
                            </span>
                            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded">
                              Confirmed Pass
                            </span>
                          </div>

                          <h4 className="text-base font-bold text-white">{reg.eventTitle}</h4>

                          <div className="text-xs text-slate-300 flex flex-wrap gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                              {reg.eventDate}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-pink-400" />
                              {reg.eventLocation}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => onCancelRegistration(reg.id)}
                          className="px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 border border-rose-500/40 text-rose-200 text-xs font-bold transition flex items-center gap-1.5 shrink-0"
                        >
                          <XCircle className="w-4 h-4" />
                          Cancel Ticket
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl bg-slate-900/50 text-center space-y-3">
                    <p className="text-xs text-slate-400">You have not registered for any events yet.</p>
                    <button
                      onClick={() => onNavigate('events')}
                      className="glass-button-primary px-6 py-2.5 rounded-xl text-xs font-bold text-white"
                    >
                      Browse Available Events Now
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'my-registrations' && (
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white">My Registrations ({myRegs.length})</h3>
              <div className="space-y-4">
                {myRegs.map(reg => (
                  <div key={reg.id} className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-emerald-400 text-xs font-bold">{reg.ticketCode}</span>
                      <button
                        onClick={() => onCancelRegistration(reg.id)}
                        className="text-rose-400 hover:underline text-xs"
                      >
                        Cancel
                      </button>
                    </div>
                    <h4 className="text-sm font-bold text-white">{reg.eventTitle}</h4>
                    <p className="text-xs text-slate-400">{reg.eventDate} • {reg.eventLocation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
