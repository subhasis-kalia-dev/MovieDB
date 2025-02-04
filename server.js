const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Use your API key (INSECURE - use environment variables for production)
const API_KEY = 'REMOVED';

// Configure middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Search route
app.get('/search', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint
app.get('/api/search', async (req, res) => {
    try {
        const movieName = req.query.name;
        if (!movieName) {
            return res.status(400).json({ error: 'Please provide a movie name' });
        }

        const response = await axios.get(
            `http://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=${API_KEY}`
        );

        if (response.data.Response === 'False') {
            return res.status(404).json({ error: 'Movie not found' });
        }

        res.json({
            title: response.data.Title,
            year: response.data.Year,
            rated: response.data.Rated,
            released: response.data.Released,
            runtime: response.data.Runtime,
            genre: response.data.Genre,
            director: response.data.Director,
            plot: response.data.Plot,
            ratings: response.data.Ratings
        });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});