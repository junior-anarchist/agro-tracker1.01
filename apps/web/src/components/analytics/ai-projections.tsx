export function AIProjections() {
  return (
    <div className="bg-forest-deep text-white p-component-padding flex flex-col h-full relative">
      <div className="relative z-10 flex-1">
        <div className="flex items-center gap-2 mb-6">
          <span className="material-symbols-outlined text-gold-leaf">auto_awesome</span>
          <h4 className="font-headline-md text-headline-md text-white">AI Projections</h4>
        </div>
        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <span className="text-danger font-label-sm text-label-sm bg-danger/20 px-2 py-0.5 rounded">
                Risk Factor
              </span>
              <span className="text-white/40 text-[10px]">Q3 Forecast</span>
            </div>
            <h5 className="font-body-lg text-body-lg font-bold mb-1">Maize Shortage Forecast</h5>
            <p className="text-caption font-caption text-white/60">
              Unexpected drought patterns in the Rift Valley suggest a 18% yield decrease by September.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <span className="text-success font-label-sm text-label-sm bg-success/20 px-2 py-0.5 rounded">
                Opportunity
              </span>
              <span className="text-white/40 text-[10px]">Q4 Forecast</span>
            </div>
            <h5 className="font-body-lg text-body-lg font-bold mb-1">Coffee Export Surge</h5>
            <p className="text-caption font-caption text-white/60">
              New trade agreements with EU markets expected to drive demand up by 30% next quarter.
            </p>
          </div>
        </div>
        <button className="w-full mt-8 py-3 rounded-lg border border-white/20 text-label-sm font-label-sm hover:bg-white/5 transition-all">
          View Detailed Report
        </button>
      </div>
    </div>
  );
}
