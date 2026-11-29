import type { LanguageCode } from '@/types';

export interface RegionOption {
  id: string;
  label: Record<LanguageCode, string>;
}

export const ETHIOPIA_REGIONS: RegionOption[] = [
  {
    id: 'addis-ababa',
    label: { am: 'አዲስ አበባ', en: 'Addis Ababa', om: 'Finfinnee (Addis Ababa)' },
  },
  {
    id: 'oromia',
    label: { am: 'ኦሮሚያ', en: 'Oromia', om: 'Oromiyaa' },
  },
  {
    id: 'amhara',
    label: { am: 'አማራ', en: 'Amhara', om: 'Amaaraa' },
  },
  {
    id: 'sidama',
    label: { am: 'ሲዳማ', en: 'Sidama', om: 'Sidaamaa' },
  },
  {
    id: 'south-ethiopia',
    label: { am: 'ደቡብ ኢትዮጵያ', en: 'South Ethiopia', om: 'Itoophiyaa Kibbaa' },
  },
  {
    id: 'central-ethiopia',
    label: { am: 'ማዕከላዊ ኢትዮጵያ', en: 'Central Ethiopia', om: 'Itoophiyaa Giddugaleessaa' },
  },
  {
    id: 'south-west-ethiopia',
    label: { am: 'ደቡብ ምዕራብ ኢትዮጵያ', en: 'South West Ethiopia', om: 'Itoophiyaa Kibba Lixaa' },
  },
  {
    id: 'tigray',
    label: { am: 'ትግራይ', en: 'Tigray', om: 'Tigraay' },
  },
  {
    id: 'dire-dawa',
    label: { am: 'ድሬዳዋ', en: 'Dire Dawa', om: 'Dirre Dhawaa' },
  },
  {
    id: 'afar',
    label: { am: 'አፋር', en: 'Afar', om: 'Affaar' },
  },
  {
    id: 'somali',
    label: { am: 'ሶማሌ', en: 'Somali', om: 'Somaalee' },
  },
  {
    id: 'benishangul-gumuz',
    label: { am: 'ቤኒሻንጉል ጉሙዝ', en: 'Benishangul-Gumuz', om: 'Beenishaangul Gumuz' },
  },
  {
    id: 'gambella',
    label: { am: 'ጋምቤላ', en: 'Gambella', om: 'Gaambeellaa' },
  },
  {
    id: 'harari',
    label: { am: 'ሐረሪ', en: 'Harari', om: 'Hararii' },
  },
];

export interface WeatherForecastCity {
  id: string;
  name: string;
  currentTempC: number;
  feelsLikeC: number;
  condition: string;
  highC: number;
  lowC: number;
  humidityPct: number;
  windKmh: number;
  uvIndex: string;
  hourly: Array<{ time: string; tempC: number; icon: 'sun' | 'cloud-sun' | 'cloud' | 'rain' }>;
  weekly: Array<{ day: string; condition: string; highC: number; lowC: number; icon: 'sun' | 'cloud-sun' | 'cloud' | 'rain' }>;
}

/**
 * Ordinary neutral weather placeholder data for the Quick Exit screen.
 * Contains zero references to SheCanReach.
 */
export const NEUTRAL_WEATHER_DATA: WeatherForecastCity[] = [
  {
    id: 'addis',
    name: 'Addis Ababa',
    currentTempC: 21,
    feelsLikeC: 20,
    condition: 'Partly Cloudy',
    highC: 23,
    lowC: 11,
    humidityPct: 48,
    windKmh: 12,
    uvIndex: 'Moderate (5)',
    hourly: [
      { time: 'Now', tempC: 21, icon: 'cloud-sun' },
      { time: '14:00', tempC: 23, icon: 'sun' },
      { time: '17:00', tempC: 20, icon: 'cloud-sun' },
      { time: '20:00', tempC: 15, icon: 'cloud' },
      { time: '23:00', tempC: 12, icon: 'cloud' },
    ],
    weekly: [
      { day: 'Today', condition: 'Partly Cloudy', highC: 23, lowC: 11, icon: 'cloud-sun' },
      { day: 'Tomorrow', condition: 'Sunny Intervals', highC: 24, lowC: 11, icon: 'sun' },
      { day: 'Mon', condition: 'Mostly Sunny', highC: 24, lowC: 10, icon: 'sun' },
      { day: 'Tue', condition: 'Afternoon Clouds', highC: 22, lowC: 12, icon: 'cloud' },
      { day: 'Wed', condition: 'Light Shower', highC: 20, lowC: 11, icon: 'rain' },
    ],
  },
  {
    id: 'adama',
    name: 'Adama',
    currentTempC: 27,
    feelsLikeC: 26,
    condition: 'Warm & Clear',
    highC: 29,
    lowC: 15,
    humidityPct: 36,
    windKmh: 15,
    uvIndex: 'High (7)',
    hourly: [
      { time: 'Now', tempC: 27, icon: 'sun' },
      { time: '14:00', tempC: 29, icon: 'sun' },
      { time: '17:00', tempC: 26, icon: 'cloud-sun' },
      { time: '20:00', tempC: 21, icon: 'cloud' },
      { time: '23:00', tempC: 17, icon: 'cloud' },
    ],
    weekly: [
      { day: 'Today', condition: 'Warm & Clear', highC: 29, lowC: 15, icon: 'sun' },
      { day: 'Tomorrow', condition: 'Sunny', highC: 30, lowC: 16, icon: 'sun' },
      { day: 'Mon', condition: 'Partly Cloudy', highC: 28, lowC: 15, icon: 'cloud-sun' },
      { day: 'Tue', condition: 'Clear', highC: 29, lowC: 14, icon: 'sun' },
      { day: 'Wed', condition: 'Mild Breeze', highC: 27, lowC: 15, icon: 'cloud-sun' },
    ],
  },
  {
    id: 'hawassa',
    name: 'Hawassa',
    currentTempC: 24,
    feelsLikeC: 24,
    condition: 'Mild & Breezy',
    highC: 26,
    lowC: 13,
    humidityPct: 52,
    windKmh: 10,
    uvIndex: 'Moderate (6)',
    hourly: [
      { time: 'Now', tempC: 24, icon: 'cloud-sun' },
      { time: '14:00', tempC: 26, icon: 'sun' },
      { time: '17:00', tempC: 23, icon: 'cloud-sun' },
      { time: '20:00', tempC: 18, icon: 'cloud' },
      { time: '23:00', tempC: 15, icon: 'cloud' },
    ],
    weekly: [
      { day: 'Today', condition: 'Mild & Breezy', highC: 26, lowC: 13, icon: 'cloud-sun' },
      { day: 'Tomorrow', condition: 'Sunny', highC: 27, lowC: 13, icon: 'sun' },
      { day: 'Mon', condition: 'Partly Cloudy', highC: 25, lowC: 14, icon: 'cloud-sun' },
      { day: 'Tue', condition: 'Light Rain', highC: 23, lowC: 13, icon: 'rain' },
      { day: 'Wed', condition: 'Sunny Intervals', highC: 26, lowC: 12, icon: 'sun' },
    ],
  },
];
