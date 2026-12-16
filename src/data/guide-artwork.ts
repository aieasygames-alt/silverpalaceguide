import type { ArtworkId } from './artwork';
import type { Locale } from '../lib/i18n';

// Illustrations supply visual context, never evidence for unverified mechanics.
export const guideArtwork: Record<string, { image: ArtworkId; caption: Record<Locale, string> }> = {
  'puzzles-lockbox-codes': { image: 'parlour', caption: { en: 'Silver Palace parlour scene. Expand staged hints carefully to solve city lockboxes without spoiling story deductions.', ja: '白銀の城の応接室ビジュアル。街中の金庫や謎解きを段階式ヒントでネタバレを避けながら確認できます。' } },
  'official-support-streaming-rules': { image: 'skyline', caption: { en: 'Silvernia skyline. Summarizes official Elementa support channels and published streaming guidelines.', ja: 'シルバニアの街並み。Elementa公式のサポート窓口と配信・二次創作ガイドラインを整理しています。' } },
  'crash-error-fixes': { image: 'skyline', caption: { en: 'Silvernia skyline. Check PC Unreal Engine, Ryzen GPU and Android Play Store v50.x+ troubleshooting steps inside.', ja: 'シルバニアの街並み。PC版UEエラー、RyzenノートGPU設定、Android黒画面などの対処手順を本文で解説しています。' } },
  'cinderella-build-guide': { image: 'ensemble', caption: { en: 'Silver Palace promotional artwork. Cinderella Phase 1 banner dates (12/14–01/04) and Motive titles come from official notices alongside Day 1–2 build consensus.', ja: '白銀の城のプロモーションアート。第1弾（12/14〜1/4）シンデレラの日程・装備名は公式発表、編成評価は開服後の検証傾向に基づきます。' } },
  'launch-tier-list-progression': { image: 'cynthia', caption: { en: 'Cynthia II · Moonlit Court artwork. Free Cynthia II and Cordelia form a launch-week F2P core alongside Phase 1 banner picks.', ja: 'シンシア2世「Moonlit Court」ビジュアル。無料配布のシンシア2世とコーディリアが序盤無課金編成の軸になります。' } },
  'reroll-beginner-banner': { image: 'cynthia', caption: { en: 'Cynthia II · Moonlit Court artwork. Cynthia II is scheduled free in Fortnight of Deduction alongside her Debut Performance appearance.', ja: 'シンシア2世「Moonlit Court」ビジュアル。初心者ガチャの5名に含まれるほか、「14日間の再演」でも配布予定です。' } },
  'protagonist-choice': { image: 'detective', caption: { en: 'Silver Palace Detective illustration. Official profiles display two identities under the same Detective title.', ja: '『白銀の城』探偵のビジュアル。公式人物紹介では「大鴉の鉤爪」「大鴉の白嘴」の2つが同じ「探偵」名義で掲載されています。' } },
  'day-one-checklist': { image: 'skyline', caption: { en: 'Silvernia overview. Verify your server choice and one-time claim rules before starting on 14 December.', ja: 'シルバニアの街並み。12月14日の開始前にサーバー選択と1回限りの受取条件を確認しましょう。' } },
  'version-1-events-packs': { image: 'ensemble', caption: { en: 'Silver Palace promotional artwork. Event pools, Battle Pass tiers and pack contents follow the 11–12 December notices.', ja: '白銀の城の宣伝ビジュアル。イベント、探偵パス、お得パックの内容は12月11日〜12日の公式発表に基づきます。' } },
  'launch-rewards': { image: 'launch', caption: { en: 'Silver Palace global launch artwork. Exact reward quantities, claim channels and deadlines are itemized in the guide.', ja: '白銀の城グローバルリリースビジュアル。配布数量、受け取り経路、期限の詳細は本文をご覧ください。' } },
  'redeem-codes': { image: 'launch', caption: { en: 'Official launch artwork. The code, redemption window and reward rules are listed in the article.', ja: '公式リリースビジュアル。コード、利用期間、報酬の受け取り条件は本文をご確認ください。' } },
  'gacha-currencies-banners': { image: 'ensemble', caption: { en: 'Silver Palace ensemble artwork. The pictured cast is not a banner pool; use the dated announcement details in the guide.', ja: '白銀の城の群像イラスト。ガチャの排出対象一覧ではありません。対象は本文の発表内容でご確認ください。' } },
  'equipment-system': { image: 'collage', caption: { en: 'Silver Palace promotional artwork accompanying the equipment terminology reference.', ja: '装備用語の資料に添えた、白銀の城の宣伝ビジュアル。' } },
  'game-overview': { image: 'ensemble', caption: { en: 'Silver Palace ensemble illustration. Character names and announced systems are described in the guide; the artwork does not establish the playable roster.', ja: '白銀の城の群像イラスト。人物名と発表済みのシステムは本文で紹介しています。この画像がプレイ可能な人物一覧を示すものではありません。' } },
  'beginner-guide': { image: 'skyline', caption: { en: 'A view across the city of Silver Palace. Use the beginner checklist to decide what to check first.', ja: '白銀の城の街を見渡す風景。最初に確認することは、本文の初心者向けチェックリストにまとめています。' } },
  'morgue-street': { image: 'city', caption: { en: 'Silver Palace city imagery, shown for atmosphere. This is not an annotated map or a verified Morgue Street route.', ja: '世界観を伝える白銀の城の街のビジュアル。モーグ街区の注釈付き地図や検証済みルートではありません。' } },
  'combat-basics': { image: 'detective', caption: { en: 'Silver Palace action imagery. For announced parry and Execution interactions, see the diagram and source notes in the guide.', ja: '白銀の城のアクションビジュアル。発表済みのパリィと致命攻撃については、本文の図解と出典をご覧ください。' } },
  'platforms-downloads': { image: 'skyline', caption: { en: 'Silver Palace city scenery. Platform and download availability are listed in the guide, rather than inferred from this image.', ja: '白銀の城の街の風景。対応機種とダウンロード情報は、本文の公式発表に基づいて整理しています。' } },
  'mystery-unveiled': { image: 'ensemble', caption: { en: 'Silver Palace ensemble illustration. Event deadlines, eligibility and reward rules are set out in the guide.', ja: '白銀の城の群像イラスト。イベントの期限、参加条件、報酬ルールは本文をご確認ください。' } },
  'planning-materials': { image: 'collage', caption: { en: 'Silver Palace promotional artwork. The material worksheet uses the requirements you enter.', ja: '白銀の城の宣伝イラスト。素材計画表は自分で入力した必要数をもとに計算します。' } },
  'curious-deductions': { image: 'parlour', caption: { en: 'A Silver Palace parlour scene, accompanying the introduction to deduction activities.', ja: '推理コンテンツの紹介に添えた、白銀の城の応接室の場面。' } },
};
