#!/usr/bin/env python3
"""Construeix l'eina de Pablo (2n de Primària).

Estructura de src/:
  00-head.html      títol, estils i esquelet de la pàgina
  fonts.css         fonts Andika i Fredoka incrustades
  10-core.js        nucli: motors d'exercicis, inici, progrés
  2N-*.js           un fitxer per tema o examen (TEMES.push({...})), en ordre
Per a afegir un tema: crea src/22-nom.js copiant l'estructura de 21-t2-animals.js.

Genera pablo/index.html (pàgina completa, sense connexions externes).
Argument opcional: ruta on escriure la versió fragment per a l'artifact de Claude.
"""
import sys, pathlib
here = pathlib.Path(__file__).resolve().parent
src = here / 'src'
head = (src / '00-head.html').read_text(encoding='utf-8').replace('/*@@FONTS@@*/', (src / 'fonts.css').read_text(encoding='utf-8'))
js = [src / '10-core.js'] + sorted(src.glob('2[0-9]-*.js'))
boot = "\n/* ---- arrencada ---- */\ntry{findVoice();speechSynthesis.onvoiceschanged=()=>{findVoice();if(screen==='home')renderHome()}}catch(e){}\nlet _t=null;try{_t=localStorage.getItem(KEY_TEMA)}catch(e){}\nsetTema(_t);renderHome();\n"
script = '<script>\n' + '\n'.join(p.read_text(encoding='utf-8') for p in js) + boot + '</script>\n'
frag = head + '\n' + script
full = ('<!doctype html>\n<html lang="ca">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '</head>\n<body>\n' + frag + '</body>\n</html>\n')
(here / 'index.html').write_text(full, encoding='utf-8')
print('index.html', len(full), '·', ', '.join(p.name for p in js))
if len(sys.argv) > 1:
    pathlib.Path(sys.argv[1]).write_text(frag, encoding='utf-8')
    print(sys.argv[1], len(frag))
