import { useState } from 'react';
import { Bookmark, ExternalLink, Calendar, TrendingUp } from 'lucide-react';
import { NewsArticle } from '../types/news';
import { addBookmark, removeBookmark, isBookmarked } from '../lib/bookmarks';

interface NewsCardProps {
  article: NewsArticle;
  onBookmarkChange?: () => void;
}

const PERSONA_COLORS: Record<string, string> = {
  "Students & Researchers": "bg-blue-100 text-blue-800",
  "Medical & Healthcare Professionals": "bg-red-100 text-red-800",
  "Developers & Programmers": "bg-green-100 text-green-800",
  "Founders & Business Leaders": "bg-purple-100 text-purple-800",
  "Investors & Venture Capitalists": "bg-yellow-100 text-yellow-800",
  "Journalists & Media Professionals": "bg-pink-100 text-pink-800",
  "Advertising & Marketing Professionals": "bg-orange-100 text-orange-800",
  "Graphic Designers & Creative Professionals": "bg-cyan-100 text-cyan-800"
};

export function NewsCard({ article, onBookmarkChange }: NewsCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked(article.id));

  const handleBookmarkToggle = () => {
    if (bookmarked) {
      removeBookmark(article.id);
    } else {
      addBookmark(article.id);
    }
    setBookmarked(!bookmarked);
    onBookmarkChange?.();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours < 1) {
      const diffMins = Math.floor(diffMs / (1000 * 60));
      return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      {article.image_url && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={article.image_url}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h2 className="text-xl font-bold text-gray-900 leading-tight flex-1 hover:text-blue-600 transition-colors">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2"
            >
              <span>{article.title}</span>
              <ExternalLink className="w-4 h-4 mt-1 flex-shrink-0 opacity-60" />
            </a>
          </h2>
          <button
            onClick={handleBookmarkToggle}
            className={`p-2 rounded-full transition-all duration-200 ${
              bookmarked
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
          >
            <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        <p className="text-sm font-semibold text-blue-600 mb-3 italic">
          {article.tldr}
        </p>

        <p className="text-gray-700 mb-4 leading-relaxed">
          {article.summary}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {article.personas.map((persona) => (
            <span
              key={persona}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                PERSONA_COLORS[persona] || 'bg-gray-100 text-gray-800'
              }`}
            >
              {persona}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <span className="font-medium text-gray-700">{article.source_name}</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(article.published_at)}
            </span>
          </div>
          {article.trending_score > 50 && (
            <div className="flex items-center gap-1 text-orange-600 font-medium">
              <TrendingUp className="w-4 h-4" />
              <span>Trending</span>
            </div>
          )}
        </div>

        <div className="mt-3">
          <span className={`inline-block px-2 py-1 text-xs font-semibold rounded uppercase ${
            article.category === 'research' ? 'bg-blue-50 text-blue-700' :
            article.category === 'launches' ? 'bg-green-50 text-green-700' :
            article.category === 'policy' ? 'bg-red-50 text-red-700' :
            article.category === 'trends' ? 'bg-purple-50 text-purple-700' :
            'bg-gray-50 text-gray-700'
          }`}>
            {article.category}
          </span>
        </div>
      </div>
    </article>
  );
}
