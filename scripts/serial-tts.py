"""Audio-Serial: Chirp 3 HD lines for an episode (7 Dec 2026).

Writes <work dir>/<ep dir>/<md5('who|text|rate')[:10]>.wav for every line the build script (scripts/serial-hisse-NN.py)
uses — the same file names it looks for. <ep dir> is ep1b for episode 1, epN after that. Needs the network secret for texttospeech.googleapis.com
(the proxy adds the x-goog-api-key header; never put a key here).

Usage: python3 scripts/serial-tts.py <work dir> [episode, default 1]
Then get the Wikimedia files listed in audio/serial/README.md into <work dir>/sfx/src/ (spaces → _)
and run: python3 scripts/serial-hisse-NN.py <work dir>
"""
import base64, hashlib, json, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Voices as in src/config/voices.ts (cloudVoice): Bili, İlora, Lamir, Tessa (F); K = one-off man (strangerM), S = one-off woman (strangerF).
V = {'M': 'en-US-Chirp3-HD-Achird', 'G': 'en-US-Chirp3-HD-Laomedeia', 'B': 'en-US-Chirp3-HD-Iapetus', 'K': 'en-US-Chirp3-HD-Alnilam', 'S': 'en-US-Chirp3-HD-Gacrux', 'F': 'en-US-Chirp3-HD-Kore'}
EP = int(sys.argv[2]) if len(sys.argv) > 2 else 1

def lines():
    """Every line('who','text'[,rate]) and L('who','text','az'[,rate]) call in the build script, and Bili's
    count([...]) words (rate 0.9)."""
    src = open(os.path.join(ROOT, 'scripts', f'serial-hisse-{EP:02d}.py'), encoding='utf-8').read()
    q = r'''("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')'''
    out = set()
    for m in re.finditer(r"\bline\('(\w)',\s*" + q + r"(?:,\s*([\d.]+))?\)", src):
        out.add((m.group(1), eval(m.group(2)), float(m.group(3) or 1.0)))
    for m in re.finditer(r"\bL\('(\w)',\s*" + q + r",\s*" + q + r"(?:,\s*([\d.]+))?", src):
        out.add((m.group(1), eval(m.group(2)), float(m.group(4) or 1.0)))
    for m in re.finditer(r"\bcount\(\[([^\]]*)\]", src):
        for w in re.finditer(q, m.group(1)):
            out.add(('M', eval(w.group(1)), 0.9))
    return sorted(out)

def main():
    d = os.path.join(sys.argv[1], 'ep1b' if EP == 1 else f'ep{EP}'); os.makedirs(d, exist_ok=True)
    for who, text, rate in lines():
        r = 1.0 if rate == 1.0 else rate
        key = hashlib.md5(f'{who}|{text}|{r}'.encode()).hexdigest()[:10]
        fn = os.path.join(d, key + '.wav')
        if os.path.exists(fn):
            continue
        body = {'input': {'text': text}, 'voice': {'languageCode': 'en-US', 'name': V[who]},
                'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': 24000, 'speakingRate': r}}
        req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize',
                                     data=json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
        open(fn, 'wb').write(base64.b64decode(json.load(urllib.request.urlopen(req))['audioContent']))
        print(who, text)

if __name__ == '__main__':
    main()
