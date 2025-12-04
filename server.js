const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const tshirtRoutes = require('./routes/tshirts');
const seedDatabase = require('./seed');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'T-Shirt API Server',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
      },
      tshirts: {
        create: 'POST /api/tshirts',
        getAll: 'GET /api/tshirts',
        getById: 'GET /api/tshirts/:id',
        update: 'PUT /api/tshirts/:id',
        delete: 'DELETE /api/tshirts/:id',
      },
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/tshirts', tshirtRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API documentation available at http://localhost:${PORT}`);

  if (process.env.SEED === 'true') {
    console.log('\n--- Seeding database ---');
    await seedDatabase();
    console.log('--- Seeding complete ---\n');
  }
});
