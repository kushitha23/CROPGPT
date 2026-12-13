import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CloudSun,
  Droplets,
  IndianRupee,
  Languages,
  Microscope,
  ShieldCheck,
  Sprout,
  TestTube2,
} from 'lucide-react';
import { getTranslations } from '../lib/i18n';
import type { AppSection, SupportedLanguage } from '../types/cropgpt';

interface LandingPageProps {
  onNavigate: (section: AppSection) => void;
  onOpenAuth: () => void;
  aboutRef: React.RefObject<HTMLElement | null>;
  language: SupportedLanguage;
}

const HERO_IMAGE = '/src/assets/images/hero_indian_farmland_1797176565603.jpg';
const CROP_DOCTOR_IMAGE = '/src/assets/images/crop_doctor_field_1797176566338.jpg';
const RICE_PADDY_IMAGE = '/src/assets/images/indian_rice_paddy_1797176565356.jpg';
const WHEAT_HARVEST_IMAGE = '/src/assets/images/indian_wheat_harvest_1797176565439.jpg';
const COTTON_FIELD_IMAGE = '/src/assets/images/indian_cotton_field_1797176566917.jpg';
const FARMER_PORTRAIT_IMAGE = '/src/assets/images/indian_farmer_portrait_1797176567927.jpg';

