import type { SupportedLanguage } from '../types/cropgpt';

export interface DistrictCoord {
  name: string;
  lat: number;
  lon: number;
  dominantSoil: string;
  majorCrops: string[];
}

export interface StateAgroData {
  state: string;
  agroZone: string;
  districts: DistrictCoord[];
}

export const INDIAN_STATES_DATA: StateAgroData[] = [
  {
    state: 'Punjab',
    agroZone: 'Trans-Gangetic Plains',
    districts: [
      { name: 'Ludhiana', lat: 30.901, lon: 75.8573, dominantSoil: 'Alluvial Loam', majorCrops: ['Wheat', 'Paddy (Rice)', 'Maize', 'Cotton'] },
      { name: 'Amritsar', lat: 31.634, lon: 74.8723, dominantSoil: 'Alluvial Clay Loam', majorCrops: ['Basmati Rice', 'Wheat', 'Potato'] },
      { name: 'Bathinda', lat: 30.211, lon: 74.9455, dominantSoil: 'Sandy Loam', majorCrops: ['Cotton', 'Wheat', 'Mustard'] },
      { name: 'Patiala', lat: 30.3398, lon: 76.3869, dominantSoil: 'Alluvial Loam', majorCrops: ['Paddy (Rice)', 'Wheat', 'Sugarcane'] },
    ],
  },
  {
    state: 'Maharashtra',
    agroZone: 'Western Plateau & Hills',
    districts: [
      { name: 'Nashik', lat: 19.9975, lon: 73.7898, dominantSoil: 'Medium Black Cotton', majorCrops: ['Onion', 'Grapes', 'Tomato', 'Soybean'] },
      { name: 'Nagpur', lat: 21.1458, lon: 79.0882, dominantSoil: 'Deep Black Cotton (Regur)', majorCrops: ['Cotton', 'Soybean', 'Orange', 'Tur (Pigeon Pea)'] },
      { name: 'Pune', lat: 18.5204, lon: 73.8567, dominantSoil: 'Black Clay Loam', majorCrops: ['Sugarcane', 'Onion', 'Jowar', 'Bajra'] },
      { name: 'Jalgaon', lat: 21.0077, lon: 75.5626, dominantSoil: 'Deep Black Soil', majorCrops: ['Cotton', 'Banana', 'Tur (Pigeon Pea)'] },
    ],
  },
  {
    state: 'Madhya Pradesh',
    agroZone: 'Central Plateau & Hills',
    districts: [
      { name: 'Indore', lat: 22.7196, lon: 75.8577, dominantSoil: 'Black Cotton (Malwa)', majorCrops: ['Soybean', 'Wheat', 'Chickpea (Chana)', 'Onion'] },
      { name: 'Sehore', lat: 23.203, lon: 77.0844, dominantSoil: 'Deep Black Loam', majorCrops: ['Sharbati Wheat', 'Soybean', 'Gram'] },
      { name: 'Jabalpur', lat: 23.1815, lon: 79.9864, dominantSoil: 'Mixed Red & Black', majorCrops: ['Paddy (Rice)', 'Wheat', 'Pulses'] },
      { name: 'Ujjain', lat: 23.1765, lon: 75.7885, dominantSoil: 'Black Cotton Soil', majorCrops: ['Soybean', 'Wheat', 'Garlic'] },
    ],
  },
  {
    state: 'Uttar Pradesh',
    agroZone: 'Upper & Middle Gangetic Plains',
    districts: [
      { name: 'Lucknow', lat: 26.8467, lon: 80.9462, dominantSoil: 'Alluvial Loam', majorCrops: ['Wheat', 'Paddy (Rice)', 'Sugarcane', 'Mango'] },
      { name: 'Varanasi', lat: 25.3176, lon: 82.9739, dominantSoil: 'Alluvial Silt Loam', majorCrops: ['Paddy (Rice)', 'Wheat', 'Vegetables'] },
      { name: 'Meerut', lat: 28.9845, lon: 77.7064, dominantSoil: 'Fertile Alluvial', majorCrops: ['Sugarcane', 'Wheat', 'Potato'] },
      { name: 'Agra', lat: 27.1767, lon: 78.0081, dominantSoil: 'Sandy Alluvial', majorCrops: ['Potato', 'Mustard', 'Bajra', 'Wheat'] },
    ],
  },
  {
    state: 'Andhra Pradesh',
    agroZone: 'East Coast Plains & Hills',
    districts: [
      { name: 'Guntur', lat: 16.3067, lon: 80.4365, dominantSoil: 'Black Clay & Delta Alluvial', majorCrops: ['Chilli', 'Cotton', 'Paddy (Rice)', 'Turmeric'] },
      { name: 'Krishna (Vijayawada)', lat: 16.5062, lon: 80.648, dominantSoil: 'Deltaic Alluvial', majorCrops: ['Paddy (Rice)', 'Sugarcane', 'Black Gram'] },
      { name: 'Anantapur', lat: 14.6819, lon: 77.6006, dominantSoil: 'Red Sandy Loam', majorCrops: ['Groundnut', 'Red Gram', 'Millets'] },
      { name: 'East Godavari', lat: 17.0005, lon: 81.804, dominantSoil: 'Coastal Alluvial', majorCrops: ['Paddy (Rice)', 'Coconut', 'Banana'] },
    ],
  },
  {
    state: 'Telangana',
    agroZone: 'Southern Plateau & Hills',
    districts: [
      { name: 'Warangal', lat: 17.9689, lon: 79.5941, dominantSoil: 'Red & Black Loam', majorCrops: ['Cotton', 'Paddy (Rice)', 'Chilli', 'Maize'] },
      { name: 'Nizamabad', lat: 18.6725, lon: 78.0941, dominantSoil: 'Black & Red Loam', majorCrops: ['Turmeric', 'Paddy (Rice)', 'Maize', 'Soybean'] },
      { name: 'Karimnagar', lat: 18.4386, lon: 79.1288, dominantSoil: 'Red Sandy Loam', majorCrops: ['Paddy (Rice)', 'Cotton', 'Maize'] },
    ],
  },
  {
    state: 'Tamil Nadu',
    agroZone: 'East Coast & Southern Plateau',
    districts: [
      { name: 'Thanjavur', lat: 10.787, lon: 79.1378, dominantSoil: 'Cauvery Delta Alluvial', majorCrops: ['Paddy (Rice)', 'Sugarcane', 'Black Gram', 'Banana'] },
      { name: 'Coimbatore', lat: 11.0168, lon: 76.9558, dominantSoil: 'Red & Black Calcareous', majorCrops: ['Cotton', 'Coconut', 'Maize', 'Turmeric'] },
      { name: 'Madurai', lat: 9.9252, lon: 78.1198, dominantSoil: 'Red Sandy Loam', majorCrops: ['Paddy (Rice)', 'Jasmine', 'Banana', 'Millets'] },
    ],
  },
  {
    state: 'Karnataka',
    agroZone: 'Southern Plateau & Western Ghats',
    districts: [
      { name: 'Davanagere', lat: 14.4644, lon: 75.9218, dominantSoil: 'Red & Black Loam', majorCrops: ['Maize', 'Paddy (Rice)', 'Cotton', 'Arecanut'] },
      { name: 'Belagavi', lat: 15.8497, lon: 74.4977, dominantSoil: 'Deep Black Cotton', majorCrops: ['Sugarcane', 'Soybean', 'Maize', 'Jowar'] },
      { name: 'Mandya', lat: 12.5218, lon: 76.8951, dominantSoil: 'Red Sandy Loam', majorCrops: ['Sugarcane', 'Paddy (Rice)', 'Ragi'] },
    ],
  },
  {
    state: 'Gujarat',
    agroZone: 'Gujarat Plains & Hills',
    districts: [
      { name: 'Rajkot', lat: 22.3039, lon: 70.8022, dominantSoil: 'Medium Black Basaltic', majorCrops: ['Groundnut', 'Cotton', 'Cumin', 'Wheat'] },
      { name: 'Anand', lat: 22.5645, lon: 72.9289, dominantSoil: 'Alluvial Goradu', majorCrops: ['Paddy (Rice)', 'Tobacco', 'Banana', 'Wheat'] },
      { name: 'Banaskantha', lat: 24.1717, lon: 72.4316, dominantSoil: 'Sandy Arid Loam', majorCrops: ['Potato', 'Mustard', 'Castor', 'Bajra'] },
    ],
  },
  {
    state: 'Haryana',
    agroZone: 'Trans-Gangetic Plains',
    districts: [
      { name: 'Karnal', lat: 29.6857, lon: 76.9905, dominantSoil: 'Alluvial Loam', majorCrops: ['Basmati Rice', 'Wheat', 'Sugarcane'] },
      { name: 'Hisar', lat: 29.1492, lon: 75.7217, dominantSoil: 'Light Sandy Loam', majorCrops: ['Cotton', 'Mustard', 'Wheat', 'Guar'] },
    ],
  },
  {
    state: 'Rajasthan',
    agroZone: 'Western Dry & Central Plains',
    districts: [
      { name: 'Kota', lat: 25.2138, lon: 75.8648, dominantSoil: 'Black Clay Loam', majorCrops: ['Mustard', 'Soybean', 'Wheat', 'Coriander'] },
      { name: 'Jaipur', lat: 26.9124, lon: 75.7873, dominantSoil: 'Sandy Loam', majorCrops: ['Bajra', 'Mustard', 'Wheat', 'Barley'] },
      { name: 'Sri Ganganagar', lat: 29.9038, lon: 73.8772, dominantSoil: 'Alluvial Canal-Irrigated', majorCrops: ['Cotton', 'Wheat', 'Mustard', 'Kinnow'] },
    ],
  },
  {
    state: 'West Bengal',
    agroZone: 'Lower Gangetic Plains',
    districts: [
      { name: 'Bardhaman', lat: 23.2324, lon: 87.8615, dominantSoil: 'Alluvial Clay Loam', majorCrops: ['Paddy (Rice)', 'Potato', 'Mustard', 'Jute'] },
      { name: 'Hooghly', lat: 22.8963, lon: 88.2461, dominantSoil: 'Gangetic Alluvial', majorCrops: ['Potato', 'Paddy (Rice)', 'Jute'] },
    ],
  },
  {
    state: 'Bihar',
    agroZone: 'Middle Gangetic Plains',
    districts: [
      { name: 'Patna', lat: 25.5941, lon: 85.1376, dominantSoil: 'Alluvial Loam', majorCrops: ['Paddy (Rice)', 'Wheat', 'Maize', 'Lentil'] },
      { name: 'Purnia', lat: 25.7771, lon: 87.4753, dominantSoil: 'Alluvial Sandy Loam', majorCrops: ['Maize', 'Jute', 'Banana', 'Paddy (Rice)'] },
    ],
  },
  {
    state: 'Kerala',
    agroZone: 'West Coast Plains & Ghats',
    districts: [
      { name: 'Palakkad', lat: 10.7867, lon: 76.6548, dominantSoil: 'Laterite & Alluvial', majorCrops: ['Paddy (Rice)', 'Coconut', 'Banana'] },
      { name: 'Wayanad', lat: 11.6854, lon: 76.132, dominantSoil: 'Forest Loam', majorCrops: ['Black Pepper', 'Coffee', 'Ginger', 'Cardamom'] },
    ],
  },
];

