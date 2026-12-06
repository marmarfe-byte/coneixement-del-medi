"use strict";
/* =====================================================================
   NUCLI de l'eina de Pablo (2n de Primària)
   - Cada tema és un fitxer 2N-*.js que fa TEMES.push({...})
   - Aquest fitxer: utilitats, so, veu, progrés, motors d'exercicis, inici
   ===================================================================== */
const TEMES=[];

/* ================= utilitats ================= */
const $=(s,el=document)=>el.querySelector(s);
function h(tag,attrs,...kids){const e=document.createElement(tag);if(attrs)for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='style'&&typeof v==='object'){for(const sk in v){if(sk.startsWith('--'))e.style.setProperty(sk,v[sk]);else e.style[sk]=v[sk]}}else e.setAttribute(k,v===true?'':v)}for(const c of kids.flat()){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(c))}return e}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>shuffle(a).slice(0,n);
function shake(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
function popEl(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}

/* ---------- dibuixos: ICON[clau] = '<svg…>' (els temes n'afegixen) ---------- */
const ICON={};
/* V(v): «#clau» = dibuix d'ICON; qualsevol altre text = emoji */
function V(v){if(!v)return null;if(v[0]==='#'){const s=h('span',{class:'em'});s.innerHTML=ICON[v.slice(1)]||'';return s}return h('span',{class:'em'},v)}
function VH(v){if(!v)return '';return v[0]==='#'?`<span class="em">${ICON[v.slice(1)]||''}</span>`:`<span class="em">${v}</span>`}

/* ---------- so ---------- */
let AC=null;
function tone(f,t0,d,type='sine',vol=.18){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,AC.currentTime+t0);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+t0+d);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+t0);o.stop(AC.currentTime+t0+d)}catch(e){}}
const sGood=()=>{tone(660,0,.12);tone(880,.09,.18)};
const sBad=()=>{tone(220,0,.22,'triangle',.15)};
const sWin=()=>{[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.25))};

/* ---------- veu (si el dispositiu té veu en català) ---------- */
let caVoice=null;
function findVoice(){try{const v=speechSynthesis.getVoices();caVoice=v.find(x=>/^ca/i.test(x.lang))||null}catch(e){}}
function speak(t){try{if(!caVoice)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/_+/g,' ... '));u.voice=caVoice;u.lang=caVoice.lang;u.rate=.9;speechSynthesis.speak(u)}catch(e){}}
function sayBtn(text){return caVoice?h('button',{class:'say','aria-label':'Escolta',onclick:()=>speak(typeof text==='function'?text():text)},'🔊'):null}

/* ---------- missatges ---------- */
const GOOD=['Molt bé!','Genial!','Correcte!','Fantàstic!','Així es fa!','Bravo, Pablo!'];
const BAD=['Quasi! Torna-ho a provar','Uix! Prova una altra','No és eixa. Pensa-ho bé'];
let toastT;
function toast(msg,kind){const t=$('#toast');t.textContent=msg;t.className='show '+(kind||'');clearTimeout(toastT);toastT=setTimeout(()=>t.className='',1300)}
const good=()=>{sGood();toast(GOOD[Math.random()*GOOD.length|0],'good')};
const bad=()=>{sBad();toast(BAD[Math.random()*BAD.length|0],'bad')};

/* ---------- progrés: {idTema:{idActivitat:estreles}} ---------- */
const KEY='pablo-cm',KEY_TEMA='pablo-cm-tema';
let PROG={};
try{PROG=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){PROG={}}
try{const old=JSON.parse(localStorage.getItem('pablo-cm-t1')||'null');if(old&&!PROG.t1){PROG.t1=old;localStorage.setItem(KEY,JSON.stringify(PROG))}}catch(e){}
const P=()=>PROG[T.id]||(PROG[T.id]={});
function saveStars(id,s){const p=P();if(!(p[id]>=s))p[id]=s;try{localStorage.setItem(KEY,JSON.stringify(PROG))}catch(e){}}

/* ---------- tema actual ---------- */
let T=null; // tema seleccionat
function setTema(id){T=TEMES.find(t=>t.id===id)||TEMES[TEMES.length-1];try{localStorage.setItem(KEY_TEMA,T.id)}catch(e){}}

