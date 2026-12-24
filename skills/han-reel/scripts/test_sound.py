"""python -m pytest test_sound.py, from this folder   (makes its own media in a temp folder)"""

import subprocess
import numpy as np
import sound

SR = 48000


def ff(*a):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)


def test_effect_peak_lands_on_its_cue_and_film_hits_loudness(tmp_path):
    ff(
        "-f",
        "lavfi",
        "-i",
        "color=black:s=64x64:r=30:d=4",
        "-pix_fmt",
        "yuv420p",
        tmp_path / "p.mp4",
    )
    ff("-f", "lavfi", "-i", "sine=f=200:d=6", tmp_path / "m.wav")
    # a 3 kHz swell whose loudest moment is 0.30 s into the file
    t = np.arange(int(0.6 * SR)) / SR
    y = np.sin(2 * np.pi * 3000 * t) * np.exp(-(((t - 0.30) / 0.03) ** 2))
    sound.write(tmp_path / "fx.wav", np.stack([y, y], 1))

    [(film, lufs, peak)] = sound.mix(
        {
            "picture": "p.mp4",
            "lufs": -16,
            "tracks": [{"name": "a", "file": "m.wav"}],
            "fx": [{"file": "fx.wav", "at": 2.0, "lift": 12}],
        },
        tmp_path,
    )

    out = sound.load(film).mean(1)
    env = np.convolve(np.abs(np.diff(out, 4)), np.ones(960) / 960, "same")
    env[: SR // 2] = env[-SR // 2 :] = 0  # skip the encoder's edges
    assert abs(np.argmax(env) / SR - 2.0) < 0.03
    assert abs(lufs - -16) <= 1
    assert peak <= -1


def test_unreadable_track_stops_with_its_name(tmp_path):
    ff("-f", "lavfi", "-i", "color=black:s=64x64:r=30:d=1", tmp_path / "p.mp4")
    try:
        sound.mix(
            {"picture": "p.mp4", "tracks": [{"name": "a", "file": "gone.mp3"}]},
            tmp_path,
        )
    except SystemExit as e:
        assert "gone.mp3" in str(e)
    else:
        raise AssertionError("a missing track must stop the mix")
    assert not (tmp_path / "p_a.mp4").exists()
