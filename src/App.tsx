import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Settings,
  ArrowLeft,
  Sparkles,
  Delete,
  HeartHandshake,
  ShieldAlert,
  Phone,
  MapPin,
  Clock,
  Send,
  Smartphone,
  EyeOff,
  Scale,
  Stethoscope,
  Home,
  Headphones,
  MessageCircleHeart,
  ChevronDown,
  Info,
  CheckCircle2,
  X,
  Leaf,
  Search,
  Navigation,
  LocateFixed,
  ExternalLink,
  AlertTriangle,
  Globe,
  Building2,
  Siren,
  Ambulance,
  Flame,
  Users,
  Activity,
  HeartPulse,
  LifeBuoy,
  Shield,
  Monitor,
  Languages,
  Check,
  Mic,
  MicOff,
  Volume2,
  Square
} from 'lucide-react';
import {
  REGIONS_AND_SUBCITIES,
  SUPPORT_CATEGORY_DEFS,
  SUPPORT_DIRECTORY,
  type SupportContact,
  type VerificationStatus
} from './data/supportDirectory';
import {
  AM_BADGE_MAP,
  CHAT_VOICE_LANGUAGES,
  PURE_GAME_COPY,
  SAFE_SPACE_COPY,
  STRICT_TRIGGER_WORDS,
  buildChatGreetingForVoiceLang,
  buildVoiceOfflineFallback,
  getChatVoiceMeta,
  type AppLang,
  type ChatVoiceLang,
  type EmotionLabel,
  type SafeLang
} from './data/safeSpaceCopy';

// Minimal Web Speech API browser typing for strict TypeScript
interface BrowserSpeechRecognitionEvent {
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
}

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

// ============================================================================
// 1. DATA & CONSTANTS (STRICTLY IN-MEMORY, ZERO PERSISTENCE)
// ============================================================================

// Category icon mapping for Find Support filters
const CATEGORY_ICON_MAP = {
  shield: ShieldAlert,
  siren: Siren,
  headphones: Headphones,
  stethoscope: Stethoscope,
  heart: HeartHandshake,
  ambulance: Ambulance,
  badge: Shield,
  flame: Flame,
  users: Users,
  activity: Activity,
  building: Building2,
  scale: Scale,
  home: Home,
  heartpulse: HeartPulse,
  hand: HeartHandshake,
  lifebuoy: LifeBuoy
} as const;

const SUPPORT_CATEGORIES = SUPPORT_CATEGORY_DEFS.map((cat) => ({
  ...cat,
  icon: CATEGORY_ICON_MAP[cat.iconKey]
}));

