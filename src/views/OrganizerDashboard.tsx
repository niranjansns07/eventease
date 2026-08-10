import { useState } from 'react';
import {
  Calendar,
  CheckCircle,
  Clock,
  Edit,
  LayoutDashboard,
  LogOut,
  Plus,
  PlusCircle,
  Ticket,
  Trash2,
  User,
  Users,
} from 'lucide-react';
import { IEvent, IRegistration, IUser } from '../types';

interface OrganizerDashboardProps {
  user: IUser;
  events: IEvent[];
  registrations: IRegistration[];
  onOpenCreateEvent: () => void;
  onEditEvent: (event: IEvent) => void;
  onDeleteEvent: (eventId: string) => void;
  onLogout: () => void;
}

export function OrganizerDashboard({
  user,
  events,
  registrations,
  onOpenCreateEvent,
  onEditEvent,
  onDeleteEvent,
  onLogout,
}: OrganizerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'my-events' | 'registrations' | 'profile'>('dashboard');

  // Filter events created by this organizer
  const myEvents = events.filter(e => e.organizerId === user.id);
  const myEventIds = myEvents.map(e => e.id);
  const myRegistrations = registrations.filter(r => myEventIds.includes(r.eventId));

  const totalSeats = myEvents.reduce((acc, curr) => acc + curr.maxParticipants, 0);
  const totalBooked = myEvents.reduce((acc, curr) => acc + curr.registeredCount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Glass Sidebar */}
        <div className="lg:col-span-1 glass-sidebar rounded-3xl p-6 space-y-6 h-fit border border-white/10">
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{user.fullName}</h3>
              <span className="text-[10px] text-indigo-400 font-semibold uppercase">Event Organizer</span>
            </div>
          </div>

          <nav className="space-y-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('my-events')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'my-events' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4" />
                My Events
              </span>
              <span className="bg-indigo-950 text-indigo-300 font-bold text-[10px] px-2 py-0.5 rounded-full border border-indigo-500/30">
                {myEvents.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('registrations')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'registrations' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Users className="w-4 h-4" />
                Attendee Roster
              </span>
              <span className="bg-emerald-950 text-emerald-300 font-bold text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/30">
                {myRegistrations.length}
              </span>
            </button>
          </nav>

          <button
            onClick={onOpenCreateEvent}
            className="w-full glass-button-primary py-3 rounded-2xl text-xs font-bold text-white shadow-xl flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Event</span>
          </button>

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
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">My Events</span>
                  <div className="text-2xl font-black text-white">{myEvents.length}</div>
                  <span className="text-[10px] text-indigo-400 font-semibold">Published Gathering(s)</span>
                </div>

                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Total Seats</span>
                  <div className="text-2xl font-black text-indigo-400">{totalSeats}</div>
                  <span className="text-[10px] text-slate-400">Total Capacity</span>
                </div>

                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Total Registrations</span>
                  <div className="text-2xl font-black text-emerald-400">{totalBooked}</div>
                  <span className="text-[10px] text-emerald-300 font-semibold">Confirmed Tickets</span>
                </div>

                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Occupancy Rate</span>
                  <div className="text-2xl font-black text-purple-400">
                    {totalSeats > 0 ? Math.round((totalBooked / totalSeats) * 100) : 0}%
                  </div>
                  <span className="text-[10px] text-purple-300">Average Capacity</span>
                </div>
              </div>

              {/* My Events Summary List */}
              <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">My Managed Events</h3>
                  <button
                    onClick={onOpenCreateEvent}
                    className="glass-button-primary px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    New Event
                  </button>
                </div>

                <div className="space-y-3">
                  {myEvents.map(event => (
                    <div
                      key={event.id}
                      className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <img src={event.image} alt={event.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                        <div>
                          <h4 className="text-sm font-bold text-white">{event.title}</h4>
                          <p className="text-xs text-slate-400">
                            {event.category} • {event.date} • Seats: {event.registeredCount}/{event.maxParticipants}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onDeleteEvent(event.id)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'my-events' && (
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">My Events Directory ({myEvents.length})</h3>
                <button onClick={onOpenCreateEvent} className="glass-button-primary px-4 py-2 rounded-xl text-xs font-bold text-white">
                  + Create Event
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myEvents.map(event => (
                  <div key={event.id} className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
                    <img src={event.image} alt={event.title} className="w-full h-32 rounded-xl object-cover" />
                    <h4 className="text-sm font-bold text-white">{event.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2">{event.description}</p>
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-white/10 text-slate-300">
                      <span>Seats: {event.registeredCount} / {event.maxParticipants}</span>
                      <button
                        onClick={() => onDeleteEvent(event.id)}
                        className="text-rose-400 hover:underline flex items-center gap-1 text-[11px]"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'registrations' && (
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white">Attendee Registrations Roster ({myRegistrations.length})</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="text-[10px] uppercase font-bold text-slate-400 bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="p-3">Ticket Code</th>
                      <th className="p-3">Event Title</th>
                      <th className="p-3">Participant Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Phone</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono">
                    {myRegistrations.map(reg => (
                      <tr key={reg.id} className="hover:bg-white/5 transition font-sans">
                        <td className="p-3 font-mono font-bold text-indigo-400">{reg.ticketCode}</td>
                        <td className="p-3 font-semibold text-white">{reg.eventTitle}</td>
                        <td className="p-3">{reg.participantName}</td>
                        <td className="p-3">{reg.participantEmail}</td>
                        <td className="p-3">{reg.participantPhone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