/* ================= INICI ================= */
let screen='home';
function totalStars(){return T.acts.reduce((s,a)=>s+(P()[a.id]||0),0)}
function starsHTML(n){return [1,2,3].map(i=>`<span class="${i<=n?'on':''}">★</span>`).join('')}
function renderHome(){
  screen='home';
  const home=$('#home');home.innerHTML='';
  if(TEMES.length>1){
    const row=h('nav',{class:'temes','aria-label':'Temes'});
    for(const t of TEMES){
      row.append(h('button',{class:'tema-b'+(t===T?' on':''),'aria-pressed':t===T?'true':'false',onclick:()=>{setTema(t.id);renderHome();scrollTo(0,0)}},
        h('span',{class:'te'},t.emoji),h('span',{style:{minWidth:'0'}},h('b',null,t.tab),h('small',null,t.tabSub))));
    }
    home.append(row);
  }
  home.append(
   h('header',{class:'hero'},
    h('div',{class:'body-mark',html:T.hero}),
    h('div',null,h('div',{class:'eyebrow'},'Coneixement del Medi · 2n · '+T.tab),h('h1',null,T.titol),h('div',{class:'hi'},'Hola, Pablo! Tria una activitat.')),
    h('div',{class:'score'},h('b',null,'⭐ '+totalStars()),h('span',null,'de '+T.acts.length*3))
   ),
   h('button',{class:'learn',onclick:()=>openFitxes(0)},h('span',{class:'big'},'📖'),h('div',null,h('h2',null,'Aprenem'),h('p',null,T.fitxes.length+' fitxes per a llegir abans de jugar')),h('span',{class:'go'},'Llegir ➜'))
  );
  for(const sk of Object.keys(T.secs)){
    const s=T.secs[sk];const acts=T.acts.filter(a=>a.sec===sk);if(!acts.length)continue;
    const tiles=h('div',{class:'tiles'});
    for(const a of acts){
      tiles.append(h('button',{class:'tile'+(a.type==='examen'?' exam':''),style:{'--cb':s.cb},onclick:()=>openAct(a)},
        h('span',{class:'ic'},V(a.e)),
        h('span',null,h('h3',null,a.t),h('div',{class:'k'},a.k),h('div',{class:'stars',html:starsHTML(P()[a.id]||0)}))));
    }
    home.append(h('section',{class:'sec',style:{'--c':s.c}},h('div',{class:'sec-h'},h('span',{class:'dot'}),h('h2',null,s.n),h('small',null,s.d)),tiles));
  }
  home.append(h('div',{class:'foot'},h('span',null,T.pagines),h('button',{class:'linkbtn',onclick:resetAsk},'Esborrar les estreles d\'aquest tema')));
}
let resetArmed=false;
function resetAsk(e){
  if(!resetArmed){resetArmed=true;e.target.textContent='Segur? Toca una altra vegada per a esborrar';setTimeout(()=>{resetArmed=false;if(screen==='home')renderHome()},4000);return}
  PROG[T.id]={};try{localStorage.setItem(KEY,JSON.stringify(PROG))}catch(_){}resetArmed=false;renderHome();
}

/* ================= pantalla d'activitat ================= */
let CUR=null;
function shell(title,sec,total){
  const s=T.secs[sec];const act=$('#act');act.innerHTML='';act.hidden=false;act.scrollTop=0;
  act.style.setProperty('--c',s.c);act.style.setProperty('--cb',s.cb);
  const prog=h('i');
  act.append(h('div',{class:'bar'},h('div',{class:'in'},h('button',{class:'rbtn',onclick:closeAct,'aria-label':'Tornar a l\'inici'},'← Inici'),h('h2',null,title)),h('div',{class:'prog'},prog)));
  const st=h('div',{class:'stage'});act.append(st);
  document.body.style.overflow='hidden';
  return {st,prog:(n)=>{prog.style.width=Math.min(100,n/total*100)+'%'}};
}
function closeAct(){confId++;dragActive=false;clearGhosts();try{speechSynthesis.cancel()}catch(e){}$('#act').hidden=true;$('#end').hidden=true;document.body.style.overflow='';picked=null;CUR=null;renderHome()}
function promptRow(text){return h('div',{class:'prompt'},h('p',null,text),sayBtn(text))}

