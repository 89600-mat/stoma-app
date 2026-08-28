const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const patientsRoutes = require('./routes/patients');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// základní test endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Stoma backend běží (čeština)' });
});

// routy
app.use('/auth', authRoutes);
app.use('/patients', patientsRoutes);

app.listen(PORT, () => {
  console.log(`Server běží na http://localhost:${PORT}`);
});
