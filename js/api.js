// AchillesFlix API Client

const API_BASE = ''; // Empty for same-origin, or use 'http://localhost:3000' for cross-origin

class APIClient {
    constructor(baseUrl = API_BASE) {
        this.baseUrl = baseUrl;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }
            
            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Movies
    async getMovies(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = queryString ? `/api/movies?${queryString}` : '/api/movies';
        return this.request(endpoint);
    }

    async getMovieById(id) {
        return this.request(`/api/movies/${id}`);
    }

    async getMoviesByGenre(genre) {
        return this.request(`/api/movies/genre/${genre}`);
    }

    async getFeaturedMovies(type = 'top-rated') {
        return this.request(`/api/movies/featured/${type}`);
    }

    // Search
    async searchMovies(query) {
        return this.request(`/api/search?q=${encodeURIComponent(query)}`);
    }

    // Categories
    async getCategories() {
        return this.request('/api/categories');
    }

    // Health
    async healthCheck() {
        return this.request('/api/health');
    }
}

// Create global API instance
const api = new APIClient();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { APIClient, api };
}
