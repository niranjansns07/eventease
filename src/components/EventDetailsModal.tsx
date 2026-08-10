import { Calendar, Clock, Mail, MapPin, ShieldCheck, Ticket, User, Users, X } from 'lucide-react';
import { IEvent, IRegistration } from '../types';

interface EventDetailsModalProps {
  event: IEvent | null;
  onClose: () => void;
  onRegister: (event: IEvent) => void;
  onCancelRegistration?: (registrationId: string) => void;
  userRegistration?: IRegistration | null;
}

export function EventDetailsModal({
  event,
  onClose,
  onRegister,
  onCancelRegistration,
  userRegistration,
}: EventDetailsModalProps) {
  if (!event) return null;

  const seatsRemaining = Math.max(0, event.maxParticipants - event.registeredCount);
  const fillPercentage = Math.min(100, Math.round((event.registeredCount / event.maxParticipants) * 100));
  const isFull = seatsRemaining === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] glass-card rounded-3xl overflow-y-auto border border-white/20 shadow-2xl flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 rounded-full bg-slate-950/70 text-slate-300 hover:text-white hover:bg-slate-900 border border-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Poster Banner */}
        <div className="relative h-64 sm:h-72 w-full bg-slate-900">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>

          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-indigo-600/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">
                {event.category}
              </span>
              <span className="bg-emerald-950/90 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Event
              </span>
            </div>

            <span className="bg-slate-900/80 text-slate-200 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
              {event.registeredCount} / {event.maxParticipants} Seats Occupied
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-white leading-tight">{event.title}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-200">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Date & Time</span>
                  <span className="font-semibold text-white">{event.date} • {event.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-pink-500/20 text-pink-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Event Venue</span>
                  <span className="font-semibold text-white truncate block max-w-[200px]">{event.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Host Organizer</span>
                  <span className="font-semibold text-white">{event.organizerName}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Seat Availability</span>
                  <span className="font-semibold text-white">{seatsRemaining} seats available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Seat Capacity Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Seat Reservation Progress</span>
              <span className="font-bold text-slate-200">{fillPercentage}% Booked</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                style={{ width: `${fillPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">About This Event</h4>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{event.description}</p>
          </div>

          {/* User Registration Ticket Display (if registered) */}
          {userRegistration && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-teal-950/80 border border-emerald-500/30 text-emerald-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-emerald-300">
                  <Ticket className="w-4 h-4" />
                  Your Active Ticket Confirmation
                </span>
                <span className="text-xs font-mono font-bold bg-emerald-900/80 px-2 py-0.5 rounded border border-emerald-400/30">
                  {userRegistration.ticketCode}
                </span>
              </div>
              <p className="text-xs text-emerald-300/80">
                You are registered for this event! Present your ticket code at entry.
              </p>
            </div>
          )}

          {/* Action Button Footer */}
          <div className="pt-4 border-t border-white/10 flex items-center gap-3">
            {userRegistration ? (
              <button
                onClick={() => {
                  if (onCancelRegistration) {
                    onCancelRegistration(userRegistration.id);
                  }
                }}
                className="w-full py-3 rounded-2xl bg-rose-900/60 hover:bg-rose-900/90 border border-rose-500/40 text-rose-200 text-sm font-bold transition flex items-center justify-center gap-2"
              >
                Cancel My Registration
              </button>
            ) : (
              <button
                onClick={() => onRegister(event)}
                disabled={isFull}
                className={`w-full py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 shadow-xl transition ${
                  isFull
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'glass-button-primary text-white'
                }`}
              >
                <Ticket className="w-4 h-4" />
                <span>{isFull ? 'Event Reached Full Capacity' : 'Confirm & Register For Event'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
