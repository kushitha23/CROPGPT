import {
  AlertTriangle,
  CalendarClock,
  CloudRain,
  Droplets,
  Loader2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  INDIAN_STATES_DATA,
  IRRIGATION_SOURCES,
  LANGUAGE_OPTIONS,
  SOIL_TYPES,
} from '../data/indianAgriculture';
import type {
  FarmerProfile,
  IrrigationPlanResponse,
  SupportedLanguage,
  WeatherPayload,
} from '../types/cropgpt';

interface IrrigationAssistantViewProps {
  farmerProfile: FarmerProfile | null;
  onSavePlan: (plan: IrrigationPlanResponse) => void;
  defaultLanguage: SupportedLanguage;
}

export function IrrigationAssistantView({
  farmerProfile,
  onSavePlan,
  defaultLanguage,
}: IrrigationAssistantViewProps) {
  const [crop, setCrop] = useState(farmerProfile?.primaryCrop || 'Wheat');
  const [growthStage, setGrowthStage] = useState('Vegetative / Tillering');
  const [soilType, setSoilType] = useState(farmerProfile?.soilType || 'Alluvial Soil');
  const [soilMoisture, setSoilMoisture] = useState(42);
  const [irrigationMethod, setIrrigationMethod] = useState(
    farmerProfile?.irrigationSource || 'Canal Irrigation',
  );
  const [state, setState] = useState(farmerProfile?.state || 'Punjab');
  const [district, setDistrict] = useState(farmerProfile?.district || 'Ludhiana');
  const [language, setLanguage] = useState<SupportedLanguage>(defaultLanguage);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);

  const [weather, setWeather] = useState<WeatherPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [plan, setPlan] = useState<IrrigationPlanResponse | null>(null);

  const stateObj = INDIAN_STATES_DATA.find((s) => s.state === state) ?? INDIAN_STATES_DATA[0];

  useEffect(() => {
    let active = true;
    fetch(
      `/api/weather?state=${encodeURIComponent(state)}&district=${encodeURIComponent(district)}`,
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data) setWeather(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [state, district]);

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/ai/irrigation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop,
          growthStage,
          soilType,
          soilMoisturePercent: soilMoisture,
          irrigationMethod,
          state,
          district,
          weatherForecast: weather
            ? {
                current: weather.current,
                next7Days: weather.daily.map((d) => ({
                  date: d.date,
                  rainMm: d.precipitationSum,
                  rainProb: d.precipitationProb,
                  et0: d.et0,
                  tempMax: d.tempMax,
                })),
              }
            : null,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Irrigation planner is currently unavailable.');
        return;
      }
      setPlan(data);
      onSavePlan(data);
    } catch {
      setError('Network error while generating irrigation schedule.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DDE5D9] pb-5">
        <p className="text-sm font-medium text-[#15803D]">
          Weather-Aware Water &amp; Moisture Management
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
          Smart Irrigation Assistant
        </h1>
        <p className="mt-1 text-sm text-[#4B5E52]">
          Combine crop water stage, soil moisture, and live Open-Meteo rainfall + ET0 forecasts to
          avoid over-watering and save pump energy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleGeneratePlan}
          className="lg:col-span-5 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Crop</label>
              <input
                type="text"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Growth Stage</label>
              <select
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              >
                <option value="Sowing / Germination">Sowing / Germination</option>
                <option value="Vegetative / Tillering">Vegetative / Tillering</option>
                <option value="Flowering / Panicle Initiation">
                  Flowering / Panicle Initiation
                </option>
                <option value="Grain Filling / Boll Development">
                  Grain Filling / Boll Development
                </option>
                <option value="Maturity / Pre-Harvest">Maturity / Pre-Harvest</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">State</label>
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
              <label className="block text-xs font-medium text-[#334338] mb-1">District</label>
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
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Soil Type</label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              >
                {SOIL_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Irrigation System
              </label>
              <select
                value={irrigationMethod}
                onChange={(e) => setIrrigationMethod(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              >
                {IRRIGATION_SOURCES.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label className="font-medium text-[#334338]">Current Topsoil Moisture</label>
              <span className="font-mono-nums font-bold text-[#14532D]">{soilMoisture}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="95"
              value={soilMoisture}
              onChange={(e) => setSoilMoisture(Number(e.target.value))}
              className="w-full accent-[#15803D]"
            />
            <div className="flex justify-between text-[11px] text-[#5D7064]">
              <span>Dry (5%)</span>
              <span>Field Capacity (50–65%)</span>
              <span>Saturated (95%)</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#334338] mb-1">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
              className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
            >
              {LANGUAGE_OPTIONS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.nativeLabel} ({l.value})
                </option>
              ))}
            </select>
          </div>

          {weather && (
            <div className="rounded-xl border border-[#E5ECE2] bg-[#F7F8F5] p-3.5 text-xs text-[#334338] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CloudRain className="h-4 w-4 text-[#15803D]" />
                <span>
                  Live Forecast ({weather.district}):{' '}
                  <strong className="font-mono-nums">
                    {weather.daily.slice(0, 3).reduce((a, b) => a + b.precipitationSum, 0).toFixed(1)} mm
                  </strong>{' '}
                  next 3 days
                </span>
              </div>
              <span className="font-mono-nums text-[#5D7064]">
                ET0: {weather.daily[0]?.et0 ?? 3.5} mm
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Calculating Schedule...</span>
              </>
            ) : (
              <>
                <Droplets className="h-4 w-4" />
                <span>Generate Irrigation Plan</span>
              </>
            )}
          </button>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-700" />
              <span>{error}</span>
            </div>
          )}
        </form>

        <div className="lg:col-span-7 space-y-6">
          {!plan && !loading && (
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-8 text-center">
              <Droplets className="mx-auto h-10 w-10 text-[#15803D]" />
              <h2 className="mt-3 font-display text-lg font-bold text-[#142018]">
                Precision Irrigation Scheduling
              </h2>
              <p className="mt-1.5 text-sm text-[#5D7064] max-w-md mx-auto">
                Select your crop growth stage and topsoil moisture to receive a rain-adjusted 7-day
                irrigation schedule.
              </p>
            </div>
          )}

          {plan && !loading && (
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EDF1EB] pb-4">
                <div>
                  <p className="text-xs text-[#5D7064]">
                    {crop} · {growthStage}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#142018]">
                    Status: {plan.urgency}
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-4 text-right">
                  <div>
                    <p className="text-xs text-[#5D7064]">Water Depth</p>
                    <p className="font-mono-nums text-lg font-bold text-[#14532D]">
                      {plan.recommendedWaterMm} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5D7064]">Duration / Acre</p>
                    <p className="font-mono-nums text-lg font-bold text-[#142018]">
                      {plan.recommendedDurationMinutes} min
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#CBE2D0] bg-[#EEF6F0] p-4 text-sm text-[#14532D]">
                <p className="font-semibold">Rain &amp; Evapotranspiration Note</p>
                <p className="mt-1 text-xs sm:text-sm text-[#244B32]">{plan.rainAdjustmentNote}</p>
                <p className="mt-2 text-xs text-[#376347]">
                  Recommended Method: <strong>{plan.methodRecommendation}</strong> · Next
                  Scheduled: <strong>{plan.nextIrrigationDate}</strong>
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CalendarClock className="h-4 w-4 text-[#14532D]" />
                  <h3 className="text-sm font-bold text-[#142018]">7-Day Action Schedule</h3>
                </div>
                <div className="divide-y divide-[#EDF1EB] rounded-xl border border-[#DDE5D9]">
                  {plan.schedule.map((item, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-nums text-xs font-semibold text-[#5D7064] w-20 shrink-0">
                          {item.day}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            item.action === 'Irrigate'
                              ? 'text-[#0369A1]'
                              : item.action === 'Skip (Rain)'
                                ? 'text-[#15803D]'
                                : 'text-[#415346]'
                          }`}
                        >
                          {item.action}
                        </span>
                      </div>
                      <p className="text-xs text-[#4B5E52] flex-1">{item.reason}</p>
                      <span className="font-mono-nums text-xs font-bold text-[#142018] shrink-0">
                        {item.waterMm > 0 ? `${item.waterMm} mm` : '—'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#142018] mb-2">
                  Practical Water Conservation Tips
                </h3>
                <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                  {plan.waterConservationTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
