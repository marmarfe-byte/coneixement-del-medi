/* =====================================================================
   SEGON EXAMEN · Els animals
   Tema 2 «Benvinguts al món animal!» pàg. 34-43
   Tema 3 pàg. 56-59 (adaptacions i cadenes alimentàries)
   ===================================================================== */
(function(){
Object.assign(ICON,{
 medusa:'<svg viewBox="0 0 48 48"><path d="M8 24C8 12 16 6 24 6s16 6 16 18c-4 2-28 2-32 0z" fill="#E1B3EE" stroke="#9B59B6" stroke-width="2.4"/><path d="M14 26q-3 6 1 10t0 9M21 26q-2 7 2 11M28 26q3 6-1 10t1 8M35 26q2 5-1 9" fill="none" stroke="#9B59B6" stroke-width="2.4" stroke-linecap="round"/></svg>',
 ous:'<svg viewBox="0 0 48 48">'+[[14,16],[26,12],[36,20],[18,28],[30,30],[10,36],[24,40],[38,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#EAF4FB" stroke="#9DB7C9" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="2.6" fill="#2D3A2A"/>`).join('')+'</svg>',
 cullerot:'<svg viewBox="0 0 48 48"><path d="M24 24c-6-6-14-4-20 0 6 4 14 6 20 0z" fill="#8FA27E"/><ellipse cx="32" cy="24" rx="11" ry="9" fill="#4F5F43"/><circle cx="37" cy="21" r="2" fill="#fff"/></svg>',
 cullerot2:'<svg viewBox="0 0 48 48"><path d="M20 24c-6-5-12-4-17-1 5 4 11 6 17 1z" fill="#8FA27E"/><ellipse cx="29" cy="24" rx="12" ry="9" fill="#5E7A44"/><path d="M22 31l-4 7M34 31l3 7M24 17l-3-5M35 17l3-5" stroke="#5E7A44" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="21" r="2" fill="#fff"/></svg>',
 pelica:'<svg viewBox="0 0 48 48"><ellipse cx="20" cy="30" rx="14" ry="10" fill="#F2F2F2" stroke="#9AA5B1" stroke-width="2"/><circle cx="30" cy="16" r="6" fill="#F2F2F2" stroke="#9AA5B1" stroke-width="2"/><path d="M34 15l12 4-12 5c2 3 1 6-3 5z" fill="#F2B544" stroke="#C98A12" stroke-width="1.5"/><circle cx="31" cy="15" r="1.4" fill="#1D2A44"/><path d="M18 40v6M24 40v6" stroke="#E79A2B" stroke-width="2.4" stroke-linecap="round"/></svg>',
 cigonya:'<svg viewBox="0 0 48 48"><ellipse cx="22" cy="24" rx="12" ry="7" fill="#fff" stroke="#9AA5B1" stroke-width="2"/><path d="M14 22c-4-6 2-8 8-6" fill="#1D2A44"/><path d="M30 20q4-8 4-14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M30 20q4-8 4-14" stroke="#9AA5B1" stroke-width="1.2" fill="none"/><circle cx="34" cy="6" r="3.5" fill="#fff" stroke="#9AA5B1" stroke-width="1.4"/><path d="M36 6l10 3-10 1z" fill="#E2513B"/><path d="M20 30l-2 14M25 30l2 14" stroke="#E2513B" stroke-width="2.2" stroke-linecap="round"/></svg>'
});

/* ---- figures per a etiquetar (viewBox 400x440) ---- */
const scales=(cx,cy,cols,rows,dx,dy,col)=>{let s='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=cx+c*dx+(r%2?dx/2:0),y=cy+r*dy;s+=`<path d="M${x-6} ${y}q6 7 12 0" fill="none" stroke="${col}" stroke-width="1.6"/>`}return s};
const FIG_AU={svg:`
  <path d="M166 214 118 192 124 240 118 288 170 252z" fill="#2F6FB5" stroke="#1F4F86" stroke-width="2" stroke-linejoin="round"/>
  <path d="M220 280l-6 62M250 280l6 62" stroke="#E79A2B" stroke-width="6" stroke-linecap="round"/>
  <path d="M200 344h24M240 344h26M214 342l-8 12M256 342l8 12" stroke="#E79A2B" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="236" cy="232" rx="74" ry="52" fill="#5E9BDB" stroke="#2F6FB5" stroke-width="2"/>
  ${scales(214,248,4,2,18,14,'#9CC3EC')}
  <circle cx="306" cy="168" r="35" fill="#5E9BDB" stroke="#2F6FB5" stroke-width="2"/>
  <path d="M334 158l40 13-40 12z" fill="#F2A93B" stroke="#C47E12" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="316" cy="160" r="7" fill="#fff"/><circle cx="318" cy="160" r="3.5" fill="#1D2A44"/>
  <path d="M184 214q48-50 100-6q-36 52-100 34z" fill="#2F6FB5" stroke="#1F4F86" stroke-width="2"/>
  <path d="M196 226q30-14 70-8M196 238q30-8 64-4" fill="none" stroke="#9CC3EC" stroke-width="2"/>`,
  labs:[['bec',358,170,'r',92],['ales',236,214,'l',130],['cua',130,246,'l',300],['plomes',262,262,'r',262],['potes',254,330,'r',372]]};
const FIG_PEIX={svg:`
  <path d="M140 210 118 164 118 256z" fill="#E98B2E" stroke="#B5621A" stroke-width="2" stroke-linejoin="round"/>
  <path d="M196 168q24-44 58 0z" fill="#E98B2E" stroke="#B5621A" stroke-width="2"/>
  <path d="M206 252q14 26 34 0z" fill="#E98B2E" stroke="#B5621A" stroke-width="2"/>
  <ellipse cx="220" cy="210" rx="86" ry="48" fill="#F6B14B" stroke="#B5621A" stroke-width="2"/>
  ${scales(170,196,5,3,20,13,'#C97A20')}
  <path d="M232 222q16 26 34 4z" fill="#E98B2E" stroke="#B5621A" stroke-width="2"/>
  <circle cx="278" cy="198" r="9" fill="#fff"/><circle cx="280" cy="198" r="4.5" fill="#1D2A44"/>
  <path d="M296 220q6 4 10 0" fill="none" stroke="#B5621A" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M120 330q40-14 80 0t80 0" fill="none" stroke="#8FC6E8" stroke-width="5" stroke-linecap="round"/>
  <path d="M150 360q40-14 80 0t80 0" fill="none" stroke="#B9DDF2" stroke-width="5" stroke-linecap="round"/>`,
  labs:[['escates',200,210,'l',262],['aletes',226,150,'r',112],['cua',126,206,'l',140]]};
const FIG_SARG={svg:`
  <path d="M164 228q-46 10-44 50t46 46q22 2 30-10" fill="none" stroke="#5FAE4E" stroke-width="18" stroke-linecap="round"/>
  <path d="M190 236l-14 34M252 236l12 34" stroke="#4E9440" stroke-width="10" stroke-linecap="round"/>
  <path d="M168 272h16M256 272h18" stroke="#4E9440" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="220" cy="222" rx="66" ry="26" fill="#6CC05A" stroke="#3E7F32" stroke-width="2"/>
  ${scales(180,214,5,2,18,12,'#3E7F32')}
  <ellipse cx="298" cy="214" rx="32" ry="20" fill="#6CC05A" stroke="#3E7F32" stroke-width="2"/>
  <circle cx="310" cy="206" r="5" fill="#1D2A44"/>
  <path d="M206 240l10 26M266 234l12 26" stroke="#3E7F32" stroke-width="8" stroke-linecap="round"/>`,
  labs:[['escates',226,222,'r',150],['cua',124,282,'l',340],['potes',264,268,'r',300]]};

const FX='var(--gen)',FXB='var(--gen-bg)';
const GRUPS=[{id:'mam',t:'Mamífers',e:'🦁',c:'var(--nut)',cb:'var(--nut-bg)'},{id:'au',t:'Aus',e:'🦅',c:'var(--rel)',cb:'var(--rel-bg)'},{id:'pei',t:'Peixos',e:'🐟',c:'var(--sea)',cb:'var(--sea-bg)'},{id:'rep',t:'Rèptils',e:'🐍',c:'var(--earth)',cb:'var(--earth-bg)'},{id:'amf',t:'Amfibis',e:'🐸',c:'var(--rep)',cb:'var(--rep-bg)'}];

/* ================= FITXES ================= */
const FITXES2=[
 {sec:'cla',t:'Vertebrats i invertebrats',say:'Alguns animals tenen esquelet a l\'interior del cos i columna vertebral: són els vertebrats. Els invertebrats no tenen esquelet intern ni columna vertebral. Els vertebrats poden ser mamífers, aus, peixos, rèptils i amfibis.',html:`
  <p>Classificar els animals ens ajuda a conéixer-los i a cuidar la natura.</p>
  <div class="trio">
   <div class="box" style="--c:var(--nut);--cb:var(--nut-bg)"><h4><span class="em">🦍</span>Vertebrats</h4><p>Tenen <b>esquelet</b> dins del cos i <b>columna vertebral</b>.</p><p>El goril·la és vertebrat.</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">🦋</span>Invertebrats</h4><p><b>No</b> tenen esquelet intern ni columna vertebral.</p><p>La papallona és invertebrada.</p></div>
  </div>
  <p><b>Els vertebrats poden ser:</b></p>
  <div class="organs"><span><span class="em">🦁</span>mamífers</span><span><span class="em">🦅</span>aus</span><span><span class="em">🐟</span>peixos</span><span><span class="em">🐍</span>rèptils</span><span><span class="em">🐸</span>amfibis</span></div>`},
 {sec:'cla',t:'Els animals invertebrats',say:'Els invertebrats són els animals més abundants del planeta. Els insectes tenen sis potes, les aranyes tenen huit potes, els cucs s\'arrosseguen per terra i les meduses viuen en el mar.',html:`
  <p>Els invertebrats són els animals <b>més abundants</b> del planeta.</p>
  <div class="trio">
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">🐜</span>Insectes</h4><p>Tenen <b>sis potes</b>, com les formigues. Alguns tenen ales per a volar.</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">🕷️</span>Aranyes</h4><p>Tenen <b>huit potes</b>. Algunes són verinoses.</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">🪱</span>Cucs</h4><p><b>No tenen potes</b>. El cos és d'anells i s'arrosseguen per terra.</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4>${VH('#medusa')}Meduses</h4><p>Viuen en el <b>mar</b>. Tenen el cos gelatinós i poden ser verinoses.</p></div>
  </div>`},
 {sec:'mam',t:'Els mamífers',say:'Els mamífers són animals vertebrats que s\'alimenten de la llet de sa mare després de nàixer. Quasi tots són vivípars i la majoria tenen quatre potes, cua i el cos cobert de pèl. Les persones també som mamífers.',html:`
  <p>El dofí, la girafa, la rata penada… i nosaltres! Tots som <b>mamífers</b>.</p>
  <div class="trio">
   <div class="box" style="--c:var(--nut);--cb:var(--nut-bg)"><h4><span class="em">🍼</span>Mamen</h4><p>Després de nàixer s'alimenten de la <b>llet</b> de sa mare. Quasi tots són <b>vivípars</b>: naixen de la panxa de la mare.</p></div>
   <div class="box" style="--c:var(--nut);--cb:var(--nut-bg)"><h4><span class="em">🐎</span>Pèl i potes</h4><p>Solen tindre <b>cua</b>, <b>quatre potes</b> i el cos cobert de <b>pèl</b>. La majoria es mouen per terra.</p></div>
   <div class="box" style="--c:var(--nut);--cb:var(--nut-bg)"><h4><span class="em">🐋</span>Aletes i ales</h4><p>Les balenes i els dofins naden amb <b>aletes</b>. Les rates penades volen amb <b>ales</b>.</p></div>
  </div>`},
 {sec:'aus',t:'Les aus',say:'Les aus són animals vertebrats i ovípars. Tenen el cos cobert de plomes, bec, dues potes, dues ales i cua. Caminen amb les potes, la majoria volen i algunes naden.',html:`
  <p>L'au més gran és l'<b>estruç</b> i la més xicoteta és el <b>colibrí</b>.</p>
  <p>Les aus són vertebrats <b>ovípars</b> (naixen d'un ou). Tenen el cos cobert de <b>plomes</b>, <b>bec</b> (també es diu pic), <b>dues potes</b>, <b>dues ales</b> i <b>cua</b>.</p>
  <div class="trio">
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">🐔</span>Caminen</h4><p>Totes caminen amb les potes.</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">🦢</span>Naden</h4><p>Algunes naden, com els cignes i els ànecs.</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">🕊️</span>Volen</h4><p>La majoria volen. L'estruç i el pingüí <b>no</b> volen.</p></div>
  </div>
  <p class="key">El bec és diferent segons el que mengen: el pelicà té el bec llarg per a pescar, el guacamai el té corbat per a pelar fruits.</p>`},
 {sec:'pei',t:'Peixos i rèptils',say:'Els peixos i els rèptils són vertebrats ovípars amb el cos cobert d\'escates. Els peixos viuen en l\'aigua i tenen aletes i cua. Els rèptils són terrestres: alguns tenen quatre potes i cua, i altres, com les serps, s\'arrosseguen.',html:`
  <p>Peixos i rèptils són vertebrats <b>ovípars</b> amb el cos cobert d'<b>escates</b>.</p>
  <div class="trio">
   <div class="box" style="--c:var(--sea);--cb:var(--sea-bg)"><h4><span class="em">🐟</span>Peixos</h4><p>Viuen en l'<b>aigua</b> (són aquàtics). Tenen <b>aletes</b> i <b>cua</b> per a nadar.</p><p>tonyina · tauró · peix pallasso · salmó</p></div>
   <div class="box" style="--c:var(--earth);--cb:var(--earth-bg)"><h4><span class="em">🦎</span>Rèptils</h4><p>Són <b>terrestres</b>. Alguns tenen <b>quatre potes i cua</b>; altres no tenen potes i <b>s'arrosseguen</b>, com les serps.</p><p>sargantana · camaleó · serp · tortuga</p></div>
  </div>`},
 {sec:'amf',t:'Els amfibis',say:'Els amfibis són animals ovípars amb la pell humida i nua. Tenen quatre potes i alguns també tenen cua. Viuen en terra i en l\'aigua i fan molts canvis des que naixen fins que són adults.',html:`
  <p>Els amfibis són vertebrats <b>ovípars</b> amb la <b>pell humida i nua</b>: no tenen pèl, plomes ni escates.</p>
  <p>Tenen <b>quatre potes</b>. Alguns tenen <b>cua</b> (el tritó, la salamandra) i altres no (la granota, el gripau). Viuen en <b>terra</b> i en l'<b>aigua</b>.</p>
  <div class="steps" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
   <div class="step" style="background:var(--rep-bg)"><b class="n" style="background:var(--rep)">1</b><span>${VH('#ous')} La granota pon <b>ous</b> en l'aigua.</span></div>
   <div class="step" style="background:var(--rep-bg)"><b class="n" style="background:var(--rep)">2</b><span>${VH('#cullerot')} Naixen els <b>cullerots</b>: cua, sense potes, només en l'aigua.</span></div>
   <div class="step" style="background:var(--rep-bg)"><b class="n" style="background:var(--rep)">3</b><span>${VH('#cullerot2')} Als cullerots els ixen <b>quatre potes</b>.</span></div>
   <div class="step" style="background:var(--rep-bg)"><b class="n" style="background:var(--rep)">4</b><span><span class="em">🐸</span> Perden la cua: granota adulta, viu <b>dins i fora</b> de l'aigua.</span></div>
  </div>`},
 {sec:'ada',t:'On viuen els animals',say:'Els animals tenen adaptat el cos i els hàbits al lloc on viuen. Segons com es desplacen poden ser terrestres, aquàtics o aeris.',html:`
  <p>L'ós polar, l'ós bru i el panda són ossos, però molt diferents: el color del pèl, la pell i el menjar canvien segons on viuen.</p>
  <p class="key">Els animals tenen <b>adaptat el cos i els hàbits</b> al lloc on viuen.</p>
  <div class="organs"><span><span class="em">🌲</span>bosc</span><span><span class="em">🌴</span>selva</span><span><span class="em">🦒</span>sabana</span><span><span class="em">🏜️</span>desert</span><span><span class="em">🧊</span>pol</span></div>
  <div class="trio">
   <div class="box" style="--c:var(--earth);--cb:var(--earth-bg)"><h4><span class="em">🐺</span>Terrestres</h4><p>Es desplacen <b>caminant</b>, <b>corrent</b> o <b>reptant</b> pel sòl.</p></div>
   <div class="box" style="--c:var(--sea);--cb:var(--sea-bg)"><h4><span class="em">🐬</span>Aquàtics</h4><p>Es desplacen per l'aigua <b>nadant amb aletes</b>.</p></div>
   <div class="box" style="--c:var(--rel);--cb:var(--rel-bg)"><h4><span class="em">🦅</span>Aeris</h4><p>Es desplacen per l'aire <b>volant amb ales</b>.</p></div>
  </div>`},
 {sec:'cad',t:'Cadenes alimentàries',say:'Les plantes produïxen el seu propi aliment: són productors. Els animals són consumidors. Si mengen plantes són consumidors primaris i si mengen animals són consumidors secundaris. Això és una cadena alimentària.',html:`
  <p>Les <b>plantes</b> fan el seu propi aliment: són <b>productors</b>. Els <b>animals</b> mengen altres éssers vius: són <b>consumidors</b>.</p>
  <div class="steps">
   <div class="step" style="background:var(--rep-bg)"><span class="em" style="font-size:34px">🌾</span><span><b>Productor</b><br>la civada</span></div>
   <div class="step" style="background:var(--hab-bg)"><span class="em" style="font-size:34px">🐇</span><span><b>Consumidor primari</b><br>menja plantes</span></div>
   <div class="step" style="background:var(--nut-bg)"><span class="em" style="font-size:34px">🦊</span><span><b>Consumidor secundari</b><br>menja animals</span></div>
  </div>
  <p>Això és una <b>cadena alimentària</b>. Tots els éssers vius depenem els uns dels altres.</p>
  <p class="key">Hi ha altres relacions: el pigot fa el niu en un forat de l'arbre, l'aranya fa la teranyina en les plantes i les abelles ajuden les plantes a reproduir-se.</p>`}
];

/* ================= ACTIVITATS ================= */
const ACTS2=[
 /* ---- vertebrats i invertebrats (pàg. 34-35) ---- */
 {id:'vertinv',sec:'cla',e:'🦴',t:'Vertebrat o invertebrat?',k:'Arrossega a la cistella',type:'classifica',
  p:'Té columna vertebral o no? Arrossega cada animal a la seua cistella.',
  bins:[{id:'v',t:'Vertebrats',e:'🦍',c:'var(--nut)',cb:'var(--nut-bg)'},{id:'i',t:'Invertebrats',e:'🦋',c:'var(--rel)',cb:'var(--rel-bg)'}],
  items:[['goril·la','🦍','v'],['granota','🐸','v'],['gat','🐈','v'],['cocodril','🐊','v'],['cavall','🐎','v'],['àguila','🦅','v'],['peix','🐟','v'],['serp','🐍','v'],
   ['papallona','🦋','i'],['mosquit','🦟','i'],['cuc','🪱','i'],['formiga','🐜','i'],['aranya','🕷️','i'],['medusa','#medusa','i'],['marieta','🐞','i'],['caragol','🐌','i']]},
 {id:'invuneix',sec:'cla',e:'🐜',t:'Els invertebrats',k:'Unix amb una línia',type:'uneix',
  p:'Unix cada invertebrat amb com és.',
  pairs:[['🐜 Insectes','Tenen sis potes'],['🕷️ Aranyes','Tenen huit potes'],['🪱 Cucs','No tenen potes i s\'arrosseguen'],['#medusa Meduses','Viuen en el mar i són gelatinoses']]},
 {id:'claq',sec:'cla',e:'🔍',t:'Pensa i respon',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🦴',q:'Què tenen els animals vertebrats?',o:['Esquelet dins del cos i columna vertebral','Sis potes','El cos gelatinós']},
   {e:'🦋',q:'Els animals sense esquelet intern ni columna vertebral són…',o:['Invertebrats','Vertebrats','Mamífers']},
   {e:'🖐️',q:'En quants grups es classifiquen els vertebrats?',o:['5: mamífers, aus, peixos, rèptils i amfibis','2: grans i xicotets','3: de terra, de mar i d\'aire']},
   {e:'🌍',q:'Quins animals són els més abundants del planeta?',o:['Els invertebrats','Els mamífers','Les aus']},
   {e:'🐜',q:'Quantes potes té un insecte?',o:['Sis','Huit','Quatre']},
   {e:'🕷️',q:'Quantes potes té una aranya?',o:['Huit','Sis','Dues']},
   {e:'🪱',q:'Com es mou un cuc?',o:['S\'arrossega per terra','Vola','Salta amb potes']},
   {e:'#medusa',q:'On viuen les meduses?',o:['En el mar','En els arbres','En el desert']},
   {e:'🐸',ctx:'En una foto, una granota es menja un mosquit.',q:'Quin dels dos és vertebrat?',o:['La granota','El mosquit','Cap']}
  ]},

 /* ---- mamífers (pàg. 36-37) ---- */
 {id:'mamsel',sec:'mam',e:'🦊',t:'Busca els mamífers',k:'Toca els correctes',type:'selecciona',
  p:'Toca tots els animals que són mamífers.',
  cards:[['rabosa','🦊',1],['rata penada','🦇',1],['dofí','🐬',1],['elefant','🐘',1],['balena','🐋',1],['girafa','🦒',1],['persona','🧒',1],
   ['marieta','🐞',0],['abellerol','🐦',0],['serp','🐍',0],['granota','🐸',0],['peix','🐟',0]]},
 {id:'mamuneix',sec:'mam',e:'🦘',t:'Cada animal, la seua',k:'Unix amb una línia',type:'uneix',
  p:'Unix cada mamífer amb la seua característica.',
  pairs:[['🐻‍❄️ Ós polar','Té molt de pèl per a protegir-se del fred'],['🦘 Cangur','Porta la seua cria en una bossa'],['🐋 Orca','Viu en l\'aigua, però ix per a respirar']]},
 {id:'mamtipus',sec:'mam',e:'🦇',t:'Terra, aigua o aire?',k:'Arrossega a la cistella',type:'classifica',
  p:'Com es mou cada mamífer? Arrossega\'l a la seua cistella.',
  bins:[{id:'t',t:'Terrestres',e:'🐾',c:'var(--earth)',cb:'var(--earth-bg)'},{id:'a',t:'Aquàtics',e:'🌊',c:'var(--sea)',cb:'var(--sea-bg)'},{id:'v',t:'Voladors',e:'🦇',c:'var(--rel)',cb:'var(--rel-bg)'}],
  items:[['cavall','🐎','t'],['girafa','🦒','t'],['lleó','🦁','t'],['elefant','🐘','t'],['cangur','🦘','t'],['balena','🐋','a'],['dofí','🐬','a'],['orca','🐋','a'],['rata penada','🦇','v']]},
 {id:'mamq',sec:'mam',e:'🍼',t:'Com són els mamífers?',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🍼',q:'Què fan tots els mamífers després de nàixer?',o:['Mamen la llet de sa mare','Ponen ous','Mengen fulles']},
   {e:'👶',q:'Quasi tots els mamífers són…',o:['Vivípars: naixen de la panxa de la mare','Ovípars: naixen d\'un ou']},
   {e:'🐎',q:'De què està cobert el cos dels mamífers?',o:['De pèl','De plomes','D\'escates']},
   {e:'🧒',q:'Les persones som mamífers?',o:['Sí','No'],why:'Mamem quan som bebés, naixem de la mare i tenim pèl.'},
   {e:'🐬',q:'Amb què naden les balenes i els dofins?',o:['Amb aletes','Amb potes','Amb ales']},
   {e:'🦇',q:'La rata penada vola. És un mamífer?',o:['Sí, perquè mama i té pèl','No, és una au'],why:'Vola amb ales, però és un mamífer.'},
   {e:'🦒',q:'Com es mouen la majoria dels mamífers?',o:['Per terra','Per l\'aire','Per l\'aigua']}
  ]},

 /* ---- aus (pàg. 38-39) ---- */
 {id:'aucos',sec:'aus',e:'🐦',t:'Les parts d\'una au',k:'Etiqueta el dibuix',type:'etiqueta',
  p:'Arrossega cada nom al seu lloc.',figs:[FIG_AU]},
 {id:'cigonya',sec:'aus',e:'#cigonya',t:'El cos de la cigonya',k:'Toca els correctes',type:'selecciona',
  p:'Què té el cos de la cigonya? Toca les parts que té.',pic:'#cigonya',
  cards:[['bec','',1],['ales','',1],['potes','',1],['plomes','🪶',1],['cap','',1],['cua','',1],['aletes','',0],['dents','🦷',0],['trompa','🐘',0]]},
 {id:'audespl',sec:'aus',e:'🐧',t:'Com es desplacen?',k:'Unix amb una línia',type:'uneix',
  p:'Com es desplacen estes aus? Unix.',
  pairs:[['🕊️ Colom','Camina i vola, però no nada'],['🐧 Pingüí','Camina i nada, però no vola'],['🐔 Gallina','Camina, però no vola ni nada'],['🦆 Ànec','Camina, nada i vola']]},
 {id:'ausq',sec:'aus',e:'🦜',t:'Becs i plomes',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🥚',q:'Les aus naixen…',o:['D\'un ou: són ovípares','De la panxa de la mare']},
   {e:'🪶',q:'De què està cobert el cos de les aus?',o:['De plomes','De pèl','D\'escates']},
   {e:'🐦',q:'Quantes potes i quantes ales tenen les aus?',o:['Dues potes i dues ales','Quatre potes i dues ales','Sis potes']},
   {e:'🐦',ctx:'El teuladí, amb el seu bec curt i fort, menja fruites i caça insectes.',q:'Com és la seua alimentació?',o:['Omnívora: menja de tot','Herbívora: només plantes','Carnívora: només animals']},
   {e:'🦜',ctx:'El guacamai, amb el bec corbat, pela la corfa dels fruits.',q:'Com és la seua alimentació?',o:['Herbívora','Carnívora','Omnívora']},
   {e:'#pelica',ctx:'El pelicà, amb el bec llarg, captura els peixos.',q:'Com és la seua alimentació?',o:['Carnívora','Herbívora','Omnívora']},
   {e:'🦅',ctx:'El voltor té plomes i bec. La rata penada té pèl i mama.',q:'Quin dels dos és una au?',o:['El voltor','La rata penada','Els dos']},
   {e:'🪶',q:'Totes les aus volen?',o:['No, l\'estruç i el pingüí no volen','Sí, totes'],why:'La majoria volen, però no totes.'},
   {e:'📏',q:'Quina és l\'au més gran del planeta?',o:['L\'estruç','El colibrí','El colom']}
  ]},

 /* ---- peixos i rèptils (pàg. 40-41) ---- */
 {id:'peixrep',sec:'pei',e:'🐠',t:'Peix o rèptil?',k:'Arrossega a la cistella',type:'classifica',
  p:'És un peix o un rèptil? Arrossega cada animal a la seua cistella.',
  bins:[{id:'p',t:'Peixos',e:'🐟',c:'var(--sea)',cb:'var(--sea-bg)'},{id:'r',t:'Rèptils',e:'🦎',c:'var(--earth)',cb:'var(--earth-bg)'}],
  items:[['peix pallasso','🐠','p'],['tauró','🦈','p'],['tonyina','🐟','p'],['salmó','🐟','p'],['serp','🐍','r'],['tortuga','🐢','r'],['cocodril','🐊','r'],['sargantana','🦎','r'],['camaleó','🦎','r']]},
 {id:'venn',sec:'pei',e:'🦎',t:'Fardatxo i salmó',k:'En què s\'assemblen?',type:'classifica',
  p:'Què té només el fardatxo, què té només el salmó i què tenen els dos?',
  bins:[{id:'f',t:'Només el fardatxo',e:'🦎',c:'var(--earth)',cb:'var(--earth-bg)'},{id:'d',t:'Els dos',e:'🤝',c:'var(--gen)',cb:'var(--gen-bg)'},{id:'s',t:'Només el salmó',e:'🐟',c:'var(--sea)',cb:'var(--sea-bg)'}],
  items:[['potes',null,'f'],['viu en terra',null,'f'],['escates',null,'d'],['ous',null,'d'],['cua',null,'d'],['aletes',null,'s'],['viu en l\'aigua',null,'s']]},
 {id:'peixcos',sec:'pei',e:'🐟',t:'Parts del peix i del rèptil',k:'Etiqueta el dibuix',type:'etiqueta',
  p:'Arrossega cada nom al seu lloc.',figs:[FIG_PEIX,FIG_SARG]},
 {id:'peiq',sec:'pei',e:'🦈',t:'Escates i aletes',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🐟',q:'De què està cobert el cos dels peixos i dels rèptils?',o:['D\'escates','De plomes','De pèl']},
   {e:'🥚',q:'Com naixen els peixos i els rèptils?',o:['D\'un ou: són ovípars','De la panxa de la mare']},
   {e:'🌊',q:'On viuen els peixos?',o:['En l\'aigua','En terra','En l\'aire']},
   {e:'🐠',q:'Què tenen els peixos per a desplaçar-se?',o:['Aletes i cua','Quatre potes','Ales']},
   {e:'🐍',q:'Com es desplacen les serps?',o:['S\'arrosseguen','Naden amb aletes','Volen']},
   {e:'🦎',q:'Els rèptils són…',o:['Terrestres','Aquàtics']},
   {e:'🐢',q:'La tortuga és…',o:['Un rèptil','Un peix','Un amfibi']}
  ]},

 /* ---- amfibis (pàg. 42-43) ---- */
 {id:'cicle',sec:'amf',e:'🐸',t:'El cicle de la granota',k:'Ordena les etapes',type:'ordena',
  p:'Ordena el cicle de la vida d\'una granota. Què passa primer?',
  rounds:[
   [['Una granota adulta pon ous','#ous'],['Naixen els cullerots','#cullerot'],['Als cullerots els ixen potes','#cullerot2'],['Perden la cua i són granotes adultes','🐸']],
   [['Ous en l\'aigua','#ous'],['Cullerot amb cua i sense potes','#cullerot'],['Cullerot amb quatre potes','#cullerot2'],['Granota: viu dins i fora de l\'aigua','🐸']]
  ]},
 {id:'amfq',sec:'amf',e:'💧',t:'La pell nua',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🐸',q:'Què vol dir que els amfibis tenen la pell nua?',o:['Que no tenen pèl, escates ni plomes','Que s\'han oblidat la roba','Que el seu cos no té pell']},
   {e:'💧',q:'Com és la pell dels amfibis?',o:['Humida i nua','Seca i amb escates','Amb plomes']},
   {e:'🦎',q:'Tots els amfibis tenen cua?',o:['No','Sí'],why:'La salamandra i el tritó tenen cua; la granota i el gripau, no.'},
   {e:'#ous',q:'On ponen els ous les granotes?',o:['En l\'aigua','En un niu','En la sorra']},
   {e:'#cullerot',q:'On poden viure els cullerots?',o:['Només en l\'aigua','Només en terra','En l\'aire']},
   {e:'🐸',q:'On poden viure les granotes adultes?',o:['Dins i fora de l\'aigua','Només dins de l\'aigua']},
   {e:'#cullerot2',q:'Què els passa als cullerots quan creixen?',o:['Els ixen potes i perden la cua','Els ixen plomes','Es fan peixos']},
   {e:'🦎',q:'Quin d\'aquests animals és un amfibi?',o:['La salamandra','La sargantana','La serp']}
  ]},

 /* ---- adaptacions (tema 3, pàg. 56-57) ---- */
 {id:'habitats',sec:'ada',e:'🌍',t:'On viu cada animal?',k:'Arrossega a la cistella',type:'classifica',
  p:'On viu cada animal? Arrossega\'l al seu lloc.',
  bins:[{id:'bosc',t:'Bosc',e:'🌲',c:'#2E7D4F',cb:'#DDF0E4'},{id:'selva',t:'Selva',e:'🌴',c:'#B8322B',cb:'#FBE2E0'},{id:'sabana',t:'Sabana',e:'🌾',c:'#6E9A1F',cb:'#ECF4D9'},{id:'desert',t:'Desert',e:'🏜️',c:'#B58100',cb:'#FFF1C7'},{id:'pol',t:'Pol',e:'🧊',c:'#8E3FA8',cb:'#F1E3F7'}],
  items:[['duc (mussol)','🦉','bosc'],['os bru','🐻','bosc'],['papallona de la selva','🦋','selva'],['guacamai','🦜','selva'],['girafa','🦒','sabana'],['lleó','🦁','sabana'],['zebra','🦓','sabana'],['fennec','🦊','desert'],['camell','🐫','desert'],['morsa','🦭','pol'],['ós polar','🐻‍❄️','pol'],['pingüí','🐧','pol']]},
 {id:'tma',sec:'ada',e:'🐬',t:'Terra, mar i aire',k:'Arrossega a la cistella',type:'classifica',
  p:'Com es desplaça cada animal? Arrossega\'l a la seua cistella.',
  bins:[{id:'t',t:'Terrestres',e:'🐾',c:'var(--earth)',cb:'var(--earth-bg)'},{id:'q',t:'Aquàtics',e:'🌊',c:'var(--sea)',cb:'var(--sea-bg)'},{id:'a',t:'Aeris',e:'☁️',c:'var(--rel)',cb:'var(--rel-bg)'}],
  items:[['llop','🐺','t'],['cigala','🦗','t'],['tortuga','🐢','t'],['serp','🐍','t'],['balena','🐋','q'],['clòtxina','🦪','q'],['dofí','🐬','q'],['medusa','#medusa','q'],['àguila','🦅','a'],['colom','🕊️','a'],['rata penada','🦇','a']]},
 {id:'adaq',sec:'ada',e:'🐻‍❄️',t:'Adaptacions',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🐻‍❄️',q:'Per què l\'ós polar és blanc i té molt de pèl?',o:['Per a viure en el gel i el fred','Perquè li agrada el blanc','Per a nadar en la selva']},
   {e:'🐻',q:'Podria viure un os bru en el gel del pol Nord?',o:['No, el seu cos no està adaptat al gel','Sí, sense cap problema']},
   {e:'🌍',q:'Els animals tenen adaptat el cos i els hàbits…',o:['Al lloc on viuen','Al seu color preferit','A l\'hora de dormir']},
   {e:'🐬',q:'Com es desplacen els animals aquàtics?',o:['Nadant amb aletes','Volant amb ales','Caminant amb potes']},
   {e:'🦅',q:'Com es desplacen els animals aeris?',o:['Volant amb ales','Nadant amb aletes','Reptant']},
   {e:'🐺',q:'Com es desplacen els animals terrestres?',o:['Caminant, corrent o reptant','Nadant amb aletes','Volant amb ales']},
   {e:'🦒',q:'On viu la girafa?',o:['En la sabana','En el pol','En el mar']},
   {e:'🦊',q:'El fennec té les orelles molt grans per a suportar la calor. On viu?',o:['En el desert','En el pol','En el mar']}
  ]},

 /* ---- cadenes alimentàries (tema 3, pàg. 58-59) ---- */
 {id:'cadena',sec:'cad',e:'🌾',t:'Qui menja a qui?',k:'Ordena la cadena',type:'ordena',
  p:'Ordena la cadena alimentària. Comença per la planta!',
  rounds:[
   [['herba','🌿'],['llagosta','🦗'],['ratolí','🐁'],['serp','🐍']],
   [['civada','🌾'],['conill','🐇'],['rabosa','🦊']],
   [['planta de la creïlla','🥔'],['escarabat','🪲'],['granota','🐸']]
  ]},
 {id:'prodcons',sec:'cad',e:'🐇',t:'Productor o consumidor?',k:'Arrossega a la cistella',type:'classifica',
  p:'Quina funció té cada ésser viu en la cadena alimentària?',
  bins:[{id:'p',t:'Productors',e:'🌱',c:'var(--rep)',cb:'var(--rep-bg)'},{id:'c1',t:'Consumidors primaris',e:'🐇',c:'var(--hab)',cb:'var(--hab-bg)'},{id:'c2',t:'Consumidors secundaris',e:'🦊',c:'var(--nut)',cb:'var(--nut-bg)'}],
  items:[['arbre','🌳','p'],['herba','🌿','p'],['civada','🌾','p'],['planta de la creïlla','🥔','p'],['cavall','🐎','c1'],['conill','🐇','c1'],['llagosta','🦗','c1'],['escarabat','🪲','c1'],['tauró','🦈','c2'],['rabosa','🦊','c2'],['serp','🐍','c2'],['granota','🐸','c2']]},
 {id:'relacions',sec:'cad',e:'🐝',t:'Ens necessitem',k:'Unix amb una línia',type:'uneix',
  p:'Quina relació tenen? Unix cada ésser viu amb el que li dona l\'altre.',
  pairs:[['🌳 Forat de l\'arbre','Casa (niu) per al pigot'],['🌿 Branques de la planta','Lloc per a la teranyina de l\'aranya'],['🐝 Abelles','Ajuden les flors a reproduir-se']]},
 {id:'cadq',sec:'cad',e:'🦊',t:'La cadena alimentària',k:'Tria la resposta',type:'tria',
  p:'Tria la resposta correcta.',
  qs:[
   {e:'🌱',q:'Qui fabrica el seu propi aliment?',o:['Les plantes','Els animals','Les persones']},
   {e:'🌾',q:'Com s\'anomenen les plantes en la cadena alimentària?',o:['Productors','Consumidors']},
   {e:'🐇',q:'El conill menja civada. Què és?',o:['Consumidor primari','Consumidor secundari','Productor']},
   {e:'🦊',q:'La rabosa menja el conill. Què és?',o:['Consumidor secundari','Consumidor primari','Productor']},
   {e:'🐎',q:'El cavall menja herba. Què és?',o:['Consumidor primari','Consumidor secundari','Productor']},
   {e:'🔗',q:'Com s\'anomena el conjunt de relacions de qui menja a qui?',o:['Cadena alimentària','Cicle de la granota','Esquelet']},
   {e:'🪲',q:'De què s\'alimenta l\'escarabat?',o:['De la planta de la creïlla','De la granota','De la serp']},
   {e:'🐸',q:'De què s\'alimenta la granota?',o:['De l\'escarabat','De la planta de la creïlla','De la rabosa']},
   {e:'🥀',q:'Què passaria si desaparegueren les plantes?',o:['Els animals es quedarien sense menjar','No passaria res','Hi hauria més animals']},
   {e:'🐝',q:'Per què són tan importants les abelles?',o:['Ajuden moltes plantes a reproduir-se','Fan por als ocells','Mengen serps']}
  ]},

 /* ---- repàs ---- */
 {id:'grups',sec:'rev',e:'🖐️',t:'Els cinc grups',k:'Arrossega a la cistella',type:'classifica',
  p:'A quin grup de vertebrats pertany cada animal?',
  bins:GRUPS,
  items:[['lleó','🦁','mam'],['dofí','🐬','mam'],['rata penada','🦇','mam'],['àguila','🦅','au'],['pingüí','🐧','au'],['gallina','🐔','au'],['tauró','🦈','pei'],['salmó','🐟','pei'],['serp','🐍','rep'],['tortuga','🐢','rep'],['cocodril','🐊','rep'],['granota','🐸','amf'],['salamandra','🦎','amf']]},
 {id:'ovivi',sec:'rev',e:'🥚',t:'Ovípar o vivípar?',k:'Arrossega a la cistella',type:'classifica',
  p:'Naix d\'un ou o de la panxa de la mare?',
  bins:[{id:'o',t:'Ovípars (d\'un ou)',e:'🥚',c:'var(--hab)',cb:'var(--hab-bg)'},{id:'v',t:'Vivípars (de la mare)',e:'🤱',c:'var(--nut)',cb:'var(--nut-bg)'}],
  items:[['gallina','🐔','o'],['serp','🐍','o'],['peix','🐟','o'],['granota','🐸','o'],['tortuga','🐢','o'],['àguila','🦅','o'],['gos','🐕','v'],['balena','🐋','v'],['cavall','🐎','v'],['persona','🧒','v'],['rata penada','🦇','v']]},
 {id:'completa2',sec:'rev',e:'✏️',t:'Completa les frases',k:'Posa la paraula',type:'completa',
  p:'Arrossega la paraula que falta a cada frase.',
  rounds:[
   {s:[['Els animals amb columna vertebral són ___.','vertebrats'],['Els insectes tenen ___ potes.','sis'],['Les aranyes tenen ___ potes.','huit'],['Els mamífers s\'alimenten de la ___ de sa mare.','llet']],x:['plomes']},
   {s:[['Les aus tenen el cos cobert de ___.','plomes'],['Els peixos tenen ___ i cua per a nadar.','aletes'],['Els peixos i els rèptils tenen el cos cobert d\'___.','escates'],['Els amfibis tenen la pell humida i ___.','nua']],x:['pèl']},
   {s:[['Les granotes ponen ___ en l\'aigua.','ous'],['Quan naixen, les granotes es diuen ___.','cullerots'],['Els animals que naden són ___.','aquàtics'],['Els animals que volen són ___.','aeris']],x:['terrestres']},
   {s:[['Les plantes fan el seu propi aliment: són ___.','productors'],['Els animals que mengen plantes són consumidors ___.','primaris'],['Els animals que mengen animals són consumidors ___.','secundaris'],['Les ___ ajuden les plantes a reproduir-se.','abelles']],x:['serps']}
  ]},
 {id:'vf2',sec:'rev',e:'✅',t:'Vertader o fals?',k:'Decidix',type:'vf',
  p:'És vertader o fals?',
  qs:[
   ['Les papallones són animals vertebrats.',0,'Són invertebrades: no tenen columna vertebral.'],['Els invertebrats són els animals més abundants del planeta.',1],['Les aranyes tenen sis potes.',0,'Tenen huit potes. Els insectes en tenen sis.'],
   ['La balena és un mamífer.',1],['Tots els mamífers ponen ous.',0,'Quasi tots són vivípars i tots mamen llet.'],['Les persones som mamífers.',1],
   ['Les aus tenen el cos cobert de plomes.',1],['Totes les aus poden volar.',0,'L\'estruç i el pingüí no volen.'],['La rata penada és una au.',0,'És un mamífer que vola.'],
   ['Els peixos tenen el cos cobert d\'escates.',1],['Les serps tenen quatre potes.',0,'No tenen potes: s\'arrosseguen.'],['Tots els amfibis tenen cua.',0,'La granota i el gripau no en tenen.'],
   ['Els cullerots viuen només en l\'aigua.',1],['Les plantes són productors.',1],['El conill és un consumidor secundari.',0,'Menja plantes: és consumidor primari.'],['Els animals tenen el cos adaptat al lloc on viuen.',1]
  ]},
 {id:'lletres2',sec:'rev',e:'🔤',t:'Lletres boges',k:'Forma la paraula',type:'lletres',
  p:'Toca les lletres en ordre per a formar la paraula.',
  words:[['GRANOTA','🐸','Amfibi sense cua.'],['SALAMANDRA','🦎','Amfibi amb cua.'],['SARGANTANA','🦎','Rèptil amb quatre potes i cua.'],['CULLEROT','#cullerot','Granota quan acaba de nàixer.'],['PLOMES','🪶','Cobrixen el cos de les aus.'],['ESCATES','🐟','Cobrixen els peixos i els rèptils.'],['ALETES','🐬','Servixen per a nadar.'],['ARANYA','🕷️','Té huit potes.']]},
 {id:'parelles2',sec:'rev',e:'🃏',t:'Parelles',k:'Joc de memòria',type:'memory',
  p:'Busca les parelles: cada animal amb el seu grup.',
  pairs:[['🦁','lleó','Mamífer'],['🦅','àguila','Au'],['🦈','tauró','Peix'],['🐍','serp','Rèptil'],['🐸','granota','Amfibi'],['🐜','formiga','Invertebrat']]},
 {id:'examen2',sec:'rev',e:'🏆',t:'Examen final',k:'12 preguntes de tot',type:'examen',
  p:'Respon les 12 preguntes. Al final veuràs la teua nota!'}
];

