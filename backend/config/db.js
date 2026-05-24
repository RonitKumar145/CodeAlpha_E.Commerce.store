import mongoose from 'mongoose';

const connectDB = async () => {
  if (!process.env.MONGO_URI || process.env.MONGO_URI === '<your_mongo_db_uri>') {
    console.error(
      'Error: MONGO_URI is not set. Copy .env.example to .env in the project root and set your MongoDB connection string.'
    );
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
