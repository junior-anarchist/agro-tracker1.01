interface Region {
  id: string;
  name: string;
  code: string;
  capacity: number;
}

const regions: Region[] = [
  { id: '1', name: 'Central', code: 'CN', capacity: 85 },
  { id: '2', name: 'Rift Valley', code: 'RV', capacity: 92 },
  { id: '3', name: 'Western', code: 'WE', capacity: 64 },
  { id: '4', name: 'Coastal', code: 'CO', capacity: 41 },
];

export function RegionalActivity() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {regions.map((region) => (
        <div key={region.id} className="flex flex-col items-center p-3 bg-surface-container-low rounded-xl">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm">
            <span className="font-bold text-primary">{region.code}</span>
          </div>
          <p className="font-label-md text-label-md">{region.name}</p>
          <div className="w-full h-1.5 bg-outline-variant rounded-full mt-3 overflow-hidden">
            <div
              className={`h-full ${
                region.capacity >= 80 ? 'bg-success' :
                region.capacity >= 50 ? 'bg-tertiary-fixed-dim' :
                'bg-danger'
              }`}
              style={{ width: `${region.capacity}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-secondary mt-1">{region.capacity}% Capacity</p>
        </div>
      ))}
    </div>
  );
}
