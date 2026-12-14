require('dotenv').config();
const express = require('express');
const app = express();
const deliveryRoutes = require('./routes/deliveries');

function requireLogin(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) {
    return res.status(401).json({ error: 'Login required' });
  }
  next();
}

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use(requireLogin);
app.use('/api/deliveries', deliveryRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});