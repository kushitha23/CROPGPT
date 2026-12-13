import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileUp,
  Loader2,
  TestTube2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, SOIL_TYPES } from '../data/indianAgriculture';
import { downloadReportFile } from '../lib/reportDownload';
import type { FarmerProfile, SoilAnalysisResponse, SupportedLanguage } from '../types/cropgpt';

interface SoilAnalysisViewProps {
  farmerProfile: FarmerProfile | null;
  savedSoilReports: SoilAnalysisResponse[];
  onSaveSoilReport: (report: SoilAnalysisResponse) => void;
  defaultLanguage: SupportedLanguage;
}

export function SoilAnalysisView({
  farmerProfile,
  savedSoilReports,
  onSaveSoilReport,
  defaultLanguage,
}: SoilAnalysisViewProps) {
  const [nitrogen, setNitrogen] = useState('240');
  const [phosphorus, setPhosphorus] = useState('16');
  const [potassium, setPotassium] = useState('190');
  const [ph, setPh] = useState('7.2');
  const [organicCarbon, setOrganicCarbon] = useState('0.52');
  const [soilType, setSoilType] = useState(farmerProfile?.soilType || 'Alluvial Soil');
  const [targetCrop, setTargetCrop] = useState(farmerProfile?.primaryCrop || 'Wheat');
  const [language, setLanguage] = useState<SupportedLanguage>(defaultLanguage);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);

  const [reportBase64, setReportBase64] = useState('');
  const [reportMimeType, setReportMimeType] = useState('');
  const [reportFileName, setReportFileName] = useState('');
  const [reportText, setReportText] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<SoilAnalysisResponse | null>(
    savedSoilReports[0] || null,
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleReportUpload = (file: File) => {
    setError('');
    const allowedImages = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (allowedImages.includes(file.type.toLowerCase())) {
      setReportFileName(file.name);
      setReportMimeType(file.type === 'image/jpg' ? 'image/jpeg' : file.type);
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') setReportBase64(reader.result);
      };
      reader.readAsDataURL(file);
    } else if (file.type === 'text/plain' || file.name.endsWith('.csv') || file.name.endsWith('.txt')) {
      setReportFileName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') setReportText(reader.result.slice(0, 4000));
      };
      reader.readAsText(file);
    } else {
      setError('Upload a Soil Health Card photo (JPEG/PNG/WebP) or TXT/CSV lab report.');
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSavedNotice(false);

    try {
      const res = await fetch('/api/ai/soil-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nitrogen: Number(nitrogen),
          phosphorus: Number(phosphorus),
          potassium: Number(potassium),
          ph: Number(ph),
          organicCarbon: Number(organicCarbon),
          soilType,
          targetCrop,
          state: farmerProfile?.state || 'India',
          district: farmerProfile?.district || '',
          reportBase64: reportBase64 || undefined,
          reportMimeType: reportMimeType || undefined,
          reportText: reportText || undefined,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Soil analysis service is unavailable.');
        return;
      }
      const enriched: SoilAnalysisResponse = {
        ...data,
        createdAt: new Date().toISOString(),
      };
      setResult(enriched);
      if (data.extractedValues) {
        if (data.extractedValues.nitrogen) setNitrogen(String(data.extractedValues.nitrogen));
        if (data.extractedValues.phosphorus) setPhosphorus(String(data.extractedValues.phosphorus));
        if (data.extractedValues.potassium) setPotassium(String(data.extractedValues.potassium));
        if (data.extractedValues.ph) setPh(String(data.extractedValues.ph));
      }
    } catch {
      setError('Network error while analyzing soil health.');
    } finally {
      setLoading(false);
    }
  };

  // Visual chart metrics
  const nVal = result?.extractedValues?.nitrogen ?? (Number(nitrogen) || 0);
  const pVal = result?.extractedValues?.phosphorus ?? (Number(phosphorus) || 0);
  const kVal = result?.extractedValues?.potassium ?? (Number(potassium) || 0);
  const phVal = result?.extractedValues?.ph ?? (Number(ph) || 7);

  const bars = [
    { label: 'Nitrogen (N)', value: nVal, optimal: 350, max: 600, unit: 'kg/ha', color: '#15803D' },
    { label: 'Phosphorus (P)', value: pVal, optimal: 22, max: 50, unit: 'kg/ha', color: '#0369A1' },
    { label: 'Potassium (K)', value: kVal, optimal: 220, max: 400, unit: 'kg/ha', color: '#B45309' },
  ];

  const handleDownload = (report: SoilAnalysisResponse) => {
    downloadReportFile(
      `cropgpt-soil-analysis-${targetCrop.toLowerCase()}.html`,
      `Soil Health & Fertilizer Plan — ${targetCrop}`,
      [
        {
          heading: 'Overall Soil Health',
          lines: [
            `Health Rating: ${report.healthRating} (${report.overallHealthScore}/100)`,
            `Summary: ${report.summary}`,
            `Nitrogen: ${report.nutrients.nitrogen.level} ${report.nutrients.nitrogen.unit} (${report.nutrients.nitrogen.status})`,
            `Phosphorus: ${report.nutrients.phosphorus.level} ${report.nutrients.phosphorus.unit} (${report.nutrients.phosphorus.status})`,
            `Potassium: ${report.nutrients.potassium.level} ${report.nutrients.potassium.unit} (${report.nutrients.potassium.status})`,
            `Soil pH: ${report.nutrients.ph.level} (${report.nutrients.ph.status})`,
          ],
        },
        { heading: 'Soil Improvements', lines: report.soilImprovements },
        { heading: 'Organic Amendments', lines: report.organicAmendments },
        {
          heading: 'Stage-Wise Fertilizer Schedule',
          lines: report.fertilizerSchedule.map(
            (f) => `${f.stage} (${f.timing}): ${f.fertilizers} — ${f.dosagePerAcre}. ${f.notes}`,
          ),
        },
      ],
    );
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DDE5D9] pb-5">
        <p className="text-sm font-medium text-[#15803D]">Soil Health Card &amp; NPK Guidance</p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
          Smart Soil Health Analysis
        </h1>
        <p className="mt-1 text-sm text-[#4B5E52]">
          Enter your NPK &amp; pH lab figures or upload a Soil Health Card image for crop-specific
          Indian fertilizer dosage guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleAnalyze}
          className="lg:col-span-5 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4"
        >
          <div className="rounded-xl border border-dashed border-[#CBD6C6] bg-[#F7F8F5] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#142018]">
                  Upload Soil Health Card / Lab Report
                </p>
                <p className="text-xs text-[#5D7064]">
                  {reportFileName ? `Attached: ${reportFileName}` : 'Optional JPEG, PNG, TXT/CSV'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD6C6] bg-white px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer shrink-0"
              >
                <FileUp className="h-3.5 w-3.5" />
                <span>Upload Report</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,.txt,.csv"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleReportUpload(file);
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Nitrogen N (kg/ha)
              </label>
              <input
                type="number"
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
                value={ph}
                onChange={(e) => setPh(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Organic Carbon (%)
              </label>
              <input
                type="number"
                step="0.05"
                value={organicCarbon}
                onChange={(e) => setOrganicCarbon(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">Target Crop</label>
              <input
                type="text"
                value={targetCrop}
                onChange={(e) => setTargetCrop(e.target.value)}
                placeholder="Wheat, Paddy, Cotton"
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div className="col-span-2">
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
            <div className="col-span-2">
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Report Language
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
                <span>Analyzing Soil Nutrients...</span>
              </>
            ) : (
              <>
                <TestTube2 className="h-4 w-4" />
                <span>Analyze Soil Health</span>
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
          {/* Interactive Visual Soil Nutrient Chart */}
          <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-[#142018]">
                  Soil Nutrient &amp; pH Indicator Chart
                </h2>
                <p className="text-xs text-[#5D7064]">
                  Dashed marker indicates target ICAR medium-fertility threshold
                </p>
              </div>
              <span className="font-mono-nums text-sm font-bold text-[#14532D]">
                pH {phVal.toFixed(1)}
              </span>
            </div>

            <div className="space-y-4">
              {bars.map((bar) => {
                const pct = Math.min(100, Math.round((bar.value / bar.max) * 100));
                const optPct = Math.min(100, Math.round((bar.optimal / bar.max) * 100));
                return (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-medium text-[#2A3B2F]">{bar.label}</span>
                      <span className="font-mono-nums font-semibold text-[#142018]">
                        {bar.value} {bar.unit}
                      </span>
                    </div>
                    <div className="relative h-3 w-full rounded-full bg-[#EEF2EB] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: bar.color }}
                      />
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-[#142018]/70"
                        style={{ left: `${optPct}%` }}
                        title={`Target optimal: ${bar.optimal} ${bar.unit}`}
                      />
                    </div>
                  </div>
                );
              })}

              {/* pH Spectrum Gauge */}
              <div className="pt-2">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-[#2A3B2F]">Soil pH Scale (Neutral 6.5–7.5)</span>
                  <span className="font-mono-nums font-semibold text-[#142018]">
                    {phVal < 6.5 ? 'Acidic' : phVal > 7.5 ? 'Alkaline' : 'Neutral (Optimal)'}
                  </span>
                </div>
                <div className="relative h-3 w-full rounded-full bg-gradient-to-r from-amber-500 via-emerald-600 to-sky-600">
                  <div
                    className="absolute -top-1 h-5 w-2.5 -ml-1 rounded bg-[#142018] border-2 border-white shadow"
                    style={{
                      left: `${Math.min(100, Math.max(0, ((phVal - 4) / 6) * 100))}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono-nums text-[#5D7064] mt-1">
                  <span>4.0 Acidic</span>
                  <span>7.0 Neutral</span>
                  <span>10.0 Alkaline</span>
                </div>
              </div>
            </div>
          </div>

          {result && (
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EDF1EB] pb-4">
                <div>
                  <p className="text-xs text-[#5D7064]">
                    Soil Health Rating: {result.healthRating}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#142018]">
                    Score: <span className="font-mono-nums">{result.overallHealthScore}/100</span>
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSaveSoilReport(result);
                      setSavedNotice(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{savedNotice ? 'Saved' : 'Save Report'}</span>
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

              <p className="text-sm text-[#415346] leading-relaxed">{result.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(['nitrogen', 'phosphorus', 'potassium', 'ph'] as const).map((key) => {
                  const item = result.nutrients[key];
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-[#E5ECE2] bg-[#F7F8F5] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold capitalize text-[#142018]">
                          {key}
                        </span>
                        <span className="text-xs font-semibold text-[#15803D]">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1 font-mono-nums text-base font-bold text-[#142018]">
                        {item.level} {item.unit}
                      </p>
                      <p className="mt-1 text-xs text-[#4B5E52] leading-relaxed">
                        {item.guidance}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#142018] mb-3">
                  Stage-Wise Fertilizer Schedule ({targetCrop})
                </h3>
                <div className="overflow-x-auto rounded-xl border border-[#DDE5D9]">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#F7F8F5] text-[#415346] border-b border-[#DDE5D9]">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Stage</th>
                        <th className="px-4 py-2.5 font-semibold">Timing</th>
                        <th className="px-4 py-2.5 font-semibold">Fertilizers</th>
                        <th className="px-4 py-2.5 font-semibold">Dosage / Acre</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EDF1EB]">
                      {result.fertilizerSchedule.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#F7F8F5]/70">
                          <td className="px-4 py-3 font-medium text-[#142018]">{row.stage}</td>
                          <td className="px-4 py-3 text-[#4B5E52]">{row.timing}</td>
                          <td className="px-4 py-3 text-[#14532D] font-medium">
                            {row.fertilizers}
                          </td>
                          <td className="px-4 py-3 font-mono-nums text-[#142018]">
                            {row.dosagePerAcre}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#EDF1EB] pt-5">
                <div>
                  <h3 className="text-sm font-bold text-[#142018] mb-2">
                    Soil Structure Improvements
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                    {result.soilImprovements.map((imp, idx) => (
                      <li key={idx}>{imp}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#142018] mb-2">Organic Amendments</h3>
                  <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                    {result.organicAmendments.map((org, idx) => (
                      <li key={idx}>{org}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
