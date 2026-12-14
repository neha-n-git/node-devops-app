const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/visitsdb';

const Visit = mongoose.model(
  'Visit',
  new mongoose.Schema({ time: { type: Date, default: Date.now } })
);

app.get('/', async (req, res) => {
  let count = 'unavailable';
  try {
    await Visit.create({});
    count = await Visit.countDocuments();
  } catch (err) {
    console.error(err.message);
  }
  res.send(`<h1>Hello from Node.js and MongoDB</h1><p>Total visits: ${count}</p>`);
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

app.get('/about', (req, res) => res.send('Node.js DevOps demo application'));
mongoose
  .connect(MONGO_URL)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));