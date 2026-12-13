import { CheckCircle2, Phone, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import {
  INDIAN_STATES_DATA,
  IRRIGATION_SOURCES,
  LANGUAGE_OPTIONS,
  SOIL_TYPES,
} from '../data/indianAgriculture';
import { DEFAULT_DEMO_PROFILE } from '../lib/storage';
import type { FarmerProfile, FarmingSeason, SupportedLanguage } from '../types/cropgpt';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: (profile: FarmerProfile) => void;
}

export function AuthModal({ isOpen, onClose, onAuthenticated }: AuthModalProps) {
  const [step, setStep] = useState<'mobile' | 'otp' | 'profile'>('mobile');
  const [mobile, setMobile] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [error, setError] = useState('');

  // Profile fields
  const [name, setName] = useState('');
  const [village, setVillage] = useState('');
  const [state, setState] = useState('Punjab');
  const [district, setDistrict] = useState('Ludhiana');
  const [farmSizeAcres, setFarmSizeAcres] = useState('4');
  const [soilType, setSoilType] = useState('Alluvial Soil');
  const [irrigationSource, setIrrigationSource] = useState('Canal Irrigation');
  const [primaryCrop, setPrimaryCrop] = useState('Wheat');
  const [currentSeason, setCurrentSeason] = useState<FarmingSeason>('Rabi');
  const [preferredLanguage, setPreferredLanguage] = useState<SupportedLanguage>('English');

  if (!isOpen) return null;

  const selectedStateObj =
    INDIAN_STATES_DATA.find((s) => s.state === state) ?? INDIAN_STATES_DATA[0];

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setError('Enter a valid 10-digit Indian mobile number starting with 6–9.');
      return;
    }
    setError('');
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpInput(code);
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() !== generatedOtp) {
      setError('OTP code does not match. Please enter the 6-digit verification code.');
      return;
    }
    setError('');
    setStep('profile');
  };

  const handleCompleteProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const profile: FarmerProfile = {
      id: `farmer-${Date.now()}`,
      name: name.trim(),
      mobile: mobile.replace(/\D/g, ''),
      village: village.trim() || district,
      state,
      district,
      farmSizeAcres: Math.max(0.25, Number(farmSizeAcres) || 2),
      soilType,
      irrigationSource,
      primaryCrop: primaryCrop.trim() || 'Wheat',
      currentSeason,
      preferredLanguage,
      verifiedAt: new Date().toISOString(),
    };
    onAuthenticated(profile);
    onClose();
  };

  const handleDemoLogin = () => {
    onAuthenticated(DEFAULT_DEMO_PROFILE);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2E1A]/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg rounded-2xl border border-[#DDE5D9] bg-white p-6 sm:p-8 shadow-xl max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign-in modal"
          className="absolute right-4 top-4 rounded-lg p-2 text-[#5D7064] hover:bg-[#EEF2EB] hover:text-[#142018]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4">
          <img
            src="/assets/aistudio/image_9fe87197.png"
            alt="CropGPT"
            className="h-11 w-auto object-contain mb-2"
          />
          <h2 className="font-display text-xl font-bold text-[#142018]">
            Farmer Sign In &amp; Registration
          </h2>
          <p className="text-xs text-[#5D7064]">
            Local device account · Offline-friendly storage
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
            {error}
          </div>
        )}

        {step === 'mobile' && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#2A3B2F] mb-1.5">
                Mobile Number (India +91)
              </label>
              <div className="flex items-center rounded-lg border border-[#CBD6C6] bg-white focus-within:border-[#15803D] focus-within:ring-2 focus-within:ring-[#15803D]/20">
                <span className="px-3 text-sm font-mono-nums text-[#5D7064] border-r border-[#E2E8DF]">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="9876543210"
                  className="w-full px-3 py-2.5 text-sm text-[#142018] focus:outline-none font-mono-nums"
                  required
                />
                <Phone className="h-4 w-4 text-[#6E8274] mr-3 shrink-0" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
            >
              Send Verification OTP
            </button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E2E8DF]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-[#5D7064]">or explore immediately</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-4 py-2.5 text-sm font-semibold text-[#14532D] hover:bg-[#EEF2EB] transition-colors cursor-pointer"
            >
              Continue with Sample Farmer Profile (Ludhiana, Punjab)
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="rounded-lg border border-[#CBE2D0] bg-[#EEF6F0] p-3.5 text-sm text-[#14532D]">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Local Device OTP Verification</span>
              </div>
              <p className="mt-1 text-xs text-[#2D5038]">
                Verification code for +91 {mobile}:{' '}
                <strong className="font-mono-nums text-sm tracking-wider">{generatedOtp}</strong>
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2A3B2F] mb-1.5">
                Enter 6-Digit OTP
              </label>
              <input
                type="text"
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3.5 py-2.5 text-center text-lg font-mono-nums tracking-[0.25em] text-[#142018] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep('mobile')}
                className="w-1/3 rounded-lg border border-[#CBD6C6] px-4 py-2.5 text-sm font-medium text-[#334338] hover:bg-[#F7F8F5]"
              >
                Back
              </button>
              <button
                type="submit"
                className="w-2/3 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
              >
                Verify & Continue
              </button>
            </div>
          </form>
        )}

        {step === 'profile' && (
          <form onSubmit={handleCompleteProfile} className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#15803D]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Mobile verified (+91 {mobile}) — Set your farm preferences</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ramesh Kumar"
                  className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">
                  Village / Taluka
                </label>
                <input
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder="e.g., Khanna"
                  className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">State</label>
                <select
                  value={state}
                  onChange={(e) => {
                    const nextState = e.target.value;
                    setState(nextState);
                    const found = INDIAN_STATES_DATA.find((s) => s.state === nextState);
                    if (found?.districts[0]) {
                      setDistrict(found.districts[0].name);
                    }
                  }}
                  className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                >
                  {INDIAN_STATES_DATA.map((s) => (
                    <option key={s.state} value={s.state}>
                      {s.state}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">District</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                >
                  {selectedStateObj.districts.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">
                  Farm Size (Acres)
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0.25"
                  value={farmSizeAcres}
                  onChange={(e) => setFarmSizeAcres(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">
                  Primary Crop
                </label>
                <input
                  type="text"
                  value={primaryCrop}
                  onChange={(e) => setPrimaryCrop(e.target.value)}
                  placeholder="Wheat, Paddy, Cotton..."
                  className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">Soil Type</label>
                <select
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                >
                  {SOIL_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">
                  Irrigation Source
                </label>
                <select
                  value={irrigationSource}
                  onChange={(e) => setIrrigationSource(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                >
                  {IRRIGATION_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">
                  Current Season
                </label>
                <select
                  value={currentSeason}
                  onChange={(e) => setCurrentSeason(e.target.value as FarmingSeason)}
                  className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                >
                  <option value="Kharif">Kharif (Monsoon)</option>
                  <option value="Rabi">Rabi (Winter)</option>
                  <option value="Zaid">Zaid (Summer)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334338] mb-1">
                  Preferred Language
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as SupportedLanguage)}
                  className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                >
                  {LANGUAGE_OPTIONS.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.nativeLabel} ({lang.value})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              Create Farmer Workspace
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
