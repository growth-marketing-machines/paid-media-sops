"""Builds tools/creative-map.html, one file that works offline. Run from anywhere: python3 tools/src/build.py"""
import json, pathlib
src = pathlib.Path(__file__).resolve().parent
sketches = {p.stem: p.read_text().strip() for p in sorted((src.parent / 'formats').glob('*.svg'))}
formats = json.loads((src.parent / 'formats.json').read_text())
assert set(formats) == set(sketches), set(formats) ^ set(sketches)
page = (src / 'creative-map.src.html').read_text()
for mark, body in (('/*CORE*/', (src / 'core.js').read_text()), ('/*SKETCHES*/{}', json.dumps(sketches, ensure_ascii=False).replace('</', '<\\/')),
                   ('/*FORMATS*/{}', json.dumps({k: {'type': v['type']} for k, v in formats.items()}))):
    assert page.count(mark) == 1, mark
    page = page.replace(mark, body)
(src.parent / 'creative-map.html').write_text(page)
print(len(sketches), 'sketches,', round(len(page) / 1024), 'KB')

# The gallery in SOP 22 comes from the same data, so the two never drift apart.
sop = src.parent.parent / 'sops' / '22-format-library.md'
start, end = '<!-- FORMATS:START (made by tools/src/build.py from tools/formats.json) -->', '<!-- FORMATS:END -->'
text, out, groups = sop.read_text(), [], {}
for code, f in formats.items():
    groups.setdefault(f['group'], []).append((code, f))
for group, items in groups.items():
    out.append(f'### {group}\n\n| Sketch | Format | What it is and why it works |\n|---|---|---|')
    for code, f in items:
        stage = 'any stage' if len(f['stages']) == 3 else ' or '.join(f['stages'])
        note = f"<br><br>**Careful:** {f['careful']}" if f['careful'] else ''
        out.append(f"| <img src=\"../tools/formats/{code}.svg\" width=\"150\" alt=\"{f['name']} sketch\"> | **{f['name']}**<br>`{code}`<br>{f['type']}, {stage} | {f['what']}<br><br>**Why it stops people:** {f['why']}{note} |")
    out.append('')
assert text.count(start) == text.count(end) == 1
sop.write_text(text[:text.index(start)] + start + '\n\n' + '\n'.join(out) + '\n' + text[text.index(end):])
print(len(formats), 'formats written to SOP 22')
