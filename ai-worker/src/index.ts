import express from 'express';
import { json } from 'body-parser';
import cipRoutes from './routes/cipRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(json());

// Routes
app.use('/api/cip', cipRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});