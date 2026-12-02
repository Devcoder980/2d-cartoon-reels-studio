"""
Generates Hindi/Hinglish voiceovers using Sarvam AI (when SARVAM_API_KEY is
configured) or Edge-TTS as a zero-cost fallback, extracts 30fps RMS lip-sync
envelopes via FFmpeg, synthesizes comedy/upbeat BGM + comic SFX, and writes
the Remotion story manifest JSON.
"""

import argparse
import asyncio
import base64
import json
import math
import os
import re
import struct
import subprocess
import tempfile
import urllib.error
import urllib.request
import wave
from pathlib import Path

import edge_tts
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_AUDIO = ROOT / "public" / "audio"
SFX_DIR = PUBLIC_AUDIO / "sfx"
OUTPUT_JSON = ROOT / "src" / "generated-story.json"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()

EDGE_VOICE_MAP = {
    "mother": {"voice": "hi-IN-SwaraNeural", "rate": "+5%", "pitch": "-3Hz", "speakerName": "मम्मी"},
    "father": {"voice": "hi-IN-MadhurNeural", "rate": "+2%", "pitch": "-7Hz", "speakerName": "पापा"},
    "boy": {"voice": "hi-IN-MadhurNeural", "rate": "+9%", "pitch": "+8Hz", "speakerName": "बेटा"},
    "girl": {"voice": "hi-IN-SwaraNeural", "rate": "+9%", "pitch": "+12Hz", "speakerName": "अनन्या"},
}

SARVAM_VOICE_MAP = {
    "mother": {"speaker": "ritu_hi_sales", "model": "bulbul:v4-flash", "pace": 1.0, "speakerName": "मम्मी"},
    "father": {"speaker": "amit_hi_conversational", "model": "bulbul:v4-flash", "pace": 0.98, "speakerName": "पापा"},
    "boy": {"speaker": "rahul_hi_conversational", "model": "bulbul:v4-flash", "pace": 1.04, "speakerName": "बेटा"},
    "girl": {"speaker": "ritu_hi_sales", "model": "bulbul:v4-flash", "pace": 1.06, "speakerName": "अनन्या"},
}

DEFAULT_SCENES = [
    {
        "scene": 1,
        "duration": 5.5,
        "background": "home",
        "character": "boy",
        "emotion": "happy",
        "dialogue": "मम्मी! अब महंगे AI क्रेडिट्स नहीं, मैं खुद के कोड से कार्टून रील्स बनाऊंगा!",
        "animation": "talking",
        "camera": "slow_zoom",
        "subtitles": True,
        "speakerName": "रोहन",
    }
]


def load_sarvam_key() -> str | None:
    key = os.environ.get("SARVAM_API_KEY", "").strip()
    if key:
        return key
    for env_path in [ROOT / ".env", ROOT.parent / ".env"]:
        if env_path.exists():
            for line in env_path.read_text(encoding="utf-8", errors="ignore").splitlines():
                stripped = line.strip()
                if stripped.startswith("#") or "=" not in stripped:
                    continue
                k, v = stripped.split("=", 1)
                if k.strip() == "SARVAM_API_KEY" and v.strip():
                    return v.strip().strip('"').strip("'")
    return None


