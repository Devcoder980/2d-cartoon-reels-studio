# 2D SVG Cartoon Reels Studio

A programmatic **1080×1920 vertical 2D cartoon animation & Hindi/Hinglish reels generator** built with **SVG + React + TypeScript + Remotion + FFmpeg**, with neural Hindi voiceovers powered by **Sarvam AI (`bulbul:v4-flash`)** or **Edge-TTS**.

Generate complete animated cartoon reels from simple JSON scene scripts — without paying per-video AI video generation credits.

---

## Features

- **4 Layered SVG Cartoon Characters:** `Mother`, `Father`, `Boy`, and `Girl` with independent layers for head/hair, blinking eyes, eyebrows, 6 lip-sync mouth visemes, articulated arms/hands, props (e.g., holding a smartphone), and outfits.
- **3 Animated SVG Backgrounds:** `Home` (living room with sofa, steaming chai, developer laptop, ticking clock), `Office` (skyline window, animated equalizer & growth chart monitors), and `Street` (drifting clouds & swaying trees).
- **Audio-Synced Lip Sync & Captions:** Python pipeline computes a 30 fps RMS loudness envelope via FFmpeg and aligns active-word **yellow-highlighted Reels captions** (`WordBoundary` for Edge-TTS, energy-aligned timing for Sarvam AI).
- **Rich Expressions & Camera Rig:** Supports `idle`, `talking`, `happy`, `proud`, `confused`, `sad`, `angry`, and `surprised` expressions with comic effects (anger vein, sweat drop, sparkles, `?` bubble) and camera moves (`slow_zoom`, `dramatic_zoom`, `slow_zoom_out`, `pan_left`, `pan_right`, `handheld`, `static`).
- **Dual Hindi TTS Backend:** Supports **Sarvam AI (`bulbul:v4-flash` streaming MP3)** when `SARVAM_API_KEY` is configured, and falls back to **Edge-TTS** (`₹0` cost) automatically.
- **Built-In Comedy BGM & SFX:** Synthesizes royalty-free upbeat/comedy background music loops and comic sound effects (`pop`, `impact`, `laugh`) locally using Python + FFmpeg.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Video Engine & UI** | Remotion `4.x`, React `19`, TypeScript |
| **Characters & Scenes** | Multi-layer React SVG components |
| **Animation Rig** | Frame-driven Remotion hooks (`useCurrentFrame`, `spring`, `interpolate`) |
| **Hindi AI Voices** | Sarvam AI (`bulbul:v4-flash`) / Microsoft Edge-TTS (`hi-IN-*`) |
| **Audio Analysis & Export** | FFmpeg (`imageio-ffmpeg`) + Python `3.11+` |

---

## Project Structure

