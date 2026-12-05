import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  Leaf
} from 'lucide-react';

// ============================================================================
// 1. DATA & CONSTANTS (STRICTLY IN-MEMORY, ZERO PERSISTENCE)
// ============================================================================

// Normal Amharic Riddles for the Camouflage Game
const RIDDLES = [
  {
    id: 1,
    category: 'እንስሳት (Animals)',
    clue: 'ረጅም አንገት ያለው በረሃማ ቦታ የሚኖር እንስሳ (Tall animal with a long neck)',
    answer: 'ቀጭኔ',
    englishAnswer: 'GIRAFFE',
    scrambled: ['ኔ', 'ቀ', 'ጭ', 'አ', 'ን', 'በ', 'ሳ']
  },
  {
    id: 2,
    category: 'ተፈጥሮ (Nature)',
    clue: 'በቀን ብርሃን የምትሰጥ ትልቅ ኮከብ (Gives bright light during the day)',
    answer: 'ፀሐይ',
    englishAnswer: 'SUN',
    scrambled: ['ሐ', 'ጨ', 'ፀ', 'ይ', 'ረ', 'ቃ', 'ኮ']
  },
  {
    id: 3,
    category: 'ፍራፍሬ (Fruits)',
    clue: 'ቢጫ ቀለም ያለው ጣፋጭ ፍሬ (Sweet yellow fruit)',
    answer: 'ሙዝ',
    englishAnswer: 'BANANA',
    scrambled: ['ዝ', 'ብ', 'ሙ', 'ር', 'ቱ', 'ካ', 'ን']
  }
];

// Secret Distress Trigger Keywords (Amharic + English for easy demo)
const TRIGGER_WORDS: Record<string, { am: string; en: string }> = {
  'ፍርሃት': { am: 'ፍርሃት', en: 'Fear' },
  'ጭንቀት': { am: 'ጭንቀት', en: 'Anxiety' },
  'እርዳታ': { am: 'እርዳታ', en: 'Help' },
  'ህመም': { am: 'ህመም', en: 'Pain' },
  'ጥቃት': { am: 'ጥቃት', en: 'Abuse/Violence' },
  'ብቸኝነት': { am: 'ብቸኝነት', en: 'Loneliness' },
  'fear': { am: 'ፍርሃት', en: 'Fear' },
  'anxiety': { am: 'ጭንቀት', en: 'Anxiety' },
  'help': { am: 'እርዳታ', en: 'Help' },
  'pain': { am: 'ህመም', en: 'Pain' }
};

