import express from 'express';
import { json } from 'body-parser';
import { cipRoutes } from './routes/cipRoutes';
import { dbClient } from './db/client';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(json());

// Database connection
dbClient.$connect()
  .then(() => {
    console.log('Database connected successfully');
  })
  .catch((error) => {
    console.error('Database connection failed:', error);
  });

// Routes
app.use('/api/cip', cipRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});