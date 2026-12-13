export type AppSection =
  | 'landing'
  | 'dashboard'
  | 'crop-doctor'
  | 'crop-recommend'
  | 'soil-analysis'
  | 'irrigation'
  | 'weather'
  | 'chat'
  | 'market'
  | 'knowledge'
  | 'operations'
  | 'profile';

export type FarmingSeason = 'Kharif' | 'Rabi' | 'Zaid';

export type SupportedLanguage =
  | 'English'
  | 'Hindi'
  | 'Telugu'
  | 'Tamil'
  | 'Kannada'
  | 'Malayalam'
  | 'Marathi'
  | 'Punjabi'
  | 'Bengali'
  | 'Gujarati';

export interface FarmerProfile {
  id: string;
  name: string;
  mobile: string;
  village: string;
  state: string;
  district: string;
  farmSizeAcres: number;
  soilType: string;
  irrigationSource: string;
  primaryCrop: string;
  currentSeason: FarmingSeason;
  preferredLanguage: SupportedLanguage;
  verifiedAt: string;
}

export interface DiseaseAnalysisResult {
  id?: string;
  createdAt?: string;
  imagePreview?: string;
  cropName: string;
  isHealthy: boolean;
  diseaseName: string;
  severity: 'None' | 'Low' | 'Moderate' | 'Severe';
  confidenceScore: number;
  visibleSymptoms: string[];
  possibleCauses: string[];
  preventiveMeasures: string[];
  treatmentGuidance: {
    organicOptions: string[];
    chemicalOptions: string[];
    applicationTiming: string;
  };
  handlingPrecautions: string[];
  recoveryMonitoring: string[];
  localAdvisory: string;
}

export interface CropRecommendationItem {
  cropName: string;
  localHindiName: string;
  suitabilityScore: number;
  expectedDurationDays: string;
  soilRequirements: string;
  waterRequirements: string;
  bestSowingPeriod: string;
  expectedYieldPerAcre: string;
  estimatedInputCostInr: string;
  keyCultivationSteps: string[];
  marketOutlook: string;
  whySuitable: string;
}

export interface CropRecommendationResponse {
  id?: string;
  createdAt?: string;
  inputSummary: {
    state: string;
    district: string;
    season: string;
    soilType: string;
    ph: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
  };
  agronomicSummary: string;
  recommendations: CropRecommendationItem[];
}

export interface SoilNutrientEvaluation {
  level: number;
  unit: string;
  status: 'Deficient' | 'Moderate' | 'Optimal' | 'Excess';
  guidance: string;
}

export interface SoilAnalysisResponse {
  id?: string;
  createdAt?: string;
  overallHealthScore: number;
  healthRating: 'Poor' | 'Fair' | 'Good' | 'Optimal';
  summary: string;
  extractedValues?: {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    ph: number;
    organicCarbon?: number;
  };
  nutrients: {
    nitrogen: SoilNutrientEvaluation;
    phosphorus: SoilNutrientEvaluation;
    potassium: SoilNutrientEvaluation;
    ph: SoilNutrientEvaluation;
  };
  soilImprovements: string[];
  organicAmendments: string[];
  fertilizerSchedule: Array<{
    stage: string;
    timing: string;
    fertilizers: string;
    dosagePerAcre: string;
    notes: string;
  }>;
}

export interface IrrigationPlanResponse {
  id?: string;
  createdAt?: string;
  irrigateToday: boolean;
  urgency: 'Immediate' | 'Scheduled' | 'Hold - Rain Expected' | 'Optimal';
  recommendedWaterMm: number;
  recommendedDurationMinutes: number;
  nextIrrigationDate: string;
  methodRecommendation: string;
  rainAdjustmentNote: string;
  schedule: Array<{
    day: string;
    action: 'Irrigate' | 'Skip (Rain)' | 'Monitor' | 'Light Mist';
    waterMm: number;
    reason: string;
  }>;
  waterConservationTips: string[];
}

export interface WeatherCurrent {
  temperature: number;
  humidity: number;
  precipitation: number;
  rain: number;
  windSpeed: number;
  weatherCode: number;
  conditionLabel: string;
}

export interface WeatherDailyItem {
  date: string;
  tempMax: number;
  tempMin: number;
  precipitationSum: number;
  precipitationProb: number;
  windSpeedMax: number;
  et0: number;
  weatherCode: number;
  conditionLabel: string;
}

export interface WeatherAlert {
  level: 'Advisory' | 'Warning' | 'Favorable';
  title: string;
  detail: string;
}

export interface WeatherPayload {
  locationName: string;
  state: string;
  district: string;
  lat: number;
  lon: number;
  fetchedAt: string;
  source: string;
  current: WeatherCurrent;
  daily: WeatherDailyItem[];
  agriculturalAlerts: WeatherAlert[];
  farmingActivities: Array<{
    activity: string;
    suitability: 'Ideal' | 'Caution' | 'Avoid';
    reason: string;
  }>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  language: SupportedLanguage;
  timestamp: string;
}

export interface CalendarTask {
  id: string;
  title: string;
  crop: string;
  dueDate: string;
  category: 'Sowing' | 'Irrigation' | 'Fertilizer' | 'Pest Check' | 'Harvest';
  completed: boolean;
  notes: string;
}

export interface CropPlot {
  id: string;
  cropName: string;
  variety: string;
  acreage: number;
  sowingDate: string;
  expectedHarvestDate: string;
  currentStage: 'Land Prep' | 'Sowing' | 'Vegetative' | 'Flowering' | 'Grain Filling' | 'Harvest Ready';
  healthStatus: 'Healthy' | 'Monitor' | 'Attention Needed';
  notes: string;
}

export interface FarmExpense {
  id: string;
  date: string;
  type: 'Expense' | 'Revenue';
  category: 'Seeds' | 'Fertilizer' | 'Pesticide' | 'Irrigation' | 'Labor' | 'Machinery' | 'Harvest Sale';
  crop: string;
  amountInr: number;
  description: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  location: string;
  cropTag: string;
  title: string;
  body: string;
  createdAt: string;
  helpfulCount: number;
  replies: Array<{
    id: string;
    authorName: string;
    text: string;
    createdAt: string;
  }>;
}
