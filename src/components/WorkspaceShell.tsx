import {
  BookOpen,
  CalendarDays,
  CloudSun,
  Droplets,
  IndianRupee,
  Languages,
  LayoutDashboard,
  MessageSquare,
  Mic,
  Microscope,
  Sprout,
  TestTube2,
  User,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { LANGUAGE_OPTIONS } from '../data/indianAgriculture';
import { getTranslations } from '../lib/i18n';
import type { AppSection, FarmerProfile, SupportedLanguage } from '../types/cropgpt';

interface WorkspaceShellProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  farmerProfile: FarmerProfile | null;
  language: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
  children: ReactNode;
}

export function WorkspaceShell({
  activeSection,
  onNavigate,
  farmerProfile,
  language,
  onChangeLanguage,
  children,
}: WorkspaceShellProps) {
  const [voiceFeedback, setVoiceFeedback] = useState('');
  const [listening, setListening] = useState(false);
  const t = getTranslations(language);

  const WORKSPACE_LINKS: Array<{
    section: AppSection;
    label: string;
    icon: typeof LayoutDashboard;
  }> = [
    { section: 'dashboard', label: t.sidebar.dashboard, icon: LayoutDashboard },
    { section: 'crop-doctor', label: t.sidebar.cropDoctor, icon: Microscope },
    { section: 'crop-recommend', label: t.sidebar.cropAdvisor, icon: Sprout },
    { section: 'soil-analysis', label: t.sidebar.soilAnalysis, icon: TestTube2 },
    { section: 'irrigation', label: t.sidebar.irrigation, icon: Droplets },
    { section: 'weather', label: t.sidebar.weather, icon: CloudSun },
    { section: 'chat', label: t.sidebar.chat, icon: MessageSquare },
    { section: 'market', label: t.sidebar.market, icon: IndianRupee },
    { section: 'knowledge', label: t.sidebar.knowledge, icon: BookOpen },
    { section: 'operations', label: t.sidebar.operations, icon: CalendarDays },
    { section: 'profile', label: t.sidebar.profile, icon: User },
  ];

  const handleVoiceNavigation = () => {
    const SpeechRecognition =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceFeedback('Voice navigation is unavailable in this browser.');
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec = new (SpeechRecognition as any)();
    const matchedLang = LANGUAGE_OPTIONS.find((l) => l.value === language);
    rec.lang = matchedLang?.speechLocale || 'en-IN';
    rec.interimResults = false;

    rec.onstart = () => {
      setListening(true);
      setVoiceFeedback('Say: "Weather", "Doctor", "Soil", "Market", "Chat"...');
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (event: any) => {
      const spoken = String(event.results?.[0]?.[0]?.transcript || '').toLowerCase();
      setVoiceFeedback(`Heard: "${spoken}"`);

      if (spoken.includes('doctor') || spoken.includes('disease') || spoken.includes('leaf')) {
        onNavigate('crop-doctor');
      } else if (spoken.includes('recommend') || spoken.includes('advisor')) {
        onNavigate('crop-recommend');
      } else if (spoken.includes('soil')) {
        onNavigate('soil-analysis');
      } else if (spoken.includes('irrigat') || spoken.includes('water')) {
        onNavigate('irrigation');
      } else if (spoken.includes('weather') || spoken.includes('rain')) {
        onNavigate('weather');
      } else if (spoken.includes('chat') || spoken.includes('assistant')) {
        onNavigate('chat');
      } else if (spoken.includes('market') || spoken.includes('price') || spoken.includes('mandi')) {
        onNavigate('market');
      } else if (spoken.includes('knowledge') || spoken.includes('scheme')) {
        onNavigate('knowledge');
      } else if (spoken.includes('calendar') || spoken.includes('expense')) {
        onNavigate('operations');
      } else if (spoken.includes('profile')) {
        onNavigate('profile');
      } else if (spoken.includes('dashboard') || spoken.includes('home')) {
        onNavigate('dashboard');
      }
    };
    rec.onerror = () => {
      setListening(false);
      setVoiceFeedback('Could not recognize voice command.');
    };
    rec.onend = () => {
      setListening(false);
    };
    rec.start();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 space-y-4 no-print">
          <div className="rounded-2xl border border-[#DDE5D9] bg-white p-3 space-y-1">
            <div className="px-3 py-2 border-b border-[#EDF1EB] mb-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#142018] truncate">
                  {farmerProfile ? farmerProfile.name : t.sidebar.workspace}
                </p>
                <p className="text-[11px] text-[#5D7064] truncate">
                  {farmerProfile
                    ? `${farmerProfile.district}, ${farmerProfile.state}`
                    : 'Ludhiana, Punjab'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleVoiceNavigation}
                title="Voice Navigation"
                className={`h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer ${
                  listening
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-[#CBD6C6] bg-[#F7F8F5] text-[#14532D] hover:bg-[#EEF2EB]'
                }`}
              >
                <Mic className="h-4 w-4" />
              </button>
            </div>

            <div className="px-2 pb-2 mb-1 border-b border-[#EDF1EB] flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[#5D7064] flex items-center gap-1">
                <Languages className="h-3.5 w-3.5 text-[#14532D]" />
                {t.common.language}
              </span>
              <select
                aria-label="Workspace language"
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
                className="rounded border border-[#CBD6C6] bg-[#F7F8F5] px-2 py-1 text-xs font-semibold text-[#142018]"
              >
                {LANGUAGE_OPTIONS.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            {voiceFeedback && (
              <p className="px-3 pb-2 text-[11px] text-[#15803D]">{voiceFeedback}</p>
            )}

            <div className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
              {WORKSPACE_LINKS.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.section;
                return (
                  <button
                    key={item.section}
                    type="button"
                    onClick={() => onNavigate(item.section)}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white font-semibold'
                        : 'text-[#334338] hover:bg-[#EEF2EB]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9 min-w-0">{children}</section>
      </div>
    </div>
  );
}