```text
animation-studio/
├── animations/
│   ├── BodyMovement.ts       # Breathing, talking gestures, proud/confused/angry poses, walk cycle
│   ├── Expressions.ts        # Brow angles, eye scale, comic emotion overlays
│   ├── EyeBlink.ts           # Deterministic organic eye blinking & subtle eye glance
│   └── LipSync.ts            # 6-viseme mouth sync + active caption word index
├── backgrounds/
│   ├── Home.tsx              # Indian living room with sofa, chai cup, laptop, wall clock
│   ├── Office.tsx            # Creator studio with animated waveform & chart monitors
│   └── Street.tsx            # Sunny neighborhood street with drifting clouds & trees
├── characters/
│   ├── FaceRig.tsx           # Shared facial rig (eyes, eyelids, brows, 6 mouth shapes, comic VFX)
│   ├── Mother.tsx            # Layered Mother SVG (saree, bindi, jhumkas, phone prop support)
│   ├── Father.tsx            # Layered Father SVG (shirt, tie, glasses, mustache, watch)
│   ├── Boy.tsx               # Layered Boy SVG (code hoodie, headphones, spiky hair)
│   └── Girl.tsx              # Layered Girl SVG (kurti, denim vest, twin pigtails)
├── docs/
│   ├── ARCHITECTURE.md       # System design & guide for adding characters/backgrounds
│   └── JSON_SCHEMA.md        # Scene script JSON specification & examples
├── engine/
│   ├── SceneEngine.tsx       # Camera transforms, character stage, SFX, HUD, word captions
│   ├── StoryEngine.ts        # Manifest loader and total duration calculator
│   ├── VoiceEngine.ts        # Character voice badge colors & fallback caption splitter
│   └── types.ts              # TypeScript interfaces for scenes and manifests
├── public/
│   └── audio/                # Pre-generated sample voices, BGM, and SFX (MP3)
├── scripts/
│   └── generate_voices.py    # Sarvam AI / Edge-TTS + FFmpeg RMS lip-sync + BGM/SFX generator
├── src/
│   ├── CartoonReel.tsx       # Composition sequencing scenes, opening hook & ending card
│   ├── Root.tsx              # Registers CartoonReel, CodingStoryReel, MomVsDeveloperReel
│   ├── index.ts              # Remotion entry point
│   └── *.generated.json      # Pre-built audio timing & RMS manifests for bundled reels
├── stories/
│   ├── sample-story.json     # "Code Se Cartoon Reel" (4 scenes)
│   ├── coding-story.json     # "Coding Ki Power" (4 scenes)
│   └── mom-vs-developer.json # "मम्मी का बेटा बना Software Developer 😂" (7 scenes)
├── .env.example
├── package.json
├── remotion.config.ts
├── requirements.txt
└── tsconfig.json
```

---

## Quick Start

### Prerequisites

- **Node.js** `18+` (tested on Node `24.x`)
- **Python** `3.10+` (only needed when generating new voices/stories)

### 1. Install Node Dependencies

```bash
npm install
```

### 2. Preview in Remotion Studio

All 3 sample reels (`MomVsDeveloperReel`, `CodingStoryReel`, `CartoonReel`) are pre-configured with audio assets so you can preview right away:

```bash
npm run dev
```

### 3. Render an MP4 Video (`1080×1920`)

```bash
# Render "मम्मी का बेटा बना Software Developer 😂" -> output/mom-vs-developer-reel.mp4
npm run render:mom

# Render "Coding Ki Power" -> output/coding-story-reel.mp4
npm run render:coding

# Render "Code Se Cartoon Reel" -> output/cartoon-reel.mp4
npm run render
```

---

## Generating Voices & Creating Custom Reels

### 1. Install Python Requirements

```bash
pip install -r requirements.txt
```

### 2. Configure TTS Provider

- **Free Mode (Edge-TTS):** Works immediately with zero API keys (`--tts edge` or default `--tts auto` when no key is set).
- **Sarvam AI Mode (`bulbul:v4-flash`):** Copy `.env.example` to `.env` and add your API key:

```env
SARVAM_API_KEY=your_sarvam_api_key_here
```

### 3. Generate Audio + Render Your Story

```bash
# Regenerate voices with Sarvam AI (auto-detected from .env) and render
npm run render:mom:full
```

Or run the voice pipeline directly on your own JSON story file:

```bash
python scripts/generate_voices.py \
  --input stories/mom-vs-developer.json \
  --output-json src/mom-vs-developer.generated.json \
  --audio-subdir mom-vs-dev \
  --tts sarvam

npm run render:mom
```

See [docs/JSON_SCHEMA.md](docs/JSON_SCHEMA.md) for all scene options and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for adding custom characters or backgrounds.

---

## Documentation

- [Architecture & Customization Guide](docs/ARCHITECTURE.md)
- [Story JSON Schema Reference](docs/JSON_SCHEMA.md)

---

## License

Code in this repository is licensed under the [MIT License](LICENSE).  
*Note on Remotion:* Remotion is free for individuals and qualifying small teams; larger commercial organizations may require a Remotion company license per [remotion.dev/license](https://www.remotion.dev/license).
