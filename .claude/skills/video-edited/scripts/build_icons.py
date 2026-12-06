#!/usr/bin/env python3
"""Build icons.js for a project from the lucide icon names used in index.html (data-i="name").

usage: python3 build_icons.py <project_dir>
Downloads lucide-static@0.460.0 via `npm pack` (npm registry is reachable) into ~/.cache/bqalam-video/.
"""
import json, os, re, subprocess, sys, tarfile, pathlib
proj = pathlib.Path(sys.argv[1]).resolve()
cache = pathlib.Path.home() / '.cache' / 'bqalam-video'
pkg = cache / 'package' / 'icons'
if not pkg.exists():
    cache.mkdir(parents=True, exist_ok=True)
    subprocess.run(['npm', 'pack', 'lucide-static@0.460.0', '--silent'], cwd=cache, check=True)
    with tarfile.open(next(cache.glob('lucide-static-*.tgz'))) as t:
        t.extractall(cache, filter='data')
names = set()
for f in proj.glob('*.html'):
    names |= set(re.findall(r'data-i="([\w-]+)"', f.read_text(encoding='utf-8')))
icons, missing = {}, []
for n in sorted(names):
    p = pkg / f'{n}.svg'
    if not p.exists():
        missing.append(n); continue
    body = re.sub(r'^.*?<svg[^>]*>|</svg>\s*$', '', p.read_text(), flags=re.S).strip()
    icons[n] = f'<svg class="ic" viewBox="0 0 24 24">{body}</svg>'
(proj / 'icons.js').write_text('const ICONS=' + json.dumps(icons, ensure_ascii=False) + ';\n', encoding='utf-8')
print(f'icons.js: {len(icons)} icons', '| MISSING (pick other names from lucide.dev):' if missing else '', ' '.join(missing))
sys.exit(1 if missing else 0)
