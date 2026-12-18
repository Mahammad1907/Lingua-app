#!/usr/bin/env python3
"""Lesson audio with Google Cloud Text-to-Speech, Chirp 3 HD (6 Dec 2026, docs/SESLENDIRME.md).

Reads audio/audio_manifest.json (every lesson line with its role) and the voices chosen by ear in
src/config/voices.ts (`cloudVoice`, e.g. Achird → en-US-Chirp3-HD-Achird), and writes <work>/wav/<id>.wav.
scripts/process-audio.py then makes assets/audio/<id>.m4a (trim, -16 LUFS, AAC) — the app is unchanged.

  python3 scripts/tts-generate.py <work> --dry-run          count characters per role and the cost; sends nothing
  python3 scripts/tts-generate.py <work> --test 10          only the first 10 lines (a mix of roles)
  python3 scripts/tts-generate.py <work> --only id1,id2     only these lines
  python3 scripts/tts-generate.py <work>                    all lines
  options: --verify (Whisper check of every new line, needs faster-whisper), --force (make again)

Resume / skip: a line whose wav exists and whose text, voice and speed are unchanged is never sent again
(<work>/wav/<id>.json keeps what it was made from), so a stopped run costs nothing to restart.
The API key: in a Claude cloud session the network proxy adds it; elsewhere set GOOGLE_TTS_API_KEY.
The key never goes into the repository.
"""
import base64
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'https://texttospeech.googleapis.com/v1/text:synthesize'
SR = 24000
# Speed per role, Chirp's own speakingRate (no rubberband: process-audio.py runs with AUDIO_TEMPO=1).
# Start values (6 Dec 2026) — the user checks them by ear; A1 learners need a calm pace.
RATE = {'mascot': 0.95, 'girl': 0.92, 'boy': 0.92, 'friend': 0.90, 'narrator': 0.95, 'strangerF': 0.93, 'strangerM': 0.92, 'strangerM2': 0.92}
FREE_PER_MONTH = 1_000_000  # Chirp 3 HD free characters a month (Google's price page — check before a big run)
PRICE_PER_MILLION = 30.0    # USD after the free part (check the price page)


def cloud_voices():
    text = open(os.path.join(ROOT, 'src', 'config', 'voices.ts'), encoding='utf-8').read()
    found = dict(re.findall(r"\n  (\w+): \{\n.*?cloudVoice: '([^']*)'", text, re.S))
    return {role: f'en-US-Chirp3-HD-{name}' for role, name in found.items() if name}


def spoken(entry):
    return entry.get('say') or entry['text']


def synthesize(text, voice, rate):
    body = {'input': {'text': text}, 'voice': {'languageCode': 'en-US', 'name': voice},
            'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': SR, 'speakingRate': rate}}
    headers = {'Content-Type': 'application/json'}
    if os.environ.get('GOOGLE_TTS_API_KEY'):
        headers['x-goog-api-key'] = os.environ['GOOGLE_TTS_API_KEY']
    for attempt in range(5):
        try:
            req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers=headers)
            return base64.b64decode(json.load(urllib.request.urlopen(req, timeout=60))['audioContent'])
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503) and attempt < 4:
                time.sleep(5 * (attempt + 1)); continue
            raise RuntimeError(f'HTTP {e.code}: {e.read().decode()[:300]}')


DIGITS = 'zero one two three four five six seven eight nine'.split()


def norm(s):
    s = s.lower().replace('’', "'")
    s = re.sub(r'\d', lambda m: ' ' + DIGITS[int(m.group(0))] + ' ', s)
    s = re.sub(r"[^a-z0-9' ]+", ' ', s)
    return ' '.join(s.split())


def main():
    args = sys.argv[1:]
    if not args or args[0].startswith('-'):
        print(__doc__); sys.exit(1)
    work = args[0]
    manifest = json.load(open(os.path.join(ROOT, 'audio', 'audio_manifest.json'), encoding='utf-8'))
    entries = manifest['entries']
    voices = cloud_voices()
    if '--only' in args:
        only = set(args[args.index('--only') + 1].split(','))
        entries = [e for e in entries if e['id'] in only]
    if '--test' in args:
        n = int(args[args.index('--test') + 1])
        by_role = {}
        for e in entries:
            by_role.setdefault(e['role'], []).append(e)
        picked, i = [], 0
        while len(picked) < n and any(i < len(v) for v in by_role.values()):
            picked += [v[i] for v in by_role.values() if i < len(v)][: n - len(picked)]
            i += 1
        entries = picked

    missing = sorted({e['role'] for e in entries if e['role'] not in voices})
    chars = {}
    for e in entries:
        chars[e['role']] = chars.get(e['role'], 0) + len(spoken(e))
    total = sum(chars.values())
    print(f'sətir: {len(entries)}, simvol: {total}')
    for role, n in sorted(chars.items()):
        print(f'  {role:10s} {n:7d}  {voices.get(role, "— səs seçilməyib —")}')
    paid = max(0, total - FREE_PER_MONTH)
    print(f'pulsuz aylıq limitin {total / FREE_PER_MONTH:.1%}-i; limitdən artıq hissə ~${paid / 1e6 * PRICE_PER_MILLION:.2f} (qiymət saytda yoxlanmalı)')
    if '--dry-run' in args:
        return
    if missing:
        print('səs seçilməyib (voices.ts cloudVoice):', ', '.join(missing), '— bu rolların sətirləri buraxılır')

    os.makedirs(os.path.join(work, 'wav'), exist_ok=True)
    json.dump({**manifest, 'entries': entries}, open(os.path.join(work, 'audio_manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    made, skipped, failed = [], 0, []
    for k, e in enumerate(entries, 1):
        if e['role'] not in voices:
            continue
        wav = os.path.join(work, 'wav', e['id'] + '.wav')
        meta_path = wav[:-4] + '.json'
        meta = {'text': spoken(e), 'voice': voices[e['role']], 'rate': RATE[e['role']]}
        if '--force' not in args and os.path.exists(wav) and os.path.exists(meta_path) and json.load(open(meta_path)) == meta:
            skipped += 1; continue
        try:
            open(wav, 'wb').write(synthesize(meta['text'], meta['voice'], meta['rate']))
            json.dump(meta, open(meta_path, 'w'))
            made.append(e)
        except RuntimeError as err:
            failed.append((e['id'], str(err)))
        if k % 50 == 0:
            print(f'  {k}/{len(entries)}', flush=True)
    print(f'yaradıldı: {len(made)}, əvvəlcədən var idi (buraxıldı): {skipped}, alınmadı: {len(failed)}')
    for i, err in failed[:10]:
        print('  ✗', i, err)

    if '--verify' in args and made:
        import numpy as np
        from faster_whisper import WhisperModel
        model = WhisperModel('base.en', device='cpu', compute_type='int8')
        bad = []
        for e in made:
            raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', os.path.join(work, 'wav', e['id'] + '.wav'),
                                  '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
            segs, _ = model.transcribe(np.frombuffer(raw, np.int16).astype(np.float32) / 32768, beam_size=1)
            heard = ' '.join(s.text for s in segs)
            if norm(heard) != norm(spoken(e)):
                bad.append({'id': e['id'], 'role': e['role'], 'text': spoken(e), 'heard': heard.strip()})
        json.dump(bad, open(os.path.join(work, 'verify.json'), 'w'), ensure_ascii=False, indent=1)
        print(f'Whisper: {len(made) - len(bad)} eyni, {len(bad)} fərqli (adlar, rəqəmlər çox vaxt yazılış fərqidir) → verify.json')


if __name__ == '__main__':
    main()
