export function MarketSentiment() {
  return (
    <div>
      <div className="flex items-center justify-between h-24">
        <div className="flex flex-col items-center">
          <span className="text-secondary font-bold text-headline-md opacity-30">BEARISH</span>
        </div>
        <div className="flex-grow mx-8 relative flex items-center">
          <div className="w-full h-2 bg-gradient-to-r from-danger via-surface-container-high to-success rounded-full"></div>
          <div
            className="absolute left-[70%] -top-4 flex flex-col items-center transform -translate-x-1/2"
          >
            <div className="w-1 h-10 bg-primary rounded-full"></div>
            <div className="bg-primary text-white text-[10px] px-2 py-0.5 rounded mt-1">BULLISH</div>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-success font-bold text-headline-md">BULLISH</span>
        </div>
      </div>
      <p className="text-caption text-secondary mt-4 text-center">
        Based on 1,200+ daily trade volume indicators and regional data feeds.
      </p>
    </div>
  );
}
