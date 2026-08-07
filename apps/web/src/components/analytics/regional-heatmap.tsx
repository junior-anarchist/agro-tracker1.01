export function RegionalHeatmap() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-headline-md text-headline-md text-primary">Regional Intensity</h4>
        <div className="flex items-center gap-2 text-secondary text-label-sm">
          <span className="material-symbols-outlined text-[16px]">map</span>
          Kenya Market Map
        </div>
      </div>
      <div className="flex-1 rounded-xl overflow-hidden relative">
        <img
          alt="Kenya Agricultural Heatmap"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkTCrIblClBzqP_FIj-ZDcb8JADU9lGkpygOkPokBgT9WiNAKZjxXixFBrpoaaAZYRKxhn-AyJu3DErqai_jJENoxYA2W9mwl02U43bLznJVq97BA69IrAgnzqLKLUwLOSi62sS_bHOmsWiNxtyLLPqLVBNGyBs2Gd1FZA6Rb2oqzWIuHxPZtiXT3mr-q5mfamWuPLydTwWR3SIun3LzxkC4EGtHnR83M7giy8QprK4x8_8ssoOYsosA"
        />
        <div className="absolute top-4 left-4 glass-panel p-3 rounded-lg shadow-sm border border-outline-variant/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-primary"></span>
            <span className="text-label-sm font-label-sm text-primary">Nairobi (Central)</span>
          </div>
          <p className="text-[10px] text-secondary font-bold uppercase">Activity Level: Ultra High</p>
        </div>
        <div className="absolute bottom-4 right-4 flex flex-col gap-1 p-2 glass-panel rounded-lg">
          <div className="h-2 w-32 bg-gradient-to-r from-surface-container to-primary rounded-full"></div>
          <div className="flex justify-between text-[8px] text-secondary font-bold">
            <span>LOW</span>
            <span>HIGH</span>
          </div>
        </div>
      </div>
    </div>
  );
}
