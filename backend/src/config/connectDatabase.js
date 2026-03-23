import mongoose from 'mongoose';

const connectDatabase = async () => {
  const connectionString = process.env.MONGODB_URI;

  if (!connectionString) {
    throw new Error('MONGODB_URI is missing. Add it to backend/.env before starting the server.');
  }

  try {
    await mongoose.connect(connectionString, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('MongoDB connection established.');
  } catch (error) {
    const isLocalMongo =
      connectionString.includes('127.0.0.1:27017') || connectionString.includes('localhost:27017');

    if (isLocalMongo) {
      throw new Error(
        'Unable to connect to MongoDB at 127.0.0.1:27017. Start a local MongoDB server or replace MONGODB_URI with a MongoDB Atlas connection string.'
      );
    }

    throw new Error(`Unable to connect to MongoDB using MONGODB_URI. ${error.message}`);
  }
};

export default connectDatabase;
