const express = require('express');
const app = express();

// Middleware JSON
app.use(express.json());

// ROUTES
app.get('/success', (req, res) => {
  res.json({
    success: true,
    message: "Request berhasil!"
  });
});

app.get('/error', (req, res, next) => {
  const error = new Error("Ini error yang disengaja!");
  next(error);
});

app.get('/manual-error', (req, res, next) => {
  try {
    throw new Error("Manual error terjadi!");
  } catch (err) {
    next(err);
  }
});

app.get('/custom-error', (req, res, next) => {
  const error = new Error("Custom error terjadi!");
  error.status = 400;
  next(error);
});

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route tidak ditemukan"
  });
});

const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
