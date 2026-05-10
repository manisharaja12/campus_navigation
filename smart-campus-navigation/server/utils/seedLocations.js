const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const { connectDB } = require('../config/db');
const Location = require('../models/Location');

async function seed() {
  const uri = process.env.MONGODB_URI;
  await connectDB(uri);

  const count = await Location.countDocuments();
  if (count > 0) {
    console.log(`Locations already exist: ${count}`);
    process.exit(0);
  }

  // Sample data (uses the schema's required categories)
  const samples = [
    {
      name: 'Gate',
      latitude: 42.3772,
      longitude: -71.1172,
      category: 'academic',
    },
    {
      name: 'Block A',
      latitude: 42.3777,
      longitude: -71.116,
      category: 'academic',
    },
    {
      name: 'Canteen',
      latitude: 42.3769,
      longitude: -71.1177,
      category: 'food',
    },
    {
      name: 'Parking',
      latitude: 42.378,
      longitude: -71.1168,
      category: 'hostel',
    },
  ];

  await Location.insertMany(samples);
  console.log('Seeded sample locations:', samples.length);
  process.exit(0);
}

seed().catch((e) => {
  console.error('Seed failed:', e.message || e);
  process.exit(1);
});

