#!/bin/bash
# Construeix coneixement.html a partir de src/
cd "$(dirname "$0")"
OUT=coneixement.html
{
  cat src/10-head.html
  cat src/20-body.html
  echo '<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js"></script>'
  echo '<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js"></script>'
  echo '<script>'
  for f in src/25-core.js src/2[6-9]-*.js src/3*-data-*.js src/35-svg.js src/40-app.js src/50-lab.js; do echo "/* ---- $(basename $f) ---- */"; cat "$f"; echo; done
  echo '</script>'
} > $OUT
wc -c $OUT
# Versió per a GitHub Pages: tot inclòs (Three.js dins), sense cap connexió externa
python3 tools/offline.py coneixement.html index.html
