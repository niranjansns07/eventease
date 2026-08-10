import { useState } from 'react';
import { Calendar, Filter, MapPin, Search, SlidersHorizontal, Tag } from 'lucide-react';
import { EventCard } from '../components/EventCard';
import { ICategory, IEvent } from '../types';

interface EventsViewProps {
  events: IEvent[];
  categories: ICategory[];
  onViewDetails: (event: IEvent) => void;
  onRegister: (event: IEvent) => void;
  userRegistrationIds: string[];
}

export function EventsView({
  events,
  categories,
  onViewDetails,
  onRegister,
  userRegistrationIds,
}: EventsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  // Filtering Logic
  const filteredEvents = events.filter(event => {
    const matchesSearch =
      !searchQuery ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      event.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesLocation =
      !selectedLocation ||
      event.location.toLowerCase().includes(selectedLocation.toLowerCase());

    const matchesDate = !selectedDate || event.date === selectedDate;

    return matchesSearch && matchesCategory && matchesLocation && matchesDate;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8 pb-16">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-8 border border-white/10 text-center space-y-3 relative overflow-hidden">
        <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">Discover Opportunities</div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Explore All Upcoming Events</h1>
        <p className="text-xs sm:text-sm text-slate-300/80 max-w-xl mx-auto">
          Filter through tech summits, live musical performances, design galas, and hands-on workshops.
        </p>
      </div>

      {/* Filter Control Bar */}
      <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by event title, host, keyword..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs"
            />
          </div>

          {/* Location Filter */}
          <div className="relative">
            <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Filter by city or venue..."
              value={selectedLocation}
              onChange={e => setSelectedLocation(e.target.value)}
              className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs"
            />
          </div>

          {/* Date Picker Filter */}
          <div className="relative">
            <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              className="glass-input w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-slate-900"
            />
          </div>

          {/* Clear Filters Button */}
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedLocation('');
              setSelectedDate('');
            }}
            className="glass-button-secondary py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-2"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
            Reset All Filters
          </button>
        </div>

        {/* Category Pill Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 no-scrollbar">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            All Categories ({events.length})
          </button>

          {categories.map(cat => {
            const count = events.filter(e => e.category.toLowerCase() === cat.name.toLowerCase()).length;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                  selectedCategory === cat.name
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Events Card Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              onViewDetails={onViewDetails}
              onRegister={onRegister}
              isRegistered={userRegistrationIds.includes(event.id)}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-12 text-center space-y-4 border border-white/10">
          <div className="w-12 h-12 mx-auto rounded-full bg-slate-800 text-slate-400 flex items-center justify-center">
            <Filter className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Matching Events Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search query, location, or category selection to explore available gatherings.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedLocation('');
              setSelectedDate('');
            }}
            className="glass-button-primary px-6 py-2.5 rounded-xl text-xs font-bold text-white"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
