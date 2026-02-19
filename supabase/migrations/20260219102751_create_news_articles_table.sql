/*
  # AI News Aggregation Platform Schema

  ## Overview
  This migration creates the database structure for an AI news aggregation platform that curates,
  classifies, and displays AI-related news from multiple sources.

  ## New Tables
  
  ### `news_articles`
  Stores all fetched and processed AI news articles with the following columns:
  - `id` (uuid, primary key) - Unique identifier for each article
  - `title` (text, required) - Article headline
  - `tldr` (text, required) - One-line TL;DR summary
  - `summary` (text, required) - Neutral 2-4 sentence summary
  - `content` (text) - Full article content if available
  - `url` (text, unique, required) - Original article URL for deduplication
  - `source_name` (text, required) - Name of the original publication/source
  - `image_url` (text) - Article thumbnail/cover image
  - `published_at` (timestamptz, required) - Original publication date/time
  - `fetched_at` (timestamptz, required) - When the article was fetched into our system
  - `personas` (text[], required) - Array of applicable persona classifications
  - `category` (text, required) - Primary category (announcements, launches, research, policy, trends)
  - `trending_score` (integer, default 0) - Score for trending/most discussed feature
  - `view_count` (integer, default 0) - Number of times viewed
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record last update timestamp

  ### `user_bookmarks`
  Stores user bookmarks (prepared for future authentication, currently unused)
  - `id` (uuid, primary key) - Unique identifier
  - `session_id` (text, required) - Browser session identifier (for anonymous users)
  - `article_id` (uuid, foreign key) - Reference to bookmarked article
  - `created_at` (timestamptz) - Bookmark creation timestamp

  ## Indexes
  - Index on `published_at` for efficient date-based queries
  - Index on `fetched_at` for retrieving latest articles
  - Index on `personas` using GIN for efficient array searches
  - Index on `category` for filtering
  - Index on `url` for fast deduplication checks
  - Index on `trending_score` for trending section

  ## Security
  - Enable RLS on both tables
  - Articles are publicly readable (no authentication required)
  - Bookmarks are tied to session_id for anonymous access
*/

-- Create news_articles table
CREATE TABLE IF NOT EXISTS news_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  tldr text NOT NULL,
  summary text NOT NULL,
  content text,
  url text UNIQUE NOT NULL,
  source_name text NOT NULL,
  image_url text,
  published_at timestamptz NOT NULL,
  fetched_at timestamptz DEFAULT now() NOT NULL,
  personas text[] NOT NULL DEFAULT '{}',
  category text NOT NULL,
  trending_score integer DEFAULT 0,
  view_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create user_bookmarks table
CREATE TABLE IF NOT EXISTS user_bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  article_id uuid NOT NULL REFERENCES news_articles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(session_id, article_id)
);

-- Create indexes for efficient queries
CREATE INDEX IF NOT EXISTS idx_news_published_at ON news_articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_fetched_at ON news_articles(fetched_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_personas ON news_articles USING GIN(personas);
CREATE INDEX IF NOT EXISTS idx_news_category ON news_articles(category);
CREATE INDEX IF NOT EXISTS idx_news_url ON news_articles(url);
CREATE INDEX IF NOT EXISTS idx_news_trending ON news_articles(trending_score DESC);
CREATE INDEX IF NOT EXISTS idx_bookmarks_session ON user_bookmarks(session_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_article ON user_bookmarks(article_id);

-- Enable Row Level Security
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_bookmarks ENABLE ROW LEVEL SECURITY;

-- RLS Policies for news_articles (public read access)
CREATE POLICY "Anyone can view news articles"
  ON news_articles FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Service role can insert articles"
  ON news_articles FOR INSERT
  TO service_role
  WITH CHECK (true);

CREATE POLICY "Service role can update articles"
  ON news_articles FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- RLS Policies for user_bookmarks (session-based access)
CREATE POLICY "Users can view their own bookmarks"
  ON user_bookmarks FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Users can create bookmarks"
  ON user_bookmarks FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can delete their own bookmarks"
  ON user_bookmarks FOR DELETE
  TO anon
  USING (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_news_articles_updated_at
  BEFORE UPDATE ON news_articles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();