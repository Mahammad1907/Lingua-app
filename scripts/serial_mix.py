"""Audio-Serial — shared final mix for every episode build script (8 Dec 2026).

Why (Gemini as sound director, user, 8 Dec 2026; SERIAL_HEKAYE rule 10): a beginner must hear every syllable, so
  * the ambience bed (rain, street, café murmur, clock) sits ~25 dB under the speech and drops a further DUCK_DB while
    someone speaks (ducking), then comes back softly;
  * sound effects sit SFX_DB under where the build script placed them, and duck a little under speech too;
  * the bed fades in over FADE_IN seconds (no abrupt start) and out at the end;
  * every build measures the balance and fails if the bed is less than MIN_GAP_DB under the speech.

Usage in a build script: keep speech (lines + emotions) and everything else in separate buffers, then
    finish(D, 'hisse-0N', scene, t, speech, sfx, beds, EV)
where beds is one array (already summed) of the same length as the episode.
"""
import json, subprocess, wave
import numpy as np

SR = 24000
SFX_DB = -6.0      # effects relative to where the script placed them
DUCK_DB = 6.0      # extra drop of the bed while someone speaks
SFX_DUCK_DB = 3.0  # effects that overlap speech drop a little too
FADE_IN = 3.5
FADE_OUT = 4.5
MIN_GAP_DB = 20.0  # bed must be at least this far under the speech (rule 10 says ~25)


def _db(x):
    return 20 * np.log10(float(np.sqrt(np.mean(np.square(x)))) + 1e-12)


def speech_mask(n, EV, pre=0.12, post=0.25, smooth=0.18):
    """1 while a line or an emotion plays (a little before and after), smoothed so the bed moves gently."""
    m = np.zeros(n)
    for e in EV:
        if e.get('type') in ('line', 'emotion'):
            a = max(0, int((e['start'] - pre) * SR)); b = min(n, int((e['end'] + post) * SR))
            m[a:b] = 1
    k = int(smooth * SR); w = np.hanning(2 * k + 1); w /= w.sum()
    return np.clip(np.convolve(m, w, 'same'), 0, 1)


def finish(D, name, scene, t, speech, sfx, beds, EV):
    n = int(t * SR)
    fit = lambda x: np.pad(x, (0, max(0, n - len(x))))[:n]
    speech, sfx, beds = fit(speech), fit(sfx), fit(beds)
    mask = speech_mask(n, EV)
    duck = 10 ** (-DUCK_DB * mask / 20)
    fi = np.minimum(1, np.arange(n) / (FADE_IN * SR)) ** 2
    fo = np.minimum(1, (n - np.arange(n)) / (FADE_OUT * SR))
    bed = beds * duck * fi * fo
    fx = sfx * 10 ** (SFX_DB / 20) * 10 ** (-SFX_DUCK_DB * mask / 20)
    mix = speech + fx + bed
    # Balance check (speech level while speaking vs. the bed over the whole episode and under speech).
    talk = mask > 0.5
    s_db = _db(speech[talk]); b_db = _db(bed[fi > 0.99]) if np.any(fi > 0.99) else _db(bed); bu_db = _db(bed[talk])
    gap, gap_under = s_db - b_db, s_db - bu_db
    print(f'{name}: nitq {s_db:.1f} dBFS, fon {b_db:.1f} (fərq {gap:.1f} dB), danışıq anında fon {bu_db:.1f} (fərq {gap_under:.1f} dB)')
    if gap < MIN_GAP_DB:
        raise SystemExit(f'{name}: fon nitqə çox yaxındır ({gap:.1f} dB < {MIN_GAP_DB} dB) — fonu azalt')
    mix = mix / np.abs(mix).max() * 0.89
    with wave.open(f'{D}/mix.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{D}/mix.wav', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '44100',
                    '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k', f'{D}/{name}.mp3'], check=True)
    print('dur', round(t, 1))
    json.dump({'duration': round(t, 2), 'scene': scene, 'balance': {'speech_dbfs': round(s_db, 1), 'bed_gap_db': round(gap, 1), 'bed_gap_under_speech_db': round(gap_under, 1)},
               'events': sorted(EV, key=lambda e: e['start'])}, open(f'{D}/{name}.json', 'w'), ensure_ascii=False, indent=1)


def loop(x, n, xf=1.5):
    """Repeat a recording to n samples with a crossfade at every seam (no click, no audible restart)."""
    k = int(xf * SR)
    if len(x) >= n:
        return x[:n].copy()
    out = x.copy()
    r = np.linspace(0, 1, k)
    while len(out) < n:
        out = np.concatenate([out[:-k], out[-k:] * (1 - r) + x[:k] * r, x[k:]])
    return out[:n]


def env_from(n, points):
    """Gain envelope from (seconds, gain) points, linear between them."""
    ts = np.array([p[0] for p in points]) * SR
    gs = np.array([p[1] for p in points])
    return np.interp(np.arange(n), ts, gs)
