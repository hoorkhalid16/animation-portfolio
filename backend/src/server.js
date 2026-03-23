import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './app.js';
import connectDatabase from './config/connectDatabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const port = Number(process.env.PORT) || 5000;

const startServer = async () => {
  await connectDatabase();

  app.listen(port, '0.0.0.0', () => {
    console.log(`API server listening on http://localhost:${port}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start the API server.', error);
  process.exit(1);
});
