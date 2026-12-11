import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { ensureSeedData } from './seedData.js';

async function run() {
  const force = process.argv.includes('--force');
  try {
    await connectDB();
    await ensureSeedData({ force });
    console.log(`[Seed] Sumrun Infratech data ${force ? 're-seeded (force)' : 'verified & seeded'} successfully.`);
  } catch (error) {
    console.error('[Seed] Failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();

