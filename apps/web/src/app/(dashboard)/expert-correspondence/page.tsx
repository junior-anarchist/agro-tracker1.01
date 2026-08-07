import { ExpertSpotlight } from '@/components/expert/expert-spotlight';
import { QACard } from '@/components/expert/qa-card';
import { HubActivityWidget } from '@/components/expert/hub-activity-widget';
import { TopExpertsList } from '@/components/expert/top-experts-list';
import { WebinarsWidget } from '@/components/expert/webinars-widget';

const spotlightData = {
  title: 'Optimizing Maize Yields in Eldoret: Advanced Nitrogen Management',
  moderator: 'Dr. Samuel Mwangi',
  expertCount: 12,
  participants: [
    {
      name: 'Expert 1',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHKwJP5M70YG4zjS_CX6dYHjPpLXzgKRFeDX6QESm_BryoLddx-9jlfsBaD91RuWwxavex8gQPKaL7WFLYH6F43RohfGmo62jrY0unIOOer5xOSmdiTP8dedGs2xt41LVzpKCIezWSZN-0OF7dV6tfi1NfX7Q0yXMb4UEpJbP_YRRBsD63_6Y2MabTQhlGN3bId2lbVHDLKoLpQWROQu1bsQtVbEzC09-gkjyOa9o9QIOsCSbJ35D7eQ',
    },
    {
      name: 'Expert 2',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-UJaDDHg10eu_rAf66RHee0mqJ4sZMGYcw0xaF45dkw5ErL_yiAk7W-2arR7nKrSbEvrlEj0KmdUBchMjGcTU-mQSM4-7WqVjNrf4lkexFxJHthe90dGufTTMCwFdewHZ5cRuzRzILi8wNKAbZyhL6kp6XN3Y4IdZGmcKBRvRXqwYtpuH7cwLWsey_I0xtz8acBk-WaK1MFCrFRs1PYO5aZNi5evvcOPtFwirGUhhWeqUExUq0ySw',
    },
    {
      name: 'Expert 3',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuy41GyRwZDsIUZI5yqwL0xiBEngMFjGZb9bObnPi492FiYF9eui2B2U71sG74B4riptnuucCi2YkSVhw7WrmLAdePWXA05KFuZC4n1cIyLJ_8J_kwmrgg-5X-O6mkFiswO1mKfiIkonV_CSYUuitpGlo2azfV46tUfk85Fsr6W7VhceuDy2kK7c8SlCi_36Vjg4VCK4LbK7VVimsokmvjPeh3SLfBt01FEi67Dd12lesR3u6wIVf6AA',
    },
  ],
  views: '2.4k',
  comments: '156',
  excerpt:
    'Recent soil data from Uasin Gishu indicates a 15% drop in organic matter. This discussion explores precision application of calcium ammonium nitrate (CAN) versus traditional methods to boost resilience ahead of the long rains...',
  imageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAOx-ORSDewhRc4YpJe43Uo-wVytktYNIFXTF50xYoqvnkZlpn-8YGUy4R4ZSyjLTk6I2Ia4yds5Vq_Wnq-ayZck1-gq7jmOTaaVyLe2mO7dIdU0frHT_VJP6TfLYQJBE6DHMNknnfTFOHWIOOTF7GfDC3H8VSvtPW_R_Pnp7vZWWeDmVOhW4wEWs3TMDiSmUdr2be2ubO5WplzDehg_t3N1dab0gtjsMnRACCLBKSuzznXfZasv83rKg',
};