export function LandingPage({
  onNavigate,
  onOpenAuth,
  aboutRef,
  language,
}: LandingPageProps) {
  const t = getTranslations(language);

  return (
    <main className="w-full">
      {/* Full-Width Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#0E361E]">
        <img
          src={HERO_IMAGE}
          alt="Sunrise over terraced green Indian paddy fields and irrigation channels"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(10, 42, 22, 0.90) 0%, rgba(16, 58, 32, 0.72) 52%, rgba(10, 42, 22, 0.38) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B7E4C7] mb-4">
              {t.hero.kicker}
            </p>
            <h1
              className="font-display font-bold tracking-tight text-white leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)', textWrap: 'balance' }}
            >
              {t.hero.heading}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#E6EFE8] leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#22C55E] px-6 py-3 text-sm sm:text-base font-semibold text-[#0A2E1A] hover:bg-[#4ADE80] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.exploreTools}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center rounded-lg border border-white/35 bg-white/10 px-6 py-3 text-sm sm:text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.hero.getStarted}
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#D8E9DD]">
              <span className="inline-flex items-center gap-1.5">
                <Sprout className="h-4 w-4 text-[#86EFAC]" />
                {t.hero.trust1}
              </span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Microscope className="h-4 w-4 text-[#86EFAC]" />
                {t.hero.trust2}
              </span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#86EFAC]" />
                {t.hero.trust3}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01: Core Capabilities Photographic Bento Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#15803D]">{t.landing.sec1Kicker}</p>
            <h2
              className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#142018]"
              style={{ textWrap: 'balance' }}
            >
              {t.landing.sec1Title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:text-[#15803D] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{t.landing.openWorkspace}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('crop-doctor')}
            className="lg:col-span-7 group text-left rounded-2xl border border-[#DDE5D9] bg-white overflow-hidden hover:border-[#15803D]/50 transition-colors flex flex-col cursor-pointer"
          >
            <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#E5ECE2]">
              <img
                src={CROP_DOCTOR_IMAGE}
                alt="Indian farmer inspecting crop leaves in morning sunlight"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-xs text-[#BBF7D0]">AI Vision Pathology</p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold">
                    {t.landing.cropDoctorTitle}
                  </h3>
                </div>
                <span className="rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#14532D] shrink-0">
                  {t.landing.scanLeaf}
                </span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <p className="text-sm sm:text-base text-[#415346] leading-relaxed">
                {t.landing.cropDoctorDesc}
              </p>
              <div className="mt-4 pt-4 border-t border-[#EDF1EB] flex items-center gap-3 text-xs text-[#5D7064]">
                <span>JPEG &amp; PNG</span>
                <span aria-hidden="true">·</span>
                <span>Organic &amp; Chemical Options</span>
                <span aria-hidden="true">·</span>
                <span>{t.common.download}</span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('crop-recommend')}
            className="lg:col-span-5 group text-left rounded-2xl border border-[#DDE5D9] bg-white overflow-hidden hover:border-[#15803D]/50 transition-colors flex flex-col cursor-pointer"
          >
            <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#E5ECE2]">
              <img
                src={RICE_PADDY_IMAGE}
                alt="Green Indian rice paddy plantation"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-xs text-[#BBF7D0]">Soil &amp; Season Engine</p>
                  <h3 className="font-display text-xl font-bold">{t.landing.cropAdvisorTitle}</h3>
                </div>
                <span className="rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#14532D] shrink-0">
                  {t.landing.matchCrops}
                </span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <p className="text-sm sm:text-base text-[#415346] leading-relaxed">
                {t.landing.cropAdvisorDesc}
              </p>
              <div className="mt-4 pt-4 border-t border-[#EDF1EB] flex items-center gap-3 text-xs text-[#5D7064]">
                <span>14+ Agro-Climatic States</span>
                <span aria-hidden="true">·</span>
                <span>Kharif / Rabi / Zaid</span>
              </div>
            </div>
          </button>

          <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <button
              type="button"
              onClick={() => onNavigate('soil-analysis')}
              className="text-left rounded-xl border border-[#DDE5D9] bg-white p-5 hover:border-[#15803D]/60 transition-colors cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2EB] text-[#14532D]">
                <TestTube2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#142018]">
                {t.landing.soilTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5E52] leading-relaxed">
                {t.landing.soilDesc}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('irrigation')}
              className="text-left rounded-xl border border-[#DDE5D9] bg-white p-5 hover:border-[#15803D]/60 transition-colors cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2EB] text-[#14532D]">
                <Droplets className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#142018]">
                {t.landing.irrigationTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5E52] leading-relaxed">
                {t.landing.irrigationDesc}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('weather')}
              className="text-left rounded-xl border border-[#DDE5D9] bg-white p-5 hover:border-[#15803D]/60 transition-colors cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2EB] text-[#14532D]">
                <CloudSun className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#142018]">
                {t.landing.weatherTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5E52] leading-relaxed">
                {t.landing.weatherDesc}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('market')}
              className="text-left rounded-xl border border-[#DDE5D9] bg-white p-5 hover:border-[#15803D]/60 transition-colors cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2EB] text-[#14532D]">
                <IndianRupee className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#142018]">
                {t.landing.marketTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5E52] leading-relaxed">
                {t.landing.marketDesc}
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Section 02: Multilingual Assistant */}
      <section className="border-y border-[#DDE5D9] bg-[#EEF2EB]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#15803D]">{t.landing.sec2Kicker}</p>
                <h2
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#142018]"
                  style={{ textWrap: 'balance' }}
                >
                  {t.landing.sec2Title}
                </h2>
                <p className="mt-4 text-base text-[#415346] leading-relaxed">
                  {t.landing.sec2Desc}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#DDE5D9] bg-white p-4">
                    <Languages className="h-5 w-5 text-[#15803D]" />
                    <h3 className="mt-2.5 text-sm font-bold text-[#142018]">
                      10 Indian Languages
                    </h3>
                    <p className="mt-1 text-xs text-[#5D7064] leading-relaxed">
                      हिन्दी · తెలుగు · தமிழ் · ಕನ್ನಡ · മലയാളം · मराठी · ਪੰਜਾਬੀ · বাংলা · ગુજરાતી
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#DDE5D9] bg-white p-4">
                    <BookOpen className="h-5 w-5 text-[#15803D]" />
                    <h3 className="mt-2.5 text-sm font-bold text-[#142018]">
                      {t.sidebar.knowledge}
                    </h3>
                    <p className="mt-1 text-xs text-[#5D7064] leading-relaxed">
                      PM-KISAN, PMFBY insurance, KCC loans, and offline-saved cultivation guides.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('chat')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
                >
                  <span>{t.landing.askAssistant}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('knowledge')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CBD6C6] bg-white px-5 py-2.5 text-sm font-semibold text-[#142018] hover:bg-[#F7F8F5] transition-colors cursor-pointer"
                >
                  <span>{t.landing.browseKnowledge}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative overflow-hidden rounded-2xl border border-[#DDE5D9] min-h-[240px]">
                <img
                  src={WHEAT_HARVEST_IMAGE}
                  alt="Indian wheat farm at sunrise"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-xs text-[#D8E9DD]">Rabi Season · North &amp; Central India</p>
                  <p className="font-display text-sm font-bold">Wheat &amp; Mustard Advisory</p>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-[#DDE5D9] min-h-[240px]">
                <img
                  src={COTTON_FIELD_IMAGE}
                  alt="Indian cotton harvest in black cotton soil"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-xs text-[#D8E9DD]">Kharif Season · Deccan Plateau</p>
                  <p className="font-display text-sm font-bold">Cotton &amp; Soybean IPM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Farmer Outcomes & Operations */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-[#DDE5D9] bg-white p-6 sm:p-10">
          <div className="lg:col-span-4">
            <div className="aspect-square max-w-[280px] mx-auto overflow-hidden rounded-2xl border border-[#DDE5D9]">
              <img
                src={FARMER_PORTRAIT_IMAGE}
                alt="Portrait of a progressive Indian farmer in a sunlit green field"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#15803D]">{t.landing.sec3Kicker}</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#142018]">
              {t.landing.sec3Title}
            </h2>
            <p className="mt-3 text-base text-[#415346] leading-relaxed">
              &ldquo;Having my sowing schedule, live rain alerts for spraying, and exact urea split
              timings in one tool helped me cut wasted sprays and plan my wheat irrigation around
              actual rainfall.&rdquo;
            </p>
            <p className="mt-3 text-sm font-semibold text-[#142018]">
              Harjinder Singh Grewal · Progressive Wheat &amp; Paddy Grower, Ludhiana District
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('operations')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-4 py-2 text-sm font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer"
              >
                <CalendarDays className="h-4 w-4" />
                <span>{t.landing.openCalendar}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: About CropGPT */}
      <section
        ref={aboutRef as React.RefObject<HTMLElement>}
        id="about"
        className="border-t border-[#DDE5D9] bg-[#14532D] text-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-wide text-[#A7F3D0]">
              {t.landing.aboutKicker}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
              {t.landing.aboutTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#D8E9DD] leading-relaxed max-w-2xl">
              {t.landing.aboutDesc}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#14532D] hover:bg-[#EEF2EB] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.landing.createProfile}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
