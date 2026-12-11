import socialRoutes from '../data/social-routes.json';
import { path, type Locale } from './i18n';

export const SITE_URL = 'https://silverpalaceguide.com';
export const SITE_NAME = 'Silver Palace Guide';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function canonicalUrl(pathname: string): string {
  return new URL(pathname, SITE_URL).href;
}

export function socialImageUrl(suffix: string, locale: Locale): string {
  const normalized = suffix.replace(/^\/+|\/+$/g, '');
  const key = socialRoutes[normalized as keyof typeof socialRoutes] ?? 'default';
  return new URL(`/images/social/${key}-${locale}.jpg`, SITE_URL).href;
}

export function siteOrganization() {
  return {
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  };
}

export function websiteJsonLd({ locale, url, description }: { locale: Locale; url: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url,
    inLanguage: locale,
    description,
    publisher: siteOrganization(),
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleGraphJsonLd({
  locale,
  headline,
  description,
  url,
  image,
  dateModified,
  breadcrumbs,
}: {
  locale: Locale;
  headline: string;
  description: string;
  url: string;
  image: string;
  dateModified: string;
  breadcrumbs: BreadcrumbItem[];
}) {
  const publisher = siteOrganization();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline,
        description,
        url,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
        image: [image],
        dateModified,
        inLanguage: locale,
        author: publisher,
        publisher,
      },
      breadcrumbJsonLd(breadcrumbs),
    ],
  };
}

export function webAppGraphJsonLd({
  locale,
  name,
  description,
  url,
  breadcrumbs,
}: {
  locale: Locale;
  name: string;
  description: string;
  url: string;
  breadcrumbs: BreadcrumbItem[];
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name,
        description,
        url,
        inLanguage: locale,
        applicationCategory: 'GameApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        publisher: siteOrganization(),
      },
      breadcrumbJsonLd(breadcrumbs),
    ],
  };
}

export function collectionGraphJsonLd({
  locale,
  name,
  description,
  url,
  breadcrumbs,
}: {
  locale: Locale;
  name: string;
  description: string;
  url: string;
  breadcrumbs: BreadcrumbItem[];
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name,
        description,
        url,
        inLanguage: locale,
        publisher: siteOrganization(),
      },
      breadcrumbJsonLd(breadcrumbs),
    ],
  };
}

export function sectionBreadcrumbs(
  locale: Locale,
  sectionSuffix: 'guides' | 'characters' | 'tools',
  currentName: string,
  currentSuffix: string,
): BreadcrumbItem[] {
  const en = locale === 'en';
  const sectionLabels = {
    guides: en ? 'Guides' : 'ガイド',
    characters: en ? 'Characters' : 'キャラクター',
    tools: en ? 'Tools' : 'ツール',
  };
  return [
    { name: SITE_NAME, url: canonicalUrl(path(locale)) },
    { name: sectionLabels[sectionSuffix], url: canonicalUrl(path(locale, sectionSuffix)) },
    { name: currentName, url: canonicalUrl(path(locale, currentSuffix)) },
  ];
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replaceAll('</', '<\\/');
}
