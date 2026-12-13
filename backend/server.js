require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const workoutRoutes = require('./routes/workouts');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || ['http://localhost:5173', 'http://localhost:5174'],
  })
);
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

// Routes
app.use('/api/workouts', workoutRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err.message);

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  res.status(err.status || 500).json({
    error: 'Internal server error',
  });
});

// Connect to MongoDB Atlas and start server
if (!process.env.MONGO_URI) {
  console.error('Error: MONGO_URI is not defined in backend/.env');
  process.exit(1);
}

mongoose
  .connect(process.env.MONGO_URI, { dbName: 'workout_buddy' })
  .then(() => {
    console.log('Connected to MongoDB Atlas (database: workout_buddy)');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB Atlas connection error:', error.message);
    process.exit(1);
  });
