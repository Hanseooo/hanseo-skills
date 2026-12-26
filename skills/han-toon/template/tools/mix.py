"""One finished soundtrack for each song, from src/sound.js. Run through: node tools/toon.mjs mix
Voice on top, music dips under it, -14 LUFS, in renders/audio/<song>.wav. With no songs it makes voice.wav."""
import json, os, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter, lfilter, sosfilt

SR, PI, FF = 48000, np.pi, os.environ.get("FFMPEG", "ffmpeg"); rng = np.random.default_rng(7)
D = json.loads(subprocess.run(["node", "--input-type=module", "-e", "const m = await import('./src/sound.js'); console.log(JSON.stringify({ ...m }))"], capture_output=True, check=True).stdout.decode())
N = int(round(D["END"] * SR))

def load(p): return np.frombuffer(subprocess.run([FF, "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
norm = lambda y: y / (np.abs(y).max() + 1e-9)
def put(bus, y, at, db=0.0, pan=0.0):
    if y.ndim == 1: y = np.stack([y, y], 1)
    y = y * [min(1, 1 - pan), min(1, 1 + pan)]; i = int(at * SR); a, b = max(0, i), min(N, i + len(y))
    if b > a: bus[a:b] += y[a - i: b - i] * 10 ** (db / 20)

# ---- sounds made from nothing ----
def ax(d): return np.arange(int(d * SR)) / SR
def noise(n): return rng.standard_normal(n)
def end(x, r=0.08): return np.minimum(1, (x[-1] - x) / r)
def res(x, f, q): r = np.exp(-PI * f / q / SR); return lfilter([1 - r], [1, -2 * r * np.cos(2 * PI * f / SR), r * r], x)
def low(y, f): return sosfilt(butter(3, f, fs=SR, output="sos"), y, axis=0)
def drum(d=1.5, f=46): x = ax(d); return norm(np.tanh(1.8 * np.sin(2 * PI * np.cumsum(f * (1 + 1.6 * np.exp(-x * 30))) / SR)) * np.exp(-x * 7.5 / d) + 0.5 * low(noise(len(x)), 900) * np.exp(-x * 38)) * end(x)
def twang(f=220, d=0.7): n = int(SR / f); y = np.zeros(int(d * SR)); y[:n] = rng.uniform(-1, 1, n); a = np.zeros(n + 2); a[0] = 1; a[n] = a[n + 1] = -0.497; return norm(lfilter([1], a, y)) * end(ax(d))
def swish(d=0.3, f0=500, f1=2000):
    x = ax(d); n = noise(len(x)); y = sum(res(n, f0 * (f1 / f0) ** (i / 11), 2) * np.exp(-((x / d - (i + 0.5) / 12) * 12) ** 2) for i in range(12)); return norm(y) * np.minimum(1, x / 0.02) * end(x, d * 0.4)
def slap(): x = ax(0.5); n = noise(len(x)); return norm(low(np.tanh(1.6 * (n * np.exp(-x * 130) + 3 * res(n, 1250, 2.2) * np.exp(-x * 45) + 0.16 * low(n, 2600) * np.exp(-x * 11))), 9000)) * end(x)
def bell(f=1320, d=1.2): x = ax(d); return norm(sum(a * np.sin(2 * PI * f * m * x) * np.exp(-x * 4.8 / d * (1 + 0.6 * i)) for i, (m, a) in enumerate([(1, 1), (2.76, 0.35), (5.4, 0.16)]))) * np.minimum(1, x / 0.002) * end(x)
def click(f=2100): return norm(res(noise(1600) * np.exp(-np.arange(1600) / 170), f, 6))
def crunch(d=0.28):
    y = np.zeros(int(d * SR))
    for a in rng.uniform(0, max(0.001, d - 0.03), 16): i = int(a * SR); g = res(noise(700) * np.exp(-np.arange(700) / rng.uniform(40, 160)), rng.uniform(1200, 3600), 3); y[i: i + 700] += g[: len(y) - i] * rng.uniform(0.4, 1)
    return norm(y)
def breath(d=0.9): x = ax(d); b = noise(len(x)); return norm(res(b, 420, 4) + 0.3 * res(b, 900, 5)) * np.sin(PI * x / x[-1]) ** 2
MADE = dict(drum=drum, twang=twang, swish=swish, slap=slap, bell=bell, click=click, crunch=crunch, breath=breath)

voice, sfx = np.zeros((N, 2)), np.zeros((N, 2)); silent = []
for i, l in D["LINE"].items():
    p = Path(f"build/voice/{i}.wav"); v = D["VOICES"].get(l["who"], {})
    if p.exists(): put(voice, load(p), l["at"], v.get("db", 0), v.get("pan", 0))
    else: silent.append(i)
files = {p.stem: p for p in Path("assets/sfx").iterdir() if p.suffix.lower() in (".wav", ".mp3", ".ogg", ".flac", ".m4a")}
for at, what, db, *o in D["CUES"]:
    o = o[0] if o else {}
    if isinstance(what, list): y = MADE[what[0]](*what[1:]); y = np.stack([y, y], 1)
    elif what in files: y = norm(load(files[what])); y = y[np.argmax(np.abs(y).max(1) > 0.08):]
    else: raise SystemExit(f'no sound called "{what}" in assets/sfx')
    k = o.get("rate") or rng.uniform(0.95, 1.05)  # two steps never sound alike
    y = np.stack([np.interp(np.arange(0, len(y) - 1, k), np.arange(len(y)), y[:, c]) for c in (0, 1)], 1)
    if "cut" in o: y = y[: int(o["cut"] * SR)]; y = y * np.linspace(1, 0, len(y))[:, None] ** 0.5
    put(sfx, y, at, db, o.get("pan", 0))
sfx += low(noise((N, 2)), 500) * 10 ** (-56 / 20)  # the air of a room, so silence is never a hole

def song(path):
    y = load(path); out = np.zeros((N, 2)); at = 0.0
    for a, b, g, start in D["MUSIC"]:
        s = at if start == "on" else float(start); at = s + b - a; seg = y[int(s * SR): int((at + 0.3) * SR)].copy(); n = int((b - a) * SR)
        if len(seg) < n: raise SystemExit(f"{path} is too short: the film asks for {at:.1f} s of it")
        seg *= g * 0.13 / (np.sqrt((seg[:n] ** 2).mean()) + 1e-9)
        if s > 0: seg[:300] *= np.linspace(0, 1, 300)[:, None]
        tail = len(seg) - n; seg[n:] *= np.linspace(1, 0, tail)[:, None] ** 2 if tail else 1
        put(out, seg, a)
    return out
talking = np.sqrt(np.maximum(0, uniform_filter1d(voice.mean(1) ** 2, int(0.12 * SR)))); duck = 1 - 0.72 * np.clip(uniform_filter1d(np.clip(talking / 0.05, 0, 1), int(0.09 * SR)), 0, 1)
def level(p): r = subprocess.run([FF, "-hide_banner", "-i", str(p), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; s = r[r.rindex("Summary"):]; return float(s.split("I:")[1].split()[0]), float(s.split("Peak:")[1].split()[0])
OUT = Path("renders/audio"); OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("*.wav"): old.unlink()
def make(s):
    mix = voice + sfx * (0.25 + 0.75 * duck)[:, None] + (song(Path("assets/music") / s["file"]) * duck[:, None] if s["file"] else 0); p = OUT / f"{s['name']}.wav"; g = 0.0
    for _ in range(6):
        subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-af", f"volume={g}dB,alimiter=limit=.7:attack=2:release=60:level=false", "-c:a", "pcm_s24le", str(p)], input=mix.astype(np.float32).tobytes(), check=True)
        loud, peak = level(p)
        if abs(loud + 14) < 0.2: break
        g = min(40.0, g - 14 - loud)
    return f"{p}  {loud} LUFS, peak {peak} dB"
with ThreadPoolExecutor(3) as ex: print("\n".join(ex.map(make, D["SONGS"] or [{"name": "voice", "file": None}])))
if silent: print("silent lines, no recording yet:", ", ".join(silent))