export const SOIL_TYPES = [
  'Alluvial Soil',
  'Black Cotton Soil (Regur)',
  'Red & Yellow Soil',
  'Laterite Soil',
  'Arid / Sandy Loam',
  'Mountain / Forest Soil',
];

export const IRRIGATION_SOURCES = [
  'Canal Irrigation',
  'Borewell / Tubewell',
  'Drip / Sprinkler Micro-Irrigation',
  'Rainfed (Monsoon Dependent)',
  'Tank / Pond Irrigation',
];

export const LANGUAGE_OPTIONS: Array<{
  value: SupportedLanguage;
  nativeLabel: string;
  speechLocale: string;
}> = [
  { value: 'English', nativeLabel: 'English', speechLocale: 'en-IN' },
  { value: 'Hindi', nativeLabel: 'हिन्दी', speechLocale: 'hi-IN' },
  { value: 'Telugu', nativeLabel: 'తెలుగు', speechLocale: 'te-IN' },
  { value: 'Tamil', nativeLabel: 'தமிழ்', speechLocale: 'ta-IN' },
  { value: 'Kannada', nativeLabel: 'ಕನ್ನಡ', speechLocale: 'kn-IN' },
  { value: 'Malayalam', nativeLabel: 'മലയാളം', speechLocale: 'ml-IN' },
  { value: 'Marathi', nativeLabel: 'मराठी', speechLocale: 'mr-IN' },
  { value: 'Punjabi', nativeLabel: 'ਪੰਜਾਬੀ', speechLocale: 'pa-IN' },
  { value: 'Bengali', nativeLabel: 'বাংলা', speechLocale: 'bn-IN' },
  { value: 'Gujarati', nativeLabel: 'ગુજરાતી', speechLocale: 'gu-IN' },
];

