const express = require('express');
const itemsRouter = require('./routes/items');

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Routes
app.use('/items', itemsRouter);

// Root route
app.get('/', (req, res) => {
  res.send('CRUD Exercise API is running');
});

// 404 handler for unknown routes
app.use((req, res, next) => {
  res.status(404).json({ message: 'Resource not found' });
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(el => el.message);
    return res.status(400).json({ errors });
  }

  // Generic internal server error
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error'
  });
});

module.exports = app;
