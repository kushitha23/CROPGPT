import { Languages, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { LANGUAGE_OPTIONS } from '../data/indianAgriculture';
import { getTranslations } from '../lib/i18n';
import type { AppSection, FarmerProfile, SupportedLanguage } from '../types/cropgpt';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  onScrollAbout: () => void;
  farmerProfile: FarmerProfile | null;
  onOpenAuth: () => void;
  language: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onScrollAbout,
  farmerProfile,
  onOpenAuth,
  language,
  onChangeLanguage,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getTranslations(language);

  const navItems: Array<{ label: string; section: AppSection; isAbout?: boolean }> = [
    { label: t.nav.home, section: 'landing' },
    { label: t.nav.aiTools, section: 'dashboard' },
    { label: t.nav.cropDoctor, section: 'crop-doctor' },
    { label: t.nav.cropAdvisor, section: 'crop-recommend' },
    { label: t.nav.weather, section: 'weather' },
    { label: t.nav.marketPrices, section: 'market' },
    { label: t.nav.about, section: 'landing', isAbout: true },
  ];

  const handleLinkClick = (item: { label: string; section: AppSection; isAbout?: boolean }) => {
    setMobileOpen(false);
    if (item.isAbout) {
      onScrollAbout();
      return;
    }
    onNavigate(item.section);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE5D9] bg-white/95 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex items-center text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-lg py-0.5 cursor-pointer"
        >
          <img
            src="/assets/aistudio/image_9fe87197.png"
            alt="CropGPT — Smarter Farming. Better Harvests."
            className="h-11 sm:h-12 w-auto object-contain mix-blend-multiply"
          />
        </button>

        {/* Nav Links Zone */}
        <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-[#415346]">
          {navItems.map((item) => {
            const isActive = !item.isAbout && activeSection === item.section;
            return (
              <button
                key={item.section + (item.isAbout ? '-about' : '')}
                type="button"
                onClick={() => handleLinkClick(item)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded ${
                  isActive ? 'text-[#14532D] font-semibold' : 'hover:text-[#14532D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[19px] h-0.5 bg-[#15803D]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Primary Action & Language Zone */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-2.5 py-1.5">
            <Languages className="h-3.5 w-3.5 text-[#14532D] shrink-0" />
            <select
              aria-label="Select Indian language"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
              className="bg-transparent text-xs font-semibold text-[#142018] focus:outline-none cursor-pointer"
            >
              {LANGUAGE_OPTIONS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          {farmerProfile ? (
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.dashboard}
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center rounded-lg bg-[#14532D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.getStarted}
            </button>
          )}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#DDE5D9] bg-white text-[#142018] hover:bg-[#EEF2EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#DDE5D9] bg-white px-4 py-4 space-y-2">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EDF1EB]">
            <span className="text-xs font-semibold text-[#415346] flex items-center gap-1.5">
              <Languages className="h-4 w-4 text-[#14532D]" />
              {t.common.language}
            </span>
            <select
              aria-label="Select Indian language mobile"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
              className="rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-2.5 py-1.5 text-xs font-semibold text-[#142018]"
            >
              {LANGUAGE_OPTIONS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.nativeLabel} ({l.value})
                </option>
              ))}
            </select>
          </div>

          {navItems.map((item) => (
            <button
              key={item.section + (item.isAbout ? '-m-about' : '-m')}
              type="button"
              onClick={() => handleLinkClick(item)}
              className={`block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium ${
                !item.isAbout && activeSection === item.section
                  ? 'bg-[#EEF2EB] text-[#14532D] font-semibold'
                  : 'text-[#334338] hover:bg-[#F7F8F5]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#DDE5D9]">
            {farmerProfile ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('dashboard');
                }}
                className="w-full rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white"
              >
                {t.nav.dashboard} ({farmerProfile.name})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="w-full rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white"
              >
                {t.nav.getStarted}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
