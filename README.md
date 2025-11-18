# EMI Portal Documentation

Documentation site built with [Nextra](https://nextra.site).

##  Quick Start

\\\ash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
\\\

##  Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify
1. Build command: \
pm run build\
2. Publish directory: \out\

### GitHub Pages
\\\ash
npm run build
# Upload the 'out' folder to gh-pages branch
\\\

##  Structure

- \pages/\ - Documentation pages (MDX files)
- \pages/_meta.json\ - Navigation configuration
- \	heme.config.jsx\ - Theme customization
- \public/\ - Static assets

##  Features

-  MDX support
-  Full-text search
-  Syntax highlighting
-  Mobile responsive
-  Dark mode (optional)
-  Auto-generated sidebar

##  Documentation Categories

- **Guides** - Quick starts and tutorials
- **Architecture** - Design patterns and system architecture
- **Deployment** - Deployment guides for different environments
- **Migration** - Migration and upgrade guides
- **Optimization** - Performance optimization strategies
