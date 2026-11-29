import type { ArtworkId } from './artwork';
import type { Locale } from '../lib/i18n';

// Illustrations supply visual context, never evidence for unverified mechanics.
export const guideArtwork: Record<string, { image: ArtworkId; caption: Record<Locale, string> }> = {
  'game-overview': { image: 'ensemble', caption: { en: 'Silver Palace ensemble illustration. Character names and announced systems are described in the guide; the artwork does not establish the playable roster.', ja: '白銀の城の群像イラスト。人物名と発表済みのシステムは本文で紹介しています。この画像がプレイ可能な人物一覧を示すものではありません。' } },
  'beginner-guide': { image: 'skyline', caption: { en: 'A view across the city of Silver Palace. Use the beginner checklist to decide what to check first.', ja: '白銀の城の街を見渡す風景。最初に確認することは、本文の初心者向けチェックリストにまとめています。' } },
  'morgue-street': { image: 'city', caption: { en: 'Silver Palace city imagery, shown for atmosphere. This is not an annotated map or a verified Morgue Street route.', ja: '世界観を伝える白銀の城の街のビジュアル。モーグ街区の注釈付き地図や検証済みルートではありません。' } },
  'combat-basics': { image: 'detective', caption: { en: 'Silver Palace action imagery. For announced parry and Execution interactions, see the diagram and source notes in the guide.', ja: '白銀の城のアクションビジュアル。発表済みのパリィと致命攻撃については、本文の図解と出典をご覧ください。' } },
  'platforms-downloads': { image: 'skyline', caption: { en: 'Silver Palace city scenery. Platform and download availability are listed in the guide, rather than inferred from this image.', ja: '白銀の城の街の風景。対応機種とダウンロード情報は、本文の公式発表に基づいて整理しています。' } },
  'mystery-unveiled': { image: 'ensemble', caption: { en: 'Silver Palace ensemble illustration. Event deadlines, eligibility and reward rules are set out in the guide.', ja: '白銀の城の群像イラスト。イベントの期限、参加条件、報酬ルールは本文をご確認ください。' } },
  'planning-materials': { image: 'collage', caption: { en: 'Silver Palace promotional artwork. The material worksheet uses the requirements you enter.', ja: '白銀の城の宣伝イラスト。素材計画表は自分で入力した必要数をもとに計算します。' } },
  'curious-deductions': { image: 'parlour', caption: { en: 'A Silver Palace parlour scene, accompanying the introduction to deduction activities.', ja: '推理コンテンツの紹介に添えた、白銀の城の応接室の場面。' } },
};
