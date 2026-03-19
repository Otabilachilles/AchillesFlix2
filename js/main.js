// Main JavaScript for AchillesFlix - API Version

// HTML Escaping Utility - Prevents XSS attacks
function escapeHtml(text) {
    if (text == null) return '';
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
}

// State
let displayedMovies = [];
let currentPage = 1;
const moviesPerPage = 12;
let isLoading = false;
let currentCategory = 'all';

// Ad configuration
const ads = [
    {
        id: 1,
        title: "AchillesFlix Premium",
        description: "Get unlimited access to all movies!",
        image: "https://via.placeholder.com/728x90/e50914/ffffff?text=AchillesFlix+Premium+-+Sign+Up+Now!",
        url: "#"
    },
    {
        id: 2,
        title: "Special Offer",
        description: "Watch movies ad-free for just $4.99/month",
        image: "https://via.placeholder.com/728x90/1f1f1f/ffffff?text=Special+Offer+-+Ad-Free+Streaming",
        url: "#"
    },
    {
        id: 3,
        title: "New Releases",
        description: "Check out the latest movies added to our collection",
        image: "https://via.placeholder.com/728x90/0066cc/ffffff?text=New+Movies+Added+Weekly!",
        url: "#"
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadMovies();
    loadFeaturedMovies();
    setupInfiniteScroll();
    setupSearch();
    setupCategoryFilter();
});

// Load movies from API
async function loadMovies() {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;

    try {
        const response = await api.getMovies({
            page: currentPage,
            limit: moviesPerPage,
            category: currentCategory,
            sort: 'rating',
            order: 'desc'
        });

        if (response.success && response.data.length > 0) {
            displayMovies(response.data);
        } else {
            // Fallback to local data if API fails
            loadLocalMovies();
        }
    } catch (error) {
        console.log('Using local data fallback');
        loadLocalMovies();
    }
}

// Fallback to local data
function loadLocalMovies() {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;

    const start = (currentPage - 1) * moviesPerPage;
    const end = start + moviesPerPage;
    
    if (typeof movies !== 'undefined') {
        const movieBatch = movies.slice(start, end);
        if (movieBatch.length > 0) {
            displayMovies(movieBatch);
        }
    }
}

// Load featured movies
async function loadFeaturedMovies() {
    try {
        const response = await api.getFeaturedMovies('top-rated');
        if (response.success) {
            updateFeaturedSection(response.data);
        }
    } catch (error) {
        console.log('Featured movies loaded from local data');
    }
}

// Update featured section
function updateFeaturedSection(movies) {
    const featuredSection = document.getElementById('featuredSection');
    if (!featuredSection) return;

    if (movies.length > 0) {
        const featuredMovie = movies[0];
        featuredSection.innerHTML = `
            <div class="hero" style="background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.8)), url('${escapeHtml(featuredMovie.poster)}'); background-size: cover; background-position: center;">
                <div class="hero-content">
                    <h1>${escapeHtml(featuredMovie.title)}</h1>
                    <p>${escapeHtml(featuredMovie.description)}</p>
                    <div class="hero-meta">
                        <span>${escapeHtml(String(featuredMovie.year))}</span>
                        <span>★ ${escapeHtml(String(featuredMovie.rating))}</span>
                        <span>${escapeHtml(featuredMovie.duration)}</span>
                    </div>
                    <a href="movie.html?id=${encodeURIComponent(String(featuredMovie.id))}" class="btn">Watch Now</a>
                </div>
            </div>
        `;
    }
}

// Display movies
function displayMovies(movieList) {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;

    const moviesHTML = movieList.map(movie => createMovieCard(movie)).join('');
    
    if (currentPage === 1) {
        moviesGrid.innerHTML = moviesHTML;
    } else {
        moviesGrid.innerHTML += moviesHTML;
    }
    
    displayedMovies = [...displayedMovies, ...movieList];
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
                <div class="movie-source">
                    ${movie.source ? `<span class="source-badge">${escapeHtml(movie.source)}</span>` : ''}
                </div>
            </div>
        </div>
    `;
}

// Setup infinite scroll
function setupInfiniteScroll() {
    window.addEventListener('scroll', function() {
        if (isLoading) return;
        
        const scrollPosition = window.innerHeight + window.scrollY;
        const documentHeight = document.documentElement.scrollHeight;
        
        if (scrollPosition >= documentHeight - 500) {
            loadMoreMovies();
        }
    });
}

// Load more movies
async function loadMoreMovies() {
    isLoading = true;
    
    setTimeout(async function() {
        currentPage++;
        
        try {
            const response = await api.getMovies({
                page: currentPage,
                limit: moviesPerPage,
                category: currentCategory
            });

            if (response.success && response.data.length > 0) {
                const moviesGrid = document.getElementById('moviesGrid');
                
                // Insert ad every 24 movies
                const adIndex = Math.floor((displayedMovies.length) / 24);
                if (adIndex < ads.length && displayedMovies.length > 0) {
                    const adHTML = createAdBanner(ads[adIndex]);
                    moviesGrid.innerHTML += adHTML;
                }
                
                displayMovies(response.data);
            }
        } catch (error) {
            // Fallback
            loadLocalMoreMovies();
        }
        
        isLoading = false;
    }, 500);
}

// Fallback for loading more movies
function loadLocalMoreMovies() {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid || typeof movies === 'undefined') return;

    const start = (currentPage - 1) * moviesPerPage;
    const end = start + moviesPerPage;
    const movieBatch = movies.slice(start, end);
    
    if (movieBatch.length > 0) {
        displayMovies(movieBatch);
    }
}

// Create ad banner HTML
function createAdBanner(ad) {
    return `
        <div class="ad-banner" onclick="window.open('${escapeHtml(ad.url)}', '_blank', 'noopener,noreferrer')">
            <img src="${escapeHtml(ad.image)}" alt="${escapeHtml(ad.title)}" style="width: 100%; max-width: 728px; height: auto; border-radius: 10px; cursor: pointer;">
        </div>
    `;
}

// Setup search
function setupSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `search.html?q=${encodeURIComponent(query)}`;
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    window.location.href = `search.html?q=${encodeURIComponent(query)}`;
                }
            }
        });
    }
}

// Setup category filter
function setupCategoryFilter() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', async function() {
            // Update active state
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update category
            currentCategory = this.dataset.category || 'all';
            currentPage = 1;
            
            // Clear and reload
            const moviesGrid = document.getElementById('moviesGrid');
            if (moviesGrid) {
                displayedMovies = [];
                moviesGrid.innerHTML = '<div class="loading">Loading movies...</div>';
            }
            
            await loadMovies();
        });
    });
}
