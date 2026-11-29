/* ==========================================================
   DIAGRAMES SVG (resum i exercicis d'etiquetar)
   ========================================================== */
function hotspots(punts, state) {
  return punts.map((p, i) => { const lx = p[3] ?? p[0], ly = p[4] ?? p[1], ld = p[3] != null;
    return `<g class="hs ${state ? state(i) : ''}" data-i="${i}" role="button" tabindex="0" aria-label="Punt ${i + 1}">
    ${ld ? `<line x1="${p[0]}" y1="${p[1]}" x2="${lx}" y2="${ly}" style="stroke:var(--ink);stroke-width:1.5"/><circle cx="${p[0]}" cy="${p[1]}" r="3.5" style="fill:var(--ink);stroke:none"/>` : ''}
    <circle cx="${lx}" cy="${ly}" r="15"/><text x="${lx}" y="${ly + 1}">${i + 1}</text></g>`; }).join('');
}
function leader(x1, y1, x2, y2, tx, ty, txt, anchor = 'middle') {
  return `<line class="lbl-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><circle cx="${x2}" cy="${y2}" r="2.6" style="fill:var(--ink)"/><text x="${tx}" y="${ty}" text-anchor="${anchor}" font-weight="700">${txt}</text>`;
}

const SVG = {
  ull(o = {}) {
    const rays = o.labels ? `<g stroke="#E9A824" stroke-width="2" stroke-dasharray="5 4" fill="none" opacity=".9">
      <path d="M8 96 L127 122 L150 124 L296 150"/><path d="M8 164 L127 138 L150 136 L296 110"/></g>` : '';
    const lab = o.labels ? leader(60, 40, 126, 128, 52, 30, 'pupil·la') + leader(70, 228, 150, 150, 64, 242, 'cristal·lí')
      + leader(318, 30, 282, 80, 330, 24, 'retina') + leader(346, 210, 350, 140, 346, 226, 'nervi òptic') : '';
    return `<svg class="dg" viewBox="0 0 400 260" role="img" aria-label="Secció de l'ull">
      <path d="M296 112 L394 102 L394 158 L296 148Z" fill="#F2CF6B" stroke="#C9A43F" stroke-width="1.5"/>
      <circle cx="210" cy="130" r="95" fill="#FFFFFF" stroke="#AAB8B3" stroke-width="2"/>
      <circle cx="210" cy="130" r="86" fill="#FDEFE3"/>
      <path d="M167 55.5 A86 86 0 1 1 167 204.5" fill="none" stroke="#DD5444" stroke-width="7"/>
      <path d="M134 80 Q96 130 134 180" fill="#CFEAF7" stroke="#7FB8D4" stroke-width="2"/>
      <path d="M128 86 L128 113 M128 147 L128 174" stroke="#7A5332" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="150" cy="130" rx="13" ry="33" fill="#BFE3F5" stroke="#5E9FBF" stroke-width="2"/>
      ${rays}${lab}${o.hs ? hotspots(o.hs, o.state) : ''}</svg>`;
  },
  spiral(cx, cy, r0, turns, start = Math.PI) {
    let d = ''; const n = 90;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = start + t * turns * 2 * Math.PI, r = r0 * (1 - t * .78);
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
    }
    return d;
  },
  orella(o = {}) {
    const sp = SVG.spiral(312, 150, 34, 2.4);
    const lab = o.labels ? leader(40, 238, 50, 205, 40, 252, 'orella') + leader(140, 192, 140, 145, 140, 206, 'conducte auditiu')
      + leader(195, 38, 203, 108, 190, 30, 'timpà') + leader(262, 66, 234, 110, 268, 58, 'cadena d\'ossets')
      + leader(330, 214, 318, 186, 336, 228, 'caragol') + leader(392, 98, 392, 120, 414, 90, 'nervi auditiu', 'end') : '';
    return `<svg class="dg" viewBox="0 0 420 260" role="img" aria-label="Secció de l'orella">
      <path d="M118 0 H420 V260 H118 Z" style="fill:var(--body);opacity:.55"/>
      <path d="M62 36 C18 56 12 150 42 202 C58 228 92 228 97 200 C102 174 80 166 86 140 C92 116 112 100 106 68 C100 42 86 28 62 36 Z" fill="#F1C3A2" stroke="#C98F6E" stroke-width="2"/>
      <path d="M86 120 C120 116 160 118 200 118 L200 142 C160 142 120 146 86 148 Z" fill="#E7A88A" stroke="#C98F6E" stroke-width="1.5"/>
      <ellipse cx="203" cy="130" rx="4.5" ry="24" fill="#D46A5E"/>
      <g fill="#F5EBDD" stroke="#A88F72" stroke-width="1.5"><path d="M207 112 L222 106 L227 120 L213 127 Z"/><path d="M227 106 L241 104 L246 119 L233 128 Z"/><path d="M246 120 Q257 104 268 124 Q257 133 247 128 Z"/></g>
      <g fill="none" stroke="#C59BD9" stroke-width="6"><ellipse cx="292" cy="96" rx="16" ry="22"/><ellipse cx="318" cy="92" rx="20" ry="13"/><ellipse cx="300" cy="112" rx="24" ry="9"/></g>
      <path d="M268 124 L280 146" stroke="#C59BD9" stroke-width="10" stroke-linecap="round"/>
      <path d="${sp}" fill="none" stroke="#C59BD9" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${sp}" fill="none" stroke="#9A6DB0" stroke-width="2"/>
      <path d="M338 142 C360 132 382 124 414 118" stroke="#E9C35A" stroke-width="12" stroke-linecap="round" fill="none"/>
      ${lab}${o.hs ? hotspots(o.hs, o.state) : ''}</svg>`;
  },
  cos(o = {}) {
    const b = 'class="bodyfill"';
    return `<svg class="dg" viewBox="0 0 300 520" role="img" aria-label="Cos humà de front">
      <g stroke-linecap="round" stroke-linejoin="round">
        <path d="M88 135 L68 225 L52 318" style="fill:none;stroke:var(--body-line);stroke-width:37"/>
        <path d="M212 135 L232 225 L248 318" style="fill:none;stroke:var(--body-line);stroke-width:37"/>
        <path d="M88 135 L68 225 L52 318" style="fill:none;stroke:var(--body);stroke-width:34"/>
        <path d="M212 135 L232 225 L248 318" style="fill:none;stroke:var(--body);stroke-width:34"/>
        <path d="M126 300 L121 410 L118 498" style="fill:none;stroke:var(--body-line);stroke-width:47"/>
        <path d="M174 300 L179 410 L182 498" style="fill:none;stroke:var(--body-line);stroke-width:47"/>
        <path d="M126 300 L121 410 L118 498" style="fill:none;stroke:var(--body);stroke-width:44"/>
        <path d="M174 300 L179 410 L182 498" style="fill:none;stroke:var(--body);stroke-width:44"/>
      </g>
      <path ${b} d="M95 118 Q150 104 205 118 L216 140 L196 268 L204 306 L96 306 L104 268 L84 140 Z"/>
      <rect ${b} x="137" y="86" width="26" height="30" rx="8"/>
      <ellipse ${b} cx="150" cy="54" rx="32" ry="40"/>
      <circle ${b} cx="49" cy="336" r="15"/><circle ${b} cx="251" cy="336" r="15"/>
      <ellipse ${b} cx="112" cy="508" rx="22" ry="9"/><ellipse ${b} cx="188" cy="508" rx="22" ry="9"/>
      <g style="fill:none;stroke:var(--body-line);stroke-width:1.6;opacity:.9">
        <path d="M112 150 Q150 166 188 150M110 168 Q150 184 190 168M110 186 Q150 200 190 186"/>
        <path d="M150 128 V290" stroke-dasharray="4 5"/>
        <path d="M135 210 H165M135 232 H165M135 254 H165"/>
        <circle cx="121" cy="410" r="9"/><circle cx="179" cy="410" r="9"/>
      </g>
      ${o.hs ? hotspots(o.hs, o.state) : ''}</svg>`;
  },
  neurona() {
    const dend = [[62, 100, 30, 70, 14, 52], [64, 92, 40, 56, 34, 32], [70, 120, 44, 148, 20, 158], [78, 128, 70, 160, 56, 182], [66, 80, 56, 60, 62, 40], [62, 110, 30, 120, 10, 112]];
    return `<svg class="dg" viewBox="0 0 430 210" role="img" aria-label="Neurona">
      <g stroke="var(--nerve)" stroke-width="5" fill="none" stroke-linecap="round" style="stroke:var(--nerve)">
        ${dend.map(d => `<path d="M90 100 Q${d[0]} ${d[1]} ${d[2]} ${d[3]} T${d[4]} ${d[5]}"/>`).join('')}
        <path d="M116 100 H350" stroke-width="6"/>
        <path d="M350 100 L384 74 M350 100 L392 100 M350 100 L384 128 M368 86 L394 82"/>
      </g>
      <g style="fill:var(--sun)">${[0, 1, 2, 3, 4].map(i => `<rect x="${136 + i * 42}" y="91" width="32" height="18" rx="9"/>`).join('')}</g>
      <g style="fill:var(--nerve)"><circle cx="386" cy="72" r="6"/><circle cx="395" cy="100" r="6"/><circle cx="386" cy="130" r="6"/><circle cx="397" cy="81" r="5"/></g>
      <circle cx="90" cy="100" r="28" style="fill:var(--nerve-soft);stroke:var(--nerve)" stroke-width="3"/>
      <circle cx="90" cy="100" r="10" style="fill:var(--nerve)"/>
      <circle r="7" style="fill:var(--teal)"><animateMotion dur="2.4s" repeatCount="indefinite" path="M20 112 L62 108 L90 100 L350 100 L392 100"/></circle>
      ${leader(40, 30, 50, 58, 30, 22, 'dendrites')}${leader(120, 160, 98, 124, 120, 176, 'cos cel·lular')}
      ${leader(150, 40, 92, 96, 160, 32, 'nucli')}${leader(240, 150, 240, 108, 240, 166, 'axó')}${leader(380, 170, 386, 136, 380, 186, 'terminals')}
    </svg>`;
  }
};


