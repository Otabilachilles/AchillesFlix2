// Movie detail page functionality - API Version

// HTML Escaping Utility - Prevents XSS attacks
function escapeHtml(text) {
    if (text == null) return '';
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', function() {
    const movieDetailContainer = document.getElementById('movieDetail');
    const similarMoviesGrid = document.getElementById('similarMoviesGrid');
    
    if (movieDetailContainer) {
        // Get movie ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const movieId = urlParams.get('id');
        
        if (movieId) {
            loadMovieDetails(movieId);
        }
    }
});

// Load movie details from API
async function loadMovieDetails(movieId) {
    const movieDetailContainer = document.getElementById('movieDetail');
    
    if (!movieDetailContainer) return;

    try {
        const response = await api.getMovieById(movieId);
        
        if (response.success) {
            displayMovieDetails(response.data);
            loadSimilarMovies(movieId);
            updatePageTitle(response.data);
        } else {
            // Try local fallback
            const localMovie = getMovieById(movieId);
            if (localMovie) {
                displayMovieDetails(localMovie);
                loadSimilarMovies(movieId);
                updatePageTitle(localMovie);
            } else {
                movieDetailContainer.innerHTML = '<div class="container"><p>Movie not found</p></div>';
            }
        }
    } catch (error) {
        // Fallback to local
        const localMovie = getMovieById(movieId);
        if (localMovie) {
            displayMovieDetails(localMovie);
            loadSimilarMovies(movieId);
            updatePageTitle(localMovie);
        } else {
            movieDetailContainer.innerHTML = '<div class="container"><p>Movie not found</p></div>';
        }
    }
}

// Load similar movies
async function loadSimilarMovies(movieId) {
    const similarMoviesGrid = document.getElementById('similarMoviesGrid');
    if (!similarMoviesGrid) return;

    try {
        const response = await api.getMovies({ limit: 6 });
        if (response.success) {
            const similarMovies = response.data.filter(m => m.id !== parseInt(movieId)).slice(0, 6);
            displaySimilarMovies(similarMovies);
        }
    } catch (error) {
        // Fallback
        if (typeof getMoviesByCategory === 'function') {
            const similarMovies = getMoviesByCategory('all').filter(m => m.id !== parseInt(movieId)).slice(0, 6);
            displaySimilarMovies(similarMovies);
        }
    }
}

// Update page title
function updatePageTitle(movie) {
    document.title = `${movie.title} - AchillesFlix`;
}

// Display movie details
function displayMovieDetails(movie) {
    const container = document.getElementById('movieDetail');
    if (!container) return;

    // Check if movie has local video
    const hasLocalVideo = movie.videoUrl && movie.videoUrl.length > 0;

    // Create safe video player handler
    const videoHandler = hasLocalVideo 
        ? `openVideoPlayer(${JSON.stringify({title: movie.title, url: movie.videoUrl, type: movie.videoType}).replace(/'/g, "&#39;")})`
        : "alert('No video available for this movie. Try another movie!')";

    container.innerHTML = `
        <div class="container">
            <div class="movie-detail-content">
                <img src="${escapeHtml(movie.poster)}" alt="${escapeHtml(movie.title)}" class="detail-poster" onerror="this.src='https://via.placeholder.com/400x600?text=No+Image'">
                <div class="detail-info">
                    <h1>${escapeHtml(movie.title)}</h1>
                    <div class="detail-meta">
                        <span>📅 ${escapeHtml(String(movie.year))}</span>
                        <span>⏱️ ${escapeHtml(movie.duration)}</span>
                        <span class="movie-rating">★ ${escapeHtml(String(movie.rating))}/10</span>
                    </div>
                    <div class="detail-genre">
                        ${movie.genre.map(g => `<span>${escapeHtml(g)}</span>`).join('')}
                    </div>
                    <p class="detail-description">${escapeHtml(movie.description)}</p>
                    <p><strong>Director:</strong> ${escapeHtml(movie.director)}</p>
                    ${movie.source ? `<p class="source-info"><strong>📺 Source:</strong> <span class="source-badge">${escapeHtml(movie.source)}</span></p>` : ''}
                    <br>
                    <button class="watch-btn" onclick="${videoHandler}">▶ Watch Now</button>
                    
                    <!-- Video Player Modal -->
                    <div id="videoModal" class="video-modal">
                        <div class="video-modal-content">
                            <span class="video-close" onclick="closeVideoPlayer()">&times;</span>
                            <h2 id="videoTitle"></h2>
                            <video id="videoPlayer" controls>
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                    
                    <!-- Source Information -->
                    ${movie.source ? `
                    <div class="streaming-section">
                        <h3>📺 Available From</h3>
                        <p class="streaming-subtitle">This is a ${escapeHtml(movie.source)} movie</p>
                        <p class="streaming-note">* This movie is freely available to watch online</p>
                    </div>
                    ` : ''}
                    
                    <!-- Ad Banner -->
                    <div class="ad-banner" style="margin-top: 30px;">
                        <img src="https://via.placeholder.com/728x90/e50914/ffffff?text=AchillesFlix+Premium+-+Sign+Up+Now!" alt="Advertisement" style="width: 100%; max-width: 728px; border-radius: 10px;">
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Video Player Functions
function openVideoPlayer(videoData) {
    const modal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoTitle = document.getElementById('videoTitle');
    
    if (modal && videoPlayer) {
        videoTitle.textContent = videoData.title;
        videoPlayer.src = videoData.url;
        videoPlayer.type = videoData.type || 'video/mp4';
        modal.style.display = 'block';
        videoPlayer.play();
    }
}

function closeVideoPlayer() {
    const modal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    
    if (modal && videoPlayer) {
        videoPlayer.pause();
        videoPlayer.src = '';
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('videoModal');
    if (event.target == modal) {
        closeVideoPlayer();
    }
}

// Display similar movies
function displaySimilarMovies(movies) {
    const container = document.getElementById('similarMoviesGrid');
    if (!container) return;

    if (movies.length === 0) {
        container.innerHTML = '<p>No similar movies found</p>';
        return;
    }

    container.innerHTML = movies.map(movie => createMovieCard(movie)).join('');
}

// Create movie card HTML
function createMovieCard(movie) {
    return `
        <div class="movie-card" onclick="window.location.href='movie.html?id=${encodeURIComponent(String(movie.id))}'">
            <img src="${escapeHtml(movie.poster)}" alt="${escapeHtml(movie.title)}" class="movie-poster" onerror="this.src='https://via.placeholder.com/400x600?text=No+Image'">
            <div class="movie-info">
                <h3 class="movie-title">${escapeHtml(movie.title)}</h3>
                <div class="movie-meta">
                    <span>${escapeHtml(String(movie.year))}</span>
                    <span class="movie-rating">★ ${escapeHtml(String(movie.rating))}</span>
                </div>
            </div>
        </div>
    `;
}
