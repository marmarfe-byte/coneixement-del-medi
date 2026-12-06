/* ==========================================================
   APLICACIÓ: navegació i pàgines
   ========================================================== */
const LAB_NAMES = { ull: 'L\'ull', orella: 'L\'orella', nervios: 'Sistema nerviós', neurona: 'Neurones', fecundacio: 'La fecundació', gametes: 'Cèl·lules sexuals', embaras: 'L\'embaràs' };
const SECS = [
  ['inici', 'Inici'], ['resum', 'Resum'], ['preguntes', 'Preguntes clau'], ['lab', 'Laboratori 3D'], ['exercicis', 'Exercicis'],
  ['vocab', 'Vocabulari'], ['examen', 'Examen'], ['repte', 'Repte'], ['progres', 'Progrés']
];
const TIPUS = { opcio: 'Tria la resposta', classifica: 'Classifica', ordena: 'Ordena', etiqueta: 'Etiqueta', parelles: 'Uneix parelles', vf: 'Vertader o fals', completa: 'Completa' };
const cur = { tema: 't1', sec: 'inici', sub: null };
const tema = () => TEMES.find(t => t.id === cur.tema) || TEMES[0];
const app = () => $('#app');

function go(sec, sub = null, push = true) {
  cur.sec = sec; cur.sub = sub;
  if (push) { try { history.replaceState(null, '', '#' + cur.tema + '-' + sec + (sub ? '.' + sub : '')); } catch (e) {} }
  render();
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}
function readHash() {
  const h = (location.hash || '').slice(1); if (!h) return;
  const m = h.match(/^(t\d+)-([a-z]+)(?:\.(.+))?$/); if (!m) return;
  if (TEMES.some(t => t.id === m[1])) cur.tema = m[1];
  if (SECS.some(s => s[0] === m[2])) cur.sec = m[2];
  cur.sub = m[3] || null;
}

