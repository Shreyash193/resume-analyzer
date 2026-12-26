// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helper = require('./helper');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors({ origin: ['https://resume-analyzer-llpv.onrender.com', 'http://localhost:5173'] }));
app.use(express.json());

// Routes
// Note: We use '/analyze' here. 
// Any requests to localhost:3000/analyze will be handled by helper.js
app.use('/analyze', helper);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});