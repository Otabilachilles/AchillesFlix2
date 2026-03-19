// Category filtering functionality

document.addEventListener('DOMContentLoaded', function() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    if (categoryBtns.length > 0) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                categoryBtns.forEach(b => b.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Filter movies by category
                const category = this.dataset.category;
                filterByCategory(category);
            });
        });

        // Check URL for category parameter
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');
        
        if (categoryParam) {
            const matchingBtn = document.querySelector(`[data-category="${categoryParam}"]`);
            if (matchingBtn) {
                matchingBtn.click();
            }
        }
    }
});

// Filter movies by category
function filterByCategory(category) {
    const filteredMovies = getMoviesByCategory(category);
    loadMovies(filteredMovies);
}
