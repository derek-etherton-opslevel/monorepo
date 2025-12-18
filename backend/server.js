const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON bodies

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Calculator API is running',
    endpoints: {
      add: 'POST /api/add',
      subtract: 'POST /api/subtract',
      multiply: 'POST /api/multiply',
      divide: 'POST /api/divide'
    }
  });
});

// Addition endpoint
app.post('/api/add', (req, res) => {
  const { a, b } = req.body;
  
  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({ error: 'Both a and b must be numbers' });
  }
  
  const result = a + b;
  res.json({ operation: 'addition', a, b, result });
});

// Subtraction endpoint
app.post('/api/subtract', (req, res) => {
  const { a, b } = req.body;
  
  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({ error: 'Both a and b must be numbers' });
  }
  
  const result = a - b;
  res.json({ operation: 'subtraction', a, b, result });
});

// Multiplication endpoint
app.post('/api/multiply', (req, res) => {
  const { a, b } = req.body;
  
  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({ error: 'Both a and b must be numbers' });
  }
  
  const result = a * b;
  res.json({ operation: 'multiplication', a, b, result });
});

// Division endpoint
app.post('/api/divide', (req, res) => {
  const { a, b } = req.body;
  
  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({ error: 'Both a and b must be numbers' });
  }
  
  if (b === 0) {
    return res.status(400).json({ error: 'Cannot divide by zero' });
  }
  
  const result = a / b;
  res.json({ operation: 'division', a, b, result });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Calculator API is running on http://localhost:${PORT}`);
});
