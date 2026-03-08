import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import cipRoutes from './routes/cipRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/cip', cipRoutes);

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({ message: 'API is running' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;