export interface MandiPriceRecord {
  id: string;
  crop: string;
  variety: string;
  state: string;
  district: string;
  mandiName: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  msp2025_26: number | null; // INR per Quintal
  arrivalsTonnes: number;
  priceDate: string;
  trend6Months: Array<{ month: string; modalPrice: number }>;
}

// Verified GoI MSP (2025-26 KMS/RMS) paired with state/mandi reference prices (INR/Quintal)
export const MANDI_REFERENCE_DATA: MandiPriceRecord[] = [
  {
    id: 'm1',
    crop: 'Paddy (Common)',
    variety: 'Grade A / PR-126',
    state: 'Punjab',
    district: 'Ludhiana',
    mandiName: 'Khanna Grain Market',
    minPrice: 2300,
    maxPrice: 2410,
    modalPrice: 2365,
    msp2025_26: 2369,
    arrivalsTonnes: 1420,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 2240 },
      { month: 'Aug', modalPrice: 2275 },
      { month: 'Sep', modalPrice: 2305 },
      { month: 'Oct', modalPrice: 2330 },
      { month: 'Nov', modalPrice: 2350 },
      { month: 'Dec', modalPrice: 2365 },
    ],
  },
  {
    id: 'm2',
    crop: 'Wheat',
    variety: 'HD-3086 / Sharbati',
    state: 'Madhya Pradesh',
    district: 'Sehore',
    mandiName: 'Sehore Krishi Upaj Mandi',
    minPrice: 2480,
    maxPrice: 2940,
    modalPrice: 2680,
    msp2025_26: 2425,
    arrivalsTonnes: 980,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 2460 },
      { month: 'Aug', modalPrice: 2510 },
      { month: 'Sep', modalPrice: 2545 },
      { month: 'Oct', modalPrice: 2600 },
      { month: 'Nov', modalPrice: 2645 },
      { month: 'Dec', modalPrice: 2680 },
    ],
  },
  {
    id: 'm3',
    crop: 'Cotton',
    variety: 'Long Staple (H-4)',
    state: 'Maharashtra',
    district: 'Nagpur',
    mandiName: 'Kalmeshwar Cotton Yard',
    minPrice: 7150,
    maxPrice: 7820,
    modalPrice: 7560,
    msp2025_26: 7710,
    arrivalsTonnes: 640,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 7180 },
      { month: 'Aug', modalPrice: 7240 },
      { month: 'Sep', modalPrice: 7310 },
      { month: 'Oct', modalPrice: 7420 },
      { month: 'Nov', modalPrice: 7510 },
      { month: 'Dec', modalPrice: 7560 },
    ],
  },
  {
    id: 'm4',
    crop: 'Soybean',
    variety: 'JS-335 Yellow',
    state: 'Madhya Pradesh',
    district: 'Indore',
    mandiName: 'Laxmibai Nagar Mandi, Indore',
    minPrice: 4380,
    maxPrice: 4920,
    modalPrice: 4680,
    msp2025_26: 4892,
    arrivalsTonnes: 1150,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 4410 },
      { month: 'Aug', modalPrice: 4390 },
      { month: 'Sep', modalPrice: 4480 },
      { month: 'Oct', modalPrice: 4540 },
      { month: 'Nov', modalPrice: 4610 },
      { month: 'Dec', modalPrice: 4680 },
    ],
  },
  {
    id: 'm5',
    crop: 'Onion',
    variety: 'Red Nashik',
    state: 'Maharashtra',
    district: 'Nashik',
    mandiName: 'Lasalgaon APMC',
    minPrice: 1850,
    maxPrice: 3120,
    modalPrice: 2540,
    msp2025_26: null,
    arrivalsTonnes: 2150,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 2100 },
      { month: 'Aug', modalPrice: 2350 },
      { month: 'Sep', modalPrice: 2780 },
      { month: 'Oct', modalPrice: 3150 },
      { month: 'Nov', modalPrice: 2820 },
      { month: 'Dec', modalPrice: 2540 },
    ],
  },
  {
    id: 'm6',
    crop: 'Maize',
    variety: 'Hybrid Yellow',
    state: 'Karnataka',
    district: 'Davanagere',
    mandiName: 'Davanagere APMC',
    minPrice: 2180,
    maxPrice: 2440,
    modalPrice: 2310,
    msp2025_26: 2225,
    arrivalsTonnes: 790,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 2140 },
      { month: 'Aug', modalPrice: 2180 },
      { month: 'Sep', modalPrice: 2220 },
      { month: 'Oct', modalPrice: 2260 },
      { month: 'Nov', modalPrice: 2290 },
      { month: 'Dec', modalPrice: 2310 },
    ],
  },
  {
    id: 'm7',
    crop: 'Tur (Arhar / Pigeon Pea)',
    variety: 'Red Bold',
    state: 'Telangana',
    district: 'Warangal',
    mandiName: 'Enumamula Agricultural Market',
    minPrice: 7450,
    maxPrice: 8350,
    modalPrice: 7920,
    msp2025_26: 7550,
    arrivalsTonnes: 420,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 8400 },
      { month: 'Aug', modalPrice: 8320 },
      { month: 'Sep', modalPrice: 8210 },
      { month: 'Oct', modalPrice: 8050 },
      { month: 'Nov', modalPrice: 7980 },
      { month: 'Dec', modalPrice: 7920 },
    ],
  },
  {
    id: 'm8',
    crop: 'Groundnut',
    variety: 'Pods Bold (G-20)',
    state: 'Gujarat',
    district: 'Rajkot',
    mandiName: 'Gondal APMC Yard',
    minPrice: 5920,
    maxPrice: 6850,
    modalPrice: 6490,
    msp2025_26: 6783,
    arrivalsTonnes: 870,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 6150 },
      { month: 'Aug', modalPrice: 6210 },
      { month: 'Sep', modalPrice: 6320 },
      { month: 'Oct', modalPrice: 6410 },
      { month: 'Nov', modalPrice: 6450 },
      { month: 'Dec', modalPrice: 6490 },
    ],
  },
  {
    id: 'm9',
    crop: 'Mustard',
    variety: 'RH-749 High Oil',
    state: 'Rajasthan',
    district: 'Kota',
    mandiName: 'Bhamashah Krishi Mandi, Kota',
    minPrice: 5620,
    maxPrice: 6180,
    modalPrice: 5940,
    msp2025_26: 5950,
    arrivalsTonnes: 690,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 5580 },
      { month: 'Aug', modalPrice: 5640 },
      { month: 'Sep', modalPrice: 5720 },
      { month: 'Oct', modalPrice: 5810 },
      { month: 'Nov', modalPrice: 5890 },
      { month: 'Dec', modalPrice: 5940 },
    ],
  },
  {
    id: 'm10',
    crop: 'Chilli (Dry)',
    variety: 'Teja / Sannam S4',
    state: 'Andhra Pradesh',
    district: 'Guntur',
    mandiName: 'Guntur Mirchi Yard',
    minPrice: 14200,
    maxPrice: 18600,
    modalPrice: 16400,
    msp2025_26: null,
    arrivalsTonnes: 540,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 15200 },
      { month: 'Aug', modalPrice: 15600 },
      { month: 'Sep', modalPrice: 15950 },
      { month: 'Oct', modalPrice: 16100 },
      { month: 'Nov', modalPrice: 16250 },
      { month: 'Dec', modalPrice: 16400 },
    ],
  },
  {
    id: 'm11',
    crop: 'Paddy (Basmati)',
    variety: 'Pusa Basmati 1121',
    state: 'Haryana',
    district: 'Karnal',
    mandiName: 'Karnal New Anaj Mandi',
    minPrice: 3650,
    maxPrice: 4320,
    modalPrice: 3980,
    msp2025_26: 2389,
    arrivalsTonnes: 1120,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 3720 },
      { month: 'Aug', modalPrice: 3790 },
      { month: 'Sep', modalPrice: 3860 },
      { month: 'Oct', modalPrice: 3910 },
      { month: 'Nov', modalPrice: 3950 },
      { month: 'Dec', modalPrice: 3980 },
    ],
  },
  {
    id: 'm12',
    crop: 'Paddy (Samba)',
    variety: 'BPT-5204 / ADT-45',
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    mandiName: 'Thanjavur Regulated Market',
    minPrice: 2320,
    maxPrice: 2540,
    modalPrice: 2430,
    msp2025_26: 2369,
    arrivalsTonnes: 830,
    priceDate: '2026-12-12',
    trend6Months: [
      { month: 'Jul', modalPrice: 2290 },
      { month: 'Aug', modalPrice: 2320 },
      { month: 'Sep', modalPrice: 2360 },
      { month: 'Oct', modalPrice: 2390 },
      { month: 'Nov', modalPrice: 2410 },
      { month: 'Dec', modalPrice: 2430 },
    ],
  },
];

