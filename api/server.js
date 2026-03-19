// AchillesFlix Server - Express Backend (Vercel Serverless)

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Movie Database
const movies = [
    {
        id: 1,
        title: "Big Buck Bunny",
        year: 2008,
        rating: 8.0,
        genre: ["Animation", "Comedy"],
        category: "comedy",
        poster: "https://peach.blender.org/wp-content/uploads/bbb-splash.png",
        description: "A giant, cute rabbit meets three bullying rodents: Frank, Rinky, and Gamera.",
        duration: "9min 56sec",
        director: "Sacha Goedegebure",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        videoType: "video/mp4",
        source: "Blender Foundation (CC-BY)"
    },
    {
        id: 2,
        title: "Sintel",
        year: 2010,
        rating: 8.1,
        genre: ["Animation", "Fantasy"],
        category: "action",
        poster: "https://durian.blender.org/wp-content/uploads/2010/06/05.8b_comp_000272.jpg",
        description: "A lonely young woman helps and befriends a dragon named Scales.",
        duration: "14min 48sec",
        director: "Colin Levy",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        videoType: "video/mp4",
        source: "Blender Foundation (CC-BY)"
    },
    {
        id: 3,
        title: "Tears of Steel",
        year: 2012,
        rating: 7.5,
        genre: ["Sci-Fi", "Action"],
        category: "sci-fi",
        poster: "https://mango.blender.org/wp-content/uploads/2013/05/01_thom_celia_bridge.jpg",
        description: "In an apocalyptic future, a group of humans tries to save the world from giant killer robots.",
        duration: "12min 14sec",
        director: "Ian Hubert",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        videoType: "video/mp4",
        source: "Blender Foundation (CC-BY)"
    },
    {
        id: 4,
        title: "Elephant's Dream",
        year: 2006,
        rating: 7.6,
        genre: ["Animation", "Sci-Fi"],
        category: "sci-fi",
        poster: "https://orange.blender.org/wp-content/themes/orange/images/media/gallery/s1/proog.jpg",
        description: "Two characters explore a bizarre machine, unsure if it's a dream or reality.",
        duration: "10min 53sec",
        director: "Bassam Kurdali",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        videoType: "video/mp4",
        source: "Blender Foundation (CC-BY)"
    },
    {
        id: 5,
        title: "For Bigger Blazes",
        year: 2015,
        rating: 6.8,
        genre: ["Action"],
        category: "action",
        poster: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
        description: "HBO GO promotional video.",
        duration: "15sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        videoType: "video/mp4",
        source: "Google Samples"
    },
    {
        id: 6,
        title: "For Bigger Escapes",
        year: 2015,
        rating: 6.5,
        genre: ["Action"],
        category: "action",
        poster: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
        description: "Action-packed escape video.",
        duration: "15sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        videoType: "video/mp4",
        source: "Google Samples"
    },
    {
        id: 7,
        title: "For Bigger Fun",
        year: 2015,
        rating: 6.7,
        genre: ["Action"],
        category: "comedy",
        poster: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
        description: "Fun adventure video.",
        duration: "1min 0sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        videoType: "video/mp4",
        source: "Google Samples"
    },
    {
        id: 8,
        title: "For Bigger Joyrides",
        year: 2015,
        rating: 6.6,
        genre: ["Action"],
        category: "action",
        poster: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerJoyrides.jpg",
        description: "Exciting joyride video.",
        duration: "15sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        videoType: "video/mp4",
        source: "Google Samples"
    }
];

const categories = [
    { id: 1, name: "Action", slug: "action", icon: "🔥" },
    { id: 2, name: "Comedy", slug: "comedy", icon: "😂" },
    { id: 3, name: "Drama", slug: "drama", icon: "🎭" },
    { id: 4, name: "Sci-Fi", slug: "sci-fi", icon: "🚀" },
    { id: 5, name: "Horror", slug: "horror", icon: "👻" },
    { id: 6, name: "Romance", slug: "romance", icon: "💕" },
    { id: 7, name: "Documentary", slug: "documentary", icon: "📹" },
    { id: 8, name: "Animation", slug: "animation", icon: "🎨" }
];

// API Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/movies', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    
    const result = movies.slice(startIndex, endIndex);
    res.json({
        movies: result,
        total: movies.length,
        page,
        totalPages: Math.ceil(movies.length / limit)
    });
});

app.get('/api/movies/featured/:type', (req, res) => {
    const { type } = req.params;
    let featured;
    
    switch(type) {
        case 'trending':
            featured = movies.slice(0, 6);
            break;
        case 'new':
            featured = movies.sort((a, b) => b.year - a.year).slice(0, 6);
            break;
        case 'top-rated':
            featured = movies.sort((a, b) => b.rating - a.rating).slice(0, 6);
            break;
        default:
            featured = movies.slice(0, 6);
    }
    
    res.json(featured);
});

app.get('/api/movies/genre/:genre', (req, res) => {
    const { genre } = req.params;
    const filtered = movies.filter(m => 
        m.genre.some(g => g.toLowerCase() === genre.toLowerCase()) ||
        m.category.toLowerCase() === genre.toLowerCase()
    );
    res.json(filtered);
});

app.get('/api/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const movie = movies.find(m => m.id === id);
    
    if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    
    res.json(movie);
});

app.get('/api/search', (req, res) => {
    const query = req.query.q || '';
    const results = movies.filter(m => 
        m.title.toLowerCase().includes(query.toLowerCase()) ||
        m.description.toLowerCase().includes(query.toLowerCase()) ||
        m.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
    );
    res.json({ results, count: results.length, query });
});

app.get('/api/categories', (req, res) => {
    res.json(categories);
});

// Vercel serverless function handler
module.exports = app;
