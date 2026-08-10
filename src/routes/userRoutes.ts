import { Response, Router } from 'express';
import { db } from '../db/database';
import { AuthRequest, authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

// GET /api/users (Admin only)
router.get('/', authenticateToken, authorizeRoles('admin'), (_req: AuthRequest, res: Response) => {
  const sanitizedUsers = db.users.map(({ password, ...u }) => u);
  return res.json(sanitizedUsers);
});

// GET /api/users/:id
router.get('/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  // Can view if admin or looking at own profile
  if (req.user?.role !== 'admin' && req.user?.id !== user.id) {
    return res.status(403).json({ error: 'Unauthorized to view this user profile.' });
  }

  const { password, ...userWithoutPassword } = user;
  return res.json(userWithoutPassword);
});

// PUT /api/users/:id
router.put('/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const userIndex = db.users.findIndex(u => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found.' });
  }

  const currentUser = db.users[userIndex];
  if (req.user?.role !== 'admin' && req.user?.id !== currentUser.id) {
    return res.status(403).json({ error: 'Unauthorized to update this user.' });
  }

  const { fullName, phone, email } = req.body;

  if (fullName) currentUser.fullName = fullName;
  if (phone) currentUser.phone = phone;
  if (email && req.user?.role === 'admin') currentUser.email = email;

  db.users[userIndex] = currentUser;

  const { password, ...updatedUser } = currentUser;
  return res.json({ message: 'User profile updated successfully.', user: updatedUser });
});

// DELETE /api/users/:id (Admin only)
router.delete('/:id', authenticateToken, authorizeRoles('admin'), (req: AuthRequest, res: Response) => {
  const userIndex = db.users.findIndex(u => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found.' });
  }

  if (db.users[userIndex].role === 'admin') {
    return res.status(400).json({ error: 'Cannot delete the main admin account.' });
  }

  db.users.splice(userIndex, 1);

  // Clean up associated registrations and events
  db.registrations = db.registrations.filter(r => r.participantId !== req.params.id);
  db.events = db.events.filter(e => e.organizerId !== req.params.id);

  return res.json({ message: 'User and related data removed successfully.' });
});

export default router;
