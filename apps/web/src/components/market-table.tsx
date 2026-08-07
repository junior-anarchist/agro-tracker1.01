interface MarketRow {
  id: string;
  name: string;
  subname: string;
  price: string;
  change: string;
  isPositiveChange: boolean;
  volume: string;
  trend: number[];
  status: 'stable' | 'rising' | 'falling';
}

interface MarketTableProps {
  markets: MarketRow[];
}

export function MarketTable({ markets }: MarketTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-surface-container-low text-secondary font-label-sm uppercase tracking-wider text-[11px]">
            <th className="px-6 py-4">Market Location</th>
            <th className="px-6 py-4">Current Price (KSH/90Kg)</th>
            <th className="px-6 py-4">24H Change</th>
            <th className="px-6 py-4">Volume (Units)</th>
            <th className="px-6 py-4">Trend (Sparkline)</th>
            <th className="px-6 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant">
          {markets.map((market) => (
            <tr key={market.id} className="hover:bg-slate-surface transition-colors">
              <td className="px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[18px]">location_on</span>
                  </div>
                  <div>
                    <p className="font-bold text-primary">{market.name}</p>
                    <p className="text-caption text-secondary">{market.subname}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-5 font-bold text-primary">{market.price}</td>
              <td className={`px-6 py-5 font-bold ${market.isPositiveChange ? 'text-success' : 'text-danger'}`}>
                {market.change}
              </td>
              <td className="px-6 py-5 font-medium">{market.volume}</td>
              <td className="px-6 py-5">
                <svg className="h-6 w-24 overflow-visible">
                  <polyline
                    fill="none"
                    points={market.trend.map((v, i) => `${i * 10},${15 - v / 5}`).join(' ')}
                    stroke={market.isPositiveChange ? '#2D6A4F' : '#BC2F32'}
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </td>
              <td className="px-6 py-5">
                <span
                  className={`px-3 py-1 rounded-full text-label-sm font-bold ${
                    market.status === 'stable'
                      ? 'bg-success/10 text-success'
                      : market.status === 'rising'
                      ? 'bg-success/10 text-success'
                      : 'bg-danger/10 text-danger'
                  }`}
                >
                  {market.status.charAt(0).toUpperCase() + market.status.slice(1)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
