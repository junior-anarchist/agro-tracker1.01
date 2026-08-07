'use client';

interface PriceChartProps {
  title: string;
  subtitle: string;
}

export function PriceChart({ title, subtitle }: PriceChartProps) {
  const data = [40, 48, 56, 64, 52, 44, 60, 68, 52, 40, 32, 48];
  const maxValue = Math.max(...data);

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="font-headline-md text-primary">{title}</h4>
          <p className="text-caption text-secondary">{subtitle}</p>
        </div>
        <div className="flex bg-surface-container-low p-1 rounded-lg">
          {['7D', '1M', '3M', '1Y'].map((period) => (
            <button
              key={period}
              className={`px-3 py-1 text-label-sm rounded-md transition-all ${
                period === '1M'
                  ? 'bg-white shadow-sm font-bold'
                  : 'hover:bg-white'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex-1 min-h-[200px]">
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
          {['', '', '', '', ''].map((_, i) => (
            <div key={i} className="border-b border-secondary w-full"></div>
          ))}
        </div>

        <div className="w-full h-48 flex items-end justify-between space-x-2 px-2 relative">
          {data.map((value, index) => (
            <div
              key={index}
              className={`w-full rounded-t-lg transition-all duration-300 ${
                index === data.length - 1
                  ? 'bg-primary'
                  : 'bg-primary-fixed-dim opacity-40 hover:opacity-100'
              }`}
              style={{ height: `${(value / maxValue) * 100}%` }}
            ></div>
          ))}
        </div>

        <div className="flex justify-between mt-4 px-2 text-caption text-secondary">
          <span>Oct 01</span>
          <span>Oct 08</span>
          <span>Oct 15</span>
          <span>Oct 22</span>
          <span>Today</span>
        </div>
      </div>
    </div>
  );
}
