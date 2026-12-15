#!/usr/bin/env python3
"""Bring finished lesson recordings that came out too quiet back to the common loudness (15 Dec 2026).

process-audio.py makes every file -16 LUFS from its .wav. A measurement of all 3100 finished files (15 Dec 2026) found
134 of them at -18 … -21.9 LUFS (most from the runs of 6 and 12 Dec; why is not known — process-audio.py now lists every
file that ends up below -17). Their .wav files are not kept, so this script works on the finished .m4a itself:
  1. loudness and true peak are measured (ebur128; a clip shorter than the 0.4 s meter window is played 4 times in a row);
  2. one plain gain brings it towards -16 LUFS; where a peak would pass -1 dBTP the fast limiter of process-audio.py takes
     it off, but here at most MAX_LIMIT = 3 dB, not 6: most of these files went through that limiter once already, and
     with 6 dB the loudest syllables of short words (“S, M”, “doctor”) came out squashed (review, 15 Dec 2026). The
     limiter may also take back at most MAX_SQUEEZE = 1.5 LU of the loudness the gain added (gain minus the real rise),
     else the gain is lowered. If AAC pushes a peak over -1 dBFS, the limiter is set 1 dB lower once (0.71), then the
     gain is lowered. Lowering stops first at the highest gain that needs no limiter at all. A file that cannot reach
     -16 this way stays a little below it and is listed;
  3. mono AAC .m4a, 44.1 kHz. Downloaded files (audio-remote) at 160 kbps: the file is encoded a second time, and at
     96 kbps that second pass adds noise of its own (signal-to-noise 18–28 dB against the plain gain-changed file), at
     160 kbps much less (34–50 dB; 5 files, 15 Dec 2026 — a number, not a listening test). Files inside the app
     (assets/audio) stay at 96 kbps unless RELEVEL_APP_BITRATE is set: the app must not grow without the user's OK
     (AGENTS rule 16; 160 kbps would add ~1.2 MB for the 82 files of 15 Dec). No trimming and no tempo change.
A file is replaced only if the new version is at least MIN_RISE = 1 LU louder: a smaller rise is hardly heard and does
not pay for a second encode. A replaced file carries the tag comment=relevel-audio and is never processed again
(a second run would stack a second limiter and a third encode on it).

Usage: python3 scripts/relevel-audio.py [--below -18] [--dry] [file.m4a …]
  With no files, every .m4a in assets/audio and audio-remote/<lang>/unit* is measured and those below --below are fixed;
  named files are fixed only if they are below --below too. --dry only lists. Needs ffmpeg. The file is replaced in place
  (a remote file then needs a new REMOTE_AUDIO_BASE commit, docs/YOXLAMA_VE_ISLER.md). Run `--dry` after every voicing batch:
  it lists the quiet files not yet processed (already processed ones are counted apart).
"""
import glob
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP_AUDIO = os.path.join(ROOT, 'assets', 'audio')
TARGET = -16.0
PEAK = -1.0
MAX_LIMIT = float(os.environ.get('RELEVEL_MAX_LIMIT', 3.0))
MAX_SQUEEZE = 1.5
MIN_RISE = 1.0
TAG = 'relevel-audio'
LIMITER = 'alimiter=limit={}:attack=2:release=40:level=0'  # as in process-audio.py (0.79 ≈ -2 dBFS)
# A hard-limited voice can come out of AAC with a peak 1–3 dB higher than the limiter let through (seen 15 Dec 2026); then
# the limiter is set 1 dB lower once before the gain is lowered.
CEILINGS = (0.79, 0.71)
BITRATE = '160k'
APP_BITRATE = os.environ.get('RELEVEL_APP_BITRATE', '96k')


def loudness(path):
    """Integrated loudness (LUFS) and true peak (dBTP) of a file, as ebur128 measures it."""
    def run(loops):
        out = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-nostats', '-stream_loop', str(loops), '-i', path,
                              '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True, check=True).stderr
        summary = out[out.rindex('Summary:'):]
        i = float(re.search(r'I:\s+(-?[\d.]+) LUFS', summary).group(1))
        tp = float(re.search(r'Peak:\s+(-?[\d.]+|-inf) dBFS', summary).group(1).replace('-inf', '-200'))
        return i, tp
    i, tp = run(0)
    if i <= -69.9:  # shorter than one 0.4 s block
        i, _ = run(3)
    return i, tp


def sample_peak(path):
    out = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=sample',
                          '-f', 'null', '-'], capture_output=True, text=True, check=True).stderr
    return float(re.findall(r'Peak:\s+(-?[\d.]+|-inf) dBFS', out)[-1].replace('-inf', '-200'))


def tagged(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format_tags=comment', '-of', 'csv=p=0', path],
                         capture_output=True, text=True, check=True).stdout
    return TAG in out


def duration(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                capture_output=True, text=True, check=True).stdout)


def lower(gain, by, plain):
    """Gain lowered by `by` dB, but first only down to `plain` (no limiter) if it was above it."""
    return max(gain - by, plain) if gain > plain + 0.01 else gain - by


