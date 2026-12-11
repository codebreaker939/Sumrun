import mongoose from 'mongoose';

const globalCache = globalThis;

export async function connectDB(uri) {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri = uri || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sumrun_infratech';

  if (!globalCache.__sumrunMongoosePromise) {
    mongoose.set('strictQuery', true);
    globalCache.__sumrunMongoosePromise = mongoose
      .connect(mongoUri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 10000
      })
      .then((m) => {
        console.log(`[MongoDB] Connected: ${m.connection.host}/${m.connection.name}`);
        return m.connection;
      })
      .catch((err) => {
        globalCache.__sumrunMongoosePromise = null;
        throw err;
      });
  }

  return globalCache.__sumrunMongoosePromise;
}
