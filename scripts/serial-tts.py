"""Audio-Serial: Chirp 3 HD lines for an episode (7 Dec 2026).

Writes <work dir>/ep1b/<md5('who|text|rate')[:10]>.wav for every line the build script (scripts/serial-hisse-01.py)
uses — the same file names it looks for. Needs the network secret for texttospeech.googleapis.com
(the proxy adds the x-goog-api-key header; never put a key here).

Usage: python3 scripts/serial-tts.py <work dir>
Then get the Wikimedia files listed in audio/serial/README.md into <work dir>/sfx/src/ (spaces → _)
and run: python3 scripts/serial-hisse-01.py <work dir>
"""
import base64, hashlib, json, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = {'M': 'en-US-Chirp3-HD-Achird', 'G': 'en-US-Chirp3-HD-Laomedeia', 'K': 'en-US-Chirp3-HD-Alnilam'}

def lines():
    """Every line('who','text'[,rate]) and L('who','text','az'[,rate]) call in the build script."""
    src = open(os.path.join(ROOT, 'scripts', 'serial-hisse-01.py'), encoding='utf-8').read()
    q = r'''("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')'''
    out = set()
    for m in re.finditer(r"\bline\('(\w)',\s*" + q + r"(?:,\s*([\d.]+))?\)", src):
        out.add((m.group(1), eval(m.group(2)), float(m.group(3) or 1.0)))
    for m in re.finditer(r"\bL\('(\w)',\s*" + q + r",\s*" + q + r"(?:,\s*([\d.]+))?", src):
        out.add((m.group(1), eval(m.group(2)), float(m.group(4) or 1.0)))
    return sorted(out)

def main():
    d = os.path.join(sys.argv[1], 'ep1b'); os.makedirs(d, exist_ok=True)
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
