import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SITE_URL,
  articleGraphJsonLd,
  canonicalUrl,
  collectionGraphJsonLd,
  sectionBreadcrumbs,
  serializeJsonLd,
  socialImageUrl,
  webAppGraphJsonLd,
  websiteJsonLd,
} from '../src/lib/structured-data';

test('websiteJsonLd outputs canonical WebSite schema with publisher and language', () => {
  const data = websiteJsonLd({
    locale: 'en',
    url: canonicalUrl('/en/'),
    description: 'An independent Silver Palace guide.',
  });
  assert.equal(data['@context'], 'https://schema.org');
  assert.equal(data['@type'], 'WebSite');
  assert.equal(data.url, `${SITE_URL}/en/`);
  assert.equal(data.inLanguage, 'en');
  assert.equal(data.publisher['@type'], 'Organization');
});

test('articleGraphJsonLd builds Article and ordered 1-indexed BreadcrumbList', () => {
  const url = canonicalUrl('/ja/guides/launch-rewards/');
  const image = socialImageUrl('guides/launch-rewards', 'ja');
  const data = articleGraphJsonLd({
    locale: 'ja',
    headline: '白銀の城リリース記念特典・配布キャラ・ガチャ回数まとめ',
    description: '公式発表のリリース特典まとめ。',
    url,
    image,
    dateModified: '2026-12-10',
    breadcrumbs: sectionBreadcrumbs('ja', 'guides', 'リリース特典', 'guides/launch-rewards'),
  });
  assert.equal(data['@context'], 'https://schema.org');
  assert.equal(data['@graph'].length, 2);
  const [article, breadcrumbs] = data['@graph'] as unknown as [Record<string, unknown>, Record<string, unknown>];
  assert.equal(article['@type'], 'Article');
  assert.equal(article.dateModified, '2026-12-10');
  assert.equal(article.inLanguage, 'ja');
  assert.deepEqual(article.image, [`${SITE_URL}/images/social/event-ja.jpg`]);
  assert.equal(breadcrumbs['@type'], 'BreadcrumbList');
  const items = breadcrumbs.itemListElement as Array<{ position: number; name: string; item: string }>;
  assert.deepEqual(items.map((item) => item.position), [1, 2, 3]);
  assert.equal(items[1].item, `${SITE_URL}/ja/guides/`);
  assert.equal(items[2].item, url);
});

test('webAppGraphJsonLd builds WebApplication schema and serializeJsonLd escapes closing tags', () => {
  const url = canonicalUrl('/en/tools/glossary/');
  const data = webAppGraphJsonLd({
    locale: 'en',
    name: 'English–Japanese game reference',
    description: 'Match official names across English and Japanese.',
    url,
    breadcrumbs: sectionBreadcrumbs('en', 'tools', 'Game reference', 'tools/glossary'),
  });
  const [app] = data['@graph'] as unknown as [Record<string, unknown>];
  assert.equal(app['@type'], 'WebApplication');
  assert.equal(app.isAccessibleForFree, true);
  assert.equal(app.applicationCategory, 'GameApplication');

  const serialized = serializeJsonLd({ text: '</script><script>alert(1)</script>' });
  assert.equal(serialized.includes('</script>'), false);
  assert.deepEqual(JSON.parse(serialized), { text: '</script><script>alert(1)</script>' });
});

test('collectionGraphJsonLd builds CollectionPage and BreadcrumbList', () => {
  const url = canonicalUrl('/en/characters/');
  const data = collectionGraphJsonLd({
    locale: 'en',
    name: 'Silver Palace characters list: all 20 names & main character',
    description: 'All 20 Silver Palace characters and main character names.',
    url,
    breadcrumbs: [
      { name: 'Silver Palace Guide', url: canonicalUrl('/en/') },
      { name: 'Characters', url },
    ],
  });
  const [collection, breadcrumbs] = data['@graph'] as unknown as [Record<string, unknown>, Record<string, unknown>];
  assert.equal(collection['@type'], 'CollectionPage');
  assert.equal(collection.url, url);
  assert.equal(collection.inLanguage, 'en');
  assert.equal(breadcrumbs['@type'], 'BreadcrumbList');
});