function renderChrome() {
  $('#temes').innerHTML = TEMES.map(t => `<button class="tema-btn" type="button" data-tema="${t.id}" aria-current="${t.id === cur.tema}" title="${esc(t.titol)}">Tema ${t.num}</button>`).join('');
  const T = tema();
  $('#secs').innerHTML = SECS.filter(([k]) => k !== 'preguntes' || T.preguntes).map(([k, l]) => `<button class="sec" type="button" data-sec="${k}" aria-current="${k === cur.sec}">${k === 'lab' && T.timeline ? ICON.temps : ICON[k]}${k === 'lab' && T.labTitol ? T.labTitol : l}</button>`).join('');
  $('#snd').innerHTML = Sound.on ? ICON.sndOn : ICON.sndOff;
  const a = $('#secs [aria-current="true"]'); if (a) a.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

function render() {
  if (typeof LAB !== 'undefined') LAB.unmount();
  renderChrome();
  const T = tema();
  ({ inici: pInici, resum: pResum, preguntes: pPreguntes, lab: pLab, exercicis: pExercicis, vocab: pVocab, examen: pExamen, repte: pRepte, progres: pProgres }[cur.sec] || pInici)(T);
}

/* ---------- càlculs de progrés ---------- */
function allEx(T) { return T.blocs.flatMap(b => b.ex); }
function temaPct(T) {
  const d = Store.t(T.id), ids = allEx(T);
  const ex = ids.reduce((s, id) => s + ((d.ex[id] && d.ex[id].best) || 0), 0) / ids.length / 100;
  const rd = T.resum.filter(r => d.read[r.id]).length / T.resum.length;
  const vc = T.vocab.filter(v => d.vocab[v[0]]).length / T.vocab.length;
  const exm = d.exams.length ? Math.max(...d.exams.map(e => e.nota)) / 10 : 0;
  return Math.round((ex * .5 + rd * .15 + vc * .15 + exm * .2) * 100);
}

/* ---------- INICI ---------- */
function pInici(T) {
  const d = Store.t(T.id), ids = allEx(T);
  const fets = ids.filter(i => d.ex[i]).length;
  const best = d.exams.length ? Math.max(...d.exams.map(e => e.nota)) : null;
  const pct = temaPct(T);
  const steps = [
    ['resum', 'Llig el resum', `${T.resum.filter(r => d.read[r.id]).length} de ${T.resum.length} apartats llegits`],
    ...(T.preguntes ? [['preguntes', '⭐ Preguntes per a l\'examen', `${pregAll(T).filter(q => (d.preg || {})[q.id]).length} de ${pregAll(T).length} sabudes`]] : []),
    T.timeline ? ['lab', 'Explora la línia del temps', 'Del 1789 fins a la democràcia'] : ['lab', 'Explora en 3D', T.lab.map(k => LAB_NAMES[k]).join(', ')],
    ['exercicis', 'Fes els exercicis', `${fets} de ${ids.length} fets`],
    ['vocab', 'Repassa el vocabulari', `${T.vocab.filter(v => d.vocab[v[0]]).length} de ${T.vocab.length} paraules sabudes`],
    ['examen', 'Fes un examen de prova', best == null ? 'Encara no n\'has fet cap' : `Millor nota: ${best.toLocaleString('ca')}`]
  ];
  app().innerHTML = `
    <section class="hero">
      <div>
        <div class="num">Tema ${T.num}</div>
        <h1>${esc(T.titolA)} <span>${esc(T.titolB)}</span></h1>
        <p class="lead">${esc(T.subtitol)}.</p>
        <div style="margin-top:18px;max-width:420px">
          <div style="display:flex;justify-content:space-between;font-weight:700;font-size:.95rem;margin-bottom:6px"><span>Progrés del tema</span><span>${pct} %</span></div>
          <div class="meter"><i style="width:${pct}%"></i></div>
        </div>
      </div>
      <div class="card">${T.heroHtml || SVG[T.heroSvg]()}<p class="hint" style="text-align:center">${esc(T.heroCap)}</p></div>
    </section>
    <h3 style="font-size:1.25rem">Per on començar</h3>
    <div class="path-steps">${steps.map((s, i) => `<button class="pstep" type="button" data-go="${s[0]}"><span class="pn">${i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></button>`).join('')}</div>
    <div class="two">
      <div class="card"><span class="eyebrow">Comencem!</span>
        <h3 style="font-size:1.2rem;margin:6px 0 10px">${esc(T.comencem.titol)}</h3>
        ${T.comencem.html}
      </div>
      <div class="card"><span class="eyebrow">Què aprendràs</span>
        <ul class="obj" style="margin-top:8px">${T.objectius.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
    </div>`;
}

/* ---------- RESUM ---------- */
function pResum(T) {
  const d = Store.t(T.id);
  app().innerHTML = `
    <div class="page-h"><h2>Resum</h2><span class="eyebrow">Llibre, pàg. ${T.pagines}</span></div>
    <div class="toc">${T.resum.map(r => `<button type="button" data-jump="${r.id}" class="${d.read[r.id] ? 'done' : ''}">${esc(r.titol)}</button>`).join('')}</div>
    ${T.resum.map(r => `<article class="card rsec" id="r-${r.id}">
      <header><h3>${esc(r.titol)}</h3><span class="pag">pàg. ${r.pag}</span></header>
      <div class="rbody">${r.html}</div>
      <button class="read-btn ${d.read[r.id] ? 'done' : ''}" type="button" data-read="${r.id}">${d.read[r.id] ? 'Llegit' : 'Marca com a llegit'}</button>
    </article>`).join('')}`;
  mountWidgets(app());
  if (cur.sub) { const el = $('#r-' + cur.sub); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50); }
}

/* ---------- LABORATORI ---------- */
function pLab(T) {
  if (T.timeline) return pTimeline(T);
  const which = T.lab.includes(cur.sub) ? cur.sub : T.lab[0];
  app().innerHTML = `
    <div class="page-h"><h2>Laboratori 3D</h2></div>
    <div class="lab-tabs">${T.lab.map(k => `<button class="lab-tab" type="button" data-lab="${k}" aria-current="${k === which}">${LAB_NAMES[k]}</button>`).join('')}</div>
    <div class="stage" id="stage"><div class="caption"><span id="cap"></span></div><div class="tags" id="tags"></div><div class="stage-ui" id="sui"></div></div>
    <p class="hint">Gira el model amb el dit. Pessiga amb dos dits per a apropar-lo. Toca les etiquetes per a saber què és cada part.</p>
    <div class="info" id="info"></div>`;
  if (typeof LAB !== 'undefined') LAB.mount(which, $('#stage'), $('#info'));
}

/* ---------- LÍNIA DEL TEMPS (temes d'història) ---------- */
function pTimeline(T) {
  const TL = T.timeline, PX = TL.px || 9, W = (TL.end - TL.start) * PX + 60;
  const X = y => (y - TL.start) * PX + 30;
  const rows = TL.rows.map(r => {
    const lanes = [];
    const items = r.items.map((it, i) => {
      const x0 = X(it.a), x1 = it.b ? X(it.b) : x0;
      const short = it.b && x1 - x0 < it.t.length * 7.4 + 18;
      const lab = short ? (x1 - x0) + it.t.length * 7.4 + 26 : Math.max(x1 - x0, it.t.length * 7.4 + 26);
      const left = it.b ? x0 : x0 - 8;
      let lane = lanes.findIndex(end => end < left - 4);
      if (lane < 0) { lane = lanes.length; lanes.push(0); }
      lanes[lane] = left + lab;
      return Object.assign({ i, lane, x0, x1 }, it);
    });
    return { r, items, n: Math.max(1, lanes.length) };
  });
  const ticks = []; for (let y = Math.ceil(TL.start / 10) * 10; y <= TL.end; y += 10) ticks.push(y);
  const LH = 40;
  app().innerHTML = `
    <div class="page-h"><h2>${esc(T.labTitol)}</h2><span class="lead">Llisca cap als costats i toca qualsevol fet per a llegir-ne més.</span></div>
    <div class="tl-nav">${TL.salts.map(s => `<button type="button" class="tema-btn" data-salt="${s[1]}">${esc(s[0])}</button>`).join('')}</div>
    <div class="tl-wrap" id="tlw"><div class="tl" style="width:${W}px">
      <div class="tl-axis">${ticks.map(y => `<span class="tl-tick ${y % 100 === 0 ? 'big' : ''}" style="left:${X(y)}px">${y}</span>`).join('')}</div>
      ${ticks.filter(y => y % 100 === 0).map(y => `<div class="tl-century" style="left:${X(y)}px"></div>`).join('')}
      ${rows.map((R, ri) => `<div class="tl-row"><div class="tl-rowname">${esc(R.r.titol)}</div>
        <div class="tl-lanes" style="height:${R.n * LH + 8}px">
        ${R.items.map(it => it.b
          ? `<button type="button" class="tl-bar c-${it.c || 'teal'} ${it.x1 - it.x0 < it.t.length * 7.4 + 18 ? 'short' : ''}" data-tl="${ri}.${it.i}" style="left:${it.x0}px;top:${it.lane * LH + 4}px;width:${Math.max(it.x1 - it.x0, 6)}px"><span>${esc(it.t)}</span></button>`
          : `<button type="button" class="tl-pt c-${it.c || 'nerve'}" data-tl="${ri}.${it.i}" style="left:${it.x0 - 8}px;top:${it.lane * LH + 4}px"><i></i><span>${esc(it.t)}</span></button>`).join('')}
        </div></div>`).join('')}
    </div></div>
    <div class="tl-detail card" id="tld"><h4>Toca un fet de la línia</h4><p>Veuràs quan va passar i una explicació. Els fets de dalt passen al món; els de baix, a Espanya.</p></div>
    <h3 style="font-size:1.15rem;margin:22px 0 8px">Recorda les dates clau</h3>
    <div class="dates">${TL.claus.map(c => `<div><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('')}</div>`;
  const wrap = $('#tlw');
  $$('[data-salt]').forEach(b => b.onclick = () => { Sound.tap(); wrap.scrollTo({ left: X(+b.dataset.salt) - 20, behavior: 'smooth' }); });
  wrap.addEventListener('click', ev => {
    const b = ev.target.closest('[data-tl]'); if (!b) return;
    const [ri, ii] = b.dataset.tl.split('.').map(Number); const it = TL.rows[ri].items[ii];
    $$('[data-tl]', wrap).forEach(x => x.classList.toggle('sel', x === b)); Sound.tap();
    setTimeout(() => $('#tld').scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30);
    $('#tld').innerHTML = `<div class="tl-dgrid">${it.img ? fig(it.img, it.imgCap || '') : ''}<div><span class="eyebrow">${it.b ? `${it.a} – ${it.b}` : it.a} · ${esc(TL.rows[ri].titol)}</span><h4>${esc(it.t)}</h4><p>${it.d}</p></div></div>`;
  });
  setTimeout(() => wrap.scrollTo({ left: 0 }), 0);
}

/* ---------- EXERCICIS ---------- */
function pExercicis(T) {
  if (cur.sub && T.exercicis[cur.sub]) return runEx(T, cur.sub);
  const d = Store.t(T.id);
  app().innerHTML = `<div class="page-h"><h2>Exercicis</h2><span class="lead">Toca un exercici per a començar. Aconsegueix les tres estreles!</span></div>
    ${T.blocs.map(b => `<section class="bloc"><h3>${esc(b.titol)}</h3><div class="ex-grid">
      ${b.ex.map(id => { const e = T.exercicis[id], r = d.ex[id];
        return `<button class="ex-card" type="button" data-ex="${id}"><span class="ti">${esc(e.titol)}<span class="ty">${TIPUS[e.tipus]}${r ? ` · millor: ${r.best} %` : ''}</span></span>${starsHTML(r ? r.best : null)}</button>`; }).join('')}
    </div></section>`).join('')}`;
}

function nextExId(T, id) { const all = allEx(T); return all[(all.indexOf(id) + 1) % all.length]; }

function runEx(T, id) {
  const e = T.exercicis[id];
  app().innerHTML = `<button class="back" type="button" data-go="exercicis">${ICON.back}Tots els exercicis</button>
    <div class="ex-head"><span class="eyebrow">${TIPUS[e.tipus]}</span><h2>${esc(e.titol)}</h2><p>${esc(e.enunciat)}</p></div>
    <div id="exb"></div>
    <div class="actions"><button class="btn" id="chk" type="button" disabled>Comprova</button>
      <button class="btn sec2" id="rst" type="button">Torna a començar</button></div>
    <div id="fb"></div>`;
  const body = $('#exb');
  const eng = ENGINES[e.tipus](e, body, ready => { $('#chk').disabled = !ready; });
  let checked = false;
  $('#chk').onclick = () => {
    if (checked) return;
    const { ok, total } = eng.check(); checked = true; $('#chk').disabled = true;
    const pct = Math.round(ok / total * 100);
    Store.recordEx(T.id, id, pct);
    const cls = pct >= 100 ? 'good' : pct >= 60 ? 'mid' : 'low';
    const msg = pct >= 100 ? 'Perfecte! Ho tens tot bé.' : pct >= 80 ? 'Molt bé! Només et falta un poquet.' : pct >= 60 ? 'Bé! Revisa les que estan en roig.' : 'Ànim! Torna a llegir el resum i prova-ho de nou.';
    $('#fb').innerHTML = `<div class="fb ${cls}"><b>${ok}/${total}</b>${starsHTML(pct)}<span>${msg}</span></div>
      <div class="actions">${pct < 100 && eng.fix ? '<button class="btn sec2" id="fix" type="button">Corregeix els errors</button>' : ''}
      <button class="btn" type="button" data-ex="${nextExId(T, id)}">Exercici següent</button></div>`;
    if (pct >= 100) { Sound.win(); burst(); } else if (pct >= 60) Sound.good(); else Sound.bad();
    const fx = $('#fix'); if (fx) fx.onclick = () => { eng.fix(); checked = false; $('#fb').innerHTML = ''; };
    $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  $('#rst').onclick = () => runEx(T, id);
}

/* ---------- MOTORS D'EXERCICIS ---------- */
const ENGINES = {
  classifica(e, root, ready) {
    const items = shuffle(e.items.map((it, i) => ({ t: it[0], g: it[1], i })));
    const place = {}; let sel = null, locked = false, marks = {};
    const chip = it => `<button type="button" class="chip ${sel === it.i ? 'sel' : ''} ${marks[it.i] || ''}" data-c="${it.i}">${esc(it.t)}</button>`;
    const draw = () => {
      root.innerHTML = `<div class="pool">${items.filter(it => place[it.i] == null).map(chip).join('')}</div>
        <div class="buckets">${e.grups.map((g, gi) => `<div class="bucket ${sel != null ? 'armed' : ''}" data-g="${gi}" role="button" tabindex="0"><h4>${esc(g)}</h4><div class="in">${items.filter(it => place[it.i] === gi).map(chip).join('')}</div></div>`).join('')}</div>`;
      ready(!locked && items.every(it => place[it.i] != null));
    };
    root.onclick = ev => {
      if (locked) return;
      const c = ev.target.closest('[data-c]');
      if (c) { const i = +c.dataset.c; sel = sel === i ? null : i; Sound.tap(); draw(); return; }
      const b = ev.target.closest('[data-g]');
      if (b && sel != null) { place[sel] = +b.dataset.g; sel = null; Sound.tap(); draw(); }
    };
    draw();
    return {
      check() { locked = true; let ok = 0; items.forEach(it => { const g = place[it.i] === it.g; marks[it.i] = g ? 'ok' : 'ko'; ok += g; }); draw(); return { ok, total: items.length }; },
      fix() { items.forEach(it => { if (marks[it.i] === 'ko') delete place[it.i]; }); marks = {}; locked = false; draw(); }
    };
  },

  ordena(e, root, ready) {
    const items = e.items.map((t, i) => ({ t, i }));
    let pool = shuffle(items); while (items.length > 2 && pool.every((p, k) => p.i === k)) pool = shuffle(items);
    let seq = Array(items.length).fill(null), locked = false, marks = [];
    const draw = () => {
      root.innerHTML = `<div class="seq">${seq.map((s, k) => `<div class="slot"><span class="n">${k + 1}</span>${s ? `<button type="button" class="chip ${marks[k] || ''}" data-s="${k}">${esc(s.t)}</button>` : '<span class="hint" style="margin:0">Toca un pas de baix</span>'}</div>`).join('')}</div>
        <div class="pool">${pool.map(p => `<button type="button" class="chip" data-p="${p.i}">${esc(p.t)}</button>`).join('')}</div>`;
      ready(!locked && seq.every(Boolean));
    };
    root.onclick = ev => {
      if (locked) return;
      const p = ev.target.closest('[data-p]');
      if (p) { const it = pool.find(x => x.i === +p.dataset.p); const k = seq.indexOf(null); if (k >= 0) { seq[k] = it; pool = pool.filter(x => x !== it); Sound.tap(); draw(); } return; }
      const s = ev.target.closest('[data-s]');
      if (s) { const k = +s.dataset.s; pool.push(seq[k]); seq[k] = null; Sound.tap(); draw(); }
    };
    draw();
    return {
      check() { locked = true; let ok = 0; seq.forEach((s, k) => { const g = s.i === k; marks[k] = g ? 'ok' : 'ko'; ok += g; }); draw(); return { ok, total: seq.length }; },
      fix() { seq.forEach((s, k) => { if (marks[k] === 'ko') { pool.push(s); seq[k] = null; } }); marks = []; locked = false; draw(); }
    };
  },

  etiqueta(e, root, ready) {
    const names = shuffle(e.punts.map(p => p[2]));
    const val = Array(e.punts.length).fill(null); let sel = 0, locked = false, marks = [];
    const draw = () => {
      const st = i => [marks[i] || (val[i] ? 'filled' : ''), sel === i && !locked ? 'sel' : ''].join(' ');
      root.innerHTML = `<div class="lab-wrap"><div>${SVG[e.svg]({ hs: e.punts, state: st })}</div>
        <div><div class="legend">${e.punts.map((p, i) => `<button type="button" data-l="${i}" class="${sel === i && !locked ? 'sel' : ''} ${marks[i] || ''}"><span class="n">${i + 1}</span><span class="v ${val[i] ? 'f' : ''}">${val[i] ? esc(val[i]) : '…'}</span>${marks[i] === 'ko' ? `<span class="hint" style="margin:0 0 0 auto">${esc(p[2])}</span>` : ''}</button>`).join('')}</div>
        <div class="bank">${names.map(n => `<button type="button" class="chip ${val.includes(n) ? 'used' : ''}" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div></div></div>`;
      ready(!locked && val.every(Boolean));
    };
    root.onclick = ev => {
      if (locked) return;
      const h = ev.target.closest('[data-i],[data-l]');
      if (h) { const i = +(h.dataset.i ?? h.dataset.l); if (val[i] && sel === i) val[i] = null; sel = i; Sound.tap(); draw(); return; }
      const n = ev.target.closest('[data-n]');
      if (n && sel != null) {
        const name = n.dataset.n; const prev = val.indexOf(name); if (prev >= 0) val[prev] = null;
        val[sel] = name; Sound.tap();
        const nx = val.findIndex(v => !v); sel = nx >= 0 ? nx : null; draw();
      }
    };
    draw();
    return {
      check() { locked = true; let ok = 0; e.punts.forEach((p, i) => { const g = val[i] === p[2]; marks[i] = g ? 'ok' : 'ko'; ok += g; }); draw(); return { ok, total: e.punts.length }; },
      fix() { marks.forEach((m, i) => { if (m === 'ko') val[i] = null; }); marks = []; locked = false; sel = val.findIndex(v => !v); draw(); }
    };
  },

  parelles(e, root, ready) {
    const L = e.parelles.map((p, i) => ({ t: p[0], i })), R = shuffle(e.parelles.map((p, i) => ({ t: p[1], i })));
    const pair = {}; let selL = null, selR = null, locked = false, marks = {};
    const colOf = li => PAIR_COLORS[li % PAIR_COLORS.length];
    const draw = () => {
      const rOwner = ri => Object.keys(pair).find(l => pair[l] === ri);
      root.innerHTML = `<div class="pairs"><div class="col">${L.map(l => `<button type="button" class="chip ${selL === l.i ? 'sel' : ''} ${marks[l.i] || ''}" data-a="${l.i}"><span>${esc(l.t)}</span>${pair[l.i] != null ? `<span class="tagn" style="background:${colOf(l.i)}">${l.i + 1}</span>` : ''}</button>`).join('')}</div>
        <div class="col">${R.map(r => { const o = rOwner(r.i); return `<button type="button" class="chip ${selR === r.i ? 'sel' : ''} ${o != null && marks[o] ? marks[o] : ''}" data-b="${r.i}"><span>${esc(r.t)}</span>${o != null ? `<span class="tagn" style="background:${colOf(+o)}">${+o + 1}</span>` : ''}</button>`; }).join('')}</div></div>`;
      ready(!locked && L.every(l => pair[l.i] != null));
    };
    const link = () => { if (selL != null && selR != null) { for (const k in pair) if (pair[k] === selR) delete pair[k]; pair[selL] = selR; selL = selR = null; } };
    root.onclick = ev => {
      if (locked) return;
      const a = ev.target.closest('[data-a]'), b = ev.target.closest('[data-b]');
      if (a) { const i = +a.dataset.a; selL = selL === i ? null : i; if (selL != null && pair[selL] != null && selR == null) delete pair[selL]; }
      else if (b) { const i = +b.dataset.b; selR = selR === i ? null : i; }
      else return;
      Sound.tap(); link(); draw();
    };
    draw();
    return {
      check() { locked = true; let ok = 0; L.forEach(l => { const g = pair[l.i] === l.i; marks[l.i] = g ? 'ok' : 'ko'; ok += g; }); draw(); return { ok, total: L.length }; },
      fix() { L.forEach(l => { if (marks[l.i] === 'ko') delete pair[l.i]; }); marks = {}; locked = false; draw(); }
    };
  },

  opcio(e, root, ready) {
    const ans = {}; let locked = false;
    const draw = () => {
      root.innerHTML = `<div class="op-grid">${e.items.map((it, i) => {
        const st = locked ? (ans[i] === it[3] ? 'ok' : 'ko') : '';
        return `<div class="op-item ${st}">${it[0] ? `<img src="${IMG[it[0]] || ''}" alt="">` : ''}<p>${esc(it[1])}</p>
          <div class="op-ops">${it[2].map((o, j) => `<button type="button" class="chip ${ans[i] === j ? 'sel' : ''} ${locked && j === it[3] ? 'ok' : ''}" data-op="${i}" data-j="${j}">${esc(o)}</button>`).join('')}</div>
          ${locked && it[4] ? `<p class="hint" style="margin:6px 0 0">${esc(it[4])}</p>` : ''}</div>`;
      }).join('')}</div>`;
      ready(!locked && e.items.every((_, i) => ans[i] != null));
    };
    root.onclick = ev => { if (locked) return; const b = ev.target.closest('[data-op]'); if (b) { ans[+b.dataset.op] = +b.dataset.j; Sound.tap(); draw(); } };
    draw();
    return {
      check() { locked = true; draw(); return { ok: e.items.filter((it, i) => ans[i] === it[3]).length, total: e.items.length }; },
      fix() { e.items.forEach((it, i) => { if (ans[i] !== it[3]) delete ans[i]; }); locked = false; draw(); }
    };
  },

  vf(e, root, ready) {
    const ans = {}; let locked = false;
    const draw = () => {
      root.innerHTML = e.items.map((it, i) => {
        const st = locked ? (ans[i] === it[1] ? 'ok' : 'ko') : '';
        return `<div class="vf-item ${st}"><p>${esc(it[0])}</p><div class="vf-btns">
          <button type="button" class="chip ${ans[i] === true ? 'sel' : ''}" data-v="${i}" data-x="1" aria-label="Vertader">V</button>
          <button type="button" class="chip ${ans[i] === false ? 'sel' : ''}" data-v="${i}" data-x="0" aria-label="Fals">F</button></div>
          ${locked ? `<div class="corr">${ans[i] === it[1] ? 'Correcte. ' : 'No. '}És <b>${it[1] ? 'vertadera' : 'falsa'}</b>. ${esc(it[2] || '')}</div>` : ''}</div>`;
      }).join('');
      ready(!locked && e.items.every((_, i) => ans[i] != null));
    };
    root.onclick = ev => { if (locked) return; const b = ev.target.closest('[data-v]'); if (b) { ans[+b.dataset.v] = b.dataset.x === '1'; Sound.tap(); draw(); } };
    draw();
    return {
      check() { locked = true; draw(); return { ok: e.items.filter((it, i) => ans[i] === it[1]).length, total: e.items.length }; },
      fix() { e.items.forEach((it, i) => { if (ans[i] !== it[1]) delete ans[i]; }); locked = false; draw(); }
    };
  },

  completa(e, root, ready) {
    const blanks = []; const html = e.html.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, g) => { blanks.push({ a, g: g || null }); return `<button type="button" class="blank" data-k="${blanks.length - 1}"></button>`; });
    const bank = shuffle(blanks.map(b => b.a).concat(e.extra || []));
    const val = Array(blanks.length).fill(null); let sel = 0, locked = false, marks = [];
    root.innerHTML = `<div class="cloze">${html}</div><div class="sticky-bank"><div class="bank"></div></div>`;
    const draw = () => {
      $$('.blank', root).forEach(b => { const k = +b.dataset.k; b.textContent = val[k] || '   '; b.className = 'blank ' + (marks[k] || (val[k] ? 'f' : '')) + (sel === k && !locked ? ' sel' : ''); });
      const used = val.filter(Boolean);
      $('.bank', root).innerHTML = bank.map((w, i) => { const usedN = used.filter(u => u === w).length, before = bank.slice(0, i).filter(x => x === w).length; return `<button type="button" class="chip ${before < usedN ? 'used' : ''}" data-w="${esc(w)}">${esc(w)}</button>`; }).join('');
      ready(!locked && val.every(Boolean));
    };
    root.onclick = ev => {
      if (locked) return;
      const b = ev.target.closest('[data-k]');
      if (b) { const k = +b.dataset.k; if (sel === k && val[k]) val[k] = null; sel = k; Sound.tap(); draw(); return; }
      const w = ev.target.closest('[data-w]');
      if (w && sel != null) { val[sel] = w.dataset.w; Sound.tap(); const nx = val.findIndex(v => !v); sel = nx >= 0 ? nx : null; draw(); }
    };
    draw();
    return {
      check() {
        locked = true; let ok = 0; const pools = {};
        blanks.forEach(b => { if (b.g) (pools[b.g] = pools[b.g] || []).push(b.a); });
        blanks.forEach((b, k) => {
          let g;
          if (b.g) { const p = pools[b.g]; const j = p.indexOf(val[k]); g = j >= 0; if (g) p.splice(j, 1); }
          else g = (val[k] || '').toLowerCase() === b.a.toLowerCase();
          marks[k] = g ? 'ok' : 'ko'; ok += g;
        });
        draw(); return { ok, total: blanks.length };
      },
      fix() { marks.forEach((m, k) => { if (m === 'ko') val[k] = null; }); marks = []; locked = false; sel = val.findIndex(v => !v); draw(); }
    };
  }
};

