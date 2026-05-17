// News API configuration
const API_KEY = 'YOUR_API_KEY'; // You'll need to get a free API key from newsapi.org
const BASE_URL = 'https://newsapi.org/v2';

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const categoryFilter = document.getElementById('categoryFilter');
const refreshBtn = document.getElementById('refreshBtn');
const newsContainer = document.getElementById('newsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');

// App state
let currentPage = 1;
let currentQuery = '';
let currentCategory = '';
const pageSize = 12;

// Category colors mapping
const categoryColors = {
    technology: '#00c851',
    sports: '#ff6d00',
    business: '#2962ff',
    health: '#d50000',
    entertainment: '#aa00ff',
    science: '#00bfa5',
    general: '#666666'
};

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    loadNews();
    
    // Event listeners
    searchBtn.addEventListener('click', handleSearch);
    clearBtn.addEventListener('click', clearSearch);
    refreshBtn.addEventListener('click', loadNews);
    prevBtn.addEventListener('click', () => changePage(-1));
    nextBtn.addEventListener('click', () => changePage(1));
    
    // Enter key in search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Category filter change
    categoryFilter.addEventListener('change', () => {
        currentCategory = categoryFilter.value;
        currentPage = 1;
        loadNews();
    });
});

// Load news articles
async function loadNews() {
    showLoading();
    
    try {
        let url;
        
        if (currentQuery) {
            // Search mode
            url = `${BASE_URL}/everything?q=${encodeURIComponent(currentQuery)}&pageSize=${pageSize}&page=${currentPage}&sortBy=publishedAt`;
        } else if (currentCategory) {
            // Category mode
            url = `${BASE_URL}/top-headlines?category=${currentCategory}&pageSize=${pageSize}&page=${currentPage}&country=us`;
        } else {
            // General headlines
            url = `${BASE_URL}/top-headlines?pageSize=${pageSize}&page=${currentPage}&country=us`;
        }
        
        // For demo purposes, we'll use sample data since we don't have an API key
        // In a real app, you would use: const response = await fetch(`${url}&apiKey=${API_KEY}`);
        const articles = await fetchSampleNews();
        
        displayNews(articles);
        updatePagination();
        
    } catch (error) {
        showError('Failed to load news. Please try again later.');
        console.error('Error loading news:', error);
    }
}

// Handle search functionality
function handleSearch() {
    const query = searchInput.value.trim();
    if (query) {
        currentQuery = query;
        currentCategory = '';
        categoryFilter.value = '';
        currentPage = 1;
        loadNews();
    }
}

// Clear search
function clearSearch() {
    searchInput.value = '';
    currentQuery = '';
    currentCategory = '';
    categoryFilter.value = '';
    currentPage = 1;
    loadNews();
}

// Change page
function changePage(direction) {
    currentPage += direction;
    loadNews();
}

// Update pagination controls
function updatePagination() {
    prevBtn.disabled = currentPage <= 1;
    pageInfo.textContent = `Page ${currentPage}`;
    // In a real app, you'd check if there are more results
    nextBtn.disabled = false; // Simplified for demo
}

// Display news articles
function displayNews(articles) {
    if (!articles || articles.length === 0) {
        newsContainer.innerHTML = `
            <div class="no-results">
                <h3>No news found</h3>
                <p>Try different search terms or categories</p>
            </div>
        `;
        return;
    }
    
    const newsGrid = document.createElement('div');
    newsGrid.className = 'news-grid';
    
    articles.forEach(article => {
        const card = createNewsCard(article);
        newsGrid.appendChild(card);
    });
    
    newsContainer.innerHTML = '';
    newsContainer.appendChild(newsGrid);
}

// Create news card element
function createNewsCard(article) {
    const card = document.createElement('div');
    card.className = 'news-card';
    
    const category = article.category || 'general';
    const categoryColor = categoryColors[category] || categoryColors.general;
    
    card.innerHTML = `
        ${article.urlToImage ? 
            `<img src="${article.urlToImage}" alt="${article.title}" class="news-image" onerror="this.style.display='none'">` :
            `<div class="news-image">No Image Available</div>`
        }
        <div class="news-content">
            <span class="news-category" style="background: ${categoryColor}; color: white;">
                ${category}
            </span>
            <h3 class="news-title">${article.title || 'No title'}</h3>
            <p class="news-description">${article.description || 'No description available'}</p>
            <div class="news-meta">
                <span class="news-source">${article.source?.name || 'Unknown Source'}</span>
                <span class="news-date">${formatDate(article.publishedAt)}</span>
            </div>
        </div>
    `;
    
    // Add click functionality to open article
    card.addEventListener('click', () => {
        if (article.url) {
            window.open(article.url, '_blank');
        }
    });
    
    return card;
}