const qaData = [
  {
    farmer: {
      name: 'David Njuguna',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuATPwi75SjvPYHese46O4urCWCEenfBVKYc4JPla8m4Ezi19Z5Fw4YmkDCDWADY-AAKr73C-qfYPWgTtGIKe4S1GBmhRQPMNqA_bxwRPUn4NCZVxPMfH_MFCsnO8ZcDfVGZhMP6b1RlEvrwrtwLCgXZ__FFo3iC2-fUAv7XUcaw14WEeqgBXA4raSljlPnHFIiBljjejbYz_vZpT2AzbapiAtIUF8Bf5uWlOA9fnl4ji4RAW-0FaYcypQ',
      location: 'Nakuru County',
      timeAgo: '2 hours ago',
    },
    crop: 'Maize',
    questionTitle:
      'Fall Armyworm outbreak despite early spraying. What alternative chemicals or biological controls work best?',
    questionBody:
      'I applied standard pyrethroids three weeks after planting my hybrid maize, but I\'m seeing renewed leaf damage. Are there effective biological controls or specific active ingredients I should switch to for this secondary outbreak?',
    expert: {
      name: 'Dr. Sarah Kemboi',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCqOZy6BByO3MliF-Xs57E_VKurzBEL4-SrSZIYrD994i3YgNrP6rE1Mfv_kAQFozp45LIfVhnQyo_EUhQEYOWyfeaBpk57GNT5N0y-QAlpIMHd5d_3_a7PmmncSSb-hN58Ye26JO27TRl8H8Xd37J4U8Ri4A20fllh8APXp1YWL5Gb1A3ZKvYDOIHT114wUOufFnt4ePaa1nxqunepSsBthn1jFZQ_7y52MqfA5Gww_9HOqQMh6TI7Eg',
      title: 'Senior Agronomist',
      organization: 'KALRO',
    },
    answer: `Hello David. Fall Armyworms (FAW) can build resistance to synthetic pyrethroids quickly. I recommend rotating your active ingredients. Switch to a product containing <strong>Spinetoram</strong> or <strong>Emamectin benzoate</strong>, which have different modes of action.

For biological controls, integrating <em>Bacillus thuringiensis (Bt)</em> based biopesticides has shown excellent results in Nakuru's current climate. Ensure you are spraying late in the evening when the larvae are most active and targeting the funnel of the maize plant.`,
  },
  {
    farmer: {
      name: 'Samuel Omondi',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA56pbb_MzWYt8ri85xSTpmRc5CSSP3J0T74JKH2Uutldkcgi5RDkk05XqKIw97284T7fT2rQhrGg3UVKUzJMb7Qc_4wsDKO9Q3b7lNZ18sa0hvI1v1mznqJib2gl8SLmKDorHSl2W-QWeF7MUxf2V0lRQ1c71J_HjdTPMOn6WvXkEbpAxKUuA1bAJ66vPQk_DGYQJQBWSoH3j9AHsa_OuYYQbhFJCM9F_FT5WIA7BpJ66VJYWfpwFKMA',
      location: 'Kiambu County',
      timeAgo: '1 day ago',
    },
    crop: 'Coffee',
    questionTitle:
      'Optimizing drip irrigation schedules for Arabica coffee during unexpected dry spells.',
    questionBody:
      "The short rains failed this season. I have a surface drip irrigation system installed for my Arabica block. What is the optimal watering frequency to prevent berry drop without over-saturating the root zone?",
    expert: {
      name: 'Eng. Peter Mwangi',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC02IeOQXtdeMbfkiUcvdvOCA2xejNCrNM-to0609ne24tDPM7nZWn3luMeRggJ9NgSu6c4xqPcwcyLGH_lhMLdlp6cV5gVjjUcPGd3iyM7WE27U4obm6XHXj3Rmqri2QzfxFajo7VMsC7VlSy9HoyA07A65tB2As8qwZhwo7B72V4N6R4KYYlpb_MN9_hvN3yClA9bCRQgOB9oKIvM6WS8Ne_W0j2LzhtH3HEle7oAjTfgERf_rpmdqA',
      title: 'Irrigation Consultant & Hydrologist',
      organization: '',
    },
    answer: `Samuel, dealing with unexpected dry spells during the berry expansion phase is critical. For mature Arabica in Kiambu's red volcanic soils, you should aim for a deep watering approach rather than frequent shallow irrigation.

I advise running your drip lines for 4-6 hours every 7-10 days, applying roughly 20-25 liters per tree per session. This encourages deeper root growth and prevents the surface saturation that leads to fungal root diseases. Mulching heavily around the drip lines will also conserve this moisture.`,
  },
];

const experts = [
  {
    name: 'Dr. Beatrice Njeri',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPf610aJVeyh4uGu-mbqx7SUnfLn-2ARff6KvbYe59DxP9uZM_21T2ZdTypO3-HKM2DTGcNwgz2Byjzezys9M8bbxCEC0Cz8iACzmY6r9ebmR-ufaVKPGc5MDQIaKA3-VxyHMohYRjpPiQUbZkAB5hkPjv561JNMgVYiAwfbd7Qn4Y5SvnUAw8T8ViecZQk7yZpo_pHUkRLPEmZdRY12JDJfZ8PCqiEOiYnJ6h2n3vFRYejsgyncjQsQ',
    specialty: 'Soil Science Specialist',
  },
  {
    name: 'Mzee Juma Bakari',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC3B1Q5-HKl8-zcHXlK5mL8va9vgg2rkhGvaCR-KNy0MS3EjnjA23a33ijY0Br_EZqKfAugpYrbx0JzCq5mRAMfE6gOIjotRg3C2izjRekeEINRFDNuh4ZndvabLKl9KMu4d0q073JskWKiHedtmPZtV73VNZcPY8jcyohELLQDqOLrWm9F0nH-iBBa7n_MbaKJy22Gf317-EzX3jkYuqsgz41kvpV17QDTU9ds6pqeqVzvA232HzCP1g',
    specialty: 'Traditional Grains Expert',
  },
];

const webinars = [
  {
    month: 'Oct',
    day: '14',
    title: 'Post-Harvest Handling Field Day',
    location: 'Nakuru County Showgrounds',
  },
  {
    month: 'Oct',
    day: '18',
    title: 'Digital Marketing for Smallholders',
    location: 'Online Webinar',
    isOnline: true,
    time: '3PM EAT',
  },
];

export default function ExpertCorrespondencePage() {
  return (
    <div className="space-y-section-gap">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-8 border-b border-outline-variant w-full">
          <button className="px-2 py-4 text-sm text-on-surface-variant hover:text-on-surface transition-all font-medium">
            What's Hot
          </button>
          <button className="px-2 py-4 text-sm text-on-surface-variant hover:text-on-surface transition-all font-medium">
            Public Forum
          </button>
          <button className="px-2 py-4 text-sm border-b-2 border-primary text-primary font-bold">
            Expert Correspondence
          </button>
        </div>
      </div>

      <ExpertSpotlight {...spotlightData} />

      <div className="grid grid-cols-12 gap-bento-gap">
        <div className="lg:col-span-8 space-y-lg">
          <div className="flex items-center gap-xs mb-sm">
            <span className="material-symbols-outlined text-success">verified</span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Verified Expert Answers
            </h2>
          </div>
          {qaData.map((qa, index) => (
            <QACard key={index} {...qa} />
          ))}
        </div>

        <div className="lg:col-span-4 space-y-md">
          <HubActivityWidget
            activeNow="1,204"
            newTopics="45"
            weeklyData={[50, 66, 100, 75, 80, 50, 60]}
          />
          <TopExpertsList experts={experts} />
          <WebinarsWidget webinars={webinars} />
        </div>
      </div>
    </div>
  );
}
