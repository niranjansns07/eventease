import { Response, Router } from 'express';
import { db } from '../db/database';
import { AuthRequest, authenticateToken } from '../middleware/auth';
import { IRegistration } from '../types';

const router = Router();

// POST /api/registrations (Participant registers for an event)
router.post('/', authenticateToken, (req: AuthRequest, res: Response) => {
  const { eventId } = req.body;

  if (!eventId) {
    return res.status(400).json({ error: 'Event ID is required.' });
  }

  const event = db.events.find(e => e.id === eventId);
  if (!event) {
    return res.status(404).json({ error: 'Event not found.' });
  }

  if (event.status !== 'approved') {
    return res.status(400).json({ error: 'This event is not active or approved for registration.' });
  }

  // Check seat capacity
  if (event.registeredCount >= event.maxParticipants) {
    return res.status(400).json({ error: 'Sorry, this event has reached maximum seat capacity.' });
  }

  // Check if participant is already registered for this event
  const existingReg = db.registrations.find(
    r => r.eventId === eventId && r.participantId === req.user!.id && r.status === 'confirmed'
  );

  if (existingReg) {
    return res.status(400).json({ error: 'You are already registered for this event!' });
  }

  const ticketCode = `EE-${event.category.substring(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`;

  const newRegistration: IRegistration = {
    id: `reg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    eventId: event.id,
    eventTitle: event.title,
    eventDate: event.date,
    eventLocation: event.location,
    participantId: req.user!.id,
    participantName: req.user!.fullName,
    participantEmail: req.user!.email,
    participantPhone: req.user!.phone,
    registrationDate: new Date().toISOString(),
    status: 'confirmed',
    ticketCode,
  };

  db.registrations.unshift(newRegistration);
  event.registeredCount += 1;

  return res.status(201).json({
    message: 'Event registration confirmed!',
    registration: newRegistration,
  });
});

// GET /api/registrations
router.get('/', authenticateToken, (req: AuthRequest, res: Response) => {
  const user = req.user!;
  const { eventId, participantId } = req.query;

  let results = [...db.registrations];

  if (user.role === 'participant') {
    // Participant can only view their own registrations
    results = results.filter(r => r.participantId === user.id);
  } else if (user.role === 'organizer') {
    // Organizer sees registrations for events created by them
    const myEventIds = db.events.filter(e => e.organizerId === user.id).map(e => e.id);
    results = results.filter(r => myEventIds.includes(r.eventId));
  }
  // Admin sees all

  if (eventId) {
    results = results.filter(r => r.eventId === eventId);
  }

  if (participantId && user.role === 'admin') {
    results = results.filter(r => r.participantId === participantId);
  }

  return res.json(results);
});

// DELETE /api/registrations/:id (Cancel registration)
router.delete('/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const regIndex = db.registrations.findIndex(r => r.id === req.params.id);
  if (regIndex === -1) {
    return res.status(404).json({ error: 'Registration record not found.' });
  }

  const registration = db.registrations[regIndex];

  // Participant can cancel own, Admin can cancel any, Organizer can cancel for their event
  const isOwner = registration.participantId === req.user!.id;
  const isAdmin = req.user!.role === 'admin';
  const isEventOrganizer = db.events.some(e => e.id === registration.eventId && e.organizerId === req.user!.id);

  if (!isOwner && !isAdmin && !isEventOrganizer) {
    return res.status(403).json({ error: 'Unauthorized to cancel this registration.' });
  }

  // Decrement registered count on event
  const event = db.events.find(e => e.id === registration.eventId);
  if (event && event.registeredCount > 0) {
    event.registeredCount -= 1;
  }

  db.registrations.splice(regIndex, 1);

  return res.json({ message: 'Registration successfully cancelled.' });
});

export default router;
