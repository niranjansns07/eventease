import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/database';
import adminRoutes from './src/routes/adminRoutes';
import authRoutes from './src/routes/authRoutes';
import categoryRoutes from './src/routes/categoryRoutes';
import eventRoutes from './src/routes/eventRoutes';
import registrationRoutes from './src/routes/registrationRoutes';
import userRoutes from './src/routes/userRoutes';
import { loginLogger } from "./loginLogger";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize DB engine
  await db.init();

  app.use(express.json({ limit: '10mb' }));
  app.use(loginLogger);
  app.use(express.urlencoded({ extended: true }));

  // REST API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/events', eventRoutes);
  app.use('/api/registrations', registrationRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/categories', categoryRoutes);

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'EventEase API',
      mongoConnected: db.isMongoConnected,
      timestamp: new Date().toISOString(),
    });
  });

  // Vite Middleware in Development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EventEase Fullstack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Fatal error starting EventEase server:', err);
});
