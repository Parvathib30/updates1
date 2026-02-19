import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { NewsArticle, FilterState } from '../types/news';

export function useNews(filters: FilterState) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchArticles();
  }, [filters]);

  async function fetchArticles() {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('news_articles')
        .select('*')
        .order('published_at', { ascending: false });

      if (filters.personas.length > 0) {
        query = query.overlaps('personas', filters.personas);
      }

      if (filters.categories.length > 0) {
        query = query.in('category', filters.categories);
      }

      if (filters.dateRange !== 'all') {
        const now = new Date();
        let startDate: Date;

        switch (filters.dateRange) {
          case 'today':
            startDate = new Date(now.setHours(0, 0, 0, 0));
            break;
          case 'week':
            startDate = new Date(now.setDate(now.getDate() - 7));
            break;
          case 'month':
            startDate = new Date(now.setMonth(now.getMonth() - 1));
            break;
          default:
            startDate = new Date(0);
        }

        query = query.gte('published_at', startDate.toISOString());
      }

      if (filters.searchQuery) {
        query = query.or(
          `title.ilike.%${filters.searchQuery}%,summary.ilike.%${filters.searchQuery}%,tldr.ilike.%${filters.searchQuery}%`
        );
      }

      const { data, error: fetchError } = await query.limit(100);

      if (fetchError) throw fetchError;

      setArticles(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch articles');
      console.error('Error fetching articles:', err);
    } finally {
      setLoading(false);
    }
  }

  return { articles, loading, error, refetch: fetchArticles };
}

export function useTrendingNews() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrending();
  }, []);

  async function fetchTrending() {
    try {
      const { data } = await supabase
        .from('news_articles')
        .select('*')
        .order('trending_score', { ascending: false })
        .limit(5);

      setArticles(data || []);
    } catch (err) {
      console.error('Error fetching trending:', err);
    } finally {
      setLoading(false);
    }
  }

  return { articles, loading };
}
