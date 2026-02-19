export type Persona =
  | "Students & Researchers"
  | "Medical & Healthcare Professionals"
  | "Developers & Programmers"
  | "Founders & Business Leaders"
  | "Investors & Venture Capitalists"
  | "Journalists & Media Professionals"
  | "Advertising & Marketing Professionals"
  | "Graphic Designers & Creative Professionals";

export type Category = "announcements" | "launches" | "research" | "policy" | "trends";

export interface NewsArticle {
  id: string;
  title: string;
  tldr: string;
  summary: string;
  content: string;
  url: string;
  source_name: string;
  image_url: string | null;
  published_at: string;
  fetched_at: string;
  personas: Persona[];
  category: Category;
  trending_score: number;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface FilterState {
  personas: Persona[];
  categories: Category[];
  dateRange: "today" | "week" | "month" | "all";
  searchQuery: string;
  showBookmarked: boolean;
}
