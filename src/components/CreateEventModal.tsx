import { FormEvent, useState } from 'react';
import { Calendar, Clock, Image, MapPin, PlusCircle, Tag, Users, X } from 'lucide-react';
import { ICategory, IEvent } from '../types';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: ICategory[];
  onSubmit: (eventData: Partial<IEvent>) => Promise<void>;
}

const PRESET_IMAGES = [
  { name: 'Tech Conference', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Music Festival', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Business Pitch', url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Art Gallery', url: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Yoga Retreat', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Coding Masterclass', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80' },
];

export function CreateEventModal({ isOpen, onClose, categories, onSubmit }: CreateEventModalProps) {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Tech & AI');
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [date, setDate] = useState('2026-09-30');
  const [time, setTime] = useState('10:00 AM - 04:00 PM');
  const [location, setLocation] = useState('');
  const [maxParticipants, setMaxParticipants] = useState('150');
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title || !category || !date || !time || !location || !maxParticipants || !description) {
      setErrorMsg('Please fill in all event details.');
      return;
    }

    try {
      setLoading(true);
      await onSubmit({
        title,
        category,
        image,
        date,
        time,
        location,
        maxParticipants: Number(maxParticipants),
        description,
      });
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create event.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in">
      <div className="relative w-full max-w-xl max-h-[90vh] glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-indigo-400" />
            Create New Event
          </h3>
          <p className="text-xs text-slate-400">Fill in event specifications to publish on EventEase.</p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Event Title</label>
            <input
              type="text"
              placeholder="e.g. NextGen Developer Conference 2026"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="glass-input w-full px-4 py-2.5 rounded-xl text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="glass-input w-full px-3 py-2.5 rounded-xl text-xs bg-slate-900 text-slate-100"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name} className="bg-slate-900">
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Max Seat Capacity</label>
              <input
                type="number"
                placeholder="100"
                value={maxParticipants}
                onChange={e => setMaxParticipants(e.target.value)}
                className="glass-input w-full px-4 py-2.5 rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Date (YYYY-MM-DD)</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="glass-input w-full px-4 py-2 rounded-xl text-xs bg-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Time Range</label>
              <input
                type="text"
                placeholder="e.g. 09:00 AM - 05:00 PM"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="glass-input w-full px-4 py-2.5 rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Venue / Location</label>
            <input
              type="text"
              placeholder="e.g. Metropolitan Convention Center, San Francisco"
              value={location}
              onChange={e => setLocation(e.target.value)}
              className="glass-input w-full px-4 py-2.5 rounded-xl text-xs"
            />
          </div>

          {/* Preset Image Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span>Event Banner Poster</span>
              <span className="text-[10px] text-indigo-400">Select preset or paste URL</span>
            </label>
            <input
              type="text"
              placeholder="https://..."
              value={image}
              onChange={e => setImage(e.target.value)}
              className="glass-input w-full px-4 py-2 rounded-xl text-xs mb-2"
            />

            <div className="grid grid-cols-3 gap-2">
              {PRESET_IMAGES.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setImage(preset.url)}
                  className={`relative h-16 rounded-xl overflow-hidden border transition ${
                    image === preset.url ? 'border-indigo-400 ring-2 ring-indigo-500' : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-white bg-slate-950/80 px-1 py-0.5 rounded truncate text-center">
                    {preset.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Description</label>
            <textarea
              rows={3}
              placeholder="Describe event schedule, speakers, requirements..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="glass-input w-full p-3 rounded-xl text-xs"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl glass-button-primary text-xs font-bold text-white shadow-xl"
          >
            {loading ? 'Publishing Event...' : 'Publish Event Now'}
          </button>
        </form>
      </div>
    </div>
  );
}
