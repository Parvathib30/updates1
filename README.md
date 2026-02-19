# AI News Hub

A comprehensive, real-time AI news aggregation platform that curates, classifies, and displays AI-related news from trusted sources worldwide.

## Features

### Core Functionality
- **Real-time News Aggregation**: Fetches latest AI news from GNews API
- **Smart Classification**: Automatically categorizes articles by persona and topic
- **Advanced Filtering**: Filter by persona, category, date range, and search keywords
- **Bookmarking**: Save favorite articles with local storage persistence
- **Trending Section**: Highlights the most discussed and trending AI news
- **Responsive Design**: Fully mobile and desktop optimized

### Persona Classifications
Articles are intelligently tagged for these audiences:
- Students & Researchers
- Medical & Healthcare Professionals
- Developers & Programmers
- Founders & Business Leaders
- Investors & Venture Capitalists
- Journalists & Media Professionals
- Advertising & Marketing Professionals
- Graphic Designers & Creative Professionals

### Category Types
- Announcements - Industry announcements and updates
- Launches - New model/tool/product launches
- Research - Research breakthroughs and papers
- Policy - Regulations and policy updates
- Trends - Emerging trends and analysis

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Environment variables are pre-configured in `.env` file with Supabase credentials

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the local development URL (typically `http://localhost:5173`)

### First Time Setup

1. Click the **"Fetch Latest"** button in the top right to populate the database with AI news
2. Wait a few seconds for the articles to be fetched and processed
3. The news feed will automatically refresh with the latest articles

## Usage

### Fetching News
- Click **"Fetch Latest"** button to retrieve the newest AI news from GNews API
- The system automatically deduplicates articles and classifies them by persona and category

### Filtering
- **Persona Filter**: Click persona tags to filter news relevant to specific audiences
- **Category Filter**: Select categories to view specific types of news
- **Date Range**: Filter by Today, This Week, This Month, or All Time
- **Search**: Use the search bar to find specific topics or keywords
- **Bookmarks**: Toggle to view only bookmarked articles

### Bookmarking
- Click the bookmark icon on any article card to save it
- Bookmarks are stored locally in your browser
- Toggle "Bookmarked Only" filter to view saved articles

### Trending Section
- Top 5 trending articles appear at the top of the page
- Sorted by trending score based on engagement and relevance

## Technical Architecture

### Frontend Stack
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for build tooling

### Backend & Data
- **Supabase** for database and serverless functions
- **PostgreSQL** with Row Level Security (RLS)
- **Edge Functions** for news fetching and processing

### Database Schema
- `news_articles` - Stores fetched and processed articles
- `user_bookmarks` - Manages user bookmarks (prepared for future auth)

### API Integration
- **GNews API** - Primary news source (API key: 3759f8eda4dadfddd98dc40efa5ac8ba)

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript type checking
```

## Project Structure

```
src/
├── components/          # React components
│   ├── FilterBar.tsx    # Filtering and search UI
│   ├── NewsCard.tsx     # Individual news article card
│   ├── TrendingSection.tsx  # Trending news section
│   └── LoadingState.tsx # Loading and empty states
├── hooks/               # Custom React hooks
│   └── useNews.ts       # News fetching and filtering logic
├── lib/                 # Utility libraries
│   ├── supabase.ts      # Supabase client configuration
│   └── bookmarks.ts     # Bookmark management utilities
├── types/               # TypeScript type definitions
│   └── news.ts          # News article and filter types
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles

supabase/
└── functions/
    └── fetch-ai-news/   # Edge function for news fetching
        └── index.ts     # News API integration and processing
```

## Features Implemented

✅ Real-time news aggregation from GNews API
✅ Semantic classification by persona (8 categories)
✅ Category classification (5 types)
✅ Advanced multi-filter system
✅ Full-text search functionality
✅ Bookmarking with local storage
✅ Trending news section
✅ Responsive mobile-first design
✅ Loading states and smooth transitions
✅ Date-based filtering
✅ Deduplication by URL
✅ Professional, clean UI/UX

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is private and proprietary.
