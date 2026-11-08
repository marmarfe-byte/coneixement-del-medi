#!/usr/bin/env python3
"""Construeix l'eina de Pablo (2n, Tema 1).
- pablo/index.html  -> pàgina completa per a GitHub Pages (tot dins, sense connexions externes)
- argument opcional: ruta on escriure la versió fragment per a l'artifact de Claude
"""
import sys, pathlib
here = pathlib.Path(__file__).resolve().parent
app = (here / 'src' / 'app.html').read_text(encoding='utf-8')
fonts = (here / 'src' / 'fonts.css').read_text(encoding='utf-8')
frag = app.replace('/*@@FONTS@@*/', fonts)
full = ('<!doctype html>\n<html lang="ca">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '</head>\n<body>\n' + frag + '\n</body>\n</html>\n')
(here / 'index.html').write_text(full, encoding='utf-8')
print('index.html', len(full))
if len(sys.argv) > 1:
    pathlib.Path(sys.argv[1]).write_text(frag, encoding='utf-8')
    print(sys.argv[1], len(frag))
