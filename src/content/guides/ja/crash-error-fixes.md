---
translationId: crash-error-fixes
locale: ja
slug: crash-error-fixes
title: '白銀の城 クラッシュ・Fatal Error・60%停止・黒画面の対処法'
summary: '白銀の城（Silver Palace）のPC版UE-SilverPalace Fatal Error、60%・80%ローディング停止、RyzenノートPCのGetClockCalibrationエラー、スマホ黒画面の対処法を整理。'
category: preparation
status: published
verification: editorial
gameVersion: 'Ver.1.0 開服後トラブル対処・12/14〜16修正対応（2026年12月18日）'
updatedAt: '2026-12-18'
revision: 2
sourceRevision: 2
sourceIds: [official-faq-en, official-faq-ja, official-site-20261214, official-hotfix-enforcement-20261218, community-crash-fixes-20261215]
order: 2.2
---
**開服後のPC版クラッシュやスマホの起動黒画面は、主に「Unreal Engineのシェーダー不整合」「ノートPCの内蔵GPU誤認識」「旧テスト版の残留」「Google Playストアの旧バージョン」が原因で発生しています。** 再インストールを試す前に、まずランチャーやアプリを再起動して**12月14〜16日のホットフィックス**（Snapdragon 870/865搭載Android機のキャラ切替落ち、第4幕第3節「工場」等の進行不能、マップ・バッグ読み込み改善など約12件）を適用してください。

## 症状別の主な対処一覧

| エラー・症状 | 主な原因 | まず試すべき対処法 |
| --- | --- | --- |
| **`UE-SilverPalace Fatal Error` / `PipelineStateCache.cpp`**（60%・80%停止や画面切替落ち） | シェーダーキャッシュ破損、直EXE起動、構成エラー | **公式ランチャー / Epic** から起動 → **ファイル修復（Quick Fix / Verify）** |
| **`D3D12Submission.cpp` / `GetClockCalibration failed`** | AMD Ryzen / デュアルGPU機で内蔵GPUが使われている | Windows「グラフィック設定」で `Silver PalaceClient-Win64-Shipping.exe` を**高パフォーマンス（外部GPU）**へ固定 |
| **PC版「解凍に失敗」「ダウンロードが止まる」** | 旧ベータ版の残存やキャッシュ破損 | 旧テスト版を完全削除し、ランチャーの**ダウンロードキャッシュをクリア** |
| **PC版でHDD警告が出る** | 機械式HDDにインストールされている | **115GB以上の空きがあるSSD**へ再導入 |
| **Android 起動時の長時間黒画面** | Google Play ストアのバージョンが古い | **Google Play ストアを v50.x 以上**へ更新（空き容量 **35GB以上**確保） |

## UE-SilverPalace Fatal Error・60%ローディング停止の対処法

読み込み60%・80%付近やテレポート・ムービー切り替え時に `The UE-SilverPalace Game has crashed` や `PipelineStateCache.cpp` のエラーが出る場合は、次の順番で確認してください。

1. **必ず公式ランチャーまたは Epic Games Store から起動する：** フォルダー内の `.exe` ファイルを直接起動すると、保護モジュールや環境変数が正常に読み込まれずクラッシュしやすくなります。
2. **バックグラウンドの残留プロセスを終了：** `Ctrl + Shift + Esc` でタスクマネージャーを開き、裏で残っている `Silver Palace` 関連プロセスを終了してから再起動します。
3. **ランチャーの修復とキャッシュ削除：** ランチャー右下の【ゲーム開始】横にある【**ゲーム設定**】→【**その他の操作**】タブから、**ファイル修復（Quick Fix / 整合性チェック）** および **ダウンロードキャッシュをクリア** を実行します。
4. **GPUドライバー更新と設定ファイル確認：** [公式必要スペック](../platforms-downloads/#動作環境について)を満たすドライバーへ更新してください。また、設定ファイルを手動編集した場合は `engine.ini.ini` のような二重拡張子になっていないか確認します。

## ノートPC・Ryzen環境での GetClockCalibration failed 対処法

**AMD Ryzen搭載PC**やデュアルGPUノートパソコンでは、DirectX 12初期化時に **`D3D12Submission.cpp`（`GetClockCalibration failed`）** で落ちる事例が報告されています。

1. Windowsの【**設定**】→【**システム**】→【**ディスプレイ**】→【**グラフィック**】を開く。
2. 【参照】からゲームインストール先の `Silver PalaceClient-Win64-Shipping.exe`（およびランチャー本体）を追加し、【オプション】を開く。
3. 「Windowsの判断」から **高パフォーマンス**（NVIDIA / AMDの専用GPU側）に変更して保存し、公式ランチャーから再起動する。

## Android 黒画面・iOS 起動クラッシュの対処法

- **Google Play ストアを最新版（v50.x以上）へ更新：** [公式FAQ（`id=245`）](https://silverpalace.elementagames.com/ja-jp/newsDetail?id=245)でも案内されているとおり、Android起動直後の長時間黒画面はストア側の更新で改善するケースが多く確認されています。
- **十分な空き容量を確保：** iOSは **40GB以上**、Androidは **35GB以上** の空きを確保してください。初回シェーダー展開時に容量が不足すると黒画面や強制終了が発生します。
- **再インストール前のデータ保護：** 『白銀の城』は4つのサーバーが完全に独立しているため、アンインストールやデータ消去の前にログイン連携アカウント（Elementa・Google・Apple ID等）と選択サーバーを必ず控えてください。

## 旧テスト版削除・セキュリティソフト干渉の確認

- **旧ベータ版からの上書きアップデート不可：** 「二分法テスト」「二分法：リトレース」のランチャー・本体が残っている場合、必ず先に完全アンインストールしてください。
- **「解凍に失敗しました」が出る場合：** Windowsの【設定】→【アプリ】から『白銀の城』を削除し、SSD側へ再ダウンロードします。セキュリティソフトが遮断する場合は一時的な許可・信頼設定を行ってください。

動作環境の詳細表は[対応機種・ダウンロード案内](../platforms-downloads/)、起動後の受取確認は[開服チェックリスト](../day-one-checklist/)と[引換コード全7種一覧](../redeem-codes/)をご覧ください。
