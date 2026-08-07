interface WeatherWidgetProps {
  location: string;
  condition: string;
  temperature: number;
  feelsLike: number;
  soilMoisture: number;
  uvIndex: string;
}

export function WeatherWidget({ location, condition, temperature, feelsLike, soilMoisture, uvIndex }: WeatherWidgetProps) {
  return (
    <div className="bento-card p-component-padding bg-forest-deep text-white rounded-[16px] border border-forest-muted shadow-lg h-full overflow-hidden relative">
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="font-headline-md font-bold">{location}</h3>
            <p className="text-on-primary-container opacity-80 font-label-md">{condition}</p>
          </div>
          <span className="material-symbols-outlined text-4xl">partly_cloudy_day</span>
        </div>
        <div className="mb-8">
          <h1 className="text-6xl font-extrabold mb-1">{temperature}°C</h1>
          <p className="text-on-primary-container text-caption font-semibold tracking-wider">FEELS LIKE {feelsLike}°C</p>
        </div>
        <div className="grid grid-cols-2 gap-4 border-t border-forest-muted pt-6">
          <div>
            <p className="text-on-primary-container text-caption opacity-70 mb-1">SOIL MOISTURE</p>
            <p className="font-bold text-body-lg">{soilMoisture}%</p>
          </div>
          <div>
            <p className="text-on-primary-container text-caption opacity-70 mb-1">UV INDEX</p>
            <p className="font-bold text-body-lg">{uvIndex}</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
        <span className="material-symbols-outlined text-[200px]">water_drop</span>
      </div>
    </div>
  );
}
