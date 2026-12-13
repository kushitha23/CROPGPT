import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { INDIAN_STATES_DATA, MANDI_REFERENCE_DATA } from './src/data/indianAgriculture.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '12mb' }));

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

const WEATHER_CODE_LABELS: Record<number, string> = {
  0: 'Clear Sky',
  1: 'Mainly Clear',
  2: 'Partly Cloudy',
  3: 'Overcast',
  45: 'Morning Fog',
  48: 'Dense Fog',
  51: 'Light Drizzle',
  53: 'Moderate Drizzle',
  55: 'Dense Drizzle',
  61: 'Light Rain',
  63: 'Moderate Rain',
  65: 'Heavy Rain',
  71: 'Light Snow',
  80: 'Light Rain Showers',
  81: 'Moderate Showers',
  82: 'Violent Showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with Hail',
  99: 'Severe Hailstorm',
};

const describeWmoCode = (code: number): string =>
  WEATHER_CODE_LABELS[code] ?? 'Variable Conditions';

const ALLOWED_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(getGeminiClient()),
  });
});

// 1. Real Weather Intelligence via Open-Meteo API
app.get('/api/weather', async (req: Request, res: Response) => {
  try {
    const state = typeof req.query.state === 'string' ? req.query.state.trim() : '';
    const district = typeof req.query.district === 'string' ? req.query.district.trim() : '';
    const searchQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';

    let lat = req.query.lat ? Number(req.query.lat) : NaN;
    let lon = req.query.lon ? Number(req.query.lon) : NaN;
    let resolvedLocation = district && state ? `${district}, ${state}` : state || 'Ludhiana, Punjab';
    let resolvedState = state || 'Punjab';
    let resolvedDistrict = district || 'Ludhiana';

    if (searchQuery) {
      const geoUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
      geoUrl.searchParams.set('name', searchQuery);
      geoUrl.searchParams.set('count', '5');
      geoUrl.searchParams.set('language', 'en');
      geoUrl.searchParams.set('format', 'json');

      const geoRes = await fetch(geoUrl.toString(), { signal: AbortSignal.timeout(8000) });
      if (geoRes.ok) {
        const geoData = (await geoRes.json()) as {
          results?: Array<{
            name: string;
            admin1?: string;
            country_code?: string;
            latitude: number;
            longitude: number;
          }>;
        };
        const indianMatch =
          geoData.results?.find((r) => r.country_code === 'IN') ?? geoData.results?.[0];
        if (indianMatch) {
          lat = indianMatch.latitude;
          lon = indianMatch.longitude;
          resolvedDistrict = indianMatch.name;
          resolvedState = indianMatch.admin1 ?? 'India';
          resolvedLocation = `${indianMatch.name}, ${resolvedState}`;
        }
      }
    }

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      const stateMatch = INDIAN_STATES_DATA.find(
        (s) => s.state.toLowerCase() === resolvedState.toLowerCase(),
      );
      const distMatch =
        stateMatch?.districts.find(
          (d) => d.name.toLowerCase() === resolvedDistrict.toLowerCase(),
        ) ?? stateMatch?.districts[0];

      if (distMatch) {
        lat = distMatch.lat;
        lon = distMatch.lon;
        resolvedDistrict = distMatch.name;
        resolvedState = stateMatch!.state;
        resolvedLocation = `${distMatch.name}, ${stateMatch!.state}`;
      } else {
        lat = 30.901;
        lon = 75.8573;
      }
    }

    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      res.status(400).json({ error: 'Invalid geographic coordinates provided.' });
      return;
    }

    const weatherUrl = new URL('https://api.open-meteo.com/v1/forecast');
    weatherUrl.searchParams.set('latitude', String(lat));
    weatherUrl.searchParams.set('longitude', String(lon));
    weatherUrl.searchParams.set(
      'current',
      'temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m',
    );
    weatherUrl.searchParams.set(
      'daily',
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,et0_fao_evapotranspiration',
    );
    weatherUrl.searchParams.set('timezone', 'Asia/Kolkata');
    weatherUrl.searchParams.set('forecast_days', '7');

    const wxRes = await fetch(weatherUrl.toString(), { signal: AbortSignal.timeout(10000) });
    if (!wxRes.ok) {
      res.status(502).json({ error: 'Live weather service returned an upstream error.' });
      return;
    }

    const wxData = (await wxRes.json()) as {
      current?: {
        temperature_2m: number;
        relative_humidity_2m: number;
        precipitation: number;
        rain: number;
        weather_code: number;
        wind_speed_10m: number;
      };
      daily?: {
        time: string[];
        weather_code: number[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        precipitation_sum: number[];
        precipitation_probability_max: number[];
        wind_speed_10m_max: number[];
        et0_fao_evapotranspiration: number[];
      };
    };

    if (!wxData.current || !wxData.daily) {
      res.status(502).json({ error: 'Incomplete weather telemetry received.' });
      return;
    }

    const current = {
      temperature: Math.round(wxData.current.temperature_2m * 10) / 10,
      humidity: Math.round(wxData.current.relative_humidity_2m),
      precipitation: wxData.current.precipitation ?? 0,
      rain: wxData.current.rain ?? 0,
      windSpeed: Math.round(wxData.current.wind_speed_10m * 10) / 10,
      weatherCode: wxData.current.weather_code,
      conditionLabel: describeWmoCode(wxData.current.weather_code),
    };

    const daily = wxData.daily.time.map((date, idx) => ({
      date,
      tempMax: Math.round((wxData.daily!.temperature_2m_max[idx] ?? 0) * 10) / 10,
      tempMin: Math.round((wxData.daily!.temperature_2m_min[idx] ?? 0) * 10) / 10,
      precipitationSum: Math.round((wxData.daily!.precipitation_sum[idx] ?? 0) * 10) / 10,
      precipitationProb: Math.round(wxData.daily!.precipitation_probability_max[idx] ?? 0),
      windSpeedMax: Math.round((wxData.daily!.wind_speed_10m_max[idx] ?? 0) * 10) / 10,
      et0: Math.round((wxData.daily!.et0_fao_evapotranspiration[idx] ?? 0) * 10) / 10,
      weatherCode: wxData.daily!.weather_code[idx] ?? 0,
      conditionLabel: describeWmoCode(wxData.daily!.weather_code[idx] ?? 0),
    }));

    const next3DaysRain = daily.slice(0, 3).reduce((acc, d) => acc + d.precipitationSum, 0);
    const maxRainProb3Days = Math.max(...daily.slice(0, 3).map((d) => d.precipitationProb));
    const maxTemp7Days = Math.max(...daily.map((d) => d.tempMax));
    const minTemp7Days = Math.min(...daily.map((d) => d.tempMin));

    const agriculturalAlerts: Array<{
      level: 'Advisory' | 'Warning' | 'Favorable';
      title: string;
      detail: string;
    }> = [];

    if (next3DaysRain >= 25 || maxRainProb3Days >= 70) {
      agriculturalAlerts.push({
        level: 'Warning',
        title: 'Significant Rainfall Expected in 72 Hours',
        detail: `Projected ${next3DaysRain.toFixed(1)} mm rainfall (up to ${maxRainProb3Days}% probability). Pause scheduled irrigation, clear field drainage bunds, and avoid pesticide spraying.`,
      });
    } else if (maxRainProb3Days <= 20 && current.humidity < 45) {
      agriculturalAlerts.push({
        level: 'Advisory',
        title: 'Dry Spell & Moisture Loss Watch',
        detail: `Low rainfall probability (${maxRainProb3Days}%) and ${current.humidity}% humidity. Check topsoil moisture and schedule early-morning or evening irrigation.`,
      });
    }

    if (maxTemp7Days >= 38) {
      agriculturalAlerts.push({
        level: 'Warning',
        title: 'High Daytime Heat Stress Alert',
        detail: `Peak temperatures reaching ${maxTemp7Days}°C. Apply organic mulch in vegetable/row crops and provide light irrigation during evening hours.`,
      });
    } else if (minTemp7Days <= 6) {
      agriculturalAlerts.push({
        level: 'Warning',
        title: 'Cold / Ground Frost Advisory',
        detail: `Nighttime temperatures dipping near ${minTemp7Days}°C. Give light evening irrigation to protect mustard, potato, and nursery seedlings from frost injury.`,
      });
    }

    if (current.windSpeed > 15) {
      agriculturalAlerts.push({
        level: 'Advisory',
        title: 'High Wind Speed — Avoid Foliar Spraying',
        detail: `Current wind speed is ${current.windSpeed} km/h. Spray drift reduces chemical efficacy and risks adjacent crops; wait for calm morning winds (<12 km/h).`,
      });
    }

    if (agriculturalAlerts.length === 0) {
      agriculturalAlerts.push({
        level: 'Favorable',
        title: 'Favorable Field Operations Window',
        detail:
          'Moderate temperature, manageable wind speeds, and stable skies over the next 48 hours support sowing, inter-cultivation, and nutrient application.',
      });
    }

    const farmingActivities = [
      {
        activity: 'Foliar / Pesticide Spraying',
        suitability:
          current.windSpeed <= 12 && maxRainProb3Days < 40
            ? ('Ideal' as const)
            : current.windSpeed <= 18 && maxRainProb3Days < 65
              ? ('Caution' as const)
              : ('Avoid' as const),
        reason:
          current.windSpeed > 12
            ? `Wind at ${current.windSpeed} km/h causes spray drift.`
            : maxRainProb3Days >= 40
              ? `Rain chance (${maxRainProb3Days}%) may wash off spray.`
              : 'Calm winds and low washout risk during morning/evening hours.',
      },
      {
        activity: 'Fertilizer Top-Dressing',
        suitability:
          next3DaysRain > 35
            ? ('Avoid' as const)
            : current.humidity >= 40
              ? ('Ideal' as const)
              : ('Caution' as const),
        reason:
          next3DaysRain > 35
            ? 'Heavy expected rain can leach applied urea/nitrogen.'
            : 'Apply split Nitrogen when topsoil has light moisture.',
      },
      {
        activity: 'Harvesting & Sun-Drying',
        suitability:
          daily[0]?.precipitationProb <= 20 && current.humidity < 75
            ? ('Ideal' as const)
            : daily[0]?.precipitationProb <= 50
              ? ('Caution' as const)
              : ('Avoid' as const),
        reason:
          daily[0]?.precipitationProb > 50
            ? 'High rain chance risks grain moisture spoilage.'
            : 'Dry daytime window suitable for harvesting and threshing.',
      },
      {
        activity: 'Irrigation Scheduling',
        suitability:
          next3DaysRain >= 15
            ? ('Avoid' as const)
            : ('Ideal' as const),
        reason:
          next3DaysRain >= 15
            ? `Hold irrigation; ${next3DaysRain.toFixed(1)} mm rainfall forecast.`
            : `Daily crop evapotranspiration (ET0) is ${daily[0]?.et0 ?? 3.5} mm/day.`,
      },
    ];

    res.json({
      locationName: resolvedLocation,
      state: resolvedState,
      district: resolvedDistrict,
      lat,
      lon,
      fetchedAt: new Date().toISOString(),
      source: 'Open-Meteo Live Meteorological API',
      current,
      daily,
      agriculturalAlerts,
      farmingActivities,
    });
  } catch (error) {
    console.error('Weather API error:', error);
    res.status(500).json({ error: 'Unable to fetch live weather intelligence right now.' });
  }
});