function openAct(a){
  confId++;dragActive=false;clearGhosts();
  CUR={a,err:0};
  const fn={classifica:runClassifica,tria:runTria,uneix:runUneix,ordena:runOrdena,completa:runCompleta,etiqueta:runEtiqueta,selecciona:runSelecciona,vf:runVF,lletres:runLletres,memory:runMemory,examen:runExamen}[a.type];
  fn(a);
}
function starsFor(err){return err<=1?3:err<=4?2:1}
function finish(stars,title,extra){
  const a=CUR.a;saveStars(a.id,stars);sWin();if(stars===3)confetti();
  const idx=T.acts.indexOf(a);const nxt=T.acts[idx+1];
  const end=$('#end');end.innerHTML='';end.hidden=false;
  const msgs={3:'Perfecte, Pablo!',2:'Molt bé, Pablo!',1:'Bon intent, Pablo!'};
  end.append(h('div',{class:'endc'},
    h('div',{class:'bigstars',html:[1,2,3].map(i=>`<span class="${i<=stars?'on':''}" style="animation-delay:${i*.15}s">★</span>`).join('')}),
    h('h2',null,title||msgs[stars]),
    h('p',null,stars===3?'Ho has fet tot molt bé.':stars===2?'Has tingut algun error. Pots tornar-ho a provar per a les 3 estreles!':'Torna-ho a provar i segur que et surt millor.'),
    extra||null,
    h('div',{class:'btns'},
      h('button',{class:'pill',onclick:()=>{end.hidden=true;openAct(a)}},'↻ Una altra vegada'),
      nxt?h('button',{class:'pill ghostb',onclick:()=>{end.hidden=true;openAct(nxt)}},'Següent: '+nxt.t+' ➜'):null,
      h('button',{class:'pill ghostb',onclick:closeAct},'🏠 Inici'))
  ));
}

/* ---------- arrossegar o tocar ---------- */
let picked=null;
function setPicked(c){if(picked)picked.classList.remove('picked');picked=c;if(c)c.classList.add('picked')}
/* xarxa de seguretat: cap targeta «fantasma» es pot quedar a la pantalla */
let dragActive=false;
function clearGhosts(){document.querySelectorAll('.ghost').forEach(g=>g.remove());document.querySelectorAll('.lifted').forEach(x=>x.classList.remove('lifted'));document.querySelectorAll('.over').forEach(x=>x.classList.remove('over'))}
['pointerup','pointercancel'].forEach(t=>window.addEventListener(t,()=>setTimeout(()=>{if(!dragActive)clearGhosts()},60),true));
document.addEventListener('visibilitychange',()=>{dragActive=false;clearGhosts()});
function draggable(el,tryDrop){
  let sx,sy,drag=false,ghost=null,over=null,pid=null;
  el.addEventListener('pointerdown',e=>{if(el.classList.contains('placed')||pid!=null)return;sx=e.clientX;sy=e.clientY;drag=false;pid=e.pointerId;try{el.setPointerCapture(pid)}catch(_){}});
  el.addEventListener('pointermove',e=>{
    if(pid!==e.pointerId||sx==null)return;
    if(!drag&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){drag=true;dragActive=true;setPicked(null);clearGhosts();ghost=el.cloneNode(true);ghost.classList.add('ghost');ghost.classList.remove('picked');document.body.append(ghost);el.classList.add('lifted')}
    if(drag){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
      const t=document.elementFromPoint(e.clientX,e.clientY);const d=t&&t.closest('[data-drop]');
      if(d!==over){over&&over.classList.remove('over');over=d;over&&over.classList.add('over')}
      autoScroll(e.clientY)}
  });
  const end=e=>{
    if(pid!==e.pointerId)return;pid=null;dragActive=false;
    if(drag){ghost&&ghost.remove();ghost=null;el.classList.remove('lifted');over&&over.classList.remove('over');const d=e.type==='pointerup'?over:null;over=null;drag=false;sx=null;if(d)tryDrop(el,d)}
    else if(sx!=null&&e.type==='pointerup'){sx=null;setPicked(picked===el?null:el)}
    sx=null;
  };
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end);
  el._tryDrop=tryDrop;
}
function autoScroll(y){const act=$('#act');const H=window.innerHeight;if(y<90)act.scrollTop-=12;else if(y>H-70)act.scrollTop+=12}
function dropZone(el){el.setAttribute('data-drop','');el.addEventListener('click',()=>{if(picked&&picked._tryDrop){const c=picked;setPicked(null);c._tryDrop(c,el)}})}
function makeChip(text,v){const c=h('span',{class:'chip',tabindex:'0'});if(v)c.append(V(v));c.append(h('span',null,text));return c}

