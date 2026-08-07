const yieldData = [
  {
    region: 'Central Province',
    commodity: 'Coffee',
    icon: 'coffee',
    iconColor: 'text-gold-leaf',
    yieldChange: '+8.4%',
    yieldStatus: 'positive',
    avgPrice: '$324.50',
  },
  {
    region: 'Rift Valley',
    commodity: 'Maize',
    icon: 'grass',
    iconColor: 'text-primary',
    yieldChange: '-4.2%',
    yieldStatus: 'negative',
    avgPrice: '$185.00',
  },
  {
    region: 'Western Region',
    commodity: 'Sugarcane',
    icon: 'energy_savings_leaf',
    iconColor: 'text-secondary',
    yieldChange: '+2.1%',
    yieldStatus: 'positive',
    avgPrice: '$92.20',
  },
  {
    region: 'Eastern Coast',
    commodity: 'Tea',
    icon: 'eco',
    iconColor: 'text-gold-leaf',
    yieldChange: 'Stable',
    yieldStatus: 'neutral',
    avgPrice: '$210.80',
  },
];

export function YieldTable() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h4 className="font-headline-md text-headline-md text-primary">Yield Metrics by Region</h4>
        <button className="text-primary font-label-sm text-label-sm flex items-center gap-1 hover:underline">
          Export CSV
          <span className="material-symbols-outlined text-[16px]">download</span>
        </button>
      </div>
      <div className="overflow-x-auto flex-1 custom-scrollbar">
        <table className="w-full text-left">
          <thead className="border-b border-outline-variant">
            <tr>
              <th className="pb-3 text-label-sm font-label-sm text-secondary uppercase tracking-wider">
                Region
              </th>
              <th className="pb-3 text-label-sm font-label-sm text-secondary uppercase tracking-wider">
                Main Commodity
              </th>
              <th className="pb-3 text-label-sm font-label-sm text-secondary uppercase tracking-wider">
                Yield Change
              </th>
              <th className="pb-3 text-label-sm font-label-sm text-secondary uppercase tracking-wider">
                Avg Price
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/50">
            {yieldData.map((row) => (
              <tr
                key={row.region}
                className="hover:bg-surface-container-low transition-colors group"
              >
                <td className="py-4 font-body-md text-body-md text-primary font-medium">
                  {row.region}
                </td>
                <td className="py-4">
                  <span className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-[18px] ${row.iconColor}`}>
                      {row.icon}
                    </span>
                    {row.commodity}
                  </span>
                </td>
                <td
                  className={`py-4 font-bold ${
                    row.yieldStatus === 'positive'
                      ? 'text-success'
                      : row.yieldStatus === 'negative'
                        ? 'text-danger'
                        : 'text-primary'
                  }`}
                >
                  {row.yieldChange}
                </td>
                <td className="py-4 font-mono text-secondary">{row.avgPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
