'use client';

import { useState } from 'react';
import { ForumPost } from '@/components/forum-post';
import { HubActivity } from '@/components/hub-activity';
import { TopExperts } from '@/components/top-experts';
import { useCommunity } from '@/hooks/useCommunity';

const categories = ['All Discussions', 'General', 'Equipment', 'Crops', 'Livestock'];

const sampleExperts = [
  { name: 'Dr. Omondi', title: 'Agronomist', points: '2.4k pts' },
  { name: 'Sarah Njuguna', title: 'Agri-Finance', points: '1.8k pts' },
  { name: 'Mzee Kipchoge', title: 'Veteran Farmer', points: '1.5k pts' },
];

export default function ForumPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Discussions');

  const { useQuestions, useCategories } = useCommunity();

  const { data: categoriesData } = useCategories();
  const { data: questionsData, isLoading } = useQuestions({
    sort: 'recent',
    limit: 20,
  });

  const questions = questionsData?.data || [];

  return (
    <div className="space-y-section-gap">
      {/* Header Section */}
      <div className="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
        <div>
          <h2 className="font-h2-mobile md:font-h2 text-primary font-bold">Public Forum</h2>
          <p className="font-body-lg text-on-surface-variant mt-sm">
            Connect with fellow Kenyan farmers, share insights, and discuss agricultural trends.
          </p>
        </div>
        <div className="flex gap-sm overflow-x-auto pb-sm md:pb-0 scrollbar-hide w-full md:w-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-md py-sm rounded-full font-label-md whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-forest-green-muted text-white'
                  : 'bg-white border border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        {/* Feed */}
        <div className="lg:col-span-8 flex flex-col gap-md">
          {isLoading ? (
            <div className="text-center py-8 text-secondary">Loading discussions...</div>
          ) : questions.length > 0 ? (
            questions.map((question: any) => (
              <ForumPost
                key={question.id}
                author={{ name: question.user?.name || 'Anonymous' }}
                category={question.category?.name || 'General'}
                title={question.title}
                content={question.content}
                timeAgo={new Date(question.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                likes={question.voteCount || 0}
                comments={question.answerCount || 0}
              />
            ))
          ) : (
            <div className="text-center py-8 text-secondary">No discussions yet. Be the first to start one!</div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-lg">
          <HubActivity
            newFarmers={42}
            trendingTopic="Macadamia Nuts"
            questionsAnswered={150}
          />
          <TopExperts experts={sampleExperts} />
        </div>
      </div>
    </div>
  );
}
