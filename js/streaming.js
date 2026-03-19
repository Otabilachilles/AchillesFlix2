// Streaming Sites Configuration
// This file contains links to legitimate streaming services

const streamingSites = [
    {
        id: 'netflix',
        name: 'Netflix',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
        color: '#E50914',
        searchUrl: 'https://www.netflix.com/search?q=',
        subscription: 'Paid'
    },
    {
        id: 'amazon',
        name: 'Amazon Prime',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.jpg',
        color: '#00A8E1',
        searchUrl: 'https://www.primevideo.com/search/?query=',
        subscription: 'Paid'
    },
    {
        id: 'hulu',
        name: 'Hulu',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Hulu_Logo.svg',
        color: '#1CE783',
        searchUrl: 'https://www.hulu.com/search?q=',
        subscription: 'Paid'
    },
    {
        id: 'disney',
        name: 'Disney+',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg',
        color: '#113CCF',
        searchUrl: 'https://www.disneyplus.com/search?q=',
        subscription: 'Paid'
    },
    {
        id: 'hbomax',
        name: 'HBO Max',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg',
        color: '#5822B4',
        searchUrl: 'https://www.max.com/search?q=',
        subscription: 'Paid'
    },
    {
        id: 'youtube',
        name: 'YouTube Movies',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Play_Button.svg',
        color: '#FF0000',
        searchUrl: 'https://www.youtube.com/results?search_query=',
        subscription: 'Rent/Buy'
    },
    {
        id: 'apple',
        name: 'Apple TV+',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/2/28/AppleTVPlusLogo.png',
        color: '#000000',
        searchUrl: 'https://tv.apple.com/search?term=',
        subscription: 'Paid'
    },
    {
        id: 'paramount',
        name: 'Paramount+',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Paramount%2B_logo.svg',
        color: '#0064FF',
        searchUrl: 'https://www.paramountplus.com/search/?search=',
        subscription: 'Paid'
    },
    {
        id: 'peacock',
        name: 'Peacock',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Peacock_Logo.svg',
        color: '#000000',
        searchUrl: 'https://www.peacocktv.com/search?q=',
        subscription: 'Free/Paid'
    },
    {
        id: 'crackle',
        name: 'Crackle',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/3/35/Crackle_Logo.svg',
        color: '#F4811F',
        searchUrl: 'https://www.crackle.com/?s=',
        subscription: 'Free'
    },
    {
        id: 'tubi',
        name: 'Tubi TV',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Tubi_TV_Logo.svg',
        color: '#000000',
        searchUrl: 'https://tubitv.com/search/?query=',
        subscription: 'Free'
    },
    {
        id: 'pluto',
        name: 'Pluto TV',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Pluto_TV_Logo.svg',
        color: '#000000',
        searchUrl: 'https://pluto.tv/search?q=',
        subscription: 'Free'
    }
];

// Function to get streaming site link for a movie
function getStreamingLinks(movieTitle) {
    return streamingSites.map(site => ({
        ...site,
        url: `${site.searchUrl}${encodeURIComponent(movieTitle)}`,
        available: Math.random() > 0.5 // Random for demo - in real app, would check actual availability
    }));
}

// Function to get random streaming sites (for demo purposes)
function getRandomStreamingSites(count = 4) {
    const shuffled = [...streamingSites].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map(site => ({
        ...site,
        url: site.searchUrl,
        available: true
    }));
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { streamingSites, getStreamingLinks, getRandomStreamingSites };
}
