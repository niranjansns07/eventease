import { Response, Router } from 'express';
import { db } from '../db/database';
import { AuthRequest, authenticateToken, authorizeRoles } from '../middleware/auth';
import { AdminStats } from '../types';

const router = Router();

// Middleware: restrict all /api/admin routes to Admin role
router.use(authenticateToken, authorizeRoles('admin'));

// GET /api/admin/dashboard (Dashboard statistics & overview)
router.get('/dashboard', (_req: AuthRequest, res: Response) => {
  const totalUsers = db.users.length;
  const totalOrganizers = db.users.filter(u => u.role === 'organizer').length;
  const totalParticipants = db.users.filter(u => u.role === 'participant').length;
  const totalEvents = db.events.length;
  const pendingEvents = db.events.filter(e => e.status === 'pending').length;
  const approvedEvents = db.events.filter(e => e.status === 'approved').length;
  const totalRegistrations = db.registrations.length;

  const stats: AdminStats = {
    totalUsers,
    totalOrganizers,
    totalParticipants,
    totalEvents,
    pendingEvents,
    approvedEvents,
    totalRegistrations,
    recentUsers: db.users.slice(-5).map(({ password, ...u }) => u),
    recentEvents: db.events.slice(0, 5),
    recentRegistrations: db.registrations.slice(0, 5),
  };

  return res.json(stats);
});

// GET /api/admin/users
router.get('/users', (_req: AuthRequest, res: Response) => {
  const users = db.users.map(({ password, ...u }) => u);
  return res.json(users);
});

// GET /api/admin/events
router.get('/events', (_req: AuthRequest, res: Response) => {
  return res.json(db.events);
});

// GET /api/admin/registrations
router.get('/registrations', (_req: AuthRequest, res: Response) => {
  return res.json(db.registrations);
});

export default router;
