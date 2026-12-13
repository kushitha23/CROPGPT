import {
  AlertTriangle,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  Loader2,
  Search,
  Thermometer,
  Wind,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { INDIAN_STATES_DATA } from '../data/indianAgriculture';
import type { FarmerProfile, WeatherPayload } from '../types/cropgpt';

interface WeatherIntelligenceViewProps {
  farmerProfile: FarmerProfile | null;
}

export function WeatherIntelligenceView({ farmerProfile }: WeatherIntelligenceViewProps) {
  const [state, setState] = useState(farmerProfile?.state || 'Punjab');
  const [district, setDistrict] = useState(farmerProfile?.district || 'Ludhiana');
  const [searchTerm, setSearchTerm] = useState('');
  const [weather, setWeather] = useState<WeatherPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const stateObj = INDIAN_STATES_DATA.find((s) => s.state === state) ?? INDIAN_STATES_DATA[0];

  const fetchWeather = async (params: { state?: string; district?: string; q?: string }) => {
    setLoading(true);
    setError('');
    try {
      const qs = new URLSearchParams();
      if (params.q) qs.set('q', params.q);
      if (params.state) qs.set('state', params.state);
      if (params.district) qs.set('district', params.district);

      const res = await fetch(`/api/weather?${qs.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not load live weather telemetry.');
        return;
      }
      setWeather(data);
    } catch {
      setError('Network error while connecting to live weather service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather({ state, district });
  }, [state, district]);

  const handleCustomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    fetchWeather({ q: searchTerm.trim() });
  };

  // Compute SVG chart dimensions
  const maxTemp = weather ? Math.max(...weather.daily.map((d) => d.tempMax), 35) : 40;
  const minTemp = weather ? Math.min(...weather.daily.map((d) => d.tempMin), 10) : 10;
  const tempSpan = Math.max(10, maxTemp - minTemp);

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DDE5D9] pb-5">
        <p className="text-sm font-medium text-[#15803D]">
          Live Open-Meteo Meteorological Intelligence
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
          Agricultural Weather Intelligence
        </h1>
        <p className="mt-1 text-sm text-[#4B5E52]">
          Real-time district temperature, humidity, rainfall probability, wind speed, and crop
          activity readiness.
        </p>
      </div>

      {/* Location Selector Bar */}
      <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5 flex flex-col lg:flex-row gap-4 lg:items-end justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
          <div>
            <label className="block text-xs font-medium text-[#334338] mb-1">Select State</label>
            <select
              value={state}
              onChange={(e) => {
                const next = e.target.value;
                setState(next);
                const found = INDIAN_STATES_DATA.find((s) => s.state === next);
                if (found?.districts[0]) setDistrict(found.districts[0].name);
              }}
              className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
            >
              {INDIAN_STATES_DATA.map((s) => (
                <option key={s.state} value={s.state}>
                  {s.state}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#334338] mb-1">
              Select District
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
            >
              {stateObj.districts.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <form onSubmit={handleCustomSearch} className="flex gap-2 lg:w-80">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#6E8274]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search village or town..."
              className="w-full rounded-lg border border-[#CBD6C6] pl-9 pr-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#14532D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer whitespace-nowrap"
          >
            Locate
          </button>
        </form>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 flex items-center gap-2.5">
          <AlertTriangle className="h-4 w-4 shrink-0 text-red-700" />
          <span>{error}</span>
        </div>
      )}

      {loading && (
        <div className="rounded-2xl border border-[#DDE5D9] bg-white p-12 flex items-center justify-center gap-3 text-sm text-[#4B5E52]">
          <Loader2 className="h-5 w-5 animate-spin text-[#15803D]" />
          <span>Fetching live meteorological telemetry...</span>
        </div>
      )}

      {weather && !loading && (
        <div className="space-y-6">
          {/* Current Weather KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5">
              <div className="flex items-center justify-between text-[#5D7064] text-xs">
                <span>Current Temperature</span>
                <Thermometer className="h-4 w-4 text-[#15803D]" />
              </div>
              <p className="mt-2 font-mono-nums text-3xl font-bold text-[#142018]">
                {weather.current.temperature}°C
              </p>
              <p className="mt-1 text-xs text-[#4B5E52]">
                {weather.current.conditionLabel} · {weather.locationName}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5">
              <div className="flex items-center justify-between text-[#5D7064] text-xs">
                <span>Relative Humidity</span>
                <Droplets className="h-4 w-4 text-[#0369A1]" />
              </div>
              <p className="mt-2 font-mono-nums text-3xl font-bold text-[#142018]">
                {weather.current.humidity}%
              </p>
              <p className="mt-1 text-xs text-[#4B5E52]">
                {weather.current.humidity > 80
                  ? 'High fungal risk moisture'
                  : 'Balanced canopy moisture'}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5">
              <div className="flex items-center justify-between text-[#5D7064] text-xs">
                <span>Rain Probability (Today)</span>
                <CloudRain className="h-4 w-4 text-[#0369A1]" />
              </div>
              <p className="mt-2 font-mono-nums text-3xl font-bold text-[#142018]">
                {weather.daily[0]?.precipitationProb ?? 0}%
              </p>
              <p className="mt-1 text-xs text-[#4B5E52]">
                Expected sum:{' '}
                <span className="font-mono-nums">
                  {weather.daily[0]?.precipitationSum ?? 0} mm
                </span>
              </p>
            </div>

            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5">
              <div className="flex items-center justify-between text-[#5D7064] text-xs">
                <span>Wind Speed</span>
                <Wind className="h-4 w-4 text-[#15803D]" />
              </div>
              <p className="mt-2 font-mono-nums text-3xl font-bold text-[#142018]">
                {weather.current.windSpeed} <span className="text-base font-normal">km/h</span>
              </p>
              <p className="mt-1 text-xs text-[#4B5E52]">
                {weather.current.windSpeed <= 12
                  ? 'Calm — suitable for spraying'
                  : 'Breezy — postpone foliar spray'}
              </p>
            </div>
          </div>

          {/* Alerts + Farming Activity Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#14532D]" />
                <h2 className="font-display text-base font-bold text-[#142018]">
                  Agricultural Weather Alerts
                </h2>
              </div>
              <div className="space-y-3">
                {weather.agriculturalAlerts.map((alert, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 ${
                      alert.level === 'Warning'
                        ? 'border-amber-200 bg-amber-50/70'
                        : alert.level === 'Favorable'
                          ? 'border-[#CBE2D0] bg-[#EEF6F0]'
                          : 'border-[#DDE5D9] bg-[#F7F8F5]'
                    }`}
                  >
                    <p className="text-xs font-bold text-[#142018]">
                      {alert.level}: {alert.title}
                    </p>
                    <p className="mt-1 text-xs text-[#334338] leading-relaxed">{alert.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <CloudSun className="h-4 w-4 text-[#14532D]" />
                <h2 className="font-display text-base font-bold text-[#142018]">
                  Field Activity Suitability
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {weather.farmingActivities.map((act) => (
                  <div
                    key={act.activity}
                    className="rounded-xl border border-[#E5ECE2] bg-[#F7F8F5] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#142018]">{act.activity}</p>
                      <span
                        className={`text-xs font-semibold ${
                          act.suitability === 'Ideal'
                            ? 'text-[#15803D]'
                            : act.suitability === 'Caution'
                              ? 'text-[#B45309]'
                              : 'text-[#DC2626]'
                        }`}
                      >
                        {act.suitability}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#4B5E52] leading-relaxed">{act.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 7-Day Interactive SVG Forecast + Table */}
          <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-bold text-[#142018]">
                  7-Day Temperature &amp; Rainfall Forecast
                </h2>
                <p className="text-xs text-[#5D7064]">
                  Source: {weather.source} · Coordinates {weather.lat.toFixed(2)}°N,{' '}
                  {weather.lon.toFixed(2)}°E
                </p>
              </div>
            </div>

            {/* Clean SVG Temperature Range & Rain Chart */}
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 700 180" className="w-full min-w-[560px] h-44">
                {[0, 1, 2, 3].map((line) => (
                  <line
                    key={line}
                    x1="36"
                    x2="680"
                    y1={24 + line * 38}
                    y2={24 + line * 38}
                    stroke="#E5ECE2"
                    strokeDasharray="3 3"
                  />
                ))}
                {weather.daily.map((d, idx) => {
                  const x = 68 + idx * 96;
                  const yMax = 138 - ((d.tempMax - minTemp) / tempSpan) * 105;
                  const yMin = 138 - ((d.tempMin - minTemp) / tempSpan) * 105;
                  const rainHeight = Math.min(90, (d.precipitationProb / 100) * 85);

                  return (
                    <g key={d.date}>
                      {/* Rain probability bar */}
                      <rect
                        x={x - 14}
                        y={142 - rainHeight}
                        width={28}
                        height={rainHeight}
                        rx={4}
                        fill="#BAE6FD"
                        opacity={0.7}
                      />
                      {/* Temp range stem */}
                      <line
                        x1={x}
                        x2={x}
                        y1={yMax}
                        y2={yMin}
                        stroke="#14532D"
                        strokeWidth={3}
                        strokeLinecap="round"
                      />
                      <circle cx={x} cy={yMax} r={4.5} fill="#15803D" />
                      <circle cx={x} cy={yMin} r={4} fill="#854D0E" />
                      <text
                        x={x}
                        y={yMax - 8}
                        textAnchor="middle"
                        className="fill-[#142018] text-[10px] font-semibold"
                      >
                        {Math.round(d.tempMax)}°
                      </text>
                      <text
                        x={x}
                        y={yMin + 13}
                        textAnchor="middle"
                        className="fill-[#5D7064] text-[10px]"
                      >
                        {Math.round(d.tempMin)}°
                      </text>
                      <text
                        x={x}
                        y={168}
                        textAnchor="middle"
                        className="fill-[#415346] text-[10px]"
                      >
                        {new Date(d.date).toLocaleDateString('en-IN', { weekday: 'short' })}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#DDE5D9]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F7F8F5] text-[#415346] border-b border-[#DDE5D9]">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Date</th>
                    <th className="px-4 py-2.5 font-semibold">Condition</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Min / Max (°C)</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Rain Chance</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Rain (mm)</th>
                    <th className="px-4 py-2.5 font-semibold text-right">ET0 (mm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF1EB]">
                  {weather.daily.map((d) => (
                    <tr key={d.date} className="hover:bg-[#F7F8F5]/70">
                      <td className="px-4 py-2.5 font-medium text-[#142018]">
                        {new Date(d.date).toLocaleDateString('en-IN', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}
                      </td>
                      <td className="px-4 py-2.5 text-[#4B5E52]">{d.conditionLabel}</td>
                      <td className="px-4 py-2.5 text-right font-mono-nums text-[#142018]">
                        {d.tempMin}° / {d.tempMax}°
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-nums text-[#0369A1]">
                        {d.precipitationProb}%
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-nums text-[#142018]">
                        {d.precipitationSum}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-nums text-[#5D7064]">
                        {d.et0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
