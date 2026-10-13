"""Converteix coneixement.html (versió artifact) en index.html autònom per a GitHub Pages."""
import re, sys
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
t = open('vendor/three.min.js', encoding='utf-8').read()
o = open('vendor/OrbitControls.js', encoding='utf-8').read()
s = re.sub(r'<script src="https://cdn\.jsdelivr\.net/npm/three@[^"]+/build/three\.min\.js"></script>', lambda m: '<script>' + t + '</script>', s)
s = re.sub(r'<script src="https://cdn\.jsdelivr\.net/npm/three@[^"]+/OrbitControls\.js"></script>', lambda m: '<script>' + o + '</script>', s)
s = re.sub(r'<link rel="preconnect"[^>]*>\n?', '', s)
s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>\n?', '', s)
title = re.search(r'<title>.*?</title>', s).group(0)
s = s.replace(title, '', 1)
assert not re.search(r'(?:src|href)="https?://', s), 'queda alguna referència externa'
head = '<!doctype html>\n<html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + title + '</head><body>\n'
open(out, 'w', encoding='utf-8').write(head + s + '\n</body></html>\n')
print('escrit', out, len(head + s), 'bytes')
