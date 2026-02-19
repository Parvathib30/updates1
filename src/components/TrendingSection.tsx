import { TrendingUp, ExternalLink } from 'lucide-react';
import { useTrendingNews } from '../hooks/useNews';

export function TrendingSection() {
  const { articles, loading } = useTrendingNews();

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-orange-600" />
          Trending Now
        </h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse bg-white rounded-lg p-4">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (articles.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-6 mb-6 shadow-md">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <TrendingUp className="w-6 h-6 text-orange-600" />
        Trending Now
      </h2>
      <div className="space-y-3">
        {articles.map((article, index) => (
          <a
            key={article.id}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white rounded-lg p-4 hover:shadow-lg transition-all duration-200 border border-orange-100"
          >
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 mb-1 flex items-start gap-2 group">
                  <span className="flex-1">{article.title}</span>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-orange-600 transition-colors flex-shrink-0 mt-1" />
                </h3>
                <p className="text-sm text-gray-600 line-clamp-1">{article.tldr}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="font-medium">{article.source_name}</span>
                  <span className="text-orange-600 font-semibold">
                    {article.trending_score} trending score
                  </span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
