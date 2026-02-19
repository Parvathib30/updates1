import { useState, useEffect, useMemo } from 'react';
import { RefreshCw, Newspaper, AlertCircle } from 'lucide-react';
import { FilterBar } from './components/FilterBar';
import { NewsCard } from './components/NewsCard';
import { TrendingSection } from './components/TrendingSection';
import { LoadingState, EmptyState } from './components/LoadingState';
import { useNews } from './hooks/useNews';
import { FilterState } from './types/news';
import { getBookmarks } from './lib/bookmarks';

function App() {
  const [filters, setFilters] = useState<FilterState>({
    personas: [],
    categories: [],
    dateRange: 'all',
    searchQuery: '',
    showBookmarked: false
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [isFetching, setIsFetching] = useState(false);

  const { articles, loading, error, refetch } = useNews(filters);

  useEffect(() => {
    setBookmarkedIds(getBookmarks());
  }, []);

  const filteredArticles = useMemo(() => {
    if (!filters.showBookmarked) {
      return articles;
    }
    return articles.filter(article => bookmarkedIds.has(article.id));
  }, [articles, filters.showBookmarked, bookmarkedIds]);

  const handleBookmarkChange = () => {
    setBookmarkedIds(getBookmarks());
  };

  const fetchLatestNews = async () => {
    setIsFetching(true);
    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(
        `${supabaseUrl}/functions/v1/fetch-ai-news`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${supabaseAnonKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.ok) {
        setTimeout(() => {
          refetch();
          setIsFetching(false);
        }, 2000);
      } else {
        console.error('Failed to fetch news');
        setIsFetching(false);
      }
    } catch (err) {
      console.error('Error fetching news:', err);
      setIsFetching(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-3 rounded-lg shadow-lg">
                <Newspaper className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">AI News Hub</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Curated, real-time AI news from trusted sources
                </p>
              </div>
            </div>
            <button
              onClick={fetchLatestNews}
              disabled={isFetching}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
            >
              <RefreshCw className={`w-5 h-5 ${isFetching ? 'animate-spin' : ''}`} />
              {isFetching ? 'Fetching...' : 'Fetch Latest'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Error Loading News</h3>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        <TrendingSection />

        <FilterBar filters={filters} onFiltersChange={setFilters} />

        {loading ? (
          <LoadingState />
        ) : filteredArticles.length === 0 ? (
          <EmptyState
            message={
              filters.showBookmarked
                ? "You haven't bookmarked any articles yet. Start exploring and bookmark your favorites!"
                : "No articles match your current filters. Try adjusting your search criteria or fetch the latest news."
            }
          />
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredArticles.length}</span> article
              {filteredArticles.length !== 1 ? 's' : ''}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  onBookmarkChange={handleBookmarkChange}
                />
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 text-sm">
            <p className="mb-2">
              AI News Hub - Real-time curated news from credible sources
            </p>
            <p className="text-xs text-gray-500">
              News powered by GNews API | Data refreshes on demand
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