/* ================= MOTORS =================
   classifica: bins [{id,t,e,c,cb}], items [[text, visual, idBin]]
   tria:       qs [{e, q, o:[correcta,...], why?, ctx?}]
   uneix:      pairs [[esquerra, dreta]]   (un emoji al principi del text es mostra gran)
   ordena:     rounds [[[text,visual], ...en ordre]]
   completa:   rounds [{s:[[frase amb ___, paraula]], x:[distractors]}]
   etiqueta:   figs [{svg, labs:[[nom,x,y,'l'|'r',yEtiqueta]]}]  (viewBox 400x440)
   selecciona: cards [[text, visual, 1|0]]
   vf:         qs [[frase, 1|0, explicació?]]
   lletres:    words [[PARAULA, visual, pista]]
   memory:     pairs [[visual, nom, parella]]
   examen:     T.exam = {quota:{sec:n}, vfAct:'id', vfN:n}
*/
function runClassifica(a){
  const items=shuffle(a.items);const {st,prog}=shell(a.t,a.sec,items.length);let done=0;
  st.append(promptRow(a.p));
  const bins=h('div',{class:'bins c'+a.bins.length});
  for(const b of a.bins){const got=h('div',{class:'got'});const el=h('div',{class:'bin',style:{'--c':b.c,'--cb':b.cb}},h('h3',null,b.e?V(b.e):null,b.t),got);el.dataset.id=b.id;el._got=got;dropZone(el);bins.append(el)}
  const pool=h('div',{class:'pool'});
  st.append(bins,pool,h('p',{class:'hint'},'Pots arrossegar la targeta o tocar-la i després tocar la cistella.'));
  for(const [t,v,cat] of items){
    const c=makeChip(t,v);c.dataset.cat=cat;
    draggable(c,(chip,zone)=>{
      if(zone.dataset.id===chip.dataset.cat){chip.classList.add('placed');chip.classList.remove('picked');zone._got.append(chip);popEl(zone);good();done++;prog(done);if(done===items.length)setTimeout(()=>finish(starsFor(CUR.err)),500)}
      else{CUR.err++;bad();shake(chip);shake(zone)}
    });
    pool.append(c);
  }
}

function runTria(a,qsIn,onDone){
  const qs=qsIn||shuffle(a.qs);const {st,prog}=shell(a.t,a.sec,qs.length);let i=0;
  const fails=[];
  function show(){
    st.innerHTML='';prog(i);
    const q=qs[i];const correct=q.o[0];const opts=shuffle(q.o);let first=true;
    const pic=q.e?h('div',{class:'pic',html:VH(q.e)}):null;
    const say=()=>(q.ctx?q.ctx+' ':'')+q.q+' '+opts.join('? ')+'?';
    const card=h('div',{class:'qcard'},pic,q.ctx?h('p',{class:'ctx'},q.ctx):null,h('p',{class:'q'},q.q));
    const grid=h('div',{class:'opts'});
    let locked=false;
    for(const o of opts){
      const b=h('button',{class:'opt',onclick:()=>{
        if(locked)return;
        if(o===correct){locked=true;b.classList.add('ok');good();
          if(q.why)card.append(h('div',{class:'why'},q.why));
          setTimeout(()=>{i++;if(i<qs.length)show();else{prog(i);onDone?onDone(fails):finish(starsFor(CUR.err))}},q.why?1900:1000)}
        else{if(first){CUR.err++;fails.push(q)}first=false;b.classList.add('no');b.disabled=true;bad();shake(b)}
      }},o);
      grid.append(b);
    }
    card.append(grid);
    st.append(h('div',{class:'count'},`Pregunta ${i+1} de ${qs.length}`),h('div',{class:'prompt'},h('p',null,a.p),sayBtn(say)),card);
  }
  show();
}