def wav_or_mp3_to_mp3(src_bytes: bytes, src_ext: str, dst_mp3: Path) -> None:
    with tempfile.NamedTemporaryFile(suffix=src_ext, delete=False) as tmp:
        tmp.write(src_bytes)
        tmp_path = Path(tmp.name)
    try:
        subprocess.run(
            [FFMPEG, "-y", "-i", str(tmp_path), "-b:a", "192k", str(dst_mp3)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    finally:
        tmp_path.unlink(missing_ok=True)


def extract_rms_envelope(mp3_path: Path, target_fps: int = 30) -> tuple[list[float], float]:
    """Decodes audio to 16kHz mono PCM via ffmpeg and computes normalized per-frame RMS."""
    sample_rate = 16000
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        wav_path = Path(tmp.name)

    try:
        subprocess.run(
            [FFMPEG, "-y", "-i", str(mp3_path), "-ac", "1", "-ar", str(sample_rate), str(wav_path)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        with wave.open(str(wav_path), "rb") as wf:
            n_frames = wf.getnframes()
            duration_sec = n_frames / float(sample_rate)
            raw = wf.readframes(n_frames)

        samples = struct.unpack(f"<{n_frames}h", raw)
        samples_per_video_frame = max(1, int(sample_rate / target_fps))
        envelope: list[float] = []

        for start in range(0, len(samples), samples_per_video_frame):
            chunk = samples[start : start + samples_per_video_frame]
            if not chunk:
                continue
            rms = math.sqrt(sum(s * s for s in chunk) / len(chunk)) / 32768.0
            envelope.append(rms)

        peak = max(envelope) if envelope else 1.0
        peak = max(peak, 0.05)
        normalized = [round(min(1.0, v / peak), 3) for v in envelope]
        return normalized, duration_sec
    finally:
        wav_path.unlink(missing_ok=True)


def align_words_to_envelope(dialogue: str, envelope: list[float], duration_sec: float) -> list[dict]:
    """Aligns dialogue words across active voiced spans in the RMS envelope."""
    clean_words = [re.sub(r"^[।,!?]+|[।,!?]+$", "", w) for w in dialogue.split()]
    clean_words = [w for w in clean_words if w]
    if not clean_words:
        return []

    active_indices = [i for i, v in enumerate(envelope) if v > 0.12]
    if active_indices:
        start_ms = int((active_indices[0] / 30.0) * 1000)
        end_ms = int(((active_indices[-1] + 1) / 30.0) * 1000)
    else:
        start_ms = 0
        end_ms = int(duration_sec * 1000)

    span_ms = max(400, end_ms - start_ms)
    total_chars = sum(max(1, len(w)) for w in clean_words)
    cursor = float(start_ms)
    timings = []
    for w in clean_words:
        w_ms = span_ms * (max(1, len(w)) / total_chars)
        timings.append(
            {
                "word": w,
                "startMs": round(cursor),
                "endMs": round(cursor + max(80.0, w_ms - 25.0)),
            }
        )
        cursor += w_ms
    return timings


def synthesize_sarvam_tts(text: str, char_id: str, api_key: str, dst_mp3: Path) -> None:
    profile = SARVAM_VOICE_MAP.get(char_id, SARVAM_VOICE_MAP["boy"])
    payload = {
        "text": text,
        "target_language_code": "hi-IN",
        "model": profile["model"],
        "speaker": profile["speaker"],
        "pace": profile.get("pace", 1.0),
        "speech_sample_rate": 24000,
        "output_audio_codec": "mp3",
    }
    req = urllib.request.Request(
        "https://api.sarvam.ai/text-to-speech/stream",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "api-subscription-key": api_key,
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            mp3_bytes = resp.read()
    except urllib.error.HTTPError as err:
        body = err.read().decode("utf-8", errors="ignore")
        raise RuntimeError(f"Sarvam AI TTS HTTP {err.code}: {body}") from err

    if len(mp3_bytes) < 256:
        raise RuntimeError(f"Sarvam AI returned unexpectedly small audio ({len(mp3_bytes)} bytes)")
    dst_mp3.write_bytes(mp3_bytes)


async def synthesize_edge_tts(text: str, char_id: str, dst_mp3: Path) -> list[dict]:
    profile = EDGE_VOICE_MAP.get(char_id, EDGE_VOICE_MAP["boy"])
    communicate = edge_tts.Communicate(
        text,
        voice=profile["voice"],
        rate=profile["rate"],
        pitch=profile["pitch"],
        boundary="WordBoundary",
    )
    word_timings = []
    audio_bytes = bytearray()

    async for chunk in communicate.stream():
        ctype = chunk.get("type")
        if ctype == "audio":
            audio_bytes.extend(chunk["data"])
        elif ctype == "WordBoundary":
            start_ms = round(chunk["offset"] / 10000)
            dur_ms = round(chunk["duration"] / 10000)
            word_timings.append(
                {
                    "word": chunk["text"],
                    "startMs": start_ms,
                    "endMs": start_ms + max(dur_ms, 80),
                }
            )

    dst_mp3.write_bytes(bytes(audio_bytes))
    return word_timings


async def synthesize_scene(
    scene: dict,
    audio_subdir: str,
    tts_mode: str,
    sarvam_key: str | None,
) -> tuple[dict, str]:
    char_id = scene["character"]
    profile = EDGE_VOICE_MAP.get(char_id, EDGE_VOICE_MAP["boy"])
    mp3_name = f"scene_{scene['scene']}.mp3"
    target_dir = PUBLIC_AUDIO / audio_subdir if audio_subdir else PUBLIC_AUDIO
    target_dir.mkdir(parents=True, exist_ok=True)
    mp3_path = target_dir / mp3_name
    rel_src = f"audio/{audio_subdir}/{mp3_name}" if audio_subdir else f"audio/{mp3_name}"

    use_sarvam = tts_mode == "sarvam" or (tts_mode == "auto" and bool(sarvam_key))
    provider_used = "sarvam" if use_sarvam else "edge-tts"
    word_timings: list[dict] = []

    if use_sarvam:
        if not sarvam_key:
            raise RuntimeError("SARVAM_API_KEY is not set; cannot run with --tts sarvam.")
        synthesize_sarvam_tts(scene["dialogue"], char_id, sarvam_key, mp3_path)
    else:
        word_timings = await synthesize_edge_tts(scene["dialogue"], char_id, mp3_path)

    envelope, audio_dur = extract_rms_envelope(mp3_path, target_fps=30)

    if not word_timings:
        word_timings = align_words_to_envelope(scene["dialogue"], envelope, audio_dur)

    # Fit duration snugly around real speech duration + 0.7s pacing tail
    total_duration = round(max(audio_dur + 0.72, 3.2), 2)

    return (
        {
            **scene,
            "duration": total_duration,
            "speakerName": scene.get("speakerName") or profile["speakerName"],
            "audioSrc": rel_src,
            "wordTimings": word_timings,
            "amplitudeEnvelope": envelope,
            "envelopeFps": 30,
        },
        provider_used,
    )


def write_pcm_mp3(samples: list[float], sample_rate: int, mp3_path: Path) -> None:
    wav_path = mp3_path.with_suffix(".tmp.wav")
    pcm = bytearray()
    for s in samples:
        clamped = max(-0.95, min(0.95, s))
        pcm.extend(struct.pack("<h", int(clamped * 32767)))

    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(bytes(pcm))

    subprocess.run(
        [FFMPEG, "-y", "-i", str(wav_path), "-b:a", "160k", str(mp3_path)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    wav_path.unlink(missing_ok=True)


def synthesize_bgm(duration_sec: float = 35.0, style: str = "upbeat") -> str:
    """Generates upbeat or light-comedy pizzicato background music."""
    sample_rate = 22050
    total_samples = int(sample_rate * duration_sec)
    filename = "bgm_comedy.mp3" if style == "comedy" else "bgm.mp3"
    mp3_path = PUBLIC_AUDIO / filename

    if style == "comedy":
        # Playful bouncy quirky pizzicato melody (C5-E5-G5-A5-G5 bounce)
        notes = [523.25, 659.25, 587.33, 783.99, 659.25, 440.0, 493.88, 523.25]
        basses = [130.81, 196.0, 146.83, 196.0]
        step_sec = 0.24
    else:
        notes = [261.63, 329.63, 392.00, 523.25, 196.00, 293.66, 220.00, 349.23]
        basses = [130.81, 98.0, 110.0, 87.31]
        step_sec = 0.27

    samples = [0.0] * total_samples
    num_steps = int(duration_sec / step_sec)
    for step in range(num_steps):
        freq = notes[step % len(notes)]
        bass_freq = basses[(step // 2) % len(basses)]
        start_idx = int(step * step_sec * sample_rate)
        note_len = int(0.28 * sample_rate)
        staccato = 18.0 if style == "comedy" else 11.0

        for i in range(note_len):
            idx = start_idx + i
            if idx >= total_samples:
                break
            t = i / float(sample_rate)
            env = math.exp(-t * staccato) * (1.0 - math.exp(-t * 140.0))
            tone = (
                math.sin(2.0 * math.pi * freq * t) * 0.55
                + math.sin(2.0 * math.pi * freq * 2.0 * t) * 0.16
            )
            if step % 2 == 0:
                bass_env = math.exp(-t * 9.0)
                tone += math.sin(2.0 * math.pi * bass_freq * t) * 0.42 * bass_env
            samples[idx] += tone * env * 0.36

    write_pcm_mp3(samples, sample_rate, mp3_path)
    return f"audio/{filename}"


def synthesize_sfx() -> None:
    """Generates pop, comic impact, and cartoon chuckle SFX MP3s."""
    SFX_DIR.mkdir(parents=True, exist_ok=True)
    sr = 22050

    # 1. Surprise pop (quick upward pitch chirp)
    pop_len = int(sr * 0.22)
    pop = []
    phase = 0.0
    for i in range(pop_len):
        t = i / sr
        f = 340.0 + (t / 0.22) * 780.0
        phase += 2.0 * math.pi * f / sr
        env = math.exp(-t * 22.0) * (1.0 - math.exp(-t * 200.0))
        pop.append(math.sin(phase) * env * 0.75)
    write_pcm_mp3(pop, sr, SFX_DIR / "pop.mp3")

    # 2. Comic impact / boing
    imp_len = int(sr * 0.42)
    imp = []
    phase = 0.0
    for i in range(imp_len):
        t = i / sr
        f = 190.0 * math.exp(-t * 4.5) + 95.0 + math.sin(t * 42.0) * 35.0
        phase += 2.0 * math.pi * f / sr
        env = math.exp(-t * 8.5) * (1.0 - math.exp(-t * 250.0))
        imp.append((math.sin(phase) * 0.75 + math.sin(phase * 2.0) * 0.2) * env * 0.8)
    write_pcm_mp3(imp, sr, SFX_DIR / "impact.mp3")

    # 3. Playful comic laugh / ba-dum-tss stinger
    laugh_len = int(sr * 1.15)
    laugh = [0.0] * laugh_len
    bursts = [(0.0, 520.0), (0.16, 460.0), (0.32, 420.0), (0.50, 390.0), (0.70, 660.0)]
    for b_start, base_f in bursts:
        s_idx = int(b_start * sr)
        b_dur = int(0.14 * sr)
        for j in range(b_dur):
            idx = s_idx + j
            if idx >= laugh_len:
                break
            t = j / sr
            f = base_f + math.sin(t * 32.0) * 45.0
            env = math.sin(math.pi * (j / b_dur)) * 0.7
            laugh[idx] += (
                math.sin(2.0 * math.pi * f * t) * 0.6
                + math.sin(2.0 * math.pi * f * 1.5 * t) * 0.25
            ) * env
    write_pcm_mp3(laugh, sr, SFX_DIR / "laugh.mp3")


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=str, default=None, help="Optional JSON story file")
    parser.add_argument(
        "--output-json",
        type=str,
        default=str(OUTPUT_JSON),
        help="Output generated story JSON path",
    )
    parser.add_argument(
        "--audio-subdir",
        type=str,
        default="",
        help="Optional subdirectory inside public/audio/ for scene MP3s",
    )
    parser.add_argument(
        "--tts",
        type=str,
        choices=["auto", "sarvam", "edge"],
        default="auto",
        help="TTS backend: sarvam (requires SARVAM_API_KEY), edge, or auto",
    )
    args = parser.parse_args()

    PUBLIC_AUDIO.mkdir(parents=True, exist_ok=True)
    out_json_path = Path(args.output_json)
    out_json_path.parent.mkdir(parents=True, exist_ok=True)

    sarvam_key = load_sarvam_key()
    if args.tts == "auto" and not sarvam_key:
        print("Notice: SARVAM_API_KEY not found in env/.env — using Edge-TTS Hindi voices as fallback.")

    if args.input and os.path.exists(args.input):
        with open(args.input, "r", encoding="utf-8") as f:
            story_in = json.load(f)
        scenes = story_in.get("scenes", DEFAULT_SCENES)
        title = story_in.get("title", "Code Se Cartoon Reel")
        subtitle = story_in.get("subtitle", "SVG + Remotion")
        opening_hook = story_in.get("openingHook")
        ending_text = story_in.get("endingText")
        bgm_style = story_in.get("bgmStyle", "upbeat")
    else:
        scenes = DEFAULT_SCENES
        title = "Code Se Cartoon Reel"
        subtitle = "SVG + Remotion + Edge-TTS"
        opening_hook = None
        ending_text = None
        bgm_style = "upbeat"

    enriched_scenes = []
    provider_used = "edge-tts"
    for scene in scenes:
        print(f"Synthesizing scene {scene['scene']} ({scene['character']})...")
        enriched, provider_used = await synthesize_scene(
            scene, args.audio_subdir, args.tts, sarvam_key
        )
        enriched_scenes.append(enriched)
        print(
            f"  -> provider={provider_used}, duration={enriched['duration']}s, words={len(enriched['wordTimings'])}, envelope_frames={len(enriched['amplitudeEnvelope'])}"
        )

    total_sec = sum(s["duration"] for s in enriched_scenes) + 3.5
    print(f"Synthesizing {bgm_style} BGM ({total_sec:.1f}s) and comic SFX...")
    bgm_src = synthesize_bgm(total_sec, style=bgm_style)
    synthesize_sfx()

    manifest = {
        "title": title,
        "subtitle": subtitle,
        "openingHook": opening_hook,
        "endingText": ending_text,
        "fps": 30,
        "width": 1080,
        "height": 1920,
        "bgmSrc": bgm_src,
        "ttsProvider": provider_used,
        "scenes": enriched_scenes,
    }

    out_json_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {out_json_path}")


if __name__ == "__main__":
    asyncio.run(main())
