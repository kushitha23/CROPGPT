import {
  AlertTriangle,
  IndianRupee,
  Loader2,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { MandiPriceRecord } from '../data/indianAgriculture';
import type { FarmerProfile } from '../types/cropgpt';

interface MarketPricesViewProps {
  farmerProfile: FarmerProfile | null;
}

interface AiMarketForecast {
  isForecast: boolean;
  outlookDirection: string;
  summary: string;
  sellingStrategy: string;
  keyDrivers: string[];
}

export function MarketPricesView({ farmerProfile }: MarketPricesViewProps) {
  const [records, setRecords] = useState<MandiPriceRecord[]>([]);
  const [disclaimer, setDisclaimer] = useState('');
  const [sourceLabel, setSourceLabel] = useState('');
  const [selectedState, setSelectedState] = useState('All');
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [selectedMandiId, setSelectedMandiId] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const [forecastLoading, setForecastLoading] = useState(false);
  const [forecastError, setForecastError] = useState('');
  const [forecast, setForecast] = useState<AiMarketForecast | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/mandi-prices')
      .then((r) => r.json())
      .then((data) => {
        setRecords(data.records || []);
        setDisclaimer(data.disclaimer || '');
        setSourceLabel(data.dataSourceType || '');
        if (data.records?.length) {
          const matched = farmerProfile
            ? data.records.find(
                (r: MandiPriceRecord) =>
                  r.state.toLowerCase() === farmerProfile.state.toLowerCase(),
              )
            : null;
          setSelectedMandiId(matched?.id || data.records[0].id);
        }
      })
      .finally(() => setLoading(false));
  }, [farmerProfile]);

  const states = useMemo(
    () => ['All', ...Array.from(new Set(records.map((r) => r.state)))],
    [records],
  );
  const crops = useMemo(
    () => ['All', ...Array.from(new Set(records.map((r) => r.crop)))],
    [records],
  );

  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (selectedState !== 'All' && r.state !== selectedState) return false;
      if (selectedCrop !== 'All' && r.crop !== selectedCrop) return false;
      return true;
    });
  }, [records, selectedState, selectedCrop]);

  const activeRecord =
    filtered.find((r) => r.id === selectedMandiId) ?? filtered[0] ?? null;

  const handleGenerateForecast = async () => {
    if (!activeRecord) return;
    setForecastLoading(true);
    setForecastError('');
    try {
      const res = await fetch('/api/ai/market-forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop: activeRecord.crop,
          state: activeRecord.state,
          currentModalPrice: activeRecord.modalPrice,
          msp: activeRecord.msp2025_26,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setForecastError(data.error || 'AI Market Outlook is unavailable.');
        return;
      }
      setForecast(data);
    } catch {
      setForecastError('Network error while generating market outlook.');
    } finally {
      setForecastLoading(false);
    }
  };

  // Trend chart scaling
  const trendPrices = activeRecord?.trend6Months.map((t) => t.modalPrice) ?? [2000];
  const mspVal = activeRecord?.msp2025_26 ?? null;
  const maxChart = Math.max(...trendPrices, mspVal ?? 0) * 1.06;
  const minChart = Math.min(...trendPrices, mspVal ?? trendPrices[0]) * 0.94;
  const chartSpan = Math.max(100, maxChart - minChart);

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DDE5D9] pb-5">
        <p className="text-sm font-medium text-[#15803D]">{sourceLabel || 'Mandi & MSP Intelligence'}</p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
          Crop Market Price &amp; MSP Intelligence
        </h1>
        <p className="mt-1 text-sm text-[#4B5E52]">{disclaimer}</p>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
        <div>
          <label className="block text-xs font-medium text-[#334338] mb-1">Filter by State</label>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
          >
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-[#334338] mb-1">Filter by Crop</label>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
          >
            {crops.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="text-xs text-[#5D7064]">
          Showing <strong className="font-mono-nums text-[#142018]">{filtered.length}</strong>{' '}
          verified APMC mandi markets · Rates in INR / Quintal (100 kg)
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#DDE5D9] bg-white p-10 text-center text-sm text-[#5D7064]">
          Loading verified mandi rates...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Mandi Table */}
          <div className="lg:col-span-7 rounded-2xl border border-[#DDE5D9] bg-white overflow-hidden">
            <div className="px-5 py-4 border-b border-[#EDF1EB] flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#142018]">
                Reference Mandi Rates vs. GoI MSP (2025-26)
              </h2>
              <span className="text-xs text-[#5D7064]">Click row for trend</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F7F8F5] text-[#415346] border-b border-[#DDE5D9]">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Crop &amp; Mandi</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Modal (₹/q)</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Range (₹/q)</th>
                    <th className="px-4 py-2.5 font-semibold text-right">GoI MSP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF1EB]">
                  {filtered.map((row) => {
                    const isSelected = activeRecord?.id === row.id;
                    const aboveMsp = row.msp2025_26 ? row.modalPrice >= row.msp2025_26 : null;
                    return (
                      <tr
                        key={row.id}
                        onClick={() => {
                          setSelectedMandiId(row.id);
                          setForecast(null);
                        }}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#EEF6F0]' : 'hover:bg-[#F7F8F5]'
                        }`}
                      >
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[#142018]">{row.crop}</p>
                          <p className="text-xs text-[#5D7064]">
                            {row.mandiName} · {row.district}, {row.state}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-right font-mono-nums font-bold text-[#142018]">
                          ₹{row.modalPrice.toLocaleString('en-IN')}
                        </td>
                        <td className="px-4 py-3 text-right font-mono-nums text-xs text-[#4B5E52]">
                          {row.minPrice.toLocaleString('en-IN')}–{row.maxPrice.toLocaleString('en-IN')}
                        </td>
                        <td className="px-4 py-3 text-right font-mono-nums">
                          {row.msp2025_26 ? (
                            <span className={aboveMsp ? 'text-[#15803D] font-semibold' : 'text-[#B45309] font-semibold'}>
                              ₹{row.msp2025_26.toLocaleString('en-IN')}
                            </span>
                          ) : (
                            <span className="text-xs text-[#6E8274]">Market-Driven</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel: Selected Mandi Trend + Separate AI Forecast */}
          <div className="lg:col-span-5 space-y-5">
            {activeRecord && (
              <div className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-[#EDF1EB] pb-4">
                  <div>
                    <p className="text-xs text-[#5D7064]">
                      Actual Reference Trend · {activeRecord.mandiName}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#142018]">
                      {activeRecord.crop} ({activeRecord.variety})
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#5D7064]">Arrivals</p>
                    <p className="font-mono-nums text-sm font-bold text-[#142018]">
                      {activeRecord.arrivalsTonnes} T
                    </p>
                  </div>
                </div>

                {/* 6-Month SVG Trend Chart */}
                <div>
                  <svg viewBox="0 0 360 150" className="w-full h-36">
                    {[0, 1, 2].map((g) => (
                      <line
                        key={g}
                        x1="28"
                        x2="345"
                        y1={20 + g * 45}
                        y2={20 + g * 45}
                        stroke="#E5ECE2"
                        strokeDasharray="3 3"
                      />
                    ))}

                    {mspVal && (
                      <>
                        <line
                          x1="28"
                          x2="345"
                          y1={120 - ((mspVal - minChart) / chartSpan) * 95}
                          y2={120 - ((mspVal - minChart) / chartSpan) * 95}
                          stroke="#B45309"
                          strokeWidth="1.5"
                          strokeDasharray="5 4"
                        />
                        <text
                          x="342"
                          y={116 - ((mspVal - minChart) / chartSpan) * 95}
                          textAnchor="end"
                          className="fill-[#B45309] text-[9px] font-semibold"
                        >
                          MSP ₹{mspVal}
                        </text>
                      </>
                    )}

                    <polyline
                      fill="none"
                      stroke="#15803D"
                      strokeWidth="2.5"
                      points={activeRecord.trend6Months
                        .map((pt, idx) => {
                          const x = 42 + idx * 58;
                          const y = 120 - ((pt.modalPrice - minChart) / chartSpan) * 95;
                          return `${x},${y}`;
                        })
                        .join(' ')}
                    />

                    {activeRecord.trend6Months.map((pt, idx) => {
                      const x = 42 + idx * 58;
                      const y = 120 - ((pt.modalPrice - minChart) / chartSpan) * 95;
                      return (
                        <g key={pt.month}>
                          <circle cx={x} cy={y} r={4} fill="#14532D" />
                          <text
                            x={x}
                            y={y - 8}
                            textAnchor="middle"
                            className="fill-[#142018] text-[9px] font-semibold"
                          >
                            {pt.modalPrice}
                          </text>
                          <text
                            x={x}
                            y={140}
                            textAnchor="middle"
                            className="fill-[#5D7064] text-[10px]"
                          >
                            {pt.month}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="border-t border-[#EDF1EB] pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#142018]">
                        AI Market Outlook (Forecast Only)
                      </p>
                      <p className="text-[11px] text-[#5D7064]">
                        Advisory projection — clearly separate from verified mandi prices above
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleGenerateForecast}
                      disabled={forecastLoading}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#166534] disabled:opacity-50 cursor-pointer shrink-0"
                    >
                      {forecastLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <TrendingUp className="h-3.5 w-3.5" />
                      )}
                      <span>Get AI Outlook</span>
                    </button>
                  </div>

                  {forecastError && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-center gap-2">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      <span>{forecastError}</span>
                    </div>
                  )}

                  {forecast && (
                    <div className="rounded-xl border border-[#CBD6C6] bg-[#F7F8F5] p-4 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#14532D]">
                          AI Forecast Direction: {forecast.outlookDirection}
                        </span>
                        <span className="text-[11px] text-[#5D7064]">Non-guaranteed</span>
                      </div>
                      <p className="text-[#334338] leading-relaxed">{forecast.summary}</p>
                      <p className="text-[#142018]">
                        <strong>Strategy:</strong> {forecast.sellingStrategy}
                      </p>
                      <ul className="list-disc pl-4 text-[#4B5E52] space-y-0.5">
                        {forecast.keyDrivers.map((d, idx) => (
                          <li key={idx}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-[#DDE5D9] bg-[#EEF2EB]/70 p-5 text-xs text-[#334338] space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-[#142018]">
                <IndianRupee className="h-4 w-4 text-[#15803D]" />
                <span>e-NAM &amp; Warehouse Receipt Tip</span>
              </div>
              <p className="leading-relaxed">
                If local mandi rates dip below GoI MSP during peak harvest arrivals, farmers can
                store graded grain in WDRA-registered warehouses and pledge e-NWR receipts at 7%
                interest subvention to sell later when prices stabilize.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