/* ---------- TEMA 2: diagrames ---------- */
Object.assign(SVG, {
  femeni(o = {}) {
    const lab = o.labels ? leader(70, 178, 90, 136, 60, 192, 'ovari') + leader(318, 40, 288, 62, 330, 32, 'trompa de Fal·lopi')
      + leader(300, 150, 236, 112, 316, 156, 'úter') + leader(290, 236, 210, 226, 312, 240, 'vagina') + leader(110, 286, 186, 276, 92, 290, 'vulva') : '';
    return `<svg class="dg" viewBox="0 0 400 310" role="img" aria-label="Aparell reproductor femení">
      <g fill="none" stroke-linecap="round">
        <path d="M172 84 C130 58 96 60 76 92" stroke="#C9787A" stroke-width="13"/><path d="M228 84 C270 58 304 60 324 92" stroke="#C9787A" stroke-width="13"/>
        <path d="M172 84 C130 58 96 60 76 92" stroke="#EBA8A8" stroke-width="9"/><path d="M228 84 C270 58 304 60 324 92" stroke="#EBA8A8" stroke-width="9"/>
        <path d="M76 92 l-10 10 M76 92 l-14 2 M76 92 l-6 14 M324 92 l10 10 M324 92 l14 2 M324 92 l6 14" stroke="#C9787A" stroke-width="3"/>
        <path d="M168 104 L114 122 M232 104 L286 122" stroke="#D9A0A0" stroke-width="3"/>
      </g>
      <ellipse cx="92" cy="128" rx="24" ry="15" fill="#F2C1A8" stroke="#C98F6E" stroke-width="2"/>
      <ellipse cx="308" cy="128" rx="24" ry="15" fill="#F2C1A8" stroke="#C98F6E" stroke-width="2"/>
      <path d="M170 70 Q200 58 230 70 Q262 82 252 122 Q240 166 214 186 L186 186 Q160 166 148 122 Q138 82 170 70 Z" fill="#E7A1A0" stroke="#B85C5C" stroke-width="2"/>
      <path d="M180 88 Q200 82 220 88 L207 152 L193 152 Z" fill="#F7D6D3"/>
      <path d="M188 186 L212 186 L216 262 L184 262 Z" fill="#E9A9A6" stroke="#B85C5C" stroke-width="2"/>
      <path d="M194 192 L206 192 L208 258 L192 258 Z" fill="#F7D6D3"/>
      <path d="M176 262 Q200 290 224 262 Q212 280 200 282 Q188 280 176 262 Z" fill="#E8B4A0" stroke="#C98F6E" stroke-width="2"/>
      ${lab}${o.hs ? hotspots(o.hs, o.state) : ''}</svg>`;
  },
  masculi(o = {}) {
    const lab = o.labels ? leader(110, 290, 196, 252, 96, 304, 'testicle') + leader(320, 46, 258, 100, 330, 38, 'conducte deferent')
      + leader(352, 170, 274, 140, 398, 186, 'vesícula seminal', 'end') + leader(320, 246, 228, 184, 330, 262, 'uretra') + leader(70, 140, 146, 188, 58, 132, 'penis')
      + leader(200, 40, 214, 86, 186, 32, 'bufeta urinària') : '';
    return `<svg class="dg" viewBox="0 0 400 320" role="img" aria-label="Aparell reproductor masculí, de perfil">
      <path d="M160 10 C150 70 152 130 172 168 C178 182 180 200 176 214" fill="none" style="stroke:var(--body-line)" stroke-width="2.5"/>
      <path d="M332 10 C326 90 352 160 306 226 C292 246 270 260 246 266" fill="none" style="stroke:var(--body-line)" stroke-width="2.5"/>
      <path d="M200 194 L140 182" stroke="#C97F78" stroke-width="30" stroke-linecap="round"/>
      <path d="M200 194 L140 182" stroke="#ECAEA6" stroke-width="26" stroke-linecap="round"/>
      <ellipse cx="204" cy="242" rx="27" ry="31" fill="#EDB2A8" stroke="#C97F78" stroke-width="2"/>
      <ellipse cx="202" cy="246" rx="16" ry="20" fill="#E58C86" stroke="#B85C5C" stroke-width="1.5"/>
      <ellipse cx="222" cy="122" rx="44" ry="38" fill="#F2C9C0" stroke="#C97F78" stroke-width="2"/>
      <ellipse cx="272" cy="136" rx="9" ry="22" fill="#F0D58C" stroke="#C9A43F" stroke-width="2" transform="rotate(-15 272 136)"/>
      <circle cx="228" cy="168" r="15" fill="#E39A92" stroke="#C97F78" stroke-width="1.5"/>
      <path d="M210 228 C252 214 268 160 260 104 C256 80 236 76 234 94 C232 120 244 150 232 166" fill="none" stroke="#E2B53E" stroke-width="5" stroke-linecap="round"/>
      <path d="M226 158 L228 192 C226 204 212 204 196 200 L132 184" fill="none" stroke="#F7E7B5" stroke-width="5" stroke-linecap="round"/>
      ${lab}${o.hs ? hotspots(o.hs, o.state) : ''}</svg>`;
  },
  gametes() {
    const sp = [[40, 40, 30], [380, 60, 200], [30, 170, -20], [360, 180, 170], [210, 20, 100], [120, 196, 10]];
    return `<svg class="dg" viewBox="0 0 420 220" role="img" aria-label="Òvul i espermatozoides">
      <circle cx="210" cy="110" r="78" fill="#F7C9BD" stroke="#D98C7C" stroke-width="3"/>
      <circle cx="210" cy="110" r="70" fill="#FBDCD2"/>
      <circle cx="196" cy="100" r="18" fill="#E58C86"/>
      ${Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2; return `<circle cx="${(210 + 88 * Math.cos(a)).toFixed(1)}" cy="${(110 + 88 * Math.sin(a)).toFixed(1)}" r="6" fill="#F4E2C8" stroke="#D9B98F"/>`; }).join('')}
      ${sp.map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 c-14 -6 -22 6 -36 0 s-22 -6 -34 0" fill="none" style="stroke:var(--teal)" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="8" cy="0" rx="9" ry="6" style="fill:var(--teal)"/></g>`).join('')}
      <text x="210" y="214" text-anchor="middle" font-weight="700">òvul</text><text x="40" y="70" text-anchor="middle" font-size="11" style="fill:var(--muted)">espermatozoide</text>
    </svg>`;
  }
});

/* ---------- TEMA 3: mapa d'Espanya (indústria i ferrocarril al segle XIX) ---------- */
(() => {
  const P = (lon, lat) => [((lon + 10) * 40).toFixed(1), ((44.2 - lat) * 52).toFixed(1)];
  const path = pts => 'M' + pts.map(p => P(p[0], p[1]).join(' ')).join(' L') + ' Z';
  const line = pts => 'M' + pts.map(p => P(p[0], p[1]).join(' ')).join(' L');
  const PEN = [[3.3,42.32],[2.2,41.4],[1.2,41.1],[0.85,40.72],[0.0,40.05],[-0.33,39.45],[0.2,38.75],[-0.48,38.35],[-0.75,37.62],[-1.7,37.4],[-2.2,36.73],[-3.5,36.72],[-4.4,36.7],[-5.35,36.15],[-5.6,36.02],[-6.3,36.5],[-6.4,36.8],[-6.95,37.2],[-7.4,37.18],
    [-8.1,37.0],[-9.0,37.02],[-8.8,37.9],[-8.9,38.45],[-9.5,38.75],[-9.4,39.4],[-8.9,40.15],[-8.65,41.15],[-8.88,41.88],[-8.85,42.15],[-9.0,42.6],[-9.3,42.92],[-8.95,43.25],[-8.4,43.38],[-7.7,43.78],[-7.0,43.55],[-5.85,43.62],[-4.5,43.42],[-3.8,43.47],[-2.95,43.42],[-2.0,43.33],[-1.78,43.37],
    [-1.4,43.05],[-0.7,42.85],[0.3,42.7],[0.9,42.75],[1.45,42.6],[1.75,42.5],[2.5,42.42],[3.15,42.45]];
  const POR = [[-8.88,41.88],[-8.2,42.1],[-7.2,41.95],[-6.6,41.95],[-6.9,41.2],[-6.85,40.3],[-7.0,39.65],[-7.3,39.0],[-7.0,38.25],[-7.45,37.75],[-7.4,37.18]];
  const RAIL = [
    [[-3.7,40.42],[-2.2,40.9],[-0.88,41.65],[0.62,41.62],[1.25,41.12],[2.17,41.39],[2.44,41.54]],
    [[-3.7,40.42],[-4.72,41.65],[-3.7,42.34],[-2.95,42.68],[-2.67,42.85],[-1.79,43.34]],
    [[-2.95,42.68],[-2.93,43.26]],
    [[-4.72,41.65],[-5.57,42.6],[-5.85,43.36]],
    [[-3.7,40.42],[-1.86,38.99],[-0.38,39.47]],
    [[-1.86,38.99],[-0.48,38.35]],
    [[-3.7,40.42],[-3.6,38.99],[-4.78,37.88],[-5.98,37.39],[-6.29,36.53]],
    [[-4.78,37.88],[-4.42,36.72]]
  ];
  const IND = [['sid',-2.93,43.26],['sid',-5.85,43.4],['sid',-4.42,36.72],['tex',2.05,41.55],['tex',2.4,41.62],['tex',-0.47,38.7],['con',-3.7,40.42],['con',-0.38,39.47],['con',2.17,41.39]];
  const COL = { sid: '#C76BA8', tex: '#7DB646', con: '#E59A2B' };
  const CITIES = [['Madrid',-3.7,40.42,8,-8],['Barcelona',2.17,41.39,8,14],['València',-0.38,39.47,-62,4],['Bilbao',-2.93,43.26,-18,-10],['Oviedo',-5.85,43.36,-16,-10],['Sevilla',-5.98,37.39,-58,4],['Saragossa',-0.88,41.65,-30,-10],['Màlaga',-4.42,36.72,6,16]];
  SVG.espanya = (o = {}) => `<svg class="dg" viewBox="0 0 560 450" role="img" aria-label="Mapa d'Espanya: indústria i ferrocarril al segle XIX">
    <rect width="560" height="450" rx="12" fill="#D9EEF6"/>
    <path d="${path(PEN)}" fill="#F4EEDD" stroke="#9AA79F" stroke-width="1.5"/>
    <path d="${line(POR)}" fill="none" stroke="#9AA79F" stroke-width="1.2" stroke-dasharray="4 3"/>
    <text x="${P(-8.6, 39.6)[0]}" y="${P(-8.6, 39.6)[1]}" font-size="11" fill="#7D8A84" letter-spacing="2">PORTUGAL</text>
    <text x="${P(0.4, 43.4)[0]}" y="${P(0.4, 43.4)[1]}" font-size="11" fill="#7D8A84" letter-spacing="2">FRANÇA</text>
    <ellipse cx="${P(2.95, 39.62)[0]}" cy="${P(2.95, 39.62)[1]}" rx="22" ry="13" fill="#F4EEDD" stroke="#9AA79F"/>
    <ellipse cx="${P(4.1, 39.97)[0]}" cy="${P(4.1, 39.97)[1]}" rx="11" ry="6" fill="#F4EEDD" stroke="#9AA79F"/>
    <ellipse cx="${P(1.42, 38.98)[0]}" cy="${P(1.42, 38.98)[1]}" rx="9" ry="7" fill="#F4EEDD" stroke="#9AA79F"/>
    ${o.rail !== false ? RAIL.map(r => `<path d="${line(r)}" fill="none" stroke="#C0392B" stroke-width="2.2" stroke-linejoin="round"/>`).join('') : ''}
    ${o.ind !== false ? IND.map(([k, lo, la]) => `<circle cx="${P(lo, la)[0]}" cy="${P(lo, la)[1]}" r="11" fill="${COL[k]}" fill-opacity=".8" stroke="#fff" stroke-width="1.5"/>`).join('') : ''}
    ${o.hs ? '' : CITIES.map(([n, lo, la, dx, dy]) => `<circle cx="${P(lo, la)[0]}" cy="${P(lo, la)[1]}" r="3" fill="#16302B"/><text x="${+P(lo, la)[0] + dx}" y="${+P(lo, la)[1] + dy}" font-size="12" fill="#16302B" font-weight="700">${n}</text>`).join('')}
    ${o.hs ? hotspots(o.hs, o.state) : ''}</svg>`;
  SVG.espanyaLegend = () => `<div class="map-legend"><span><i style="background:${COL.sid}"></i>Indústria siderúrgica (ferro i acer)</span><span><i style="background:${COL.tex}"></i>Indústria tèxtil</span><span><i style="background:${COL.con}"></i>Indústries de consum (paper, calçat…)</span><span><i style="background:#C0392B;height:4px"></i>Ferrocarril del segle XIX</span></div>`;
})();

/* ---------- Widget: camí de la informació (animat) ---------- */
function camiWidget(el) {
  const nodes = [['Estímul', '', 'n-in'], ['Receptor', '(òrgan dels sentits)', 'n-in'], ['Nervis', '', ''], ['Sistema', 'nerviós (cervell)', 'n-cns'], ['Nervis', '', ''], ['Òrgan', 'efector', 'n-out'], ['Resposta', '', 'n-out']];
  const exs = {
    aranya: ['una aranya', 'l\'ull', 'nervi òptic', '«Perill!»', 'nervis', 'músculs', 'bot enrere'],
    set: ['set i calor', 'receptors interns', 'nervis', '«Necessite aigua»', 'nervis', 'músculs i glàndules', 'beu i sua'],
    espina: ['una espina', 'receptors de la pell', 'nervis', 'medul·la espinal', 'nervis', 'músculs del braç', 'aparta la mà']
  };
  const W = 128, x0 = 6;
  const path = `M${x0 + 56} 66 ` + nodes.map((_, i) => `L${x0 + i * W + 56} 66`).join(' ');
  el.innerHTML = `<div class="cami"><svg viewBox="0 0 900 140" role="img" aria-label="Camí de la informació">
    <path class="wire" d="M${x0 + 56} 66 H${x0 + 6 * W + 56}"/>
    ${nodes.map((n, i) => `<g class="node ${n[2]}"><rect x="${x0 + i * W}" y="34" width="112" height="64" rx="12"/>
      <text x="${x0 + i * W + 56}" y="${n[1] ? 61 : 71}" text-anchor="middle" font-weight="700">${n[0]}</text>
      ${n[1] ? `<text x="${x0 + i * W + 56}" y="80" text-anchor="middle" font-size="11.5">${n[1]}</text>` : ''}
      <text class="exl" data-i="${i}" x="${x0 + i * W + 56}" y="122" text-anchor="middle" font-style="italic" style="fill:var(--muted)"></text></g>`).join('')}
    <circle class="spark" r="8"><animateMotion dur="4s" repeatCount="indefinite" path="${path}"/></circle>
    <circle class="spark glow" r="15" opacity=".25"><animateMotion dur="4s" repeatCount="indefinite" path="${path}"/></circle>
  </svg></div>
  <div class="toc" style="margin:4px 0 0">${Object.keys(exs).map((k, i) => `<button type="button" data-cx="${k}" class="${i ? '' : 'done'}">Exemple: ${exs[k][0]}</button>`).join('')}</div>`;
  const setEx = k => { $$('.exl', el).forEach(t => t.textContent = exs[k][+t.dataset.i]); $$("[data-cx]", el).forEach(b => b.classList.toggle('done', b.dataset.cx === k)); };
  setEx('aranya');
  el.addEventListener('click', e => { const b = e.target.closest("[data-cx]"); if (b) { Sound.tap(); setEx(b.dataset.cx); } });
}

/* ---------- Widget: braç (bíceps i tríceps) ---------- */
function armWidget(el) {
  el.innerHTML = `<div class="arm">
    <svg class="dg" viewBox="0 -70 370 320" role="img" aria-label="Braç: bíceps i tríceps">
      <circle cx="40" cy="120" r="16" style="fill:var(--body)"/>
      <g id="fore">
        <line x1="200" y1="128" x2="330" y2="126" stroke="#D8CBB5" stroke-width="9" stroke-linecap="round"/>
        <line x1="200" y1="138" x2="330" y2="138" stroke="#EFE6D6" stroke-width="9" stroke-linecap="round"/>
        <ellipse cx="350" cy="132" rx="20" ry="15" style="fill:var(--body);stroke:var(--body-line)"/>
      </g>
      <line x1="40" y1="120" x2="200" y2="132" stroke="#EFE6D6" stroke-width="15" stroke-linecap="round"/>
      <line x1="40" y1="120" x2="200" y2="132" stroke="#CDBFA8" stroke-width="1"/>
      <circle cx="200" cy="132" r="9" fill="#EFE6D6" stroke="#CDBFA8"/>
      <line id="tB1" stroke="#F4F1EA" stroke-width="4" stroke-linecap="round"/>
      <line id="tB2" stroke="#F4F1EA" stroke-width="4" stroke-linecap="round"/>
      <line id="tT2" stroke="#F4F1EA" stroke-width="4" stroke-linecap="round"/>
      <ellipse id="bic" fill="#D9534B" stroke="#A8352F" stroke-width="1.5"/>
      <ellipse id="tri" fill="#E99A8F" stroke="#B5655A" stroke-width="1.5"/>
      <text x="22" y="10" font-weight="700">bíceps</text><line class="lbl-line" id="lb" x1="50" y1="16"/>
      <text x="22" y="232" font-weight="700">tríceps</text><line class="lbl-line" id="lt" x1="54" y1="222"/>
      <line class="lbl-line" x1="236" y1="190" x2="160" y2="128"/><text x="238" y="202" font-weight="700">húmer</text>
      <text x="262" y="-40" font-weight="700">tendó</text><line class="lbl-line" id="ld" x1="280" y1="-34"/>
    </svg>
    <div class="st">
      <label for="arm-r"><b>Mou el braç</b> (doblega el colze)</label>
      <input type="range" id="arm-r" min="0" max="115" value="0">
      <div class="state"><b>Bíceps</b><span id="sb">relaxat</span></div>
      <div class="state"><b>Tríceps</b><span id="st">es contrau per a estirar</span></div>
      <p class="hint">Els músculs només poden <b>estirar</b> (contraure's). Per això treballen en parella: quan un es contrau, l'altre es relaxa. El colze és una articulació mòbil.</p>
    </div></div>`;
  const cx = 200, cy = 132;
  const rot = (x, y, a) => { const t = -a * Math.PI / 180; return [cx + (x - cx) * Math.cos(t) - (y - cy) * Math.sin(t), cy + (x - cx) * Math.sin(t) + (y - cy) * Math.cos(t)]; };
  const set = (id, attrs) => { const n = el.querySelector('#' + id); for (const k in attrs) n.setAttribute(k, attrs[k]); };
  const upd = a => {
    $('#fore', el).setAttribute('transform', `rotate(${-a} ${cx} ${cy})`);
    const k = a / 115;
    const bx = 112 - k * 6, brx = 54 - k * 12, bry = 15 + k * 13;
    set('bic', { cx: bx, cy: 108 - k * 10, rx: brx, ry: bry });
    const tx = 112, trx = 56 + k * 6, tryy = 14 - k * 4;
    set('tri', { cx: tx, cy: 147, rx: trx, ry: tryy });
    const ins = rot(232, 126, a);
    set('tB1', { x1: 48, y1: 110, x2: bx - brx + 4, y2: 108 - k * 10 });
    set('tB2', { x1: bx + brx - 4, y1: 108 - k * 10, x2: ins[0], y2: ins[1] });
    const ole = rot(192, 146, a);
    set('tT2', { x1: tx + trx - 4, y1: 147, x2: ole[0], y2: ole[1] });
    set('lb', { x2: bx - 10, y2: 108 - k * 10 - bry + 4 });
    set('lt', { x2: tx - 20, y2: 147 + tryy - 2 });
    set('ld', { x2: (bx + brx + ins[0]) / 2, y2: (108 - k * 10 + ins[1]) / 2 });
    const flex = a > 8;
    $('#sb', el).innerHTML = flex ? '<span class="on">es contrau (s\'escurça i s\'infla)</span>' : 'relaxat';
    $('#st', el).innerHTML = flex ? 'es relaxa (s\'allarga)' : '<span class="on">contret: manté el braç estirat</span>';
  };
  $('#arm-r', el).addEventListener('input', e => upd(+e.target.value));
  upd(0);
}

function mountWidgets(root) {
  $$('[data-widget]', root).forEach(w => {
    const k = w.dataset.widget;
    if (k === 'cami') camiWidget(w);
    else if (k === 'braç') armWidget(w);
    else if (k === 'svg-ull') w.innerHTML = SVG.ull({ labels: true });
    else if (k === 'svg-orella') w.innerHTML = SVG.orella({ labels: true });
    else if (k === 'svg-neurona') w.innerHTML = SVG.neurona();
    else if (k === 'svg-femeni') w.innerHTML = SVG.femeni({ labels: true });
    else if (k === 'svg-masculi') w.innerHTML = SVG.masculi({ labels: true });
    else if (k === 'svg-gametes') w.innerHTML = SVG.gametes();
    else if (k === 'svg-espanya') w.innerHTML = `<div class="map-wrap">${SVG.espanya()}${SVG.espanyaLegend()}</div>`;
  });
}
