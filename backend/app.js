import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { PORT } from './config/env.js';
import connectDB from './config/mongodb.js';

const app = express();

// Global Middleware Configuration
app.use(cors({
  origin: true, // Allows all origins or configure your frontend URL here
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Establish Database Connection
connectDB();

// Base System Check
app.get('/', (req, res) => {
  res.json({ message: "Wedding Backend Engine operational and healthy." });
});

// Future Feature Routes Placeholder
// app.use('/api/rsvp', rsvpRouter);
// app.use('/api/guestbook', guestbookRouter);

// Start Server Listeners
app.listen(PORT, () => {
  console.log(`Express application active on port ${PORT}`);
});
