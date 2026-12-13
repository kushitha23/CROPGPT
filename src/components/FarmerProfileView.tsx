import { CheckCircle2, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import {
  INDIAN_STATES_DATA,
  IRRIGATION_SOURCES,
  LANGUAGE_OPTIONS,
  SOIL_TYPES,
} from '../data/indianAgriculture';
import type {
  CropRecommendationResponse,
  DiseaseAnalysisResult,
  FarmerProfile,
  FarmingSeason,
  SupportedLanguage,
} from '../types/cropgpt';

interface FarmerProfileViewProps {
  farmerProfile: FarmerProfile | null;
  diseaseReports: DiseaseAnalysisResult[];
  cropRecommendations: CropRecommendationResponse[];
  onSaveProfile: (profile: FarmerProfile) => void;
  onSignOut: () => void;
  onOpenAuth: () => void;
}

export function FarmerProfileView({
  farmerProfile,
  diseaseReports,
  cropRecommendations,
  onSaveProfile,
  onSignOut,
  onOpenAuth,
}: FarmerProfileViewProps) {
  const [name, setName] = useState(farmerProfile?.name || '');
  const [village, setVillage] = useState(farmerProfile?.village || '');
  const [state, setState] = useState(farmerProfile?.state || 'Punjab');
  const [district, setDistrict] = useState(farmerProfile?.district || 'Ludhiana');
  const [farmSizeAcres, setFarmSizeAcres] = useState(
    String(farmerProfile?.farmSizeAcres || 4),
  );
  const [soilType, setSoilType] = useState(farmerProfile?.soilType || 'Alluvial Soil');
  const [irrigationSource, setIrrigationSource] = useState(
    farmerProfile?.irrigationSource || 'Canal Irrigation',
  );
  const [primaryCrop, setPrimaryCrop] = useState(farmerProfile?.primaryCrop || 'Wheat');
  const [currentSeason, setCurrentSeason] = useState<FarmingSeason>(
    farmerProfile?.currentSeason || 'Rabi',
  );
  const [preferredLanguage, setPreferredLanguage] = useState<SupportedLanguage>(
    farmerProfile?.preferredLanguage || 'English',
  );
  const [saved, setSaved] = useState(false);

  if (!farmerProfile) {
    return (
      <div className="rounded-2xl border border-[#DDE5D9] bg-white p-10 text-center max-w-lg mx-auto">
        <User className="mx-auto h-10 w-10 text-[#14532D]" />
        <h1 className="mt-4 font-display text-2xl font-bold text-[#142018]">
          No Farmer Profile Active
        </h1>
        <p className="mt-2 text-sm text-[#4B5E52]">
          Sign in with your Indian mobile number or start with the sample farmer profile to save
          location preferences and farming history.
        </p>
        <button
          type="button"
          onClick={onOpenAuth}
          className="mt-6 rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
        >
          Sign In / Register
        </button>
      </div>
    );
  }

  const stateObj = INDIAN_STATES_DATA.find((s) => s.state === state) ?? INDIAN_STATES_DATA[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...farmerProfile,
      name: name.trim() || farmerProfile.name,
      village: village.trim() || district,
      state,
      district,
      farmSizeAcres: Math.max(0.25, Number(farmSizeAcres) || 2),
      soilType,
      irrigationSource,
      primaryCrop: primaryCrop.trim() || 'Wheat',
      currentSeason,
      preferredLanguage,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DDE5D9] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#15803D]">
            Verified Mobile: +91 {farmerProfile.mobile}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
            Farmer Profile &amp; Farming History
          </h1>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center gap-2 rounded-lg border border-[#CBD6C6] bg-white px-4 py-2 text-xs font-semibold text-[#334338] hover:bg-red-50 hover:text-red-800 cursor-pointer shrink-0"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-[#142018]">
            Location &amp; Farm Preferences
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Farmer Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Village</label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm"
              />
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
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm"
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
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm"
              >
                {stateObj.districts.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Farm Size (Acres)
              </label>
              <input
                type="number"
                step="0.5"
                value={farmSizeAcres}
                onChange={(e) => setFarmSizeAcres(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Primary Crop
              </label>
              <input
                type="text"
                value={primaryCrop}
                onChange={(e) => setPrimaryCrop(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Soil Type</label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm"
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
                Irrigation Source
              </label>
              <select
                value={irrigationSource}
                onChange={(e) => setIrrigationSource(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm"
              >
                {IRRIGATION_SOURCES.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Season</label>
              <select
                value={currentSeason}
                onChange={(e) => setCurrentSeason(e.target.value as FarmingSeason)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm"
              >
                <option value="Kharif">Kharif</option>
                <option value="Rabi">Rabi</option>
                <option value="Zaid">Zaid</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Preferred Language
              </label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value as SupportedLanguage)}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm"
              >
                {LANGUAGE_OPTIONS.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.nativeLabel} ({l.value})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              Save Profile Changes
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                <CheckCircle2 className="h-4 w-4" />
                Saved locally for offline access
              </span>
            )}
          </div>
        </form>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6">
            <h2 className="font-display text-base font-bold text-[#142018] mb-3">
              Saved Farming History
            </h2>
            <div className="space-y-3 text-xs">
              <div className="rounded-xl bg-[#F7F8F5] p-3.5 border border-[#E5ECE2]">
                <p className="font-semibold text-[#142018]">
                  Disease Detection Reports ({diseaseReports.length})
                </p>
                <p className="text-[#5D7064] mt-0.5">
                  {diseaseReports[0]
                    ? `Latest: ${diseaseReports[0].cropName} — ${diseaseReports[0].diseaseName}`
                    : 'No scans saved yet.'}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F8F5] p-3.5 border border-[#E5ECE2]">
                <p className="font-semibold text-[#142018]">
                  Saved Crop Recommendations ({cropRecommendations.length})
                </p>
                <p className="text-[#5D7064] mt-0.5">
                  {cropRecommendations[0]
                    ? `Latest: ${cropRecommendations[0].recommendations[0]?.cropName} (${cropRecommendations[0].inputSummary.district})`
                    : 'No recommendations saved yet.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
