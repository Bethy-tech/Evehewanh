import { am } from '@/locales/am';
import { en } from '@/locales/en';
import { om } from '@/locales/om';
import type { AppTranslations } from '@/locales/types';
import type { LanguageCode, LanguageOption } from '@/types';

/**
 * Default language: Amharic ('am').
 * Add additional Ethiopian languages by adding a new folder under locales/
 * implementing AppTranslations and registering it here.
 */
export const DEFAULT_LANGUAGE: LanguageCode = 'am';

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'am',
    nativeName: 'አማርኛ',
    englishName: 'Amharic',
    shortLabel: 'አማ',
    isDefault: true,
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    shortLabel: 'EN',
  },
  {
    code: 'om',
    nativeName: 'Afaan Oromoo',
    englishName: 'Afaan Oromoo',
    shortLabel: 'OM',
  },
];

const DICTIONARIES: Record<LanguageCode, AppTranslations> = {
  am,
  en,
  om,
};

export function getTranslations(language: LanguageCode): AppTranslations {
  return DICTIONARIES[language] ?? DICTIONARIES[DEFAULT_LANGUAGE];
}
