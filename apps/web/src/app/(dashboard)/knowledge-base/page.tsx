'use client';

import { CategoryCard } from '@/components/category-card';
import { FeaturedArticle } from '@/components/featured-article';
import { ArticleCard } from '@/components/article-card';

const categories = [
  { icon: 'eco', title: 'Soil Health', description: 'Regenerative practices, nutrient management, and soil testing.' },
  { icon: 'bug_report', title: 'Pest Control', description: 'Integrated pest management and biological solutions.' },
  { icon: 'query_stats', title: 'Market Intelligence', description: 'Commodity forecasting and global supply chain insights.' },
  { icon: 'water_drop', title: 'Water Management', description: 'Precision irrigation and sustainable water sourcing.' },
];

const featuredArticles = [
  {
    type: 'Report',
    readTime: '12 min read',
    title: 'Vertical Farming: 2024 Efficiency Benchmark',
    description: 'An exhaustive analysis of energy consumption and yield optimization in climate-controlled environments. Discover how AI-driven lighting reduces costs by 40%.',
    author: 'Dr. Elena Rostova',
    isPremium: true,
  },
];

const secondaryArticles = [
  {
    type: 'Forecasting',
    title: 'Wheat Price Volatility in Q3',
    description: 'How geopolitical shifts are impacting global wheat logistics and price ceilings.',
    date: 'Aug 24, 2024',
  },
  {
    type: 'Technology',
    title: 'Drone Spraying Optimization',
    description: 'Reducing chemical runoff through precision drone-based delivery systems.',
    date: 'Aug 22, 2024',
  },
];

export default function KnowledgeBasePage() {
  return (
    <div className="space-y-section-gap">
      {/* Hero Section */}
      <section className="px-margin-mobile lg:px-margin-desktop pt-12 pb-24 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-h1-mobile lg:font-h1 text-primary mb-md">Agricultural Intelligence Library</h2>
          <p className="font-body-lg text-on-surface-variant mb-xl max-w-2xl mx-auto">
            Access the world's most advanced repository of crop science, market analytics, and sustainable farming methodologies.
          </p>
          <div className="hidden lg:flex items-center bg-white p-2 rounded-2xl shadow-xl border border-outline-variant">
            <div className="flex items-center flex-1 px-4 gap-3">
              <span className="material-symbols-outlined text-outline">search</span>
              <input
                className="w-full border-none focus:ring-0 font-body-lg outline-none py-4"
                placeholder="Search for research papers, market trends, or pest management guides..."
                type="text"
              />
            </div>
            <div className="w-px h-8 bg-outline-variant"></div>
            <button className="flex items-center gap-2 px-6 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">filter_list</span>
              <span className="font-label-md">Filters</span>
            </button>
            <button className="bg-primary text-on-primary px-10 py-4 rounded-xl font-label-md hover:scale-[1.02] active:scale-[0.98] transition-all">
              Search Library
            </button>
          </div>
        </div>
      </section>

      {/* Browse by Subject */}
      <section className="px-margin-mobile lg:px-margin-desktop py-xl">
        <div className="flex items-end justify-between mb-lg">
          <div>
            <h3 className="font-h3 text-primary">Browse by Subject</h3>
            <p className="font-body-sm text-on-surface-variant">Expert-curated agricultural categories</p>
          </div>
          <a className="text-primary font-label-md hover:underline hidden md:block" href="#">View all categories</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {categories.map((category, index) => (
            <CategoryCard key={index} {...category} />
          ))}
        </div>
      </section>

      {/* Featured Research */}
      <section className="px-margin-mobile lg:px-margin-desktop py-2xl bg-surface-container-low/30">
        <div className="mb-lg">
          <h3 className="font-h3 text-primary">Featured Research</h3>
          <p className="font-body-sm text-on-surface-variant">Proprietary insights and the latest peer-reviewed studies.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          <div className="lg:col-span-2">
            <FeaturedArticle {...featuredArticles[0]} />
          </div>
          <div className="space-y-gutter">
            {secondaryArticles.map((article, index) => (
              <ArticleCard key={index} {...article} />
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Prompt */}
      <section className="px-margin-mobile lg:px-margin-desktop py-2xl">
        <div className="bg-primary rounded-2xl p-xl lg:p-2xl text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>
          <div className="relative z-10">
            <span className="px-4 py-1 rounded-full text-white text-[12px] font-bold tracking-widest uppercase mb-lg inline-block bg-gradient-to-r from-amber-500 to-amber-600">
              Pro Access
            </span>
            <h2 className="font-h2 text-white mb-md">Unlock the full intelligence suite.</h2>
            <p className="font-body-lg text-primary-fixed mb-xl max-w-xl mx-auto">
              Get unlimited access to premium reports, satellite integration data, and real-time market signals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-md">
              <button className="bg-white text-primary px-10 py-4 rounded-xl font-label-md font-bold hover:bg-slate-100 transition-all">
                Go Premium
              </button>
              <button className="border border-white/30 text-white px-10 py-4 rounded-xl font-label-md font-bold hover:bg-white/10 transition-all">
                Compare Plans
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
