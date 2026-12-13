import { useEffect, useRef, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { CropChatView } from './components/CropChatView';
import { CropDoctorView } from './components/CropDoctorView';
import { CropRecommendationView } from './components/CropRecommendationView';
import { FarmerDashboardView } from './components/FarmerDashboardView';
import { FarmerProfileView } from './components/FarmerProfileView';
import { FarmOperationsView } from './components/FarmOperationsView';
import { IrrigationAssistantView } from './components/IrrigationAssistantView';
import { KnowledgeHubView } from './components/KnowledgeHubView';
import { LandingPage } from './components/LandingPage';
import { MarketPricesView } from './components/MarketPricesView';
import { Navbar } from './components/Navbar';
import { SoilAnalysisView } from './components/SoilAnalysisView';
import { WeatherIntelligenceView } from './components/WeatherIntelligenceView';
import { WorkspaceShell } from './components/WorkspaceShell';
import { storage } from './lib/storage';
import type {
  AppSection,
  CalendarTask,
  CommunityPost,
  CropPlot,
  CropRecommendationResponse,
  DiseaseAnalysisResult,
  FarmExpense,
  FarmerProfile,
  SoilAnalysisResponse,
  SupportedLanguage,
} from './types/cropgpt';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('landing');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [farmerProfile, setFarmerProfile] = useState<FarmerProfile | null>(() =>
    storage.getProfile(),
  );
  const [language, setLanguage] = useState<SupportedLanguage>(
    () => storage.getProfile()?.preferredLanguage || storage.getLanguage(),
  );
  const [diseaseReports, setDiseaseReports] = useState<DiseaseAnalysisResult[]>(() =>
    storage.getDiseaseReports(),
  );
  const [cropRecommendations, setCropRecommendations] = useState<CropRecommendationResponse[]>(
    () => storage.getCropRecommendations(),
  );
  const [soilReports, setSoilReports] = useState<SoilAnalysisResponse[]>(() =>
    storage.getSoilReports(),
  );
  const [calendarTasks, setCalendarTasks] = useState<CalendarTask[]>(() =>
    storage.getCalendarTasks(),
  );
  const [cropPlots, setCropPlots] = useState<CropPlot[]>(() => storage.getCropPlots());
  const [expenses, setExpenses] = useState<FarmExpense[]>(() => storage.getExpenses());
  const [offlineGuideIds, setOfflineGuideIds] = useState<string[]>(() =>
    storage.getOfflineGuideIds(),
  );
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(() =>
    storage.getCommunityPosts(),
  );

  const aboutRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  const handleChangeLanguage = (nextLang: SupportedLanguage) => {
    setLanguage(nextLang);
    storage.saveLanguage(nextLang);
    if (farmerProfile) {
      const updated = { ...farmerProfile, preferredLanguage: nextLang };
      setFarmerProfile(updated);
      storage.saveProfile(updated);
    }
  };

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
  };

  const handleScrollAbout = () => {
    if (activeSection !== 'landing') {
      setActiveSection('landing');
      setTimeout(() => {
        aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAuthenticated = (profile: FarmerProfile) => {
    storage.saveProfile(profile);
    setFarmerProfile(profile);
    setLanguage(profile.preferredLanguage);
    storage.saveLanguage(profile.preferredLanguage);
    setActiveSection('dashboard');
  };

  const handleSaveProfile = (profile: FarmerProfile) => {
    storage.saveProfile(profile);
    setFarmerProfile(profile);
    setLanguage(profile.preferredLanguage);
    storage.saveLanguage(profile.preferredLanguage);
  };

  const handleSignOut = () => {
    storage.saveProfile(null);
    setFarmerProfile(null);
    setActiveSection('landing');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#142018]">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onScrollAbout={handleScrollAbout}
        farmerProfile={farmerProfile}
        onOpenAuth={() => setAuthModalOpen(true)}
        language={language}
        onChangeLanguage={handleChangeLanguage}
      />

      <div className="flex-1">
        {activeSection === 'landing' ? (
          <LandingPage
            onNavigate={handleNavigate}
            onOpenAuth={() => setAuthModalOpen(true)}
            aboutRef={aboutRef}
            language={language}
          />
        ) : (
          <WorkspaceShell
            activeSection={activeSection}
            onNavigate={handleNavigate}
            farmerProfile={farmerProfile}
            language={language}
            onChangeLanguage={handleChangeLanguage}
          >
            {activeSection === 'dashboard' && (
              <FarmerDashboardView
                farmerProfile={farmerProfile}
                diseaseReports={diseaseReports}
                cropRecommendations={cropRecommendations}
                soilReports={soilReports}
                cropPlots={cropPlots}
                calendarTasks={calendarTasks}
                onNavigate={handleNavigate}
                onOpenAuth={() => setAuthModalOpen(true)}
                language={language}
              />
            )}

            {activeSection === 'crop-doctor' && (
              <CropDoctorView
                farmerProfile={farmerProfile}
                savedReports={diseaseReports}
                defaultLanguage={language}
                onSaveReport={(rep) => {
                  const next = storage.saveDiseaseReport(rep);
                  setDiseaseReports(next);
                }}
              />
            )}

            {activeSection === 'crop-recommend' && (
              <CropRecommendationView
                farmerProfile={farmerProfile}
                savedRecs={cropRecommendations}
                defaultLanguage={language}
                onSaveRec={(rec) => {
                  const next = storage.saveCropRecommendation(rec);
                  setCropRecommendations(next);
                }}
              />
            )}

            {activeSection === 'soil-analysis' && (
              <SoilAnalysisView
                farmerProfile={farmerProfile}
                savedSoilReports={soilReports}
                defaultLanguage={language}
                onSaveSoilReport={(rep) => {
                  const next = storage.saveSoilReport(rep);
                  setSoilReports(next);
                }}
              />
            )}

            {activeSection === 'irrigation' && (
              <IrrigationAssistantView
                farmerProfile={farmerProfile}
                defaultLanguage={language}
                onSavePlan={(plan) => storage.saveIrrigationPlan(plan)}
              />
            )}

            {activeSection === 'weather' && (
              <WeatherIntelligenceView farmerProfile={farmerProfile} />
            )}

            {activeSection === 'chat' && (
              <CropChatView
                farmerProfile={farmerProfile}
                defaultLanguage={language}
                onChangeLanguage={handleChangeLanguage}
              />
            )}

            {activeSection === 'market' && <MarketPricesView farmerProfile={farmerProfile} />}

            {activeSection === 'knowledge' && (
              <KnowledgeHubView
                offlineGuideIds={offlineGuideIds}
                onToggleOfflineGuide={(id) => {
                  const next = offlineGuideIds.includes(id)
                    ? offlineGuideIds.filter((x) => x !== id)
                    : [...offlineGuideIds, id];
                  setOfflineGuideIds(next);
                  storage.saveOfflineGuideIds(next);
                }}
              />
            )}

            {activeSection === 'operations' && (
              <FarmOperationsView
                farmerProfile={farmerProfile}
                tasks={calendarTasks}
                onUpdateTasks={(next) => {
                  setCalendarTasks(next);
                  storage.saveCalendarTasks(next);
                }}
                plots={cropPlots}
                onUpdatePlots={(next) => {
                  setCropPlots(next);
                  storage.saveCropPlots(next);
                }}
                expenses={expenses}
                onUpdateExpenses={(next) => {
                  setExpenses(next);
                  storage.saveExpenses(next);
                }}
                posts={communityPosts}
                onUpdatePosts={(next) => {
                  setCommunityPosts(next);
                  storage.saveCommunityPosts(next);
                }}
              />
            )}

            {activeSection === 'profile' && (
              <FarmerProfileView
                farmerProfile={farmerProfile}
                diseaseReports={diseaseReports}
                cropRecommendations={cropRecommendations}
                onSaveProfile={handleSaveProfile}
                onSignOut={handleSignOut}
                onOpenAuth={() => setAuthModalOpen(true)}
              />
            )}
          </WorkspaceShell>
        )}
      </div>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DDE5D9] bg-white py-8 no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5D7064]">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/image_9fe87197.png"
              alt="CropGPT"
              className="h-8 w-auto object-contain mix-blend-multiply"
            />
            <span>© {new Date().getFullYear()} CropGPT</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('knowledge')}
              className="hover:text-[#14532D] cursor-pointer"
            >
              Govt Schemes &amp; Guides
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('weather')}
              className="hover:text-[#14532D] cursor-pointer"
            >
              Live Weather
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('market')}
              className="hover:text-[#14532D] cursor-pointer"
            >
              Mandi &amp; MSP
            </button>
          </div>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />
    </div>
  );
}
