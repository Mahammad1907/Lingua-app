"""Mouth timelines for every recording of İlora (girl), Lamir (boy) and Tessa (friend) → src/data/lipSync.ts.
Also the few lines a pictured stranger says on a V2 screen (scripts/lib/lipsync-scene.json, 17 Dec 2026).

16 Dec 2026 (docs/ekran-v2/vizual/agiz/PLAN.md): the talking face (src/components/design/TalkingFace.tsx) opens and
closes the drawn mouth with the voice. The analysis runs here, once, on the computer (scripts/lipsync.py: ffmpeg +
numpy), never on the phone; the app gets only short text like "X1B3O2A4…" (letter = mouth shape, number = how many
40 ms steps) — about 60 bytes a line, so the app does not grow (AGENTS 16).
Sources: src/data/audioFiles.ts (inside the app) and src/data/remoteAudioFiles.ts (Bölmə 5+, audio-remote/en).
Run after every voicing batch (build-audio-manifest.cjs); check-lipsync.cjs turns red when a recording has no timeline.
Usage: python3 scripts/build-lipsync.py
"""
import os, re, sys
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import lipsync as L

ROLES = ('girl', 'boy', 'friend')
SCENE_ROLES = ('strangerF', 'strangerM', 'strangerM2')
import json as _json
SCENE = {r: set(v) for r, v in _json.load(open(os.path.join(ROOT, 'scripts/lib/lipsync-scene.json'), encoding='utf8')).items() if r in SCENE_ROLES}
KEY = re.compile(r'^  ("(?:[^"\\]|\\.)*"): \{(.*)\},$')


def entries():
    """(text key as written in the TS file, role, audio path) for every character recording."""
    out = []
    for name, pat, base in (('audioFiles.ts', r"(\w+): require\('\.\./\.\./(assets/audio/[^']+)'\)", ''),
                            ('remoteAudioFiles.ts', r"(\w+): '([^']+)'", 'audio-remote/en/')):
        for line in open(os.path.join(ROOT, 'src/data', name), encoding='utf8'):
            m = KEY.match(line)
            if not m:
                continue
            for role, path in re.findall(pat, m.group(2)):
                if role in ROLES or text_of(m.group(1)) in SCENE.get(role, ()):
                    out.append((m.group(1), role, os.path.join(ROOT, base + path + ('' if path.endswith('.m4a') else '.m4a'))))
    return out


def text_of(key):
    import json
    return json.loads(key)


def main():
    items = entries()
    missing = [p for _, _, p in items if not os.path.exists(p)]
    if missing:
        print('missing audio:', *missing[:10], sep='\n  '); sys.exit(1)
    with ThreadPoolExecutor(max_workers=os.cpu_count() or 4) as ex:
        lines = list(ex.map(lambda it: L.timeline(it[2], text_of(it[0])), items))
    table = {}
    for (key, role, _), tl in zip(items, lines):
        table.setdefault(key, {})[role] = tl
    out = ['// Made by scripts/build-lipsync.py from the recordings of İlora (girl), Lamir (boy) and Tessa (friend) — do not edit by hand.',
           '// Text (audioKey) → voice → mouth timeline: a shape letter and how many 40 ms steps it lasts (scripts/lipsync.py).',
           '// X closed, B slightly open, A wide open, E wide (i), O round, F f/v. Used by src/components/design/TalkingFace.tsx.',
           '// strangerF / strangerM / strangerM2: only the lines a pictured stranger says on a V2 screen (scripts/lib/lipsync-scene.json).',
           "export type LipRole = 'girl' | 'boy' | 'friend' | 'strangerF' | 'strangerM' | 'strangerM2';", '',
           'export const LIP_SYNC: Record<string, Partial<Record<LipRole, string>>> = {']
    for key in sorted(table):
        out.append(f"  {key}: {{ " + ', '.join(f"{r}: '{table[key][r]}'" for r in ROLES + SCENE_ROLES if r in table[key]) + ' },')
    out.append('};')
    path = os.path.join(ROOT, 'src/data/lipSync.ts')
    open(path, 'w', encoding='utf8').write('\n'.join(out) + '\n')
    print(f'{len(items)} recordings, {len(table)} lines → {os.path.relpath(path, ROOT)} ({os.path.getsize(path) // 1024} KB)')


if __name__ == '__main__':
    main()
