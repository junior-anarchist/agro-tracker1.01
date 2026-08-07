'use client';

import { useState } from 'react';
import { ForumPost } from '@/components/forum-post';
import { HubActivity } from '@/components/hub-activity';
import { TopExperts } from '@/components/top-experts';

const categories = ['All Discussions', 'General', 'Equipment', 'Crops', 'Livestock'];

const samplePosts = [
  {
    author: { name: 'David Kamau' },
    category: 'Crops',
    title: 'Best practices for Maize cultivation in the Rift Valley during dry spells?',
    content: "I've noticed changing weather patterns affecting early planting. What drought-resistant maize varieties have you successfully grown in Nakuru county recently? Looking for advice on optimizing irrigation with limited water supply.",
    timeAgo: '2 hours ago',
    likes: 24,
    comments: 12,
  },
  {
    author: { name: 'Grace Wanjiku' },
    category: 'Livestock',
    title: 'Managing tick-borne diseases in dairy cattle post-rainy season',
    content: 'With the recent heavy rains in Central Kenya, I\'m seeing an uptick in tick infestations despite regular dipping. Has anyone switched to a different acaricide brand with better results? Let\'s discuss herd management strategies.',
    timeAgo: '5 hours ago',
    likes: 45,
    comments: 8,
  },
  {
    author: { name: 'John Mutua', initials: 'JM' },
    category: 'Equipment',
    title: 'Review: Solar-powered water pumps for smallholder farms',
    content: 'I recently invested in a 200W solar water pump for my 2-acre tomato farm in Machakos. It\'s been a game changer for reducing fuel costs. Here is a breakdown of the installation process and ROI calculations for those considering the switch.',
    timeAgo: '1 day ago',
    likes: 112,
    comments: 34,
  },
];

const sampleExperts = [
  { name: 'Dr. Omondi', title: 'Agronomist', points: '2.4k pts' },
  { name: 'Sarah Njuguna', title: 'Agri-Finance', points: '1.8k pts' },
  { name: 'Mzee Kipchoge', title: 'Veteran Farmer', points: '1.5k pts' },
];

export default function ForumPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Discussions');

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
          {samplePosts.map((post, index) => (
            <ForumPost key={index} {...post} />
          ))}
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