/* ---------- PREGUNTES CLAU (full del mestre + extres) ---------- */
const PQ = { bloc: 'tots', origen: 'tots', mode: 'llista', obertes: {}, totes: false, i: 0, vist: false, pendents: false };
function pregAll(T) { return (T.preguntes || []).flatMap(b => b.items.map(q => Object.assign({ bloc: b.id, blocTitol: b.titol }, q))); }
function pPreguntes(T) {
  if (!T.preguntes) return pInici(T);
  const d = Store.t(T.id); d.preg = d.preg || {};
  const all = pregAll(T);
  const sab = all.filter(q => d.preg[q.id]).length;
  let list = all.filter(q => (PQ.bloc === 'tots' || q.bloc === PQ.bloc) && (PQ.origen === 'tots' || (PQ.origen === 'full') === !!q.full));
  const chip = (k, v, l, n) => `<button type="button" class="chip ${PQ[k] === v ? 'sel' : ''}" data-pq="${k}:${v}">${esc(l)}${n != null ? ` <small>(${n})</small>` : ''}</button>`;
  const head = `<div class="page-h"><h2>Preguntes clau per a l'examen</h2><span class="lead">${sab} de ${all.length} sabudes</span></div>
    <div class="meter" style="max-width:520px;margin:-4px 0 14px"><i style="width:${all.length ? sab / all.length * 100 : 0}%"></i></div>
    <p class="hint" style="margin-top:0">Les marcades amb <span class="pq-tag full">Full</span> són les preguntes del full que ha donat el mestre. Les <span class="pq-tag">Extra</span> són preguntes semblants que també poden eixir. Intenta contestar-les en veu alta o per escrit abans de mirar la resposta.</p>
    <div class="pq-bar">${chip('mode', 'llista', 'Llista amb respostes')}${chip('mode', 'practica', 'Practica una a una')}</div>
    <div class="pq-bar">${chip('bloc', 'tots', 'Tots els apartats', all.length)}${T.preguntes.map(b => chip('bloc', b.id, b.titol, b.items.length)).join('')}</div>
    <div class="pq-bar">${chip('origen', 'tots', 'Totes')}${chip('origen', 'full', 'Només les del full')}${chip('origen', 'extra', 'Només les extra')}</div>`;
  const ans = q => `${q.a}${q.compte ? `<div class="pq-compte"><b>Compte:</b> ${q.compte}</div>` : ''}`;
  if (PQ.mode === 'practica') {
    if (PQ.pendents) list = list.filter(q => !d.preg[q.id]);
    if (PQ.i >= list.length) PQ.i = 0;
    const q = list[PQ.i];
    app().innerHTML = head + `<label style="display:flex;gap:8px;align-items:center;min-height:44px;margin-bottom:6px"><input type="checkbox" id="pqpend" ${PQ.pendents ? 'checked' : ''} style="width:22px;height:22px"> Només les que encara no sé</label>
      ${q ? `<div class="q-card pq-prac"><div class="pq-meta"><span class="pq-tag ${q.full ? 'full' : ''}">${q.full ? 'Full' : 'Extra'}</span><span>${esc(q.blocTitol)} · ${PQ.i + 1}/${list.length}</span></div>
        <h3>${esc(q.q)}</h3>
        <textarea id="pqw" class="pq-write" placeholder="Escriu ací la teua resposta (o digues-la en veu alta) i després toca «Mostra la resposta»."></textarea>
        ${PQ.vist ? `<div class="pq-ans">${ans(q)}</div>
          <div class="actions"><button class="btn sec2" type="button" id="pqno">Encara no la sé</button><button class="btn" type="button" id="pqsi">La sabia!</button></div>`
        : `<div class="actions"><button class="btn sec2" type="button" id="pqprev">Anterior</button><button class="btn" type="button" id="pqshow">Mostra la resposta</button></div>`}</div>`
      : '<div class="card">Molt bé! Ja saps totes les preguntes d\'aquest apartat. Desmarca «Només les que encara no sé» per a repassar-les.</div>'}`;
    const next = () => { PQ.vist = false; PQ.i = PQ.pendents ? PQ.i : (PQ.i + 1) % Math.max(1, list.length); pPreguntes(T); window.scrollTo(0, 0); };
    const w = $('#pqw'); if (w && PQ.txt) w.value = PQ.txt;
    const sh = $('#pqshow'); if (sh) sh.onclick = () => { PQ.txt = w.value; PQ.vist = true; Sound.tap(); pPreguntes(T); PQ.txt = ''; };
    const pv = $('#pqprev'); if (pv) pv.onclick = () => { PQ.i = (PQ.i - 1 + list.length) % list.length; PQ.vist = false; pPreguntes(T); };
    const si = $('#pqsi'); if (si) si.onclick = () => { d.preg[q.id] = true; Store.touch(T.id); Sound.good(); if (!PQ.pendents) next(); else { PQ.vist = false; pPreguntes(T); } };
    const no = $('#pqno'); if (no) no.onclick = () => { delete d.preg[q.id]; Store.touch(T.id); if (PQ.pendents) PQ.i++; next(); };
    $('#pqpend').onchange = ev => { PQ.pendents = ev.target.checked; PQ.i = 0; PQ.vist = false; pPreguntes(T); };
  } else {
    let n = 0;
    app().innerHTML = head + `<div class="actions" style="margin:4px 0 12px"><button class="btn sec2" type="button" id="pqall">${PQ.totes ? 'Amaga totes les respostes' : 'Mostra totes les respostes'}</button></div>
      ${(PQ.bloc === 'tots' ? T.preguntes : T.preguntes.filter(b => b.id === PQ.bloc)).map(b => {
        const its = list.filter(q => q.bloc === b.id); if (!its.length) return '';
        return `<h3 class="pq-h">${esc(b.titol)}</h3>${its.map(q => { n++; const open = PQ.totes || PQ.obertes[q.id];
          return `<div class="pq ${d.preg[q.id] ? 'known' : ''}" id="pq-${q.id}">
            <button type="button" class="pq-q" data-pqo="${q.id}" aria-expanded="${!!open}"><span class="pq-n">${n}</span><span class="pq-tx">${esc(q.q)}</span><span class="pq-tag ${q.full ? 'full' : ''}">${q.full ? 'Full' : 'Extra'}</span></button>
            ${open ? `<div class="pq-ans">${ans(q)}<div class="pq-mark"><button type="button" class="chip ${d.preg[q.id] ? 'ok' : ''}" data-pqk="${q.id}">${d.preg[q.id] ? '✓ Ja la sé' : 'Ja la sé'}</button></div></div>` : ''}
          </div>`; }).join('')}`; }).join('')}`;
    $('#pqall').onclick = () => { PQ.totes = !PQ.totes; PQ.obertes = {}; Sound.tap(); const y = window.scrollY; pPreguntes(T); window.scrollTo(0, y); };
    $$('[data-pqo]').forEach(b => b.onclick = () => { const id = b.dataset.pqo; if (PQ.totes) { PQ.totes = false; all.forEach(q => PQ.obertes[q.id] = true); } PQ.obertes[id] = !PQ.obertes[id]; Sound.tap(); const y = window.scrollY; pPreguntes(T); window.scrollTo(0, y); });
    $$('[data-pqk]').forEach(b => b.onclick = () => { const id = b.dataset.pqk; if (d.preg[id]) delete d.preg[id]; else { d.preg[id] = true; Sound.good(); } Store.touch(T.id); const y = window.scrollY; pPreguntes(T); window.scrollTo(0, y); });
  }
  $$('[data-pq]').forEach(b => b.onclick = () => { const [k, v] = b.dataset.pq.split(':'); PQ[k] = v; PQ.i = 0; PQ.vist = false; Sound.tap(); pPreguntes(T); });
}