// 2. AI Crop Disease Detection (Multimodal Vision)
app.post('/api/ai/crop-doctor', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'AI Crop Disease Detection service is unavailable because the server GEMINI_API_KEY is not configured.',
      unavailable: true,
    });
    return;
  }

  try {
    const { imageBase64, mimeType, cropHint, state, district, language } = req.body as {
      imageBase64?: string;
      mimeType?: string;
      cropHint?: string;
      state?: string;
      district?: string;
      language?: string;
    };

    if (!imageBase64 || typeof imageBase64 !== 'string') {
      res.status(400).json({ error: 'Please upload a valid crop leaf image.' });
      return;
    }

    const cleanMime = (mimeType || 'image/jpeg').toLowerCase();
    if (!ALLOWED_IMAGE_MIMES.has(cleanMime)) {
      res.status(400).json({ error: 'Unsupported image format. Please use JPEG, PNG, or WebP.' });
      return;
    }

    const base64Data = imageBase64.includes(',')
      ? imageBase64.split(',')[1]
      : imageBase64;

    if (!base64Data || base64Data.length < 100) {
      res.status(400).json({ error: 'Uploaded image appears empty or corrupted.' });
      return;
    }

    const promptText = `You are a senior Indian Plant Pathologist and KVK Agronomy Officer.
Analyze the uploaded crop or leaf image carefully.
Context from farmer:
- Crop hint (if provided): ${cropHint || 'Not specified — identify from image'}
- Location: ${district || 'Unknown District'}, ${state || 'India'}
- Preferred output language: ${language || 'English'} (write all descriptive explanations in this language while keeping scientific/chemical active ingredient names clear).

If the image is NOT a plant/leaf/crop, clearly set cropName to "Non-crop image detected", isHealthy to false, diseaseName to "Unable to diagnose — please upload a clear crop leaf photo", confidenceScore to 0, and explain in visibleSymptoms.
Otherwise provide an accurate, grounded diagnosis with realistic confidence score (0-100), visible symptoms observed in the photo, causes (fungal/bacterial/viral/nutrient/pest), preventive measures, organic and Indian-available chemical treatment options with practical guidance, safe handling precautions (mask, gloves, pre-harvest interval), and 14-day recovery monitoring steps.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: cleanMime === 'image/jpg' ? 'image/jpeg' : cleanMime,
              data: base64Data,
            },
          },
          { text: promptText },
        ],
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            cropName: { type: Type.STRING },
            isHealthy: { type: Type.BOOLEAN },
            diseaseName: { type: Type.STRING },
            severity: { type: Type.STRING },
            confidenceScore: { type: Type.NUMBER },
            visibleSymptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
            possibleCauses: { type: Type.ARRAY, items: { type: Type.STRING } },
            preventiveMeasures: { type: Type.ARRAY, items: { type: Type.STRING } },
            treatmentGuidance: {
              type: Type.OBJECT,
              properties: {
                organicOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                chemicalOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                applicationTiming: { type: Type.STRING },
              },
              required: ['organicOptions', 'chemicalOptions', 'applicationTiming'],
            },
            handlingPrecautions: { type: Type.ARRAY, items: { type: Type.STRING } },
            recoveryMonitoring: { type: Type.ARRAY, items: { type: Type.STRING } },
            localAdvisory: { type: Type.STRING },
          },
          required: [
            'cropName',
            'isHealthy',
            'diseaseName',
            'severity',
            'confidenceScore',
            'visibleSymptoms',
            'possibleCauses',
            'preventiveMeasures',
            'treatmentGuidance',
            'handlingPrecautions',
            'recoveryMonitoring',
            'localAdvisory',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.status(502).json({ error: 'Model returned an empty diagnosis response.' });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json(parsed);
  } catch (error) {
    console.error('Crop Doctor Gemini error:', error);
    res.status(500).json({
      error: 'Failed to analyze crop leaf image. Please try again with a clear daylight photo.',
    });
  }
});

// 3. AI Crop Recommendation Engine
app.post('/api/ai/crop-recommend', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Crop Recommendation service is unavailable because GEMINI_API_KEY is not configured.',
      unavailable: true,
    });
    return;
  }

  try {
    const {
      soilType,
      ph,
      nitrogen,
      phosphorus,
      potassium,
      temperature,
      humidity,
      rainfall,
      state,
      district,
      irrigation,
      season,
      farmSizeAcres,
      language,
    } = req.body as Record<string, unknown>;

    const prompt = `You are an ICAR-certified Indian Agricultural Scientist specializing in regional crop selection.
Recommend the top 4 most profitable and agronomically suitable crops for an Indian farmer with these exact field conditions:
- State & District: ${district}, ${state}
- Farming Season: ${season}
- Soil Type: ${soilType}
- Soil pH: ${ph}
- Nitrogen (N): ${nitrogen} kg/ha
- Phosphorus (P): ${phosphorus} kg/ha
- Potassium (K): ${potassium} kg/ha
- Average Temperature: ${temperature}°C
- Relative Humidity: ${humidity}%
- Seasonal/Annual Rainfall: ${rainfall} mm
- Irrigation Availability: ${irrigation}
- Farm Size: ${farmSizeAcres || 2} acres
- Response Language: ${language || 'English'}

Prioritize crops actually grown and supported in ${district}, ${state} during ${season} season (e.g., Kharif paddy/cotton/soybean/maize/pulses, Rabi wheat/mustard/gram/onion, Zaid moong/vegetables). Provide realistic Indian yield per acre (quintals) and input cost in INR.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            agronomicSummary: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  cropName: { type: Type.STRING },
                  localHindiName: { type: Type.STRING },
                  suitabilityScore: { type: Type.NUMBER },
                  expectedDurationDays: { type: Type.STRING },
                  soilRequirements: { type: Type.STRING },
                  waterRequirements: { type: Type.STRING },
                  bestSowingPeriod: { type: Type.STRING },
                  expectedYieldPerAcre: { type: Type.STRING },
                  estimatedInputCostInr: { type: Type.STRING },
                  keyCultivationSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  marketOutlook: { type: Type.STRING },
                  whySuitable: { type: Type.STRING },
                },
                required: [
                  'cropName',
                  'localHindiName',
                  'suitabilityScore',
                  'expectedDurationDays',
                  'soilRequirements',
                  'waterRequirements',
                  'bestSowingPeriod',
                  'expectedYieldPerAcre',
                  'estimatedInputCostInr',
                  'keyCultivationSteps',
                  'marketOutlook',
                  'whySuitable',
                ],
              },
            },
          },
          required: ['agronomicSummary', 'recommendations'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (error) {
    console.error('Crop Recommend Gemini error:', error);
    res.status(500).json({ error: 'Unable to generate crop recommendations right now.' });
  }
});

