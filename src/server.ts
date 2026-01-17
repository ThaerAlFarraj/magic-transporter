import 'reflect-metadata';
import dotenv from 'dotenv';
import { container } from 'tsyringe';
import { createApp } from './app';
import { Database } from './config/database';

dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async (): Promise<void> => {
  try {
    const database = container.resolve(Database);
    await database.connect();

    const app = createApp();

    app.listen(PORT, () => {
      console.log(`

    Magic Transporters API Started         
 Server running on port ${PORT}
 API Documentation: http://localhost:${PORT}/api-docs
 Health Check: http://localhost:${PORT}/health
      `);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

process.on('unhandledRejection', (err: Error) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

startServer();