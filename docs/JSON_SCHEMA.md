# Story JSON Schema Reference

Stories live in `stories/*.json` and are enriched with audio paths, `wordTimings`, and 30 fps `amplitudeEnvelope` arrays by `scripts/generate_voices.py`.

## Root Manifest Fields

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | Title shown on the ending card and metadata |
| `subtitle` | `string` | No | Optional subtitle |
| `openingHook` | `string` | No | Animated hook banner shown during the first ~2.4s |
| `endingText` | `string` | No | Displays a 2.2s comedy/branded outro card at the end |
| `bgmStyle` | `"upbeat" \| "comedy"` | No | Chooses synthesized background music style (default `"upbeat"`) |
| `scenes` | `SceneInput[]` | Yes | Ordered array of scenes |

---

## Scene Fields (`SceneInput`)

| Field | Type | Options / Notes |
| :--- | :--- | :--- |
| `scene` | `number` | 1-based scene index (used for audio filenames) |
| `duration` | `number` | Fallback duration in seconds (overridden smoothly by generated audio length + 0.72s) |
| `background` | `string` | `"home"`, `"office"`, `"street"` |
| `character` | `string` | `"mother"`, `"father"`, `"boy"`, `"girl"` |
| `emotion` | `string` | `"idle"`, `"talking"`, `"happy"`, `"proud"`, `"confused"`, `"sad"`, `"angry"`, `"surprised"` |
| `dialogue` | `string` | Spoken Hindi/Hinglish/English dialogue line |
| `animation` | `string` | `"talking"`, `"walking"`, `"idle"`, `"celebrating"`, `"thinking"` |
| `camera` | `string` | `"slow_zoom"`, `"dramatic_zoom"`, `"slow_zoom_out"`, `"pan_left"`, `"pan_right"`, `"handheld"`, `"static"` |
| `subtitles` | `boolean` | Enables bold white captions with yellow active-word highlighting |
| `speakerName` | `string` | Optional HUD speaker badge override (e.g., `"मम्मी"`, `"बेटा"`) |
| `callout` | `string` | Optional top pill banner for the scene |
| `prop` | `"none" \| "phone"` | Optional hand-held prop (`"phone"` supported on `Mother`) |
| `sfx` | `"pop" \| "impact" \| "laugh"` | Optional comic sound effect trigger |
| `sfxDelaySec` | `number` | Delay in seconds before playing `sfx` (default `0.15`) |

---

## Minimal Example

```json
{
  "title": "मम्मी का बेटा बना Software Developer 😂",
  "openingHook": "हर Software Developer की कहानी! 😂",
  "endingText": "Indian Moms vs Software Developers",
  "bgmStyle": "comedy",
  "scenes": [
    {
      "scene": 1,
      "duration": 4,
      "background": "home",
      "character": "mother",
      "emotion": "angry",
      "dialogue": "बेटा, दिनभर लैपटॉप में क्या करता रहता है?",
      "animation": "talking",
      "camera": "slow_zoom",
      "subtitles": true,
      "speakerName": "मम्मी"
    },
    {
      "scene": 2,
      "duration": 4,
      "background": "home",
      "character": "boy",
      "emotion": "proud",
      "dialogue": "मम्मी, मैं Software Developer हूँ।",
      "animation": "talking",
      "camera": "slow_zoom",
      "subtitles": true,
      "speakerName": "बेटा",
      "sfx": "pop",
      "sfxDelaySec": 0.1
    }
  ]
}
```
