"""Cuts each recording into its lines, tidies them and measures them. Run through: node tools/toon.mjs voice
In:  assets/voice/raw/<who>.*   a whole block, lines in script order with a pause between them
     assets/voice/takes/<line id>.*   one line on its own, used instead of the block when it exists
Out: build/voice/<line id>.wav and src/voice.json, which times the film."""
import json, os, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile

SR, KEEP = 44100, 0.35  # the longest pause left inside a line. Longer silences belong to the film's clock.
RAW, TAKES, OUT = Path("assets/voice/raw"), Path("assets/voice/takes"), Path("build/voice")
lines = json.loads(subprocess.run(["node", "--input-type=module", "-e", "const m = await import('./src/time.js'); console.log(JSON.stringify(m.LINES))"], capture_output=True, check=True).stdout.decode())

def load(p):
    raw = subprocess.run([os.environ.get("FFMPEG", "ffmpeg"), "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    y = np.frombuffer(raw, np.float32).astype(float)
    return y - y.mean()

def loudness(y, n=882):
    c = np.cumsum(np.concatenate([[0], y ** 2]))
    i = np.arange(len(y)); a, b = np.maximum(0, i - n // 2), np.minimum(len(y), i + n // 2)
    return np.sqrt((c[b] - c[a]) / (b - a))

def spans(q):  # runs of True as [start, end)
    d = np.flatnonzero(np.diff(np.concatenate([[False], q, [False]]).astype(int)))
    return d.reshape(-1, 2)

def trim(y):
    e = loudness(y); on = np.flatnonzero(e > e.max() * 0.045)
    return y[max(0, on[0] - 500): on[-1] + 2600]

def split(y, n, who):
    y = trim(y)
    if n == 1: return [y]
    e = loudness(y); gaps = sorted((s for s in spans(e < e.max() * 0.05) if s[1] - s[0] > 0.12 * SR), key=lambda s: s[0] - s[1])
    if len(gaps) < n - 1: sys.exit(f"{who}: the script has {n} lines but only {len(gaps) + 1} parts can be heard. Record it again with blank lines between, or save single lines in {TAKES}.")
    last = (gaps[n - 2][1] - gaps[n - 2][0]) / SR; spare = (gaps[n - 1][1] - gaps[n - 1][0]) / SR if len(gaps) >= n else 0
    if spare > last * 0.75: print(f"  check {who}: the shortest pause between lines ({last:.2f} s) is close to a pause inside one ({spare:.2f} s), so a cut may be in the wrong place")
    cuts = [0] + sorted((a + b) // 2 for a, b in gaps[: n - 1]) + [len(y)]
    return [y[a:b] for a, b in zip(cuts, cuts[1:])]

def tidy(y):
    y = trim(y); e = loudness(y); keep = np.ones(len(y), bool)
    for a, b in spans(e < e.max() * 0.06):
        m = int(KEEP * SR)
        if b - a > m and a > 0: keep[a + m // 2: b - (m - m // 2)] = False
    y = y[keep]; e = loudness(y); y = y / np.sqrt((y[e > e.max() * 0.15] ** 2).mean()) * 0.15
    y = np.tanh(y * 1.5) / 1.5; y[:300] *= np.linspace(0, 1, 300); y[-2200:] *= np.linspace(1, 0, 2200)
    return y

def first(d, name): return next((p for p in sorted(d.glob(f"{name}.*")) if p.suffix.lower() in (".wav", ".mp3", ".m4a", ".flac", ".ogg", ".opus")), None)

parts, missing = {}, []
for who in dict.fromkeys(l[1] for l in lines):
    ids = [l[0] for l in lines if l[1] == who]; block = first(RAW, who)
    if block: parts.update(zip(ids, split(load(block), len(ids), who)))
    for i in ids:
        if one := first(TAKES, i): parts[i] = load(one)
        if i not in parts: missing.append(f"{who}: {i}")
OUT.mkdir(parents=True, exist_ok=True); out = {}
for (i, who, _, text, *_) in lines:
    if i not in parts: continue
    y = tidy(parts[i]); e = loudness(y); env = e[:: SR // 60] / e.max()
    gaps = [[round(a / 60, 2), round(b / 60, 2)] for a, b in spans(env < 0.1) if b - a >= 5 and a > 0 and b < len(env)]
    wavfile.write(OUT / f"{i}.wav", SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    out[i] = {"len": round(len(y) / SR, 3), "gaps": gaps, "env": [round(float(v), 2) for v in env]}
    rate = len(text.split()) / (len(y) / SR)
    print(f"{i:12} {who:10} {len(y) / SR:5.2f} s  {rate:.1f} words/s{'   <- odd pace, listen to this cut' if not 1.2 < rate < 6 else ''}  {text[:50]}")
Path("src/voice.json").write_text(json.dumps(out, separators=(",", ":")))
print(f"{len(out)} lines, {sum(v['len'] for v in out.values()):.1f} s of speech" + (f"\nno recording yet: {', '.join(missing)}" if missing else ""))
