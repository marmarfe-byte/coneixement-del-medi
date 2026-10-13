/* ==========================================================
   LABORATORI 3D (Three.js r147 + OrbitControls)
   ========================================================== */
const LAB = (() => {
  let st = null;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const wp = o => o.getWorldPosition(new THREE.Vector3());
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .55, metalness: 0 }, o));
  const curve = pts => new THREE.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : V(...p)));
  const tube = (pts, r, m, seg = 64, rs = 10) => { const c = curve(pts); const me = new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, rs, false), m); me.userData.curve = c; return me; };
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* polilínia amb paràmetre per longitud */
  class Poly {
    constructor(pts) { this.p = pts.map(p => p.isVector3 ? p.clone() : V(...p)); this.L = [0]; for (let i = 1; i < this.p.length; i++) this.L.push(this.L[i - 1] + this.p[i].distanceTo(this.p[i - 1])); this.len = this.L[this.L.length - 1]; }
    at(k) { const d = Math.min(Math.max(k, 0), 1) * this.len; let i = 1; while (i < this.L.length - 1 && this.L[i] < d) i++; const s = (d - this.L[i - 1]) / ((this.L[i] - this.L[i - 1]) || 1); return this.p[i - 1].clone().lerp(this.p[i], s); }
    sample(n) { return Array.from({ length: n + 1 }, (_, i) => this.at(i / n)); }
  }
  function glow(color = 0xff6a55, r = .05) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color })));
    g.add(new THREE.Mesh(new THREE.SphereGeometry(r * 2.2, 20, 14), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .28, depthWrite: false })));
    g.visible = false; return g;
  }
  /* línia temporal de passos amb subtítols */
  class Timeline {
    constructor(ctx, steps, onDone) { this.ctx = ctx; this.steps = steps; this.i = -1; this.t = 0; this.onDone = onDone; }
    start() { this.i = 0; this.t = 0; this.enter(); this.ctx.timeline = this; }
    enter() { const s = this.steps[this.i]; this.ctx.caption(s.cap || ''); if (s.part) this.ctx.select(s.part, true); s.start && s.start(); }
    update(dt) {
      if (this.i < 0 || this.i >= this.steps.length) return;
      const s = this.steps[this.i]; this.t += dt; const k = Math.min(this.t / s.dur, 1);
      s.tick && s.tick(k, dt);
      if (k >= 1) { s.end && s.end(); this.i++; this.t = 0; if (this.i < this.steps.length) this.enter(); else { this.ctx.timeline = null; this.onDone && this.onDone(); } }
    }
  }

  /* ======================= ESCENES ======================= */
  const SCENES = {};

  /* ---------- L'ULL ---------- */
  SCENES.ull = ctx => {
    const { scene } = ctx;
    const plane = new THREE.Plane(V(-1, 0, 0), 0); const C = [plane];
    const eye = new THREE.Group(); scene.add(eye);
    const sclG = new THREE.SphereGeometry(1, 72, 48, 0, Math.PI * 2, .13 * Math.PI, .87 * Math.PI); sclG.rotateX(Math.PI / 2);
    const scl = new THREE.Mesh(sclG, mat(0xF6F4EE, { side: THREE.DoubleSide, clippingPlanes: C })); eye.add(scl);
    const retG = new THREE.SphereGeometry(.965, 72, 36, 0, Math.PI * 2, 0, .62 * Math.PI); retG.rotateX(-Math.PI / 2);
    const ret = new THREE.Mesh(retG, mat(0xD9483B, { side: THREE.DoubleSide, clippingPlanes: C, roughness: .7 })); eye.add(ret);
    const vit = new THREE.Mesh(new THREE.SphereGeometry(.95, 48, 32), mat(0xFFE9D6, { transparent: true, opacity: .18, depthWrite: false, clippingPlanes: C })); eye.add(vit);
    const corG = new THREE.SphereGeometry(.42, 48, 24, 0, Math.PI * 2, 0, .42 * Math.PI); corG.rotateX(Math.PI / 2);
    const cor = new THREE.Mesh(corG, mat(0xBFE6F7, { transparent: true, opacity: .35, side: THREE.DoubleSide, clippingPlanes: C, roughness: .1 })); cor.position.z = .62; eye.add(cor);
    const iris = new THREE.Mesh(new THREE.RingGeometry(.1, .37, 56), mat(0x4F86B5, { side: THREE.DoubleSide, clippingPlanes: C })); iris.position.z = .86; eye.add(iris);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(.28, 48, 32), mat(0xCFEFFF, { transparent: true, opacity: .8, clippingPlanes: C, roughness: .15, side: THREE.DoubleSide })); lens.scale.set(1, 1, .48); lens.position.z = .71; eye.add(lens);
    const nerG = new THREE.CylinderGeometry(.13, .15, 1.3, 32); nerG.rotateX(Math.PI / 2);
    const ner = new THREE.Mesh(nerG, mat(0xF2CF6B, { clippingPlanes: C, side: THREE.DoubleSide })); ner.position.z = -1.55; eye.add(ner);

    /* cara del tall: el dibuix de la secció sobre el pla x=0 */
    const cap = new THREE.Group(); cap.rotation.y = Math.PI / 2; cap.position.x = .003; scene.add(cap);
    const flat = (geo, color, u = 0, v = 0, z = 0, su = 1, sv = 1) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })); m.position.set(u, v, z); m.scale.set(su, sv, 1); cap.add(m); return m; };
    const cVit = flat(new THREE.CircleGeometry(.95, 64), 0xFDEFE3);
    const cScl = flat(new THREE.RingGeometry(.955, 1.0, 96, 1, -.87 * Math.PI, 1.74 * Math.PI), 0xDCE3E0, 0, 0, .001);
    const cRet = flat(new THREE.RingGeometry(.915, .96, 96, 1, -.62 * Math.PI, 1.24 * Math.PI), 0xD9483B, 0, 0, .002);
    const cNer = flat(new THREE.PlaneGeometry(1.25, .27), 0xF2CF6B, 1.58, 0, -.001);
    const cLens = flat(new THREE.CircleGeometry(.28, 48), 0xA9DBF2, -.71, 0, .003, .48, 1);
    const cIr1 = flat(new THREE.PlaneGeometry(.045, .27), 0x4F86B5, -.86, .235, .004), cIr2 = flat(new THREE.PlaneGeometry(.045, .27), 0x4F86B5, -.86, -.235, .004);
    const cCor = flat(new THREE.RingGeometry(.405, .43, 64, 1, Math.PI - .42 * Math.PI, .84 * Math.PI), 0x8CCBE6, -.62, 0, .004);
    const tree = () => { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, .3, 12), mat(0x8B5A2B)); tr.position.y = -.05; const fo = new THREE.Mesh(new THREE.ConeGeometry(.18, .45, 20), mat(0x3FA34D)); fo.position.y = .3; g.add(tr, fo); return g; };
    const t1 = tree(); t1.position.set(0, -.08, 2.4); scene.add(t1);
    const img = tree(); img.scale.setScalar(.55); img.rotation.z = Math.PI; img.position.set(.03, -.02, -.9); img.visible = false; scene.add(img);

    const rays = [new Poly([[.02, .5, 2.4], [.02, .06, .9], [.02, .03, .72], [.02, -.34, -.9]]), new Poly([[.02, -.2, 2.4], [.02, -.05, .9], [.02, -.02, .72], [.02, .24, -.92]])];
    const PUP = (rays[0].L[1]) / rays[0].len;
    const lines = rays.map(r => { const g = new THREE.BufferGeometry().setFromPoints(r.sample(200)); g.setDrawRange(0, 0); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xE9A824 })); scene.add(l); return l; });
    const photons = rays.map(() => Array.from({ length: 6 }, () => { const g = glow(0xF2A900, .014); scene.add(g); return g; }));
    const pulse = glow(0xFF6A55, .06); scene.add(pulse);
    const nervePath = new Poly([[0, 0, -.95], [0, 0, -2.2], [0, .1, -2.8]]);
    const drawRays = (a, b, k) => { const f = a + (b - a) * k; lines.forEach(l => l.geometry.setDrawRange(0, Math.floor(f * 200) + 1)); photons.forEach((arr, ri) => arr.forEach((p, j) => { const kk = f - j * .035; p.visible = kk > a - .01 && kk > 0; p.position.copy(rays[ri].at(kk)); })); };

    let clipT = 0, clipTarget = 0;
    return {
      cam: [3.6, .8, 1.3], target: [0, 0, .45],
      intro: { titol: 'Com veiem?', text: 'Aquest ull està tallat per la meitat perquè pugues veure com és per dins. La part de davant (on hi ha la pupil·la) mira cap a l\'arbre.', sabies: 'La imatge es forma a la retina cap per avall. El cervell la gira i per això veiem les coses del dret!' },
      parts: {
        pupilla: { name: 'Pupil·la', desc: 'És el forat per on entra la llum a l\'ull. Es fa més gran quan hi ha poca llum i més xicoteta quan n\'hi ha molta.', meshes: [iris, cIr1, cIr2], anchor: V(0, 0, .9), off: [-120, -10] },
        cristalli: { name: 'Cristal·lí', desc: 'És una «lent» transparent. La llum el travessa i ell la concentra perquè arribe ben enfocada a la retina.', meshes: [lens, cLens], anchor: V(0, -.08, .71), off: [10, 90] },
        retina: { name: 'Retina', desc: 'Capa del fons de l\'ull on hi ha els receptors de la llum. Es comunica amb el cervell a través del nervi òptic.', meshes: [ret, cRet], anchor: V(0, .62, -.72), off: [50, -50] },
        nervi: { name: 'Nervi òptic', desc: 'Porta la informació de la retina fins al cervell.', meshes: [ner, cNer], anchor: V(0, -.1, -1.8), off: [30, 60] },
        iris: { name: 'Iris', extra: true, desc: 'La part de color de l\'ull. Envolta la pupil·la i la fa més gran o més xicoteta.', meshes: [iris, cIr1, cIr2], anchor: V(0, .3, .86), off: [50, -100] },
        cornia: { name: 'Còrnia', extra: true, desc: 'Capa transparent que protegeix la part de davant de l\'ull.', meshes: [cor, cCor], anchor: V(0, -.3, .98), off: [-70, 40] }
      },
      buttons: [
        { id: 'go', label: 'Fes entrar la llum', cls: 'hot', play: true, on: () => {
          img.visible = false; pulse.visible = false; drawRays(0, 0, 0);
          new Timeline(ctx, [
            { cap: 'La llum que ve de l\'arbre entra a l\'ull per la pupil·la.', part: 'pupilla', dur: 2.6, tick: k => drawRays(0, PUP, k) },
            { cap: 'Travessa el cristal·lí, que la concentra i la porta cap a la retina.', part: 'cristalli', dur: 2.2, tick: k => drawRays(PUP, 1, k), end: () => photons.flat().forEach(p => p.visible = false) },
            { cap: 'A la retina es forma la imatge… cap per avall! Ací estan els receptors de la llum.', part: 'retina', dur: 2.6, start: () => { img.visible = true; } },
            { cap: 'El nervi òptic porta la informació al cervell.', part: 'nervi', dur: 2.2, start: () => pulse.visible = true, tick: k => pulse.position.copy(nervePath.at(k)), end: () => pulse.visible = false },
            { cap: 'El cervell interpreta la informació i gira la imatge: veus un arbre!', dur: 2.6 }
          ], () => ctx.caption('Toca «Fes entrar la llum» per a tornar-ho a veure.')).start();
        } },
        { id: 'cut', label: 'Ull sencer', cls: 'alt', on: () => { clipTarget = clipTarget ? 0 : 1; ctx.setBtn('cut', clipTarget ? 'Talla l\'ull' : 'Ull sencer'); } }
      ],
      update(dt) { clipT += (clipTarget - clipT) * Math.min(1, dt * 4); plane.constant = clipT * 3; cap.visible = clipT < .02; }
    };
  };

  /* ---------- L'ORELLA ---------- */
  SCENES.orella = ctx => {
    const { scene } = ctx;
    const plane = new THREE.Plane(V(0, 0, -1), 0); const C = [plane];
    const head = new THREE.Mesh(new THREE.BoxGeometry(4.1, 2.3, 2.3), mat(0xE8DCCF, { transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide, clippingPlanes: C })); head.position.set(.5, .1, 0); head.visible = false; scene.add(head);
    const sh = new THREE.Shape(); sh.moveTo(0, -.55); sh.bezierCurveTo(-.32, -.5, -.4, .1, -.25, .45); sh.bezierCurveTo(-.1, .78, .34, .72, .38, .35); sh.bezierCurveTo(.42, .1, .22, 0, .2, -.2); sh.bezierCurveTo(.18, -.42, .12, -.56, 0, -.55);
    const pinG = new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 3, curveSegments: 24 });
    const pin = new THREE.Mesh(pinG, mat(0xD9967A, { roughness: .6 })); pin.rotation.y = .5; pin.position.set(-1.74, .12, -.02); scene.add(pin);
    const canal = tube([[-1.66, .02, 0], [-1.2, .06, 0], [-.6, 0, 0], [-.03, 0, 0]], .15, mat(0xE29A7C, { side: THREE.DoubleSide, clippingPlanes: C }), 48, 24); scene.add(canal);
    const drumG = new THREE.CircleGeometry(.17, 40); drumG.rotateY(Math.PI / 2);
    const drum = new THREE.Mesh(drumG, mat(0xD46A5E, { side: THREE.DoubleSide })); scene.add(drum);
    const bone = mat(0xF1E7D8, { roughness: .45 });
    const oss = new THREE.Group(); scene.add(oss);
    const m1 = new THREE.Mesh(new THREE.CapsuleGeometry(.035, .2, 4, 10), bone); m1.position.set(.07, .09, 0); m1.rotation.z = .35;
    const m1h = new THREE.Mesh(new THREE.SphereGeometry(.065, 16, 12), bone); m1h.position.set(.11, .22, 0);
    const m2 = new THREE.Mesh(new THREE.SphereGeometry(.065, 16, 12), bone); m2.position.set(.22, .22, 0);
    const m2l = new THREE.Mesh(new THREE.CapsuleGeometry(.028, .14, 4, 10), bone); m2l.position.set(.26, .11, 0); m2l.rotation.z = -.3;
    const m3 = new THREE.Mesh(new THREE.TorusGeometry(.06, .018, 8, 20, Math.PI), bone); m3.position.set(.34, .05, 0); m3.rotation.z = -Math.PI / 2;
    const m3f = new THREE.Mesh(new THREE.BoxGeometry(.03, .14, .07), bone); m3f.position.set(.41, .05, 0);
    oss.add(m1, m1h, m2, m2l, m3, m3f);
    const lil = mat(0xC59BD9, { roughness: .45 });
    const cpts = []; for (let i = 0; i <= 140; i++) { const t = i / 140, a = Math.PI + t * 2.6 * Math.PI * 2, r = .3 * (1 - .72 * t); cpts.push(V(.93 + r * Math.cos(a), -.14 + r * Math.sin(a), -.22 * t)); }
    const coch = tube(cpts, .062, lil, 220, 12); scene.add(coch);
    const vest = new THREE.Mesh(new THREE.SphereGeometry(.1, 20, 14), lil); vest.position.set(.53, .02, 0); scene.add(vest);
    const canals = new THREE.Group(); scene.add(canals);
    [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]].forEach((r, i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(.14, .024, 8, 36), lil); t.rotation.set(...r); t.position.set(.58 + i * .06, .34, i * .04 - .04); canals.add(t); });
    const nerve = tube([[.94, -.15, -.12], [1.4, -.05, -.06], [1.9, .12, 0], [2.4, .3, 0]], .065, mat(0xF2CF6B), 48); scene.add(nerve);
    const spk = new THREE.Group(); const sb = new THREE.Mesh(new THREE.BoxGeometry(.3, .4, .4), mat(0x2E3A38)); const sc = new THREE.Mesh(new THREE.ConeGeometry(.2, .18, 24, 1, true), mat(0x9AA8A4, { side: THREE.DoubleSide })); sc.rotation.z = -Math.PI / 2; sc.position.x = .22; spk.add(sb, sc); spk.position.set(-2.9, .15, .25); scene.add(spk);

    const wavePath = new Poly([[-2.6, .15, .22], [-1.7, .03, 0], [-.05, 0, 0]]);
    const waves = []; let emitting = false, emitT = 0, vib = 0;
    const ringG = new THREE.TorusGeometry(1, .012, 6, 56); ringG.rotateY(Math.PI / 2);
    const spawn = () => { const m = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: 0x127F78, transparent: true, opacity: .9 })); m.userData.k = 0; scene.add(m); waves.push(m); };
    const pulse = glow(0xFF6A55, .055); scene.add(pulse);
    const nervePoly = new Poly([[.94, -.15, -.12], [1.4, -.05, -.06], [1.9, .12, 0], [2.6, .36, 0]]);
    let cochGlow = 0;
    return {
      cam: [-1.6, 1.0, 4.1], target: [-.3, 0, 0],
      intro: { titol: 'Com sentim?', text: 'L\'orella està tallada perquè pugues veure el conducte auditiu per dins. A l\'esquerra hi ha un altaveu que fa sons.', sabies: 'La cadena d\'ossets la formen el martell, l\'enclusa i l\'estrep: són els ossos més xicotets del cos. L\'estrep fa uns 3 mil·límetres!' },
      parts: {
        orella: { name: 'Orella (pavelló)', desc: 'La part de fora que veiem. Recull els sons i els fa entrar cap a dins.', meshes: [pin], anchor: V(-1.75, .45, .1), off: [-30, -50] },
        conducte: { name: 'Conducte auditiu', desc: 'Tub per on viatgen els sons fins a arribar al timpà.', meshes: [canal], anchor: V(-.9, -.12, 0), off: [0, 70] },
        timpa: { name: 'Timpà', desc: 'Una membrana fina que vibra quan hi arriben els sons, com la pell d\'un tambor.', meshes: [drum], anchor: V(0, -.15, 0), off: [-10, 90] },
        ossets: { name: 'Cadena d\'ossets', desc: 'Tres ossos menuts (martell, enclusa i estrep) que passen les vibracions del timpà al caragol.', meshes: [m1, m1h, m2, m2l, m3, m3f], anchor: V(.2, .26, 0), off: [-20, -90] },
        caragol: { name: 'Caragol', desc: 'Té forma de caragol. Ací estan els receptors de l\'oïda, que converteixen les vibracions en informació per al cervell.', meshes: [coch], anchor: V(.93, -.42, 0), off: [10, 70] },
        nervi: { name: 'Nervi auditiu', desc: 'Porta la informació del caragol fins al cervell.', meshes: [nerve], anchor: V(1.9, .12, 0), off: [30, -60] },
        canals: { name: 'Canals semicirculars', extra: true, desc: 'Tres tubs en forma d\'anell que ens ajuden a mantindre l\'equilibri.', meshes: canals.children, anchor: V(.64, .48, 0), off: [60, -70] }
      },
      buttons: [{ id: 'go', label: 'Fes sonar l\'altaveu', cls: 'hot', play: true, on: () => {
        new Timeline(ctx, [
          { cap: 'L\'altaveu fa un so. L\'orella el recull i entra pel conducte auditiu.', part: 'conducte', dur: 3, start: () => { emitting = true; } },
          { cap: 'Les ones arriben al timpà i el fan vibrar.', part: 'timpa', dur: 2.2, start: () => { vib = 1; } },
          { cap: 'La vibració passa per la cadena d\'ossets: martell, enclusa i estrep.', part: 'ossets', dur: 2.2, end: () => { emitting = false; } },
          { cap: 'Arriba al caragol. Els seus receptors capten la vibració.', part: 'caragol', dur: 2.4, start: () => { pulse.visible = true; }, tick: k => { pulse.position.copy(coch.userData.curve.getPointAt(k)); cochGlow = 1; } },
          { cap: 'El nervi auditiu porta la informació al cervell.', part: 'nervi', dur: 2, tick: k => pulse.position.copy(nervePoly.at(k)), end: () => { pulse.visible = false; vib = 0; cochGlow = 0; } },
          { cap: 'El cervell interpreta la informació: és música!', dur: 2.4 }
        ], () => ctx.caption('Toca «Fes sonar l\'altaveu» per a tornar-ho a sentir.')).start();
      } }],
      update(dt, t) {
        if (emitting) { emitT += dt; if (emitT > .32) { emitT = 0; spawn(); } }
        for (let i = waves.length - 1; i >= 0; i--) {
          const w = waves[i]; w.userData.k += dt / 2.4; const k = w.userData.k;
          if (k >= 1) { scene.remove(w); w.material.dispose(); waves.splice(i, 1); if (!vib && !ctx.timeline) { } continue; }
          w.position.copy(wavePath.at(k)); const inside = k > .47; const r = inside ? .12 : .12 + Math.sin(k / .47 * Math.PI) * .32;
          w.scale.setScalar(r); w.material.opacity = inside ? .85 : .5 + .4 * (1 - k);
        }
        const v = vib ? Math.sin(t * 38) : 0;
        drum.position.x = v * .02; oss.position.x = vib ? Math.sin(t * 38 - .8) * .014 : 0;
        if (spk) sc.position.x = .22 + (emitting ? Math.sin(t * 30) * .015 : 0);
        coch.material.emissive.setHex(cochGlow ? 0x5a2a6a : (ctx.sel === 'caragol' ? 0x553322 : 0)); coch.material.emissiveIntensity = cochGlow ? .5 + .4 * Math.sin(t * 10) : (ctx.sel === 'caragol' ? .35 : 0);
      }
    };
  };

  /* ---------- SISTEMA NERVIÓS ---------- */
  SCENES.nervios = ctx => {
    const { scene } = ctx;
    const skin = mat(0xD9A989, { transparent: true, opacity: .2, depthWrite: false, roughness: .8 });
    const yel = 0xF2C14E, nerC = 0xF6D776;
    const body = new THREE.Group(); scene.add(body);
    const add = (geo, m, pos, par = body, sc) => { const me = new THREE.Mesh(geo, m); me.position.set(...pos); if (sc) me.scale.set(...sc); par.add(me); return me; };
    add(new THREE.SphereGeometry(.3, 32, 24), skin, [0, 1.6, 0], body, [1, 1.08, 1.05]);
    add(new THREE.CylinderGeometry(.1, .12, .22, 16), skin, [0, 1.27, 0]);
    add(new THREE.CapsuleGeometry(.33, .55, 8, 20), skin, [0, .8, 0], body, [1.1, 1, .62]);
    add(new THREE.SphereGeometry(.3, 24, 16), skin, [0, .38, 0], body, [1.1, .6, .7]);
    const brainG = new THREE.SphereGeometry(.23, 72, 48); const pa = brainG.attributes.position, vv = new THREE.Vector3();
    for (let i = 0; i < pa.count; i++) { vv.fromBufferAttribute(pa, i).normalize(); const f = 1 + .05 * Math.sin(16 * vv.x + 4 * vv.y) * Math.sin(13 * vv.y + 6 * vv.z) + .03 * Math.sin(22 * vv.z + 9 * vv.x); pa.setXYZ(i, vv.x * .23 * f, vv.y * .23 * f, vv.z * .23 * f); }
    brainG.computeVertexNormals();
    const brainM = mat(0xEE9A9A, { roughness: .75 });
    const brain = add(brainG, brainM, [0, 1.64, -.02], body, [1, .8, 1.15]);
    const cereb = add(new THREE.SphereGeometry(.085, 24, 16), brainM, [0, 1.49, -.16], body, [1.3, .8, 1]);
    const spM = mat(yel, { roughness: .5 });
    const spinal = tube([[0, 1.47, -.1], [0, 1.2, -.13], [0, .9, -.16], [0, .6, -.13], [0, .36, -.1]], .032, spM, 48); body.add(spinal);
    const nerM = mat(nerC, { roughness: .5 });
    const nerves = [];
    const nv = (pts, par = body, r = .013) => { const t = tube(pts, r, nerM, 40, 6); par.add(t); nerves.push(t); return t; };
    [1.05, .9, .75, .6].forEach(y => [-1, 1].forEach(s => nv([[0, y, -.15], [s * .22, y - .04, -.06], [s * .32, y - .1, .08]], body, .009)));
    const eyeM = mat(0xffffff, { roughness: .3 });
    [-1, 1].forEach(s => { add(new THREE.SphereGeometry(.035, 16, 12), eyeM, [s * .1, 1.6, .27]); nv([[s * .1, 1.6, .24], [s * .05, 1.61, .12], [0, 1.62, .02]], body, .01); });
    const limbs = {};
    [-1, 1].forEach(s => {
      const sh = new THREE.Group(); sh.position.set(s * .42, 1.12, 0); sh.rotation.z = s * .12; body.add(sh);
      add(new THREE.CapsuleGeometry(.085, .36, 6, 14), skin, [s * .02, -.25, 0], sh);
      const el = new THREE.Group(); el.position.set(s * .04, -.5, 0); sh.add(el);
      add(new THREE.CapsuleGeometry(.075, .34, 6, 14), skin, [0, -.24, 0], el);
      add(new THREE.SphereGeometry(.085, 16, 12), skin, [0, -.52, .01], el, [1, 1.25, .6]);
      const hand = new THREE.Object3D(); hand.position.set(0, -.55, .03); el.add(hand);
      nv([[0, 1.22, -.13], [s * .2, 1.2, -.05], [s * .42, 1.12, 0]]);
      nv([[0, 0, 0], [s * .02, -.25, .025], [s * .04, -.5, 0]], sh);
      nv([[0, 0, 0], [0, -.25, .03], [0, -.5, .01]], el); [-.035, 0, .035].forEach(dx => nv([[0, -.5, .01], [dx, -.58, .03], [dx * 1.3, -.64, .03]], el, .008));
      const hip = new THREE.Group(); hip.position.set(s * .16, .3, 0); body.add(hip);
      add(new THREE.CapsuleGeometry(.11, .5, 6, 14), skin, [0, -.36, 0], hip);
      const kn = new THREE.Group(); kn.position.set(0, -.72, 0); hip.add(kn);
      add(new THREE.CapsuleGeometry(.09, .48, 6, 14), skin, [0, -.34, 0], kn);
      add(new THREE.BoxGeometry(.13, .07, .26), skin, [0, -.72, .07], kn);
      nv([[0, .38, -.1], [s * .1, .34, -.04], [s * .16, .3, 0]]);
      nv([[0, 0, 0], [0, -.36, .035], [0, -.72, 0]], hip);
      nv([[0, 0, 0], [0, -.34, .04], [0, -.68, .02], [0, -.72, .14]], kn);
      limbs[s] = { sh, el, hand };
    });
    const R = limbs[1];
    const pulse = glow(0xFF6A55, .045); scene.add(pulse);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.1, 24, 16), mat(0xF08A24, { roughness: .4 })); ball.visible = false; scene.add(ball);
    const cactus = new THREE.Group(); const cb = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .22, 6, 12), mat(0x3E9A4D)); cactus.add(cb);
    for (let i = 0; i < 10; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(.006, .06, 4), mat(0xF5F0DC)); const a = i * 2.3, y = -.12 + i * .026; sp.position.set(Math.cos(a) * .075, y, Math.sin(a) * .075); sp.lookAt(Math.cos(a) * 2, y, Math.sin(a) * 2); sp.rotateX(Math.PI / 2); cactus.add(sp); }
    cactus.visible = false; scene.add(cactus);
    let colorMode = false;
    const paint = () => { brainM.color.setHex(colorMode ? 0xDD5444 : 0xEE9A9A); spM.color.setHex(colorMode ? 0xDD5444 : yel); nerM.color.setHex(colorMode ? 0x1FA89D : nerC); };
    const pose = { sx: 0, ex: 0 }; let poseFrom = null, poseTo = null;
    const setPose = () => { R.sh.rotation.x = pose.sx; R.el.rotation.x = pose.ex; };
    const lerpPose = (to, k) => { if (!poseFrom) poseFrom = { ...pose }; const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; pose.sx = poseFrom.sx + (to.sx - poseFrom.sx) * e; pose.ex = poseFrom.ex + (to.ex - poseFrom.ex) * e; setPose(); if (k >= 1) poseFrom = null; };
    const brainC = V(0, 1.64, 0), spineTop = V(0, 1.45, -.1), spineArm = V(0, 1.22, -.13), shoulderNerve = V(.2, 1.2, -.05);
    const armPath = () => { const sh = wp(R.sh), el = wp(R.el), h = wp(R.hand); return [shoulderNerve, sh, el, h]; };
    let glowPart = null, glowT = 0;
    const flash = (m, hex) => { glowPart = m; glowT = 1.2; m.emissive.setHex(hex); };
    const reset = () => { pose.sx = 0; pose.ex = 0; setPose(); ball.visible = false; cactus.visible = false; pulse.visible = false; };
    const run = (poly, k) => { pulse.visible = true; pulse.position.copy(poly.at(k)); };
    let P;
    return {
      cam: [1.0, 1.0, 5.9], target: [0, .32, 0],
      intro: { titol: 'Qui dona les ordres?', text: 'El cos és transparent perquè pugues veure el sistema nerviós. Prova les dues animacions i compara qui respon en cada cas: l\'encèfal o la medul·la espinal.', sabies: 'Els impulsos nerviosos poden viatjar a més de 100 metres per segon, més ràpid que un cotxe de Fórmula 1!' },
      parts: {
        encefal: { name: 'Encèfal', desc: 'Està dins del crani i conté el cervell. Rep i processa la informació i controla el pensament, la memòria i el funcionament dels òrgans vitals, com el cor. Forma part del sistema nerviós central.', meshes: [brain, cereb], anchor: V(-.12, 1.7, .1), off: [-120, 0] },
        medulla: { name: 'Medul·la espinal', desc: 'Va per dins de la columna vertebral. Elabora respostes ràpides i automàtiques (actes reflexos). Forma part del sistema nerviós central.', meshes: [spinal], anchor: V(0, .95, -.16), off: [-130, -20] },
        nervis: { name: 'Nervis', desc: 'Recorren tot el cos i transmeten la informació. Formen el sistema nerviós perifèric.', meshes: nerves, anchor: V(-.16, -.1, .035), off: [-110, 20] }
      },
      buttons: [
        { id: 'vol', label: 'Acte voluntari', cls: 'hot', play: true, on: () => {
          reset();
          new Timeline(ctx, [
            { cap: 'Els ulls veuen una pilota que ve cap a tu.', dur: 2, start: () => { ball.visible = true; P = new Poly([V(.1, 1.6, .27), V(.05, 1.61, .12), brainC]); }, tick: k => { ball.position.copy(V(2.4, 1.6, 1.6).lerp(V(1.3, 1.25, 1.1), k)); run(P, k); } },
            { cap: 'L\'encèfal rep la informació i decideix: l\'agafe!', part: 'encefal', dur: 1.8, start: () => { pulse.visible = false; flash(brainM, 0x993322); } },
            { cap: 'L\'ordre baixa per la medul·la espinal i pels nervis del braç.', part: 'nervis', dur: 2.2, start: () => { P = new Poly([brainC, spineTop, spineArm, ...armPath()]); }, tick: k => run(P, k), end: () => pulse.visible = false },
            { cap: 'Els músculs del braç es mouen i… l\'agafes!', dur: 1.4, tick: k => { lerpPose({ sx: -1.25, ex: -.35 }, k); ball.position.copy(V(1.3, 1.25, 1.1).lerp(wp(R.hand).add(V(0, -.02, .1)), k)); } },
            { cap: 'És un acte voluntari: l\'ha decidit el cervell.', dur: 2.2 }
          ], () => ctx.caption('Prova ara l\'acte reflex i compara.')).start();
        } },
        { id: 'ref', label: 'Acte reflex', cls: 'hot', play: true, on: () => {
          reset(); cactus.visible = true; cactus.position.copy(wp(R.hand).add(V(.02, -.22, .06)));
          new Timeline(ctx, [
            { cap: 'Toques un cactus i… et punxes amb una espina!', dur: 1.5, start: () => flash(cactus.children[0].material, 0x992211) },
            { cap: 'Els receptors de la pell envien l\'avís pels nervis del braç fins a la medul·la espinal.', part: 'nervis', dur: 1.6, start: () => { P = new Poly([...armPath().reverse(), spineArm]); }, tick: k => run(P, k) },
            { cap: 'La medul·la espinal respon de seguida, sense esperar l\'encèfal!', part: 'medulla', dur: 1.2, start: () => { pulse.visible = false; flash(spM, 0x993322); } },
            { cap: 'L\'ordre torna pels nervis i el braç s\'aparta.', dur: 1.5, start: () => { P = new Poly([spineArm, ...armPath()]); }, tick: k => { run(P, Math.min(1, k * 1.6)); if (k > .6) lerpPose({ sx: -.35, ex: -1.5 }, (k - .6) / .4); }, end: () => pulse.visible = false },
            { cap: 'Després, l\'avís puja fins a l\'encèfal i sents el dolor: ai!', part: 'encefal', dur: 1.8, start: () => { P = new Poly([spineArm, spineTop, brainC]); }, tick: k => run(P, k), end: () => { pulse.visible = false; flash(brainM, 0x993322); } },
            { cap: 'És un acte reflex: ràpid i automàtic. L\'ha fet la medul·la espinal.', dur: 2.4 }
          ], () => ctx.caption('Prova ara l\'acte voluntari i compara.')).start();
        } },
        { id: 'col', label: 'Colors: central / perifèric', cls: 'alt', on: () => { colorMode = !colorMode; paint(); ctx.caption(colorMode ? 'Roig: sistema nerviós central (encèfal i medul·la). Verd: sistema nerviós perifèric (nervis).' : ''); } }
      ],
      update(dt) {
        if (glowPart) { glowT -= dt; if (glowT <= 0) { glowPart.emissive.setHex(0); glowPart = null; } else glowPart.emissiveIntensity = Math.min(1, glowT); }
      }
    };
  };

  /* ---------- NEURONES ---------- */
  SCENES.neurona = ctx => {
    const { scene } = ctx;
    const dendM = mat(0xE8786B, { roughness: .5 }), axM = mat(0xE8786B, { roughness: .5 }), termM = mat(0xE8786B, { roughness: .5 });
    const somaM = mat(0xE8786B, { transparent: true, opacity: .72, roughness: .4 });
    const nucM = mat(0x7B2721, { roughness: .5 });
    const myM = mat(0xF4D06F, { roughness: .4 });
    const all = { dend: [], soma: [], nuc: [], axo: [], myel: [], term: [] };
    function neuron(ox, oy, oz, seed) {
      const g = new THREE.Group(); g.position.set(ox, oy, oz); scene.add(g); const r = rng(seed);
      const sg = new THREE.SphereGeometry(.34, 40, 30); const pa = sg.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); const n = v.clone().normalize(); const f = 1 + .08 * Math.sin(5 * n.x + 2) * Math.cos(4 * n.y); v.multiplyScalar(f); pa.setXYZ(i, v.x, v.y, v.z); }
      sg.computeVertexNormals();
      const soma = new THREE.Mesh(sg, somaM); g.add(soma); all.soma.push(soma);
      const nuc = new THREE.Mesh(new THREE.SphereGeometry(.13, 24, 18), nucM); g.add(nuc); all.nuc.push(nuc);
      const tips = [];
      for (let i = 0; i < 7; i++) {
        const a = Math.PI * .55 + (i / 6) * Math.PI * .9 + (r() - .5) * .3, b = (r() - .5) * 1.4;
        const dir = V(Math.cos(a), Math.sin(a) * Math.cos(b), Math.sin(b) * .8).normalize();
        const p0 = dir.clone().multiplyScalar(.3), p1 = dir.clone().multiplyScalar(.75).add(V(0, (r() - .5) * .2, 0)), p2 = dir.clone().multiplyScalar(1.15).add(V((r() - .5) * .2, (r() - .5) * .3, (r() - .5) * .3));
        const d = tube([p0, p1, p2], .04, dendM, 24, 8); g.add(d); all.dend.push(d);
        for (let j = 0; j < 2; j++) { const q = p2.clone().add(V(-.25 - r() * .2, (r() - .5) * .5, (r() - .5) * .4)); const dd = tube([p1.clone().lerp(p2, .6), p2.clone().lerp(q, .4), q], .022, dendM, 16, 6); g.add(dd); all.dend.push(dd); }
        tips.push(p2.clone().add(g.position));
      }
      const axPts = [V(.32, 0, 0), V(1.1, .12, .05), V(2.1, -.1, -.04), V(3.0, 0, 0)];
      const ax = tube(axPts, .045, axM, 80, 10); g.add(ax); all.axo.push(ax);
      for (let i = 0; i < 5; i++) { const k = .14 + i * .17; const p = ax.userData.curve.getPointAt(k), t = ax.userData.curve.getTangentAt(k); const m = new THREE.Mesh(new THREE.CapsuleGeometry(.085, .3, 6, 16), myM); m.position.copy(p); m.quaternion.setFromUnitVectors(V(0, 1, 0), t); g.add(m); all.myel.push(m); }
      const termTips = [V(3.35, .26, .05), V(3.42, 0, .14), V(3.36, -.25, -.05), V(3.3, .06, -.2)];
      termTips.forEach(tp => { const tt = tube([V(3.0, 0, 0), V(3.0, 0, 0).lerp(tp, .55).add(V(0, 0, .03)), tp], .022, termM, 12, 6); g.add(tt); all.term.push(tt); const b = new THREE.Mesh(new THREE.SphereGeometry(.05, 14, 10), termM); b.position.copy(tp); g.add(b); all.term.push(b); });
      return { g, tips: tips.map(t => t), soma: g.position.clone(), ax: ax.userData.curve, axPts: axPts.map(p => p.clone().add(g.position)), term: V(3.42, 0, .14).add(g.position) };
    }
    const n1 = neuron(0, 0, 0, 7), n2 = neuron(4.75, .05, .1, 19);
    const nTip = n2.tips.reduce((a, b) => (b.x < a.x ? b : a));
    const pulse = glow(0x4FE3D2, .06); scene.add(pulse);
    const nts = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0x12A89A })); m.visible = false; scene.add(m); return m; });
    const firstTip = n1.tips[3];
    const P1 = new Poly([firstTip, firstTip.clone().lerp(n1.soma, .5), n1.soma]);
    const P2 = new Poly(n1.axPts.concat([n1.term]));
    const P3 = new Poly([nTip, nTip.clone().lerp(n2.soma, .5), n2.soma].concat(n2.axPts, [n2.term]));
    const glowMats = (ms, on) => ms.forEach(m => { m.emissive && m.emissive.setHex(on ? 0x1b5f58 : 0); });
    return {
      cam: [2.2, 1.7, 6.6], target: [3.2, 0, 0],
      intro: { titol: 'Com es comuniquen les neurones?', text: 'Ací tens dues neurones. Toca «Envia un impuls» per a veure com passa la informació d\'una a l\'altra.', sabies: 'Santiago Ramón y Cajal va descobrir les neurones dibuixant-les amb el microscopi. Va guanyar el Premi Nobel de Medicina l\'any 1906!' },
      parts: {
        dendrites: { name: 'Dendrites', desc: 'Branques curtes que reben els impulsos nerviosos d\'altres neurones.', meshes: all.dend, anchor: firstTip, off: [-50, -60] },
        cos: { name: 'Cos cel·lular', desc: 'La part central de la neurona. Hi ha el nucli.', meshes: all.soma, anchor: V(0, .34, 0), off: [-10, -90] },
        nucli: { name: 'Nucli', desc: 'Està dins del cos cel·lular i controla el funcionament de la neurona.', meshes: all.nuc, anchor: V(0, -.05, .1), off: [-40, 80] },
        axo: { name: 'Axó', desc: 'Prolongació llarga per on viatja l\'impuls nerviós a gran velocitat cap a la neurona següent.', meshes: all.axo.concat(all.myel), anchor: V(1.6, .05, 0), off: [0, -80] },
        terminals: { name: 'Terminals de l\'axó', desc: 'Les branques del final de l\'axó. Des d\'ací l\'impuls passa a la neurona següent.', meshes: all.term, anchor: V(3.4, -.25, 0), off: [-30, 80] },
        sinapsi: { name: 'Sinapsi', extra: true, desc: 'La zona on es troben dues neurones. L\'impuls hi passa amb unes substàncies químiques.', meshes: [], anchor: V(3.55, .05, .12), off: [50, -80] }
      },
      buttons: [{ id: 'go', label: 'Envia un impuls', cls: 'hot', play: true, on: () => {
        new Timeline(ctx, [
          { cap: 'Una dendrita rep un impuls nerviós.', part: 'dendrites', dur: 1.5, start: () => pulse.visible = true, tick: k => pulse.position.copy(P1.at(k)) },
          { cap: 'L\'impuls passa pel cos cel·lular…', part: 'cos', dur: 1.1, tick: k => { pulse.scale.setScalar(1 + Math.sin(k * Math.PI) * 1.2); } },
          { cap: '…i viatja per l\'axó a gran velocitat.', part: 'axo', dur: 1.8, tick: k => { pulse.scale.setScalar(1); pulse.position.copy(P2.at(k)); } },
          { cap: 'A les terminals passa a la neurona següent. Aquesta unió s\'anomena sinapsi.', part: 'terminals', dur: 1.6, start: () => { pulse.visible = false; nts.forEach(n => n.visible = true); }, tick: k => nts.forEach((n, i) => { const a = n1.term.clone().add(V(0, (i - 4) * .03, Math.sin(i) * .03)); n.position.copy(a.lerp(nTip, Math.min(1, k * 1.2 - i * .02))); }), end: () => nts.forEach(n => n.visible = false) },
          { cap: 'I així, de neurona en neurona, la informació arriba al cervell en una fracció de segon!', dur: 2.6, start: () => { pulse.visible = true; glowMats([dendM, axM, termM], true); }, tick: k => pulse.position.copy(P3.at(k)), end: () => { pulse.visible = false; glowMats([dendM, axM, termM], false); } }
        ], () => ctx.caption('Toca «Envia un impuls» per a tornar-ho a veure.')).start();
      } }],
      update() {}
    };
  };

  /* ======================= VISOR ======================= */
  function fallback(stage, msg) {
    stage.style.height = 'auto';
    stage.innerHTML = `<div class="lab-fallback"><p><b>No s'ha pogut carregar el 3D en aquest dispositiu.</b></p><p>${msg || ''}</p><div class="split">${SVG.ull({ labels: true })}${SVG.orella({ labels: true })}</div></div>`;
  }
  function mount(name, stage, info) {
    unmount();
    if (!window.THREE || !THREE.OrbitControls) return fallback(stage, 'Revisa la connexió a internet i torna a obrir aquesta pàgina.');
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return fallback(stage, 'El navegador no permet gràfics 3D.'); }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.localClippingEnabled = true;
    stage.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, .05, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9a96, .95));
    const dl = new THREE.DirectionalLight(0xffffff, .75); dl.position.set(3, 5, 4); scene.add(dl);
    const dl2 = new THREE.DirectionalLight(0xffffff, .3); dl2.position.set(-4, 1, -3); scene.add(dl2);
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = .08; controls.enablePan = false; controls.rotateSpeed = .8;
    controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
    const tagsEl = $('#tags', stage), capEl = $('#cap', stage), ui = $('#sui', stage);
    const ctx = {
      scene, camera, controls, timeline: null, sel: null,
      caption: t => { capEl.textContent = t || ''; },
      setBtn: (id, l) => { const b = ui.querySelector(`[data-b="${id}"] span`); if (b) b.textContent = l; }
    };
    const def = SCENES[name](ctx);
    const parts = def.parts;
    /* selecció */
    const pinfo = () => $('#pinfo', info);
    ctx.select = (key, fromAnim) => {
      if (ctx.sel && parts[ctx.sel]) parts[ctx.sel].meshes.forEach(m => { if (m.material.emissive) m.material.emissive.setHex(0); });
      ctx.sel = key;
      $$('.tag', tagsEl).forEach(t => t.classList.toggle('sel', t.dataset.part === key));
      const p = parts[key]; if (!p) return;
      p.meshes.forEach(m => { if (m.material.emissive) { m.material.emissive.setHex(0x664422); m.material.emissiveIntensity = .55; } });
      const el = pinfo(); if (el) el.innerHTML = `<h4>${esc(p.name)}</h4><p>${esc(p.desc)}</p>${p.extra ? '<p class="hint">Per a saber-ne més: no cal que te l\'aprengues per a l\'examen.</p>' : ''}`;
      if (!fromAnim) Sound.tap();
    };
    info.innerHTML = `<div class="card" id="pinfo"><h4>Toca una part</h4><p>Toca una etiqueta o una part del model per a saber què és i per a què serveix.</p></div>
      <div class="card"><h4 style="color:var(--teal)">${esc(def.intro.titol)}</h4><p>${esc(def.intro.text)}</p><p class="hint"><b>Sabies que…?</b> ${esc(def.intro.sabies)}</p></div>`;
    /* etiquetes */
    let showTags = true;
    tagsEl.innerHTML = `<svg width="100%" height="100%" style="position:absolute;inset:0;overflow:visible">${Object.keys(parts).map(k => `<line data-ln="${k}" stroke="currentColor" stroke-width="1.5" style="color:var(--ink)"/><circle data-dt="${k}" r="3.5" style="fill:var(--ink)"/>`).join('')}</svg>`
      + Object.entries(parts).map(([k, p]) => `<button type="button" class="tag" data-part="${k}">${esc(p.name)}</button>`).join('');
    tagsEl.onclick = e => { const t = e.target.closest('.tag'); if (t) ctx.select(t.dataset.part); };
    const anchorOf = p => p.anchor.isVector3 ? p.anchor.clone() : wp(p.anchor);
    /* botons */
    const btns = def.buttons.concat([
      { id: 'tags', label: 'Amaga etiquetes', cls: 'alt', on: () => { showTags = !showTags; tagsEl.style.display = showTags ? '' : 'none'; ctx.setBtn('tags', showTags ? 'Amaga etiquetes' : 'Mostra etiquetes'); } },
      { id: 'home', label: 'Centra', cls: 'alt', on: () => place() }
    ]);
    ui.innerHTML = btns.map(b => `<button type="button" class="pill-btn ${b.cls || ''}" data-b="${b.id}">${b.play ? ICON.play : ''}<span>${esc(b.label)}</span></button>`).join('');
    ui.onclick = e => { const b = e.target.closest('[data-b]'); if (!b) return; const d = btns.find(x => x.id === b.dataset.b); if (d) { Sound.tap(); d.on(); } };
    /* càmera i mida */
    const target = V(...def.target), base = V(...def.cam);
    function place() {
      const w = stage.clientWidth, h = stage.clientHeight, a = w / h;
      const k = a < 1.35 ? Math.pow(1.35 / a, 1) : 1;
      camera.position.copy(target).add(base.clone().sub(target).multiplyScalar(k));
      controls.target.copy(target); controls.update();
    }
    function resize() { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
    resize(); place();
    const dist0 = camera.position.distanceTo(target); controls.minDistance = dist0 * .35; controls.maxDistance = dist0 * 2.2;
    const ro = new ResizeObserver(() => resize()); ro.observe(stage);
    /* tocar el model */
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
    const cv = renderer.domElement;
    cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    cv.addEventListener('pointerup', e => {
      if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
      if (moved > 8 || dt > 500) return;
      const r = cv.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const pick = []; const owner = new Map();
      Object.entries(parts).forEach(([k, p]) => p.meshes.forEach(m => { pick.push(m); owner.set(m, k); }));
      const hits = ray.intersectObjects(pick, false).filter(h => { const cp = h.object.material.clippingPlanes; return !cp || !cp.length || cp.every(pl => pl.distanceToPoint(h.point) >= -1e-3); });
      if (hits.length) ctx.select(owner.get(hits[0].object));
    });
    /* bucle */
    const clock = new THREE.Clock(); let t = 0;
    const v = new THREE.Vector3();
    const lns = {}, dts = {}, tgs = {};
    Object.keys(parts).forEach(k => { lns[k] = tagsEl.querySelector(`[data-ln="${k}"]`); dts[k] = tagsEl.querySelector(`[data-dt="${k}"]`); tgs[k] = tagsEl.querySelector(`[data-part="${k}"]`); });
    function frame() {
      st.raf = requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), .1); t += dt;
      def.update && def.update(dt, t);
      if (ctx.timeline) ctx.timeline.update(dt);
      controls.update(); renderer.render(scene, camera);
      if (!showTags) return;
      const w = stage.clientWidth, h = stage.clientHeight;
      for (const [k, p] of Object.entries(parts)) {
        v.copy(anchorOf(p)).project(camera);
        const vis = v.z < 1 && Math.abs(v.x) < 1.2 && Math.abs(v.y) < 1.2;
        const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
        const tx = Math.max(60, Math.min(w - 60, x + (p.off ? p.off[0] : 0))), ty = Math.max(54, Math.min(h - 70, y + (p.off ? p.off[1] : 0)));
        tgs[k].hidden = !vis; tgs[k].style.left = tx + 'px'; tgs[k].style.top = ty + 'px';
        lns[k].setAttribute('x1', x); lns[k].setAttribute('y1', y); lns[k].setAttribute('x2', tx); lns[k].setAttribute('y2', ty);
        lns[k].style.display = dts[k].style.display = vis ? '' : 'none';
        dts[k].setAttribute('cx', x); dts[k].setAttribute('cy', y);
      }
    }
    const vis = () => { if (!st) return; if (document.hidden) cancelAnimationFrame(st.raf); else { clock.getDelta(); frame(); } };
    st = { renderer, scene, controls, ro, vis, raf: 0 };
    document.addEventListener('visibilitychange', vis);
    frame();
    ctx.caption('');
  }
  function unmount() {
    if (!st) return;
    cancelAnimationFrame(st.raf); st.ro.disconnect(); st.controls.dispose();
    document.removeEventListener('visibilitychange', st.vis);
    st.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); });
    st.renderer.dispose(); st.renderer.domElement.remove(); st = null;
  }
  return { mount, unmount };
})();

boot();
