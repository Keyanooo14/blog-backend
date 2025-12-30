import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config.js';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars from root directory using absolute path
dotenv.config({ path: path.join(__dirname, '../.env') });

import authRoutes from './routes/auth.js';
import postRoutes from './routes/posts.js';

const app = express();

// Middleware
app.use(cors({
    origin: config.corsOrigin,
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Connect to Database
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pet_pixel_pulse';
mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// Basic route
app.get('/', (req, res) => {
    res.send('Pet Pixel Pulse API is running with MongoDB');
});

// Start server
app.listen(config.port, () => {
    console.log(`🚀 Server running on http://localhost:${config.port}`);
    console.log(`📝 API endpoint: http://localhost:${config.port}/api`);
    console.log(`🔐 CORS origin: ${config.corsOrigin}`);
});
