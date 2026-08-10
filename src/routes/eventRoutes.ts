import { Request, Response, Router } from 'express';
import { db } from '../db/database';
import { AuthRequest, authenticateToken, authorizeRoles } from '../middleware/auth';
import { IEvent } from '../types';

const router = Router();

// GET /api/events (Public - returns approved events; or admin/organizer filtered)
router.get('/', (req: Request, res: Response) => {
  const { category, search, location, date, organizerId, status } = req.query;

  let result = [...db.events];

  // Filter by organizer if specified
  if (organizerId) {
    result = result.filter(e => e.organizerId === organizerId);
  } else if (!status) {
    // By default for public users, show approved events
    result = result.filter(e => e.status === 'approved');
  } else if (status !== 'all') {
    result = result.filter(e => e.status === status);
  }

  if (category && category !== 'All') {
    result = result.filter(e => e.category.toLowerCase() === (category as string).toLowerCase());
  }

  if (search) {
    const q = (search as string).toLowerCase();
    result = result.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
    );
  }

  if (location) {
    result = result.filter(e => e.location.toLowerCase().includes((location as string).toLowerCase()));
  }

  if (date) {
    result = result.filter(e => e.date === date);
  }

  return res.json(result);
});

// GET /api/events/:id
router.get('/:id', (req: Request, res: Response) => {
  const event = db.events.find(e => e.id === req.params.id);
  if (!event) {
    return res.status(404).json({ error: 'Event not found.' });
  }

  return res.json(event);
});

// POST /api/events (Organizer or Admin)
router.post('/', authenticateToken, authorizeRoles('organizer', 'admin'), (req: AuthRequest, res: Response) => {
  const { title, description, image, category, date, time, location, maxParticipants } = req.body;

  if (!title || !description || !category || !date || !time || !location || !maxParticipants) {
    return res.status(400).json({ error: 'Please provide all required event details.' });
  }

  const defaultImages = [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80'
  ];

  const newEvent: IEvent = {
    id: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    title,
    description,
    image: image || defaultImages[Math.floor(Math.random() * defaultImages.length)],
    category,
    date,
    time,
    location,
    organizerId: req.user!.id,
    organizerName: req.user!.fullName,
    organizerEmail: req.user!.email,
    maxParticipants: Number(maxParticipants),
    registeredCount: 0,
    // Admin events are automatically approved, organizer events require approval or are auto-approved
    status: req.user!.role === 'admin' ? 'approved' : 'approved',
    featured: false,
    createdAt: new Date().toISOString()
  };

  db.events.unshift(newEvent);

  return res.status(201).json({
    message: 'Event created successfully!',
    event: newEvent
  });
});

// PUT /api/events/:id (Organizer updates own event, Admin updates any)
router.put('/:id', authenticateToken, authorizeRoles('organizer', 'admin'), (req: AuthRequest, res: Response) => {
  const eventIndex = db.events.findIndex(e => e.id === req.params.id);
  if (eventIndex === -1) {
    return res.status(404).json({ error: 'Event not found.' });
  }

  const existingEvent = db.events[eventIndex];

  if (req.user?.role !== 'admin' && existingEvent.organizerId !== req.user?.id) {
    return res.status(403).json({ error: 'You can only manage events created by yourself.' });
  }

  const { title, description, image, category, date, time, location, maxParticipants, status } = req.body;

  if (title) existingEvent.title = title;
  if (description) existingEvent.description = description;
  if (image) existingEvent.image = image;
  if (category) existingEvent.category = category;
  if (date) existingEvent.date = date;
  if (time) existingEvent.time = time;
  if (location) existingEvent.location = location;
  if (maxParticipants) existingEvent.maxParticipants = Number(maxParticipants);
  if (status && req.user?.role === 'admin') existingEvent.status = status;

  db.events[eventIndex] = existingEvent;

  return res.json({
    message: 'Event updated successfully.',
    event: existingEvent
  });
});

// DELETE /api/events/:id (Organizer deletes own event, Admin deletes any)
router.delete('/:id', authenticateToken, authorizeRoles('organizer', 'admin'), (req: AuthRequest, res: Response) => {
  const eventIndex = db.events.findIndex(e => e.id === req.params.id);
  if (eventIndex === -1) {
    return res.status(404).json({ error: 'Event not found.' });
  }

  const existingEvent = db.events[eventIndex];

  if (req.user?.role !== 'admin' && existingEvent.organizerId !== req.user?.id) {
    return res.status(403).json({ error: 'You can only delete events created by yourself.' });
  }

  db.events.splice(eventIndex, 1);

  // Clean up registrations for this deleted event
  db.registrations = db.registrations.filter(r => r.eventId !== req.params.id);

  return res.json({ message: 'Event deleted successfully.' });
});

// PUT /api/events/:id/status (Admin approval/rejection)
router.put('/:id/status', authenticateToken, authorizeRoles('admin'), (req: AuthRequest, res: Response) => {
  const event = db.events.find(e => e.id === req.params.id);
  if (!event) {
    return res.status(404).json({ error: 'Event not found.' });
  }

  const { status } = req.body;
  if (!['approved', 'rejected', 'pending'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }

  event.status = status;
  return res.json({ message: `Event status updated to ${status}.`, event });
});

export default router;
