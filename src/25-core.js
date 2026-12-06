/* ==========================================================
   NUCLI: utilitats, so, emmagatzematge del progrés
   ========================================================== */
const TEMES = [];
var IMG = window.IMG || {};
/* figura amb imatge del llibre (domini públic) */
const fig = (k, cap, cls = '') => `<figure class="fig ${cls}"><img src="${IMG[k] || ''}" alt="${String(cap).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;')}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PAIR_COLORS = ['#127F78', '#DD5444', '#7A5BD0', '#E0952A', '#2F6FD0', '#B0458C', '#3F8F3A'];

const ICON = {
  inici: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  resum: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 9h6M8 13h6"/></svg>',
  lab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/></svg>',
  exercicis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/></svg>',
  vocab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
  examen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  repte: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>',
  temps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20M6 8v8M12 6v12M18 9v6"/></svg>',
  preguntes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.3 9a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.5-2.7 4"/><path d="M12 17.5h.01"/></svg>',
  progres: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  sndOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  sndOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>',
  play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>'
};
const star = on => `<svg viewBox="0 0 24 24"><path class="${on ? 'st-on' : 'st-off'}" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;
const starsFor = pct => pct == null ? 0 : pct >= 100 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
const starsHTML = pct => `<span class="stars" aria-label="${starsFor(pct)} estreles">${[1, 2, 3].map(i => star(i <= starsFor(pct))).join('')}</span>`;

/* ---------- So (WebAudio, només després d'un toc) ---------- */
const Sound = {
  on: true, ctx: null,
  init() { try { this.on = localStorage.getItem('cm-snd') !== '0'; } catch (e) {} },
  toggle() { this.on = !this.on; try { localStorage.setItem('cm-snd', this.on ? '1' : '0'); } catch (e) {} },
  tone(freqs, dur = .12, type = 'sine', gap = .09) {
    if (!this.on) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = this.ctx.currentTime;
      freqs.forEach((f, i) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, t0 + i * gap);
        g.gain.exponentialRampToValueAtTime(.18, t0 + i * gap + .02);
        g.gain.exponentialRampToValueAtTime(.0001, t0 + i * gap + dur);
        o.connect(g).connect(this.ctx.destination);
        o.start(t0 + i * gap); o.stop(t0 + i * gap + dur + .05);
      });
    } catch (e) {}
  },
  tap() { this.tone([660], .06, 'triangle'); },
  good() { this.tone([660, 880], .14, 'triangle'); },
  bad() { this.tone([300, 220], .16, 'sine'); },
  win() { this.tone([523, 659, 784, 1046], .18, 'triangle', .11); }
};

function burst() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const b = document.createElement('div'); b.className = 'burst';
  const cols = ['var(--nerve)', 'var(--teal)', 'var(--sun)', 'var(--ok)'];
  for (let i = 0; i < 46; i++) {
    const s = document.createElement('i');
    s.style.left = (40 + Math.random() * 20) + '%'; s.style.top = '45%';
    s.style.background = cols[i % 4];
    s.style.setProperty('--dx', (Math.random() * 700 - 350) + 'px');
    s.style.setProperty('--dy', (Math.random() * 600 - 380) + 'px');
    s.style.animationDelay = (Math.random() * .15) + 's';
    b.appendChild(s);
  }
  document.body.appendChild(b); setTimeout(() => b.remove(), 1800);
}

/* ---------- Progrés: base de dades de l'artifact + còpia local ---------- */
const Store = {
  data: {}, db: null, status: 'local', queue: Promise.resolve(), timers: {},
  blank() { return { ex: {}, exams: [], vocab: {}, read: {}, repte: {}, taller: {}, decaleg: { tria: [], propies: [] }, preg: {}, updated: null }; },
  t(id) { return this.data[id] || (this.data[id] = this.blank()); },
  loadLocal() {
    try { const raw = localStorage.getItem('cm-progres'); if (raw) this.data = JSON.parse(raw) || {}; } catch (e) { this.data = {}; }
  },
  saveLocal() { try { localStorage.setItem('cm-progres', JSON.stringify(this.data)); } catch (e) {} },
  merge(local, remote) {
    const out = Object.assign(this.blank(), remote || {});
    if (!local) return out;
    for (const [k, v] of Object.entries(local.ex || {})) {
      const r = out.ex[k];
      if (!r || (v.ts || '') > (r.ts || '')) out.ex[k] = Object.assign({}, r || {}, v, { best: Math.max(v.best || 0, (r && r.best) || 0) });
    }
    const seen = new Set(out.exams.map(e => e.ts));
    (local.exams || []).forEach(e => { if (!seen.has(e.ts)) out.exams.push(e); });
    out.exams.sort((a, b) => a.ts < b.ts ? -1 : 1); out.exams = out.exams.slice(-30);
    out.vocab = Object.assign({}, local.vocab || {}, out.vocab || {});
    out.read = Object.assign({}, local.read || {}, out.read || {});
    out.preg = Object.assign({}, local.preg || {}, out.preg || {});
    if ((local.updated || '') > (out.updated || '')) { out.repte = local.repte || out.repte; out.decaleg = local.decaleg || out.decaleg; }
    return out;
  },
  async init(onChange) {
    this.loadLocal();
    try {
      if (!window.claude || typeof window.claude.use !== 'function') return;
      const db = await window.claude.use('db');
      if (!db) return;
      this.db = db;
      for (const tm of TEMES) {
        const snap = await db.doc('progres/' + tm.id).get();
        const remote = snap.exists ? snap.data() : null;
        this.data[tm.id] = this.merge(this.data[tm.id], remote ? JSON.parse(JSON.stringify(remote)) : null);
      }
      this.status = 'nuvol'; this.saveLocal(); onChange && onChange();
    } catch (e) { this.db = null; this.status = 'local'; }
  },
  touch(id) {
    const d = this.t(id); d.updated = new Date().toISOString();
    this.saveLocal();
    if (!this.db) return;
    clearTimeout(this.timers[id]);
    this.timers[id] = setTimeout(() => {
      const body = JSON.parse(JSON.stringify(this.t(id)));
      this.queue = this.queue.then(() => this.db.doc('progres/' + id).set(body)).catch(() => {});
    }, 700);
  },
  recordEx(tid, eid, pct) {
    const d = this.t(tid); const r = d.ex[eid] || { best: 0, tries: 0 };
    r.tries++; r.last = pct; r.best = Math.max(r.best, pct); r.ts = new Date().toISOString();
    d.ex[eid] = r; this.touch(tid);
  },
  recordExam(tid, nota, encerts, total) {
    const d = this.t(tid); d.exams.push({ ts: new Date().toISOString(), nota, encerts, total });
    d.exams = d.exams.slice(-30); this.touch(tid);
  },
  reset(tid) { this.data[tid] = this.blank(); this.touch(tid); }
};
