require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/connection');
const apiRoutes = require('./routes/routes');

const app = express();

/* ================= DATABASE ================= */
connectDB();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());

/* ================= ROUTES ================= */
app.use('/api', apiRoutes);

// Health check
app.get('/', (req, res) => {
  res.status(200).send('<h1>Todo server running....!</h1>');
});

/* ================= SERVER ================= */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Todo server running on http://localhost:${PORT}`);
});
