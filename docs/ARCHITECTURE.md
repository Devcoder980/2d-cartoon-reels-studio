# Architecture & Customization Guide

## 1. End-to-End Pipeline

```text
stories/*.json (Scene script)
        │
        ▼
scripts/generate_voices.py
  ├── Sarvam AI (bulbul:v4-flash /text-to-speech/stream) OR Edge-TTS
  ├── FFmpeg (16kHz mono PCM decode -> 30fps normalized RMS envelope)
  ├── Word timing alignment (WordBoundary or active-speech word weighting)
  └── Synthesized BGM + Comic SFX (pop, impact, laugh)
        │
        ▼
src/*.generated.json + public/audio/*.mp3
        │
        ▼
Remotion Composition (src/CartoonReel.tsx)
  ├── Global BGM + OpeningHookOverlay + EndingCardOverlay
  └── Per-Scene <Sequence> -> engine/SceneEngine.tsx
        ├── Camera transform (zoom, pan, handheld)
        ├── Background SVG (backgrounds/*.tsx)
        ├── Character SVG rig (characters/*.tsx + characters/FaceRig.tsx)
        │     ├── animations/LipSync.ts
        │     ├── animations/EyeBlink.ts
        │     ├── animations/Expressions.ts
        │     └── animations/BodyMovement.ts
        └── Active-word highlighted Reels subtitles + speaker HUD
        │
        ▼
output/*.mp4 (1080×1920, 30 fps, H.264 + AAC)
```

---

## 2. How Character Rigging Works

Every character uses a `540×820` SVG viewBox with separated hierarchical groups so each body part animates independently around its anatomical pivot:

1. **Root Transform:** Entrance spring scale/bounce and walking horizontal sway.
2. **Torso Group:** Breathing bob (`torsoBobY`) and tilt (`torsoTiltDeg`), with articulated upper arms pivoted at shoulders `(180, 382)` / `(360, 382)` and forearms pivoted at elbows `(0, 96)`.
3. **Neck & Head Group:** Independent head bob and tilt (`headRotateDeg`) containing back hair, neck, `FaceRig`, and character-specific accessories (glasses, bindi, mustache, hairclips, earrings).
4. **Shared Facial Rig (`characters/FaceRig.tsx`):**
   - **Eyes:** Sclera + clipped iris/pupil + catchlights, scaled vertically by `EyeBlink.ts` (`blinkAmount`) and `Expressions.ts` (`eyeScaleY`).
   - **Eyebrows:** Rotated around each brow center according to the active `Emotion`.
   - **Mouth:** Switches between emotion-appropriate idle curves and 6 Rhubarb-style lip-sync shapes (`closed`, `small_open`, `wide_open`, `oh`, `ee`, `fv`) clipped with upper teeth and tongue.
   - **Comic VFX:** Anger vein, sweat drop, floating `?` bubble, and sparkles.

---

## 3. Adding a New Character

1. Create `characters/Grandpa.tsx` accepting `CharacterComponentProps` from `characters/FaceRig.tsx`.
2. Reuse `getEyeBlinkState`, `getExpressionRig`, `getBodyMovement`, and `<FaceRig />`.
3. Register `'grandpa'` in:
   - `CharacterId` in `engine/types.ts`
   - `renderCharacter()` in `engine/SceneEngine.tsx`
   - `VOICE_PROFILES` in `engine/VoiceEngine.ts`
   - `SARVAM_VOICE_MAP` and `EDGE_VOICE_MAP` in `scripts/generate_voices.py`

---

## 4. Adding a New Background

1. Create `backgrounds/Park.tsx` rendering an SVG with `width={1080} height={1920} viewBox="0 0 1080 1920"` (draw walls/sky with `-100..1180` overscan so camera pan/zoom never exposes blank edges).
2. Register `'park'` in `BackgroundId` (`engine/types.ts`) and `renderBackground()` (`engine/SceneEngine.tsx`).

---

## 5. Adding a New Reel Composition

1. Create `stories/my-reel.json` following [JSON_SCHEMA.md](JSON_SCHEMA.md).
2. Run:
   ```bash
   python scripts/generate_voices.py \
     --input stories/my-reel.json \
     --output-json src/my-reel.generated.json \
     --audio-subdir my-reel
   ```
3. Add a loader in `engine/StoryEngine.ts` and register a `<Composition>` in `src/Root.tsx`, then render with:
   ```bash
   npx remotion render src/index.ts MyReelId output/my-reel.mp4
   ```
