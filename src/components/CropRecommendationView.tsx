import {
  AlertTriangle,
  CheckCircle2,
  CloudSun,
  Download,
  Loader2,
  Sprout,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  INDIAN_STATES_DATA,
  IRRIGATION_SOURCES,
  LANGUAGE_OPTIONS,
  SOIL_TYPES,
} from '../data/indianAgriculture';
import { downloadReportFile } from '../lib/reportDownload';
import type {
  CropRecommendationResponse,
  FarmerProfile,
  FarmingSeason,
  SupportedLanguage,
} from '../types/cropgpt';

interface CropRecommendationViewProps {
  farmerProfile: FarmerProfile | null;
  savedRecs: CropRecommendationResponse[];
  onSaveRec: (rec: CropRecommendationResponse) => void;
  defaultLanguage: SupportedLanguage;
}

export function CropRecommendationView({
  farmerProfile,
  savedRecs,
  onSaveRec,
  defaultLanguage,
}: CropRecommendationViewProps) {
  const [state, setState] = useState(farmerProfile?.state || 'Punjab');
  const [district, setDistrict] = useState(farmerProfile?.district || 'Ludhiana');
  const [season, setSeason] = useState<FarmingSeason>(farmerProfile?.currentSeason || 'Rabi');
  const [soilType, setSoilType] = useState(farmerProfile?.soilType || 'Alluvial Soil');
  const [irrigation, setIrrigation] = useState(
    farmerProfile?.irrigationSource || 'Canal Irrigation',
  );
  const [ph, setPh] = useState('6.8');
  const [nitrogen, setNitrogen] = useState('260');
  const [phosphorus, setPhosphorus] = useState('18');
  const [potassium, setPotassium] = useState('210');
  const [temperature, setTemperature] = useState('22');
  const [humidity, setHumidity] = useState('58');
  const [rainfall, setRainfall] = useState('650');
  const [farmSizeAcres, setFarmSizeAcres] = useState(
    String(farmerProfile?.farmSizeAcres || 4),
  );
  const [language, setLanguage] = useState<SupportedLanguage>(defaultLanguage);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);

  const [fetchingWx, setFetchingWx] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<CropRecommendationResponse | null>(
    savedRecs[0] || null,
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const stateObj = INDIAN_STATES_DATA.find((s) => s.state === state) ?? INDIAN_STATES_DATA[0];

  const handleAutoFillWeather = async () => {
    setFetchingWx(true);
    setError('');
    try {
      const res = await fetch(
        `/api/weather?state=${encodeURIComponent(state)}&district=${encodeURIComponent(district)}`,
      );
      if (res.ok) {
        const wx = await res.json();
        setTemperature(String(wx.current.temperature));
        setHumidity(String(wx.current.humidity));
      }
    } catch {
      setError('Could not pull live weather for this district.');
    } finally {
      setFetchingWx(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSavedNotice(false);

    try {
      const res = await fetch('/api/ai/crop-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          soilType,
          ph: Number(ph),
          nitrogen: Number(nitrogen),
          phosphorus: Number(phosphorus),
          potassium: Number(potassium),
          temperature: Number(temperature),
          humidity: Number(humidity),
          rainfall: Number(rainfall),
          state,
          district,
          irrigation,
          season,
          farmSizeAcres: Number(farmSizeAcres),
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Crop recommendation service is unavailable.');
        return;
      }

      const payload: CropRecommendationResponse = {
        ...data,
        inputSummary: {
          state,
          district,
          season,
          soilType,
          ph: Number(ph),
          nitrogen: Number(nitrogen),
          phosphorus: Number(phosphorus),
          potassium: Number(potassium),
        },
        createdAt: new Date().toISOString(),
      };
      setResult(payload);
    } catch {
      setError('Network error while generating crop recommendations.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (rec: CropRecommendationResponse) => {
    downloadReportFile(
      `cropgpt-crop-plan-${rec.inputSummary.district.toLowerCase()}.html`,
      `Crop Recommendation — ${rec.inputSummary.district}, ${rec.inputSummary.state}`,
      [
        {
          heading: 'Field & Soil Parameters',
          lines: [
            `Location: ${rec.inputSummary.district}, ${rec.inputSummary.state}`,
            `Season: ${rec.inputSummary.season} | Soil: ${rec.inputSummary.soilType}`,
            `Soil pH: ${rec.inputSummary.ph} | N: ${rec.inputSummary.nitrogen} | P: ${rec.inputSummary.phosphorus} | K: ${rec.inputSummary.potassium} kg/ha`,
            `Agronomic Summary: ${rec.agronomicSummary}`,
          ],
        },
        ...rec.recommendations.map((c) => ({
          heading: `${c.cropName} (${c.localHindiName}) — ${c.suitabilityScore}% Suitability`,
          lines: [
            `Growing Duration: ${c.expectedDurationDays}`,
            `Best Sowing Period: ${c.bestSowingPeriod}`,
            `Soil Requirements: ${c.soilRequirements}`,
            `Water Requirements: ${c.waterRequirements}`,
            `Expected Yield: ${c.expectedYieldPerAcre} | Est. Input Cost: ${c.estimatedInputCostInr}`,
            `Market Outlook: ${c.marketOutlook}`,
            ...c.keyCultivationSteps.map((s) => `Step: ${s}`),
          ],
        })),
      ],
    );
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DDE5D9] pb-5">
        <p className="text-sm font-medium text-[#15803D]">Soil &amp; Climate Agronomy Engine</p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
          AI Crop Recommendation
        </h1>
        <p className="mt-1 text-sm text-[#4B5E52]">
          Match your soil nutrients, pH, district climate, and irrigation source to India-specific
          profitable crops.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#142018]">Field Parameters</h2>
            <button
              type="button"
              onClick={handleAutoFillWeather}
              disabled={fetchingWx}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-2.5 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer"
            >
              <CloudSun className="h-3.5 w-3.5" />
              <span>{fetchingWx ? 'Syncing...' : 'Sync Live Weather'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
              <label className="block text-xs font-medium text-[#334338] mb-1">Season</label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value as FarmingSeason)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              >
                <option value="Kharif">Kharif (Jun – Oct)</option>
                <option value="Rabi">Rabi (Nov – Apr)</option>
                <option value="Zaid">Zaid (Mar – Jun)</option>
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
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Irrigation Availability
              </label>
              <select
                value={irrigation}
                onChange={(e) => setIrrigation(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              >
                {IRRIGATION_SOURCES.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Nitrogen N (kg/ha)
              </label>
              <input
                type="number"
                min="0"
                max="1000"
                value={nitrogen}
                onChange={(e) => setNitrogen(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Phosphorus P (kg/ha)
              </label>
              <input
                type="number"
                min="0"
                max="300"
                value={phosphorus}
                onChange={(e) => setPhosphorus(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Potassium K (kg/ha)
              </label>
              <input
                type="number"
                min="0"
                max="1000"
                value={potassium}
                onChange={(e) => setPotassium(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Soil pH</label>
              <input
                type="number"
                step="0.1"
                min="3.5"
                max="10"
                value={ph}
                onChange={(e) => setPh(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Temperature (°C)
              </label>
              <input
                type="number"
                step="0.5"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Humidity (%)</label>
              <input
                type="number"
                min="5"
                max="100"
                value={humidity}
                onChange={(e) => setHumidity(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Seasonal Rainfall (mm)
              </label>
              <input
                type="number"
                min="0"
                max="4000"
                value={rainfall}
                onChange={(e) => setRainfall(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Farm Size (Acres)
              </label>
              <input
                type="number"
                step="0.5"
                min="0.25"
                value={farmSizeAcres}
                onChange={(e) => setFarmSizeAcres(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Output Language
              </label>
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
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Evaluating Soil &amp; Climate...</span>
              </>
            ) : (
              <>
                <Sprout className="h-4 w-4" />
                <span>Recommend Suitable Crops</span>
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

        <div className="lg:col-span-7 space-y-5">
          {!result && !loading && (
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-8 text-center">
              <Sprout className="mx-auto h-10 w-10 text-[#15803D]" />
              <h2 className="mt-3 font-display text-lg font-bold text-[#142018]">
                Ready to Match Crops to Your Farm
              </h2>
              <p className="mt-1.5 text-sm text-[#5D7064] max-w-md mx-auto">
                Adjust soil NPK, pH, and district weather parameters on the left, then run AI Crop
                Recommendation for ranked Indian crop options.
              </p>
            </div>
          )}

          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-3"
                >
                  <div className="h-5 w-1/3 rounded bg-[#EEF2EB] animate-pulse" />
                  <div className="h-4 w-2/3 rounded bg-[#F7F8F5] animate-pulse" />
                  <div className="h-16 w-full rounded bg-[#F7F8F5] animate-pulse" />
                </div>
              ))}
            </div>
          )}

          {result && !loading && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#5D7064]">
                      {result.inputSummary.district}, {result.inputSummary.state}
                      <span aria-hidden="true"> · </span>
                      {result.inputSummary.season} Season
                    </p>
                    <h2 className="font-display text-lg font-bold text-[#142018]">
                      Agronomic Assessment
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onSaveRec(result);
                        setSavedNotice(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{savedNotice ? 'Saved' : 'Save Plan'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(result)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#166534] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#415346] leading-relaxed">
                  {result.agronomicSummary}
                </p>
              </div>

              {result.recommendations.map((crop, index) => (
                <article
                  key={crop.cropName + index}
                  className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EDF1EB] pb-4">
                    <div>
                      <p className="text-xs text-[#5D7064]">
                        Option 0{index + 1} · {crop.localHindiName}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#142018]">
                        {crop.cropName}
                      </h3>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-xs text-[#5D7064]">Suitability Score</p>
                      <p className="font-mono-nums text-xl font-bold text-[#15803D]">
                        {Math.round(crop.suitabilityScore)}%
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#334338] leading-relaxed">{crop.whySuitable}</p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl bg-[#F7F8F5] p-4 border border-[#E5ECE2]">
                    <div>
                      <p className="text-xs text-[#5D7064]">Duration</p>
                      <p className="text-sm font-semibold text-[#142018] font-mono-nums">
                        {crop.expectedDurationDays}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5D7064]">Sowing Window</p>
                      <p className="text-sm font-semibold text-[#142018]">
                        {crop.bestSowingPeriod}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5D7064]">Est. Yield / Acre</p>
                      <p className="text-sm font-semibold text-[#142018] font-mono-nums">
                        {crop.expectedYieldPerAcre}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5D7064]">Input Cost / Acre</p>
                      <p className="text-sm font-semibold text-[#142018] font-mono-nums">
                        {crop.estimatedInputCostInr}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-semibold text-[#142018] mb-1">Soil &amp; Water Needs</p>
                      <p className="text-[#4B5E52] text-xs leading-relaxed">
                        {crop.soilRequirements} · {crop.waterRequirements}
                      </p>
                      <p className="mt-2 font-semibold text-[#142018] mb-1">Market Outlook</p>
                      <p className="text-[#4B5E52] text-xs leading-relaxed">{crop.marketOutlook}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#142018] mb-1">Key Cultivation Steps</p>
                      <ul className="space-y-1 text-xs text-[#415346] list-disc pl-4">
                        {crop.keyCultivationSteps.map((step, sIdx) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
