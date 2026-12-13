import {
  AlertTriangle,
  Languages,
  Loader2,
  Mic,
  MicOff,
  Send,
  Sprout,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS } from '../data/indianAgriculture';
import type { ChatMessage, FarmerProfile, SupportedLanguage } from '../types/cropgpt';

interface CropChatViewProps {
  farmerProfile: FarmerProfile | null;
  defaultLanguage: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
}

const SAMPLE_QUESTIONS = [
  'Which crop is suitable for my soil in this season?',
  'Why are my plant leaves turning yellow from the tips?',
  'When should I irrigate my paddy field using AWD?',
  'Which fertilizer schedule is suitable for cotton?',
  'How can I prevent pest attacks naturally without heavy sprays?',
];

export function CropChatView({
  farmerProfile,
  defaultLanguage,
  onChangeLanguage,
}: CropChatViewProps) {
  const [language, setLanguage] = useState<SupportedLanguage>(defaultLanguage);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      language: defaultLanguage,
      timestamp: new Date().toISOString(),
      content: `Namaste${farmerProfile ? ` ${farmerProfile.name}` : ''}! I am CropGPT, your digital farming assistant. Ask me anything about ${farmerProfile?.primaryCrop || 'crops'}, soil nutrients, irrigation timing, pest control, or mandi decisions in your preferred Indian language.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [listening, setListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const langMeta =
    LANGUAGE_OPTIONS.find((l) => l.value === language) ?? LANGUAGE_OPTIONS[0];

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setError('');
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      language,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
          language,
          farmerContext: farmerProfile
            ? {
                name: farmerProfile.name,
                state: farmerProfile.state,
                district: farmerProfile.district,
                primaryCrop: farmerProfile.primaryCrop,
                currentSeason: farmerProfile.currentSeason,
                soilType: farmerProfile.soilType,
                farmSizeAcres: farmerProfile.farmSizeAcres,
              }
            : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'CropGPT Chat service is currently unavailable.');
        return;
      }

      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        language,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setError('Network error while contacting CropGPT Assistant.');
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const SpeechRecognition =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Voice dictation is not supported in this browser. Please type your question.');
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognition as any)();
    recognition.lang = langMeta.speechLocale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setError('');
      setListening(true);
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => {
      setListening(false);
      setError('Could not capture microphone audio. Check browser microphone permissions.');
    };
    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const toggleSpeak = (msg: ChatMessage) => {
    if (!('speechSynthesis' in window)) return;
    if (speakingId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(msg.content);
    const matchedLang = LANGUAGE_OPTIONS.find((l) => l.value === msg.language);
    utterance.lang = matchedLang?.speechLocale || 'en-IN';
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#DDE5D9] pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#15803D]">
            Multilingual Voice &amp; Text Agronomy Advisor
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
            CropGPT AI Farming Assistant
          </h1>
          <p className="mt-1 text-sm text-[#4B5E52]">
            Context-aware guidance in 10 Indian languages with voice dictation and audio playback.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Languages className="h-4 w-4 text-[#14532D]" />
          <select
            value={language}
            onChange={(e) => {
              const next = e.target.value as SupportedLanguage;
              setLanguage(next);
              onChangeLanguage(next);
            }}
            className="rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm font-medium text-[#142018] focus:border-[#15803D] focus:outline-none"
          >
            {LANGUAGE_OPTIONS.map((l) => (
              <option key={l.value} value={l.value}>
                {l.nativeLabel} ({l.value})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex flex-wrap gap-2">
        {SAMPLE_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendMessage(q)}
            className="rounded-lg border border-[#DDE5D9] bg-white px-3 py-1.5 text-xs font-medium text-[#334338] hover:border-[#15803D] hover:bg-[#EEF6F0] transition-colors cursor-pointer text-left"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Viewport */}
      <div className="rounded-2xl border border-[#DDE5D9] bg-white flex flex-col h-[540px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#14532D] text-white'
                    : 'border border-[#DDE5D9] bg-[#F7F8F5] text-[#142018]'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="flex items-center justify-between gap-4 mb-1.5 pb-1.5 border-b border-[#E5ECE2]">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14532D]">
                      <Sprout className="h-3.5 w-3.5" />
                      CropGPT · {msg.language}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSpeak(msg)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#415346] hover:text-[#14532D] cursor-pointer"
                    >
                      {speakingId === msg.id ? (
                        <>
                          <VolumeX className="h-3.5 w-3.5" />
                          <span>Stop</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>Listen</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-[#DDE5D9] bg-[#F7F8F5] px-4 py-3 text-sm text-[#4B5E52] inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-[#15803D]" />
                <span>Preparing practical guidance in {language}...</span>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="mx-5 mb-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-900 flex items-center gap-2">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-700" />
            <span>{error}</span>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="border-t border-[#DDE5D9] p-3.5 flex items-center gap-2.5 bg-[#F7F8F5]/70 rounded-b-2xl"
        >
          <button
            type="button"
            onClick={toggleVoiceInput}
            title={`Speak in ${language}`}
            className={`h-10 w-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              listening
                ? 'border-red-500 bg-red-50 text-red-700'
                : 'border-[#CBD6C6] bg-white text-[#14532D] hover:bg-[#EEF2EB]'
            }`}
          >
            {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              listening
                ? `Listening in ${language}...`
                : `Ask your farming question in ${language}...`
            }
            className="flex-1 rounded-lg border border-[#CBD6C6] bg-white px-3.5 py-2.5 text-sm text-[#142018] focus:border-[#15803D] focus:outline-none"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50 cursor-pointer shrink-0"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