// Format date
function formatDate(dateString) {
    if (!dateString) return 'Unknown date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Show loading state
function showLoading() {
    newsContainer.innerHTML = '<div class="loading">Loading news...</div>';
}

// Show error message
function showError(message) {
    newsContainer.innerHTML = `
        <div class="no-results">
            <h3>Oops!</h3>
            <p>${message}</p>
            <button onclick="loadNews()" style="margin-top: 15px; padding: 10px 20px; background: #4b6cb7; color: white; border: none; border-radius: 25px; cursor: pointer;">Try Again</button>
        </div>
    `;
}

// Fetch sample news data (for demo without API key)
async function fetchSampleNews() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Sample news data
    const sampleNews = [
        {
            title: "New AI Breakthrough in Healthcare",
            description: "Scientists have developed a revolutionary AI system that can diagnose diseases with 99% accuracy, potentially transforming healthcare worldwide.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=500",
            publishedAt: "2024-01-15T10:30:00Z",
            source: { name: "Tech News Daily" },
            category: "technology"
        },
        {
            title: "Olympic Games Preparation Update",
            description: "Athletes from around the world are intensifying their training as the upcoming Olympic Games approach, with new records expected to be broken.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=500",
            publishedAt: "2024-01-14T14:15:00Z",
            source: { name: "Sports World" },
            category: "sports"
        },
        {
            title: "Global Markets Show Strong Recovery",
            description: "Stock markets worldwide are showing signs of strong recovery following recent economic uncertainties, with tech stocks leading the growth.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
            publishedAt: "2024-01-14T09:45:00Z",
            source: { name: "Financial Times" },
            category: "business"
        },
        {
            title: "Breakthrough in Cancer Research",
            description: "Medical researchers announce a significant breakthrough in cancer treatment that could improve survival rates for multiple cancer types.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500",
            publishedAt: "2024-01-13T16:20:00Z",
            source: { name: "Medical Journal" },
            category: "health"
        },
        {
            title: "New Streaming Service Launches",
            description: "A major entertainment company has launched a new streaming platform with exclusive content and innovative features for subscribers.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=500",
            publishedAt: "2024-01-13T11:30:00Z",
            source: { name: "Entertainment Weekly" },
            category: "entertainment"
        },
        {
            title: "Space Mission Discovers New Exoplanet",
            description: "NASA's latest space mission has discovered an Earth-like exoplanet in the habitable zone of a nearby star system.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=500",
            publishedAt: "2024-01-12T13:45:00Z",
            source: { name: "Space Science Today" },
            category: "science"
        },
        {
            title: "Renewable Energy Hits Record Production",
            description: "Solar and wind energy production reached new all-time highs last month, marking a significant milestone in the transition to clean energy.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1509390924436-87dbac40c290?w=500",
            publishedAt: "2024-01-12T08:15:00Z",
            source: { name: "Green Energy Report" },
            category: "technology"
        },
        {
            title: "Championship Finals This Weekend",
            description: "The highly anticipated championship finals are scheduled for this weekend, with millions of fans expected to tune in worldwide.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=500",
            publishedAt: "2024-01-11T17:30:00Z",
            source: { name: "Sports Central" },
            category: "sports"
        }
    ];
    
    // Filter by category if needed
    let filteredNews = sampleNews;
    if (currentCategory) {
        filteredNews = sampleNews.filter(article => 
            article.category === currentCategory
        );
    }
    
    // Filter by search query if needed
    if (currentQuery) {
        const query = currentQuery.toLowerCase();
        filteredNews = sampleNews.filter(article => 
            article.title.toLowerCase().includes(query) ||
            article.description.toLowerCase().includes(query) ||
            article.source.name.toLowerCase().includes(query)
        );
    }
    
    // Simulate pagination
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredNews.slice(startIndex, endIndex);
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search focus
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Escape to clear search
    if (e.key === 'Escape') {
        clearSearch();
    }
});