// Ethiopian Regions & Addis Ababa Sub-Cities
const REGIONS_AND_SUBCITIES = [
  { id: 'all', group: 'National', nameAm: 'ሁሉም ኢትዮጵያ / አዲስ አበባ', nameEn: 'All Ethiopia / Addis Ababa' },
  { id: 'bole', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - ቦሌ ክፍለ ከተማ', nameEn: 'Addis Ababa - Bole Sub-City' },
  { id: 'lideta', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - ልደታ ክፍለ ከተማ', nameEn: 'Addis Ababa - Lideta Sub-City' },
  { id: 'kirkos', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - ቂርቆስ ክፍለ ከተማ', nameEn: 'Addis Ababa - Kirkos Sub-City' },
  { id: 'yeka', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - የካ ክፍለ ከተማ', nameEn: 'Addis Ababa - Yeka Sub-City' },
  { id: 'arada', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - አራዳ ክፍለ ከተማ', nameEn: 'Addis Ababa - Arada Sub-City' },
  { id: 'addis_ketema', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - አዲስ ከተማ', nameEn: 'Addis Ababa - Addis Ketema' },
  { id: 'akaky_kaliti', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - አቃቂ ቃሊቲ', nameEn: 'Addis Ababa - Akaky Kaliti' },
  { id: 'gullele', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - ጉለሌ ክፍለ ከተማ', nameEn: 'Addis Ababa - Gullele Sub-City' },
  { id: 'kolfe', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - ኮልፌ ቀራኒዮ', nameEn: 'Addis Ababa - Kolfe Keranio' },
  { id: 'nifas_silk', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - ንፋስ ስልክ ላፍቶ', nameEn: 'Addis Ababa - Nifas Silk-Lafto' },
  { id: 'lemi_kura', group: 'Addis Ababa Sub-Cities', nameAm: 'አዲስ አበባ - ለሚ ኩራ', nameEn: 'Addis Ababa - Lemi Kura' },
  { id: 'oromia', group: 'Regional States', nameAm: 'ኦሮሚያ ክልል', nameEn: 'Oromia Region' },
  { id: 'amhara', group: 'Regional States', nameAm: 'አማራ ክልል', nameEn: 'Amhara Region' },
  { id: 'tigray', group: 'Regional States', nameAm: 'ትግራይ ክልል', nameEn: 'Tigray Region' },
  { id: 'sidama', group: 'Regional States', nameAm: 'ሲዳማ ክልል', nameEn: 'Sidama Region' },
  { id: 'central_ethiopia', group: 'Regional States', nameAm: 'ማዕከላዊ ኢትዮጵያ ክልል', nameEn: 'Central Ethiopia Region' },
  { id: 'south_ethiopia', group: 'Regional States', nameAm: 'ደቡብ ኢትዮጵያ ክልል', nameEn: 'South Ethiopia Region' },
  { id: 'somali', group: 'Regional States', nameAm: 'ሶማሌ ክልል', nameEn: 'Somali Region' },
  { id: 'afar', group: 'Regional States', nameAm: 'አፋር ክልል', nameEn: 'Afar Region' },
  { id: 'dire_dawa', group: 'Chartered Cities', nameAm: 'ድሬዳዋ ከተማ አስተዳደር', nameEn: 'Dire Dawa City Administration' }
];

// Support Categories
const SUPPORT_CATEGORIES = [
  { id: 'all', labelAm: 'ሁሉም አገልግሎቶች', labelEn: 'All Services', icon: ShieldAlert },
  { id: 'hotline', labelAm: 'የስልክ ምክር', labelEn: 'Advice & Hotline', icon: Headphones },
  { id: 'medical', labelAm: 'የጤና / One-Stop', labelEn: 'Medical Care', icon: Stethoscope },
  { id: 'legal', labelAm: 'የህግ ድጋፍ', labelEn: 'Legal Aid', icon: Scale },
  { id: 'shelter', labelAm: 'ጊዜያዊ መጠለያ', labelEn: 'Safe Shelter', icon: Home },
  { id: 'psychosocial', labelAm: 'የስነ-ልቦና ድጋፍ', labelEn: 'Mental Health', icon: HeartHandshake }
];

// Realistic Localized Ethiopian GBV Support Directory
const SUPPORT_DIRECTORY = [
  {
    id: 'nat-7711',
    subCity: [
      'all', 'bole', 'lideta', 'kirkos', 'yeka', 'arada', 'addis_ketema',
      'akaky_kaliti', 'gullele', 'kolfe', 'nifas_silk', 'lemi_kura',
      'oromia', 'amhara', 'tigray', 'sidama', 'central_ethiopia',
      'south_ethiopia', 'somali', 'afar', 'dire_dawa'
    ],
    category: 'hotline',
    nameAm: 'ነፃ የሴቶች የጥሪ መስመር (7711)',
    nameEn: 'National GBV Toll-Free Helpline (7711)',
    badge: '24/7 Free & Confidential',
    phone: '7711',
    locationAm: 'በመላው ኢትዮጵያ በነፃ የሚሰራ',
    locationEn: 'Nationwide Toll-Free Line',
    hours: '24 Hours / 7 Days a Week',
    descriptionAm: 'ለጥቃት ተጎጂዎች ፈጣን የስነ-ልቦና ምክር፣ መረጃ እና የሪፈራል ትስስር በነፃ ይሰጣል።',
    descriptionEn: 'Immediate confidential counseling, crisis intervention, and referral coordination in Amharic and local languages.'
  },
  {
    id: 'awsad-6388',
    subCity: ['all', 'yeka', 'bole', 'lemi_kura', 'nifas_silk', 'oromia', 'amhara', 'sidama'],
    category: 'shelter',
    nameAm: 'አውሳድ (AWSAD) የሴቶች መጠለያና ማገገሚያ',
    nameEn: 'AWSAD Safe House & Rehabilitation',
    badge: 'Safe Shelter & Protection',
    phone: '6388',
    locationAm: 'የካ እና ቦሌ አካባቢ (ሚስጥራዊ አድራሻ)',
    locationEn: 'Yeka & Bole Districts (Confidential Location)',
    hours: '24/7 Emergency Intake',
    descriptionAm: 'ለአደጋ የተጋለጡ ሴቶች እና ልጆቻቸው ደህንነቱ የተጠበቀ መጠለያ፣ ምግብ እና የሙያ ስልጠና ይሰጣል።',
    descriptionEn: 'Provides holistic safe shelter, trauma counseling, and life skills for women and children escaping violence.'
  },
  {
    id: 'gandhi-onestop',
    subCity: ['kirkos', 'lideta', 'arada', 'nifas_silk'],
    category: 'medical',
    nameAm: 'ጋንዲ መታሰቢያ ሆስፒታል - የአንድ ማዕከል አገልግሎት',
    nameEn: 'Gandhi Memorial Hospital One-Stop Center',
    badge: 'Medical + Legal + Police',
    phone: '+251115518185',
    locationAm: 'ቂርቆስ ክፍለ ከተማ (ከልደታ ጋር ቅርብ)',
    locationEn: 'Kirkos Sub-City (Serving Kirkos & Lideta)',
    hours: '24 Hours Emergency One-Stop Unit',
    descriptionAm: 'ነፃ የህክምና ምርመራ፣ የህግ ድጋፍ እና የፖሊስ ጥበቃ በአንድ ጣሪያ ስር በሚስጥር ይሰጣል።',
    descriptionEn: 'Integrated free medical care, forensic documentation, psychosocial support, and police protection under one roof.'
  },
  {
    id: 'ewla-legal',
    subCity: ['lideta', 'kirkos', 'arada', 'all', 'oromia', 'amhara', 'dire_dawa', 'sidama'],
    category: 'legal',
    nameAm: 'የኢትዮጵያ የህግ ባለሙያ ሴቶች ማህበር (EWLA)',
    nameEn: 'Ethiopian Women Lawyers Association (EWLA)',
    badge: 'Free Legal Representation',
    phone: '+251115507774',
    locationAm: 'ልደታ / ሜክሲኮ አካባቢ፣ አዲስ አበባ',
    locationEn: 'Lideta / Mexico Square Area, Addis Ababa',
    hours: 'Mon - Fri: 8:30 AM - 5:30 PM',
    descriptionAm: 'ነፃ የህግ ምክር፣ የፍርድ ቤት ውክልና እና የጥበቃ ትዕዛዝ (Restraining Order) ድጋፍ።',
    descriptionEn: 'Free legal aid, court representation, and protection order assistance for survivors of gender-based violence.'
  },
  {
    id: 'st-pauls-onestop',
    subCity: ['gullele', 'addis_ketema', 'kolfe'],
    category: 'medical',
    nameAm: 'ቅዱስ ጳውሎስ ሆስፒታል - የጥቃት ተጎጂዎች ማዕከል',
    nameEn: "St. Paul's Hospital Millennium One-Stop Center",
    badge: 'Medical & Psychosocial',
    phone: '+251112750125',
    locationAm: 'ጉለሌ ክፍለ ከተማ (ለአዲስ ከተማ እና ኮልፌ ቅርብ)',
    locationEn: 'Gullele Sub-City (Serving Gullele, Addis Ketema & Kolfe)',
    hours: '24 Hours / 7 Days',
    descriptionAm: '24 ሰዓት የሚሰራ የህክምና፣ የስነ-ልቦና እና የህግ ጥበቃ አገልግሎት።',
    descriptionEn: 'Comprehensive 24/7 emergency medical treatment, trauma counseling, and legal referral unit.'
  },
  {
    id: 'tirunesh-beijing',
    subCity: ['akaky_kaliti', 'nifas_silk', 'bole'],
    category: 'medical',
    nameAm: 'ጥሩነሽ ቤጂንግ ሆስፒታል - One-Stop ማዕከል',
    nameEn: 'Tirunesh Beijing Hospital One-Stop Center',
    badge: 'Medical + Protection',
    phone: '+251114390530',
    locationAm: 'አቃቂ ቃሊቲ ክፍለ ከተማ',
    locationEn: 'Akaky Kaliti Sub-City',
    hours: '24 Hours Emergency Care',
    descriptionAm: 'ለአቃቂ ቃሊቲ እና ንፋስ ስልክ ላፍቶ ነዋሪዎች ነፃ የተቀናጀ የህክምናና የህግ ድጋፍ።',
    descriptionEn: 'Dedicated survivor-centered medical, psychological, and legal support center in southern Addis Ababa.'
  },
  {
    id: 'yeka-women-office',
    subCity: ['yeka', 'bole', 'lemi_kura'],
    category: 'psychosocial',
    nameAm: 'የካ እና ለሚ ኩራ ሴቶችና ህፃናት ጉዳይ ቢሮ',
    nameEn: 'Yeka & Lemi Kura Women & Children Affairs',
    badge: 'Sub-City Rapid Response',
    phone: '+251116461212',
    locationAm: 'የካ / መገናኛ አካባቢ',
    locationEn: 'Yeka / Megenagna District',
    hours: 'Mon - Fri: 8:30 AM - 5:30 PM (24/7 Police Desk)',
    descriptionAm: 'በክፍለ ከተማ ደረጃ ፈጣን የማህበራዊ ድጋፍ፣ የፖሊስ ትስስር እና የመጠለያ ሪፈራል።',
    descriptionEn: 'Sub-city protection officers connecting survivors directly to emergency shelter, police units, and social workers.'
  },
  {
    id: 'lideta-women-office',
    subCity: ['lideta', 'addis_ketema', 'arada'],
    category: 'psychosocial',
    nameAm: 'ልደታ ክፍለ ከተማ ሴቶችና ማህበራዊ ጉዳይ ጽ/ቤት',
    nameEn: 'Lideta Sub-City Women & Social Affairs Desk',
    badge: 'Local Protection Unit',
    phone: '+251115574820',
    locationAm: 'ልደታ ክፍለ ከተማ አስተዳደር ህንፃ',
    locationEn: 'Lideta Sub-City Administration Building',
    hours: 'Mon - Sat: 8:30 AM - 5:30 PM',
    descriptionAm: 'ለልደታ ነዋሪዎች ሚስጥራዊ የቤተሰብ ጥቃት ድጋፍ፣ የህግ ትስስር እና የስነ-ልቦና ምክር።',
    descriptionEn: 'Confidential case management, family mediation safety checks, and immediate referral to Gandhi One-Stop Center.'
  },
  {
    id: 'kolfe-women-office',
    subCity: ['kolfe', 'nifas_silk'],
    category: 'legal',
    nameAm: 'ኮልፌ ቀራኒዮ ልዩ የሴቶችና ህፃናት ፖሊስ ክፍል',
    nameEn: 'Kolfe Keranio Special Women & Child Police Unit',
    badge: 'Survivor Protection Police',
    phone: '991',
    locationAm: 'ኮልፌ ቀራኒዮ ክፍለ ከተማ (በተን አካባቢ)',
    locationEn: 'Kolfe Keranio Sub-City (Bethel Area)',
    hours: '24/7 Emergency Police Protection',
    descriptionAm: 'በሰለጠኑ ሴት ፖሊሶች የሚመራ ሚስጥራዊ የጥቃት ሪፖርት መቀበያ እና የአስቸኳይ ጊዜ ጥበቃ።',
    descriptionEn: 'Trained female officers providing confidential reporting, immediate physical protection, and case investigation.'
  },
  {
    id: 'regional-adama-onestop',
    subCity: ['oromia'],
    category: 'medical',
    nameAm: 'አዳማ ሆስፒታል የአንድ ማዕከል አገልግሎት (Oromia)',
    nameEn: 'Adama Hospital Medical College One-Stop Center',
    badge: 'Oromia Regional One-Stop',
    phone: '+251221112020',
    locationAm: 'አዳማ፣ ኦሮሚያ ክልል',
    locationEn: 'Adama, Oromia Region',
    hours: '24 Hours / 7 Days',
    descriptionAm: 'በኦሮሚያ ክልል ለጥቃት ተጎጂዎች ነፃ የህክምና፣ የህግ እና የስነ-ልቦና ድጋፍ በአንድ ማዕከል ይሰጣል።',
    descriptionEn: 'Integrated medical, forensic, psychological, and legal support for GBV survivors in Oromia Region.'
  },
  {
    id: 'regional-bahirdar-onestop',
    subCity: ['amhara'],
    category: 'medical',
    nameAm: 'ፈለገ ህይወት ሆስፒታል የጥቃት ተጎጂዎች ማዕከል (Amhara)',
    nameEn: 'Felege Hiwot Hospital One-Stop Center',
    badge: 'Amhara Regional One-Stop',
    phone: '+251582200201',
    locationAm: 'ባህር ዳር፣ አማራ ክልል',
    locationEn: 'Bahir Dar, Amhara Region',
    hours: '24 Hours / 7 Days',
    descriptionAm: 'በአማራ ክልል ነፃ የህክምና ምርመራ፣ የስነ-ልቦና ምክር እና የፖሊስ ጥበቃ አገልግሎት።',
    descriptionEn: 'Confidential 24/7 emergency healthcare, trauma counseling, and legal protection unit in Amhara Region.'
  },
  {
    id: 'regional-hawassa-onestop',
    subCity: ['sidama', 'south_ethiopia', 'central_ethiopia'],
    category: 'medical',
    nameAm: 'ሀዋሳ ሪፈራል ሆስፒታል One-Stop ማዕከል',
    nameEn: 'Hawassa Comprehensive Specialized Hospital One-Stop',
    badge: 'Sidama & South One-Stop',
    phone: '+251462206040',
    locationAm: 'ሀዋሳ፣ ሲዳማ ክልል',
    locationEn: 'Hawassa, Sidama Region',
    hours: '24 Hours / 7 Days',
    descriptionAm: 'ለሲዳማ፣ ደቡብ እና ማዕከላዊ ኢትዮጵያ ክልሎች የተቀናጀ የህክምና እና የህግ ጥበቃ ማዕከል።',
    descriptionEn: 'Regional survivor-centered medical, psychosocial, and legal protection services.'
  },
  {
    id: 'regional-mekelle-onestop',
    subCity: ['tigray'],
    category: 'medical',
    nameAm: 'ዓይደር ሪፈራል ሆስፒታል One-Stop ማዕከል (Tigray)',
    nameEn: 'Ayder Comprehensive Hospital One-Stop Center',
    badge: 'Tigray Regional One-Stop',
    phone: '+251344416690',
    locationAm: 'መቐለ፣ ትግራይ ክልል',
    locationEn: 'Mekelle, Tigray Region',
    hours: '24 Hours / 7 Days',
    descriptionAm: 'በትግራይ ክልል ነፃ የህክምና፣ የስነ-ልቦና እና የህግ ድጋፍ አገልግሎት።',
    descriptionEn: '24/7 free medical care, trauma support, and legal referral services in Tigray Region.'
  },
  {
    id: 'regional-diredawa-somali-afar',
    subCity: ['dire_dawa', 'somali', 'afar'],
    category: 'psychosocial',
    nameAm: 'ድል ጮራ እና ምስራቅ ኢትዮጵያ የሴቶች ድጋፍ ማዕከል',
    nameEn: 'Dil Chora Hospital & Eastern Regional GBV Desk',
    badge: 'Eastern Ethiopia Support',
    phone: '+251251112121',
    locationAm: 'ድሬዳዋ / ጅግጅጋ / ሰመራ',
    locationEn: 'Dire Dawa / Jigjiga / Semera',
    hours: '24 Hours Emergency Support',
    descriptionAm: 'ለድሬዳዋ፣ ሶማሌ እና አፋር ክልል ሴቶች ሚስጥራዊ የጤና፣ የህግ እና የመጠለያ ትስስር።',
    descriptionEn: 'Confidential medical care, protection officers, and safe referral network for Eastern Ethiopia.'
  }
];

// Minimalist Line-Art Botanical Leaf Emblem & Flourish SVGs (Inspired by Lumina Wellness)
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
      stroke="#889685"
      strokeWidth="1.4"
      fill="#F9F6F1"
    />
    <path
      d="M18 6V30M18 13L13 18M18 18L23 22M18 22L13 26"
      stroke="#C4A478"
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
      stroke="#697567"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M28 64C22 52 24 41 33 36C37 46 35 56 28 64Z"
      fill="#7B8879"
      fillOpacity="0.45"
    />
    <path
      d="M48 48C42 36 45 25 55 21C58 31 55 41 48 48Z"
      fill="#7B8879"
      fillOpacity="0.45"
    />
    <path
      d="M36 62C48 60 58 63 62 71C51 73 42 70 36 62Z"
      fill="#7B8879"
      fillOpacity="0.35"
    />
    <path
      d="M64 36C75 33 85 36 90 44C79 46 70 43 64 36Z"
      fill="#7B8879"
      fillOpacity="0.35"
    />
  </svg>
);

const BotanicalDivider = () => (
  <div className="flex items-center justify-center gap-3 my-1" aria-hidden="true">
    <span className="h-[1px] w-14 bg-[#DFD7CC]" />
    <Leaf className="w-3.5 h-3.5 text-[#C4A478]" strokeWidth={1.6} />
    <span className="h-[1px] w-14 bg-[#DFD7CC]" />
  </div>
);

// ============================================================================
// 2. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation State: 'game' (Camouflage) | 'hub' (Safe Landing) | 'directory' (Sub-city Support) | 'chat' (AI Listener)
  const [view, setView] = useState<'game' | 'hub' | 'directory' | 'chat'>('game');

  // Camouflage Game State (Volatile memory only)
  const [riddleIndex, setRiddleIndex] = useState(0);
  const [score, setScore] = useState(50);
  const [inputWord, setInputWord] = useState('');
  const [gameFeedback, setGameFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showDemoHelper, setShowDemoHelper] = useState(true);

  // Secret Safe Space State (Volatile memory only - wiped completely on shake/exit)
  const [detectedEmotion, setDetectedEmotion] = useState<{ am: string; en: string } | null>(null);
  const [selectedSubCity, setSelectedSubCity] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [chatMessages, setChatMessages] = useState<Array<{ id: string; sender: 'user' | 'bot'; textAm: string; textEn: string }>>([]);
  const [chatInput, setChatInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [escapeToast, setEscapeToast] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const lastShakeTime = useRef(0);

  // --------------------------------------------------------------------------
  // ZERO-TRACE PANIC WIPE & ESCAPE FUNCTION
  // --------------------------------------------------------------------------
  const triggerPanicEscape = useCallback(() => {
    // 1. Immediately wipe all sensitive state in volatile memory
    setDetectedEmotion(null);
    setSelectedSubCity('all');
    setSelectedCategory('all');
    setChatMessages([]);
    setChatInput('');
    setIsBotTyping(false);
    setInputWord('');
    setGameFeedback(null);
    setShowHint(false);

    // 2. Snap immediately back to the innocent Amharic word game
    setView('game');

    // 3. Subtle visual confirmation (looks like a normal game reset)
    setEscapeToast(true);
    setTimeout(() => setEscapeToast(false), 2000);
  }, []);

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
  // CAMOUFLAGE GAME HANDLERS
  // --------------------------------------------------------------------------
  const currentRiddle = RIDDLES[riddleIndex];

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

    // 1. Check for Secret Emotional / Distress Trigger Words
    const matchedTrigger = Object.keys(TRIGGER_WORDS).find(
      (key) => cleaned === key.toLowerCase() || cleaned.includes(key.toLowerCase())
    );

    if (matchedTrigger) {
      const emotionObj = TRIGGER_WORDS[matchedTrigger];
      setDetectedEmotion(emotionObj);
      setInputWord('');
      setGameFeedback(null);

      // Initialize empathetic greeting in chat memory based on her typed feeling
      setChatMessages([
        {
          id: 'init-1',
          sender: 'bot',
          textAm: `እዚህ ደህና ነሽ። "${emotionObj.am}" እንደተሰማሽ አይቻለሁ። ማንም ሊያየው አይችልም፤ የምትጽፊው ነገር አይቀመጥም። ስሜትሽን ማጋራት ትፈልጊያለሽ ወይስ ቀጥታ የድጋፍ አገልግሎት ማግኘት ትፈልጊያለሽ?`,
          textEn: `You are safe here. I hear that you are feeling "${emotionObj.en}". Nothing you type is ever saved or tracked. Would you like to talk through what you're feeling, or connect directly with support services near you?`
        }
      ]);

      // Silently transition to the Safe Space Hub
      setView('hub');
      return;
    }

    // 2. Normal Game Logic (Keep the disguise completely functional and convincing)
    if (
      cleaned === currentRiddle.answer ||
      cleaned === currentRiddle.englishAnswer.toLowerCase()
    ) {
      setScore((prev) => prev + 10);
      setGameFeedback({
        type: 'success',
        text: 'ጎበዝ! ትክክለኛ መልስ (+10 ነጥብ) • Correct!'
      });
      setTimeout(() => {
        setRiddleIndex((prev) => (prev + 1) % RIDDLES.length);
        setInputWord('');
        setGameFeedback(null);
        setShowHint(false);
      }, 1100);
    } else {
      setGameFeedback({
        type: 'error',
        text: 'እንደገና ይሞክሩ! • Try again!'
      });
    }
  };

  // --------------------------------------------------------------------------
  // EMPATHETIC AI LISTENER CHAT HANDLER (GEMINI API + SAFE FALLBACK)
  // --------------------------------------------------------------------------
  const handleSendChatMessage = async (customText: string | null = null) => {
    const textToSend = (customText ?? chatInput).trim();
    if (!textToSend || isBotTyping) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user' as const,
      textAm: textToSend,
      textEn: ''
    };

    setChatMessages((prev) => [...prev, userMsg]);
    if (!customText) setChatInput('');
    setIsBotTyping(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      if (!apiKey) throw new Error('API fallback');
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const systemPrompt = `You are a compassionate, trauma-informed, confidential Ethiopian GBV support companion speaking in warm, gentle Amharic followed by a brief English translation.
      Rules:
      - Validate her feelings without judgment. Never blame the survivor.
      - Keep responses concise (2-4 short sentences in Amharic, then 1-2 sentences in English).
      - Remind her she is not alone and that confidential help (like the free 7711 hotline or local Addis Ababa One-Stop Centers) is available whenever she is ready.
      - Do not ask for her real name, address, or identifying details.`;

      const payload = {
        contents: [
          {
            parts: [
              {
                text: `User's initial feeling: ${detectedEmotion?.am || 'Distress'}. User message: ${textToSend}`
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
      const replyText = result?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (replyText) {
        setChatMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'bot',
            textAm: replyText,
            textEn: ''
          }
        ]);
      } else {
        throw new Error('Empty response');
      }
    } catch {
      const lower = textToSend.toLowerCase();
      let replyAm =
        'ስሜትሽን ስላጋራሽኝ አመሰግናለሁ። እየደረሰብሽ ያለው ነገር ያንቺ ጥፋት አይደለም፤ ብቻሽንም አይደለሽም። አሁን ትንሽ ረጋ ብለሽ በጥልቀት ተንፍሺ። በአቅራቢያሽ ያለ የድጋፍ ማዕከል ወይም ነፃ የስልክ መስመር (7711) እንድናይ ትፈልጊያለሽ?';
      let replyEn =
        'Thank you for sharing what you are going through. What is happening is not your fault, and you are not alone. Take a slow, deep breath. Would you like to view confidential support centers in your sub-city or call 7711?';

      if (lower.includes('ቤት') || lower.includes('safe') || lower.includes('danger') || lower.includes('አደጋ')) {
        replyAm =
          'ደህንነትሽ ከሁሉም በላይ ቅድሚያ የሚሰጠው ጉዳይ ነው። ቤት ውስጥ አደጋ ላይ ከሆንሽ እባክሽ በአስቸኳይ ወደ ነፃው የስልክ መስመር 7711 ወይም 6388 (AWSAD መጠለያ) ደውዪ። ከታች ያለውን "ድጋፍ አግኝ" ቁልፍ በመጫን የክፍለ ከተማሽን አድራሻ ማግኘት ትችያለሽ።';
        replyEn =
          'Your physical safety comes first. If you are in danger at home, please call 7711 or 6388 (AWSAD Safe Shelter) immediately, or tap "Find Support" to see your sub-city protection desk.';
      } else if (lower.includes('ትንፋሽ') || lower.includes('breathe') || lower.includes('calm') || lower.includes('መረጋጋት')) {
        replyAm =
          'አብረን እንሞክር፦ ለ 4 ሰከንድ በአፍንጫሽ በቀስታ አየር ወደ ውስጥ ሳቢ... ለ 4 ሰከንድ ያዢው... ለ 6 ሰከንድ በቀስታ አውጪው። እዚህ ጋር ነኝ፣ ምንም የሚያስቸኩል ነገር የለም።';
        replyEn =
          'Let’s do this together: Breathe in slowly for 4 seconds... hold for 4 seconds... and breathe out gently for 6 seconds. I am right here with you.';
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          textAm: replyAm,
          textEn: replyEn
        }
      ]);
    } finally {
      setIsBotTyping(false);
    }
  };

  // Filtered directory items based on selected Sub-City and Category
  const filteredServices = SUPPORT_DIRECTORY.filter((item) => {
    const matchesSubCity =
      selectedSubCity === 'all' || item.subCity.includes(selectedSubCity);
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSubCity && matchesCategory;
  });

  // ============================================================================
  // 3. RENDER: CAMOUFLAGE MINDFUL WORD RIDDLE GAME (LUMINA WELLNESS AESTHETIC)
  // ============================================================================
  if (view === 'game') {
    return (
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center p-0 sm:p-4 select-none"
        style={{
          backgroundColor: '#EAE4DC',
          fontFamily: "'Plus Jakarta Sans', 'Noto Sans Ethiopic', system-ui, sans-serif"
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
          .font-editorial { font-family: 'Cormorant Garamond', 'Noto Sans Ethiopic', Georgia, serif; }
        `}</style>

        <div className="w-full max-w-md min-h-screen sm:min-h-[760px] sm:rounded-[28px] overflow-hidden shadow-xl border border-[#E5DFD6] flex flex-col justify-between bg-[#F9F6F1] text-[#3D443D] relative">
          {/* Top Editorial Navigation Bar (Matches Lumina Wellness Header) */}
          <div className="px-5 py-4 bg-[#F9F6F1] border-b border-[#E5DFD6] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  setRiddleIndex((prev) => (prev + 1) % RIDDLES.length);
                  setInputWord('');
                  setGameFeedback(null);
                }}
                aria-label="Next Puzzle"
                className="p-1.5 rounded-full hover:bg-[#EFEAE2] text-[#5C635C] active:scale-95 transition"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <BotanicalMarkSVG className="w-6 h-6" />
              <div>
                <span className="font-editorial text-base tracking-[0.18em] font-semibold text-[#3D443D] block leading-none">
                  LUMINA
                </span>
                <span className="text-[10px] text-[#7A756E] tracking-wide">
                  የቃላት ማረፊያ • Mindful Word Puzzle
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-[#6B665F] bg-[#EFEAE2] px-2.5 py-1 rounded-full">
                {riddleIndex + 1}/{RIDDLES.length}
              </span>
              <button
                onClick={() => setShowDemoHelper((prev) => !prev)}
                aria-label="Game Settings"
                className="p-2 rounded-full hover:bg-[#EFEAE2] text-[#5C635C] active:scale-95 transition"
                title="Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Muted Sage Botanical Hero Banner (Matches Top Hero in image_a2bb24.jpg) */}
          <div className="relative bg-gradient-to-b from-[#CBD2C8] via-[#B4BFB1] to-[#9BA898] px-6 pt-5 pb-6 text-center overflow-hidden">
            <div className="absolute bottom-0 left-0">
              <BotanicalCornerFlourish />
            </div>
            <div className="absolute bottom-0 right-0">
              <BotanicalCornerFlourish flip />
            </div>

            <p className="text-[10px] uppercase tracking-[0.2em] text-[#3D443D]/80 font-semibold">
              {currentRiddle.category} • BALANCE SCORE
            </p>
            <div className="font-editorial text-5xl sm:text-6xl font-semibold text-[#2E352E] my-1 tracking-tight">
              {score}
            </div>
            {escapeToast && (
              <span className="inline-block mb-1 text-[11px] bg-[#F9F6F1]/90 px-3 py-0.5 rounded-full text-[#3D443D] border border-[#E5DFD6]">
                ጨዋታው ታድሷል • Session Reset
              </span>
            )}

            {/* Clue Card */}
            <div className="relative z-10 mt-2 bg-[#F9F6F1]/92 backdrop-blur-xs rounded-2xl px-4 py-3 border border-[#E5DFD6] shadow-2xs">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#889685] font-semibold mb-1">
                እንቆቅልሽ / Daily Reflection Clue
              </p>
              <p className="text-sm sm:text-base font-medium text-[#3D443D] leading-snug">
                {currentRiddle.clue}
              </p>
              {showHint && (
                <p className="mt-2 text-xs bg-[#F3ECE1] text-[#8A6D43] border border-[#E2D3BC] py-1 px-2.5 rounded-lg">
                  ፍንጭ (Hint): መልሱ "{currentRiddle.answer[0]}..." ({currentRiddle.englishAnswer})
                </p>
              )}
            </div>
          </div>

          {/* Warm Sandstone & Parchment Interactive Answer Strip */}
          <div className="px-5 pt-4">
            <div className="w-full bg-[#EFEAE2] py-3 px-3 rounded-2xl border border-[#DFD7CC] flex items-center justify-between gap-2 shadow-2xs">
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                aria-label="Hint"
                title="Gentle Hint"
                className="w-10 h-10 rounded-xl bg-[#9BA898] hover:bg-[#889685] active:scale-95 flex items-center justify-center shadow-2xs shrink-0 transition"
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
                  placeholder="ቃሉን እዚህ ይጻፉ..."
                  className="w-full bg-transparent text-center text-2xl sm:text-3xl font-editorial font-semibold tracking-widest text-[#3D443D] placeholder-[#A49E95] focus:outline-none"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                />
              </form>

              <button
                type="button"
                onClick={handleBackspace}
                aria-label="Backspace"
                title="Clear Letter"
                className="w-10 h-10 rounded-xl bg-[#C4A478] hover:bg-[#B39264] active:scale-95 flex items-center justify-center shadow-2xs shrink-0 transition"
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
                      ? 'bg-[#E5ECE3] text-[#4A5D47] border border-[#C6D4C3]'
                      : 'bg-[#F5E6E4] text-[#8E4A44] border border-[#E3C6C3]'
                  }`}
                >
                  {gameFeedback.text}
                </span>
              )}
            </div>
          </div>

          {/* Botanical Letter Tiles & Warm Champagne CTA Button */}
          <div className="px-5 pb-5">
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {currentRiddle.scrambled.map((char, idx) => {
                const isHighlighted = idx % 2 === 0;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleTileClick(char)}
                    className={`h-13 sm:h-14 rounded-xl font-medium text-lg sm:text-xl flex items-center justify-center border active:scale-95 transition ${
                      isHighlighted
                        ? 'bg-white text-[#3D443D] border-[#DFD7CC] hover:bg-[#F4EFE7] shadow-2xs'
                        : 'bg-[#ECE6DC] text-[#565B54] border-[#DFD7CC] hover:bg-[#E4DDD1]'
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
              className="mt-4 w-full py-3.5 rounded-xl bg-[#C4A478] hover:bg-[#B39264] text-white font-medium text-sm tracking-wide shadow-xs active:scale-[0.99] transition"
            >
              አረጋግጥ • Check Word
            </button>
          </div>

          {/* Discreet Hackathon Judge Helper Bar */}
          {showDemoHelper && (
            <div className="bg-[#EFEAE2] px-4 py-3 text-[11px] text-[#5C5750] border-t border-[#E5DFD6]">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold uppercase tracking-wider text-[#6E7D6B] flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" /> Hackathon Judge Guide
                </span>
                <button
                  onClick={() => setShowDemoHelper(false)}
                  className="text-[#8A6D43] hover:underline font-medium"
                >
                  Hide
                </button>
              </div>
              <p className="leading-relaxed mb-2">
                Normal answer: tap tiles for <strong>ቀጭኔ</strong>. To unlock the secret GBV safe space, type an Amharic emotion or tap a quick-test chip:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['ፍርሃት', 'ጭንቀት', 'እርዳታ', 'fear'].map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => setInputWord(word)}
                    className="px-2.5 py-1 rounded-md bg-white hover:bg-[#F9F6F1] border border-[#DFD7CC] text-[#3D443D] font-medium transition"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ============================================================================
  // SHARED SECRET SAFE-SPACE TOP HEADER WITH SHAKE-TO-ESCAPE & QUICK EXIT
  // ============================================================================
  const SecretTopBar = ({ title, showBackToHub = false }: { title?: string; showBackToHub?: boolean }) => (
    <div className="sticky top-0 z-30 bg-[#F9F6F1]/95 backdrop-blur-md border-b border-[#E5DFD6] px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        {showBackToHub ? (
          <button
            onClick={() => setView('hub')}
            className="p-2 -ml-2 rounded-full hover:bg-[#EFEAE2] text-[#3D443D] transition"
            aria-label="Back to Safe Hub"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <BotanicalMarkSVG className="w-7 h-7" />
        )}
        <div>
          <span className="font-editorial text-sm sm:text-base font-semibold text-[#3D443D] block leading-none tracking-wide">
            {title || 'LUMINA • ደህንነቱ የተጠበቀ ቦታ'}
          </span>
          <span className="text-[10px] text-[#6E7D6B] font-medium flex items-center gap-1 mt-0.5">
            <EyeOff className="w-2.5 h-2.5" /> Zero-Trace • ምንም መረጃ አይቀመጥም
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={triggerPanicEscape}
          title="Simulate Phone Shake Escape"
          className="px-2.5 py-1.5 rounded-full bg-[#EFEAE2] hover:bg-[#E5DFD6] border border-[#DFD7CC] text-[#5C5750] text-[11px] font-medium flex items-center gap-1 active:scale-95 transition"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#8A6D43]" />
          <span className="hidden xs:inline">Shake</span> Exit
        </button>

        <button
          onClick={triggerPanicEscape}
          aria-label="Quick Exit to Game"
          title="Instant Exit to Word Game"
          className="p-2 rounded-full bg-[#F3E6E4] hover:bg-[#EAD7D4] text-[#8E4A44] active:scale-95 transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  // ============================================================================
  // 4. RENDER: SECRET SAFE SPACE LANDING HUB (EDITORIAL BOTANICAL WELLNESS)
  // ============================================================================
  if (view === 'hub') {
    const selectedRegionObj = REGIONS_AND_SUBCITIES.find((r) => r.id === selectedSubCity);

    return (
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center p-0 sm:p-4"
        style={{
          backgroundColor: '#EAE4DC',
          fontFamily: "'Plus Jakarta Sans', 'Noto Sans Ethiopic', system-ui, sans-serif"
        }}
      >
        <div className="w-full max-w-2xl min-h-screen sm:min-h-[700px] sm:rounded-[28px] overflow-hidden shadow-xl border border-[#E5DFD6] flex flex-col bg-[#F9F6F1] text-[#3D443D]">
          <SecretTopBar title="LUMINA • Safe Sanctuary" />

          <div className="flex-1 flex flex-col justify-between overflow-y-auto">
            {/* Muted Sage Hero Section (Mirrors image_a2bb24.jpg "Find Your Balance") */}
            <div className="relative bg-gradient-to-b from-[#CBD2C8] via-[#B4BFB1] to-[#9BA898] px-6 pt-7 pb-8 text-center overflow-hidden border-b border-[#E5DFD6]">
              <div className="absolute bottom-0 left-0">
                <BotanicalCornerFlourish />
              </div>
              <div className="absolute bottom-0 right-0">
                <BotanicalCornerFlourish flip />
              </div>

              <div className="relative z-10 max-w-md mx-auto">
                {detectedEmotion && (
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F9F6F1]/90 text-[#3D443D] border border-[#E5DFD6] text-xs font-medium mb-3">
                    <HeartHandshake className="w-3.5 h-3.5 text-[#889685]" />
                    <span>
                      ስሜትሽ ተረድቷል: {detectedEmotion.am} ({detectedEmotion.en})
                    </span>
                  </div>
                )}

                <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2E352E] tracking-tight leading-tight">
                  Find Your Safe Space
                </h1>
                <p className="text-xs sm:text-sm text-[#3D443D]/90 mt-1.5 leading-relaxed">
                  ሰላም! እዚህ ደህና ነሽ። ዛሬ እንዴት ልንረዳሽ እንችላለን?
                  <br />
                  <span className="text-[11px] text-[#3D443D]/75">
                    Compassionate, confidential support to restore calm, safety, and clarity.
                  </span>
                </p>
                <div className="mt-3">
                  <BotanicalDivider />
                </div>
              </div>
            </div>

            {/* Body Content on Warm Cream Parchment */}
            <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
              {/* Region / Sub-City Selector Card */}
              <div className="bg-white/80 border border-[#E5DFD6] rounded-2xl p-4 shadow-2xs">
                <label
                  htmlFor="hub-region-select"
                  className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[#6E7D6B] mb-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C4A478]" />
                  <span>Select Region or Sub-City (ክልል ወይም ክፍለ ከተማ ይምረጡ)</span>
                </label>
                <div className="relative">
                  <select
                    id="hub-region-select"
                    value={selectedSubCity}
                    onChange={(e) => setSelectedSubCity(e.target.value)}
                    className="w-full appearance-none rounded-xl bg-[#F9F6F1] border border-[#DFD7CC] focus:border-[#9BA898] px-3.5 py-2.5 pr-10 text-xs sm:text-sm font-medium text-[#3D443D] focus:outline-none transition"
                  >
                    <option value="all">ሁሉም ኢትዮጵያ / አዲስ አበባ (All Ethiopia / Addis Ababa)</option>
                    <optgroup label="Addis Ababa Sub-Cities (የአዲስ አበባ ክፍለ ከተሞች)">
                      {REGIONS_AND_SUBCITIES.filter((r) => r.group === 'Addis Ababa Sub-Cities').map((sc) => (
                        <option key={sc.id} value={sc.id}>
                          {sc.nameAm} — {sc.nameEn}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Regional States & Cities (ክልሎች)">
                      {REGIONS_AND_SUBCITIES.filter(
                        (r) => r.group === 'Regional States' || r.group === 'Chartered Cities'
                      ).map((reg) => (
                        <option key={reg.id} value={reg.id}>
                          {reg.nameAm} — {reg.nameEn}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#889685] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Two Featured Pathway Cards (Matches "Featured Programs" Cards in image_a2bb24.jpg) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 items-stretch">
                {/* LEFT CARD: Empathetic AI Listener */}
                <div className="rounded-2xl p-5 sm:p-6 bg-white border border-[#E5DFD6] flex flex-col justify-between text-center shadow-2xs">
                  <div className="flex flex-col items-center space-y-2.5">
                    <div className="w-12 h-12 rounded-full bg-[#EFEAE2] border border-[#E5DFD6] flex items-center justify-center text-[#8A6D43]">
                      <MessageCircleHeart className="w-5 h-5" />
                    </div>
                    <h2 className="font-editorial text-xl font-semibold text-[#3D443D] leading-snug">
                      Share What You Feel
                    </h2>
                    <p className="text-xs font-medium text-[#889685]">
                      ስሜቴን ማጋራት እፈልጋለሁ
                    </p>
                    <p className="text-xs text-[#6B665F] leading-relaxed">
                      Speak freely in Amharic or English with our gentle, non-judgmental AI listener. Zero history is ever saved.
                    </p>
                  </div>

                  <div className="pt-5">
                    <button
                      onClick={() => setView('chat')}
                      className="w-full py-2.5 px-5 rounded-xl bg-[#C4A478] hover:bg-[#B39264] text-white text-xs font-medium tracking-wide shadow-2xs active:scale-95 transition"
                    >
                      አሁን አውራ • Talk Now
                    </button>
                  </div>
                </div>

                {/* RIGHT CARD: Find Local Support */}
                <div className="rounded-2xl p-5 sm:p-6 bg-[#9BA898]/20 border border-[#C9D1C6] flex flex-col justify-between text-center shadow-2xs">
                  <div className="flex flex-col items-center space-y-2.5">
                    <div className="w-12 h-12 rounded-full bg-[#9BA898] flex items-center justify-center text-white">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <h2 className="font-editorial text-xl font-semibold text-[#3D443D] leading-snug">
                      Find Local Support
                    </h2>
                    <p className="text-xs font-medium text-[#6E7D6B]">
                      ቀጥታ የድጋፍ አገልግሎት ያግኙ
                    </p>
                    <p className="text-xs text-[#6B665F] leading-relaxed">
                      Connect directly with verified medical, legal, safe shelter, and protection desks in{' '}
                      <span className="font-semibold text-[#3D443D]">
                        {selectedRegionObj ? selectedRegionObj.nameEn : 'your region'}
                      </span>.
                    </p>
                  </div>

                  <div className="pt-5">
                    <button
                      onClick={() => {
                        setSelectedCategory('all');
                        setView('directory');
                      }}
                      className="w-full py-2.5 px-5 rounded-xl bg-[#889685] hover:bg-[#768573] text-white text-xs font-medium tracking-wide shadow-2xs active:scale-95 transition"
                    >
                      ድጋፍ አግኝ • Find Support
                    </button>
                  </div>
                </div>
              </div>

              {/* Subtle Safety Footer */}
              <div className="bg-[#EFEAE2]/80 rounded-xl px-4 py-2.5 border border-[#E5DFD6] flex items-center gap-2.5 text-[11px] text-[#6B665F]">
                <Smartphone className="w-4 h-4 text-[#889685] shrink-0" />
                <span>
                  <strong>Quick Exit:</strong> Shake your phone or tap <strong>Shake Exit / X</strong> at any moment to return immediately to the word puzzle.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 5. RENDER: SUB-CITY & REGIONAL LOCALIZED SUPPORT DIRECTORY
  // ============================================================================
  if (view === 'directory') {
    return (
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center p-0 sm:p-4"
        style={{
          backgroundColor: '#EAE4DC',
          fontFamily: "'Plus Jakarta Sans', 'Noto Sans Ethiopic', system-ui, sans-serif"
        }}
      >
        <div className="w-full max-w-2xl min-h-screen sm:min-h-[760px] sm:rounded-[28px] overflow-hidden shadow-xl border border-[#E5DFD6] flex flex-col bg-[#F9F6F1] text-[#3D443D]">
          <SecretTopBar title="LUMINA • ድጋፍ ያግኙ" showBackToHub={true} />

          <div className="p-5 sm:p-6 flex-1 overflow-y-auto space-y-5">
            {/* Editorial Header & Region Selector */}
            <div className="bg-white border border-[#E5DFD6] rounded-2xl p-4 sm:p-5 shadow-2xs">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#889685] font-semibold">
                VERIFIED CARE & PROTECTION DIRECTORY
              </p>
              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#3D443D] mt-0.5">
                ድጋፍ ያግኙ • Find Support
              </h1>
              <p className="text-xs text-[#6B665F] mt-1">
                ያሉበትን ክልል ወይም ክፍለ ከተማ ይምረጡ፤ ቀጥታ የስልክ እና የአድራሻ መረጃ ያገኛሉ።
              </p>

              <div className="mt-3.5 relative">
                <label
                  htmlFor="subcity-select"
                  className="block text-[11px] font-semibold text-[#5C635C] mb-1.5"
                >
                  ክልል ወይም ክፍለ ከተማ ይምረጡ / Select Region or Sub-City:
                </label>
                <div className="relative">
                  <select
                    id="subcity-select"
                    value={selectedSubCity}
                    onChange={(e) => setSelectedSubCity(e.target.value)}
                    className="w-full appearance-none rounded-xl bg-[#F9F6F1] border border-[#DFD7CC] focus:border-[#9BA898] px-4 py-3 pr-10 text-xs sm:text-sm font-medium text-[#3D443D] focus:outline-none transition"
                  >
                    <option value="all">ሁሉም ኢትዮጵያ / አዲስ አበባ (All Ethiopia / Addis Ababa)</option>
                    <optgroup label="Addis Ababa Sub-Cities (የአዲስ አበባ ክፍለ ከተሞች)">
                      {REGIONS_AND_SUBCITIES.filter((r) => r.group === 'Addis Ababa Sub-Cities').map((sc) => (
                        <option key={sc.id} value={sc.id}>
                          {sc.nameAm} ({sc.nameEn})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Regional States & Cities (ክልሎች)">
                      {REGIONS_AND_SUBCITIES.filter(
                        (r) => r.group === 'Regional States' || r.group === 'Chartered Cities'
                      ).map((reg) => (
                        <option key={reg.id} value={reg.id}>
                          {reg.nameAm} ({reg.nameEn})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#889685] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Category Filter Pills (Botanical Sage & Champagne Palette) */}
            <div className="grid grid-cols-3 gap-2">
              {SUPPORT_CATEGORIES.map((cat) => {
                const IconComp = cat.icon;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-3 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 border transition active:scale-95 ${
                      active
                        ? 'bg-[#889685] text-white border-[#889685] shadow-2xs'
                        : 'bg-white hover:bg-[#F3EFE8] text-[#3D443D] border-[#E5DFD6]'
                    }`}
                  >
                    <IconComp
                      className={`w-4 h-4 ${
                        active ? 'text-white' : 'text-[#8A6D43]'
                      }`}
                    />
                    <span className="text-[11px] font-semibold leading-tight">
                      {cat.labelAm}
                    </span>
                    <span
                      className={`text-[9px] leading-none ${
                        active ? 'text-white/85' : 'text-[#8C867E]'
                      }`}
                    >
                      {cat.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Localized Support Service Cards */}
            <div className="space-y-3.5 pb-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-[#5C635C]">
                  የተገኙ አገልግሎቶች ({filteredServices.length})
                </span>
                {selectedSubCity !== 'all' && (
                  <button
                    onClick={() => setSelectedSubCity('all')}
                    className="text-[11px] font-medium text-[#8A6D43] hover:underline"
                  >
                    ሁሉንም አሳይ (Show All)
                  </button>
                )}
              </div>

              {filteredServices.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center border border-[#E5DFD6]">
                  <p className="font-editorial text-lg font-semibold text-[#3D443D]">
                    በዚህ ምድብ የተለየ ውጤት አልተገኘም
                  </p>
                  <p className="text-xs text-[#6B665F] mt-1 mb-4">
                    ሁሉንም አገልግሎቶች ይመልከቱ ወይም 24/7 ነፃ መስመር 7711 ይደውሉ።
                  </p>
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className="px-5 py-2 rounded-xl bg-[#C4A478] text-white text-xs font-medium"
                  >
                    ሁሉንም አገልግሎቶች አሳይ
                  </button>
                </div>
              ) : (
                filteredServices.map((service) => (
                  <div
                    key={service.id}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5DFD6] shadow-2xs space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFEAE2] text-[#7A623F] border border-[#E2D8C9] text-[10px] font-semibold mb-1.5">
                          {service.badge}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-[#3D443D] leading-snug">
                          {service.nameAm}
                        </h3>
                        <p className="font-editorial text-sm font-medium text-[#6E7D6B]">
                          {service.nameEn}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[#6B665F] leading-relaxed">
                      {service.descriptionAm}
                    </p>

                    <div className="bg-[#F9F6F1] rounded-xl p-3 border border-[#EAE4DC] space-y-1.5 text-[11px] text-[#5C5750]">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#889685] shrink-0" />
                        <span>{service.locationAm}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#889685] shrink-0" />
                        <span>{service.hours}</span>
                      </div>
                    </div>

                    <a
                      href={`tel:${service.phone}`}
                      className="w-full py-3 rounded-xl bg-[#C4A478] hover:bg-[#B39264] text-white font-medium text-xs tracking-wide flex items-center justify-center gap-2 shadow-2xs active:scale-[0.99] transition"
                    >
                      <Phone className="w-4 h-4" />
                      አሁን ይደውሉ • Call {service.phone}
                    </a>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 6. RENDER: EMPATHETIC AI LISTENER CHAT (SERENE BOTANICAL SANCTUARY)
  // ============================================================================
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-0 sm:p-4"
      style={{
        backgroundColor: '#EAE4DC',
        fontFamily: "'Plus Jakarta Sans', 'Noto Sans Ethiopic', system-ui, sans-serif"
      }}
    >
      <div className="w-full max-w-md h-screen sm:h-[760px] sm:rounded-[28px] overflow-hidden shadow-xl border border-[#E5DFD6] flex flex-col bg-[#F9F6F1] text-[#3D443D]">
        <SecretTopBar title="LUMINA • ሚስጥራዊ ውይይት" showBackToHub={true} />

        {/* Sub-header quick switch to Sub-city Support */}
        <div className="bg-[#EFEAE2]/85 px-4 py-2 border-b border-[#E5DFD6] flex items-center justify-between">
          <span className="text-[11px] text-[#5C635C] font-medium flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#6E7D6B]" />
            ውይይቱ አይቀመጥም (Ephemeral Session)
          </span>
          <button
            onClick={() => setView('directory')}
            className="text-[11px] font-semibold text-[#8A6D43] hover:underline flex items-center gap-1"
          >
            <MapPin className="w-3 h-3" /> ድጋፍ አግኝ (Directory)
          </button>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {chatMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                    isUser
                      ? 'bg-[#889685] text-white rounded-br-sm'
                      : 'bg-white text-[#3D443D] border border-[#E5DFD6] rounded-bl-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.textAm}</p>
                  {msg.textEn && (
                    <p
                      className={`mt-1.5 pt-1.5 border-t text-[11px] ${
                        isUser
                          ? 'border-white/25 text-white/90'
                          : 'border-[#EFEAE2] text-[#7A756E]'
                      }`}
                    >
                      {msg.textEn}
                    </p>
                  )}
                </div>
              </div>
            );
          })}

          {isBotTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-[#E5DFD6] rounded-2xl px-4 py-3 text-xs text-[#889685] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9BA898] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#9BA898] animate-bounce [animation-delay:0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#9BA898] animate-bounce [animation-delay:0.3s]" />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Prompt Chips */}
        <div className="px-3 py-2 bg-[#F9F6F1] border-t border-[#E5DFD6] flex gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { am: 'ቤት ውስጥ ደህንነት አይሰማኝም', en: 'Not safe at home' },
            { am: 'ለመረጋጋት እርዳኝ', en: 'Help me breathe' },
            { am: 'የክፍለ ከተማ እርዳታ እፈልጋለሁ', en: 'Sub-city help' }
          ].map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendChatMessage(chip.am)}
              className="shrink-0 px-3 py-1.5 rounded-full bg-white hover:bg-[#EFEAE2] border border-[#DFD7CC] text-[#4E544E] text-[11px] font-medium transition"
            >
              {chip.am}
            </button>
          ))}
        </div>

        {/* Message Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendChatMessage();
          }}
          className="p-3 bg-white border-t border-[#E5DFD6] flex items-center gap-2"
        >
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="የሚሰማሽን እዚህ ጻፊ... (Type safely)"
            className="flex-1 bg-[#F9F6F1] border border-[#DFD7CC] rounded-full px-4 py-2.5 text-sm text-[#3D443D] placeholder-[#9C968E] focus:outline-none focus:border-[#9BA898]"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={!chatInput.trim() || isBotTyping}
            aria-label="Send message"
            className="w-10 h-10 rounded-full bg-[#C4A478] hover:bg-[#B39264] disabled:bg-[#DFD7CC] text-white flex items-center justify-center shrink-0 active:scale-95 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
