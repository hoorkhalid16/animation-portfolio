import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import animationsRoutes from './routes/animationsRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import projectsRoutes from './routes/projectsRoutes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const app = express();

const allowedOrigins = [process.env.CLIENT_URL, 'http://localhost:5173'].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error('Origin is not allowed by CORS.'));
    }
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/api/health', (request, response) => {
  response.status(200).json({
    status: 'ok',
    service: 'animation-portfolio-api',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/projects', projectsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/animations', animationsRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
