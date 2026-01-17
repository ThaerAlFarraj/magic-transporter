import mongoose from 'mongoose';
import { injectable } from 'tsyringe';

/**
 * Database connection manager
 */
@injectable()
export class Database {
  /**
   * Connects to MongoDB database
   * @returns Promise that resolves when connected
   */
  async connect(): Promise<void> {
    try {
      const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/magic-transporters';
      
      await mongoose.connect(mongoUri);
      
      console.log(' MongoDB connected successfully');
    } catch (error) {
      console.error(' MongoDB connection error:', error);
      process.exit(1);
    }
  }

  /**
   * Disconnects from MongoDB database
   * @returns Promise that resolves when disconnected
   */
  async disconnect(): Promise<void> {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  }

  /**
   * Clears all collections (useful for testing)
   * @returns Promise that resolves when cleared
   */
  async clearDatabase(): Promise<void> {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
  }
}