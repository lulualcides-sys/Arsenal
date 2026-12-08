"""Busca uma trilha CC0 no Openverse (domínio público: sem atribuição obrigatória, uso comercial livre)."""
import json
import sys
import urllib.parse
import urllib.request

OUT = sys.argv[1] if len(sys.argv) > 1 else 'music'
QUERIES = ['epic electronic', 'energetic game music', 'action dubstep', 'upbeat chiptune', 'electronic trailer']
HEAD = {'User-Agent': 'arsenal-promo-builder/1.0'}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=HEAD), timeout=40) as r:
        return r.read()


for q in QUERIES:
    params = urllib.parse.urlencode({'q': q, 'license': 'cc0', 'page_size': 30})
    data = json.loads(get('https://api.openverse.org/v1/audio/?' + params))
    for item in data.get('results', []):
        dur = (item.get('duration') or 0) / 1000
        url = item.get('url') or ''
        if item.get('license') != 'cc0' or not (40 <= dur <= 300):
            continue
        if not url.lower().split('?')[0].endswith(('.mp3', '.ogg', '.wav', '.flac')):
            continue
        try:
            audio = get(url)
        except Exception as exc:  # noqa: BLE001
            print('falhou', url, exc)
            continue
        if len(audio) < 200_000:
            continue
        ext = url.lower().split('?')[0].rsplit('.', 1)[1]
        with open(f'{OUT}/track.{ext}', 'wb') as f:
            f.write(audio)
        meta = {k: item.get(k) for k in ('title', 'creator', 'license', 'license_url', 'foreign_landing_url', 'url', 'provider', 'duration')}
        meta['query'] = q
        with open(f'{OUT}/track.json', 'w') as f:
            json.dump(meta, f, ensure_ascii=False, indent=1)
        print('TRILHA', json.dumps(meta, ensure_ascii=False))
        sys.exit(0)
print('Nenhuma trilha CC0 adequada encontrada')
sys.exit(1)
