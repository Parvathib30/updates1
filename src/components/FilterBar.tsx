import { Search, X, Bookmark } from 'lucide-react';
import { FilterState, Persona, Category } from '../types/news';

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const ALL_PERSONAS: Persona[] = [
  "Students & Researchers",
  "Medical & Healthcare Professionals",
  "Developers & Programmers",
  "Founders & Business Leaders",
  "Investors & Venture Capitalists",
  "Journalists & Media Professionals",
  "Advertising & Marketing Professionals",
  "Graphic Designers & Creative Professionals"
];

const ALL_CATEGORIES: Category[] = [
  "announcements",
  "launches",
  "research",
  "policy",
  "trends"
];

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const togglePersona = (persona: Persona) => {
    const newPersonas = filters.personas.includes(persona)
      ? filters.personas.filter(p => p !== persona)
      : [...filters.personas, persona];

    onFiltersChange({ ...filters, personas: newPersonas });
  };

  const toggleCategory = (category: Category) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];

    onFiltersChange({ ...filters, categories: newCategories });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      personas: [],
      categories: [],
      dateRange: 'all',
      searchQuery: '',
      showBookmarked: false
    });
  };

  const hasActiveFilters =
    filters.personas.length > 0 ||
    filters.categories.length > 0 ||
    filters.dateRange !== 'all' ||
    filters.searchQuery !== '' ||
    filters.showBookmarked;

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6">
      <div className="mb-6">
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
          Search News
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            id="search"
            type="text"
            placeholder="Search by title, summary, or keywords..."
            value={filters.searchQuery}
            onChange={(e) => onFiltersChange({ ...filters, searchQuery: e.target.value })}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date Range
          </label>
          <div className="flex flex-wrap gap-2">
            {(['today', 'week', 'month', 'all'] as const).map((range) => (
              <button
                key={range}
                onClick={() => onFiltersChange({ ...filters, dateRange: range })}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filters.dateRange === range
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {range === 'today' ? 'Today' : range === 'week' ? 'This Week' : range === 'month' ? 'This Month' : 'All Time'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quick Actions
          </label>
          <button
            onClick={() => onFiltersChange({ ...filters, showBookmarked: !filters.showBookmarked })}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              filters.showBookmarked
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${filters.showBookmarked ? 'fill-current' : ''}`} />
            Bookmarked Only
          </button>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Filter by Persona
        </label>
        <div className="flex flex-wrap gap-2">
          {ALL_PERSONAS.map((persona) => (
            <button
              key={persona}
              onClick={() => togglePersona(persona)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                filters.personas.includes(persona)
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {persona}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Filter by Category
        </label>
        <div className="flex flex-wrap gap-2">
          {ALL_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => toggleCategory(category)}
              className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                filters.categories.includes(category)
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearAllFilters}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-all"
        >
          <X className="w-4 h-4" />
          Clear All Filters
        </button>
      )}
    </div>
  );
}