export interface KnowledgeArticle {
  id: string;
  category:
    | 'Crop Cultivation'
    | 'Seasonal Calendar'
    | 'Govt Schemes'
    | 'Fertilizer Management'
    | 'Pest Management'
    | 'Organic Farming';
  stateScope: string;
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'All Seasons';
  title: string;
  summary: string;
  keyPoints: string[];
  actionableSteps: string[];
  officialReference: string;
}

export const KNOWLEDGE_HUB_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'k1',
    category: 'Govt Schemes',
    stateScope: 'All India',
    season: 'All Seasons',
    title: 'PM-KISAN & Kisan Credit Card (KCC) Interest Subvention',
    summary:
      'Direct income support of ₹6,000/year in three ₹2,000 installments plus short-term crop loans up to ₹3 lakh at an effective 4% annual interest rate with prompt repayment.',
    keyPoints: [
      'Ensure Aadhaar seeding and e-KYC completion at your nearest CSC or PM-KISAN portal.',
      'Land record seeding (Bhulekh verification) is mandatory for installment release.',
      'KCC provides 2% interest subvention + 3% prompt repayment incentive (effective 4% p.a.).',
    ],
    actionableSteps: [
      'Keep Aadhaar, bank passbook, and Khatauni/7-12 land extract ready.',
      'Verify beneficiary status using mobile number or Aadhaar on pmkisan.gov.in.',
      'Apply for KCC at any nationalized or cooperative bank with zero processing fee up to ₹1.6 lakh (collateral-free).',
    ],
    officialReference: 'Ministry of Agriculture & Farmers Welfare (pmkisan.gov.in)',
  },
  {
    id: 'k2',
    category: 'Govt Schemes',
    stateScope: 'All India',
    season: 'All Seasons',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY) & Weather Insurance',
    summary:
      'Comprehensive crop insurance covering prevented sowing, standing crop loss due to drought/flood/pests, and post-harvest losses up to 14 days after cutting.',
    keyPoints: [
      'Farmer premium capped at 2% for Kharif crops, 1.5% for Rabi crops, and 5% for commercial/horticultural crops.',
      'Localized calamities (hailstorm, landslide, inundation) must be reported within 72 hours.',
      'Available to both loanee and non-loanee farmers including tenant cultivators.',
    ],
    actionableSteps: [
      'Enroll before seasonal cut-off dates (typically July 31 for Kharif, December 31 for Rabi).',
      'Report sudden crop damage immediately on the Crop Insurance App or toll-free 14447.',
    ],
    officialReference: 'PMFBY Portal (pmfby.gov.in)',
  },
  {
    id: 'k3',
    category: 'Govt Schemes',
    stateScope: 'Maharashtra / Gujarat / AP / Karnataka',
    season: 'All Seasons',
    title: 'PMKSY — Per Drop More Crop (Micro-Irrigation Subsidy)',
    summary:
      '45% to 55% capital subsidy (higher in select states up to 75–80% for small/marginal farmers) for installing drip and sprinkler irrigation systems.',
    keyPoints: [
      'Reduces irrigation water usage by 35–50% while improving fertilizer efficiency via fertigation.',
      'Ideal for cotton, sugarcane, banana, onion, chilli, orchard crops, and pulses.',
    ],
    actionableSteps: [
      'Register on your state agriculture department portal (e.g., MahaDBT, iKhedut, APMIP).',
      'Submit 7/12 extract, Aadhaar, water source proof, and select an approved system supplier.',
    ],
    officialReference: 'Pradhan Mantri Krishi Sinchayee Yojana (pmksy.gov.in)',
  },
  {
    id: 'k4',
    category: 'Crop Cultivation',
    stateScope: 'Punjab / Haryana / UP / AP / TN / WB',
    season: 'Kharif',
    title: 'Direct Seeded Rice (DSR) & Alternate Wetting and Drying (AWD)',
    summary:
      'Water-saving paddy cultivation practices that cut irrigation water by 25–30%, lower methane emissions, and reduce nursery transplanting labor costs.',
    keyPoints: [
      'Laser land leveling before DSR sowing ensures uniform germination and weed control.',
      'Keep field saturated for first 21 days, then irrigate only when water recedes 15 cm below soil surface using a field water tube (Pani Pipe).',
      'Punjab and Haryana offer direct ₹1,500/acre incentive schemes for verified DSR adoption.',
    ],
    actionableSteps: [
      'Apply Pendimethalin pre-emergence spray within 24–48 hours of DSR sowing on moist soil.',
      'Avoid continuous 5 cm standing water except during active panicle initiation.',
    ],
    officialReference: 'ICAR — Indian Institute of Rice Research (IIRR)',
  },
  {
    id: 'k5',
    category: 'Crop Cultivation',
    stateScope: 'Punjab / MP / UP / Haryana / Rajasthan',
    season: 'Rabi',
    title: 'High-Yield Wheat Cultivation & Zero-Tillage Sowing Guide',
    summary:
      'Timely November sowing with Happy Seeder / Super Seeder retains paddy straw mulch, suppresses Phalaris minor weeds, and guards against March terminal heat.',
    keyPoints: [
      'Optimum sowing window: Nov 1 to Nov 25 in North-West Plains; Nov 10 to Nov 30 in Central India.',
      'Critical irrigation stages: Crown Root Initiation (21 DAS), Tillering (45 DAS), Jointing (65 DAS), Flowering (85 DAS), Milking (105 DAS).',
      'Do not skip the 21-day CRI irrigation — it directly determines tiller survival.',
    ],
    actionableSteps: [
      'Treat seeds with Trichoderma or Carboxin + Thiram against loose smut before sowing.',
      'Split Nitrogen into 3 doses: half basal, one-quarter at first irrigation (21 DAS), and one-quarter at second irrigation.',
    ],
    officialReference: 'ICAR — IIWBR Karnal Wheat Advisory',
  },
  {
    id: 'k6',
    category: 'Fertilizer Management',
    stateScope: 'All India',
    season: 'All Seasons',
    title: 'Integrated Nutrient Management & Nano Urea Best Practices',
    summary:
      'Balance chemical NPK fertilizers with organic manures, Biofertilizers (Rhizobium, Azotobacter, PSB), and foliar micronutrients based on your Soil Health Card.',
    keyPoints: [
      'Apply full Phosphorus (DAP/SSP) and Potash (MOP) as basal dose near root zone — never broadcast late.',
      'Use Neem-Coated Urea in 2–3 split applications timed with irrigation to minimize leaching.',
      'Zinc Sulphate (21%) @ 10 kg/acre corrects Khaira disease in paddy and boosts wheat grain weight.',
    ],
    actionableSteps: [
      'Incorporate 4–5 tonnes/acre well-decomposed FYM or 1 tonne Vermicompost 15 days before sowing.',
      'Foliar spray Nano Urea (2–4 ml/litre) at active tillering and pre-flowering morning hours.',
    ],
    officialReference: 'ICAR Soil Health & Nutrient Management Guidelines',
  },
  {
    id: 'k7',
    category: 'Pest Management',
    stateScope: 'Maharashtra / Telangana / Gujarat / Punjab',
    season: 'Kharif',
    title: 'Integrated Pest Management (IPM) for Cotton Pink Bollworm & Whitefly',
    summary:
      'Protect cotton yields using pheromone traps, border trap crops, neem-based sprays, and Economic Threshold Level (ETL) monitoring instead of blind calendar spraying.',
    keyPoints: [
      'Install 4–5 pheromone traps per acre at 45 days after sowing to monitor male moth catches.',
      'Spray Neem Seed Kernel Extract (NSKE 5%) or Azadirachtin 1500 ppm at early egg/larval stages.',
      'Avoid synthetic pyrethroids early in season as they flare up whitefly populations.',
    ],
    actionableSteps: [
      'Grow okra/castor as trap crop along borders and install bird perches (10/acre).',
      'Terminate crop on time and avoid ratooning to break the Pink Bollworm lifecycle.',
    ],
    officialReference: 'CICR Nagpur — Cotton IPM Protocol',
  },
  {
    id: 'k8',
    category: 'Organic Farming',
    stateScope: 'All India',
    season: 'All Seasons',
    title: 'Natural & Organic Farming Inputs: Jeevamrit, Beejamrit & PKVY',
    summary:
      'Low-cost microbial soil enhancers prepared on-farm from desi cow dung, urine, jaggery, and pulse flour, supported under Paramparagat Krishi Vikas Yojana (PKVY).',
    keyPoints: [
      'Beejamrit seed treatment protects germinating seeds against soil-borne fungal damping-off.',
      'Jeevamrit applied with irrigation water (200 litres/acre) multiplies beneficial soil earthworms and phosphate-solubilizing microbes.',
      'Mulching with crop residue conserves 30% topsoil moisture during dry spells.',
    ],
    actionableSteps: [
      'Ferment 10 kg fresh cow dung + 10 L cow urine + 2 kg jaggery + 2 kg besan in 200 L water for 48 hours in shade.',
      'Join a 20-hectare farmer cluster under PKVY to access PGS-India organic certification.',
    ],
    officialReference: 'National Centre for Organic and Natural Farming (NCONF)',
  },
  {
    id: 'k9',
    category: 'Seasonal Calendar',
    stateScope: 'All India',
    season: 'All Seasons',
    title: 'Indian Cropping Seasons Calendar: Kharif, Rabi & Zaid',
    summary:
      'Synchronize land preparation, nursery raising, sowing, and harvesting across India’s three major agro-seasonal windows.',
    keyPoints: [
      'Kharif (June – October): Monsoon crops — Paddy, Cotton, Soybean, Maize, Bajra, Tur, Groundnut.',
      'Rabi (November – March/April): Winter crops — Wheat, Mustard, Chickpea (Gram), Barley, Potato, Onion.',
      'Zaid (March – June): Summer short-duration crops — Moong, Urad, Watermelon, Muskmelon, Cucumber, Fodder Maize.',
    ],
    actionableSteps: [
      'Include a short-duration Zaid pulse (Summer Moong) between Wheat and Paddy to fix 20–25 kg/acre atmospheric nitrogen.',
      'Complete summer deep ploughing in May to expose soil-borne pupae and fungal sclerotia to sunlight.',
    ],
    officialReference: 'ICAR Crop Calendar Framework',
  },
];

