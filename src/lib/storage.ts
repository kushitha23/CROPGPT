import type {
  CalendarTask,
  CommunityPost,
  CropPlot,
  CropRecommendationResponse,
  DiseaseAnalysisResult,
  FarmExpense,
  FarmerProfile,
  IrrigationPlanResponse,
  SoilAnalysisResponse,
  SupportedLanguage,
} from '../types/cropgpt';

const KEYS = {
  PROFILE: 'cropgpt_farmer_profile_v1',
  LANGUAGE: 'cropgpt_language_v1',
  DISEASE_REPORTS: 'cropgpt_disease_reports_v1',
  CROP_RECS: 'cropgpt_crop_recommendations_v1',
  SOIL_REPORTS: 'cropgpt_soil_reports_v1',
  IRRIGATION_PLANS: 'cropgpt_irrigation_plans_v1',
  CALENDAR_TASKS: 'cropgpt_calendar_tasks_v1',
  CROP_PLOTS: 'cropgpt_crop_plots_v1',
  EXPENSES: 'cropgpt_expenses_v1',
  OFFLINE_GUIDES: 'cropgpt_offline_guides_v1',
  COMMUNITY_POSTS: 'cropgpt_community_posts_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('Local storage write skipped:', err);
  }
}

export const DEFAULT_DEMO_PROFILE: FarmerProfile = {
  id: 'farmer-demo-1',
  name: 'Rajinder Singh',
  mobile: '9876543210',
  village: 'Jagraon',
  state: 'Punjab',
  district: 'Ludhiana',
  farmSizeAcres: 5.5,
  soilType: 'Alluvial Soil',
  irrigationSource: 'Canal Irrigation',
  primaryCrop: 'Wheat',
  currentSeason: 'Rabi',
  preferredLanguage: 'English',
  verifiedAt: new Date().toISOString(),
};

export const INITIAL_CALENDAR_TASKS: CalendarTask[] = [
  {
    id: 't1',
    title: 'First Crown Root Initiation (CRI) Irrigation',
    crop: 'Wheat',
    dueDate: '2026-12-16',
    category: 'Irrigation',
    completed: false,
    notes: '21 days after sowing — critical for tiller formation. Apply light 50 mm irrigation.',
  },
  {
    id: 't2',
    title: 'Split Nitrogen Top-Dressing (Urea 35 kg/acre)',
    crop: 'Wheat',
    dueDate: '2026-12-18',
    category: 'Fertilizer',
    completed: false,
    notes: 'Broadcast Neem-coated Urea after CRI irrigation settles.',
  },
  {
    id: 't3',
    title: 'Yellow Rust & Aphid Field Perimeter Inspection',
    crop: 'Wheat',
    dueDate: '2026-12-22',
    category: 'Pest Check',
    completed: false,
    notes: 'Inspect lower shaded leaves near field bunds during morning hours.',
  },
];

export const INITIAL_PLOTS: CropPlot[] = [
  {
    id: 'p1',
    cropName: 'Wheat',
    variety: 'HD-3086 (Pusa Gautami)',
    acreage: 3.5,
    sowingDate: '2026-11-18',
    expectedHarvestDate: '2027-04-08',
    currentStage: 'Vegetative',
    healthStatus: 'Healthy',
    notes: 'Sown with Happy Seeder; uniform germination achieved.',
  },
  {
    id: 'p2',
    cropName: 'Mustard',
    variety: 'RH-749',
    acreage: 2.0,
    sowingDate: '2026-10-28',
    expectedHarvestDate: '2027-03-10',
    currentStage: 'Flowering',
    healthStatus: 'Monitor',
    notes: 'Yellow sticky traps installed for aphid monitoring.',
  },
];

export const INITIAL_EXPENSES: FarmExpense[] = [
  {
    id: 'e1',
    date: '2026-11-15',
    type: 'Expense',
    category: 'Seeds',
    crop: 'Wheat',
    amountInr: 4200,
    description: 'Certified HD-3086 foundation seed (140 kg)',
  },
  {
    id: 'e2',
    date: '2026-11-18',
    type: 'Expense',
    category: 'Fertilizer',
    crop: 'Wheat',
    amountInr: 5450,
    description: 'DAP 3 bags + MOP 1 bag basal application',
  },
  {
    id: 'e3',
    date: '2026-11-20',
    type: 'Expense',
    category: 'Machinery',
    crop: 'Wheat',
    amountInr: 6800,
    description: 'Happy Seeder sowing & bund making',
  },
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'c1',
    authorName: 'Harpreet Gill',
    location: 'Patiala, Punjab',
    cropTag: 'Wheat',
    title: 'Happy Seeder mulching reduced first irrigation need by 30%',
    body: 'Retaining paddy stubble as surface mulch kept topsoil cool and moisture stayed intact for 4 extra days compared to ploughed plots.',
    createdAt: '2026-12-10T09:15:00.000Z',
    helpfulCount: 14,
    replies: [
      {
        id: 'r1',
        authorName: 'Suresh Deshmukh',
        text: 'Same experience in zero-till gram after soybean in Indore. Less weed emergence too.',
        createdAt: '2026-12-11T06:40:00.000Z',
      },
    ],
  },
  {
    id: 'c2',
    authorName: 'Venkatesh Reddy',
    location: 'Guntur, Andhra Pradesh',
    cropTag: 'Chilli',
    title: 'Blue sticky traps + neem oil controlled early thrips',
    body: 'Placed 8 blue sticky traps per acre right after transplanting and sprayed Azadirachtin 1500 ppm in the evening. Saved two chemical sprays.',
    createdAt: '2026-12-09T14:20:00.000Z',
    helpfulCount: 19,
    replies: [],
  },
];

