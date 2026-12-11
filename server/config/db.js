import mongoose from 'mongoose';

export async function connectDB(uri) {
  const mongoUri = uri || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sumrun_infratech';
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri);
  console.log(`[MongoDB] Connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  return mongoose.connection;
}

