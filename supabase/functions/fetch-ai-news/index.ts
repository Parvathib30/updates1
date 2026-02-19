import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const GNEWS_API_KEY = "3759f8eda4dadfddd98dc40efa5ac8ba";
const GNEWS_API_URL = "https://gnews.io/api/v4/search";

interface GNewsArticle {
  title: string;
  description: string;
  content: string;
  url: string;
  image: string;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

const PERSONA_KEYWORDS = {
  "Students & Researchers": [
    "research", "paper", "study", "academic", "university", "arxiv", "phd", "dataset",
    "benchmark", "experiment", "findings", "discovery", "thesis", "publication", "scholar"
  ],
  "Medical & Healthcare Professionals": [
    "medical", "healthcare", "health", "diagnosis", "patient", "clinical", "hospital",
    "drug", "disease", "treatment", "therapy", "radiology", "diagnostic", "medicine"
  ],
  "Developers & Programmers": [
    "code", "api", "github", "open source", "developer", "programming", "sdk", "library",
    "framework", "python", "javascript", "tool", "build", "implementation", "technical"
  ],
  "Founders & Business Leaders": [
    "startup", "founder", "ceo", "business", "company", "enterprise", "strategy", "leadership",
    "market", "revenue", "growth", "scale", "launch", "product", "commercial"
  ],
  "Investors & Venture Capitalists": [
    "funding", "investment", "venture", "capital", "valuation", "ipo", "acquisition",
    "merger", "round", "investor", "vc", "billion", "million", "raised", "deal"
  ],
  "Journalists & Media Professionals": [
    "news", "media", "journalism", "content", "story", "reporting", "press", "publication",
    "article", "analysis", "coverage", "interview", "editorial", "writing"
  ],
  "Advertising & Marketing Professionals": [
    "marketing", "advertising", "campaign", "brand", "ad", "promotion", "customer",
    "audience", "engagement", "conversion", "seo", "content marketing", "social media"
  ],
  "Graphic Designers & Creative Professionals": [
    "design", "creative", "image", "visual", "art", "graphic", "video", "animation",
    "render", "illustration", "generative", "style", "aesthetic", "midjourney", "dalle"
  ]
};

const CATEGORY_KEYWORDS = {
  "announcements": ["announce", "unveil", "introduce", "reveal", "launch", "release"],
  "launches": ["launch", "release", "debut", "available", "new", "introducing"],
  "research": ["research", "study", "paper", "findings", "discover", "experiment"],
  "policy": ["regulation", "policy", "law", "government", "legal", "compliance", "ethics"],
  "trends": ["trend", "future", "prediction", "forecast", "emerging", "adoption"]
};

function classifyPersonas(text: string): string[] {
  const lowerText = text.toLowerCase();
  const personas: string[] = [];

  for (const [persona, keywords] of Object.entries(PERSONA_KEYWORDS)) {
    const matchCount = keywords.filter(keyword =>
      lowerText.includes(keyword.toLowerCase())
    ).length;

    if (matchCount >= 2) {
      personas.push(persona);
    }
  }

  if (personas.length === 0) {
    personas.push("Developers & Programmers");
  }

  return personas;
}

function categorizeArticle(text: string): string {
  const lowerText = text.toLowerCase();
  let maxScore = 0;
  let category = "announcements";

  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    const score = keywords.filter(keyword =>
      lowerText.includes(keyword.toLowerCase())
    ).length;

    if (score > maxScore) {
      maxScore = score;
      category = cat;
    }
  }

  return category;
}

function generateTLDR(title: string, description: string): string {
  const combined = `${title}. ${description}`;
  const sentences = combined.split(/[.!?]+/).filter(s => s.trim().length > 0);

  if (sentences.length > 0) {
    return sentences[0].trim().substring(0, 150);
  }

  return title.substring(0, 150);
}

function generateSummary(description: string, content: string): string {
  const text = content || description;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);

  const summary = sentences.slice(0, 3).join('. ');

  if (summary.length > 500) {
    return summary.substring(0, 497) + '...';
  }

  return summary + (summary.endsWith('.') ? '' : '.');
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const aiTopics = [
      "artificial intelligence",
      "machine learning",
      "OpenAI",
      "ChatGPT",
      "GPT-4",
      "Claude AI",
      "Anthropic",
      "Google AI",
      "Gemini",
      "LLM",
      "generative AI",
      "neural network"
    ];

    const allArticles: any[] = [];

    for (const topic of aiTopics.slice(0, 3)) {
      const gnewsUrl = `${GNEWS_API_URL}?q=${encodeURIComponent(topic)}&lang=en&max=10&apikey=${GNEWS_API_KEY}`;

      const response = await fetch(gnewsUrl);

      if (!response.ok) {
        console.error(`GNews API error for topic ${topic}:`, await response.text());
        continue;
      }

      const data = await response.json();

      if (data.articles && Array.isArray(data.articles)) {
        for (const article of data.articles) {
          const fullText = `${article.title} ${article.description} ${article.content || ''}`;
          const personas = classifyPersonas(fullText);
          const category = categorizeArticle(fullText);
          const tldr = generateTLDR(article.title, article.description);
          const summary = generateSummary(article.description, article.content);

          const { error } = await supabase.from("news_articles").upsert({
            title: article.title,
            tldr: tldr,
            summary: summary,
            content: article.content || article.description,
            url: article.url,
            source_name: article.source.name,
            image_url: article.image,
            published_at: article.publishedAt,
            personas: personas,
            category: category,
            trending_score: Math.floor(Math.random() * 100)
          }, {
            onConflict: "url",
            ignoreDuplicates: true
          });

          if (!error) {
            allArticles.push({
              title: article.title,
              url: article.url,
              personas: personas
            });
          }
        }
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        articlesProcessed: allArticles.length,
        message: `Successfully fetched and processed ${allArticles.length} AI news articles`
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200
      }
    );

  } catch (error) {
    console.error("Error fetching news:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500
      }
    );
  }
});
