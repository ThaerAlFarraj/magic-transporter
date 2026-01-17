import 'reflect-metadata';
import express, { Application } from 'express';
import moverRoutes from './Route/mover.routes';
import itemRoutes from './Route/item.routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

export const createApp = (): Application => {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Magic Transporters API is running',
      timestamp: new Date().toISOString()
    });
  });

  // API Routes
  app.use('/api/movers', moverRoutes);
  app.use('/api/items', itemRoutes);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};