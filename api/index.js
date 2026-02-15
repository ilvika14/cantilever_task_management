import dotenv from 'dotenv';
dotenv.config(); // Must be the very first thing executed

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Taskrouter from './routes/Task.route.js';

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}));

// Routes 
app.use('/api/task', Taskrouter);

// Environment Variables
const PORT = process.env.PORT || 5000;
const DB_CONNECTION = process.env.MONGODB_CONN;

// Database Connection & Server Startup
if (!DB_CONNECTION) {
    console.error("FATAL ERROR: MONGODB_CONN is not defined in .env file.");
    process.exit(1);
}

mongoose.connect(DB_CONNECTION)
    .then(() => {
        console.log('Database connected.');
        app.listen(PORT, () => {
            console.log(`Server running on port: ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Database connection failed.', err.message);
    });