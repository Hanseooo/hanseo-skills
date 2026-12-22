"""Sound for a finished picture. Run from the project root.

  python <skill>/scripts/sound.py scan <track>...     tempo, energy lifts and last hit of each track: where to enter, what to back-time
  python <skill>/scripts/sound.py fx <file>...        screen effect files for boom, hiss and length
  python <skill>/scripts/sound.py mix [sound.json]    one MP4 per track, same picture, same loudness

sound.json (times in film seconds unless noted):
  { "picture": "renders/picture.mp4", "lufs": -14, "fade_out": 0.4,
    "tracks": [ { "name": "warm", "file": "assets/music/a.mp3", "from": 12.3 } ],            from = seconds into the track
    "fx":     [ { "file": "assets/sfx/click.mp3", "at": 2.0, "lift": 4, "align": "peak", "why": "button press" } ],
    "voice":  [ { "file": "audio/vo/l1.wav", "at": 1.2, "from": 0, "to": 2.4 } ] }           from/to = seconds into the take
  align  "peak" puts the file's loudest moment on `at` (whooshes, risers); "start" puts its first sound there
  lift   dB the effect stands above the music inside the effect's own frequency band at that moment
"""

import json, re, subprocess, sys
from pathlib import Path
import numpy as np

SR = 48000
DUCK_DB, VOICE_LUFS, CEILING_DB = -9.0, -16.0, -1.5


def load(path, start=0.0, dur=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start)] + (
        ["-t", str(dur)] if dur else []
    )
    r = subprocess.run(
        cmd + ["-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
        capture_output=True,
    )
    if r.returncode or not r.stdout:
        sys.exit(
            f"cannot read {path}: {r.stderr.decode(errors='replace').strip() or 'no audio'}"
        )
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2).astype(np.float64)


def db(x):
    return 20 * np.log10(max(float(x), 1e-9))


def envelope(y, ms=10):
    n = int(SR * ms / 1000)
    p = np.concatenate([[0], np.cumsum((y**2).mean(1))])
    i = np.arange(len(y))
    a, b = np.clip(i - n // 2, 0, len(y)), np.clip(i + n // 2, 0, len(y))
    return np.sqrt(np.maximum((p[b] - p[a]) / np.maximum(b - a, 1), 0))


def spectrum(y):
    m = y.mean(1)
    return np.fft.rfftfreq(len(m), 1 / SR), np.abs(np.fft.rfft(m)) ** 2


def band(y):
    """The range holding the middle 80% of a sound's energy."""
    f, p = spectrum(y)
    c = np.cumsum(p) / max(p.sum(), 1e-20)
    lo, hi = f[np.searchsorted(c, 0.1)], f[np.searchsorted(c, 0.9)]
    return max(20.0, lo * 0.9), max(hi * 1.1, lo + 100)


def band_db(y, lo, hi):
    f, p = spectrum(y)
    return 10 * np.log10(max(p[(f >= lo) & (f <= hi)].sum(), 1e-20) * 2 / len(y) ** 2)


def loudness(path):
    r = subprocess.run(
        [
            "ffmpeg",
            "-hide_banner",
            "-nostats",
            "-i",
            str(path),
            "-af",
            "ebur128=peak=true",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        errors="replace",
    ).stderr
    tail = r[r.rindex("Summary:") :]
    return float(re.search(r"I:\s+(-?[\d.]+|-inf)", tail)[1]), float(
        re.search(r"Peak:\s+(-?[\d.]+|-inf)", tail)[1]
    )


def write(path, y):
    subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-y",
            "-f",
            "f32le",
            "-ac",
            "2",
            "-ar",
            str(SR),
            "-i",
            "-",
            "-c:a",
            "pcm_s24le",
            str(path),
        ],
        input=y.astype(np.float32).tobytes(),
        check=True,
    )


