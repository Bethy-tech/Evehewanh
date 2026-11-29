import { VERIFIED_ETHIOPIAN_SERVICES } from '@/data/support/verifiedServices';
import type { LanguageCode, ServiceCategory, SupportNeed, VerifiedService } from '@/types';

export function getAllVerifiedServices(): VerifiedService[] {
  return VERIFIED_ETHIOPIAN_SERVICES;
}

export function getServicesByIds(ids: string[]): VerifiedService[] {
  const set = new Set(ids);
  return VERIFIED_ETHIOPIAN_SERVICES.filter((s) => set.has(s.id));
}

export function filterVerifiedServices(options: {
  query?: string;
  category?: ServiceCategory | 'all';
  region?: string;
  language?: LanguageCode;
}): VerifiedService[] {
  const q = options.query?.trim().toLowerCase() ?? '';
  const category = options.category ?? 'all';
  const region = options.region ?? 'all';
  const lang = options.language ?? 'en';

  return VERIFIED_ETHIOPIAN_SERVICES.filter((service) => {
    if (category !== 'all' && service.category !== category) return false;
    if (
      region !== 'all' &&
      service.region !== 'National / Toll-Free' &&
      !service.region.toLowerCase().includes(region.toLowerCase())
    ) {
      return false;
    }
    if (!q) return true;
    const hay = [
      service.officialName[lang],
      service.officialName.en,
      service.description[lang],
      service.description.en,
      service.city,
      service.region,
      service.phone ?? '',
      ...service.servicesOffered[lang],
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function matchServicesForSupportNeeds(
  needs: SupportNeed[],
  region?: string
): VerifiedService[] {
  const targetCategories = new Set<ServiceCategory>();

  for (const need of needs) {
    switch (need) {
      case 'medical':
        targetCategories.add('medical');
        targetCategories.add('one-stop-centre');
        break;
      case 'legal':
        targetCategories.add('legal');
        break;
      case 'psychosocial':
      case 'someone_to_talk_to':
        targetCategories.add('psychosocial');
        break;
      case 'safe_accommodation':
        targetCategories.add('protection-shelter');
        break;
      case 'reporting_guidance':
        targetCategories.add('one-stop-centre');
        targetCategories.add('legal');
        targetCategories.add('gbv-support');
        break;
      case 'not_sure_yet':
        targetCategories.add('psychosocial');
        targetCategories.add('legal');
        break;
    }
  }

  if (targetCategories.size === 0) {
    targetCategories.add('psychosocial');
    targetCategories.add('legal');
  }

  const scored = VERIFIED_ETHIOPIAN_SERVICES.map((service) => {
    let score = 0;
    if (targetCategories.has(service.category)) score += 5;
    if (service.region === 'National / Toll-Free') score += 2;
    if (
      region &&
      service.region.toLowerCase().includes(region.toLowerCase())
    ) {
      score += 4;
    }
    return { service, score };
  })
    .filter((entry) => entry.score >= 5)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 5).map((entry) => entry.service);
}
