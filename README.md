# 📰 News App

A modern, responsive web application for browsing and searching news articles with a clean, intuitive interface.

## Features

- **🔍 Search Functionality**: Search for news articles by keywords
- **📁 Category Filtering**: Filter news by categories (Technology, Sports, Business, Health, Entertainment, Science)
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **⚡ Fast Loading**: Optimized for performance with pagination
- **🎨 Modern UI**: Clean, attractive design with smooth animations
- **🔄 Refresh Content**: Manual refresh button to get latest news
- **⌨️ Keyboard Shortcuts**: 
  - `Ctrl/Cmd + K` - Focus search input
  - `Escape` - Clear search

## How to Use

### Method 1: Direct Browser Opening (Recommended)
1. Simply double-click the `index.html` file to open it in your web browser
2. The application will load with sample news data
3. Start searching or browsing categories immediately

### Method 2: Local Server (For Development)
If you want to run it with a local server:

```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx serve .

# Then open http://localhost:8000 in your browser
```

## Customization

### Adding Real News API
To use real news data instead of sample data:

1. Get a free API key from [NewsAPI.org](https://newsapi.org/)
2. Open `script.js` file
3. Replace `YOUR_API_KEY` with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

### Modifying Categories
You can add or modify categories in the `index.html` file:
```html
<select id="categoryFilter">
    <option value="">All Categories</option>
    <option value="technology">Technology</option>
    <!-- Add more categories here -->
</select>
```

And update the category colors in `script.js`:
```javascript
const categoryColors = {
    technology: '#00c851',
    // Add new category colors here
};
```

## File Structure

```
news-app/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Features in Detail

### Search
- Type keywords in the search box and press Enter or click Search
- Search across titles, descriptions, and sources
- Clear search with the Clear button or Escape key

### Categories
- Filter news by 6 main categories
- All categories show when no filter is selected
- Category selection persists during pagination

### Pagination
- Navigate through news articles with Previous/Next buttons
- Page information displayed in the center
- Automatic pagination handling

### Responsive Design
- Mobile-first approach
- Flexible grid layout
- Touch-friendly controls
- Adaptive font sizes

## Development Notes

This application is built with:
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **Vanilla JavaScript** - No frameworks required
- **Responsive Design** - Mobile-first approach

The app uses sample data by default to demonstrate functionality without requiring an API key. For production use, integrate with a real news API service.

## Troubleshooting

**Issue**: Page doesn't load properly
**Solution**: Make sure all files (index.html, styles.css, script.js) are in the same directory

**Issue**: Search doesn't work
**Solution**: The demo uses sample data - in a real implementation, you'd need to add an API key

**Issue**: Images not loading
**Solution**: This is normal for sample data - real implementation would show actual article images

## License

This project is open source and available under the MIT License.