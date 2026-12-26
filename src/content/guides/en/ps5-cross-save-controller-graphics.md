---
translationId: ps5-cross-save-controller-graphics
locale: en
slug: ps5-cross-save-controller-graphics
title: 'Silver Palace PS5 cross-save, unlink limit, controller not working fix & PC graphics'
summary: 'Bind email before PS5 launch (1-time PSN unlink limit), fix PC DualSense / mobile controller not working issues, check Ver.1.0.1.21 PS5 flicker fixes, and apply best UE5 PC graphics settings.'
category: preparation
status: published
verification: editorial
gameVersion: 'Version 1.0.1.21 platform & graphics guide (26 December 2026)'
updatedAt: '2026-12-26'
revision: 2
sourceRevision: 2
sourceIds: [official-faq-en, official-faq-ja, official-site-20261214, official-supplies-driver-20261219, official-patch-10121-20261224, community-crash-fixes-20261215, community-ps5-controller-graphics-20261219]
order: 2.25
---
**Before booting Silver Palace on PS5 for the first time, bind an email and password to your PC/mobile account—third-party logins (Google, Apple, Facebook, Epic) cannot sign in directly on PS5, and PSN accounts can only be unlinked once.** Below are the exact PS5 cross-save steps, controller fixes (PC DualSense & mobile), **best UE5 graphics settings** to reduce city stuttering, and known console/iPad performance limits.

## PS5 cross-save & account linking (read before first launch)

Cross-save works across PC, PS5, iOS and Android **only within the exact same server region** (`Americas`, `Asia`, `Europe`, `HK, MO, TW`). Follow this sequence before pressing Start on PS5:

1. **Bind an email first (on PC or mobile):** Log into your existing save, open **Settings → Account → User Centre**, and bind a permanent **email address and password** to create your **Elementa Account** login.
2. **Choose *Link Elementa Account* on PS5 first boot:** When launching on PS5 for the first time, do **not** create a brand-new account. Select **Link Elementa Account**, enter that bound email/password, and pick the **exact same server region**.
3. **Avoid creating an accidental blank save:** Opening the game straight through PSN without linking binds a fresh UID to your PSN ID.

## PSN unlink limit (one-time only) & PS5 rerolling

- **One-time PSN unlink rule:** Community and support documentation confirms a **PSN account can only be unlinked once**. Verify both your Elementa email and server region before confirming your link.
- **If you accidentally made a blank PS5 save:** Use Elementa’s official account/PSN unlink option once (or contact `service_global@elementagames.com` / in-launcher **Player Support**) rather than risking a second lock.
- **Should you reroll on PS5?** **No.** A single reroll cycle takes ~40–60 minutes through the prologue, and PS5’s one-time PSN unlink rule makes repeated resets risky and slow. See [reroll & Debut Performance guide](../reroll-beginner-banner/).

## Controller fixes: PC DualSense & mobile/iOS

> **Ver.1.0.1.21 (24 Dec) update:** Elementa patched **PS5 screen flickering** and **missing button layouts**—restart your client to confirm the latest build before troubleshooting further.

Launch-week players report missing DualSense recognition on PC, limited in-game keymapping, and confusion around mobile controller support:

- **PC DualSense / PS5 controller not detected:** Close **Steam** (or disable Steam Input overrides) so it does not hijack the controller, connect the DualSense **via USB cable before launching**, and start via the **Elementa Launcher** or **Epic Games Store** rather than raw `.exe`.
- **Missing button prompts / remapping:** Native PC DualSense glyph detection and custom remapping remain limited in Version 1.0; some players run wired XInput fallback or wait for official patches rather than risking unapproved modifications (remember Elementa’s Dec 16 anti-cheat notice).
- **iOS / Android controller support:** Verify live Bluetooth pairing inside the game’s *Controls* menu after the prologue; full touch-vs-gamepad parity varies across mobile patches and devices.
- **PS5 mouse/keyboard:** Partial keyboard recognition has been reported, though full mouse support remains restricted on console.

## Best PC graphics settings (UE5 stutter & lighting fix)

Open-world Silvernia exploration triggers UE5 CPU/shader stutters—and High/Ultra presets can trigger a **bright red/yellow over-saturated lighting bug** on certain GPUs. Apply these balanced settings for smooth combat and reliable parry timing:

| Setting | Recommended value | Why it matters |
| --- | --- | --- |
| **Super Resolution** | **DLSS** (NVIDIA) / **FSR** (AMD/Intel) / **TSR** — *Quality* or *Balanced* | Largest clean FPS boost without blurring combat telegraph cues |
| **Frame Generation** | **Off** | Avoids extra input latency that hurts **Parry** timing |
| **V-Sync** | **Off** *(On only if tearing)* | Keeps frame pacing responsive in fast-swap fights |
| **Crowd Density** | **Medium** or **Low** | **#1 fix for Silvernia city CPU micro-stutters** |
| **Volumetric Fog** | **Low** | Heavy GPU cost with minimal visual loss in streets |
| **Texture & Scene Quality** | **High** *(Medium if VRAM ≤ 6 GB)* | Preserves Victorian architecture sharpness cheaply |
| **Shadow / Global Illumination / Reflections** | **Medium** | Prevents GPU spikes & helps avoid over-saturated lighting glitches |
| **Ray Tracing / Motion Blur** | **Off** | Highest performance cost; Motion Blur hides yellow parry flashes |

- **AMD GPU driver update (16 Dec):** Install **AMD Software: Adrenalin Edition 26.12.1** for official Silver Palace support and driver fixes.
- **Base PS5 vs PS5 Pro & iPad 96% crashes:** Base PS5 players report stuttering when transitioning into **Nightmare Realms / Collective Nightmares** (PS5 Pro is noticeably smoother). On mobile, **4 GB RAM devices** (iPhone 12/13, iPad 10th gen) frequently crash at **96% loading**—close background apps, lower settings, or switch platforms via cross-save.

## Related troubleshooting & platform guides

- `UE-SilverPalace Fatal Error`, 60% loading stalls & Android black screen: [crash & error fixes](../crash-error-fixes/).
- Storage margins & official download links: [platforms & system requirements](../platforms-downloads/).
- Server lockouts & irreversible first-day rules: [day-one checklist](../day-one-checklist/).