def relevel(path):
    """Returns (loudness before, gain, loudness after) or None when no louder version was made (file unchanged)."""
    loud, peak = loudness(path)
    gain = min(TARGET - loud, PEAK + MAX_LIMIT - peak)
    plain = min(gain, PEAK - 0.1 - peak)  # the highest gain with no limiter at all
    in_app = os.path.dirname(os.path.abspath(path)) == APP_AUDIO
    bitrate = APP_BITRATE if in_app else BITRATE
    # Temporary files next to the target, so the final rename never crosses file systems.
    # A leading dot keeps them out of every *.m4a list if the run is killed.
    fd, tmp = tempfile.mkstemp(prefix='.relevel-', suffix='.m4a', dir=os.path.dirname(os.path.abspath(path)))
    os.close(fd)
    best = tmp + '.ok.m4a'
    try:
        # The limiter takes a little loudness away, so the gain is raised once more by what is missing (within MAX_LIMIT);
        # a peak that AAC pushes over -1 dBFS lowers it again. The loudest version whose peak is within -1 dBFS is kept.
        kept = None
        ceiling = 0
        lowered = False
        for _ in range(6):
            chain = f'volume={gain:.2f}dB' + (f',{LIMITER.format(CEILINGS[ceiling])}' if peak + gain > PEAK else '')
            subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-v', 'error', '-y', '-i', path, '-af', chain, '-ac', '1',
                            '-ar', '44100', '-c:a', 'aac', '-b:a', bitrate, '-metadata', f'comment={TAG}',
                            '-movflags', '+faststart', tmp], check=True)
            out = sample_peak(tmp)
            if out > PEAK:
                if peak + gain > PEAK and ceiling + 1 < len(CEILINGS):
                    ceiling += 1
                    continue
                gain = lower(gain, out - PEAK + 0.2, plain)
                lowered = True
                continue
            now = loudness(tmp)[0]
            # Loudness the limiter took back. Above MAX_SQUEEZE it works on most of the word, not on a short peak, so
            # the gain is lowered instead (“S, M”: 3.6 dB of gain bought only 0.5 LU).
            if gain - (now - loud) > MAX_SQUEEZE and peak + gain > PEAK:
                gain = lower(gain, gain - (now - loud) - MAX_SQUEEZE + 0.1, plain)
                lowered = True
                continue
            if kept is None or now > kept[1]:
                os.replace(tmp, best)
                kept = (gain, now)
            if now >= TARGET - 0.3 or lowered or peak + gain - PEAK >= MAX_LIMIT - 0.05:
                break
            gain = min(gain + TARGET - now, PEAK + MAX_LIMIT - peak)
        if kept is None or kept[1] < loud + MIN_RISE:
            return None
        before, after = duration(path), duration(best)
        if abs(after - before) > 0.05:
            raise RuntimeError(f'{path}: length changed {before:.3f} → {after:.3f} s')
        os.replace(best, path)
    finally:
        for f in (tmp, best):
            if os.path.exists(f):
                os.remove(f)
    return loud, kept[0], kept[1]


def main():
    args = sys.argv[1:]
    below = -18.0
    if '--below' in args:
        i = args.index('--below')
        if i + 1 >= len(args):
            sys.exit('--below needs a number, e.g. --below -18')
        below = float(args[i + 1])
        del args[i:i + 2]
    dry = '--dry' in args
    files = [a for a in args if not a.startswith('--')] or sorted(
        glob.glob(os.path.join(APP_AUDIO, '*.m4a')) + glob.glob(os.path.join(ROOT, 'audio-remote', '*', 'unit*', '*.m4a')))
    files = [(f, loudness(f)[0]) for f in files]
    files = [(f, i) for f, i in files if i < below]
    done_before = [f for f, _ in files if tagged(f)]
    files = [(f, i) for f, i in files if f not in done_before]
    print(f'{len(files)} fayl {below} LUFS-dən sakitdir{" (yalnız siyahı)" if dry else ""}'
          + (f'; {len(done_before)} fayl artıq bu skriptdən keçib, toxunulmur' if done_before else ''))
    short = []
    for f, i in files:
        name = os.path.relpath(f, ROOT)
        if dry:
            print(f'{name}  {i:.1f} LUFS')
            continue
        done = relevel(f)
        if done is None:
            print(f'{name}  {i:.1f} LUFS — dəyişmədi ({MIN_RISE} LU ucalmadı)', flush=True)
            continue
        loud, gain, after = done
        # How much of the gain the limiter took back: gain minus what the loudness really rose.
        squeeze = gain - (after - loud)
        print(f'{name}  {loud:.1f} → {after:.1f} LUFS (səs {gain:+.1f} dB, limiter {squeeze:.1f} dB)', flush=True)
        if after < TARGET - 0.5:
            short.append(f'{name} ({after:.1f})')
    if short:
        print(f'-16-ya tam çatmayan ({len(short)}), pik səbəbindən: ' + ', '.join(short))


if __name__ == '__main__':
    main()