TEMES.push({
  id:'ex2', tab:'Temes 2 i 3', tabSub:'Els animals · 2n examen', emoji:'🐾',
  titol:'Benvinguts al món animal!', pagines:'Llibre: tema 2, pàgines 34–43 · tema 3, pàgines 56–59',
  hero:'<svg viewBox="0 0 400 440">'+FIG_AU.svg+'</svg>',
  secs:{
   cla:{n:'Vertebrats i invertebrats',c:FX,cb:FXB,d:'Esquelet o no?'},
   mam:{n:'Els mamífers',c:'var(--nut)',cb:'var(--nut-bg)',d:'Mamen i tenen pèl'},
   aus:{n:'Les aus',c:'var(--rel)',cb:'var(--rel-bg)',d:'Plomes, bec i ales'},
   pei:{n:'Peixos i rèptils',c:'var(--sea)',cb:'var(--sea-bg)',d:'Escates'},
   amf:{n:'Els amfibis',c:'var(--rep)',cb:'var(--rep-bg)',d:'Pell nua i cullerots'},
   ada:{n:'On viuen els animals',c:'var(--hab)',cb:'var(--hab-bg)',d:'Tema 3 · Adaptacions'},
   cad:{n:'Cadenes alimentàries',c:'var(--earth)',cb:'var(--earth-bg)',d:'Tema 3 · Qui menja a qui'},
   rev:{n:'Repàs',c:FX,cb:FXB,d:'Per a preparar l\'examen'}
  },
  fitxes:FITXES2, acts:ACTS2,
  exam:{quota:{cla:2,mam:2,aus:1,pei:1,amf:2,ada:1,cad:2},vfAct:'vf2',vfN:1}
});
})();