export const storage = {
  getProfile: (): FarmerProfile | null => safeRead<FarmerProfile | null>(KEYS.PROFILE, null),
  saveProfile: (profile: FarmerProfile | null) => {
    if (!profile) {
      localStorage.removeItem(KEYS.PROFILE);
      return;
    }
    safeWrite(KEYS.PROFILE, profile);
  },
  getLanguage: (): SupportedLanguage =>
    safeRead<SupportedLanguage>(KEYS.LANGUAGE, 'English'),
  saveLanguage: (lang: SupportedLanguage) => safeWrite(KEYS.LANGUAGE, lang),

  getDiseaseReports: (): DiseaseAnalysisResult[] =>
    safeRead<DiseaseAnalysisResult[]>(KEYS.DISEASE_REPORTS, []),
  saveDiseaseReport: (report: DiseaseAnalysisResult) => {
    const existing = safeRead<DiseaseAnalysisResult[]>(KEYS.DISEASE_REPORTS, []);
    const next = [
      {
        ...report,
        id: report.id || `dr-${Date.now()}`,
        createdAt: report.createdAt || new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 15);
    safeWrite(KEYS.DISEASE_REPORTS, next);
    return next;
  },

  getCropRecommendations: (): CropRecommendationResponse[] =>
    safeRead<CropRecommendationResponse[]>(KEYS.CROP_RECS, []),
  saveCropRecommendation: (rec: CropRecommendationResponse) => {
    const existing = safeRead<CropRecommendationResponse[]>(KEYS.CROP_RECS, []);
    const next = [
      {
        ...rec,
        id: rec.id || `cr-${Date.now()}`,
        createdAt: rec.createdAt || new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 15);
    safeWrite(KEYS.CROP_RECS, next);
    return next;
  },

  getSoilReports: (): SoilAnalysisResponse[] =>
    safeRead<SoilAnalysisResponse[]>(KEYS.SOIL_REPORTS, []),
  saveSoilReport: (report: SoilAnalysisResponse) => {
    const existing = safeRead<SoilAnalysisResponse[]>(KEYS.SOIL_REPORTS, []);
    const next = [
      {
        ...report,
        id: report.id || `sr-${Date.now()}`,
        createdAt: report.createdAt || new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 15);
    safeWrite(KEYS.SOIL_REPORTS, next);
    return next;
  },

  getIrrigationPlans: (): IrrigationPlanResponse[] =>
    safeRead<IrrigationPlanResponse[]>(KEYS.IRRIGATION_PLANS, []),
  saveIrrigationPlan: (plan: IrrigationPlanResponse) => {
    const existing = safeRead<IrrigationPlanResponse[]>(KEYS.IRRIGATION_PLANS, []);
    const next = [
      {
        ...plan,
        id: plan.id || `ip-${Date.now()}`,
        createdAt: plan.createdAt || new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 10);
    safeWrite(KEYS.IRRIGATION_PLANS, next);
    return next;
  },

  getCalendarTasks: (): CalendarTask[] =>
    safeRead<CalendarTask[]>(KEYS.CALENDAR_TASKS, INITIAL_CALENDAR_TASKS),
  saveCalendarTasks: (tasks: CalendarTask[]) => safeWrite(KEYS.CALENDAR_TASKS, tasks),

  getCropPlots: (): CropPlot[] => safeRead<CropPlot[]>(KEYS.CROP_PLOTS, INITIAL_PLOTS),
  saveCropPlots: (plots: CropPlot[]) => safeWrite(KEYS.CROP_PLOTS, plots),

  getExpenses: (): FarmExpense[] => safeRead<FarmExpense[]>(KEYS.EXPENSES, INITIAL_EXPENSES),
  saveExpenses: (expenses: FarmExpense[]) => safeWrite(KEYS.EXPENSES, expenses),

  getOfflineGuideIds: (): string[] => safeRead<string[]>(KEYS.OFFLINE_GUIDES, ['k1', 'k4']),
  saveOfflineGuideIds: (ids: string[]) => safeWrite(KEYS.OFFLINE_GUIDES, ids),

  getCommunityPosts: (): CommunityPost[] =>
    safeRead<CommunityPost[]>(KEYS.COMMUNITY_POSTS, INITIAL_COMMUNITY_POSTS),
  saveCommunityPosts: (posts: CommunityPost[]) => safeWrite(KEYS.COMMUNITY_POSTS, posts),
};
