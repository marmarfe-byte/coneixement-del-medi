/* =====================================================================
   TEMA 1 · El nostre cos en acció  (llibre pàg. 14-31)
   ===================================================================== */
(function(){
Object.assign(ICON,{
 estomac:'<svg viewBox="0 0 48 48"><path d="M28 4c1 6-1 9-5 11-7 3-14 9-13 19 1 9 12 11 20 6 7-4 12-12 11-21-1-5-3-8-6-10" fill="#F4A3A0" stroke="#B9473F" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 38c-2 3-6 4-8 4" fill="none" stroke="#B9473F" stroke-width="2.6" stroke-linecap="round"/></svg>',
 intesti:'<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="32" rx="12" fill="#F7B9A6" stroke="#B9473F" stroke-width="2.6"/><path d="M13 17q3-4 6 0t6 0 6 0 5 0M13 25q3-4 6 0t6 0 6 0 5 0M13 33q3-4 6 0t6 0 6 0 5 0" fill="none" stroke="#B9473F" stroke-width="2.3" stroke-linecap="round"/></svg>',
 renyons:'<svg viewBox="0 0 48 48"><path d="M16 8C8 8 5 15 5 22s3 15 11 15c4 0 6-3 5-6s-4-5-4-9 3-6 4-9-1-5-5-5z" fill="#B5473F"/><path d="M32 8c8 0 11 7 11 14s-3 15-11 15c-4 0-6-3-5-6s4-5 4-9-3-6-4-9 1-5 5-5z" fill="#B5473F"/></svg>',
 bufeta:'<svg viewBox="0 0 48 48"><path d="M12 6v8M36 6v8" stroke="#B88A1B" stroke-width="2.6" stroke-linecap="round"/><path d="M8 24c0-8 7-12 16-12s16 4 16 12-8 15-16 17C16 39 8 32 8 24z" fill="#F4C64F" stroke="#B88A1B" stroke-width="2.6"/><path d="M24 41v5" stroke="#B88A1B" stroke-width="3" stroke-linecap="round"/></svg>',
 traquea:'<svg viewBox="0 0 48 48"><rect x="17" y="3" width="14" height="42" rx="7" fill="#F8C9C3" stroke="#B9473F" stroke-width="2.6"/><path d="M18 11h12M18 18h12M18 25h12M18 32h12M18 39h12" stroke="#B9473F" stroke-width="2"/></svg>',
 venes:'<svg viewBox="0 0 48 48"><path d="M6 12q10 6 18 0t18 0M6 24q10 6 18 0t18 0M6 36q10 6 18 0t18 0" fill="none" stroke="#2E6FD0" stroke-width="4" stroke-linecap="round"/></svg>',
 arteries:'<svg viewBox="0 0 48 48"><path d="M6 12q10 6 18 0t18 0M6 24q10 6 18 0t18 0M6 36q10 6 18 0t18 0" fill="none" stroke="#D83A35" stroke-width="4" stroke-linecap="round"/></svg>',
 cos:'<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="14" fill="#F6C6A2"/><rect x="34" y="36" width="32" height="38" rx="12" fill="#2A78D2"/><path d="M36 42 20 60M64 42l16 18" stroke="#F6C6A2" stroke-width="9" stroke-linecap="round"/><path d="M43 72v22M57 72v22" stroke="#1D2A44" stroke-width="10" stroke-linecap="round"/><circle cx="45" cy="52" r="5" fill="#E2513B"/><circle cx="56" cy="58" r="4" fill="#22A058"/></svg>'
});
const ORG1={
 boca:{t:'boca',v:'👄'},estomac:{t:'estómac',v:'#estomac'},intesti:{t:'intestí',v:'#intesti'},
 nas:{t:'nas',v:'👃'},traquea:{t:'tràquea',v:'#traquea'},pulmons:{t:'pulmons',v:'🫁'},
 cor:{t:'cor',v:'🫀'},venes:{t:'venes',v:'#venes'},arteries:{t:'artèries',v:'#arteries'},
 renyons:{t:'renyons',v:'#renyons'},bufeta:{t:'bufeta',v:'#bufeta'}
};
const SKIN1='#F6C9A6',SKIN2='#E7AE86';
function bodyBase1(fill,stroke){return `
 <path d="M150 128 118 205 110 282" fill="none" stroke="${fill}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M250 128 282 205 290 282" fill="none" stroke="${fill}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M178 290v128M222 290v128" stroke="${fill}" stroke-width="32" stroke-linecap="round"/>
 <rect x="140" y="108" width="120" height="196" rx="38" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
 <rect x="186" y="92" width="28" height="24" fill="${fill}"/>
 <circle cx="200" cy="58" r="40" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`}
const FIGS1={
 nut:{svg:`${bodyBase1(SKIN1,SKIN2)}
   <path d="M162 40q38-30 76 0q-4-26-38-26t-38 26z" fill="#6B4A2E"/>
   <circle cx="185" cy="52" r="4" fill="#1D2A44"/><circle cx="215" cy="52" r="4" fill="#1D2A44"/>
   <path d="M200 58q-6 10 0 12" fill="none" stroke="${SKIN2}" stroke-width="3" stroke-linecap="round"/>
   <path d="M188 80q12 9 24 0" fill="#C94B4B" stroke="#A23A3A" stroke-width="2"/>
   <rect x="194" y="96" width="12" height="58" rx="6" fill="#F8C9C3" stroke="#B9473F" stroke-width="2"/>
   <ellipse cx="173" cy="170" rx="22" ry="34" fill="#F59CA9" stroke="#C25B6B" stroke-width="2"/>
   <ellipse cx="227" cy="170" rx="22" ry="34" fill="#F59CA9" stroke="#C25B6B" stroke-width="2"/>
   <path d="M205 196c-10-8-16-14-16-21 0-6 6-9 10-5l6 5 6-5c4-4 10-1 10 5 0 7-6 13-16 21z" fill="#D83A35"/>
   <path d="M160 226c-7 0-10 6-10 12s3 12 10 12c3 0 4-2 3-5s-3-4-3-7 2-5 3-7-1-5-3-5z" fill="#B5473F"/>
   <path d="M240 226c7 0 10 6 10 12s-3 12-10 12c-3 0-4-2-3-5s3-4 3-7-2-5-3-7 1-5 3-5z" fill="#B5473F"/>
   <path d="M196 208c1 6-1 8-5 10-7 3-14 7-12 15 2 7 12 7 18 3 6-4 9-10 8-18" fill="#F4A3A0" stroke="#B9473F" stroke-width="2"/>
   <rect x="168" y="246" width="64" height="38" rx="14" fill="#F7B9A6" stroke="#B9473F" stroke-width="2"/>
   <path d="M176 258q4-5 8 0t8 0 8 0 8 0 8 0M176 272q4-5 8 0t8 0 8 0 8 0 8 0" fill="none" stroke="#B9473F" stroke-width="2"/>
   <path d="M186 294c0-6 6-8 14-8s14 2 14 8-7 10-14 11c-7-1-14-5-14-11z" fill="#F4C64F" stroke="#B88A1B" stroke-width="2"/>`,
  labs:[['nas',200,64,'l',48],['boca',200,82,'r',82],['tràquea',200,125,'l',118],['pulmons',230,160,'r',150],['cor',203,186,'l',182],['estómac',190,224,'l',236],['renyons',243,236,'r',222],['intestí',215,268,'r',285],['bufeta',200,297,'l',300]]},
 ossos:{svg:`${bodyBase1('#E3ECF5','#C3D1E0')}
   <circle cx="200" cy="56" r="34" fill="#FFFDF7" stroke="#7E8AA0" stroke-width="3"/>
   <circle cx="187" cy="54" r="7" fill="#7E8AA0"/><circle cx="213" cy="54" r="7" fill="#7E8AA0"/>
   <path d="M190 76h20" stroke="#7E8AA0" stroke-width="3"/>
   <path d="M200 92v196" stroke="#FFFDF7" stroke-width="12" stroke-linecap="round"/>
   <path d="M200 92v196" stroke="#7E8AA0" stroke-width="12" stroke-dasharray="8 4" stroke-opacity=".35"/>
   ${[130,150,170,190,210].map(y=>`<path d="M200 ${y}q-40 2-44 22M200 ${y}q40 2 44 22" fill="none" stroke="#FFFDF7" stroke-width="7" stroke-linecap="round"/><path d="M200 ${y}q-40 2-44 22M200 ${y}q40 2 44 22" fill="none" stroke="#7E8AA0" stroke-width="1.5"/>`).join('')}
   <path d="M152 124 128 200M248 124l24 76" stroke="#FFFDF7" stroke-width="11" stroke-linecap="round"/>
   <path d="M128 200 116 278M272 200l12 78" stroke="#FFFDF7" stroke-width="8" stroke-linecap="round"/>
   <path d="M170 284q30 22 60 0l6 18q-36 18-72 0z" fill="#FFFDF7" stroke="#7E8AA0" stroke-width="2"/>
   <path d="M180 302 177 368M220 302l3 66" stroke="#FFFDF7" stroke-width="13" stroke-linecap="round"/>
   <path d="M177 372 175 424M223 372l2 52" stroke="#FFFDF7" stroke-width="9" stroke-linecap="round"/>`,
  labs:[['crani',178,40,'l',46],['húmer',140,162,'l',160],['costelles',238,172,'r',150],['columna vertebral',200,250,'r',245],['fèmur',178,336,'l',338]]},
 muscs:{svg:`${bodyBase1('#D9534F','#B23B37')}
   <circle cx="186" cy="54" r="5" fill="#fff"/><circle cx="214" cy="54" r="5" fill="#fff"/>
   <rect x="152" y="126" width="44" height="40" rx="14" fill="#E9837D"/><rect x="204" y="126" width="44" height="40" rx="14" fill="#E9837D"/>
   ${[0,1,2].map(r=>`<rect x="178" y="${178+r*26}" width="20" height="22" rx="7" fill="#E9837D"/><rect x="202" y="${178+r*26}" width="20" height="22" rx="7" fill="#E9837D"/>`).join('')}
   <ellipse cx="133" cy="170" rx="13" ry="26" transform="rotate(22 133 170)" fill="#E9837D"/>
   <ellipse cx="267" cy="170" rx="13" ry="26" transform="rotate(-22 267 170)" fill="#E9837D"/>
   <ellipse cx="248" cy="296" rx="16" ry="20" fill="#C9453F" stroke="#E9837D" stroke-width="3"/>
   <ellipse cx="178" cy="388" rx="12" ry="22" fill="#E9837D"/><ellipse cx="222" cy="388" rx="12" ry="22" fill="#E9837D"/>`,
  labs:[['pectoral',226,146,'r',130],['bíceps',133,170,'l',170],['abdominals',212,215,'r',215],['gluti',250,298,'r',300],['bessó',178,390,'l',388]]}
};
const orgList1=ids=>`<div class="organs">${ids.map(k=>`<span>${VH(ORG1[k].v)}${ORG1[k].t}</span>`).join('')}</div>`;
const FITXES1=[
 {sec:'gen',t:'Les tres funcions vitals',say:'Les persones som éssers vius. Fem tres funcions vitals per a créixer i viure: nutrició, relació i reproducció.',html:`
  <p>Les persones som <b>éssers vius</b>. Fem <b>tres funcions vitals</b> per a créixer i viure.</p>
  <div class="trio">
   <div class="box" style="--c:var(--nut);--cb:var(--nut-bg)"><h4><span class="em">🍎</span>Nutrició</h4><p>Aconseguim <b>energia</b> dels aliments i de l'aire que respirem.</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">👀</span>Relació</h4><p>Sabem el que passa al nostre voltant amb els <b>sentits</b> i reaccionem.</p></div>
   <div class="box" style="--c:var(--rep);--cb:var(--rep-bg)"><h4><span class="em">👶</span>Reproducció</h4><p>Podem tindre <b>fills i filles</b> semblants a nosaltres.</p></div>
  </div>
  <p class="key">🤖 Un robot es mou i parla, però <u>no</u> és un ésser viu.</p>`},
 {sec:'nut',t:'La funció de nutrició',say:'Per a córrer, parlar o jugar necessitem energia. En la funció de nutrició treballen quatre aparells: el digestiu, el respiratori, el circulatori i l\'excretor.',html:`
  <p>Per a córrer, parlar o jugar necessitem <b>energia</b>. Hi treballen <b>quatre aparells</b>:</p>
  <div class="trio">
   <div class="box" style="--c:var(--nut);--cb:var(--nut-bg)"><h4>Aparell digestiu</h4><p>Transforma els aliments en <b>nutrients</b>.</p>${orgList1(['boca','estomac','intesti'])}</div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4>Aparell respiratori</h4><p>Agafa l'<b>oxigen</b> de l'aire. L'oxigen és un gas que necessitem.</p>${orgList1(['nas','traquea','pulmons'])}</div>
   <div class="box" style="--c:#C2185B;--cb:#FCE4EC"><h4>Aparell circulatori</h4><p><b>Reparteix</b> els nutrients i l'oxigen per tot el cos.</p>${orgList1(['cor','venes','arteries'])}</div>
   <div class="box" style="--c:var(--hab);--cb:var(--hab-bg)"><h4>Aparell excretor</h4><p><b>Trau</b> del cos el que no necessitem.</p>${orgList1(['renyons','bufeta'])}</div>
  </div>`},
 {sec:'rel',t:'La funció de relació',say:'Amb la funció de relació sabem el que passa al nostre voltant. Primer rebem informació amb els sentits. Després el cervell processa la informació. Al final ens movem amb l\'aparell locomotor, que està format pels ossos i els músculs.',html:`
  <p>Gràcies a la funció de relació sabem el que passa al nostre voltant i reaccionem.</p>
  <div class="steps">
   <div class="step"><b class="n">1</b><span>👂 Rebem informació amb els <b>sentits</b>.</span></div>
   <div class="step"><b class="n">2</b><span>🧠 El <b>cervell</b> processa la informació.</span></div>
   <div class="step"><b class="n">3</b><span>🏃 Ens movem amb l'<b>aparell locomotor</b>.</span></div>
  </div>
  <p><b>Els cinc sentits:</b> vista 👀 ulls · oïda 👂 orelles · olfacte 👃 nas · gust 👅 llengua · tacte ✋ pell</p>
  <p>L'aparell locomotor està format pels <b>ossos</b> i els <b>músculs</b>.</p>
  <div class="trio">
   <div class="box" style="--c:#6B7A90;--cb:#EEF1F5"><h4><span class="em">🦴</span>Ossos</h4><p>Són <b>durs i rígids</b>. Sostenen el cos i protegeixen òrgans com el cervell i els pulmons.</p><p>crani · costelles · húmer · columna vertebral · fèmur</p></div>
   <div class="box" style="--c:var(--nut);--cb:var(--nut-bg)"><h4><span class="em">💪</span>Músculs</h4><p>Són <b>blans i elàstics</b>. S'estiren i es contrauen perquè ens puguem moure.</p><p>bíceps · pectoral · abdominals · gluti · bessó</p></div>
  </div>`},
 {sec:'rep',t:'La funció de reproducció',say:'Gràcies a la funció de reproducció podem tindre fills semblants a nosaltres. Durant l\'embaràs, un nou ésser creix dins del ventre de la mare. L\'embaràs dura més o menys nou mesos.',html:`
  <p>Gràcies a la funció de reproducció podem tindre <b>fills</b> semblants a nosaltres.</p>
  <p>Durant l'<b>embaràs</b>, un nou ésser creix dins del <b>ventre de la mare</b>. L'embaràs dura més o menys <b>nou mesos</b>.</p>
  <div class="months">${[1,2,3,4,5,6,7,8,9].map(m=>`<div><i style="width:${8+m*3}px;height:${8+m*3}px"></i>${m}</div>`).join('')}</div>
  <div class="trio">
   <div class="box" style="--c:var(--rep);--cb:var(--rep-bg)"><h4>Aparell reproductor femení</h4><p>ovaris · úter · vagina</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4>Aparell reproductor masculí</h4><p>testicles · penis</p></div>
  </div>
  <p class="key">Un <b>descendent</b> és un fill o una filla.</p>`},
 {sec:'hab',t:'Hàbits saludables',say:'Per a sentir-nos bé hem de tindre hàbits saludables: endreçar-nos cada dia, dormir unes deu hores, menjar de tot, fer esport i passar temps amb els amics i la família. Quan alguna part del cos no funciona bé, ens posem malalts i anem al metge.',html:`
  <p>Per a sentir-nos bé hem de tindre <b>hàbits saludables</b>:</p>
  <div class="trio">
   <div class="box" style="--c:var(--hab);--cb:var(--hab-bg)"><h4><span class="em">🚿</span>Endreçar-se</h4><p>Llavar-nos i rentar-nos les dents cada dia.</p></div>
   <div class="box" style="--c:var(--hab);--cb:var(--hab-bg)"><h4><span class="em">😴</span>Dormir</h4><p>Unes <b>deu hores</b> cada dia.</p></div>
   <div class="box" style="--c:var(--hab);--cb:var(--hab-bg)"><h4><span class="em">🥗</span>Menjar de tot</h4><p>Una alimentació <b>variada</b>.</p></div>
   <div class="box" style="--c:var(--hab);--cb:var(--hab-bg)"><h4><span class="em">⚽</span>Fer esport</h4><p>Sempre <b>ben equipats</b>: casc per a la bici!</p></div>
   <div class="box" style="--c:var(--hab);--cb:var(--hab-bg)"><h4><span class="em">👫</span>Amics i família</h4><p>Passar temps amb les persones que estimem.</p></div>
  </div>
  <p>Si no ho fem, el cos no funciona bé i ens podem posar <b>malalts</b>. Llavors anem al <b>metge</b>.</p>
  <p class="key">❤️ El cor és com un <b>puny</b>. Fent esport es fa més gran i fort.<br>🦷 Amb les dents de davant <b>mosseguem</b> i amb les del fons <b>mastegem</b>.</p>`}
];

const FUNC_BINS1=[{id:'nut',t:'Nutrició',e:'🍎',c:'var(--nut)',cb:'var(--nut-bg)'},{id:'rel',t:'Relació',e:'👀',c:'var(--rel)',cb:'var(--rel-bg)'},{id:'rep',t:'Reproducció',e:'👶',c:'var(--rep)',cb:'var(--rep-bg)'}];

const ACTS1=[
 /* ---- funcions vitals ---- */
 {id:'funcions',sec:'gen',e:'🧺',t:'Les tres funcions',k:'Arrossega a la cistella',type:'classifica',
  p:'Quina funció vital és? Arrossega cada targeta a la seua cistella.',
  bins:FUNC_BINS1,
  items:[['Pilar berena una pera','🍐','nut'],['Respire aire pel nas','👃','nut'],['Bec un got d\'aigua','🥛','nut'],['Vaig al bany a fer pipí','🚽','nut'],
   ['Alícia respon al telèfon','📞','rel'],['Olore una flor','🌹','rel'],['Veig la cistella i tire','🏀','rel'],['Toque la neu i sent fred','❄️','rel'],['Escolte música','🎵','rel'],
   ['Esther i Joan tindran un bebé','👶','rep'],['Una mare espera un bebé','🤰','rep'],['Els fills s\'assemblen als pares','👨‍👧','rep']]},
 {id:'funcionsq',sec:'gen',e:'❓',t:'Quina funció és?',k:'Tria la resposta',type:'tria',
  p:'Llig i tria la resposta correcta.',
  qs:[
   {q:'Quantes funcions vitals fem les persones?',o:['3','2','5'],why:'Nutrició, relació i reproducció.'},
   {q:'Quines són les tres funcions vitals?',o:['Nutrició, relació i reproducció','Menjar, dormir i jugar','Vista, oïda i tacte']},
   {e:'🍐',q:'Pilar berena una pera. Quina funció és?',o:['Nutrició','Relació','Reproducció']},
   {e:'📞',q:'Alícia respon al telèfon. Quina funció és?',o:['Relació','Nutrició','Reproducció']},
   {e:'👶',q:'Esther i Joan tindran un bebé. Quina funció és?',o:['Reproducció','Relació','Nutrició']},
   {e:'👂',q:'Quina funció ens permet rebre informació de l\'exterior?',o:['Relació','Nutrició','Reproducció']},
   {e:'⚡',q:'Amb quina funció aconseguim energia dels aliments i de l\'aire?',o:['Nutrició','Relació','Reproducció']},
   {e:'🤖',q:'Un robot es mou i parla. És un ésser viu?',o:['No','Sí'],why:'Un robot no menja, no creix i no pot tindre fills.'}
  ]},

 /* ---- nutrició ---- */
 {id:'aparells',sec:'nut',e:'🫁',t:'Els quatre aparells',k:'Arrossega els òrgans',type:'classifica',
  p:'A quin aparell pertany cada òrgan? Arrossega\'l a la seua cistella.',
  bins:[{id:'dig',t:'Digestiu',e:'🍽️',c:'var(--nut)',cb:'var(--nut-bg)'},{id:'res',t:'Respiratori',e:'🌬️',c:'var(--rel)',cb:'var(--rel-bg)'},{id:'cir',t:'Circulatori',e:'❤️',c:'#C2185B',cb:'#FCE4EC'},{id:'exc',t:'Excretor',e:'💧',c:'var(--hab)',cb:'var(--hab-bg)'}],
  items:[['boca','boca','dig'],['estómac','estomac','dig'],['intestí','intesti','dig'],['nas','nas','res'],['tràquea','traquea','res'],['pulmons','pulmons','res'],['cor','cor','cir'],['venes','venes','cir'],['artèries','arteries','cir'],['renyons','renyons','exc'],['bufeta','bufeta','exc']].map(([t,o,c])=>[t,ORG1[o].v,c])},
 {id:'quefa',sec:'nut',e:'🔗',t:'Què fa cada aparell?',k:'Unix amb una línia',type:'uneix',
  p:'Unix cada aparell amb el que fa. Toca un de l\'esquerra i després el seu company.',
  pairs:[['🍽️ Aparell digestiu','Transforma els aliments en nutrients'],['🌬️ Aparell respiratori','Agafa l\'oxigen de l\'aire'],['❤️ Aparell circulatori','Reparteix els nutrients i l\'oxigen pel cos'],['💧 Aparell excretor','Trau del cos el que no necessitem']]},
 {id:'cosnut',sec:'nut',e:'🧍',t:'Posa nom als òrgans',k:'Etiqueta el cos',type:'etiqueta',
  p:'Arrossega cada nom al seu lloc del cos.',figs:[FIGS1.nut]},
 {id:'nutq',sec:'nut',e:'🫀',t:'A quin aparell?',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🫀',q:'A quin aparell pertany el cor?',o:['Circulatori','Digestiu','Respiratori']},
   {e:'🫁',q:'A quin aparell pertanyen els pulmons?',o:['Respiratori','Excretor','Digestiu']},
   {e:'#estomac',q:'A quin aparell pertany l\'estómac?',o:['Digestiu','Circulatori','Respiratori']},
   {e:'#renyons',q:'A quin aparell pertanyen els renyons?',o:['Excretor','Digestiu','Circulatori']},
   {e:'#bufeta',q:'I la bufeta?',o:['Excretor','Respiratori','Digestiu']},
   {e:'👃',q:'Per on entra l\'aire que respirem?',o:['Pel nas','Per l\'estómac','Pel cor']},
   {e:'🫧',q:'Què agafa l\'aparell respiratori de l\'aire?',o:['L\'oxigen','Els nutrients','L\'aigua'],why:'L\'oxigen és un gas que necessitem per a tindre energia.'},
   {e:'🔢',q:'Quants aparells treballen en la funció de nutrició?',o:['4','2','10']},
   {e:'🌬️',q:'Per què és important respirar aire net?',o:['Perquè l\'aire té oxigen, que necessitem','Perquè fa bona olor','Perquè és fred']}
  ]},

 /* ---- relació ---- */
 {id:'sentits',sec:'rel',e:'👀',t:'Els cinc sentits',k:'Unix amb una línia',type:'uneix',
  p:'Unix cada sentit amb el seu òrgan.',
  pairs:[['Vista','👀 ulls'],['Oïda','👂 orelles'],['Olfacte','👃 nas'],['Gust','👅 llengua'],['Tacte','✋ pell']]},
 {id:'ordrel',sec:'rel',e:'🏀',t:'Primer, després, al final',k:'Ordena els passos',type:'ordena',
  p:'Com funciona la relació? Toca les targetes en ordre: què passa primer?',
  rounds:[
   [['Veig la cistella','👀'],['Pense en el tir','🧠'],['Tire la pilota','🏀']],
   [['Rebem informació amb els sentits','👂'],['El cervell processa la informació','🧠'],['Ens movem amb l\'aparell locomotor','🏃']],
   [['Sent el gat: «meu, meu»','🐱'],['Pense: el gat té fam!','💭'],['Li pose el menjar','🥣']],
   [['Toque la neu: fa fred!','❄️'],['El cervell pensa: tinc fred','🧠'],['Em pose els guants','🧤']]
  ]},
 {id:'ossosmusculs',sec:'rel',e:'🦴',t:'Ossos o músculs?',k:'Arrossega a la cistella',type:'classifica',
  p:'És un os o un múscul? Arrossega cada targeta a la seua cistella.',
  bins:[{id:'os',t:'Ossos',e:'🦴',c:'#5E6C82',cb:'#EEF1F5'},{id:'mu',t:'Músculs',e:'💪',c:'var(--nut)',cb:'var(--nut-bg)'}],
  items:[['crani',null,'os'],['costelles',null,'os'],['húmer',null,'os'],['columna vertebral',null,'os'],['fèmur',null,'os'],['són durs i rígids',null,'os'],['protegeixen el cervell',null,'os'],
   ['bíceps',null,'mu'],['pectoral',null,'mu'],['abdominals',null,'mu'],['gluti',null,'mu'],['bessó',null,'mu'],['són blans i elàstics',null,'mu'],['s\'estiren i es contrauen',null,'mu']]},
 {id:'cosrel',sec:'rel',e:'💀',t:'L\'esquelet i els músculs',k:'Etiqueta el cos',type:'etiqueta',
  p:'Arrossega cada nom al seu lloc.',figs:[FIGS1.ossos,FIGS1.muscs]},
 {id:'relq',sec:'rel',e:'🧠',t:'Pensa i respon',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🧠',q:'Qui processa la informació que arriba dels sentits?',o:['El cervell','El cor','L\'estómac']},
   {e:'🏃',q:'L\'aparell locomotor està format per…',o:['Ossos i músculs','Cor i venes','Nas i pulmons']},
   {e:'🦴',q:'Com són els ossos?',o:['Durs i rígids','Blans i elàstics']},
   {e:'💪',q:'Com són els músculs?',o:['Blans i elàstics','Durs i rígids']},
   {e:'💀',q:'Quin os protegeix el cervell?',o:['El crani','El fèmur','L\'húmer']},
   {e:'🫁',q:'Quins ossos protegeixen els pulmons?',o:['Les costelles','El crani','El fèmur']},
   {e:'💪',q:'Quin d\'aquests és un múscul?',o:['El bíceps','El crani','Les costelles']},
   {e:'🦵',q:'Quin d\'aquests és un os?',o:['El fèmur','El bessó','El pectoral']},
   {e:'🌹',q:'Amb quin sentit olorem una flor?',o:['Olfacte','Vista','Oïda']},
   {e:'👅',q:'Amb quin òrgan notem el gust del menjar?',o:['La llengua','La pell','Les orelles']},
   {e:'🦆',q:'Ens podem fiar sempre dels sentits?',o:['No, de vegades ens enganyen','Sí, sempre'],why:'Hi ha dibuixos que semblen un ànec i un conill alhora!'}
  ]},

 /* ---- reproducció ---- */
 {id:'reprodorg',sec:'rep',e:'🧬',t:'Femení o masculí?',k:'Arrossega a la cistella',type:'classifica',
  p:'A quin aparell reproductor pertany cada òrgan?',
  bins:[{id:'fem',t:'Aparell reproductor femení',e:'',c:'var(--rep)',cb:'var(--rep-bg)'},{id:'mas',t:'Aparell reproductor masculí',e:'',c:'var(--rel)',cb:'var(--rel-bg)'}],
  items:[['ovaris',null,'fem'],['úter',null,'fem'],['vagina',null,'fem'],['testicles',null,'mas'],['penis',null,'mas']]},
 {id:'repparaules',sec:'rep',e:'🖍️',t:'Paraules de la reproducció',k:'Toca les correctes',type:'selecciona',
  p:'Toca totes les paraules que tenen relació amb la reproducció.',
  cards:[['descendent','👧',1],['nadó','👶',1],['úter','🤰',1],['embaràs','🤱',1],['intestí','#intesti',0],['pulmó','🫁',0],['os','🦴',0],['nas','👃',0]]},
 {id:'repq',sec:'rep',e:'👶',t:'L\'embaràs',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'👨‍👩‍👧',q:'Per a què servix la funció de reproducció?',o:['Per a tindre fills semblants a nosaltres','Per a aconseguir energia','Per a moure\'ns']},
   {e:'📅',q:'Quant dura l\'embaràs, més o menys?',o:['Nou mesos','Dos mesos','Dos anys']},
   {e:'🤰',q:'On creix el bebé durant l\'embaràs?',o:['Dins del ventre de la mare','Dins d\'un ou','En un bressol']},
   {e:'🤔',q:'Quina d\'aquestes imatges NO és reproducció humana?',o:['🤖 Uns robots','👶 Un bebé','🤰 Una mare embarassada']},
   {e:'🌍',q:'Què passaria si cap ésser viu es reproduïra?',o:['Desapareixerien tots els éssers vius','No passaria res','Hi hauria més animals']},
   {e:'👧',q:'Què és un descendent?',o:['Un fill o una filla','Un avi o una àvia','Un amic']},
   {e:'🧬',q:'Els ovaris i l\'úter són de l\'aparell reproductor…',o:['Femení','Masculí']},
   {e:'🧬',q:'Els testicles són de l\'aparell reproductor…',o:['Masculí','Femení']},
   {e:'👨‍👧',q:'A qui s\'assemblen els fills?',o:['Als seus pares','A un robot','A ningú']}
  ]},

 /* ---- hàbits ---- */
 {id:'habits',sec:'hab',e:'🪥',t:'Hàbits saludables',k:'Toca els bons',type:'selecciona',
  p:'Toca tots els hàbits saludables.',
  cards:[['Rentar-se les dents','🪥',1],['Llavar-se les mans','🧼',1],['Dormir unes deu hores','😴',1],['Menjar fruita i verdura','🥗',1],['Fer esport','⚽',1],['Jugar amb els amics','👫',1],['Portar casc en bici','🚲',1],
   ['Mirar el mòbil al llit','📱',0],['Menjar papes cada dia','🍟',0],['Consola tota la vesprada','🎮',0],['Menjar molts dolços','🍭',0],['Dormir molt poquet','🥱',0]]},
 {id:'habq',sec:'hab',e:'🏊',t:'Llegim i pensem',k:'El cor, les dents i l\'esport',type:'tria',
  p:'Llig i tria la resposta correcta.',
  qs:[
   {e:'✊',q:'El cor té més o menys la grandària d\'un…',o:['Puny','Meló','Pèsol']},
   {e:'🏊',q:'Què fa que el cor siga més gran i fort?',o:['Practicar esport','Dormir poquet','Menjar dolços']},
   {e:'👶',q:'Com batega el cor d\'un bebé?',o:['Molt de pressa','Molt a poc a poc','No batega']},
   {e:'📈',q:'Quan el bebé cresca, el seu cor serà…',o:['Més gran','Més xicotet','Igual']},
   {e:'🎮',ctx:'Adrià ha jugat tota la vesprada a la consola i ha menjat papes. Nerea ha anat a natació i ha berenat fruita.',q:'Qui ha tingut hàbits saludables?',o:['Nerea','Adrià','Els dos']},
   {e:'💡',q:'Quin consell li donaries a Adrià?',o:['Que menge millor i faça esport','Que jugue més a la consola','Que menge més papes']},
   {e:'🦷',q:'Quan mengem, utilitzem totes les dents de la mateixa manera?',o:['No','Sí']},
   {e:'🍎',q:'Amb quines dents mosseguem la poma?',o:['Amb les de davant','Amb les del fons']},
   {e:'😋',q:'Amb quines dents mastegues abans d\'engolir?',o:['Amb les del fons','Amb les de davant']},
   {e:'🚲',q:'Què necessites per a muntar en bici?',o:['Un casc','Unes ulleres de nadar','Un barret de festa'],why:'Quan fem esport hem d\'anar ben equipats.'},
   {e:'⚽',q:'Què aconseguim fent esport?',o:['Totes: cos fort, descans i amics','Només cansar-nos','Res']},
   {e:'🤒',q:'Quan alguna part del cos no funciona bé…',o:['Estem malalts i anem al metge','Anem al cine','No passa res']},
   {e:'😴',q:'Quantes hores hem de dormir, més o menys?',o:['Deu','Quatre','Quinze']}
  ]},

 /* ---- repàs ---- */
 {id:'completa',sec:'rev',e:'✏️',t:'Completa les frases',k:'Posa la paraula',type:'completa',
  p:'Arrossega la paraula que falta a cada frase.',
  rounds:[
   {s:[['Els éssers vius fem tres funcions ___.','vitals'],['Amb la funció de ___ aconseguim energia.','nutrició'],['Amb la funció de ___ sabem què passa al nostre voltant.','relació'],['Amb la funció de ___ podem tindre fills.','reproducció']],x:['sentits']},
   {s:[['L\'aparell digestiu transforma els aliments en ___.','nutrients'],['L\'___ és un gas que necessitem.','oxigen'],['El ___ processa la informació.','cervell'],['El ___ reparteix la sang pel cos.','cor']],x:['nas']},
   {s:[['Els ossos són durs i ___.','rígids'],['Els músculs són blans i ___.','elàstics'],['L\'embaràs dura més o menys ___ mesos.','nou'],['Hem de dormir unes ___ hores.','deu']],x:['dos']},
   {s:[['Quan el cos no funciona bé, estem ___.','malalts'],['Per a muntar en bici portem ___.','casc'],['El ___ protegeix el cervell.','crani'],['Un fill o una filla és un ___.','descendent']],x:['bíceps']}
  ]},
 {id:'vf',sec:'rev',e:'✅',t:'Vertader o fals?',k:'Decidix',type:'vf',
  p:'És vertader o fals?',
  qs:[
   ['Un robot és un ésser viu.',0],['Les persones fem tres funcions vitals.',1],['El cor és de l\'aparell respiratori.',0,'El cor és de l\'aparell circulatori.'],
   ['Els pulmons són de l\'aparell respiratori.',1],['Els renyons i la bufeta són de l\'aparell excretor.',1],['Els ossos són blans i elàstics.',0,'Els ossos són durs i rígids.'],
   ['El crani protegeix el cervell.',1],['L\'aparell locomotor està format pels ossos i els músculs.',1],['L\'embaràs dura dos mesos.',0,'Dura més o menys nou mesos.'],
   ['Mirar el mòbil al llit és un hàbit saludable.',0],['Quan fem esport hem d\'anar ben equipats.',1],['El cor d\'un bebé és més gran que el d\'un adult.',0,'És molt més xicotet i batega molt de pressa.'],
   ['Fent esport, el cor es fa més gran i fort.',1],['Els sentits ens informen del que passa al nostre voltant.',1],['L\'estómac és de l\'aparell digestiu.',1],['Amb l\'oïda olorem les flors.',0,'Olorem amb l\'olfacte, pel nas.']
  ]},
 {id:'lletres',sec:'rev',e:'🔤',t:'Lletres boges',k:'Forma la paraula',type:'lletres',
  p:'Toca les lletres en ordre per a formar la paraula.',
  words:[['COR','🫀','Batega i reparteix la sang.'],['NAS','👃','Per ací entra l\'aire.'],['CRANI','💀','Os que protegeix el cervell.'],['BUFETA','💧','Guarda el pipí.'],['PULMONS','🫁','Agafen l\'oxigen de l\'aire.'],['CERVELL','🧠','Processa la informació.'],['OSSOS','🦴','Són durs i rígids.'],['EMBARÀS','🤰','Dura nou mesos.']]},
 {id:'parelles',sec:'rev',e:'🃏',t:'Parelles',k:'Joc de memòria',type:'memory',
  p:'Busca les parelles: cada òrgan amb el seu aparell.',
  pairs:[['🫁','pulmons','Respiratori'],['🫀','cor','Circulatori'],['#estomac','estómac','Digestiu'],['#bufeta','bufeta','Excretor'],['🦴','os','Locomotor'],['🧠','cervell','Relació']]},
 {id:'examen',sec:'rev',e:'🏆',t:'Examen final',k:'12 preguntes de tot el tema',type:'examen',
  p:'Respon les 12 preguntes. Al final veuràs la teua nota!'}
];