/* ---------- VOCABULARI ---------- */
const VOC = { i: 0, onlyNew: false, flip: false };
function pVocab(T) {
  const d = Store.t(T.id);
  const list = VOC.onlyNew ? T.vocab.filter(v => !d.vocab[v[0]]) : T.vocab;
  const known = T.vocab.filter(v => d.vocab[v[0]]).length;
  if (VOC.i >= list.length) VOC.i = 0;
  const v = list[VOC.i];
  app().innerHTML = `<div class="page-h"><h2>Vocabulari</h2><span class="lead">${known} de ${T.vocab.length} paraules sabudes</span></div>
    <div class="flash-wrap">
      ${v ? `<button class="flash ${VOC.flip ? 'flip' : ''}" type="button" id="card" aria-label="Gira la targeta"><div class="flash-in">
        <div class="face front"><b>${esc(v[0])}</b><small>Toca per a veure què vol dir · ${VOC.i + 1}/${list.length}</small></div>
        <div class="face back"><span>${esc(v[1])}</span><small>${esc(v[0])}</small></div></div></button>
      <div class="flash-nav">
        <button class="btn sec2" type="button" id="prev">Anterior</button>
        <button class="btn sec2" type="button" id="again">Encara no la sé</button>
        <button class="btn" type="button" id="know">Ja la sé</button>
      </div>` : '<div class="card">Molt bé! Ja saps totes les paraules. Desactiva el filtre per a repassar-les.</div>'}
      <label style="display:flex;gap:8px;align-items:center;min-height:44px"><input type="checkbox" id="onlynew" ${VOC.onlyNew ? 'checked' : ''} style="width:22px;height:22px"> Mostra només les que encara no sé</label>
    </div>
    <div class="vocab-list">${T.vocab.map(x => `<div class="${d.vocab[x[0]] ? 'known' : ''}"><b>${esc(x[0])}</b>${esc(x[1])}</div>`).join('')}</div>`;
  const next = () => { VOC.flip = false; VOC.i = (VOC.i + 1) % Math.max(1, (VOC.onlyNew ? T.vocab.filter(x => !d.vocab[x[0]]) : T.vocab).length); pVocab(T); };
  const c = $('#card'); if (c) c.onclick = () => { VOC.flip = !VOC.flip; c.classList.toggle('flip', VOC.flip); Sound.tap(); };
  const k = $('#know'); if (k) k.onclick = () => { d.vocab[v[0]] = true; Store.touch(T.id); Sound.good(); if (VOC.onlyNew) { VOC.flip = false; pVocab(T); } else next(); };
  const a = $('#again'); if (a) a.onclick = () => { delete d.vocab[v[0]]; Store.touch(T.id); next(); };
  const p = $('#prev'); if (p) p.onclick = () => { VOC.flip = false; VOC.i = (VOC.i - 1 + list.length) % list.length; pVocab(T); };
  $('#onlynew').onchange = ev => { VOC.onlyNew = ev.target.checked; VOC.i = 0; VOC.flip = false; pVocab(T); };
}

