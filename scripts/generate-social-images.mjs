import sharp from 'sharp';
import { readFile, mkdir, writeFile } from 'node:fs/promises';

// Run from the repository root. Full artwork remains visible, including credits.
const profiles = JSON.parse(await readFile('src/data/social-images.json', 'utf8'));
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
await mkdir('assets/social', { recursive: true });
await mkdir('public/images/social', { recursive: true });
for (const [id, profile] of Object.entries(profiles)) {
  const input = `src/assets/game/${profile.source}`;
  const art = await sharp(input).resize({ width: 620, height: 414, fit: 'inside', withoutEnlargement: true }).png().toBuffer();
  const { width, height } = await sharp(art).metadata();
  for (const locale of ['en', 'ja']) {
    const label = profile[locale];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#f5f2eb"/>
<rect x="550" width="650" height="630" fill="#193c35"/>
<text x="42" y="58" font-family="Arial,sans-serif" font-size="16" letter-spacing="1.4" fill="#986b43">SILVERPALACEGUIDE.COM</text>
<path d="M42 80H508" stroke="#d8d8cc"/>
<text x="42" y="146" font-family="Arial,sans-serif" font-size="14" letter-spacing="1.1" fill="#986b43">${escape(profile.index)}</text>
${label.lines.map((line, index) => `<text x="38" y="${258 + 85 * index}" font-family="${locale === 'en' ? 'Georgia,serif' : 'Hiragino Sans,sans-serif'}" font-size="${locale === 'en' ? 70 : 53}" font-weight="600" fill="#193c35">${escape(line)}</text>`).join('\n')}
<path d="M42 387H112" stroke="#986b43" stroke-width="3"/>
<text x="42" y="434" font-family="Arial,Hiragino Sans,sans-serif" font-size="${locale === 'en' ? 20 : 21}" fill="#24372f">${escape(label.subtitle)}</text>
<rect x="565" y="85" width="620" height="414" fill="#102a27"/>
<image x="${565 + Math.round((620 - width) / 2)}" y="${85 + Math.round((414 - height) / 2)}" width="${width}" height="${height}" href="data:image/png;base64,${art.toString('base64')}"/>
<text x="578" y="535" font-family="Arial,sans-serif" font-size="14" letter-spacing="2" fill="#c7b388">SILVER PALACE / FIELD ARCHIVE</text>
<text x="42" y="555" font-family="Arial,Hiragino Sans,sans-serif" font-size="14" fill="#667169">${locale === 'en' ? 'INDEPENDENT GUIDE · GAME ART © ITS RIGHTSHOLDERS' : '非公式ガイド · ゲーム画像の権利は各権利者に帰属'}</text>
<path d="M42 579H508" stroke="#d8d8cc"/>
</svg>`;
    await writeFile(`assets/social/${id}-${locale}.svg`, svg.replace(`data:image/png;base64,${art.toString('base64')}`, `../../src/assets/game/${profile.source}`));
    const output = `public/images/social/${id}-${locale}.jpg`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 84, mozjpeg: true }).toFile(output);
    console.log(output);
  }
}
