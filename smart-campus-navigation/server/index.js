const path = require('path');
const express = require('express');
const cors = require('cors');

const dotenv = require('dotenv');
const serverEnvPath = path.join(__dirname, '.env');
const rootEnvPath = path.join(__dirname, '..', '.env');

// Prefer `server/.env`; fall back to project-root `.env` for compatibility.
dotenv.config({ path: serverEnvPath });
dotenv.config({ path: rootEnvPath });

const { connectDB } = require('./config/db');
const locationRoutes = require('./routes/locationRoutes');
const userRoutes = require('./routes/userRoutes');
const routeRoutes = require('./routes/routeRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/locations', locationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/routes', routeRoutes);

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

async function main() {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (e) {
    console.error('Failed to start:', e.message);
    process.exit(1);
  }
}

main();