/* ---------- EXAMEN ---------- */
let EXAM = null;
function pExamen(T) {
  const d = Store.t(T.id);
  if (!EXAM || EXAM.tema !== T.id) {
    const last = d.exams.slice(-5).reverse();
    app().innerHTML = `<div class="page-h"><h2>Examen de prova</h2></div>
      <div class="card"><p style="margin-top:0">12 preguntes triades a l'atzar. Cada vegada que el fas, ixen preguntes diferents. Al final veuràs la nota sobre 10 i les preguntes que has de repassar.</p>
      ${T.examenFocus ? `<div class="exam-modes">
        <button class="btn" type="button" id="startF">⭐ Examen del full del mestre<small>${T.examenFocus.length} preguntes possibles: d'Espanya, de 1808 a hui</small></button>
        <button class="btn sec2" type="button" id="start">Examen de tot el tema<small>Meitat del full i meitat de la resta del tema</small></button>
      </div>` : `<button class="btn" type="button" id="start">Comença l'examen</button>`}</div>
      ${last.length ? `<h3 style="margin:22px 0 10px;font-size:1.15rem">Últims exàmens</h3>${last.map(x => `<div class="prog-row"><span class="ti">${new Date(x.ts).toLocaleDateString('ca', { day: 'numeric', month: 'long' })} <small>${new Date(x.ts).toLocaleTimeString('ca', { hour: '2-digit', minute: '2-digit' })}</small></span><b>${x.nota.toLocaleString('ca')}</b><small>(${x.encerts}/${x.total})</small></div>`).join('')}` : ''}`;
    const mk = pool => pool.map(q => { const ord = shuffle(q[1].map((t, i) => ({ t, i }))); return { q: q[0], ops: ord, c: q[2], exp: q[3] }; });
    $('#start').onclick = () => {
      const pool = T.examenFocus ? shuffle(T.examenFocus).slice(0, 6).concat(shuffle(T.examen).slice(0, 6)) : shuffle(T.examen).slice(0, 12);
      EXAM = { tema: T.id, mode: 'tot', qs: mk(shuffle(pool)), k: 0, ans: [] }; pExamen(T);
    };
    const sf = $('#startF'); if (sf) sf.onclick = () => { EXAM = { tema: T.id, mode: 'full', qs: mk(shuffle(T.examenFocus).slice(0, 12)), k: 0, ans: [] }; pExamen(T); };
    return;
  }
  const E = EXAM;
  if (E.k >= E.qs.length) {
    const ok = E.ans.filter(a => a.ok).length, nota = Math.round(ok / E.qs.length * 100) / 10;
    if (!E.saved) { Store.recordExam(T.id, nota, ok, E.qs.length); E.saved = true; if (nota >= 9) { Sound.win(); burst(); } }
    const wrong = E.qs.map((q, i) => ({ q, a: E.ans[i] })).filter(x => !x.a.ok);
    app().innerHTML = `<div class="page-h"><h2>Resultat</h2></div>
      <div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap"><span class="big-score">${nota.toLocaleString('ca')}</span>
        <div><b>${ok} de ${E.qs.length} encerts</b><p style="margin:4px 0 0">${nota >= 9 ? 'Excel·lent! Estàs preparat per a l\'examen.' : nota >= 7 ? 'Molt bé! Repassa les preguntes que has fallat.' : nota >= 5 ? 'Aprovat! Però encara pots millorar: repassa el resum.' : 'Cal repassar més. Torna al resum i als exercicis.'}</p></div></div>
      ${wrong.length ? `<h3 style="margin:20px 0 6px;font-size:1.15rem">Per a repassar</h3><div class="review">${wrong.map(x => `<div><b>${esc(x.q.q)}</b><br>Resposta correcta: <b>${esc(x.q.ops.find(o => o.i === x.q.c).t)}</b>${x.q.exp ? `<br><span class="hint">${esc(x.q.exp)}</span>` : ''}</div>`).join('')}</div>` : ''}
      <div class="actions"><button class="btn" type="button" id="again">Fes-ne un altre</button><button class="btn sec2" type="button" data-go="resum">Repassa el resum</button></div>`;
    $('#again').onclick = () => { const m = E.mode; EXAM = null; pExamen(T); const b = m === 'full' ? $('#startF') : $('#start'); b && b.click(); };
    return;
  }
  const q = E.qs[E.k], a = E.ans[E.k];
  app().innerHTML = `<div class="q-top"><span>Pregunta ${E.k + 1} de ${E.qs.length}</span><div class="meter"><i style="width:${E.k / E.qs.length * 100}%"></i></div>
      <button class="btn sec2" type="button" id="quit" style="min-height:40px">Eixir</button></div>
    <div class="q-card"><h3>${esc(q.q)}</h3><div class="opts">${q.ops.map(o => {
      const cls = a ? (o.i === q.c ? 'ok' : o.i === a.pick ? 'ko' : '') : '';
      return `<button type="button" class="chip ${cls}" data-o="${o.i}" ${a ? 'disabled' : ''}>${esc(o.t)}</button>`; }).join('')}</div>
      ${a ? `<div class="fb ${a.ok ? 'good' : 'low'}"><span><b style="font-size:1.1rem">${a.ok ? 'Correcte!' : 'No és correcta.'}</b> ${a.ok ? '' : 'La resposta correcta és: <b>' + esc(q.ops.find(o => o.i === q.c).t) + '</b>. '}${esc(q.exp || '')}</span></div>
      <div class="actions"><button class="btn" type="button" id="nx">${E.k + 1 < E.qs.length ? 'Següent' : 'Veure la nota'}</button></div>` : ''}</div>`;
  $$('[data-o]').forEach(b => b.onclick = () => { const pick = +b.dataset.o; E.ans[E.k] = { pick, ok: pick === q.c }; pick === q.c ? Sound.good() : Sound.bad(); pExamen(T); });
  const nx = $('#nx'); if (nx) nx.onclick = () => { E.k++; pExamen(T); };
  $('#quit').onclick = () => { EXAM = null; pExamen(T); };
}

/* ---------- REPTE ---------- */
const MULTI = new Set(['funciona', 'utilitat', 'preguntes', 'respostes', 'conclusio', 'amenaces', 'causes', 'solucions', 'infografia', 'apres']);
function pRepte(T) {
  const d = Store.t(T.id), R = T.repte;
  d.taller = d.taller || {};
  const field = (store, prefix, c) => MULTI.has(c[0]) || prefix === 'tl'
    ? `<textarea id="${prefix}-${c[0]}" data-f="${c[0]}" placeholder="${esc(c[c.length - 1])}">${esc(store[c[0]] || '')}</textarea>`
    : `<input id="${prefix}-${c[0]}" data-f="${c[0]}" placeholder="${esc(c[2])}" value="${esc(store[c[0]] || '')}">`;
  let html = `<div class="page-h"><span class="eyebrow">El nostre repte</span><h2>${esc(R.titol)}</h2></div>
    <p class="lead" style="margin-bottom:16px">${esc(R.intro)}</p>
    <h3 style="font-size:1.15rem;margin-bottom:10px">${esc(R.exemplesTitol || '1. Investiga: invents que ja existeixen')}</h3>
    <div class="two">${R.exemples.map(x => `<div class="box"><b>${esc(x[0])}</b><br>${esc(x[1])}</div>`).join('')}</div>
    <h3 style="font-size:1.15rem;margin:18px 0 10px">${esc(R.formTitol || '2 i 3. Decideix i dissenya el teu invent')}</h3>
    <form class="form card" id="rf" onsubmit="return false">
      ${R.camps.map(c => `<label for="rp-${c[0]}">${esc(c[1])}${field(d.repte, 'rp', c)}</label>`).join('')}
      <span class="saved" id="rsaved"></span>
    </form>
    <p class="hint">${esc(R.peu || '4. Fes un dibuix del teu invent en un full. 5. Explica\'l a la teua família com si fora una exposició a classe (i recorda mantindre una bona postura!).')}</p>`;
  if (T.taller) {
    html += `<h3 style="font-size:1.15rem;margin:26px 0 6px">${esc(T.taller.titol)}</h3>
    <p class="hint" style="margin-bottom:10px">${esc(T.taller.intro)}</p>
    <form class="form card" id="tf" onsubmit="return false">
      ${T.taller.passos.map(p => `<label for="tl-${p[0]}"><span>${esc(p[1])}</span><span style="font-weight:400;color:var(--muted);font-size:.95rem">${esc(p[2])}</span>${field(d.taller, 'tl', p)}</label>`).join('')}
      <span class="saved" id="tsaved"></span>
    </form>`;
  }
  if (T.decaleg) {
    const dec = d.decaleg;
    html += `<h3 style="font-size:1.15rem;margin:26px 0 6px">Taller: el nostre decàleg digital</h3>
    <p class="hint" style="margin-bottom:10px">Tria les 10 normes que et semblen més importants per a relacionar-nos bé, també quan ho fem amb dispositius. Pots afegir-ne de teues.</p>
    <div class="dec-grid">${T.decaleg.concat(dec.propies).map(n => `<button type="button" class="chip ${dec.tria.includes(n) ? 'sel' : ''}" data-dn="${esc(n)}">${esc(n)}</button>`).join('')}</div>
    <form class="form" id="df" style="grid-template-columns:minmax(0,1fr) auto;margin-top:10px;align-items:end"><label for="dnew">Afig una norma teua<input id="dnew" maxlength="90" placeholder="Ex.: Abans de publicar, pensa-ho dues vegades"></label><button class="btn" type="submit">Afig</button></form>
    <div class="poster"><h3>El meu decàleg (${dec.tria.length}/10)</h3>${dec.tria.length ? `<ol>${dec.tria.map(n => `<li>${esc(n)}</li>`).join('')}</ol>` : '<p class="hint">Encara no has triat cap norma.</p>'}</div>`;
  }
  app().innerHTML = html;
  const saver = (formId, store, msgId) => { let tmr; const f = $(formId); if (!f) return;
    f.addEventListener('input', ev => { const k = ev.target.dataset.f; if (!k) return; store[k] = ev.target.value;
      clearTimeout(tmr); tmr = setTimeout(() => { Store.touch(T.id); $(msgId).textContent = 'Guardat'; }, 600); }); };
  saver('#rf', d.repte, '#rsaved'); saver('#tf', d.taller, '#tsaved');
  if (T.decaleg) {
    const dec = d.decaleg;
    $$('[data-dn]').forEach(b => b.onclick = () => {
      const n = b.dataset.dn, i = dec.tria.indexOf(n);
      if (i >= 0) dec.tria.splice(i, 1); else if (dec.tria.length < 10) dec.tria.push(n); else return;
      Sound.tap(); Store.touch(T.id); const y = window.scrollY; pRepte(T); window.scrollTo(0, y);
    });
    $('#df').onsubmit = ev => {
      ev.preventDefault(); const v = $('#dnew').value.trim(); if (!v) return;
      if (!dec.propies.includes(v) && !T.decaleg.includes(v)) dec.propies.push(v);
      if (dec.tria.length < 10 && !dec.tria.includes(v)) dec.tria.push(v);
      Store.touch(T.id); const y = window.scrollY; pRepte(T); window.scrollTo(0, y);
    };
  }
}

/* ---------- PROGRÉS ---------- */
function pProgres(T) {
  const d = Store.t(T.id), ids = allEx(T);
  const fets = ids.filter(i => d.ex[i]).length;
  const stars = ids.reduce((s, i) => s + starsFor(d.ex[i] && d.ex[i].best), 0);
  const best = d.exams.length ? Math.max(...d.exams.map(e => e.nota)) : null;
  const known = T.vocab.filter(v => d.vocab[v[0]]).length;
  const fmt = ts => ts ? new Date(ts).toLocaleDateString('ca', { day: 'numeric', month: 'short' }) : '';
  app().innerHTML = `<div class="page-h"><h2>Progrés</h2><span class="sync">${Store.status === 'nuvol' ? 'Es guarda automàticament al teu compte' : 'Es guarda en aquest dispositiu'}${d.updated ? ' · última activitat: ' + fmt(d.updated) : ''}</span></div>
    <div class="kpis">
      <div class="kpi"><b>${temaPct(T)} %</b><span>del tema completat</span></div>
      <div class="kpi"><b>${fets}/${ids.length}</b><span>exercicis fets</span></div>
      <div class="kpi"><b>${stars}/${ids.length * 3}</b><span>estreles</span></div>
      <div class="kpi"><b>${best == null ? '–' : best.toLocaleString('ca')}</b><span>millor nota d'examen (${d.exams.length} fets)</span></div>
      <div class="kpi"><b>${known}/${T.vocab.length}</b><span>paraules sabudes</span></div>
      ${T.preguntes ? `<div class="kpi"><b>${pregAll(T).filter(q => (d.preg || {})[q.id]).length}/${pregAll(T).length}</b><span>preguntes clau sabudes</span></div>` : ''}
    </div>
    ${T.blocs.map(b => `<h3 style="font-size:1.05rem;color:var(--muted);margin:18px 0 4px">${esc(b.titol)}</h3>
      ${b.ex.map(id => { const r = d.ex[id]; return `<div class="prog-row"><span class="ti">${esc(T.exercicis[id].titol)}<br><small>${r ? `${r.tries} ${r.tries === 1 ? 'intent' : 'intents'} · última vegada ${r.last} % · ${fmt(r.ts)}` : 'Encara no fet'}</small></span>${starsHTML(r ? r.best : null)}</div>`; }).join('')}`).join('')}
    ${d.exams.length ? `<h3 style="font-size:1.05rem;color:var(--muted);margin:22px 0 4px">Exàmens de prova</h3>${d.exams.slice().reverse().map(x => `<div class="prog-row"><span class="ti">${fmt(x.ts)} <small>${new Date(x.ts).toLocaleTimeString('ca', { hour: '2-digit', minute: '2-digit' })}</small></span><b>${x.nota.toLocaleString('ca')}</b><small>(${x.encerts}/${x.total})</small></div>`).join('')}` : ''}
    <div style="margin-top:30px" id="rz"><button class="btn danger" type="button" id="reset">Esborra el progrés d'aquest tema</button></div>`;
  $('#reset').onclick = () => {
    $('#rz').innerHTML = `<div class="card"><b>Segur que vols esborrar tot el progrés del tema ${T.num}?</b><p class="hint">No es pot desfer.</p><div class="actions"><button class="btn danger" type="button" id="yes">Sí, esborra-ho</button><button class="btn sec2" type="button" id="no">No, cancel·la</button></div></div>`;
    $('#yes').onclick = () => { Store.reset(T.id); pProgres(T); };
    $('#no').onclick = () => pProgres(T);
  };
}

/* ---------- esdeveniments globals ---------- */
document.addEventListener('click', ev => {
  const s = ev.target.closest('[data-sec]'); if (s) { Sound.tap(); if (s.dataset.sec === 'examen' && cur.sec !== 'examen') EXAM = null; return go(s.dataset.sec); }
  const t = ev.target.closest('[data-tema]'); if (t) { Sound.tap(); cur.tema = t.dataset.tema; EXAM = null; VOC.i = 0; VOC.flip = false; return go('inici'); }
  const g = ev.target.closest('[data-go]'); if (g) { Sound.tap(); return go(g.dataset.go); }
  const x = ev.target.closest('button[data-ex]'); if (x && !ev.target.closest('.cami')) { Sound.tap(); return go('exercicis', x.dataset.ex); }
  const j = ev.target.closest('[data-jump]'); if (j) { const el = $('#r-' + j.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; }
  const r = ev.target.closest('[data-read]');
  if (r) { const d = Store.t(cur.tema), id = r.dataset.read; d.read[id] = !d.read[id]; Store.touch(cur.tema); r.classList.toggle('done', !!d.read[id]); r.textContent = d.read[id] ? 'Llegit' : 'Marca com a llegit'; const tb = $(`[data-jump="${id}"]`); if (tb) tb.classList.toggle('done', !!d.read[id]); if (d.read[id]) Sound.good(); return; }
  const l = ev.target.closest('[data-lab]'); if (l) { Sound.tap(); return go('lab', l.dataset.lab); }
});
document.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[role="button"]')) { ev.preventDefault(); ev.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
$('#snd').addEventListener('click', () => { Sound.toggle(); $('#snd').innerHTML = Sound.on ? ICON.sndOn : ICON.sndOff; Sound.tap(); });

function boot() {
  Sound.init(); readHash(); render();
  Store.init(() => { if (!['examen', 'repte', 'lab'].includes(cur.sec) && !(cur.sec === 'exercicis' && cur.sub)) render(); });
}
