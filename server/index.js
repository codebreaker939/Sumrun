import 'dotenv/config';
import app, { ensureInitialized } from './app.js';

const PORT = process.env.PORT || 5001;

async function start() {
  await ensureInitialized();
  app.listen(PORT, () => {
    console.log(`[Server] Sumrun Infratech API running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('[Server] Startup error:', err);
  process.exit(1);
});
