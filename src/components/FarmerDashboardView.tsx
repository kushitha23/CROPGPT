import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CloudSun,
  Download,
  Droplets,
  IndianRupee,
  MessageSquare,
  Microscope,
  Sprout,
  TestTube2,
  UserCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { REGIONAL_PEST_ALERTS } from '../data/indianAgriculture';
import { getTranslations } from '../lib/i18n';
import { downloadReportFile } from '../lib/reportDownload';
import type {
  AppSection,
  CalendarTask,
  CropPlot,
  CropRecommendationResponse,
  DiseaseAnalysisResult,
  FarmerProfile,
  SoilAnalysisResponse,
  SupportedLanguage,
  WeatherPayload,
} from '../types/cropgpt';

interface FarmerDashboardViewProps {
  farmerProfile: FarmerProfile | null;
  diseaseReports: DiseaseAnalysisResult[];
  cropRecommendations: CropRecommendationResponse[];
  soilReports: SoilAnalysisResponse[];
  cropPlots: CropPlot[];
  calendarTasks: CalendarTask[];
  onNavigate: (section: AppSection) => void;
  onOpenAuth: () => void;
  language: SupportedLanguage;
}

export function FarmerDashboardView({
  farmerProfile,
  diseaseReports,
  cropRecommendations,
  soilReports,
  cropPlots,
  calendarTasks,
  onNavigate,
  onOpenAuth,
  language,
}: FarmerDashboardViewProps) {
  const [weather, setWeather] = useState<WeatherPayload | null>(null);
  const t = getTranslations(language);

  const activeState = farmerProfile?.state || 'Punjab';
  const activeDistrict = farmerProfile?.district || 'Ludhiana';

  useEffect(() => {
    let active = true;
    fetch(
      `/api/weather?state=${encodeURIComponent(activeState)}&district=${encodeURIComponent(activeDistrict)}`,
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data) setWeather(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [activeState, activeDistrict]);

  const latestSoil = soilReports[0] || null;
  const latestDisease = diseaseReports[0] || null;
  const latestRec = cropRecommendations[0] || null;
  const pendingTasks = calendarTasks.filter((t) => !t.completed).slice(0, 3);

  const regionalAlerts = REGIONAL_PEST_ALERTS.filter(
    (a) =>
      a.state.toLowerCase().includes(activeState.toLowerCase()) ||
      a.crop.toLowerCase().includes((farmerProfile?.primaryCrop || '').toLowerCase()),
  );
  const displayAlerts = regionalAlerts.length > 0 ? regionalAlerts : REGIONAL_PEST_ALERTS.slice(0, 2);

  const quickTools: Array<{
    title: string;
    subtitle: string;
    section: AppSection;
    icon: typeof Microscope;
  }> = [
    {
      title: t.sidebar.cropDoctor,
      subtitle: 'Upload leaf photo',
      section: 'crop-doctor',
      icon: Microscope,
    },
    {
      title: t.sidebar.cropAdvisor,
      subtitle: 'Soil & season match',
      section: 'crop-recommend',
      icon: Sprout,
    },
    {
      title: t.sidebar.soilAnalysis,
      subtitle: 'NPK & fertilizer plan',
      section: 'soil-analysis',
      icon: TestTube2,
    },
    {
      title: t.sidebar.irrigation,
      subtitle: 'Moisture & rain schedule',
      section: 'irrigation',
      icon: Droplets,
    },
    {
      title: t.sidebar.chat,
      subtitle: 'Voice & 10 languages',
      section: 'chat',
      icon: MessageSquare,
    },
    {
      title: t.sidebar.weather,
      subtitle: '7-day ET0 & alerts',
      section: 'weather',
      icon: CloudSun,
    },
    {
      title: t.sidebar.market,
      subtitle: 'APMC & GoI MSP',
      section: 'market',
      icon: IndianRupee,
    },
    {
      title: t.sidebar.knowledge,
      subtitle: 'Schemes & guides',
      section: 'knowledge',
      icon: BookOpen,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Farmer Profile Header */}
      <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          {farmerProfile ? (
            <>
              <div className="text-xs text-[#5D7064]">
                <span>{farmerProfile.village}, {farmerProfile.district}, {farmerProfile.state}</span>
                <span aria-hidden="true"> · </span>
                <span>{farmerProfile.currentSeason} Season</span>
                <span aria-hidden="true"> · </span>
                <span className="font-mono-nums">{farmerProfile.farmSizeAcres} Acres</span>
              </div>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
                {t.dashboard.namaste}, {farmerProfile.name}
              </h1>
              <p className="mt-1 text-sm text-[#4B5E52]">
                Primary Crop: <strong className="text-[#14532D]">{farmerProfile.primaryCrop}</strong>
                <span aria-hidden="true"> · </span>
                Soil: {farmerProfile.soilType}
                <span aria-hidden="true"> · </span>
                Irrigation: {farmerProfile.irrigationSource}
              </p>
            </>
          ) : (
            <>
              <p className="text-xs font-medium text-[#15803D]">CropGPT Agronomic Workspace</p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
                {t.dashboard.title}
              </h1>
              <p className="mt-1 text-sm text-[#4B5E52]">
                Showing live conditions for {activeDistrict}, {activeState}. Sign in to personalize
                your village, soil profile, and saved reports.
              </p>
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          {!farmerProfile ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              <UserCheck className="h-4 w-4" />
              <span>{t.dashboard.setupProfile}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-4 py-2 text-sm font-semibold text-[#142018] hover:bg-[#EEF2EB] cursor-pointer"
            >
              <span>{t.dashboard.editProfile}</span>
            </button>
          )}
        </div>
      </div>

      {/* Top Row: Live Weather + Soil Health + Crop Health Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Live Weather Widget */}
        <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#5D7064]">
                {t.dashboard.liveWeather} · {activeDistrict}
              </span>
              <CloudSun className="h-4 w-4 text-[#15803D]" />
            </div>
            {weather ? (
              <>
                <p className="mt-2 font-mono-nums text-3xl font-bold text-[#142018]">
                  {weather.current.temperature}°C
                </p>
                <p className="mt-1 text-xs text-[#4B5E52]">
                  {weather.current.conditionLabel} · Humidity{' '}
                  <span className="font-mono-nums">{weather.current.humidity}%</span> · Wind{' '}
                  <span className="font-mono-nums">{weather.current.windSpeed} km/h</span>
                </p>
                <p className="mt-3 text-xs text-[#14532D] font-medium">
                  {weather.agriculturalAlerts[0]?.title}
                </p>
              </>
            ) : (
              <p className="mt-4 text-sm text-[#5D7064]">Loading district weather...</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('weather')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#15803D] cursor-pointer"
          >
            <span>{t.dashboard.viewForecast}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Soil Health Overview */}
        <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#5D7064]">{t.dashboard.soilHealth}</span>
              <TestTube2 className="h-4 w-4 text-[#15803D]" />
            </div>
            {latestSoil ? (
              <>
                <p className="mt-2 font-mono-nums text-3xl font-bold text-[#142018]">
                  {latestSoil.overallHealthScore}/100
                </p>
                <p className="mt-1 text-xs text-[#4B5E52]">
                  Rating: <strong className="text-[#15803D]">{latestSoil.healthRating}</strong> ·
                  pH <span className="font-mono-nums">{latestSoil.nutrients.ph.level}</span>
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-mono-nums">
                  <div className="rounded bg-[#F7F8F5] px-2 py-1">
                    N: {latestSoil.nutrients.nitrogen.level}
                  </div>
                  <div className="rounded bg-[#F7F8F5] px-2 py-1">
                    P: {latestSoil.nutrients.phosphorus.level}
                  </div>
                  <div className="rounded bg-[#F7F8F5] px-2 py-1">
                    K: {latestSoil.nutrients.potassium.level}
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="mt-2 font-display text-lg font-bold text-[#142018]">
                  No Soil Test Analyzed Yet
                </p>
                <p className="mt-1 text-xs text-[#5D7064] leading-relaxed">
                  Enter your Soil Health Card NPK &amp; pH values or upload a lab photo for
                  fertilizer scheduling.
                </p>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('soil-analysis')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#15803D] cursor-pointer"
          >
            <span>{latestSoil ? 'Review Soil Report' : t.dashboard.analyzeSoil}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Crop Health Status */}
        <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#5D7064]">{t.dashboard.cropHealth}</span>
              <Microscope className="h-4 w-4 text-[#15803D]" />
            </div>
            {latestDisease ? (
              <>
                <p className="mt-2 font-display text-lg font-bold text-[#142018]">
                  {latestDisease.cropName}: {latestDisease.diseaseName}
                </p>
                <p className="mt-1 text-xs text-[#4B5E52]">
                  Confidence:{' '}
                  <span className="font-mono-nums">{Math.round(latestDisease.confidenceScore)}%</span>
                  <span aria-hidden="true"> · </span>
                  {latestDisease.isHealthy ? 'Healthy' : `${latestDisease.severity} Severity`}
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 font-display text-lg font-bold text-[#142018]">
                  {cropPlots[0]
                    ? `${cropPlots[0].cropName} — ${cropPlots[0].healthStatus}`
                    : 'Ready for Leaf Inspection'}
                </p>
                <p className="mt-1 text-xs text-[#5D7064] leading-relaxed">
                  {cropPlots[0]
                    ? `Stage: ${cropPlots[0].currentStage} (${cropPlots[0].acreage} acres)`
                    : 'Upload a crop leaf photo anytime to check for early blight, rust, or pests.'}
                </p>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('crop-doctor')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#15803D] cursor-pointer"
          >
            <span>{t.dashboard.openCropDoctor}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Access AI Tools Grid */}
      <div>
        <h2 className="font-display text-lg font-bold text-[#142018] mb-4">
          {t.dashboard.quickAccess}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {quickTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.section}
                type="button"
                onClick={() => onNavigate(tool.section)}
                className="text-left rounded-xl border border-[#DDE5D9] bg-white p-4 hover:border-[#15803D] hover:bg-[#EEF6F0]/40 transition-colors cursor-pointer"
              >
                <Icon className="h-5 w-5 text-[#14532D]" />
                <p className="mt-3 font-display text-sm font-bold text-[#142018]">{tool.title}</p>
                <p className="mt-0.5 text-xs text-[#5D7064]">{tool.subtitle}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Split: Agricultural Alerts + Upcoming Tasks & Recent AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#B45309]" />
              <h2 className="font-display text-base font-bold text-[#142018]">
                {t.dashboard.regionalAlerts}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('operations')}
              className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
            >
              All Alerts
            </button>
          </div>
          <div className="space-y-3">
            {displayAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-xl border border-amber-200 bg-amber-50/60 p-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#142018]">
                    {alert.crop} — {alert.pest}
                  </span>
                  <span className="font-semibold text-[#B45309]">{alert.risk} Risk</span>
                </div>
                <p className="mt-1 text-xs text-[#415346] leading-relaxed">{alert.advice}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-[#14532D]" />
              <h2 className="font-display text-base font-bold text-[#142018]">
                Upcoming Field Tasks &amp; Saved AI Plans
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('operations')}
              className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
            >
              Manage Calendar
            </button>
          </div>

          <div className="divide-y divide-[#EDF1EB]">
            {pendingTasks.map((task) => (
              <div key={task.id} className="py-2.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#142018]">{task.title}</p>
                  <p className="text-xs text-[#5D7064]">
                    {task.crop} · Due <span className="font-mono-nums">{task.dueDate}</span>
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#15803D] shrink-0">
                  {task.category}
                </span>
              </div>
            ))}
          </div>

          {latestRec && (
            <div className="rounded-xl border border-[#DDE5D9] bg-[#F7F8F5] p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#5D7064]">Latest Saved Crop Recommendation</p>
                <p className="text-sm font-bold text-[#142018]">
                  Top Match: {latestRec.recommendations[0]?.cropName} (
                  <span className="font-mono-nums">
                    {latestRec.recommendations[0]?.suitabilityScore}%
                  </span>
                  )
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  downloadReportFile(
                    'cropgpt-latest-recommendation.html',
                    `Crop Recommendation — ${latestRec.inputSummary.district}`,
                    [
                      {
                        heading: 'Summary',
                        lines: [latestRec.agronomicSummary],
                      },
                    ],
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg border border-[#CBD6C6] bg-white px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Report</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
