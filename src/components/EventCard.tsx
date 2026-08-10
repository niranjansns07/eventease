import { Calendar, Clock, MapPin, Ticket, User, Users } from 'lucide-react';
import { IEvent } from '../types';

interface EventCardProps {
  key?: string;
  event: IEvent;
  onViewDetails: (event: IEvent) => void;
  onRegister: (event: IEvent) => void;
  isRegistered?: boolean;
}

export function EventCard({ event, onViewDetails, onRegister, isRegistered }: EventCardProps) {
  const seatsRemaining = Math.max(0, event.maxParticipants - event.registeredCount);
  const fillPercentage = Math.min(100, Math.round((event.registeredCount / event.maxParticipants) * 100));
  const isFull = seatsRemaining === 0;

  return (
    <div className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col h-full group border border-white/10 relative">
      {/* Featured Ribbon */}
      {event.featured && (
        <div className="absolute top-3 left-3 z-20 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1">
          ★ Featured Event
        </div>
      )}

      {/* Poster Image Container */}
      <div className="relative h-48 overflow-hidden bg-slate-900">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

        {/* Category Badge */}
        <div className="absolute bottom-3 left-3 z-10 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/15 text-[11px] font-semibold text-indigo-300">
          {event.category}
        </div>

        {/* Seat Badge */}
        <div className="absolute bottom-3 right-3 z-10">
          <span
            className={`text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md border ${
              isFull
                ? 'bg-rose-950/80 border-rose-500/40 text-rose-300'
                : 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
            }`}
          >
            {isFull ? 'Sold Out' : `${seatsRemaining} Seats Left`}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 leading-snug">
            {event.title}
          </h3>

          <p className="text-xs text-slate-300/80 line-clamp-2 mt-2 leading-relaxed">
            {event.description}
          </p>

          {/* Meta Details */}
          <div className="mt-4 space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>{event.date} • {event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <User className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Host: <strong className="text-slate-200">{event.organizerName}</strong></span>
            </div>
          </div>
        </div>

        {/* Seat Availability Bar */}
        <div className="space-y-1.5 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3 text-indigo-400" />
              Capacity Filled
            </span>
            <span className="font-semibold text-slate-200">
              {event.registeredCount} / {event.maxParticipants} ({fillPercentage}%)
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: `${fillPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => onViewDetails(event)}
            className="flex-1 glass-button-secondary py-2 rounded-xl text-xs font-semibold text-center hover:text-white transition"
          >
            View Details
          </button>

          <button
            onClick={() => onRegister(event)}
            disabled={isFull && !isRegistered}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              isRegistered
                ? 'bg-emerald-600/80 text-white border border-emerald-400/40'
                : isFull
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'glass-button-primary text-white shadow-md'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>{isRegistered ? 'Registered ✓' : isFull ? 'Full' : 'Register'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
