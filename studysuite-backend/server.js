const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const pdfRoutes = require('./src/routes/pdfRoutes');

app.use('/api/pdf', pdfRoutes);

app.get('/', (req, res) => {
    res.send('StudySuite API is running.');
});

// Start Server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
