'use client';

interface TrendChartProps {
  commodityName: string;
  currentPrice: string;
  avgPrice: string;
  volume: string;
  changePercent: string;
  isPositive: boolean;
}

export function TrendChart({
  commodityName,
  currentPrice,
  avgPrice,
  volume,
  changePercent,
  isPositive,
}: TrendChartProps) {
  return (
    <div className="flex-1 relative min-h-[300px] w-full mt-4 group">
      <div className="absolute inset-0 flex flex-col justify-between py-2 opacity-20">
        {['', '', '', ''].map((_, i) => (
          <div key={i} className="w-full border-t border-slate-200 border-dashed"></div>
        ))}
      </div>

      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 100">
        <path
          d="M0,80 Q50,75 80,60 T150,55 T200,40 T280,30 T350,45 T400,20"
          fill="none"
          stroke="#2D6A4F"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
        <path
          d="M0,80 Q50,75 80,60 T150,55 T200,40 T280,30 T350,45 T400,20 L400,100 L0,100 Z"
          fill="url(#chartGradient)"
          opacity="0.1"
        />
        <defs>
          <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#2D6A4F"></stop>
            <stop offset="100%" stopColor="transparent"></stop>
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute left-[70%] top-[30%] -translate-x-1/2 -translate-y-full opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-primary text-white p-2 rounded-lg shadow-xl text-center">
          <p className="text-caption font-bold">{currentPrice}</p>
          <p className="text-[10px] opacity-70">Oct 24, 2023</p>
        </div>
        <div className="w-0.5 h-12 bg-primary mx-auto"></div>
      </div>
    </div>
  );
}
