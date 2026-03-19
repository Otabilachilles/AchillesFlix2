# AchillesFlix - Free Movie Streaming Site

A full-stack movie streaming application featuring public domain and Creative Commons movies.

## Features

- 🎬 Stream free legal movies
- ⚖️ Public domain films from Internet Archive
- 🌟 Creative Commons films from Blender Foundation
- 🔍 Search functionality
- 📂 Category filtering
- 📱 Responsive design
- 🎥 In-browser video player

## Quick Start

### Option 1: Static Version (No Server Required)

Simply open `index.html` in your browser.

```bash
# Just open in browser
open index.html
# or
start index.html
```

### Option 2: Full Stack (With Backend API)

1. **Install Node.js dependencies:**

```bash
cd server
npm install
```

2. **Start the server:**

```bash
npm start
```

3. **Open in browser:**

Navigate to `http://localhost:3000`

## Project Structure

```
achilles-movie-net/
├── index.html          # Main homepage
├── movie.html          # Movie detail page
├── search.html         # Search results page
├── css/
│   └── style.css       # Stylesheet
├── js/
│   ├── api.js          # API client
│   ├── main.js         # Main application logic
│   ├── movie.js        # Movie detail functionality
│   ├── search.js       # Search functionality
│   ├── data.js         # Local movie database (fallback)
│   └── streaming.js   # Streaming utilities
├── server/
│   ├── package.json    # Node.js dependencies
│   └── server.js       # Express API server
└── README.md           # This file
```

## API Endpoints

When running the server:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/movies` | GET | Get all movies with pagination |
| `/api/movies/:id` | GET | Get movie by ID |
| `/api/search?q=` | GET | Search movies |
| `/api/categories` | GET | Get all categories |
| `/api/movies/featured/:type` | GET | Get featured movies |
| `/api/movies/genre/:genre` | GET | Get movies by genre |
| `/api/health` | GET | Health check |

## Movie Sources

All movies are from legitimate, free sources:

- **Internet Archive** - Public domain classic films
- **Blender Foundation** - Creative Commons animated films
- **Google Samples** - Free sample videos

## Technologies

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express.js
- **APIs:** RESTful API design
- **Video:** HTML5 Video Player

## License

This project is for educational purposes. Movie content is sourced from:
- Internet Archive (Public Domain)
- Blender Foundation (CC-BY)
