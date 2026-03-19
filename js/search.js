// Search functionality - API Version

// HTML Escaping Utility - Prevents XSS attacks
function escapeHtml(text) {
    if (text == null) return '';
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    if (searchInput && searchBtn) {
        // Search on button click
        searchBtn.addEventListener('click', performSearch);

        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        // Check if this is a search results page
        const urlParams = new URLSearchParams(window.location.search);
        const searchQuery = urlParams.get('q');
        
        if (searchQuery) {
            searchInput.value = searchQuery;
            displaySearchResults(searchQuery);
        }
    }
});

// Perform search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query) {
        window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    }
}

// Display search results (for search.html page)
async function displaySearchResults(query) {
    const resultsContainer = document.getElementById('searchResults');
    if (!resultsContainer) return;

    resultsContainer.innerHTML = '<div class="loading">Searching...</div>';

    try {
        const response = await api.searchMovies(query);
        
        if (response.success && response.data.length > 0) {
            resultsContainer.innerHTML = response.data.map(movie => createMovieCard(movie)).join('');
        } else {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <h3>No results found for "${escapeHtml(query)}"</h3>
                    <p>Try searching for something else like "horror", "comedy", "chaplin"</p>
                </div>
            `;
        }
    } catch (error) {
        // Fallback to local search
        const localResults = searchMovies(query);
        if (localResults.length > 0) {
            resultsContainer.innerHTML = localResults.map(movie => createMovieCard(movie)).join('');
        } else {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <h3>No results found for "${escapeHtml(query)}"</h3>
                    <p>Try searching for something else</p>
                </div>
            `;
        }
    }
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
                ${movie.source ? `<div class="movie-source"><span class="source-badge">${escapeHtml(movie.source)}</span></div>` : ''}
            </div>
        </div>
    `;
}
