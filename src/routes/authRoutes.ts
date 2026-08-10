import bcrypt from 'bcryptjs';
import { Request, Response, Router } from 'express';
import { db } from '../db/database';
import { AuthRequest, authenticateToken, generateToken } from '../middleware/auth';
import { IUser, UserRole } from '../types';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, password, role } = req.body;

    if (!fullName || !email || !phone || !password) {
      return res.status(400).json({ error: 'Please provide full name, email, phone, and password.' });
    }

    const selectedRole: UserRole = role === 'organizer' ? 'organizer' : 'participant';

    // Check if email already exists
    const existingUser = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email address already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: IUser = {
      id: `u_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      fullName,
      email,
      phone,
      password: hashedPassword,
      role: selectedRole,
      isApproved: true,
      createdAt: new Date().toISOString(),
    };

    db.users.push(newUser);

    const { password: _, ...userWithoutPassword } = newUser;
    const token = generateToken(userWithoutPassword);

    return res.status(201).json({
      message: 'Account registered successfully!',
      token,
      user: userWithoutPassword,
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to process registration.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Please enter email and password.' });
    }

    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user || !user.password) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    if (role && user.role !== role) {
      return res.status(403).json({
        error: `This account is registered as a ${user.role}. Please select the correct login role.`
      });
    }

    const { password: _, ...userWithoutPassword } = user;
    const token = generateToken(userWithoutPassword);

    return res.json({
      message: 'Logged in successfully!',
      token,
      user: userWithoutPassword,
    });
  } catch (error) {
    return res.status(500).json({ error: 'Authentication failed.' });
  }
});

// GET /api/auth/me
router.get('/me', authenticateToken, (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  const { password: _, ...userWithoutPassword } = req.user;
  return res.json({ user: userWithoutPassword });
});

export default router;
