'use client';

export function PriceTrendsChart() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="font-headline-md text-headline-md text-primary">
            Commodity Price Trends
          </h4>
          <p className="text-caption font-caption text-secondary">
            Real-time market tracking for key exports
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="text-label-sm font-label-sm">Maize</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gold-leaf"></span>
            <span className="text-label-sm font-label-sm">Coffee</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="text-label-sm font-label-sm">Tea</span>
          </div>
        </div>
      </div>
      <div className="flex-1 relative mt-4">
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 800 240"
        >
          <line
            stroke="#E2E8F0"
            strokeDasharray="4"
            strokeWidth="0.5"
            x1="0"
            x2="800"
            y1="40"
            y2="40"
          ></line>
          <line
            stroke="#E2E8F0"
            strokeDasharray="4"
            strokeWidth="0.5"
            x1="0"
            x2="800"
            y1="100"
            y2="100"
          ></line>
          <line
            stroke="#E2E8F0"
            strokeDasharray="4"
            strokeWidth="0.5"
            x1="0"
            x2="800"
            y1="160"
            y2="160"
          ></line>
          <line
            stroke="#E2E8F0"
            strokeDasharray="4"
            strokeWidth="0.5"
            x1="0"
            x2="800"
            y1="220"
            y2="220"
          ></line>
          <path
            d="M0 180 Q 100 160, 200 170 T 400 140 T 600 190 T 800 150"
            fill="none"
            stroke="#1b4332"
            strokeLinecap="round"
            strokeWidth="3"
          ></path>
          <path
            d="M0 120 Q 150 140, 300 110 T 500 80 T 800 40"
            fill="none"
            stroke="#D4AF37"
            strokeLinecap="round"
            strokeWidth="3"
          ></path>
          <path
            d="M0 200 Q 200 180, 400 210 T 600 190 T 800 220"
            fill="none"
            stroke="#545f72"
            strokeLinecap="round"
            strokeWidth="3"
          ></path>
          <circle cx="500" cy="80" fill="#D4AF37" r="5"></circle>
          <rect
            className="shadow-lg"
            fill="white"
            height="40"
            rx="4"
            stroke="#1b4332"
            strokeWidth="1"
            width="80"
            x="510"
            y="40"
          ></rect>
          <text
            fill="#1b4332"
            fontSize="10"
            fontWeight="600"
            x="520"
            y="65"
          >
            Coffee: $312
          </text>
        </svg>
      </div>
    </div>
  );
}
