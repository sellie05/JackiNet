const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Import routes
const overpassRoutes = require('./routes/overpassRoutes');
const yelpRoutes = require('./routes/yelpRoutes');

// Use routes
app.use('/api/overpass', overpassRoutes);
app.use('/api/yelp', yelpRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