export const REGIONAL_PEST_ALERTS = [
  {
    id: 'pa1',
    state: 'Punjab / Haryana',
    crop: 'Wheat',
    pest: 'Yellow Rust (Stripe Rust) & Aphids',
    risk: 'Moderate',
    window: 'Dec – Feb',
    advice:
      'Inspect lower leaves in cool, humid morning conditions for yellow powdery stripes arranged in rows. Spot-spray Propiconazole 25 EC (1 ml/L) only if patches appear.',
  },
  {
    id: 'pa2',
    state: 'Maharashtra / Telangana',
    crop: 'Cotton & Tur',
    pest: 'Pink Bollworm & Pod Borer',
    risk: 'High',
    window: 'Oct – Dec',
    advice:
      'Check rosette flowers and green bolls; deploy 5 pheromone traps/acre and remove late-stage dry bolls promptly.',
  },
  {
    id: 'pa3',
    state: 'Andhra Pradesh / Tamil Nadu',
    crop: 'Paddy & Chilli',
    pest: 'Brown Planthopper (BPH) & Chilli Thrips',
    risk: 'Moderate',
    window: 'Nov – Jan',
    advice:
      'Make 30 cm alleyways every 2 metres in dense paddy fields to improve aeration; drain standing water for 3–4 days if hopper burn starts.',
  },
  {
    id: 'pa4',
    state: 'Madhya Pradesh / Rajasthan',
    crop: 'Mustard & Gram',
    pest: 'Mustard Aphid (Chepa) & Gram Pod Borer',
    risk: 'Moderate',
    window: 'Dec – Feb',
    advice:
      'Install yellow sticky traps (6/acre). Spray Neem oil 1500 ppm at initial colonization before cloudy weather peaks.',
  },
];