def problems(y):
    f, p = spectrum(y)
    total = max(p.sum(), 1e-20)
    e = envelope(y)
    loud = np.where(e > e.max() * 0.1)[0]
    length = (loud[-1] - loud[0]) / SR
    out = []
    if p[f < 150].sum() / total > 0.5:
        out.append(f"boomy ({p[f < 150].sum() / total:.0%} below 150 Hz)")
    if p[f > 6000].sum() / total > 0.4:
        out.append(f"hissy ({p[f > 6000].sum() / total:.0%} above 6 kHz)")
    if length > 0.8:
        out.append(f"long ({length:.1f} s: fine once, tiring when repeated)")
    return out


def add(bus, y, at):
    """Add y to bus with its first sample at film second `at`, cropping whatever falls outside the film."""
    i = int(round(at * SR))
    a, b = max(i, 0), min(i + len(y), len(bus))
    if b > a:
        bus[a:b] += y[a - i : b - i]


def mix(spec, root=Path(".")):
    picture = root / spec["picture"]
    dur = float(
        subprocess.run(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "csv=p=0",
                str(picture),
            ],
            capture_output=True,
            text=True,
            check=True,
        ).stdout
    )
    n, target, results = int(dur * SR), spec.get("lufs", -14), []
    fx = [(c, load(root / c["file"])) for c in spec.get("fx", [])]
    for c, y in fx:
        for p in problems(y):
            print(f"  check {c['file']}: {p}")

    voice, duck = np.zeros((n, 2)), np.zeros(n)
    tmp = picture.parent / "_voice.wav"
    for v in spec.get("voice", []):
        start = v.get("from", 0)
        y = load(root / v["file"], start, v["to"] - start if "to" in v else None)
        write(tmp, y)
        add(voice, y * 10 ** ((VOICE_LUFS - loudness(tmp)[0]) / 20), v["at"])
        a, b = int((v["at"] - 0.15) * SR), int((v["at"] + 0.25) * SR) + len(y)
        duck[max(a, 0) : max(b, 0)] = 1
    tmp.unlink(missing_ok=True)
    k = int(0.2 * SR)
    duck = np.convolve(duck, np.hanning(k) / np.hanning(k).sum(), "same")[:, None]

    for tr in spec["tracks"]:
        y = load(root / tr["file"], tr.get("from", 0), dur)
        if len(y) < n - SR // 20:
            print(
                f"  note {tr['name']}: track ends {dur - len(y) / SR:.1f} s before the picture"
            )
        music = np.zeros((n, 2))
        music[: min(n, len(y))] = y[:n]
        music *= 10 ** (-20 / 20) / max(np.sqrt((music**2).mean()), 1e-9)
        music *= 10 ** (duck * DUCK_DB / 20)
        effects = np.zeros((n, 2))
        for c, s in fx:
            e = envelope(s)
            hit = (
                int(np.argmax(e))
                if c.get("align", "peak") == "peak"
                else int(np.argmax(e > e.max() * 0.1))
            )
            core = s[
                max(0, int(np.argmax(e)) - SR // 20) : int(np.argmax(e)) + SR // 20
            ]
            lo, hi = band(core)
            at = int(c["at"] * SR)
            near = music[max(0, at - SR // 10) : at + SR // 10]
            # an effect must stay audible where the music is quiet or has nothing in its band
            under = max(
                band_db(near, lo, hi) if len(near) else -99,
                band_db(music, lo, hi) - 12,
                band_db(music, 20, 20000) - 15,
            )
            add(
                effects,
                s * 10 ** ((under + c.get("lift", 4) - band_db(core, lo, hi)) / 20),
                c["at"] - hit / SR,
            )
        out = music + effects + voice
        ramp = int(0.01 * SR)
        out[:ramp] *= np.linspace(0, 1, ramp)[:, None]
        tail = int(spec.get("fade_out", 0.4) * SR)
        if tail:
            out[-tail:] *= (np.cos(np.linspace(0, np.pi, tail)) / 2 + 0.5)[:, None]

        raw, wav = (
            picture.parent / f"_{tr['name']}_raw.wav",
            picture.parent / f"_{tr['name']}.wav",
        )
        gain = 0.0
        write(raw, out)
        for _ in range(3):  # the limiter takes a little loudness away: correct for it
            now = loudness(raw if not gain else wav)[0]
            if gain and abs(now - target) < 0.2:
                break
            gain += target - now
            subprocess.run(
                [
                    "ffmpeg",
                    "-v",
                    "error",
                    "-y",
                    "-i",
                    str(raw),
                    "-af",
                    f"volume={gain}dB,aresample=192000,alimiter=limit={10 ** (CEILING_DB / 20)}:attack=2:release=60:level=0,aresample={SR}",
                    "-c:a",
                    "pcm_s24le",
                    str(wav),
                ],
                check=True,
            )
        final = picture.with_name(f"{picture.stem}_{tr['name']}.mp4")
        part = final.with_suffix(".part.mp4")
        subprocess.run(
            [
                "ffmpeg",
                "-v",
                "error",
                "-y",
                "-i",
                str(picture),
                "-i",
                str(wav),
                "-map",
                "0:v",
                "-map",
                "1:a",
                "-c:v",
                "copy",
                "-c:a",
                "aac",
                "-b:a",
                "256k",
                "-movflags",
                "+faststart",
                str(part),
            ],
            check=True,
        )
        part.replace(final)  # a failed run never leaves a broken film behind
        i, tp = loudness(final)
        raw.unlink()
        wav.unlink()
        flag = "" if abs(i - target) <= 1 and tp <= -1 else "   CHECK: off target"
        print(f"{final}  {i:.1f} LUFS  {tp:.1f} dBTP{flag}")
        results.append((final, i, tp))
    return results


def scan(files):
    import librosa

    for f in files:
        y, sr = librosa.load(f, sr=22050, mono=True)
        tempo, bt = librosa.beat.beat_track(y=y, sr=sr, units="time")
        S = np.abs(librosa.stft(y, hop_length=512))
        low = S[librosa.fft_frequencies(sr=sr) < 150].sum(0)
        r = librosa.feature.rms(y=y, hop_length=512)[0]
        T = lambda s: int(s * sr / 512)
        cand = []
        for x in bt:
            a, b, z = T(x - 2), T(x), T(x + 2)
            if a < 0 or z >= min(len(r), len(low)):
                continue
            step = lambda e: (
                10 * np.log10((e[b:z].mean() + 1e-6) / (e[a:b].mean() + 1e-6))
            )
            cand.append((2 * step(r) + step(low), x))
        lifts = []
        for g, x in sorted(cand, reverse=True):
            if all(abs(x - q) > 4 for _, q in lifts):
                lifts.append((g, x))
            if len(lifts) == 4:
                break
        on = librosa.onset.onset_detect(y=y, sr=sr, units="time")
        s = librosa.onset.onset_strength(y=y, sr=sr)
        st = s[np.minimum(librosa.time_to_frames(on, sr=sr), len(s) - 1)]
        strong = on[st > 0.4 * s.max()] if len(on) else on
        print(
            f"{Path(f).name}  {len(y) / sr:.1f} s  ~{float(np.atleast_1d(tempo)[0]):.0f} BPM  lifts "
            + ", ".join(f"{x:.2f} s (+{g:.0f})" for g, x in lifts)
            + (f"  last hit {strong[-1]:.2f} s" if len(strong) else "")
        )


if __name__ == "__main__":
    mode, args = (sys.argv[1] if len(sys.argv) > 1 else ""), sys.argv[2:]
    if mode == "scan" and args:
        scan(args)
    elif mode == "fx" and args:
        for f in args:
            print(f"{f}: {'; '.join(problems(load(f))) or 'ok'}")
    elif mode == "mix":
        mix(
            json.loads(
                Path(args[0] if args else "sound.json").read_text(encoding="utf-8")
            )
        )
    else:
        sys.exit(__doc__)
