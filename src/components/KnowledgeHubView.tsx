import { Bookmark, BookmarkCheck, BookOpen, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { KNOWLEDGE_HUB_ARTICLES } from '../data/indianAgriculture';

interface KnowledgeHubViewProps {
  offlineGuideIds: string[];
  onToggleOfflineGuide: (id: string) => void;
}

const CATEGORIES = [
  'All',
  'Crop Cultivation',
  'Govt Schemes',
  'Fertilizer Management',
  'Pest Management',
  'Organic Farming',
  'Seasonal Calendar',
] as const;

export function KnowledgeHubView({
  offlineGuideIds,
  onToggleOfflineGuide,
}: KnowledgeHubViewProps) {
  const [category, setCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [onlyOffline, setOnlyOffline] = useState(false);

  const filtered = useMemo(() => {
    return KNOWLEDGE_HUB_ARTICLES.filter((art) => {
      if (onlyOffline && !offlineGuideIds.includes(art.id)) return false;
      if (category !== 'All' && art.category !== category) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          art.title.toLowerCase().includes(q) ||
          art.summary.toLowerCase().includes(q) ||
          art.stateScope.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, search, onlyOffline, offlineGuideIds]);

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DDE5D9] pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#15803D]">
            ICAR Practices · Central &amp; State Schemes
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
            Indian Agriculture Knowledge Hub
          </h1>
          <p className="mt-1 text-sm text-[#4B5E52]">
            Cultivation guides, PM-KISAN &amp; PMFBY subsidy details, organic farming inputs, and
            offline-saved handbooks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOnlyOffline((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
            onlyOffline
              ? 'border-[#14532D] bg-[#14532D] text-white'
              : 'border-[#CBD6C6] bg-white text-[#142018] hover:bg-[#EEF2EB]'
          }`}
        >
          <BookmarkCheck className="h-4 w-4" />
          <span>Saved Offline ({offlineGuideIds.length})</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-[#6E8274]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search schemes, wheat, paddy, PMFBY, drip subsidy..."
            className="w-full rounded-lg border border-[#CBD6C6] bg-white pl-10 pr-4 py-2 text-sm focus:border-[#15803D] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-[#14532D] text-white'
                  : 'border border-[#DDE5D9] bg-white text-[#334338] hover:bg-[#EEF2EB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((art) => {
          const isSaved = offlineGuideIds.includes(art.id);
          return (
            <article
              key={art.id}
              className="rounded-2xl border border-[#DDE5D9] bg-white p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs text-[#5D7064]">
                    <span className="font-semibold text-[#15803D]">{art.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{art.stateScope}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{art.season}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleOfflineGuide(art.id)}
                    aria-label={isSaved ? 'Remove from offline guides' : 'Save for offline access'}
                    className={`rounded-lg border p-2 transition-colors cursor-pointer shrink-0 ${
                      isSaved
                        ? 'border-[#15803D] bg-[#EEF6F0] text-[#14532D]'
                        : 'border-[#DDE5D9] text-[#5D7064] hover:bg-[#F7F8F5]'
                    }`}
                  >
                    {isSaved ? (
                      <BookmarkCheck className="h-4 w-4" />
                    ) : (
                      <Bookmark className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <h2 className="font-display text-lg font-bold text-[#142018]">{art.title}</h2>
                <p className="text-sm text-[#415346] leading-relaxed">{art.summary}</p>

                <div className="pt-2">
                  <p className="text-xs font-bold text-[#142018] mb-1.5">Key Guidelines</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#415346] list-disc pl-4">
                    {art.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#14532D] mb-1.5">Farmer Action Steps</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#334338] list-disc pl-4">
                    {art.actionableSteps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EDF1EB] flex items-center justify-between text-xs text-[#5D7064]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-[#15803D]" />
                  {art.officialReference}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
