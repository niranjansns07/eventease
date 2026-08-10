import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Calendar,
  CheckCircle,
  CheckCircle2,
  FolderPlus,
  LayoutDashboard,
  LogOut,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { AdminStats, ICategory, IEvent, IRegistration, IUser } from '../types';

interface AdminDashboardProps {
  stats: AdminStats | null;
  events: IEvent[];
  users: IUser[];
  registrations: IRegistration[];
  categories: ICategory[];
  onApproveEvent: (eventId: string) => void;
  onRejectEvent: (eventId: string) => void;
  onDeleteEvent: (eventId: string) => void;
  onDeleteUser: (userId: string) => void;
  onCreateCategory: (categoryData: { name: string; description: string; icon?: string }) => void;
  onLogout: () => void;
}

export function AdminDashboard({
  stats,
  events,
  users,
  registrations,
  categories,
  onApproveEvent,
  onRejectEvent,
  onDeleteEvent,
  onDeleteUser,
  onCreateCategory,
  onLogout,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'users' | 'organizers' | 'participants' | 'events' | 'registrations' | 'categories' | 'reports'
  >('dashboard');

  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  const pendingEventsList = events.filter(e => e.status === 'pending');
  const organizersList = users.filter(u => u.role === 'organizer');
  const participantsList = users.filter(u => u.role === 'participant');

  const handleCategorySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (newCatName && newCatDesc) {
      onCreateCategory({ name: newCatName, description: newCatDesc });
      setNewCatName('');
      setNewCatDesc('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Glass Sidebar Menu */}
        <div className="lg:col-span-1 glass-sidebar rounded-3xl p-6 space-y-6 h-fit border border-white/10">
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Admin Hub</h3>
              <span className="text-[10px] text-purple-400 font-semibold uppercase">Platform Owner</span>
            </div>
          </div>

          <nav className="space-y-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'dashboard' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('events')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'events' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4" />
                All Events
              </span>
              {pendingEventsList.length > 0 && (
                <span className="bg-amber-500 text-slate-950 font-extrabold text-[10px] px-2 py-0.5 rounded-full">
                  {pendingEventsList.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'users' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>All Users ({users.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('organizers')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'organizers' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Organizers ({organizersList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('participants')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'participants' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Participants ({participantsList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('registrations')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'registrations' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Registrations ({registrations.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('categories')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'categories' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Tag className="w-4 h-4" />
              <span>Categories ({categories.length})</span>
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

        {/* Main Content Dashboard Workspace */}
        <div className="lg:col-span-4 space-y-8">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Stat Cards Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Total Users</span>
                  <div className="text-2xl font-black text-white">{users.length}</div>
                  <span className="text-[10px] text-purple-400 font-semibold">{organizersList.length} Org / {participantsList.length} Part</span>
                </div>

                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Total Events</span>
                  <div className="text-2xl font-black text-indigo-400">{events.length}</div>
                  <span className="text-[10px] text-emerald-400 font-semibold">{events.filter(e => e.status === 'approved').length} Active Approved</span>
                </div>

                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Total Bookings</span>
                  <div className="text-2xl font-black text-emerald-400">{registrations.length}</div>
                  <span className="text-[10px] text-slate-400">Confirmed Tickets</span>
                </div>

                <div className="glass-card rounded-3xl p-5 border border-white/10 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Pending Approvals</span>
                  <div className="text-2xl font-black text-amber-400">{pendingEventsList.length}</div>
                  <span className="text-[10px] text-amber-300">Requires Review</span>
                </div>
              </div>

              {/* Pending Approvals Review Section */}
              {pendingEventsList.length > 0 && (
                <div className="glass-card rounded-3xl p-6 border border-amber-500/30 bg-amber-950/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-amber-200 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-amber-400" />
                      Pending Event Approvals ({pendingEventsList.length})
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {pendingEventsList.map(event => (
                      <div
                        key={event.id}
                        className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-white">{event.title}</h4>
                          <div className="text-xs text-slate-400 flex flex-wrap gap-3">
                            <span>Category: <strong className="text-indigo-300">{event.category}</strong></span>
                            <span>Host: <strong className="text-purple-300">{event.organizerName}</strong></span>
                            <span>Date: <strong className="text-slate-200">{event.date}</strong></span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => onApproveEvent(event.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1 transition shadow"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Approve
                          </button>
                          <button
                            onClick={() => onRejectEvent(event.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-rose-900/80 hover:bg-rose-800 text-rose-200 text-xs font-bold flex items-center gap-1 transition"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Events Table */}
              <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
                <h3 className="text-base font-bold text-white">Platform Events Overview</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="text-[10px] uppercase font-bold text-slate-400 bg-white/5 border-b border-white/10">
                      <tr>
                        <th className="p-3">Event Title</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Host Organizer</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Seats Occupied</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {events.slice(0, 8).map(event => (
                        <tr key={event.id} className="hover:bg-white/5 transition">
                          <td className="p-3 font-semibold text-white">{event.title}</td>
                          <td className="p-3 text-indigo-300">{event.category}</td>
                          <td className="p-3 text-slate-300">{event.organizerName}</td>
                          <td className="p-3">{event.date}</td>
                          <td className="p-3 font-mono">{event.registeredCount} / {event.maxParticipants}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                event.status === 'approved'
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                                  : event.status === 'rejected'
                                  ? 'bg-rose-950 text-rose-300 border border-rose-500/30'
                                  : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                              }`}
                            >
                              {event.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => onDeleteEvent(event.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: USERS */}
          {activeTab === 'users' && (
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white">All Platform Users ({users.length})</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="text-[10px] uppercase font-bold text-slate-400 bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="p-3">Full Name</th>
                      <th className="p-3">Email Address</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Joined Date</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-white/5 transition">
                        <td className="p-3 font-semibold text-white">{u.fullName}</td>
                        <td className="p-3">{u.email}</td>
                        <td className="p-3">{u.phone}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              u.role === 'admin'
                                ? 'bg-purple-950 text-purple-300 border border-purple-500/30'
                                : u.role === 'organizer'
                                ? 'bg-indigo-950 text-indigo-300 border border-indigo-500/30'
                                : 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="p-3">{new Date(u.createdAt).toLocaleDateString()}</td>
                        <td className="p-3 text-right">
                          {u.role !== 'admin' && (
                            <button
                              onClick={() => onDeleteUser(u.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ORGANIZERS */}
          {activeTab === 'organizers' && (
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white">Event Organizers Roster ({organizersList.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {organizersList.map(org => {
                  const hostedCount = events.filter(e => e.organizerId === org.id).length;
                  return (
                    <div key={org.id} className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-white">{org.fullName}</h4>
                        <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded">
                          {hostedCount} Hosted Events
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{org.email} • {org.phone}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: PARTICIPANTS */}
          {activeTab === 'participants' && (
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white">Registered Participants ({participantsList.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {participantsList.map(part => {
                  const regCount = registrations.filter(r => r.participantId === part.id).length;
                  return (
                    <div key={part.id} className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-white">{part.fullName}</h4>
                        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                          {regCount} Bookings
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{part.email} • {part.phone}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: EVENTS */}
          {activeTab === 'events' && (
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">All Platform Events ({events.length})</h3>
              </div>

              <div className="space-y-3">
                {events.map(event => (
                  <div
                    key={event.id}
                    className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img src={event.image} alt={event.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <div>
                        <h4 className="text-sm font-bold text-white">{event.title}</h4>
                        <p className="text-xs text-slate-400">
                          {event.category} • Host: {event.organizerName} • Seats: {event.registeredCount}/{event.maxParticipants}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {event.status === 'pending' && (
                        <>
                          <button
                            onClick={() => onApproveEvent(event.id)}
                            className="px-3 py-1 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => onRejectEvent(event.id)}
                            className="px-3 py-1 rounded-xl bg-rose-900 text-rose-200 text-xs font-bold"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => onDeleteEvent(event.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: REGISTRATIONS */}
          {activeTab === 'registrations' && (
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white">Global Event Registrations ({registrations.length})</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="text-[10px] uppercase font-bold text-slate-400 bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="p-3">Ticket Code</th>
                      <th className="p-3">Event Title</th>
                      <th className="p-3">Participant Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Booking Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono">
                    {registrations.map(reg => (
                      <tr key={reg.id} className="hover:bg-white/5 transition font-sans">
                        <td className="p-3 font-mono font-bold text-emerald-400">{reg.ticketCode}</td>
                        <td className="p-3 font-semibold text-white">{reg.eventTitle}</td>
                        <td className="p-3">{reg.participantName}</td>
                        <td className="p-3">{reg.participantEmail}</td>
                        <td className="p-3">{new Date(reg.registrationDate).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 7: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              {/* Add Category Form */}
              <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FolderPlus className="w-5 h-5 text-indigo-400" />
                  Add New Event Category
                </h3>

                <form onSubmit={handleCategorySubmit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Category Name (e.g. Esports)"
                    value={newCatName}
                    onChange={e => setNewCatName(e.target.value)}
                    className="glass-input px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Brief description..."
                    value={newCatDesc}
                    onChange={e => setNewCatDesc(e.target.value)}
                    className="glass-input px-3 py-2 rounded-xl text-xs"
                  />
                  <button type="submit" className="glass-button-primary py-2 rounded-xl text-xs font-bold text-white">
                    Create Category
                  </button>
                </form>
              </div>

              {/* Categories Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categories.map(cat => (
                  <div key={cat.id} className="glass-card rounded-2xl p-4 border border-white/10 space-y-1">
                    <h4 className="text-sm font-bold text-white">{cat.name}</h4>
                    <p className="text-xs text-slate-400">{cat.description}</p>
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