TEMES.push({
  id:'t1', tab:'Tema 1', tabSub:'El nostre cos', emoji:'🧍',
  titol:'El nostre cos en acció', pagines:'Llibre: pàgines 14–31',
  hero:ICON.cos,
  secs:{
 gen:{n:'Les funcions vitals',c:'var(--gen)',cb:'var(--gen-bg)',d:'Nutrició, relació i reproducció'},
 nut:{n:'Funció de nutrició',c:'var(--nut)',cb:'var(--nut-bg)',d:'Aconseguim energia'},
 rel:{n:'Funció de relació',c:'var(--rel)',cb:'var(--rel-bg)',d:'Sentits, cervell, ossos i músculs'},
 rep:{n:'Funció de reproducció',c:'var(--rep)',cb:'var(--rep-bg)',d:'Tindre fills'},
 hab:{n:'Cuidem el cos',c:'var(--hab)',cb:'var(--hab-bg)',d:'Hàbits saludables'},
 rev:{n:'Repàs',c:'var(--gen)',cb:'var(--gen-bg)',d:'Per a preparar l\'examen'}
  },
  fitxes:FITXES1, acts:ACTS1,
  exam:{quota:{gen:3,nut:2,rel:2,rep:2,hab:1},vfAct:'vf',vfN:2}
});
})();
