# Size Curve Optimizer

Transform your sales data into AI-powered size curve recommendations. Reduce dead inventory and prevent stockouts with data-driven size distribution planning.

## Features

- **CSV Data Upload**: Drag-and-drop your historical sales data (style, color, size, unitsSold)
- **Automatic Product Categorization**: AI classifies products into tops, bottoms, and outerwear
- **Interactive Performance Heatmaps**: Visual size performance patterns with color-coded velocity
- **AI-Powered Recommendations**: Claude AI analyzes your data and suggests optimal size curves
- **Exportable Results**: Download recommendations in CSV or JSON format for PLM/ERP integration
- **Sample Data Demo**: Try the tool without uploading your own data
- **Mobile-Responsive**: Works seamlessly on desktop, tablet, and mobile devices

## Setup Instructions

### 1. Anthropic API Key Required

To use the AI recommendation features, you'll need an Anthropic API key:

1. Sign up at [console.anthropic.com](https://console.anthropic.com)
2. Create an API key
3. When prompted in the app, enter your key (starts with `sk-ant-...`)
4. Your API key is stored locally in your browser and never sent to our servers

### 2. Data Format

Your CSV file should contain these columns:

```csv
style,color,size,unitsSold
Performance Jogger,Black,M,150
Tank Top,White,S,120
Hoodie,Navy,L,200
...
```

**Required Columns:**
- `style`: Product name (e.g., "Performance Jogger", "Tank Top")
- `color`: Color variant (e.g., "Black", "White", "Navy")
- `size`: Size (XXS, XS, S, M, L, XL, XXL, XXXL)
- `unitsSold`: Number of units sold (integer)

### 3. Running Locally

```bash
# No build process needed - open index.html directly
open index.html

# Or serve with any static server
npx serve .
python3 -m http.server 8000
```

### 4. Deployment

Deploy to Vercel, Netlify, or any static hosting service:

```bash
# Deploy to Vercel
npx vercel --prod

# Or copy files to your web server
cp -r * /var/www/html/
```

## How It Works

### 1. Data Analysis
- Automatically categorizes products into tops, bottoms, and outerwear
- Calculates size performance metrics (units sold, percentage distribution)
- Generates velocity scores for each size within categories

### 2. AI Recommendations
- Sends anonymized performance data to Claude AI
- Receives optimized size curve percentages
- Includes confidence scores and strategic insights
- Explains reasoning behind recommendations

### 3. Export & Integration
- Export recommendations as CSV for spreadsheet use
- Export as JSON for programmatic integration
- Compatible with common PLM/ERP systems
- Includes metadata like confidence scores and export date

## Sample Data

The tool includes realistic sample data featuring:
- 10 different product styles across categories
- 6 color variants per style
- 8 size options (XXS through XXXL)
- Realistic size distribution patterns (M/L as bestsellers)

## Privacy & Security

- **Client-Side Processing**: All data analysis happens in your browser
- **No Data Upload**: Your sales data never leaves your device (except for AI recommendations)
- **API Key Storage**: Anthropic API key stored locally in browser localStorage
- **Secure AI Calls**: Only anonymized performance summaries sent to Claude AI

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

Requires JavaScript enabled for full functionality.

## Troubleshooting

### CSV Upload Issues
- Ensure column names match exactly: `style`, `color`, `size`, `unitsSold`
- Check for special characters or encoding issues
- Verify unitsSold values are numbers, not text

### API Key Problems
- Verify key starts with `sk-ant-` and is complete
- Check Anthropic console for usage limits
- Try clearing browser localStorage and re-entering key

### Performance Issues
- Large files (>10MB) may process slowly
- Chrome recommended for best performance
- Clear browser cache if visualizations don't load

## Use Cases

### Apparel Brands
- Optimize production quantities by size
- Reduce dead inventory in slow-moving sizes
- Prevent stockouts in core sizes
- Improve inventory turn and margins

### Retailers
- Optimize size buying for different categories
- Compare brand performance patterns
- Adjust size mixes based on local demographics
- Plan seasonal size curve variations

### Fashion Buyers
- Data-driven size allocation decisions
- Category-specific size insights
- Mobile-friendly analysis for on-the-go planning
- Export results for vendor discussions

## Technical Details

### Built With
- **Frontend**: React 18 (via CDN)
- **Styling**: Tailwind CSS
- **CSV Processing**: PapaParse
- **AI Integration**: Anthropic Claude API
- **Data Storage**: localStorage (client-side only)

### File Structure
```
├── index.html          # Single-page application
├── vercel.json         # Deployment configuration
├── package.json        # Dependencies (for reference)
└── README.md          # Documentation
```

### Performance Optimizations
- Single-file deployment for fast loading
- CDN-based dependencies for caching
- Client-side processing for data privacy
- Responsive design for all device sizes

## Support

For questions or issues:
1. Check this README for common solutions
2. Verify your CSV format matches requirements
3. Ensure Anthropic API key is valid and has usage remaining
4. Test with sample data to isolate issues

## License

MIT License - see source code for full details.