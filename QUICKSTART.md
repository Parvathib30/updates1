# Quick Start Guide

Get your AI News Hub running in 3 simple steps!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Start the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173` (or another port if 5173 is busy).

## Step 3: Fetch Your First News

1. Open the app in your browser
2. Click the **"Fetch Latest"** button in the top-right corner
3. Wait 2-3 seconds while the system fetches and processes AI news
4. Enjoy browsing the latest AI news!

## Using the App

### Explore News
- Scroll through the news feed
- Click article titles to read full articles on their source websites
- View article previews, summaries, and persona tags

### Filter & Search
- Use persona filters to see news relevant to your role
- Filter by category (announcements, launches, research, policy, trends)
- Filter by date (today, this week, this month, or all time)
- Search for specific topics in the search bar

### Bookmark Articles
- Click the bookmark icon on any article to save it
- Toggle "Bookmarked Only" to view your saved articles
- Bookmarks persist in your browser's local storage

### Trending News
- Check the "Trending Now" section at the top for hot topics
- Articles are ranked by engagement and relevance

## VS Code Setup

To run this in VS Code:

1. Open the project folder in VS Code
2. Open the integrated terminal (View → Terminal or `` Ctrl+` ``)
3. Run `npm install` (first time only)
4. Run `npm run dev`
5. Click the localhost URL in the terminal to open in your browser

## Troubleshooting

**Port already in use?**
- Vite will automatically try the next available port
- Or specify a custom port: `npm run dev -- --port 3000`

**No articles showing?**
- Make sure you clicked "Fetch Latest" to populate the database
- Check your internet connection
- Open browser console (F12) to check for errors

**Need to refetch news?**
- Click "Fetch Latest" anytime to get the newest articles
- The system automatically deduplicates, so you won't get duplicates

## Need Help?

Check the full README.md for detailed documentation about features, architecture, and advanced usage.

Enjoy your AI News Hub!