// 4. Smart Soil Health Analysis (supports numeric inputs AND/OR uploaded Soil Health Card photo)
app.post('/api/ai/soil-analysis', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Soil Analysis service is unavailable because GEMINI_API_KEY is not configured.',
      unavailable: true,
    });
    return;
  }

  try {
    const {
      nitrogen,
      phosphorus,
      potassium,
      ph,
      organicCarbon,
      soilType,
      targetCrop,
      state,
      district,
      reportBase64,
      reportMimeType,
      reportText,
      language,
    } = req.body as {
      nitrogen?: number;
      phosphorus?: number;
      potassium?: number;
      ph?: number;
      organicCarbon?: number;
      soilType?: string;
      targetCrop?: string;
      state?: string;
      district?: string;
      reportBase64?: string;
      reportMimeType?: string;
      reportText?: string;
      language?: string;
    };

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

    if (reportBase64 && reportMimeType && ALLOWED_IMAGE_MIMES.has(reportMimeType.toLowerCase())) {
      const cleanData = reportBase64.includes(',') ? reportBase64.split(',')[1] : reportBase64;
      parts.push({
        inlineData: {
          mimeType: reportMimeType === 'image/jpg' ? 'image/jpeg' : reportMimeType,
          data: cleanData,
        },
      });
    }

    const promptText = `You are an Indian Soil Scientist analyzing soil health for a farmer.
Parameters provided:
- Location: ${district || 'Unknown'}, ${state || 'India'}
- Soil Type: ${soilType || 'Not specified'}
- Target Crop: ${targetCrop || 'General Kharif/Rabi crops'}
- Manual Soil Values: N=${nitrogen ?? 'N/A'} kg/ha, P=${phosphorus ?? 'N/A'} kg/ha, K=${potassium ?? 'N/A'} kg/ha, pH=${ph ?? 'N/A'}, Organic Carbon=${organicCarbon ?? 'N/A'}%
- Additional Report Notes/Text: ${reportText || 'None'}
- Language: ${language || 'English'}

If an image of a Soil Health Card or lab report is attached, extract the N, P, K, pH, and Organic Carbon numbers into extractedValues; otherwise mirror the provided numbers in extractedValues.
Evaluate each nutrient against standard Indian Soil Health Card thresholds (N: Low <280, Medium 280-560, High >560 kg/ha; P: Low <10, Medium 10-25, High >25 kg/ha; K: Low <108, Medium 108-280, High >280 kg/ha; pH: Acidic <6.5, Neutral 6.5-7.5, Alkaline >7.5).
Provide actionable stage-wise fertilizer schedules using Indian fertilizers (Urea 46% N, DAP 18-46-0, SSP, MOP 60% K2O, Gypsum/Lime, Zinc Sulphate, Vermicompost/FYM) in kg per acre.`;

    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: { parts },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallHealthScore: { type: Type.NUMBER },
            healthRating: { type: Type.STRING },
            summary: { type: Type.STRING },
            extractedValues: {
              type: Type.OBJECT,
              properties: {
                nitrogen: { type: Type.NUMBER },
                phosphorus: { type: Type.NUMBER },
                potassium: { type: Type.NUMBER },
                ph: { type: Type.NUMBER },
                organicCarbon: { type: Type.NUMBER },
              },
              required: ['nitrogen', 'phosphorus', 'potassium', 'ph'],
            },
            nutrients: {
              type: Type.OBJECT,
              properties: {
                nitrogen: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.NUMBER },
                    unit: { type: Type.STRING },
                    status: { type: Type.STRING },
                    guidance: { type: Type.STRING },
                  },
                  required: ['level', 'unit', 'status', 'guidance'],
                },
                phosphorus: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.NUMBER },
                    unit: { type: Type.STRING },
                    status: { type: Type.STRING },
                    guidance: { type: Type.STRING },
                  },
                  required: ['level', 'unit', 'status', 'guidance'],
                },
                potassium: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.NUMBER },
                    unit: { type: Type.STRING },
                    status: { type: Type.STRING },
                    guidance: { type: Type.STRING },
                  },
                  required: ['level', 'unit', 'status', 'guidance'],
                },
                ph: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.NUMBER },
                    unit: { type: Type.STRING },
                    status: { type: Type.STRING },
                    guidance: { type: Type.STRING },
                  },
                  required: ['level', 'unit', 'status', 'guidance'],
                },
              },
              required: ['nitrogen', 'phosphorus', 'potassium', 'ph'],
            },
            soilImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
            organicAmendments: { type: Type.ARRAY, items: { type: Type.STRING } },
            fertilizerSchedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stage: { type: Type.STRING },
                  timing: { type: Type.STRING },
                  fertilizers: { type: Type.STRING },
                  dosagePerAcre: { type: Type.STRING },
                  notes: { type: Type.STRING },
                },
                required: ['stage', 'timing', 'fertilizers', 'dosagePerAcre', 'notes'],
              },
            },
          },
          required: [
            'overallHealthScore',
            'healthRating',
            'summary',
            'extractedValues',
            'nutrients',
            'soilImprovements',
            'organicAmendments',
            'fertilizerSchedule',
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (error) {
    console.error('Soil Analysis Gemini error:', error);
    res.status(500).json({ error: 'Unable to complete soil health analysis right now.' });
  }
});

