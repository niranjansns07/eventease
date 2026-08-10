import { Request, Response, Router } from 'express';
import { db } from '../db/database';
import { AuthRequest, authenticateToken, authorizeRoles } from '../middleware/auth';
import { ICategory } from '../types';

const router = Router();

// GET /api/categories (Public)
router.get('/', (_req: Request, res: Response) => {
  return res.json(db.categories);
});

// POST /api/categories (Admin only)
router.post('/', authenticateToken, authorizeRoles('admin'), (req: AuthRequest, res: Response) => {
  const { name, description, icon } = req.body;

  if (!name || !description) {
    return res.status(400).json({ error: 'Category name and description are required.' });
  }

  const exists = db.categories.some(c => c.name.toLowerCase() === name.toLowerCase());
  if (exists) {
    return res.status(400).json({ error: 'A category with this name already exists.' });
  }

  const newCat: ICategory = {
    id: `cat_${Date.now()}`,
    name,
    description,
    icon: icon || 'Tag',
  };

  db.categories.push(newCat);

  return res.status(201).json({
    message: 'Category created successfully.',
    category: newCat,
  });
});

export default router;
