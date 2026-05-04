// Entry point for the backend
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Import routes
const businessRoutes = require('./routes/businesses');
app.use('/api/businesses', businessRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