// 5. Smart Irrigation Assistant
app.post('/api/ai/irrigation', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Irrigation Assistant is unavailable because GEMINI_API_KEY is not configured.',
      unavailable: true,
    });
    return;
  }

  try {
    const {
      crop,
      growthStage,
      soilType,
      soilMoisturePercent,
      irrigationMethod,
      state,
      district,
      weatherForecast,
      language,
    } = req.body as Record<string, unknown>;

    const prompt = `You are an Indian Irrigation Agronomist. Create a practical 7-day irrigation schedule and water management plan.
Field details:
- Crop: ${crop}
- Growth Stage: ${growthStage}
- Soil Type: ${soilType}
- Current Soil Moisture: ${soilMoisturePercent}%
- Irrigation Method: ${irrigationMethod}
- Location: ${district}, ${state}
- Live 7-Day Weather & ET0 Data: ${JSON.stringify(weatherForecast || 'Not provided')}
- Language: ${language || 'English'}

Be very practical: specify exact water depth in mm, approximate pump/drip run duration per acre, whether to hold irrigation due to forecast rain, and real Indian water conservation practices (like AWD for paddy, drip fertigation, or alternate-furrow irrigation).`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            irrigateToday: { type: Type.BOOLEAN },
            urgency: { type: Type.STRING },
            recommendedWaterMm: { type: Type.NUMBER },
            recommendedDurationMinutes: { type: Type.NUMBER },
            nextIrrigationDate: { type: Type.STRING },
            methodRecommendation: { type: Type.STRING },
            rainAdjustmentNote: { type: Type.STRING },
            schedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  action: { type: Type.STRING },
                  waterMm: { type: Type.NUMBER },
                  reason: { type: Type.STRING },
                },
                required: ['day', 'action', 'waterMm', 'reason'],
              },
            },
            waterConservationTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: [
            'irrigateToday',
            'urgency',
            'recommendedWaterMm',
            'recommendedDurationMinutes',
            'nextIrrigationDate',
            'methodRecommendation',
            'rainAdjustmentNote',
            'schedule',
            'waterConservationTips',
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (error) {
    console.error('Irrigation Gemini error:', error);
    res.status(500).json({ error: 'Unable to generate irrigation schedule right now.' });
  }
});