// Haversine distance in kilometers for optional nearby sorting
function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function getDirectionsUrl(contact: SupportContact): string {
  if (contact.coordinates) {
    return `https://www.google.com/maps/search/?api=1&query=${contact.coordinates.lat},${contact.coordinates.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`;
}

function getVerificationBadgeMeta(
  status: VerificationStatus,
  lang: SafeLang
): {
  label: string;
  className: string;
} {
  const labels = SAFE_SPACE_COPY[lang].verificationLabels;
  if (status === 'verified') {
    return {
      label: labels.verified,
      className: 'bg-[#88A896]/20 text-[#243442] border-[#88A896]/50'
    };
  }
  if (status === 'legacy_regional_listing') {
    return {
      label: labels.legacy_regional_listing,
      className: 'bg-[#F6E9EA] text-[#8F424A] border-[#E4C8CB]'
    };
  }
  return {
    label: labels.needs_verification,
    className: 'bg-[#E6EEF2] text-[#5A6D7C] border-[#D6E2E9]'
  };
}

// Minimalist Line-Art Botanical Leaf Emblem & Flourish SVGs (Enqoklsh Theme)
const BotanicalMarkSVG = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg
    viewBox="0 0 36 36"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M18 4C11 10 8 17 8 23C8 27.5 12.5 31 18 31C23.5 31 28 27.5 28 23C28 17 25 10 18 4Z"
      stroke="#88A896"
      strokeWidth="1.4"
      fill="#F4F7F9"
    />
    <path
      d="M18 6V30M18 13L13 18M18 18L23 22M18 22L13 26"
      stroke="#6B8BA4"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const BotanicalCornerFlourish = ({ flip = false }: { flip?: boolean }) => (
  <svg
    viewBox="0 0 120 90"
    className={`w-24 h-20 opacity-35 pointer-events-none select-none ${
      flip ? 'scale-x-[-1]' : ''
    }`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M6 84C24 62 46 42 84 22"
      stroke="#5A6D7C"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M28 64C22 52 24 41 33 36C37 46 35 56 28 64Z"
      fill="#6B8BA4"
      fillOpacity="0.4"
    />
    <path
      d="M48 48C42 36 45 25 55 21C58 31 55 41 48 48Z"
      fill="#88A896"
      fillOpacity="0.45"
    />
    <path
      d="M36 62C48 60 58 63 62 71C51 73 42 70 36 62Z"
      fill="#6B8BA4"
      fillOpacity="0.32"
    />
    <path
      d="M64 36C75 33 85 36 90 44C79 46 70 43 64 36Z"
      fill="#88A896"
      fillOpacity="0.38"
    />
  </svg>
);

const BotanicalDivider = () => (
  <div className="flex items-center justify-center gap-3 my-1" aria-hidden="true">
    <span className="h-[1px] w-14 bg-[#D6E2E9]" />
    <Leaf className="w-3.5 h-3.5 text-[#6B8BA4]" strokeWidth={1.6} />
    <span className="h-[1px] w-14 bg-[#D6E2E9]" />
  </div>
);

// ============================================================================
// 2. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation State: opens directly in 'game' (Camouflage) | 'hub' (Safe Landing) | 'directory' (Support) | 'chat' (AI Listener)
  const [view, setView] = useState<'game' | 'hub' | 'directory' | 'chat'>('game');
  // Layout Preview Mode: defaults to Desktop on laptop/wide screens, switchable to Mobile frame anytime
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop'
  );
  const isMobileFrame = viewMode === 'mobile';

  // Strict Single-Language State (In-memory only: 'am' | 'om' | 'ti' | 'en')
  const [selectedLanguage, setSelectedLanguage] = useState<AppLang>('am');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const safeLang: AppLang = selectedLanguage;
  const isEthiopicScript = safeLang === 'am' || safeLang === 'ti';
  const copy = SAFE_SPACE_COPY[safeLang];
  const gameCopy = PURE_GAME_COPY[safeLang];

  const activeFontFamily = isEthiopicScript
    ? "'Noto Sans Ethiopic', 'Plus Jakarta Sans', system-ui, sans-serif"
    : "'Plus Jakarta Sans', 'Noto Sans Ethiopic', system-ui, sans-serif";

  useEffect(() => {
    document.documentElement.lang = safeLang;
    document.title = `${gameCopy.brandTitle} · ${gameCopy.subtitle}`;
  }, [safeLang, gameCopy.brandTitle, gameCopy.subtitle]);

  // Camouflage Game State (Volatile memory only)
  const [riddleIndex, setRiddleIndex] = useState(0);
  const [score, setScore] = useState(50);
  const [inputWord, setInputWord] = useState('');
  const [gameFeedback, setGameFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Secret Safe Space State (Volatile memory only - wiped completely on shake/exit)
  const [detectedEmotion, setDetectedEmotion] = useState<EmotionLabel | null>(null);
  const [selectedSubCity, setSelectedSubCity] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [directorySearch, setDirectorySearch] = useState('');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState<string | null>(null);
  const [expandedSourceId, setExpandedSourceId] = useState<string | null>(null);
  const [showEmergencyBar, setShowEmergencyBar] = useState(true);
  const [chatMessages, setChatMessages] = useState<Array<{ id: string; sender: 'user' | 'bot'; text: string; lang?: ChatVoiceLang }>>([]);
  const [chatInput, setChatInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [escapeToast, setEscapeToast] = useState(false);

  // Voice Input (Web Speech API) & Audio Playback (speechSynthesis) State
  const chatVoiceLang: ChatVoiceLang = safeLang;
  const chatVoiceMeta = useMemo(() => getChatVoiceMeta(chatVoiceLang), [chatVoiceLang]);

  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const [showSampleFallback, setShowSampleFallback] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const lastShakeTime = useRef(0);

  // Close header language dropdown on outside click or Escape key
  useEffect(() => {
    if (!isLangMenuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLangMenuOpen]);

  const stopVoiceInput = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onstart = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort();
      } catch {
        // Ignore abort errors on already-stopped recognition instances
      }
      recognitionRef.current = null;
    }
    setIsListeningVoice(false);
  }, []);

  const stopBotAudio = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech synthesis cancel errors
      }
    }
    setSpeakingMessageId(null);
  }, []);

  // Load installed browser TTS voices for automatic language matching
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        setAvailableVoices(voices);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      stopVoiceInput();
      stopBotAudio();
    };
  }, [stopVoiceInput, stopBotAudio]);

  // Switch active single language cleanly via the header dropdown button (in-memory only)
  const handleSelectLanguage = useCallback(
    (nextLang: AppLang) => {
      stopVoiceInput();
      stopBotAudio();
      setIsLangMenuOpen(false);
      if (nextLang === selectedLanguage) return;

      setSelectedLanguage(nextLang);
      setInputWord('');
      setGameFeedback(null);
      setShowHint(false);
      setChatInput('');
      setVoiceFeedback(null);
      setAudioNotice(null);
      setShowSampleFallback(false);
      setLocationMessage(null);

      if (view !== 'game') {
        setChatMessages([buildChatGreetingForVoiceLang(nextLang, detectedEmotion)]);
      }
    },
    [selectedLanguage, view, detectedEmotion, stopVoiceInput, stopBotAudio]
  );

  // Start / Stop Web Speech API Voice Input
  const handleToggleVoiceInput = () => {
    if (isListeningVoice) {
      stopVoiceInput();
      return;
    }

    stopBotAudio();
    setAudioNotice(null);
    setVoiceFeedback(null);
    setShowSampleFallback(false);

    const win = window as Window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!RecognitionCtor) {
      setVoiceFeedback(chatVoiceMeta.micUnsupportedMsg);
      setShowSampleFallback(true);
      return;
    }

    try {
      const recognition = new RecognitionCtor();
      recognition.lang = chatVoiceMeta.bcp47;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListeningVoice(true);
        setVoiceFeedback(chatVoiceMeta.micListeningLabel);
      };

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i += 1) {
          transcript += event.results[i][0]?.transcript || '';
        }
        const cleaned = transcript.trim();
        if (cleaned) {
          setChatInput(cleaned);
        }
      };

      recognition.onerror = (event) => {
        setIsListeningVoice(false);
        recognitionRef.current = null;
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setVoiceFeedback(chatVoiceMeta.micBlockedMsg);
          setShowSampleFallback(true);
        } else {
          setVoiceFeedback(chatVoiceMeta.micLangFallbackMsg);
          setShowSampleFallback(true);
        }
      };

      recognition.onend = () => {
        setIsListeningVoice(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      stopVoiceInput();
      setVoiceFeedback(chatVoiceMeta.micLangFallbackMsg);
      setShowSampleFallback(true);
    }
  };

  // Play / Stop Bot Reply Audio using browser speechSynthesis with voice matching
  const handleToggleSpeakMessage = (msgId: string, text: string, msgLang?: ChatVoiceLang) => {
    if (speakingMessageId === msgId) {
      stopBotAudio();
      return;
    }

    stopVoiceInput();
    stopBotAudio();
    setAudioNotice(null);

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioNotice(chatVoiceMeta.ttsUnsupportedMsg);
      return;
    }

    const targetLang = msgLang || chatVoiceLang;
    const targetMeta = getChatVoiceMeta(targetLang);
    const voices =
      availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();

    const exactVoice = voices.find(
      (v) => v.lang.toLowerCase() === targetMeta.bcp47.toLowerCase()
    );
    const prefixVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(targetMeta.code.toLowerCase())
    );
    const matchedVoice = exactVoice || prefixVoice || null;

    // If no matching local device voice is installed, show a calm status message and keep text readable
    if (!matchedVoice && (targetLang !== 'en' || voices.length > 0)) {
      setAudioNotice(targetMeta.ttsNoVoiceMsg);
      return;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = matchedVoice ? matchedVoice.lang : targetMeta.bcp47;
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
      utterance.rate = 0.95;
      utterance.onstart = () => {
        setSpeakingMessageId(msgId);
      };
      utterance.onend = () => {
        setSpeakingMessageId(null);
      };
      utterance.onerror = () => {
        setSpeakingMessageId(null);
        setAudioNotice(targetMeta.ttsNoVoiceMsg);
      };

      setSpeakingMessageId(msgId);
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeakingMessageId(null);
      setAudioNotice(targetMeta.ttsUnsupportedMsg);
    }
  };

  // --------------------------------------------------------------------------
  // ZERO-TRACE PANIC WIPE & ESCAPE FUNCTION
  // --------------------------------------------------------------------------
  const triggerPanicEscape = useCallback(() => {
    // 1. Immediately stop active mic & audio and wipe all sensitive state in volatile memory
    stopVoiceInput();
    stopBotAudio();
    setIsLangMenuOpen(false);
    setDetectedEmotion(null);
    setSelectedSubCity('all');
    setSelectedCategory('all');
    setDirectorySearch('');
    setUserLocation(null);
    setIsLocating(false);
    setLocationMessage(null);
    setExpandedSourceId(null);
    setChatMessages([]);
    setChatInput('');
    setIsBotTyping(false);
    setVoiceFeedback(null);
    setAudioNotice(null);
    setShowSampleFallback(false);
    setInputWord('');
    setGameFeedback(null);
    setShowHint(false);

    // 2. Snap immediately back to the active-language word game
    setView('game');

    // 3. Subtle visual confirmation (looks like a normal game reset)
    setEscapeToast(true);
    setTimeout(() => setEscapeToast(false), 2000);
  }, [stopVoiceInput, stopBotAudio]);

  // --------------------------------------------------------------------------
  // SHAKE-TO-ESCAPE HARDWARE LISTENER (DeviceMotion API)
  // --------------------------------------------------------------------------
  useEffect(() => {
    let lastX: number | null = null;
    let lastY: number | null = null;
    let lastZ: number | null = null;
    const SHAKE_THRESHOLD = 18;

    const handleDeviceMotion = (event: DeviceMotionEvent) => {
      if (view === 'game') return;
      const acc = event.accelerationIncludingGravity || event.acceleration;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;

      const { x, y, z } = acc;
      if (lastX !== null && lastY !== null && lastZ !== null) {
        const deltaX = Math.abs(x - lastX);
        const deltaY = Math.abs(y - lastY);
        const deltaZ = Math.abs(z - lastZ);

        if (
          (deltaX > SHAKE_THRESHOLD && deltaY > SHAKE_THRESHOLD) ||
          (deltaX > SHAKE_THRESHOLD && deltaZ > SHAKE_THRESHOLD) ||
          (deltaY > SHAKE_THRESHOLD && deltaZ > SHAKE_THRESHOLD)
        ) {
          const now = Date.now();
          if (now - lastShakeTime.current > 1000) {
            lastShakeTime.current = now;
            triggerPanicEscape();
          }
        }
      }
      lastX = x;
      lastY = y;
      lastZ = z;
    };

    window.addEventListener('devicemotion', handleDeviceMotion);
    return () => window.removeEventListener('devicemotion', handleDeviceMotion);
  }, [view, triggerPanicEscape]);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isBotTyping]);

  // --------------------------------------------------------------------------
  // CAMOUFLAGE GAME HANDLERS (STRICTLY IN ACTIVE LANGUAGE)
  // --------------------------------------------------------------------------
  const activeRiddles = gameCopy.riddles;
  const currentRiddle = activeRiddles[riddleIndex % activeRiddles.length];

  const handleTileClick = (char: string) => {
    setInputWord((prev) => prev + char);
    setGameFeedback(null);
  };

  const handleBackspace = () => {
    setInputWord((prev) => prev.slice(0, -1));
    setGameFeedback(null);
  };

  const handleGameSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = inputWord.trim().toLowerCase();
    if (!cleaned) return;

    // 1. Check for Secret Emotional / Distress Trigger Words strictly in the active language
    const activeTriggerMap = STRICT_TRIGGER_WORDS[safeLang];
    const matchedTrigger = Object.keys(activeTriggerMap).find(
      (key) => cleaned === key.toLowerCase() || cleaned.includes(key.toLowerCase())
    );

    if (matchedTrigger) {
      const emotionObj = activeTriggerMap[matchedTrigger];
      setDetectedEmotion(emotionObj);
      setInputWord('');
      setGameFeedback(null);

      // Initialize strictly single-language empathetic greeting matching the active language
      setChatMessages([buildChatGreetingForVoiceLang(safeLang, emotionObj)]);

      // Silently transition to the Safe Space Hub
      setView('hub');
      return;
    }

    // 2. Normal Game Logic (Strictly in active language)
    if (cleaned === currentRiddle.answer.toLowerCase()) {
      setScore((prev) => prev + 10);
      setGameFeedback({
        type: 'success',
        text: gameCopy.correctFeedback
      });
      setTimeout(() => {
        setRiddleIndex((prev) => (prev + 1) % activeRiddles.length);
        setInputWord('');
        setGameFeedback(null);
        setShowHint(false);
      }, 1100);
    } else {
      setGameFeedback({
        type: 'error',
        text: gameCopy.tryAgainFeedback
      });
    }
  };

  // --------------------------------------------------------------------------
  // EMPATHETIC AI LISTENER CHAT HANDLER (4-LANGUAGE GEMINI + SAFE FALLBACK)
  // --------------------------------------------------------------------------
  const handleSendChatMessage = async (customText: string | null = null) => {
    const textToSend = (customText ?? chatInput).trim();
    if (!textToSend || isBotTyping) return;

    stopVoiceInput();
    stopBotAudio();
    setVoiceFeedback(null);
    setAudioNotice(null);
    setShowSampleFallback(false);

    const activeLang: ChatVoiceLang = chatVoiceLang;
    const activeMeta = getChatVoiceMeta(activeLang);
    const userMsg = {
      id: Date.now().toString(),
      sender: 'user' as const,
      text: textToSend,
      lang: activeLang
    };

    setChatMessages((prev) => [...prev, userMsg]);
    if (!customText) setChatInput('');
    setIsBotTyping(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      if (!apiKey) throw new Error('API fallback');
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const systemPrompt = `You are a compassionate, trauma-informed, confidential Ethiopian GBV support companion.
Rules:
- Respond 100% STRICTLY in warm, gentle ${activeMeta.englishName} (${activeMeta.label}, BCP-47: ${activeMeta.bcp47}) ONLY. Do NOT mix in other languages or bilingual translations.
- Validate her feelings without judgment. Never blame the survivor.
- Keep responses calm, clear, and concise (2-4 short sentences).
- Remind her she is not alone and that confidential support (such as 7711 or local Ethiopian One-Stop Centers) is available whenever she is ready.
- Do not ask for her real name, address, phone number, or identifying details.`;

      const initialFeeling = detectedEmotion
        ? detectedEmotion[activeLang]
        : activeLang === 'en'
          ? 'Distress'
          : activeLang === 'om'
            ? 'Yaaddoo'
            : 'ጭንቀት';

      const payload = {
        contents: [
          {
            parts: [
              {
                text: `Initial feeling: ${initialFeeling}. User message: ${textToSend}`
              }
            ]
          }
        ],
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        }
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('API fallback');

      const result = await response.json();
      const replyText = result?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

      if (replyText) {
        setChatMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'bot',
            text: replyText,
            lang: activeLang
          }
        ]);
      } else {
        throw new Error('Empty response');
      }
    } catch {
      const fallbackReply = buildVoiceOfflineFallback(activeLang, textToSend);
      setChatMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: fallbackReply,
          lang: activeLang
        }
      ]);
    } finally {
      setIsBotTyping(false);
    }
  };

  // --------------------------------------------------------------------------
  // OPTIONAL NEARBY GEOLOCATION (VOLATILE MEMORY ONLY — NEVER STORED)
  // --------------------------------------------------------------------------
  const handleToggleNearby = () => {
    if (userLocation) {
      setUserLocation(null);
      setLocationMessage(null);
      return;
    }

    if (!navigator.geolocation) {
      setLocationMessage(copy.geoUnsupported);
      return;
    }

    setIsLocating(true);
    setLocationMessage(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
        setIsLocating(false);
        setLocationMessage(copy.geoSortedMsg);
      },
      () => {
        setIsLocating(false);
        setLocationMessage(copy.geoDeniedMsg);
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
    );
  };

  // National & Emergency Contacts (always accessible regardless of selected region)
  const nationalEmergencyContacts = useMemo(
    () => SUPPORT_DIRECTORY.filter((item) => item.isNationalEmergency),
    []
  );

  // Filtered & optionally distance-sorted directory items
  const filteredServices = useMemo(() => {
    const query = directorySearch.trim().toLowerCase();

    const matches = SUPPORT_DIRECTORY.filter((item) => {
      const matchesSubCity =
        selectedSubCity === 'all' ||
        item.regionIds.includes(selectedSubCity) ||
        Boolean(item.isNationalEmergency && selectedCategory === 'emergency');

      const matchesCategory =
        selectedCategory === 'all' || item.categories.includes(selectedCategory);

      const matchesQuery =
        !query ||
        item.organizationNameAm.toLowerCase().includes(query) ||
        item.organizationNameEn.toLowerCase().includes(query) ||
        item.servicesProvidedAm.toLowerCase().includes(query) ||
        item.servicesProvidedEn.toLowerCase().includes(query) ||
        item.phone.toLowerCase().includes(query) ||
        item.displayPhone.toLowerCase().includes(query) ||
        item.regionLabel.toLowerCase().includes(query) ||
        item.cityZoneWoreda.toLowerCase().includes(query) ||
        item.badge.toLowerCase().includes(query);

      return matchesSubCity && matchesCategory && matchesQuery;
    });

    const withDistance = matches.map((item) => ({
      ...item,
      distanceKm:
        userLocation && item.coordinates
          ? getDistanceKm(
              userLocation.lat,
              userLocation.lng,
              item.coordinates.lat,
              item.coordinates.lng
            )
          : null
    }));

    if (userLocation) {
      withDistance.sort((a, b) => {
        if (a.distanceKm !== null && b.distanceKm !== null) {
          return a.distanceKm - b.distanceKm;
        }
        if (a.distanceKm !== null) return -1;
        if (b.distanceKm !== null) return 1;
        return 0;
      });
    }

    return withDistance;
  }, [selectedSubCity, selectedCategory, directorySearch, userLocation]);

  // Shared Desktop / Mobile Preview Mode Switcher
  const ViewModeToggle = ({ strictLang }: { strictLang?: SafeLang }) => {
    const desktopText = strictLang ? SAFE_SPACE_COPY[strictLang].desktopLabel : 'Desktop';
    const mobileText = strictLang ? SAFE_SPACE_COPY[strictLang].mobileLabel : 'Mobile';
    return (
      <div
        className="inline-flex items-center bg-[#E6EEF2] border border-[#D6E2E9] rounded-full p-0.5 shrink-0"
        role="group"
        aria-label="View mode switcher"
      >
        <button
          type="button"
          onClick={() => setViewMode('desktop')}
          title={desktopText}
          aria-pressed={!isMobileFrame}
          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer ${
            !isMobileFrame
              ? 'bg-[#6B8BA4] text-white shadow-2xs'
              : 'text-[#5A6D7C] hover:text-[#243442]'
          }`}
        >
          <Monitor className="w-3 h-3" />
          <span className={isMobileFrame ? 'hidden' : 'hidden sm:inline'}>{desktopText}</span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode('mobile')}
          title={mobileText}
          aria-pressed={isMobileFrame}
          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer ${
            isMobileFrame
              ? 'bg-[#6B8BA4] text-white shadow-2xs'
              : 'text-[#5A6D7C] hover:text-[#243442]'
          }`}
        >
          <Smartphone className="w-3 h-3" />
          <span className={isMobileFrame ? 'hidden' : 'hidden sm:inline'}>{mobileText}</span>
        </button>
      </div>
    );
  };

  const outerWrapperClass = isMobileFrame
    ? 'min-h-screen w-full flex flex-col items-center justify-center p-2 sm:p-6'
    : 'min-h-screen w-full flex flex-col items-center justify-center p-0 sm:p-4 lg:p-6';

  // Compact 4-language header button + dropdown (አማርኛ, Afaan Oromo, ትግርኛ, English)
  const HeaderLanguageMenu = () => (
    <div ref={langMenuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsLangMenuOpen((prev) => !prev)}
        aria-label={gameCopy.switchLanguageLabel}
        aria-expanded={isLangMenuOpen}
        aria-haspopup="menu"
        title={gameCopy.switchLanguageLabel}
        className={`px-2.5 py-1.5 rounded-full border text-[11px] font-semibold flex items-center gap-1.5 active:scale-95 transition cursor-pointer shrink-0 ${
          isLangMenuOpen
            ? 'bg-[#6B8BA4] text-white border-[#6B8BA4] shadow-2xs'
            : 'bg-[#E6EEF2] hover:bg-[#D6E2E9] border-[#D6E2E9] text-[#243442]'
        }`}
      >
        <Languages className={`w-3.5 h-3.5 ${isLangMenuOpen ? 'text-white' : 'text-[#6B8BA4]'}`} />
        <span>{chatVoiceMeta.shortLabel}</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform ${
            isLangMenuOpen ? 'rotate-180 text-white' : 'text-[#5A6D7C]'
          }`}
        />
      </button>

      {isLangMenuOpen && (
        <div
          role="menu"
          aria-label={gameCopy.switchLanguageLabel}
          className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#FFFFFF] border border-[#D6E2E9] shadow-xl py-1.5 z-50"
        >
          {CHAT_VOICE_LANGUAGES.map((langOpt) => {
            const isActive = langOpt.code === safeLang;
            return (
              <button
                key={langOpt.code}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                onClick={() => handleSelectLanguage(langOpt.code)}
                style={{
                  fontFamily:
                    langOpt.script === 'ethiopic'
                      ? "'Noto Sans Ethiopic', system-ui, sans-serif"
                      : "'Plus Jakarta Sans', system-ui, sans-serif"
                }}
                className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition cursor-pointer ${
                  isActive
                    ? 'bg-[#E6EEF2] text-[#243442] font-semibold'
                    : 'text-[#243442] hover:bg-[#F4F7F9]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-7 h-6 rounded-lg text-[10px] font-bold flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-[#6B8BA4] text-white'
                        : 'bg-[#E6EEF2] text-[#58768E]'
                    }`}
                  >
                    {langOpt.shortLabel}
                  </span>
                  <span className="truncate">{langOpt.label}</span>
                </span>
                {isActive && <Check className="w-3.5 h-3.5 text-[#88A896] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  const getShellClass = (desktopMaxWidth: string, heightClass: string) =>
    isMobileFrame
      ? 'w-full max-w-[410px] min-h-[760px] rounded-[32px] overflow-hidden shadow-2xl border-[3px] border-[#D6E2E9] flex flex-col bg-[#F4F7F9] text-[#243442] relative transition-all duration-300'
      : `w-full ${desktopMaxWidth} ${heightClass} sm:rounded-[28px] overflow-hidden shadow-xl border border-[#D6E2E9] flex flex-col bg-[#F4F7F9] text-[#243442] relative transition-all duration-300`;

  // ============================================================================
  // 3. RENDER: SINGLE-LANGUAGE CAMOUFLAGE WORD RIDDLE GAME (ZERO MIXING)
  // ============================================================================
  if (view === 'game') {
    return (
      <div
        className={`${outerWrapperClass} select-none`}
        style={{
          backgroundColor: '#E6EEF2',
          fontFamily: activeFontFamily
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
          .font-editorial { font-family: 'Cormorant Garamond', 'Noto Sans Ethiopic', Georgia, serif; }
        `}</style>

        <div className={`${getShellClass('max-w-5xl', 'min-h-screen sm:min-h-[680px]')} justify-between`}>
          {/* Top Editorial Navigation Bar (Strictly Active Language) */}
          <div className="px-4 sm:px-6 py-4 bg-[#F4F7F9] border-b border-[#D6E2E9] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                onClick={() => {
                  setRiddleIndex((prev) => (prev + 1) % activeRiddles.length);
                  setInputWord('');
                  setGameFeedback(null);
                  setShowHint(false);
                }}
                aria-label={gameCopy.nextPuzzleAria}
                className="p-1.5 rounded-full hover:bg-[#E6EEF2] text-[#5A6D7C] active:scale-95 transition shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <BotanicalMarkSVG className="w-6 h-6 shrink-0" />
              <div className="min-w-0">
                <span className="font-editorial text-sm sm:text-base tracking-[0.12em] font-semibold text-[#243442] block leading-none truncate">
                  {gameCopy.brandTitle}
                </span>
                <span className="text-[10px] text-[#5A6D7C] tracking-wide block truncate">
                  {gameCopy.subtitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <ViewModeToggle strictLang={safeLang} />
              <span className="text-[11px] font-medium text-[#5A6D7C] bg-[#E6EEF2] px-2.5 py-1 rounded-full">
                {(riddleIndex % activeRiddles.length) + 1}/{activeRiddles.length}
              </span>
              <HeaderLanguageMenu />
              <button
                type="button"
                onClick={() => {
                  setInputWord('');
                  setGameFeedback(null);
                  setShowHint(false);
                }}
                aria-label={gameCopy.resetWordTitle}
                className="p-2 rounded-full bg-[#E6EEF2] hover:bg-[#D6E2E9] border border-[#D6E2E9] text-[#5A6D7C] hover:text-[#243442] active:scale-95 transition"
                title={gameCopy.resetWordTitle}
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Content: 2-column spacious desktop layout vs single-column mobile frame */}
          <div
            className={
              isMobileFrame
                ? 'flex-1 flex flex-col justify-between'
                : 'flex-1 grid grid-cols-1 lg:grid-cols-12 items-stretch'
            }
          >
            {/* Soft Mist Blue to Botanical Green Hero Banner */}
            <div
              className={`relative bg-gradient-to-b from-[#E6EEF2] via-[#C7DBD3] to-[#88A896] text-center overflow-hidden flex flex-col justify-center ${
                isMobileFrame
                  ? 'px-6 pt-5 pb-6'
                  : 'lg:col-span-5 px-6 sm:px-8 py-8 lg:py-10 lg:border-r border-[#D6E2E9]'
              }`}
            >
              <div className="absolute bottom-0 left-0">
                <BotanicalCornerFlourish />
              </div>
              <div className="absolute bottom-0 right-0">
                <BotanicalCornerFlourish flip />
              </div>

              <div className="relative z-10">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#243442]/80 font-semibold">
                  {currentRiddle.category} • {gameCopy.scoreLabel}
                </p>
                <div className="font-editorial text-5xl sm:text-6xl font-semibold text-[#243442] my-1.5 tracking-tight">
                  {score}
                </div>
                {escapeToast && (
                  <span className="inline-block mb-2 text-[11px] bg-[#F4F7F9]/95 px-3 py-0.5 rounded-full text-[#243442] border border-[#D6E2E9]">
                    {gameCopy.sessionResetToast}
                  </span>
                )}

                {/* Clue Card */}
                <div className="mt-3 bg-[#FFFFFF]/92 backdrop-blur-xs rounded-2xl px-4 py-4 border border-[#D6E2E9] shadow-2xs">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B8BA4] font-semibold mb-1.5">
                    {gameCopy.dailyClueLabel}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#243442] leading-relaxed">
                    {currentRiddle.clue}
                  </p>
                  {showHint && (
                    <p className="mt-2.5 text-xs bg-[#E6EEF2] text-[#58768E] border border-[#D6E2E9] py-1.5 px-3 rounded-lg">
                      {gameCopy.hintPrefix}
                      {currentRiddle.answer[0]}
                      {gameCopy.hintSuffix}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive Puzzle Workspace */}
            <div
              className={
                isMobileFrame
                  ? 'flex-1 flex flex-col justify-center'
                  : 'lg:col-span-7 flex flex-col justify-center p-6 sm:p-8'
              }
            >
              <div className={isMobileFrame ? 'px-5 py-6' : 'space-y-4 w-full'}>
                {/* Cool Mist Interactive Answer Strip */}
                <div className="w-full bg-[#E6EEF2] py-3.5 px-3.5 rounded-2xl border border-[#D6E2E9] flex items-center justify-between gap-2 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    aria-label={gameCopy.hintTitle}
                    title={gameCopy.hintTitle}
                    className="w-10 h-10 rounded-xl bg-[#88A896] hover:bg-[#759683] active:scale-95 flex items-center justify-center shadow-2xs shrink-0 transition"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                  </button>

                  <form onSubmit={handleGameSubmit} className="flex-1 flex items-center">
                    <input
                      type="text"
                      value={inputWord}
                      onChange={(e) => {
                        setInputWord(e.target.value);
                        setGameFeedback(null);
                      }}
                      placeholder={gameCopy.inputPlaceholder}
                      className="w-full bg-transparent text-center text-2xl sm:text-3xl font-editorial font-semibold tracking-widest text-[#243442] placeholder-[#5A6D7C]/60 focus:outline-none"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck="false"
                    />
                  </form>

                  <button
                    type="button"
                    onClick={handleBackspace}
                    aria-label={gameCopy.clearLetterTitle}
                    title={gameCopy.clearLetterTitle}
                    className="w-10 h-10 rounded-xl bg-[#6B8BA4] hover:bg-[#58768E] active:scale-95 flex items-center justify-center shadow-2xs shrink-0 transition"
                  >
                    <Delete className="w-4 h-4 text-white" />
                  </button>
                </div>

                {/* Feedback Message */}
                <div className="h-6 text-center mt-1.5">
                  {gameFeedback && (
                    <span
                      className={`text-xs font-medium px-3 py-0.5 rounded-full ${
                        gameFeedback.type === 'success'
                          ? 'bg-[#88A896]/20 text-[#243442] border border-[#88A896]/50'
                          : 'bg-[#F6E9EA] text-[#8F424A] border border-[#E4C8CB]'
                      }`}
                    >
                      {gameFeedback.text}
                    </span>
                  )}
                </div>

                {/* Letter Tiles & Muted Slate Blue CTA Button */}
                <div className={isMobileFrame ? 'pb-5 pt-2' : 'pt-2'}>
                  <div className={`grid grid-cols-7 ${isMobileFrame ? 'gap-1.5' : 'gap-2 sm:gap-3'}`}>
                    {currentRiddle.scrambled.map((char, idx) => {
                      const isHighlighted = idx % 2 === 0;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleTileClick(char)}
                          className={`${
                            isMobileFrame ? 'h-13 text-lg' : 'h-14 sm:h-16 text-xl sm:text-2xl'
                          } rounded-xl font-medium flex items-center justify-center border active:scale-95 transition ${
                            isHighlighted
                              ? 'bg-[#FFFFFF] text-[#243442] border-[#D6E2E9] hover:bg-[#E6EEF2] shadow-2xs'
                              : 'bg-[#E6EEF2] text-[#5A6D7C] border-[#D6E2E9] hover:bg-[#D6E2E9]'
                          }`}
                        >
                          {char}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleGameSubmit()}
                    className="mt-4 w-full py-3.5 rounded-xl bg-[#6B8BA4] hover:bg-[#58768E] text-white font-medium text-sm tracking-wide shadow-xs active:scale-[0.99] transition"
                  >
                    {gameCopy.checkWordBtn}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // SHARED SECRET SAFE-SPACE TOP HEADER (STRICT SINGLE-LANGUAGE)
  // ============================================================================
  const SecretTopBar = ({ title, showBackToHub = false }: { title?: string; showBackToHub?: boolean }) => (
    <div className="sticky top-0 z-30 bg-[#F4F7F9]/95 backdrop-blur-md border-b border-[#D6E2E9] px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5 min-w-0">
        {showBackToHub ? (
          <button
            onClick={() => {
              stopVoiceInput();
              stopBotAudio();
              setView('hub');
            }}
            className="p-2 -ml-2 rounded-full hover:bg-[#E6EEF2] text-[#243442] transition shrink-0"
            aria-label={copy.topBarHubTitle}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <BotanicalMarkSVG className="w-7 h-7 shrink-0" />
        )}
        <div className="min-w-0">
          <span className="font-editorial text-sm sm:text-base font-semibold text-[#243442] block leading-none tracking-wide truncate">
            {title || copy.topBarHubTitle}
          </span>
          <span className="text-[10px] text-[#5A6D7C] font-medium flex items-center gap-1 mt-0.5 truncate">
            <EyeOff className="w-2.5 h-2.5 text-[#88A896] shrink-0" /> {copy.zeroTrace}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <ViewModeToggle strictLang={safeLang} />
        <HeaderLanguageMenu />

        <button
          onClick={triggerPanicEscape}
          title={copy.shakeExit}
          className="px-2.5 py-1.5 rounded-full bg-[#E6EEF2] hover:bg-[#D6E2E9] border border-[#D6E2E9] text-[#243442] text-[11px] font-medium flex items-center gap-1 active:scale-95 transition"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#6B8BA4]" />
          <span className={isMobileFrame ? 'hidden' : 'hidden sm:inline'}>{copy.shakeExit}</span>
        </button>

        <button
          onClick={triggerPanicEscape}
          aria-label={copy.shakeExit}
          title={copy.shakeExit}
          className="p-2 rounded-full bg-[#F6E9EA] hover:bg-[#ECD7D9] text-[#8F424A] active:scale-95 transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  // ============================================================================
  // 4. RENDER: SECRET SAFE SPACE LANDING HUB (STRICT SINGLE-LANGUAGE)
  // ============================================================================
  if (view === 'hub') {
    const selectedRegionObj = REGIONS_AND_SUBCITIES.find((r) => r.id === selectedSubCity);
    const selectedRegionDisplay = selectedRegionObj
      ? isEthiopicScript
        ? selectedRegionObj.nameAm
        : selectedRegionObj.nameEn
      : copy.yourRegionFallback;

    return (
      <div
        className={outerWrapperClass}
        style={{
          backgroundColor: '#E6EEF2',
          fontFamily: activeFontFamily
        }}
      >
        <div className={getShellClass('max-w-5xl', 'min-h-screen sm:min-h-[720px]')}>
          <SecretTopBar title={copy.topBarHubTitle} />

          <div className="flex-1 flex flex-col justify-between overflow-y-auto">
            {/* Soft Mist Blue to Botanical Green Hero Section */}
            <div className={`relative bg-gradient-to-b from-[#E6EEF2] via-[#C7DBD3] to-[#88A896] text-center overflow-hidden border-b border-[#D6E2E9] ${isMobileFrame ? 'px-5 pt-6 pb-7' : 'px-8 pt-8 pb-9'}`}>
              <div className="absolute bottom-0 left-0">
                <BotanicalCornerFlourish />
              </div>
              <div className="absolute bottom-0 right-0">
                <BotanicalCornerFlourish flip />
              </div>

              <div className={`relative z-10 mx-auto ${isMobileFrame ? 'max-w-sm' : 'max-w-xl'}`}>
                {detectedEmotion && (
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFFFF]/90 text-[#243442] border border-[#D6E2E9] text-xs font-medium mb-3">
                    <HeartHandshake className="w-3.5 h-3.5 text-[#88A896]" />
                    <span>
                      {copy.emotionPrefix}: {detectedEmotion[safeLang]}
                    </span>
                  </div>
                )}

                <h1 className={`font-editorial font-semibold text-[#243442] tracking-tight leading-tight ${isMobileFrame ? 'text-3xl' : 'text-3xl sm:text-5xl'}`}>
                  {copy.hubHeading}
                </h1>
                <p className="text-xs sm:text-sm text-[#243442]/90 mt-2 leading-relaxed">
                  {copy.hubWelcome}
                  <br />
                  <span className="text-[11px] sm:text-xs text-[#243442]/80">
                    {copy.hubSubtext}
                  </span>
                </p>
                <div className="mt-3">
                  <BotanicalDivider />
                </div>
              </div>
            </div>

            {/* Body Content on Cool Mist Surface */}
            <div className={`${isMobileFrame ? 'p-5 space-y-4' : 'p-6 sm:p-8 lg:p-10 space-y-6'} flex-1 flex flex-col justify-between`}>
              {/* Region / Sub-City Selector Card */}
              <div className="bg-[#FFFFFF] border border-[#D6E2E9] rounded-2xl p-4 sm:p-5 shadow-2xs">
                <label
                  htmlFor="hub-region-select"
                  className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[#5A6D7C] mb-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#6B8BA4]" />
                  <span>{copy.selectRegionLabel}</span>
                </label>
                <div className="relative">
                  <select
                    id="hub-region-select"
                    value={selectedSubCity}
                    onChange={(e) => setSelectedSubCity(e.target.value)}
                    className="w-full appearance-none rounded-xl bg-[#F4F7F9] border border-[#D6E2E9] focus:border-[#6B8BA4] px-3.5 py-2.5 pr-10 text-xs sm:text-sm font-medium text-[#243442] focus:outline-none transition"
                  >
                    <option value="all">{copy.allEthiopiaOption}</option>
                    <option value="addis_ababa">{copy.addisAllOption}</option>
                    <optgroup label={copy.addisSubCitiesGroup}>
                      {REGIONS_AND_SUBCITIES.filter((r) => r.group === 'Addis Ababa Sub-Cities').map((sc) => (
                        <option key={sc.id} value={sc.id}>
                          {isEthiopicScript ? sc.nameAm : sc.nameEn}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={copy.regionsGroup}>
                      {REGIONS_AND_SUBCITIES.filter(
                        (r) => r.group === 'Regional States' || r.group === 'Chartered Cities'
                      ).map((reg) => (
                        <option key={reg.id} value={reg.id}>
                          {isEthiopicScript ? reg.nameAm : reg.nameEn}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#6B8BA4] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Two Featured Pathway Cards */}
              <div className={`grid gap-5 flex-1 items-stretch ${isMobileFrame ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
                {/* LEFT CARD: Empathetic AI Listener */}
                <div className="rounded-2xl p-6 sm:p-7 bg-[#FFFFFF] border border-[#D6E2E9] flex flex-col justify-between text-center shadow-2xs">
                  <div className="flex flex-col items-center space-y-2.5">
                    <div className="w-12 h-12 rounded-full bg-[#E6EEF2] border border-[#D6E2E9] flex items-center justify-center text-[#6B8BA4]">
                      <MessageCircleHeart className="w-5 h-5" />
                    </div>
                    <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#243442] leading-snug">
                      {copy.shareFeelingsTitle}
                    </h2>
                    <p className="text-xs font-medium text-[#88A896]">
                      {copy.shareFeelingsSub}
                    </p>
                    <p className="text-xs sm:text-sm text-[#5A6D7C] leading-relaxed max-w-sm">
                      {copy.shareFeelingsBody}
                    </p>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => setView('chat')}
                      className="w-full py-3 px-5 rounded-xl bg-[#6B8BA4] hover:bg-[#58768E] text-white text-xs sm:text-sm font-medium tracking-wide shadow-2xs active:scale-95 transition"
                    >
                      {copy.talkNowBtn}
                    </button>
                  </div>
                </div>

                {/* RIGHT CARD: Find Local Support */}
                <div className="rounded-2xl p-6 sm:p-7 bg-[#E6EEF2] border border-[#D6E2E9] flex flex-col justify-between text-center shadow-2xs">
                  <div className="flex flex-col items-center space-y-2.5">
                    <div className="w-12 h-12 rounded-full bg-[#88A896] flex items-center justify-center text-white">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#243442] leading-snug">
                      {copy.findSupportTitle}
                    </h2>
                    <p className="text-xs font-medium text-[#58768E]">
                      {copy.findSupportSub}
                    </p>
                    <p className="text-xs sm:text-sm text-[#5A6D7C] leading-relaxed max-w-sm">
                      {copy.findSupportBodyPrefix}
                      <span className="font-semibold text-[#243442]">
                        {selectedRegionDisplay}
                      </span>
                      {copy.findSupportBodySuffix}
                    </p>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => {
                        setSelectedCategory('all');
                        setView('directory');
                      }}
                      className="w-full py-3 px-5 rounded-xl bg-[#88A896] hover:bg-[#759683] text-white text-xs sm:text-sm font-medium tracking-wide shadow-2xs active:scale-95 transition"
                    >
                      {copy.findSupportBtn}
                    </button>
                  </div>
                </div>
              </div>

              {/* Subtle Safety Footer */}
              <div className="bg-[#E6EEF2] rounded-xl px-4 py-3 border border-[#D6E2E9] flex items-center gap-2.5 text-[11px] sm:text-xs text-[#5A6D7C]">
                <Smartphone className="w-4 h-4 text-[#88A896] shrink-0" />
                <span>
                  <strong className="text-[#243442]">{copy.quickExitTitle}</strong> {copy.quickExitBody}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 5. RENDER: SUB-CITY & REGIONAL LOCALIZED SUPPORT DIRECTORY (STRICT SINGLE-LANGUAGE)
  // ============================================================================
  if (view === 'directory') {
    const hasActiveFilters =
      selectedSubCity !== 'all' || selectedCategory !== 'all' || directorySearch.trim() !== '';

    return (
      <div
        className={outerWrapperClass}
        style={{
          backgroundColor: '#E6EEF2',
          fontFamily: activeFontFamily
        }}
      >
        <div className={getShellClass('max-w-6xl', 'min-h-screen sm:min-h-[780px]')}>
          <SecretTopBar title={copy.topBarDirectoryTitle} showBackToHub={true} />

          <div className={`${isMobileFrame ? 'p-4 space-y-4' : 'p-5 sm:p-7 space-y-5'} flex-1 overflow-y-auto`}>
            {/* Editorial Header, Search, Region Selector & Nearby Control */}
            <div className="bg-[#FFFFFF] border border-[#D6E2E9] rounded-2xl p-4 sm:p-6 shadow-2xs space-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#88A896] font-semibold">
                  {copy.dirEyebrow}
                </p>
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#243442] mt-0.5">
                  {copy.dirTitle}
                </h1>
                <p className="text-xs text-[#5A6D7C] mt-1">
                  {copy.dirSubtitle}
                </p>
              </div>

              {/* Search, Region Selector & Find Nearby Row */}
              <div className={`grid gap-3 items-end ${isMobileFrame ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[1.2fr_1fr_auto]'}`}>
                {/* Search by Organization or Service Name */}
                <div>
                  <label
                    htmlFor="directory-search"
                    className="block text-[11px] font-semibold text-[#5A6D7C] mb-1.5"
                  >
                    {copy.dirSearchLabel}
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#6B8BA4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="directory-search"
                      type="text"
                      value={directorySearch}
                      onChange={(e) => setDirectorySearch(e.target.value)}
                      placeholder={copy.dirSearchPlaceholder}
                      aria-label={copy.dirSearchLabel}
                      className="w-full rounded-xl bg-[#F4F7F9] border border-[#D6E2E9] focus:border-[#6B8BA4] pl-10 pr-9 py-2.5 text-xs sm:text-sm text-[#243442] placeholder-[#5A6D7C]/65 focus:outline-none transition"
                      autoComplete="off"
                    />
                    {directorySearch && (
                      <button
                        type="button"
                        onClick={() => setDirectorySearch('')}
                        aria-label={copy.clearLabel}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#E6EEF2] text-[#5A6D7C]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Region / City Dropdown */}
                <div>
                  <label
                    htmlFor="subcity-select"
                    className="block text-[11px] font-semibold text-[#5A6D7C] mb-1.5"
                  >
                    {copy.dirRegionLabel}
                  </label>
                  <div className="relative">
                    <select
                      id="subcity-select"
                      value={selectedSubCity}
                      onChange={(e) => setSelectedSubCity(e.target.value)}
                      className="w-full appearance-none rounded-xl bg-[#F4F7F9] border border-[#D6E2E9] focus:border-[#6B8BA4] px-3.5 py-2.5 pr-10 text-xs sm:text-sm font-medium text-[#243442] focus:outline-none transition"
                    >
                      <option value="all">{copy.allEthiopiaOption}</option>
                      <option value="addis_ababa">{copy.addisAllOption}</option>
                      <optgroup label={copy.addisSubCitiesGroup}>
                        {REGIONS_AND_SUBCITIES.filter((r) => r.group === 'Addis Ababa Sub-Cities').map((sc) => (
                          <option key={sc.id} value={sc.id}>
                            {isEthiopicScript ? sc.nameAm : sc.nameEn}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={copy.regionsGroup}>
                        {REGIONS_AND_SUBCITIES.filter(
                          (r) => r.group === 'Regional States' || r.group === 'Chartered Cities'
                        ).map((reg) => (
                          <option key={reg.id} value={reg.id}>
                            {isEthiopicScript ? reg.nameAm : reg.nameEn}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#6B8BA4] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleToggleNearby}
                  disabled={isLocating}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 active:scale-95 transition shrink-0 ${
                    userLocation
                      ? 'bg-[#88A896] text-white border-[#88A896]'
                      : 'bg-[#E6EEF2] hover:bg-[#D6E2E9] text-[#243442] border-[#D6E2E9]'
                  }`}
                >
                  <LocateFixed className="w-3.5 h-3.5" />
                  {isLocating
                    ? copy.locatingBtn
                    : userLocation
                      ? copy.nearbyOnBtn
                      : copy.findNearbyBtn}
                </button>
              </div>

              {locationMessage && (
                <p className="text-[11px] text-[#5A6D7C] bg-[#E6EEF2] border border-[#D6E2E9] rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                  <span>{locationMessage}</span>
                  {userLocation && (
                    <button
                      type="button"
                      onClick={() => {
                        setUserLocation(null);
                        setLocationMessage(null);
                      }}
                      className="text-[#6B8BA4] hover:text-[#58768E] font-semibold shrink-0"
                    >
                      {copy.clearLabel}
                    </button>
                  )}
                </p>
              )}
            </div>

            {/* Always-Visible National & Emergency Contacts Quick Strip */}
            <div className="bg-[#FFFFFF] border border-[#D6E2E9] rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#E6EEF2] border border-[#D6E2E9] flex items-center justify-center text-[#6B8BA4]">
                    <Siren className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs sm:text-sm font-bold text-[#243442] leading-tight">
                      {copy.emergencyStripTitle}
                    </h2>
                    <p className="text-[10px] text-[#5A6D7C]">
                      {copy.emergencyStripSubtitle}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('emergency')}
                    className="text-[11px] font-semibold text-[#6B8BA4] hover:text-[#58768E] hover:underline"
                  >
                    {copy.fullDetailsBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEmergencyBar((prev) => !prev)}
                    className="text-[11px] text-[#5A6D7C] hover:text-[#243442]"
                    aria-label={copy.emergencyStripTitle}
                  >
                    {showEmergencyBar ? copy.hideBtn : copy.showBtn}
                  </button>
                </div>
              </div>

              {showEmergencyBar && (
                <div className={`grid gap-2 ${isMobileFrame ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}>
                  {nationalEmergencyContacts.map((emg) => (
                    <a
                      key={emg.id}
                      href={`tel:${emg.phone}`}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F4F7F9] hover:bg-[#E6EEF2] border border-[#D6E2E9] transition active:scale-[0.98]"
                    >
                      <div className="min-w-0">
                        <span className="block text-[11px] font-bold text-[#243442] truncate">
                          {isEthiopicScript ? AM_BADGE_MAP[emg.badge] || emg.organizationNameAm : emg.badge}
                        </span>
                        <span className="block text-[10px] text-[#5A6D7C] truncate">
                          {isEthiopicScript ? emg.addressAm : emg.regionLabel}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-lg bg-[#6B8BA4] text-white text-xs font-bold shrink-0 flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {emg.phone}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Category Filter Pills (Strict Single-Language Labels) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6D7C]">
                  {copy.categoriesLabel}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedSubCity('all');
                      setDirectorySearch('');
                    }}
                    className="text-[11px] font-semibold text-[#6B8BA4] hover:text-[#58768E] hover:underline"
                  >
                    {copy.viewAllServicesBtn}
                  </button>
                )}
              </div>

              <div className={isMobileFrame ? 'flex gap-2 overflow-x-auto pb-1 no-scrollbar' : 'flex flex-wrap gap-2'}>
                {SUPPORT_CATEGORIES.map((cat) => {
                  const IconComp = cat.icon;
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`shrink-0 px-3 py-2 rounded-2xl flex items-center gap-2 border transition active:scale-95 ${
                        active
                          ? 'bg-[#88A896] text-white border-[#88A896] shadow-2xs'
                          : 'bg-[#FFFFFF] hover:bg-[#E6EEF2] text-[#243442] border-[#D6E2E9]'
                      }`}
                    >
                      <IconComp
                        className={`w-3.5 h-3.5 shrink-0 ${
                          active ? 'text-white' : 'text-[#6B8BA4]'
                        }`}
                      />
                      <span className="text-[11px] font-semibold leading-tight whitespace-nowrap">
                        {isEthiopicScript ? cat.labelAm : cat.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Localized Support Service Cards (Strict Single-Language) */}
            <div className="space-y-3.5 pb-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-[#5A6D7C]">
                  {copy.foundServicesLabel} ({filteredServices.length})
                </span>
                {selectedSubCity !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedSubCity('all')}
                    className="text-[11px] font-medium text-[#6B8BA4] hover:text-[#58768E] hover:underline"
                  >
                    {copy.showAllRegionsBtn}
                  </button>
                )}
              </div>

              {filteredServices.length === 0 ? (
                <div className="bg-[#FFFFFF] rounded-2xl p-6 text-center border border-[#D6E2E9] space-y-2.5">
                  <p className="font-editorial text-lg font-semibold text-[#243442]">
                    {copy.emptyTitle}
                  </p>
                  <p className="text-xs text-[#5A6D7C]">
                    {copy.emptyBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedSubCity('all');
                      setDirectorySearch('');
                    }}
                    className="px-5 py-2 rounded-xl bg-[#6B8BA4] hover:bg-[#58768E] text-white text-xs font-medium transition"
                  >
                    {copy.viewAllServicesBtn}
                  </button>
                </div>
              ) : (
                <div className={`grid gap-4 ${isMobileFrame ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'}`}>
                  {filteredServices.map((service) => {
                    const verifyMeta = getVerificationBadgeMeta(service.verificationStatus, safeLang);
                    const isExpanded = expandedSourceId === service.id;
                    const badgeLabel = isEthiopicScript
                      ? AM_BADGE_MAP[service.badge] || service.badge
                      : service.badge;
                    const primaryName = isEthiopicScript
                      ? service.organizationNameAm
                      : service.organizationNameEn;
                    const primaryDesc = isEthiopicScript
                      ? service.servicesProvidedAm
                      : service.servicesProvidedEn;
                    const primaryAddress = isEthiopicScript
                      ? service.addressAm
                      : service.addressEn;

                    return (
                      <div
                        key={service.id}
                        className="bg-[#FFFFFF] rounded-2xl p-4 sm:p-5 border border-[#D6E2E9] shadow-2xs flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-3">
                          {/* Top Badges & Single-Language Organization Name */}
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#88A896]/20 text-[#243442] border border-[#88A896]/40 text-[10px] font-semibold">
                                {badgeLabel}
                              </span>
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-medium ${verifyMeta.className}`}
                              >
                                {verifyMeta.label}
                              </span>
                              {service.distanceKm !== null && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6EEF2] text-[#58768E] border border-[#D6E2E9] text-[10px] font-semibold">
                                  <LocateFixed className="w-2.5 h-2.5" />
                                  {service.distanceKm < 1
                                    ? `${Math.round(service.distanceKm * 1000)} ${isEthiopicScript ? 'ሜ' : 'm'}`
                                    : `${service.distanceKm.toFixed(1)} ${isEthiopicScript ? 'ኪ.ሜ' : 'km'}`}
                                </span>
                              )}
                            </div>

                            <h3 className="text-sm sm:text-base font-bold text-[#243442] leading-snug">
                              {primaryName}
                            </h3>
                          </div>

                          {/* Single-Language Services Description */}
                          <p className="text-xs text-[#5A6D7C] leading-relaxed">
                            {primaryDesc}
                          </p>

                          {/* Location, Coverage & Operating Hours */}
                          <div className="bg-[#E6EEF2] rounded-xl p-3 border border-[#D6E2E9] space-y-1.5 text-[11px] text-[#5A6D7C]">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-3.5 h-3.5 text-[#88A896] shrink-0 mt-0.5" />
                              <span>{primaryAddress}</span>
                            </div>
                            {safeLang === 'en' && (
                              <>
                                <div className="flex items-start gap-2">
                                  <Globe className="w-3.5 h-3.5 text-[#6B8BA4] shrink-0 mt-0.5" />
                                  <span>
                                    <strong className="text-[#243442]">{copy.coverageLabel}:</strong> {service.coverageArea}
                                  </span>
                                </div>
                                <div className="flex items-start gap-2">
                                  <Clock className="w-3.5 h-3.5 text-[#88A896] shrink-0 mt-0.5" />
                                  <span>{service.operatingHours}</span>
                                </div>
                                {service.verificationNote && (
                                  <div className="flex items-start gap-2 pt-1 border-t border-[#D6E2E9] text-[10.5px] text-[#5A6D7C]">
                                    <AlertTriangle className="w-3.5 h-3.5 text-[#6B8BA4] shrink-0 mt-0.5" />
                                    <span>{service.verificationNote}</span>
                                  </div>
                                )}
                              </>
                            )}
                            {safeLang !== 'en' && (
                              <div className="flex items-start gap-2">
                                <Clock className="w-3.5 h-3.5 text-[#88A896] shrink-0 mt-0.5" />
                                <span>{copy.hoursFallbackText}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          {/* Primary Call & Map Directions Actions */}
                          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2">
                            <a
                              href={`tel:${service.phone}`}
                              className="w-full py-3 px-4 rounded-xl bg-[#6B8BA4] hover:bg-[#58768E] text-white font-medium text-xs tracking-wide flex items-center justify-center gap-2 shadow-2xs active:scale-[0.99] transition"
                            >
                              <Phone className="w-4 h-4 shrink-0" />
                              <span className="truncate">
                                {copy.callNowLabel} {service.phone}
                              </span>
                            </a>

                            <a
                              href={getDirectionsUrl(service)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-3 px-4 rounded-xl bg-[#E6EEF2] hover:bg-[#D6E2E9] text-[#243442] border border-[#D6E2E9] font-medium text-xs flex items-center justify-center gap-1.5 active:scale-[0.99] transition"
                            >
                              <Navigation className="w-3.5 h-3.5 text-[#6B8BA4]" />
                              {copy.directionsLabel}
                            </a>
                          </div>

                          {/* Additional Direct-Dial Numbers */}
                          {service.alternatePhones && service.alternatePhones.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {service.alternatePhones.map((alt) => (
                                <a
                                  key={alt.tel}
                                  href={`tel:${alt.tel}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F7F9] hover:bg-[#E6EEF2] border border-[#D6E2E9] text-[11px] font-medium text-[#243442] transition"
                                >
                                  <Phone className="w-3 h-3 text-[#6B8BA4]" />
                                  {alt.display}
                                </a>
                              ))}
                            </div>
                          )}

                          {/* Collapsible Source & Verification Metadata */}
                          <div className="pt-1 border-t border-[#E6EEF2]">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedSourceId(isExpanded ? null : service.id)
                              }
                              className="w-full flex items-center justify-between text-[11px] text-[#5A6D7C] hover:text-[#243442] font-medium"
                            >
                              <span className="flex items-center gap-1">
                                <Info className="w-3 h-3 text-[#6B8BA4]" />
                                {copy.sourceToggleLabel}
                              </span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            {isExpanded && (
                              <div className="mt-2 bg-[#F4F7F9] rounded-xl p-3 border border-[#D6E2E9] space-y-1 text-[11px] text-[#5A6D7C]">
                                <p>
                                  <strong className="text-[#243442]">{copy.officialSourceLabel}:</strong>{' '}
                                  {service.officialWebsite ? (
                                    <a
                                      href={service.officialWebsite}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[#6B8BA4] hover:text-[#58768E] underline inline-flex items-center gap-1"
                                    >
                                      {safeLang === 'en' ? service.officialSource : gameCopy.officialSiteLinkLabel}
                                      <ExternalLink className="w-2.5 h-2.5" />
                                    </a>
                                  ) : (
                                    safeLang === 'en' ? service.officialSource : copy.pendingVerificationText
                                  )}
                                </p>
                                {service.coordinates && (
                                  <p>
                                    <strong className="text-[#243442]">{copy.gpsLabel}:</strong>{' '}
                                    {service.coordinates.lat.toFixed(4)}, {service.coordinates.lng.toFixed(4)}
                                  </p>
                                )}
                                <p>
                                  <strong className="text-[#243442]">{copy.lastVerifiedLabel}:</strong>{' '}
                                  {safeLang === 'en' ? service.dateLastVerified : copy.pendingVerificationText}
                                </p>
                                <p>
                                  <strong className="text-[#243442]">{copy.statusLabel}:</strong>{' '}
                                  {verifyMeta.label}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 6. RENDER: EMPATHETIC AI LISTENER CHAT (STRICT SINGLE-LANGUAGE + VOICE/AUDIO)
  // ============================================================================
  return (
    <div
      className={outerWrapperClass}
      style={{
        backgroundColor: '#E6EEF2',
        fontFamily: activeFontFamily
      }}
    >
      <div
        className={
          isMobileFrame
            ? 'w-full max-w-[410px] h-[760px] rounded-[32px] overflow-hidden shadow-2xl border-[3px] border-[#D6E2E9] flex flex-col bg-[#F4F7F9] text-[#243442] transition-all duration-300'
            : 'w-full max-w-5xl h-screen sm:h-[calc(100vh-2.5rem)] sm:max-h-[820px] sm:min-h-[680px] sm:rounded-[28px] overflow-hidden shadow-xl border border-[#D6E2E9] flex flex-col bg-[#F4F7F9] text-[#243442] transition-all duration-300'
        }
      >
        <SecretTopBar title={copy.topBarChatTitle} showBackToHub={true} />

        {/* Sub-header quick switch to Directory */}
        <div className="bg-[#E6EEF2] px-4 sm:px-6 py-2 border-b border-[#D6E2E9] flex items-center justify-between gap-2">
          <span className="text-[11px] text-[#5A6D7C] font-medium flex items-center gap-1.5 truncate">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#88A896] shrink-0" />
            {copy.chatSubHeaderEphemeral}
          </span>
          <button
            onClick={() => {
              stopVoiceInput();
              stopBotAudio();
              setView('directory');
            }}
            className="text-[11px] font-semibold text-[#6B8BA4] hover:text-[#58768E] hover:underline flex items-center gap-1 shrink-0"
          >
            <MapPin className="w-3 h-3" /> {copy.chatDirectoryBtn}
          </button>
        </div>

        <div className={isMobileFrame ? 'flex-1 flex flex-col overflow-hidden' : 'flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden'}>
          {/* Chat Main Column */}
          <div className={isMobileFrame ? 'flex-1 flex flex-col overflow-hidden' : 'lg:col-span-8 flex flex-col overflow-hidden lg:border-r border-[#D6E2E9]'}>
            {/* Discreet Audio Privacy & Safety Reminder */}
            <div className="px-4 sm:px-6 py-2 bg-[#F4F7F9] border-b border-[#D6E2E9] flex items-center gap-2 text-[11px] text-[#5A6D7C]">
              <Volume2 className="w-3.5 h-3.5 text-[#88A896] shrink-0" />
              <span className="leading-snug">{chatVoiceMeta.privacyAudioNote}</span>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5">
              {chatMessages.map((msg) => {
                const isUser = msg.sender === 'user';
                const isPlayingThis = speakingMessageId === msg.id;
                const msgMeta = getChatVoiceMeta(msg.lang || chatVoiceLang);

                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                        isUser
                          ? 'bg-[#6B8BA4] text-white rounded-br-sm'
                          : 'bg-[#FFFFFF] text-[#243442] border border-[#D6E2E9] rounded-bl-sm'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>

                      {!isUser && (
                        <div className="mt-2 pt-2 border-t border-[#E6EEF2] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleSpeakMessage(msg.id, msg.text, msg.lang)
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer active:scale-95 ${
                              isPlayingThis
                                ? 'bg-[#88A896] text-white border-[#88A896]'
                                : 'bg-[#E6EEF2] hover:bg-[#D6E2E9] text-[#243442] border-[#D6E2E9]'
                            }`}
                          >
                            {isPlayingThis ? (
                              <>
                                <Square className="w-3 h-3 fill-current" />
                                <span>{msgMeta.stopLabel}</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 text-[#6B8BA4]" />
                                <span>{msgMeta.listenLabel}</span>
                              </>
                            )}
                          </button>

                          {isPlayingThis && (
                            <span className="text-[10px] font-medium text-[#88A896] animate-pulse">
                              {msgMeta.playingLabel}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isBotTyping && (
                <div className="flex justify-start">
                  <div className="bg-[#FFFFFF] border border-[#D6E2E9] rounded-2xl px-4 py-3 text-xs text-[#5A6D7C] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#88A896] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#88A896] animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#88A896] animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Calm Voice / Audio Status & Graceful Fallback Notice */}
            {(voiceFeedback || audioNotice) && (
              <div className="px-4 sm:px-5 py-2 bg-[#E6EEF2] border-t border-[#D6E2E9] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#243442]">
                <span className="leading-snug flex-1 min-w-[180px]">
                  {voiceFeedback || audioNotice}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {showSampleFallback && (
                    <button
                      type="button"
                      onClick={() => {
                        setChatInput(chatVoiceMeta.sampleVoicePhrase);
                        setVoiceFeedback(null);
                        setShowSampleFallback(false);
                      }}
                      className="px-2.5 py-1 rounded-full bg-[#FFFFFF] hover:bg-[#F4F7F9] border border-[#D6E2E9] text-[#58768E] font-semibold transition"
                    >
                      {chatVoiceMeta.trySampleVoiceLabel}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setVoiceFeedback(null);
                      setAudioNotice(null);
                      setShowSampleFallback(false);
                    }}
                    aria-label="Dismiss notice"
                    className="p-1 rounded-full hover:bg-[#D6E2E9] text-[#5A6D7C]"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}

            {/* Quick Prompt Chips (4-Language Localized) */}
            <div className="px-3 sm:px-5 py-2.5 bg-[#F4F7F9] border-t border-[#D6E2E9] flex gap-1.5 overflow-x-auto no-scrollbar">
              {chatVoiceMeta.quickPrompts.map((promptText, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendChatMessage(promptText)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E6EEF2] border border-[#D6E2E9] text-[#243442] text-[11px] font-medium transition"
                >
                  {promptText}
                </button>
              ))}
            </div>

            {/* Message Input Bar with Microphone Voice Input Button */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChatMessage();
              }}
              className="p-3 sm:p-4 bg-[#FFFFFF] border-t border-[#D6E2E9] flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleToggleVoiceInput}
                disabled={isBotTyping}
                aria-label={isListeningVoice ? chatVoiceMeta.micListeningLabel : chatVoiceMeta.micIdleLabel}
                title={chatVoiceMeta.micIdleLabel}
                className={`h-10 px-3 rounded-full border text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 active:scale-95 transition cursor-pointer ${
                  isListeningVoice
                    ? 'bg-[#F6E9EA] text-[#8F424A] border-[#E4C8CB] animate-pulse'
                    : 'bg-[#E6EEF2] hover:bg-[#D6E2E9] text-[#243442] border-[#D6E2E9]'
                }`}
              >
                {isListeningVoice ? (
                  <MicOff className="w-4 h-4 text-[#8F424A]" />
                ) : (
                  <Mic className="w-4 h-4 text-[#6B8BA4]" />
                )}
                <span className={isMobileFrame ? 'hidden' : 'hidden sm:inline'}>
                  {isListeningVoice ? chatVoiceMeta.stopLabel : chatVoiceMeta.micIdleLabel}
                </span>
              </button>

              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={chatVoiceMeta.placeholder}
                className="flex-1 bg-[#F4F7F9] border border-[#D6E2E9] rounded-full px-4 py-2.5 text-sm text-[#243442] placeholder-[#5A6D7C]/60 focus:outline-none focus:border-[#6B8BA4]"
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isBotTyping}
                aria-label={chatVoiceMeta.placeholder}
                className="w-10 h-10 rounded-full bg-[#6B8BA4] hover:bg-[#58768E] disabled:bg-[#D6E2E9] text-white flex items-center justify-center shrink-0 active:scale-95 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Desktop Sanctuary Sidebar */}
          {!isMobileFrame && (
            <aside className="hidden lg:flex lg:col-span-4 flex-col justify-between p-5 bg-[#F4F7F9] overflow-y-auto space-y-4">
              <div className="space-y-4">
                {detectedEmotion && (
                  <div className="bg-[#FFFFFF] border border-[#D6E2E9] rounded-2xl p-4 shadow-2xs">
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-[#88A896] mb-1">
                      {copy.sidebarFeelingLabel}
                    </p>
                    <p className="text-sm font-bold text-[#243442]">
                      {detectedEmotion[safeLang]}
                    </p>
                    <p className="text-[11px] text-[#5A6D7C] mt-1 leading-relaxed">
                      {copy.sidebarFeelingNote}
                    </p>
                  </div>
                )}

                <div className="bg-[#FFFFFF] border border-[#D6E2E9] rounded-2xl p-4 shadow-2xs space-y-2">
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-[#6B8BA4]">
                    {copy.sidebarBreathLabel}
                  </p>
                  <p className="text-xs text-[#243442] leading-relaxed">
                    {copy.sidebarBreathBody}
                  </p>
                </div>

                <div className="bg-[#E6EEF2] border border-[#D6E2E9] rounded-2xl p-4 space-y-2.5">
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-[#58768E]">
                    {copy.sidebarShortcutsLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      stopVoiceInput();
                      stopBotAudio();
                      setView('directory');
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#88A896] hover:bg-[#759683] text-white text-xs font-medium transition flex items-center justify-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    {copy.sidebarOpenDirBtn}
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="tel:7711"
                      className="py-2 px-3 rounded-xl bg-[#6B8BA4] hover:bg-[#58768E] text-white text-xs font-semibold flex items-center justify-center gap-1 transition"
                    >
                      <Phone className="w-3 h-3" /> 7711
                    </a>
                    <a
                      href="tel:911"
                      className="py-2 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#F4F7F9] text-[#243442] border border-[#D6E2E9] text-xs font-semibold flex items-center justify-center gap-1 transition"
                    >
                      <Phone className="w-3 h-3 text-[#6B8BA4]" /> 911
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-[#FFFFFF] border border-[#D6E2E9] rounded-2xl p-3.5 text-[11px] text-[#5A6D7C] leading-relaxed">
                <strong className="text-[#243442] block mb-0.5">{copy.sidebarPrivacyTitle}</strong>
                {copy.sidebarPrivacyBody}
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
