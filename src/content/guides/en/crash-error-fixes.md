---
translationId: crash-error-fixes
locale: en
slug: crash-error-fixes
title: 'Silver Palace crash fixes: won’t launch, Fatal Error, screen glitching & Ver.1.0.1.21'
summary: 'Fix Silver Palace crashes, won’t launch, UE-SilverPalace Fatal Error (PipelineStateCache.cpp), screen glitching, 60%/80% stuck, AMD 26.12.1 / Ryzen GPU errors and mobile black screens.'
category: preparation
status: published
verification: editorial
gameVersion: 'Version 1.0 launch troubleshooting, Ver.1.0.1.21 & AMD 26.12.1 (26 Dec 2026)'
updatedAt: '2026-12-26'
revision: 5
sourceRevision: 5
sourceIds: [official-faq-en, official-faq-ja, official-site-20261214, official-hotfix-enforcement-20261218, official-supplies-driver-20261219, official-patch-10121-20261224, community-crash-fixes-20261215, community-ps5-controller-graphics-20261219]
order: 2.2
---
**Most Silver Palace launch crashes trace back to Unreal Engine shader/pipeline caches, laptops defaulting to integrated graphics, leftover beta files or an outdated Google Play Store on Android.** Before reinstalling, update and restart your client to apply **`Ver.1.0.1.21` (24 Dec 2026)**, which resolves additional **AMD graphical glitches**, **PS5 screen flickering & missing button layouts**, sewer flicker, and quest blockers (*City Errands*, *Business Expansion*) on top of earlier `Ver.1.0.1.8` hotfixes. For PS5 linking, DualSense fixes and UE5 stuttering tweaks, see our [PS5 cross-save, controller & best PC graphics settings guide](../ps5-cross-save-controller-graphics/).

## Quick symptom-to-fix table

| Error or symptom | Most common cause | Recommended first fix |
| --- | --- | --- |
| **`The UE-SilverPalace Game has crashed` / `PipelineStateCache.cpp`** (60%/80% or teleport) | Corrupted shader cache, direct `.exe` launch, or leftover files | Launch via **Elementa Launcher** or Epic → run **Quick Fix / Verify Files**; check SSD install |
| **`D3D12Submission.cpp` / `GetClockCalibration failed`** | Dual-GPU laptop / AMD Ryzen iGPU mismatch | Set `Silver PalaceClient-Win64-Shipping.exe` to **High Performance** in Windows Graphics Settings |
| **PC “Failed to decompress game” or download stall** | Leftover *Dichotomy* beta build or damaged launcher cache | Uninstall old beta completely; run **Game Settings → More Actions → Delete Download Cache** |
| **PC HDD performance warning** | Installed on a mechanical drive | Reinstall onto an **SSD with 115 GB+ free space** |
| **Bright red/yellow screen glitching or over-saturated lighting** | UE5 shader/lighting blowout on High/Ultra presets | Update to **`Ver.1.0.1.21`**, drop preset to **Performance / Low**, disable Ray Tracing ([full UE5 settings table](../ps5-cross-save-controller-graphics/)) |
| **iOS / iPad 96% loading or post-prologue crash** | Memory limit (**4 GB RAM** devices: iPhone 12/13, iPad 10th gen) | Close background apps, free **40 GB+** storage, lower graphics; devices below 6 GB RAM frequently hit UE5 memory crashes |
| **Won’t launch / instant mobile crash** | Thermal throttling, low memory, or stale client build | Restart device, update via App Store / Google Play, clear background apps, or switch via cross-save |
| **Android black screen on startup** | Outdated Google Play Store framework | Update **Google Play Store app to v50.x+** and verify **35 GB+ free storage** |

## How to fix UE-SilverPalace Fatal Error and 60% loading crashes

PC players seeing `The UE-SilverPalace Game has crashed and will close` or `Fatal error: [...\PipelineStateCache.cpp]` during 60%/80% loading screens, cutscenes or area transitions should work through these steps in order:

1. **Always launch through the official client:** Avoid launching the raw `.exe` directly from the install folder; start via the **Elementa Launcher** or **Epic Games Store** so anticheat and environment variables initialize cleanly.
2. **Clear hung background processes:** Open **Task Manager** (`Ctrl + Shift + Esc`) and end any leftover `Silver Palace` or launcher processes before relaunching.
3. **Run Launcher file repair:** In the Elementa Launcher’s bottom-right corner beside *Start Game*, open **Game Settings → More Actions**, run **Quick Fix / Verify Files**, and use **Delete Download Cache** if a patch download hung.
4. **Update GPU drivers & check `engine.ini` extensions:** Ensure drivers meet or exceed the [official requirements](../platforms-downloads/#system-requirements) (`NVIDIA 466.11+ / 610.88 rec`, `AMD 21.5.2+ / 25.3.1 rec`, `Intel Arc 32.0.101.8626 rec`). **AMD GPU owners:** install **AMD Software: Adrenalin Edition 26.12.1** (released **16 Dec 2026**), which adds official Silver Palace support and optimizations. If you edited a config file manually, confirm Windows did not save it with a double extension such as `engine.ini.ini`.

## How to fix GetClockCalibration and D3D12Submission crashes on laptops

Users on **AMD Ryzen CPUs** or dual-GPU laptops frequently hit a startup crash referencing **`D3D12Submission.cpp` (`GetClockCalibration failed`)** when DirectX 12 initializes on the wrong graphics adapter:

1. Open **Windows Settings → System → Display → Graphics**.
2. Click **Browse**, select `Silver PalaceClient-Win64-Shipping.exe` inside your installation directory (plus the main launcher `.exe`), and click **Options**.
3. Switch Graphics Preference from *Let Windows decide* to **High Performance** (selecting your dedicated NVIDIA or AMD Radeon GPU), save, and launch from the official launcher.

## How to fix Android black screen and mobile startup crashes

Mobile players on **Android** and **iOS** experiencing a black screen or instant crash on startup should check these official and launch-verified items first:

- **Update Google Play Store (official advisory `id=244`):** Elementa explicitly confirms that updating the **Google Play Store app to version 50.x or above** resolves many long black screens when launching the Android client.
- **iOS / iPad 96% loading crashes:** Community reports concentrate on **4 GB RAM** devices (such as iPhone 12/13 or iPad 10th gen) crashing right at **96% loading** or immediately after the prologue bar cutscene. Close all background apps, keep storage well clear and use the lowest graphics tier; if crashes persist, continue via PC/PS5 cross-save ([linking guide](../ps5-cross-save-controller-graphics/)).
- **Check free storage & RAM margins:** Leave **40 GB+ free** on iOS (`iOS 16+`, 6 GB+ RAM min) and **35 GB+ free** on Android (`Android 12+`, 8 GB+ RAM min), as initial shader compilation stalls quickly when storage runs near zero.
- **Protect your save before reinstalling:** Remember Silver Palace uses **4 isolated servers** (`Americas`, `Asia`, `Europe`, `HK, MO, TW`). Verify your login account (Elementa, Google, Apple ID, PlayStation or Facebook) before clearing app data or reinstalling.

## Clean beta uninstall and download cache fixes

- **Cannot patch over beta builds:** If you joined *Dichotomy Beta Test* or *Dichotomy: Retrace Test*, Elementa confirms you must completely uninstall both the old beta launcher and client before installing Version 1.0.
- **PC “Failed to decompress game”:** Open Windows `Settings → Apps → Installed apps`, uninstall **Silver Palace**, remove leftover folders, and download fresh onto an **SSD**.
- **Antivirus false positives:** Whitelist or click **Run anyway / Trust** on the official launcher if third-party security software blocks file unpacking.

See [official platform specs & download links](../platforms-downloads/) for complete hardware tables, and check our [day-one checklist](../day-one-checklist/) and [all 7 redeem codes](../redeem-codes/) once your client is running cleanly.