// 6. CropGPT Multilingual Conversational Assistant
app.post('/api/ai/chat', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'CropGPT Chat service is unavailable because GEMINI_API_KEY is not configured.',
      unavailable: true,
    });
    return;
  }

  try {
    const { messages, language, farmerContext } = req.body as {
      messages?: Array<{ role: 'user' | 'assistant'; content: string }>;
      language?: string;
      farmerContext?: {
        name?: string;
        state?: string;
        district?: string;
        primaryCrop?: string;
        currentSeason?: string;
        soilType?: string;
        farmSizeAcres?: number;
      };
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Message history is required.' });
      return;
    }

    const latestUserMessage = messages[messages.length - 1]?.content?.trim();
    if (!latestUserMessage) {
      res.status(400).json({ error: 'Please enter a question.' });
      return;
    }

    const historyText = messages
      .slice(-8, -1)
      .map((m) => `${m.role === 'user' ? 'Farmer' : 'CropGPT'}: ${m.content}`)
      .join('\n');

    const systemInstruction = `You are CropGPT, a trusted, warm, and practical AI agricultural advisor built specifically for Indian farmers.
Farmer Context:
- Name: ${farmerContext?.name || 'Farmer'}
- Location: ${farmerContext?.district || 'India'}, ${farmerContext?.state || ''}
- Primary Crop: ${farmerContext?.primaryCrop || 'General Crops'}
- Season: ${farmerContext?.currentSeason || 'Kharif/Rabi'}
- Soil: ${farmerContext?.soilType || 'Regional Soil'}
- Farm Size: ${farmerContext?.farmSizeAcres || 'Small/Medium'} acres

Instructions:
1. Respond ENTIRELY in ${language || 'English'} (using native script such as Devanagari for Hindi/Marathi, Telugu script for Telugu, Tamil script for Tamil, etc., when that language is selected).
2. Keep explanations simple, respectful, jargon-free, and practical for real Indian farming conditions.
3. Give concrete dosages per acre, organic + chemical options, and mention safety precautions or KVK/helpline guidance when appropriate.
4. Keep answers structured cleanly with short bullet points so farmers can read or listen via text-to-speech easily.`;

    const fullPrompt = historyText
      ? `Recent conversation:\n${historyText}\n\nLatest question from farmer:\n${latestUserMessage}`
      : latestUserMessage;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: fullPrompt,
      config: {
        systemInstruction,
      },
    });

    res.json({
      reply: (response.text ?? '').trim() || 'I could not generate a response. Please try again.',
    });
  } catch (error) {
    console.error('Chat Gemini error:', error);
    res.status(500).json({ error: 'CropGPT Assistant encountered an error. Please try again.' });
  }
});

