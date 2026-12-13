import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Download,
  History,
  Loader2,
  Microscope,
  ShieldAlert,
  Sprout,
  Upload,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS } from '../data/indianAgriculture';
import { downloadReportFile } from '../lib/reportDownload';
import type { DiseaseAnalysisResult, FarmerProfile, SupportedLanguage } from '../types/cropgpt';

interface CropDoctorViewProps {
  farmerProfile: FarmerProfile | null;
  savedReports: DiseaseAnalysisResult[];
  onSaveReport: (report: DiseaseAnalysisResult) => void;
  defaultLanguage: SupportedLanguage;
}

export function CropDoctorView({
  farmerProfile,
  savedReports,
  onSaveReport,
  defaultLanguage,
}: CropDoctorViewProps) {
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [fileName, setFileName] = useState<string>('');
  const [cropHint, setCropHint] = useState<string>(farmerProfile?.primaryCrop || '');
  const [language, setLanguage] = useState<SupportedLanguage>(defaultLanguage);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [result, setResult] = useState<DiseaseAnalysisResult | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setError('');
    setSavedNotice(false);
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type.toLowerCase())) {
      setError('Unsupported file type. Please upload a JPEG, PNG, or WebP crop leaf image.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError('Image size exceeds 8 MB. Please select a smaller photo.');
      return;
    }
    setFileName(file.name);
    setMimeType(file.type === 'image/jpg' ? 'image/jpeg' : file.type);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
        setResult(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!imageDataUrl) {
      setError('Please upload or capture a crop leaf image first.');
      return;
    }
    setLoading(true);
    setError('');
    setSavedNotice(false);

    try {
      const res = await fetch('/api/ai/crop-doctor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageDataUrl,
          mimeType,
          cropHint: cropHint.trim(),
          state: farmerProfile?.state || 'India',
          district: farmerProfile?.district || '',
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Disease detection service is currently unavailable.');
        return;
      }
      const enriched: DiseaseAnalysisResult = {
        ...data,
        imagePreview: imageDataUrl,
        createdAt: new Date().toISOString(),
      };
      setResult(enriched);
    } catch {
      setError('Network error while contacting the AI Crop Doctor service.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToRecords = () => {
    if (!result) return;
    onSaveReport(result);
    setSavedNotice(true);
  };

  const handleDownload = (report: DiseaseAnalysisResult) => {
    downloadReportFile(
      `cropgpt-disease-${report.cropName.toLowerCase().replace(/\s+/g, '-')}.html`,
      `${report.cropName} — ${report.diseaseName}`,
      [
        {
          heading: 'Diagnosis Summary',
          lines: [
            `Crop Identified: ${report.cropName}`,
            `Condition / Disease: ${report.diseaseName}`,
            `Health Status: ${report.isHealthy ? 'Healthy' : `Infected (${report.severity} Severity)`}`,
            `Model Confidence: ${report.confidenceScore}%`,
          ],
        },
        { heading: 'Visible Symptoms', lines: report.visibleSymptoms },
        { heading: 'Possible Causes', lines: report.possibleCauses },
        {
          heading: 'Treatment Guidance',
          lines: [
            ...report.treatmentGuidance.organicOptions.map((o) => `Organic: ${o}`),
            ...report.treatmentGuidance.chemicalOptions.map((c) => `Chemical: ${c}`),
            `Application Timing: ${report.treatmentGuidance.applicationTiming}`,
          ],
        },
        { heading: 'Safe Handling Precautions', lines: report.handlingPrecautions },
        { heading: 'Preventive Measures', lines: report.preventiveMeasures },
        { heading: 'Recovery & Monitoring', lines: report.recoveryMonitoring },
      ],
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DDE5D9] pb-5">
        <div>
          <p className="text-sm font-medium text-[#15803D]">AI Vision Plant Pathology</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
            AI Crop Disease Doctor
          </h1>
          <p className="mt-1 text-sm text-[#4B5E52]">
            Upload a clear, sunlit photograph of the affected crop leaf for live AI inspection and
            treatment guidance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Upload & Parameters Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-5">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFile(file);
            }}
            className={`relative rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
              isDragging
                ? 'border-[#15803D] bg-[#EEF6F0]'
                : 'border-[#CBD6C6] bg-[#F7F8F5] hover:border-[#15803D]/60'
            }`}
          >
            {imageDataUrl ? (
              <div className="space-y-3">
                <div className="overflow-hidden rounded-lg border border-[#DDE5D9] bg-white max-h-64 flex items-center justify-center">
                  <img
                    src={imageDataUrl}
                    alt="Uploaded crop leaf preview"
                    className="max-h-64 w-full object-contain"
                  />
                </div>
                <p className="text-xs text-[#4B5E52] truncate">{fileName || 'Leaf photo ready'}</p>
                <div className="flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg border border-[#CBD6C6] bg-white px-3 py-1.5 text-xs font-semibold text-[#142018] hover:bg-[#EEF2EB] cursor-pointer"
                  >
                    Replace Photo
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-6">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF2EB] text-[#14532D]">
                  <Upload className="h-6 w-6" />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#142018]">
                  Drop crop leaf photo here
                </p>
                <p className="mt-1 text-xs text-[#5D7064]">
                  Supports JPEG, PNG, WebP up to 8 MB · Capture in bright daylight
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534] cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Image</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD6C6] bg-white px-4 py-2 text-xs font-semibold text-[#142018] hover:bg-[#EEF2EB] cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    <span>Capture Photo</span>
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              capture="environment"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-[#334338] mb-1">
                Crop Name (Optional)
              </label>
              <input
                type="text"
                value={cropHint}
                onChange={(e) => setCropHint(e.target.value)}
                placeholder="e.g., Paddy, Cotton, Tomato"
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>
            <div>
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
            type="button"
            disabled={loading || !imageDataUrl}
            onClick={handleAnalyze}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Analyzing Leaf Image...</span>
              </>
            ) : (
              <>
                <Microscope className="h-4 w-4" />
                <span>Run AI Disease Diagnosis</span>
              </>
            )}
          </button>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-700" />
              <div>
                <p className="font-semibold">Detection Service Error</p>
                <p className="mt-0.5 text-xs text-red-800 leading-relaxed">{error}</p>
              </div>
            </div>
          )}
        </div>

        {/* Diagnosis Output Panel */}
        <div className="lg:col-span-7 space-y-6">
          {!result && !loading && (
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF2EB] text-[#14532D]">
                <Sprout className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#142018]">
                Real-Time AI Pathology Ready
              </h2>
              <p className="mt-1.5 text-sm text-[#5D7064] max-w-md mx-auto leading-relaxed">
                Upload a leaf photograph on the left to inspect visible lesions, identify fungal,
                bacterial, or pest issues, and receive actionable field treatment steps.
              </p>
            </div>
          )}

          {loading && (
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-8 space-y-4">
              <div className="h-6 w-1/2 rounded bg-[#EEF2EB] animate-pulse" />
              <div className="h-4 w-1/3 rounded bg-[#EEF2EB] animate-pulse" />
              <div className="h-24 w-full rounded bg-[#F7F8F5] animate-pulse" />
              <div className="h-24 w-full rounded bg-[#F7F8F5] animate-pulse" />
            </div>
          )}

          {result && (
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#EDF1EB] pb-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5D7064]">
                    <span>Crop: {result.cropName}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Status:{' '}
                      <strong
                        className={
                          result.isHealthy ? 'text-[#15803D]' : 'text-[#B45309]'
                        }
                      >
                        {result.isHealthy ? 'Healthy' : `${result.severity} Severity`}
                      </strong>
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#142018]">
                    {result.diseaseName}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleSaveToRecords}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-3 py-2 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{savedNotice ? 'Saved' : 'Save Report'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(result)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#166534] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>

              {/* Confidence Meter */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-[#334338]">AI Classification Confidence</span>
                  <span className="font-mono-nums font-bold text-[#14532D]">
                    {Math.round(result.confidenceScore)}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EEF2EB]">
                  <div
                    className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.max(0, result.confidenceScore))}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-[#142018] mb-2">Visible Symptoms</h3>
                  <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                    {result.visibleSymptoms.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#142018] mb-2">Possible Causes</h3>
                  <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                    {result.possibleCauses.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#EDF1EB] pt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-[#14532D] mb-2">
                    Organic &amp; Cultural Control
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                    {result.treatmentGuidance.organicOptions.map((o, idx) => (
                      <li key={idx}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#142018] mb-2">
                    Recommended Chemical Treatment
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                    {result.treatmentGuidance.chemicalOptions.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-[#5D7064]">
                    Timing: {result.treatmentGuidance.applicationTiming}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                  <ShieldAlert className="h-4 w-4 text-amber-700" />
                  <span>Safe Handling Precautions</span>
                </div>
                <ul className="mt-2 space-y-1 text-xs sm:text-sm text-amber-900 list-disc pl-5">
                  {result.handlingPrecautions.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#EDF1EB] pt-5">
                <div>
                  <h3 className="text-sm font-bold text-[#142018] mb-2">Preventive Measures</h3>
                  <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                    {result.preventiveMeasures.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#142018] mb-2">
                    Recovery &amp; Monitoring Plan
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#415346] list-disc pl-5">
                    {result.recoveryMonitoring.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs text-[#5D7064] border-t border-[#EDF1EB] pt-4">
                Local Agronomy Note: {result.localAdvisory}
              </p>
            </div>
          )}

          {/* Previously Saved Disease Reports */}
          {savedReports.length > 0 && (
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <History className="h-4 w-4 text-[#14532D]" />
                <h3 className="font-display text-base font-bold text-[#142018]">
                  Saved Disease Detection History (Offline Available)
                </h3>
              </div>
              <div className="divide-y divide-[#EDF1EB]">
                {savedReports.map((rep, idx) => (
                  <div
                    key={rep.id || idx}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#142018]">
                        {rep.cropName} — {rep.diseaseName}
                      </p>
                      <p className="text-xs text-[#5D7064]">
                        Confidence: <span className="font-mono-nums">{Math.round(rep.confidenceScore)}%</span>
                        <span aria-hidden="true"> · </span>
                        {rep.createdAt ? new Date(rep.createdAt).toLocaleDateString('en-IN') : 'Saved'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setResult(rep)}
                        className="rounded-lg border border-[#CBD6C6] px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(rep)}
                        className="rounded-lg border border-[#CBD6C6] px-3 py-1.5 text-xs font-semibold text-[#334338] hover:bg-[#F7F8F5] cursor-pointer"
                      >
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
