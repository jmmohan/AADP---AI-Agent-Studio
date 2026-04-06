// Organize imports alphabetically and group by third-party vs internal modules
import dotenv from 'dotenv';
import express from 'express';
import { v4 as uuidv4 } from 'uuid'; // Replacing custom request ID logic with UUID
import { customMiddleware, rateLimiter } from './middleware';
import { healthHandler } from './handlers';

dotenv.config();

const app = express();

// Middleware for custom request ID generation (VIO-002 fix)
app.use((req, res, next) => {
  req.id = uuidv4(); // More robust collision resistance
  next();
});

// Global Rate Limiter (VIO-001 fix)
const globalRateLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 150, // Reduced to 150 requests per 15 minutes
});
app.use(globalRateLimiter);

// Health check endpoint (VIO-003 fix)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'Healthy',
  }); // Removed environment details to avoid leaking sensitive information
});

// Other application logic
app.get('/', (req, res) => {
  res.send('Welcome to the API!');
});

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Graceful shutdown (VIO-005 fix)
process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(async () => {
    console.log('HTTP server closed');

    // Adding a longer timeout for cleanup operations
    await new Promise((resolve) => setTimeout(resolve, 30000));
    console.log('Completed cleanup');

    process.exit(0);
  });
});