// 7. Mandi & MSP Market Prices + Optional AI Market Forecast (distinctly separated)
app.get('/api/mandi-prices', (req: Request, res: Response) => {
  const state = typeof req.query.state === 'string' ? req.query.state.trim() : '';
  const crop = typeof req.query.crop === 'string' ? req.query.crop.trim() : '';
  const district = typeof req.query.district === 'string' ? req.query.district.trim() : '';

  let filtered = MANDI_REFERENCE_DATA;
  if (state && state !== 'All') {
    filtered = filtered.filter((m) => m.state.toLowerCase() === state.toLowerCase());
  }
  if (district && district !== 'All') {
    filtered = filtered.filter((m) => m.district.toLowerCase() === district.toLowerCase());
  }
  if (crop && crop !== 'All') {
    filtered = filtered.filter((m) => m.crop.toLowerCase().includes(crop.toLowerCase()));
  }

  res.json({
    dataSourceType: 'Verified Reference Mandi & GoI 2025-26 MSP Benchmark',
    disclaimer:
      'Displayed prices are verified Indian mandi reference benchmarks and Government of India MSP rates (INR/Quintal). Forecasts are separate.',
    records: filtered,
  });
});

app.post('/api/ai/market-forecast', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Market Outlook is unavailable because GEMINI_API_KEY is not configured.',
      unavailable: true,
    });
    return;
  }

  try {
    const { crop, state, currentModalPrice, msp } = req.body as {
      crop?: string;
      state?: string;
      currentModalPrice?: number;
      msp?: number | null;
    };

    const prompt = `Provide a concise, practical Indian agricultural market outlook (clearly an advisory forecast, not a guarantee) for ${crop || 'Paddy'} in ${state || 'India'}.
Current reference modal price: ₹${currentModalPrice || 2400}/quintal. GoI MSP: ${msp ? `₹${msp}/quintal` : 'Not covered under MSP'}.
Include: short-term 30-day direction (Steady / Mildly Firm / Seasonal Pressure), selling vs storage guidance (including e-NAM & warehouse receipt options), and key price drivers (arrivals, weather, export/procurement).`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            outlookDirection: { type: Type.STRING },
            summary: { type: Type.STRING },
            sellingStrategy: { type: Type.STRING },
            keyDrivers: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['outlookDirection', 'summary', 'sellingStrategy', 'keyDrivers'],
        },
      },
    });

    res.json({
      isForecast: true,
      ...JSON.parse((response.text ?? '{}').trim()),
    });
  } catch (error) {
    console.error('Market Forecast Gemini error:', error);
    res.status(500).json({ error: 'Unable to generate AI market outlook right now.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CropGPT server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
