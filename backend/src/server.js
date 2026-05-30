const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware global harus dipasang SEBELUM route
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Routes
const authRoutes = require('./routes/auth');
const soalRoutes = require('./routes/soal');

app.use('/api/auth', authRoutes);
app.use('/api/soal', soalRoutes);

app.get('/api', (req, res) => {
  res.json({ status: 'ok', message: 'API Generator Soal AI' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
