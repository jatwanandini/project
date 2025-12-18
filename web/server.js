const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const issueRoutes = require('./routes/issueRoutes');

const app = express();

// middleware
app.use(express.json());

// ✅ STATIC FILE (index.html serve karega)
app.use(express.static(path.join(__dirname)));

// routes
app.use('/api/issues', issueRoutes);

// mongodb connection
mongoose.connect('mongodb://127.0.0.1:27017/smartCityDB')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