function runUneix(a){
  const {st,prog}=shell(a.t,a.sec,a.pairs.length);let done=0;
  st.append(promptRow(a.p));
  const wrap=h('div',{class:'match'});const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','lines');
  const L=h('div',{class:'mcol l'}),R=h('div',{class:'mcol r'});
  const ids=a.pairs.map((p,k)=>k);
  const mk=(txt,k,side)=>{const parts=txt.match(/^(\p{Extended_Pictographic}[‍️\p{Extended_Pictographic}]*|#\w+)\s+(.*)$/u);const el=h('div',{class:'mi',tabindex:'0'},parts?V(parts[1]):null,h('span',null,parts?parts[2]:txt));el.dataset.k=k;el.dataset.side=side;return el};
  const lefts=shuffle(ids).map(k=>mk(a.pairs[k][0],k,'l'));const rights=shuffle(ids).map(k=>mk(a.pairs[k][1],k,'r'));
  L.append(...lefts);R.append(...rights);wrap.append(svg,L,R);st.append(wrap,h('p',{class:'hint'},'També pots arrossegar el dit des d\'una targeta fins a la seua parella.'));
  const lines=[];let sel=null,temp=null;
  const pt=(el,side)=>{const wr=wrap.getBoundingClientRect(),r=el.getBoundingClientRect();return [side==='l'?r.right-wr.left:r.left-wr.left,r.top+r.height/2-wr.top]};
  function line(x1,y1,x2,y2,col,dash){const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2);l.setAttribute('y2',y2);l.setAttribute('stroke',col);l.setAttribute('stroke-width','5');l.setAttribute('stroke-linecap','round');if(dash)l.setAttribute('stroke-dasharray','8 8');svg.append(l);return l}
  function redraw(){svg.innerHTML='';for(const [a1,b1] of lines){const p=pt(a1,'l'),q=pt(b1,'r');line(p[0],p[1],q[0],q[1],'#1E9A52')}}
  window.addEventListener('resize',redraw);
  function attempt(x,y){
    const l=x.dataset.side==='l'?x:y,r=x.dataset.side==='l'?y:x;
    if(l.dataset.k===r.dataset.k){l.classList.add('done');r.classList.add('done');l.classList.remove('sel');r.classList.remove('sel');lines.push([l,r]);redraw();good();done++;prog(done);if(done===a.pairs.length)setTimeout(()=>finish(starsFor(CUR.err)),600)}
    else{CUR.err++;bad();shake(l);shake(r);l.classList.remove('sel');r.classList.remove('sel')}
  }
  for(const el of [...lefts,...rights]){
    let sx=null,drag=false;
    el.addEventListener('pointerdown',e=>{if(el.classList.contains('done'))return;sx=[e.clientX,e.clientY];drag=false;try{el.setPointerCapture(e.pointerId)}catch(_){}});
    el.addEventListener('pointermove',e=>{if(!sx)return;if(!drag&&Math.hypot(e.clientX-sx[0],e.clientY-sx[1])>10){drag=true;if(sel)sel.classList.remove('sel');sel=null;el.classList.add('sel')}
      if(drag){const p=pt(el,el.dataset.side),wr=wrap.getBoundingClientRect();temp&&temp.remove();temp=line(p[0],p[1],e.clientX-wr.left,e.clientY-wr.top,'#56677F',true)}});
    el.addEventListener('pointerup',e=>{if(!sx)return;sx=null;
      if(drag){drag=false;temp&&temp.remove();temp=null;const t=document.elementFromPoint(e.clientX,e.clientY);const o=t&&t.closest('.mi');el.classList.remove('sel');if(o&&o!==el&&o.dataset.side!==el.dataset.side&&!o.classList.contains('done'))attempt(el,o);return}
      if(el.classList.contains('done'))return;
      if(!sel){sel=el;el.classList.add('sel')}
      else if(sel===el){el.classList.remove('sel');sel=null}
      else if(sel.dataset.side===el.dataset.side){sel.classList.remove('sel');sel=el;el.classList.add('sel')}
      else{const s=sel;sel=null;attempt(s,el)}
    });
    el.addEventListener('pointercancel',()=>{sx=null;drag=false;temp&&temp.remove();temp=null});
  }
}

function runOrdena(a){
  const total=a.rounds.reduce((s,r)=>s+r.length,0);const {st,prog}=shell(a.t,a.sec,total);let ri=0,done=0;
  function show(){
    st.innerHTML='';const round=a.rounds[ri];let next=0;
    st.append(h('div',{class:'count'},`Ronda ${ri+1} de ${a.rounds.length}`),promptRow(a.p));
    const slots=h('div',{class:'slots'});const slotEls=round.map((_,k)=>{const s=h('div',{class:'slot'},h('b',{class:'n'},String(k+1)));slots.append(s);return s});
    const cards=h('div',{class:'cards'});
    for(const k of shuffle(round.map((_,k)=>k))){
      const [t,e]=round[k];
      const c=h('button',{class:'ocard',onclick:()=>{
        if(k===next){slotEls[k].classList.add('full');slotEls[k].append(V(e)||'',h('span',null,t));c.remove();popEl(slotEls[k]);good();next++;done++;prog(done);
          if(next===round.length){ri++;setTimeout(()=>{if(ri<a.rounds.length)show();else finish(starsFor(CUR.err))},900)}}
        else{CUR.err++;bad();shake(c)}
      }},V(e),h('span',null,t));
      cards.append(c);
    }
    st.append(slots,cards);
  }
  show();
}

function runCompleta(a){
  const total=a.rounds.reduce((s,r)=>s+r.s.length,0);const {st,prog}=shell(a.t,a.sec,total);let ri=0,done=0;
  function show(){
    st.innerHTML='';const r=a.rounds[ri];let left=r.s.length;
    st.append(h('div',{class:'count'},`Ronda ${ri+1} de ${a.rounds.length}`),promptRow(a.p));
    const sents=h('div',{class:'sents'});
    for(const [s,w] of r.s){
      const [pre,post]=s.split('___');const b=h('span',{class:'blank'},'?');b.dataset.w=w;dropZone(b);
      const row=h('div',{class:'sent'},pre,b,post);
      const sb=sayBtn(s.replace('___','...'));if(sb){sb.style.cssText='width:36px;height:36px;font-size:16px;margin-left:8px;vertical-align:middle';row.append(sb)}
      sents.append(row);
    }
    const pool=h('div',{class:'pool'});
    for(const w of shuffle(r.s.map(x=>x[1]).concat(r.x||[]))){
      const c=makeChip(w);c.dataset.w=w;
      draggable(c,(chip,zone)=>{
        if(zone.classList.contains('full'))return;
        if(zone.dataset.w===chip.dataset.w){zone.textContent=chip.dataset.w;zone.classList.add('full');zone.removeAttribute('data-drop');chip.remove();popEl(zone);good();left--;done++;prog(done);
          if(left===0){ri++;setTimeout(()=>{if(ri<a.rounds.length)show();else finish(starsFor(CUR.err))},900)}}
        else{CUR.err++;bad();shake(chip);shake(zone)}
      });
      pool.append(c);
    }
    st.append(sents,pool);
  }
  show();
}

function runEtiqueta(a){
  const allLabs=a.figs.flatMap(f=>f.labs);const {st,prog}=shell(a.t,a.sec,allLabs.length);let done=0;
  st.append(promptRow(a.p));
  const pair=h('div',{class:'figpair'+(a.figs.length>1?' two':'')});
  for(const F of a.figs){
    const box=h('div',{class:'fig'});
    let leaders='';
    for(const [t,x,y,side,ly] of F.labs){const lx=side==='l'?110:290;leaders+=`<path d="M${lx} ${ly}L${x} ${y}" stroke="#1D2A44" stroke-width="2" fill="none"/><circle cx="${x}" cy="${y}" r="5" fill="#1D2A44" stroke="#fff" stroke-width="2"/>`}
    box.innerHTML=`<svg viewBox="0 0 400 440" aria-hidden="true">${F.svg}${leaders}</svg>`;
    for(const [t,x,y,side,ly] of F.labs){
      const lab=h('div',{class:'lab',style:{left:side==='l'?'0':'72.5%',top:(ly/440*100)+'%'}},'?');lab.dataset.w=t;dropZone(lab);box.append(lab);
    }
    pair.append(box);
  }
  const pool=h('div',{class:'pool'});
  for(const [t] of shuffle(allLabs)){
    const c=makeChip(t);c.dataset.w=t;
    draggable(c,(chip,zone)=>{
      if(zone.classList.contains('full'))return;
      if(zone.dataset.w===chip.dataset.w){zone.textContent=chip.dataset.w;zone.classList.add('full');zone.removeAttribute('data-drop');chip.remove();popEl(zone);good();done++;prog(done);if(done===allLabs.length)setTimeout(()=>finish(starsFor(CUR.err)),600)}
      else{CUR.err++;bad();shake(chip);shake(zone)}
    });
    pool.append(c);
  }
  st.append(pair,pool,h('p',{class:'hint'},'Pots arrossegar el nom o tocar-lo i després tocar el requadre.'));
}

function runSelecciona(a){
  const goodN=a.cards.filter(c=>c[2]).length;const {st,prog}=shell(a.t,a.sec,goodN);let found=0;
  const cnt=h('div',{class:'count'},`Has trobat 0 de ${goodN}`);
  st.append(promptRow(a.p+` (n'hi ha ${goodN})`));
  if(a.pic)st.append(h('div',{class:'qcard',style:{marginBottom:'14px',padding:'12px'}},h('div',{class:'pic',html:VH(a.pic)})));
  st.append(cnt);
  const g=h('div',{class:'sgrid'});
  for(const [t,v,ok] of shuffle(a.cards)){
    const c=h('button',{class:'scard'},V(v),h('span',null,t));
    c.addEventListener('click',()=>{
      if(c.classList.contains('ok'))return;
      if(ok){c.classList.add('ok');popEl(c);good();found++;prog(found);cnt.textContent=`Has trobat ${found} de ${goodN}`;if(found===goodN)setTimeout(()=>finish(starsFor(CUR.err)),700)}
      else{CUR.err++;bad();c.classList.add('no');shake(c);setTimeout(()=>c.classList.remove('no'),700)}
    });
    g.append(c);
  }
  st.append(g);
}

function runVF(a){
  const qs=shuffle(a.qs).slice(0,12);const {st,prog}=shell(a.t,a.sec,qs.length);let i=0;
  function show(){
    st.innerHTML='';prog(i);const [s,v,why]=qs[i];let first=true,locked=false;
    const card=h('div',{class:'qcard'},h('p',{class:'q'},s));
    const row=h('div',{class:'vfb'});
    const mk=(lab,val)=>{const b=h('button',{class:'opt',onclick:()=>{
      if(locked)return;
      if(val===v){locked=true;b.classList.add('ok');good();const w=why||(v?'Sí, és vertader.':'Exacte, és fals.');card.append(h('div',{class:'why'},w));setTimeout(()=>{i++;if(i<qs.length)show();else{prog(i);finish(starsFor(CUR.err))}},why?2000:1100)}
      else{if(first)CUR.err++;first=false;b.classList.add('no');bad();shake(b);b.disabled=true}
    }},lab);return b};
    row.append(mk('✔ Vertader',1),mk('✘ Fals',0));card.append(row);
    st.append(h('div',{class:'count'},`Frase ${i+1} de ${qs.length}`),h('div',{class:'prompt'},h('p',null,a.p),sayBtn(s)),card);
  }
  show();
}

function runLletres(a){
  const words=shuffle(a.words).slice(0,6);const {st,prog}=shell(a.t,a.sec,words.length);let wi=0;
  function show(){
    st.innerHTML='';prog(wi);const [w,e,clue]=words[wi];const letters=[...w];let pos=0;
    const boxes=letters.map(()=>h('span',null,''));
    let mix;do{mix=shuffle(letters.map((l,k)=>({l,k})))}while(letters.length>2&&mix.map(m=>m.l).join('')===w);
    st.append(h('div',{class:'count'},`Paraula ${wi+1} de ${words.length}`),promptRow(a.p),
      h('div',{class:'qcard'},h('div',{class:'pic',html:VH(e)}),h('p',{class:'q'},clue),h('div',{class:'word'},boxes),
      h('div',{class:'letters'},mix.map(m=>{const b=h('button',{class:'letter',onclick:()=>{
        if(m.l===letters[pos]){boxes[pos].textContent=m.l;popEl(boxes[pos]);b.classList.add('used');pos++;sGood();
          if(pos===letters.length){good();wi++;setTimeout(()=>{if(wi<words.length)show();else{prog(wi);finish(starsFor(CUR.err))}},900)}}
        else{CUR.err++;sBad();shake(b)}
      }},m.l);return b}))));
  }
  show();
}

function runMemory(a){
  const {st,prog}=shell(a.t,a.sec,a.pairs.length);let open=[],done=0,miss=0,busy=false;
  st.append(promptRow(a.p));
  const cards=[];a.pairs.forEach(([v,t,pair],k)=>{cards.push({k,html:`${VH(v)}<span>${t}</span>`});cards.push({k,html:`<span class="em">🏷️</span><span>${pair}</span>`})});
  const g=h('div',{class:'mem'});
  for(const c of shuffle(cards)){
    const b=h('button',{class:'mc','aria-label':'Carta'},'?');
    b.addEventListener('click',()=>{
      if(busy||b.classList.contains('up')||b.classList.contains('done'))return;
      b.classList.add('up');b.innerHTML=c.html;open.push([b,c]);
      if(open.length===2){const [[b1,c1],[b2,c2]]=open;open=[];
        if(c1.k===c2.k){b1.classList.replace('up','done');b2.classList.replace('up','done');good();done++;prog(done);if(done===a.pairs.length)setTimeout(()=>finish(miss<=4?3:miss<=9?2:1),700)}
        else{miss++;busy=true;setTimeout(()=>{for(const x of [b1,b2]){x.classList.remove('up');x.textContent='?'}busy=false},1000)}}
    });
    g.append(b);
  }
  st.append(g,h('p',{class:'hint'},'Gira dues cartes. Si són parella, es queden obertes.'));
}

function runExamen(a){
  // banc: totes les preguntes «tria» del tema (per secció) + frases V/F convertides
  const bySec={};
  for(const x of T.acts){if(x.type==='tria')(bySec[x.sec]=bySec[x.sec]||[]).push(...x.qs)}
  const ex=T.exam||{};const pick=[];
  for(const [sec,n] of Object.entries(ex.quota||{}))pick.push(...pickN(bySec[sec]||[],n));
  const vfA=T.acts.find(x=>x.id===ex.vfAct);
  if(vfA)pick.push(...pickN(vfA.qs,ex.vfN||2).map(([s,v])=>({q:s,o:v?['Vertader','Fals']:['Fals','Vertader'],e:'🤔'})));
  const qs=shuffle(pick);
  runTria({...a,p:'Tria la resposta correcta.'},qs,(fails)=>{
    const ok=qs.length-fails.length;const stars=ok>=qs.length-1?3:ok>=Math.ceil(qs.length*.66)?2:1;
    const extra=fails.length?h('div',{class:'fails'},h('div',null,'Repassa:'),fails.map(f=>h('div',null,f.q+' → ',h('b',null,f.o[0])))):null;
    finish(stars,`${ok} de ${qs.length} correctes`,extra);
  });
}

/* ================= FITXES ================= */
function openFitxes(n){
  const f=T.fitxes[n];const s=T.secs[f.sec];
  CUR={a:{id:'fitxes'},err:0};
  const {st,prog}=shell('Aprenem · '+(n+1)+' de '+T.fitxes.length,f.sec,T.fitxes.length);prog(n+1);
  const card=h('div',{class:'fx',style:{'--c':s.c,'--cb':s.cb}},h('div',{class:'prompt'},h('h3',{style:{flex:'1'}},f.t),sayBtn(f.say)));
  card.append(h('div',{html:f.html}));
  const prev=h('button',{class:'pill ghostb',disabled:n===0,onclick:()=>openFitxes(n-1)},'← Enrere');
  const next=n<T.fitxes.length-1?h('button',{class:'pill',onclick:()=>openFitxes(n+1)},'Següent ➜'):h('button',{class:'pill',onclick:()=>openAct(T.acts[0])},'A jugar! ➜');
  st.append(card,h('div',{class:'fnav'},prev,h('div',{class:'dots',html:T.fitxes.map((_,k)=>`<i class="${k===n?'on':''}"></i>`).join('')}),next));
}

/* ================= confeti ================= */
let confId=0;
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  const cols=['#E2513B','#2A78D2','#22A058','#F5B400','#7656D2'];
  const P=Array.from({length:120},()=>({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*14,vy:Math.random()*-12-4,s:6+Math.random()*6,c:cols[Math.random()*5|0],r:Math.random()*6}));
  const my=++confId;let t=0;(function f(){if(my!==confId){x.clearRect(0,0,c.width,c.height);return}x.clearRect(0,0,c.width,c.height);for(const p of P){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}if(++t<110)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})();
}
