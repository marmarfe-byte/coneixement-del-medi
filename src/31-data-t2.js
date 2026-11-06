/* ==========================================================
   DADES · TEMA 2 · ENS REPRODUÏM  (llibre pàg. 26-45)
   ========================================================== */
TEMES.push({
  id: 't2', num: 2, titol: 'Ens reproduïm', titolA: 'Ens', titolB: 'reproduïm', pagines: '26-45',
  subtitol: 'La funció de reproducció, els aparells reproductors, la fecundació, l\'embaràs, el part i els canvis de l\'adolescència',
  heroSvg: 'gametes', heroCap: 'Un òvul envoltat d\'espermatozoides',
  objectius: [
    'Implicar-nos en situacions de treball en equip.',
    'Comprendre en què consisteix la funció de reproducció.',
    'Descriure els òrgans implicats en la reproducció.',
    'Comprendre els processos que comporten l\'existència d\'un nou ésser humà.',
    'Acceptar-se i acceptar els altres.',
    'Adquirir hàbits d\'autocura i desenvolupar l\'empatia ajudant a aprendre els altres.'
  ],
  comencem: {
    titol: 'Ja som 8.000 milions de persones',
    html: `<p style="margin:0 0 8px">L'any 2022 la població del planeta va arribar als <b>8.000 milions de persones</b>. El secretari general de l'ONU, António Guterres, va dir que era una ocasió per a celebrar la nostra diversitat i els avanços en salut, que han allargat l'esperança de vida, i per a recordar que tots som responsables de cuidar el planeta.</p>
      <p class="hint">Per què creus que cada vegada som més persones? Què fa que la població continue creixent?</p>`
  },
  lab: ['fecundacio', 'gametes', 'embaras'],

  /* ---------------- RESUM ---------------- */
  resum: [
    { id: 'reproduccio', titol: 'La funció de reproducció', pag: '28', html: `
      <p>Mitjançant la <b class="k">funció de reproducció</b> es tenen descendents que s'assemblen als seus progenitors. D'aquesta manera s'aconsegueix la <b class="k">perpetuació de l'espècie</b>.</p>
      <p>En la funció de reproducció intervenen els <b class="k">aparells reproductors</b>, que són diferents en els homes i en les dones.</p>
      <h4>Les etapes de la vida</h4>
      <div class="etapes">
        <div><b>1a infància</b><span>0-5 anys</span></div>
        <div><b>2a infància</b><span>6-11 anys</span></div>
        <div class="on"><b>Adolescència</b><span>12-18 anys</span></div>
        <div><b>Joventut</b><span>19-25 anys</span></div>
        <div><b>Maduresa</b><span>26-70 anys</span></div>
        <div><b>Vellesa</b><span>a partir de 70</span></div>
      </div>
      <p>Quan naixen, els xiquets i les xiquetes només es diferencien pels seus <b>òrgans reproductors</b>. Durant els primers anys de l'adolescència, aproximadament dels 12 als 16 anys, el cos comença a canviar: maduren els òrgans reproductors i les diferències físiques s'accentuen. Aquesta etapa s'anomena <b class="k">pubertat</b>.</p>`
    },
    { id: 'caracters', titol: 'Els caràcters sexuals', pag: '29', html: `
      <p>Les diferències des del naixement entre homes i dones es coneixen com a <b class="k">caràcters sexuals</b>. N'hi ha de dos tipus:</p>
      <div class="two">
        <div class="box b-teal"><b>Primaris</b><br>Són els <b>òrgans reproductors</b>. Ja estan formats en nàixer.</div>
        <div class="box b-nerve"><b>Secundaris</b><br>Són les <b>diferències físiques</b> que s'accentuen durant l'adolescència.</div>
      </div>
      <h4>Canvis de la pubertat</h4>
      <div class="tw"><table class="t">
        <thead><tr><th>En les xiquetes</th><th>En els xiquets</th><th>En tots dos</th></tr></thead>
        <tbody><tr>
          <td>Creixen les mames.<br>S'eixamplen els malucs.</td>
          <td>Apareix borrissol en la cara.<br>Es marca la nou.<br>La veu es fa més greu.<br>S'eixamplen els muscles.</td>
          <td>Creix borrissol en les aixelles i en el pubis.<br>Augmenta l'alçada.</td>
        </tr></tbody>
      </table></div>
      <p class="tip">Cada persona té el seu ritme: hi ha qui comença abans i qui comença després. Tot és normal!</p>`
    },
    { id: 'femeni', titol: 'L\'aparell reproductor femení', pag: '30', html: `
      <div class="split">
        <div data-widget="svg-femeni"></div>
        <div>
          <p><b class="k">Ovaris.</b> Són dos òrgans de la grandària d'una ametla. En aquests es formen i maduren els <b>òvuls</b>, que són les cèl·lules reproductives femenines.</p>
          <p><b class="k">Trompes de Fal·lopi.</b> Són dos conductes que comuniquen els ovaris amb l'úter.</p>
          <p><b class="k">Úter.</b> És una cavitat amb parets musculars gruixudes. En aquest es desenvolupa el futur bebé.</p>
          <p><b class="k">Vagina.</b> Comunica l'úter amb l'exterior.</p>
          <p><b class="k">Vulva.</b> És la part externa de l'aparell reproductor. Està formada per un conjunt de plecs que protegeixen l'entrada a la vagina.</p>
        </div>
      </div>
      <div class="two">
        <div class="box"><b>Parts internes</b><br>ovaris, trompes de Fal·lopi, úter i vagina</div>
        <div class="box"><b>Part externa</b><br>vulva</div>
      </div>
      <p class="tip">L'aparell reproductor femení té dues funcions principals: <b>produir els òvuls</b> i <b>acollir el futur bebé</b> mentre es desenvolupa.</p>`
    },
    { id: 'masculi', titol: 'L\'aparell reproductor masculí', pag: '31', html: `
      <div class="split">
        <div data-widget="svg-masculi"></div>
        <div>
          <p><b class="k">Testicles.</b> Són dos òrgans exteriors, coberts per un replec de pell anomenat <b>escrot</b>. Produeixen els <b>espermatozoides</b>, que són les cèl·lules reproductores masculines.</p>
          <p><b class="k">Conductes deferents.</b> Són dos conductes molt fins. Arrepleguen els espermatozoides dels testicles i els transporten fins a la uretra.</p>
          <p><b class="k">Vesícules seminals.</b> Són dues glàndules situades darrere de la bufeta urinària. Produeixen el <b>líquid seminal</b> i l'aboquen en la uretra.</p>
          <p><b class="k">Uretra.</b> És el conducte per on ixen els espermatozoides amb el líquid seminal. També comunica la bufeta urinària amb l'exterior per a l'eixida de l'orina, però mai al mateix temps.</p>
          <p><b class="k">Penis.</b> És la part més externa. Conté la uretra.</p>
        </div>
      </div>`
    },
    { id: 'cures', titol: 'Com cuidem els aparells reproductors?', pag: '30-31', html: `
      <p>Per a estar sans hem de seguir unes cures d'<b class="k">higiene</b>:</p>
      <div class="chips-static"><span>Llavar-nos diàriament amb sabons que no danyen la pell</span><span>Canviar-nos cada dia de roba interior</span><span>Llavar-nos les mans abans i després d'orinar</span></div>
      <h4>Les vacunes</h4>
      <p>Les <b class="k">vacunes</b> són substàncies que s'administren per a previndre malalties. Des que naixes t'has vacunat en diverses ocasions. Per exemple, la vacuna del <b>virus del papil·loma</b> es posa a les xiques i, des de 2023, en algunes comunitats autònomes també als xics.</p>
      <div class="taller"><span class="ex-t">Taller a casa</span>Pregunta a casa quines vacunes t'han posat i fes-ne una llista. Després, fes un quadre de vacunació amb les vacunes i l'edat a la qual cal posar-les. Quantes et queden per posar?</div>`
    },
    { id: 'gametes', titol: 'Les cèl·lules sexuals', pag: '32', html: `
      <p>Les <b class="k">cèl·lules sexuals</b>, també anomenades <b class="k">gàmetes</b>, són els <b>òvuls</b> i els <b>espermatozoides</b>, que es produeixen en els ovaris i en els testicles, respectivament.</p>
      <p>La reproducció dels éssers humans és <b class="k">sexual</b>: hi intervenen dues persones de diferent sexe i dona lloc a éssers humans amb característiques semblants als seus progenitors.</p>
      <div class="split"><div data-widget="svg-gametes"></div>
      <div class="tw"><table class="t" style="min-width:0">
        <thead><tr><th></th><th>Òvul</th><th>Espermatozoide</th></tr></thead>
        <tbody>
          <tr><td><b>On es forma</b></td><td>Ovaris</td><td>Testicles</td></tr>
          <tr><td><b>Forma</b></td><td>Arredonida</td><td>Tres parts: cap, coll i cua</td></tr>
          <tr><td><b>Grandària</b></td><td>Més gran</td><td>Més xicotet</td></tr>
          <tr><td><b>Quan</b></td><td>Ja hi són en nàixer, immadurs. Des de la pubertat, cada mes en madura un.</td><td>Comencen a formar-se a partir de la pubertat.</td></tr>
        </tbody>
      </table></div></div>
      <button class="read-btn" type="button" data-lab="gametes" style="margin-right:8px">Mira-les en 3D</button>`
    },
    { id: 'fecundacio', titol: 'La fecundació', pag: '33', html: `
      <p>Cada <b>28 dies</b>, aproximadament, un dels dos ovaris allibera un òvul madur cap a les trompes de Fal·lopi.</p>
      <div class="two">
        <div class="box"><b>Si no hi ha fecundació</b><br>L'òvul s'expulsa a l'exterior a través de la vagina, acompanyat d'una xicoteta quantitat de sang. És la <b class="k">menstruació</b> o <b class="k">regla</b>.</div>
        <div class="box b-teal"><b>Si hi ha fecundació</b><br>Un espermatozoide penetra en l'òvul i els dos s'uneixen: és la <b class="k">fecundació</b>. Es forma el <b class="k">zigot</b>.</div>
      </div>
      <h4>Pas a pas</h4>
      <ol class="steps">
        <li>Un ovari allibera un òvul madur cap a la trompa de Fal·lopi.</li>
        <li>Els espermatozoides pugen per l'úter fins a les trompes.</li>
        <li>Un espermatozoide entra en l'òvul: <b>fecundació</b>. Es forma el <b>zigot</b>.</li>
        <li>El zigot comença a dividir-se i forma l'<b>embrió</b>, que viatja per la trompa cap a l'úter.</li>
        <li>L'embrió es fixa en la paret de l'úter. Allí creixerà fins a convertir-se en <b>fetus</b>.</li>
      </ol>
      <button class="read-btn" type="button" data-lab="fecundacio">Mira-ho en 3D</button>`
    },
    { id: 'embaras', titol: 'L\'embaràs', pag: '34', html: `
      <p>L'<b class="k">embaràs</b> és el període que transcorre des de la fecundació fins al naixement del bebé. Dura aproximadament <b>nou mesos</b>. Durant aquest temps ocorren molts canvis tant en l'embrió com en el cos de la dona.</p>
      <p>Al principi del desenvolupament de l'embrió es formen dos òrgans imprescindibles:</p>
      <div class="two">
        <div class="box b-nerve"><b>La placenta</b><br>És un teixit que recull de la sang de la mare l'oxigen i els nutrients que necessita l'embrió. El <b>cordó umbilical</b> uneix la placenta amb el bebé.</div>
        <div class="box b-teal"><b>La bossa amniòtica</b><br>Conté el <b>líquid amniòtic</b>, que envolta i protegeix l'embrió.</div>
      </div>
      <h4>Les fases de l'embaràs</h4>
      <div class="trio">
        <div class="trio-i"><span class="trio-t">1r trimestre</span><span>Es comença a formar el sistema nerviós i el cor comença a bategar. Es formen el cap, el tronc, les extremitats i els òrgans interns.</span></div>
        <div class="trio-i"><span class="trio-t">2n trimestre</span><span>Maduren el sistema nerviós, l'excretor i el circulatori. El fetus respon als estímuls: pot sentir, es xupla el dit i obri i tanca els ulls. Es pot distingir el sexe.</span></div>
        <div class="trio-i"><span class="trio-t">3r trimestre</span><span>Maduren tots els òrgans. El fetus augmenta de grandària i de pes i es mou molt més. Al final es col·loca de cap per avall per a preparar-se per al part.</span></div>
      </div>
      <h4>La dona durant l'embaràs</h4>
      <p>Les dones embarassades han de <b>cuidar especialment la seua salut</b>: és important que facen exercici, no han de prendre alcohol ni fumar, i és primordial cuidar l'alimentació, per la seua salut i per a aportar al fetus tot el que necessita.</p>
      <button class="read-btn" type="button" data-lab="embaras">Mira-ho en 3D</button>`
    },
    { id: 'part', titol: 'El part', pag: '35', html: `
      <p>El <b class="k">part</b> és el moment del naixement del bebé, que ix de l'úter matern a l'exterior. Té lloc en <b>tres fases</b>:</p>
      <div class="trio">
        <div class="trio-i"><span class="trio-t">1. Dilatació</span><span>La zona de l'úter que s'uneix a la vagina s'eixampla a poc a poc per a permetre l'eixida del cap del bebé. En l'úter es produeixen <b>contraccions</b> que espenten el bebé cap a la vagina.</span></div>
        <div class="trio-i"><span class="trio-t">2. Expulsió</span><span>El bebé ix a través de la vagina. Es talla el <b>cordó umbilical</b>. El bebé inspira per primera vegada, entra aire en els seus pulmons i plora.</span></div>
        <div class="trio-i"><span class="trio-t">3. Infantament</span><span>Després d'una breu pausa tornen les contraccions, més suaus, per a expulsar la <b>placenta</b>, la bossa amniòtica i la resta del cordó umbilical.</span></div>
      </div>
      <h4>Qui ajuda en el part?</h4>
      <div class="two">
        <div class="box"><b>La matrona</b><br>La persona més important per a assistir el part. Controla l'avanç del part, les contraccions i el benestar del bebé, i aconsella la mare.</div>
        <div class="box"><b>L'obstetra</b><br>El metge o la metgessa que assisteix el part i comprova que no hi haja complicacions.</div>
        <div class="box"><b>L'equip d'infermeria</b><br>Està present i ajuda durant tot el part.</div>
        <div class="box"><b>L'acompanyant</b><br>Dona suport emocional a la mare.</div>
      </div>
      <p class="tip">Quan naix, el bebé necessita moltes cures dels progenitors: alimentar-lo, mantindre'l calent i net, fer-lo dormir, portar-lo al pediatre…</p>`
    },
    { id: 'adolescencia', titol: 'Els canvis en l\'adolescència', pag: '36-37', html: `
      <p>Quan comença la pubertat, el cos es converteix en un remolí de canvis. A més dels canvis físics, les nostres <b>emocions</b>, maneres de pensar i les <b>relacions</b> amb els altres també comencen a canviar. Tot és normal i requereix temps. No hem d'espantar-nos.</p>
      <p>Els canvis es produeixen en tres etapes. Entre els <b>12 i els 14 anys</b> té lloc la <b class="k">fase inicial</b>, en què ocorren aquests canvis:</p>
      <div class="two">
        <div class="box"><b>Independència</b><br>La relació amb els pares canvia i hi ha canvis d'humor.</div>
        <div class="box"><b>Aspecte corporal</b><br>Els canvis del cos poden fer dubtar de la pròpia imatge. A més, la sexualitat es fa conscient.</div>
        <div class="box"><b>Amics</b><br>Comença a haver-hi un interés constant per ells.</div>
        <div class="box"><b>Identitat</b><br>Apareix una necessitat creixent d'intimitat.</div>
      </div>
      <p class="tip"><b>Sexualitat:</b> és una de les formes que tenim les persones de comunicar-nos, donar-nos afecte i divertir-nos juntes.</p>
      <h4>Què puc fer jo?</h4>
      <div class="chips-static"><span>Em conec: sé com reaccione i com em sent</span><span>M'accepte: estic a gust amb el meu cos</span><span>M'expresse: dic el que sent</span><span>Em respecte: em tracte bé i respecte els altres</span></div>`
    },
    { id: 'agnodice', titol: 'Amplia l\'horitzó: Agnòdice', pag: '45', html: `
      <p><b>Agnòdice</b> va nàixer a Atenes al segle IV abans de Crist. Va decidir estudiar medicina i obstetrícia, però per a aconseguir-ho va haver de fer-se passar per un home i mudar-se a Alexandria, perquè estava prohibit que les dones exerciren la medicina.</p>
      <p>Quan va tornar a Atenes per a obrir el seu propi consultori i atendre dones, va haver de fer-ho aparentant ser un home. De seguida va aconseguir fama i respecte, i això va provocar molta enveja en altres metges, que van inventar mentides sobre ella.</p>
      <p>Al final va haver de reconéixer que era una dona i la van condemnar a mort per exercir una professió prohibida a les dones. Afortunadament, van aconseguir no solament que Agnòdice poguera seguir exercint la medicina, sinó també que altres dones pogueren ser metgesses.</p>
      <p class="tip">Creus que una situació així podria passar avui? Per què?</p>`
    }
  ],

  /* ---------------- EXERCICIS ---------------- */
  blocs: [
    { titol: 'La funció de reproducció', ex: ['f-etapes', 'f-pubertat', 'f-canvis', 'f-caracters'] },
    { titol: 'Els aparells reproductors', ex: ['f-femeni', 'f-funcfem', 'f-masculi', 'f-funcmasc', 'f-quin', 'f-cures'] },
    { titol: 'La fecundació', ex: ['f-gametes', 'f-fectext', 'f-ordre'] },
    { titol: 'L\'embaràs i el part', ex: ['f-placenta', 'f-trimestres', 'f-part'] },
    { titol: 'Educació afectivosexual', ex: ['f-adolesc'] },
    { titol: 'Repassem tot', ex: ['f-mapa', 'f-definicions', 'f-vf'] }
  ],
  exercicis: {
    'f-etapes': { tipus: 'ordena', titol: 'Les etapes de la vida',
      enunciat: 'Ordena les etapes vitals de la primera a l\'última.',
      items: ['1a infància (0-5 anys)', '2a infància (6-11 anys)', 'Adolescència (12-18 anys)', 'Joventut (19-25 anys)', 'Maduresa (26-70 anys)', 'Vellesa (a partir de 70 anys)'] },
    'f-pubertat': { tipus: 'completa', titol: 'Què m\'està passant?',
      enunciat: 'Toca un buit i després la paraula que hi va.',
      html: `<p>Mitjançant la funció de [[reproducció]] es tenen descendents que s'assemblen als seus progenitors. Així s'aconsegueix la perpetuació de l'[[espècie]].</p>
             <p>Quan naixen, els xiquets i les xiquetes només es diferencien pels seus [[òrgans reproductors]].</p>
             <p>Durant els primers anys de l'[[adolescència]] el cos comença a canviar. Aquesta etapa s'anomena [[pubertat]].</p>`,
      extra: ['maduresa', 'postinfància', 'relació'] },
    'f-canvis': { tipus: 'classifica', titol: 'Xiqueta, xiquet o tots dos?',
      enunciat: 'Indica si cada canvi de la pubertat correspon a una xiqueta, a un xiquet o als dos.',
      grups: ['Xiqueta', 'Xiquet', 'Tots dos'],
      items: [['Creixen les mames', 0], ['S\'eixamplen els malucs', 0], ['Apareix borrissol en la cara', 1], ['Es marca la nou', 1], ['La veu es fa més greu', 1], ['S\'eixamplen els muscles', 1], ['Creix borrissol en les aixelles', 2], ['Apareix borrissol en el pubis', 2], ['Augmenta l\'alçada', 2]] },
    'f-caracters': { tipus: 'classifica', titol: 'Caràcters primaris o secundaris?',
      enunciat: 'Primaris: els òrgans reproductors, ja formats en nàixer. Secundaris: les diferències que apareixen en l\'adolescència.',
      grups: ['Primaris', 'Secundaris'],
      items: [['Els ovaris', 0], ['Els testicles', 0], ['L\'úter', 0], ['El penis', 0], ['Creixen les mames', 1], ['La veu es fa més greu', 1], ['Apareix borrissol en les aixelles', 1], ['S\'eixamplen els malucs', 1]] },
    'f-femeni': { tipus: 'etiqueta', titol: 'L\'aparell reproductor femení', svg: 'femeni',
      enunciat: 'Toca un número i després el nom que li correspon.',
      punts: [[92, 124, 'Ovaris', 40, 190], [300, 64, 'Trompes de Fal·lopi', 360, 30], [200, 112, 'Úter', 318, 186], [200, 222, 'Vagina', 300, 248], [200, 274, 'Vulva', 110, 280]] },
    'f-funcfem': { tipus: 'parelles', titol: 'Què fa cada part? (femení)',
      enunciat: 'Uneix cada funció amb l\'òrgan que li correspon.',
      parelles: [['Comuniquen l\'ovari amb l\'úter', 'Trompes de Fal·lopi'], ['Cavitat on es desenvolupa l\'embrió', 'Úter'], ['Comunica l\'úter amb l\'exterior', 'Vagina'], ['És la part externa de l\'aparell reproductor', 'Vulva'], ['Òrgans on es formen i maduren els òvuls', 'Ovaris']] },
    'f-masculi': { tipus: 'etiqueta', titol: 'L\'aparell reproductor masculí', svg: 'masculi',
      enunciat: 'Toca un número i després el nom que li correspon.',
      punts: [[202, 246, 'Testicles', 120, 296], [258, 104, 'Conductes deferents', 330, 52], [270, 136, 'Vesícules seminals', 356, 160], [226, 180, 'Uretra', 312, 250], [150, 192, 'Penis', 70, 150]] },
    'f-funcmasc': { tipus: 'parelles', titol: 'Què fa cada part? (masculí)',
      enunciat: 'Uneix cada funció amb l\'òrgan que li correspon.',
      parelles: [['Produeixen els espermatozoides', 'Testicles'], ['Transporten els espermatozoides fins a la uretra', 'Conductes deferents'], ['Produeixen el líquid seminal', 'Vesícules seminals'], ['Conducte per on ixen els espermatozoides i l\'orina', 'Uretra'], ['Part més externa, que conté la uretra', 'Penis']] },
    'f-quin': { tipus: 'classifica', titol: 'Masculí o femení?',
      enunciat: 'Indica si cada òrgan pertany a l\'aparell reproductor masculí o al femení.',
      grups: ['Masculí', 'Femení'],
      items: [['Uretra', 0], ['Úter', 1], ['Conductes deferents', 0], ['Penis', 0], ['Vulva', 1], ['Trompes de Fal·lopi', 1], ['Ovaris', 1], ['Testicles', 0], ['Vesícules seminals', 0], ['Vagina', 1]] },
    'f-cures': { tipus: 'classifica', titol: 'Hàbit d\'higiene correcte?',
      enunciat: 'Pensa si cada hàbit ajuda a cuidar el cos.',
      grups: ['Correcte', 'Incorrecte'],
      items: [['Llavar-se diàriament amb sabons que no danyen la pell', 0], ['Canviar-se cada dia de roba interior', 0], ['Llavar-se les mans abans i després d\'orinar', 0], ['Portar la mateixa roba interior diversos dies', 1], ['No llavar-se les mans després d\'anar al bany', 1], ['Posar-se les vacunes que toquen', 0]] },
    'f-gametes': { tipus: 'classifica', titol: 'Òvul o espermatozoide?',
      enunciat: 'Indica a quina cèl·lula sexual correspon cada característica.',
      grups: ['Òvul', 'Espermatozoide', 'Tots dos'],
      items: [['Té forma arredonida', 0], ['Té tres parts: cap, coll i cua', 1], ['És més gran', 0], ['Es produeix en els testicles', 1], ['Es forma en els ovaris', 0], ['Comença a formar-se a partir de la pubertat', 1], ['En nàixer, ja hi són tots, però immadurs', 0], ['És una cèl·lula sexual o gàmeta', 2]] },
    'f-fectext': { tipus: 'completa', titol: 'Què és la fecundació?',
      enunciat: 'Toca un buit i després la paraula que hi va.',
      html: `<p>Cada [[28]] dies, aproximadament, un dels dos ovaris allibera un òvul madur cap a les [[trompes de Fal·lopi]].</p>
             <p>Si l'òvul no s'uneix amb un espermatozoide, s'expulsa a l'exterior amb una xicoteta quantitat de sang. És la [[menstruació]] o regla.</p>
             <p>Si un espermatozoide penetra en l'òvul, es produeix la [[fecundació]] i es forma el [[zigot]].</p>
             <p>El zigot es divideix i forma l'[[embrió]], que es fixa en la paret de l'[[úter]]. Allí creix fins a convertir-se en [[fetus]].</p>`,
      extra: ['15', 'testicles', 'part'] },
    'f-ordre': { tipus: 'ordena', titol: 'Ordena els passos',
      enunciat: 'Toca els passos en l\'ordre correcte, des de l\'òvul fins al fetus.',
      items: ['Un ovari allibera un òvul madur', 'Un espermatozoide entra en l\'òvul: fecundació', 'Es forma el zigot', 'El zigot comença a dividir-se i forma l\'embrió', 'L\'embrió viatja a l\'úter i es fixa en la paret', 'L\'embrió creix i es diu fetus'] },
    'f-placenta': { tipus: 'parelles', titol: 'Els òrgans de l\'embaràs',
      enunciat: 'Uneix cada element amb el que fa.',
      parelles: [['Placenta', 'Recull de la sang de la mare l\'oxigen i els nutrients'], ['Cordó umbilical', 'Uneix la placenta amb el bebé'], ['Bossa amniòtica', 'Conté el líquid amniòtic'], ['Líquid amniòtic', 'Envolta i protegeix l\'embrió']] },
    'f-trimestres': { tipus: 'classifica', titol: 'En quin trimestre ocorre?',
      enunciat: 'Classifica cada canvi en el trimestre de l\'embaràs que li correspon.',
      grups: ['1r trimestre', '2n trimestre', '3r trimestre'],
      items: [['El cor comença a bategar', 0], ['Es comença a formar el sistema nerviós', 0], ['Es formen el cap, el tronc i les extremitats', 0], ['Es xupla el dit i obri i tanca els ulls', 1], ['Respon als estímuls: pot sentir', 1], ['Es pot distingir el sexe', 1], ['Augmenta molt de grandària i de pes', 2], ['Es col·loca de cap per avall', 2], ['Es mou molt més', 2]] },
    'f-part': { tipus: 'classifica', titol: 'Les fases del part',
      enunciat: 'En quina fase del part ocorre cada cosa?',
      grups: ['Dilatació', 'Expulsió', 'Infantament'],
      items: [['La zona de l\'úter que s\'uneix a la vagina s\'eixampla', 0], ['Les contraccions espenten el bebé cap a la vagina', 0], ['El bebé ix a través de la vagina', 1], ['Es talla el cordó umbilical', 1], ['El bebé respira per primera vegada i plora', 1], ['S\'expulsen la placenta i la bossa amniòtica', 2], ['Després d\'una pausa tornen contraccions més suaus', 2]] },
    'f-adolesc': { tipus: 'parelles', titol: 'Els canvis de l\'adolescència',
      enunciat: 'Uneix cada aspecte amb el canvi que hi ocorre.',
      parelles: [['Independència', 'Canvia la relació amb els pares i hi ha canvis d\'humor'], ['Aspecte corporal', 'Dubtes sobre la pròpia imatge'], ['Amics', 'Interés constant per ells'], ['Identitat', 'Necessitat creixent d\'intimitat']] },
    'f-mapa': { tipus: 'completa', titol: 'El mapa conceptual', mapa: true,
      enunciat: 'Completa el mapa de la pàgina 42. Toca un buit i després la paraula.',
      html: `<div class="mapa">
        <div class="m-root">LA FUNCIÓ DE REPRODUCCIÓ</div>
        <div class="m-cols" style="grid-template-columns:repeat(2,minmax(0,1fr))">
          <div class="m-col c-teal"><div class="m-head">Home</div>
            <div class="m-lab">l'aparell reproductor està format per</div>
            <div class="m-list">[[penis|h]][[uretra|h]]<span class="m-fix">Conductes deferents</span>[[vesícules seminals|h]]<span class="m-fix">Testicles</span></div>
            <div class="m-lab">que formen</div><div class="m-list">[[espermatozoides]]</div></div>
          <div class="m-col c-nerve"><div class="m-head">Dona</div>
            <div class="m-lab">l'aparell reproductor està format per</div>
            <div class="m-list">[[vulva|d]][[vagina|d]]<span class="m-fix">Trompes de Fal·lopi</span>[[úter|d]]<span class="m-fix">Ovaris</span></div>
            <div class="m-lab">que formen</div><div class="m-list">[[òvuls]]</div></div>
        </div>
        <div class="m-col c-sun" style="margin-top:12px">
          <div class="m-lab">els espermatozoides i els òvuls s'uneixen en la</div><div class="m-list">[[fecundació]]</div>
          <div class="m-lab">que dona lloc a l'</div><div class="m-list">[[embaràs]]</div>
          <div class="m-lab">que acaba amb el</div><div class="m-list">[[part]]</div>
          <div class="m-lab">la finalitat de tot és</div><div class="m-list">[[la perpetuació de l'espècie]]</div>
        </div></div>`,
      extra: [] },
    'f-definicions': { tipus: 'parelles', titol: 'Quin terme és?',
      enunciat: 'Uneix cada definició amb el terme que li correspon.',
      parelles: [['Unió entre l\'òvul i l\'espermatozoide', 'Fecundació'], ['Cèl·lula sexual femenina', 'Òvul'], ['Última fase del part', 'Infantament'], ['Període en què es desenvolupen els caràcters sexuals secundaris', 'Pubertat'], ['Sang que s\'expulsa quan l\'òvul no ha sigut fecundat', 'Menstruació']] },
    'f-vf': { tipus: 'vf', titol: 'Vertader o fals?',
      enunciat: 'Decideix si cada frase és vertadera o falsa. Després llig la correcció.',
      items: [
        ['La funció de reproducció permet la perpetuació de l\'espècie.', true, ''],
        ['Els caràcters sexuals primaris apareixen durant l\'adolescència.', false, 'Els primaris són els òrgans reproductors i ja estan formats en nàixer. Els que apareixen en l\'adolescència són els secundaris.'],
        ['Els òvuls es formen en els ovaris.', true, ''],
        ['Els espermatozoides es formen a partir del naixement.', false, 'Comencen a formar-se a partir de la pubertat, en els testicles.'],
        ['L\'òvul és més gran que l\'espermatozoide.', true, 'De fet, l\'òvul és la cèl·lula més gran del cos humà.'],
        ['La fecundació és la unió d\'un òvul i un espermatozoide.', true, ''],
        ['L\'embaràs dura aproximadament nou mesos.', true, ''],
        ['La placenta envolta i protegeix el fetus.', false, 'Això ho fa el líquid amniòtic. La placenta recull de la sang de la mare l\'oxigen i els nutrients.'],
        ['El cordó umbilical es talla en la fase d\'infantament.', false, 'Es talla en la fase d\'expulsió, quan el bebé ja ha eixit.'],
        ['Les dones embarassades no han de fumar ni prendre alcohol.', true, ''],
        ['En la pubertat també canvien les emocions i les relacions amb els altres.', true, '']
      ] }
  },

  /* ---------------- VOCABULARI ---------------- */
  vocab: [
    ['Funció de reproducció', 'Procés pel qual els éssers vius tenen éssers semblants a ells. Permet la perpetuació de l\'espècie.'],
    ['Perpetuació de l\'espècie', 'Que l\'espècie continue existint gràcies als descendents.'],
    ['Progenitors', 'El pare i la mare d\'una persona.'],
    ['Pubertat', 'Etapa de l\'adolescència en què el cos comença a canviar i maduren els òrgans reproductors.'],
    ['Caràcters sexuals primaris', 'Els òrgans reproductors. Ja estan formats en nàixer.'],
    ['Caràcters sexuals secundaris', 'Diferències físiques que s\'accentuen durant l\'adolescència.'],
    ['Ovaris', 'Dos òrgans de la grandària d\'una ametla on es formen i maduren els òvuls.'],
    ['Trompes de Fal·lopi', 'Dos conductes que comuniquen els ovaris amb l\'úter.'],
    ['Úter', 'Cavitat amb parets musculars gruixudes on es desenvolupa el futur bebé.'],
    ['Vagina', 'Conducte que comunica l\'úter amb l\'exterior.'],
    ['Vulva', 'Part externa de l\'aparell reproductor femení.'],
    ['Testicles', 'Dos òrgans exteriors, coberts per l\'escrot, que produeixen els espermatozoides.'],
    ['Escrot', 'Replec de pell que cobreix els testicles.'],
    ['Conductes deferents', 'Conductes molt fins que porten els espermatozoides dels testicles a la uretra.'],
    ['Vesícules seminals', 'Glàndules que produeixen el líquid seminal.'],
    ['Uretra', 'Conducte per on ixen els espermatozoides i també l\'orina, mai al mateix temps.'],
    ['Penis', 'Part més externa de l\'aparell reproductor masculí. Conté la uretra.'],
    ['Gàmetes', 'Les cèl·lules sexuals: els òvuls i els espermatozoides.'],
    ['Òvul', 'Cèl·lula sexual femenina. És arredonida i més gran.'],
    ['Espermatozoide', 'Cèl·lula sexual masculina. Té cap, coll i cua.'],
    ['Reproducció sexual', 'Reproducció en què intervenen dues persones de diferent sexe.'],
    ['Menstruació o regla', 'Expulsió de l\'òvul no fecundat, amb una xicoteta quantitat de sang.'],
    ['Fecundació', 'Unió d\'un òvul i un espermatozoide.'],
    ['Zigot', 'Cèl·lula que es forma just després de la fecundació.'],
    ['Embrió', 'Es forma quan el zigot es divideix. Es fixa en la paret de l\'úter.'],
    ['Fetus', 'Nom que rep l\'embrió quan ja ha crescut dins de l\'úter.'],
    ['Embaràs', 'Període des de la fecundació fins al naixement. Dura uns nou mesos.'],
    ['Placenta', 'Teixit que recull de la sang de la mare l\'oxigen i els nutrients per a l\'embrió.'],
    ['Cordó umbilical', 'Uneix la placenta amb el bebé.'],
    ['Bossa amniòtica', 'Bossa que conté el líquid amniòtic.'],
    ['Líquid amniòtic', 'Líquid que envolta i protegeix l\'embrió.'],
    ['Part', 'Naixement del bebé. Té tres fases: dilatació, expulsió i infantament.'],
    ['Dilatació', 'Primera fase del part: l\'úter s\'eixampla i les contraccions espenten el bebé.'],
    ['Expulsió', 'Segona fase del part: el bebé ix i es talla el cordó umbilical.'],
    ['Infantament', 'Última fase del part: s\'expulsen la placenta i la bossa amniòtica.'],
    ['Matrona', 'Professional que assisteix el part i ajuda la mare.'],
    ['Vacuna', 'Substància que s\'administra per a previndre malalties.'],
    ['Sexualitat', 'Una de les formes que tenim les persones de comunicar-nos, donar-nos afecte i divertir-nos juntes.']
  ],

  /* ---------------- BANC DE L'EXAMEN ---------------- */
  examen: [
    ['Per a què serveix la funció de reproducció?', ['Per a obtindre energia', 'Per a tindre descendents i perpetuar l\'espècie', 'Per a captar estímuls'], 1, ''],
    ['Quins òrgans intervenen en la funció de reproducció?', ['Els aparells reproductors', 'Els òrgans dels sentits', 'Els pulmons'], 0, ''],
    ['Com s\'anomena l\'etapa de l\'adolescència en què el cos comença a canviar?', ['Maduresa', 'Pubertat', 'Vellesa'], 1, ''],
    ['Entre quines edats és l\'adolescència, segons el llibre?', ['De 6 a 11 anys', 'De 12 a 18 anys', 'De 19 a 25 anys'], 1, ''],
    ['Què són els caràcters sexuals primaris?', ['Els òrgans reproductors', 'El borrissol de les aixelles', 'El canvi de veu'], 0, 'Ja estan formats en nàixer.'],
    ['Quin d\'aquests és un caràcter sexual secundari?', ['Els ovaris', 'Els testicles', 'Creixen les mames'], 2, ''],
    ['Quin canvi de la pubertat ocorre en xiquets i xiquetes?', ['Es marca la nou', 'Augmenta l\'alçada', 'S\'eixamplen els malucs'], 1, ''],
    ['On es formen i maduren els òvuls?', ['En l\'úter', 'En els ovaris', 'En la vagina'], 1, ''],
    ['Quins conductes comuniquen els ovaris amb l\'úter?', ['Les trompes de Fal·lopi', 'Els conductes deferents', 'La uretra'], 0, ''],
    ['On es desenvolupa el futur bebé?', ['En l\'ovari', 'En l\'úter', 'En la trompa'], 1, ''],
    ['Quina part comunica l\'úter amb l\'exterior?', ['La vulva', 'La vagina', 'L\'ovari'], 1, ''],
    ['Quina és la part externa de l\'aparell reproductor femení?', ['La vulva', 'L\'úter', 'La trompa'], 0, ''],
    ['Quina és la grandària d\'un ovari?', ['Com una ametla', 'Com un meló', 'Com un gra d\'arròs'], 0, ''],
    ['On es produeixen els espermatozoides?', ['En les vesícules seminals', 'En els testicles', 'En la uretra'], 1, ''],
    ['Com s\'anomena el replec de pell que cobreix els testicles?', ['Escrot', 'Vulva', 'Placenta'], 0, ''],
    ['Què fan els conductes deferents?', ['Produeixen el líquid seminal', 'Porten els espermatozoides fins a la uretra', 'Produeixen els òvuls'], 1, ''],
    ['Què produeixen les vesícules seminals?', ['Espermatozoides', 'Líquid seminal', 'Orina'], 1, ''],
    ['Per quin conducte ixen els espermatozoides a l\'exterior?', ['La uretra', 'La trompa de Fal·lopi', 'La vagina'], 0, ''],
    ['Quin d\'aquests òrgans és de l\'aparell reproductor femení?', ['Conductes deferents', 'Úter', 'Testicles'], 1, ''],
    ['Quin hàbit ajuda a cuidar els aparells reproductors?', ['Canviar-se cada dia de roba interior', 'No llavar-se', 'Usar sabons molt forts'], 0, ''],
    ['Què són les vacunes?', ['Substàncies que prevenen malalties', 'Cèl·lules sexuals', 'Una fase del part'], 0, ''],
    ['Com s\'anomenen també les cèl·lules sexuals?', ['Neurones', 'Gàmetes', 'Papil·les'], 1, ''],
    ['Quina cèl·lula sexual té cap, coll i cua?', ['L\'òvul', 'L\'espermatozoide', 'El zigot'], 1, ''],
    ['Quina cèl·lula sexual és més gran i arredonida?', ['L\'òvul', 'L\'espermatozoide', 'Totes dues són iguals'], 0, ''],
    ['Quan comencen a formar-se els espermatozoides?', ['En nàixer', 'A partir de la pubertat', 'En la vellesa'], 1, ''],
    ['Cada quant temps, aproximadament, un ovari allibera un òvul madur?', ['Cada 7 dies', 'Cada 28 dies', 'Cada any'], 1, ''],
    ['Què és la menstruació o regla?', ['L\'expulsió de l\'òvul no fecundat amb una mica de sang', 'La unió de l\'òvul i l\'espermatozoide', 'Una fase del part'], 0, ''],
    ['Què és la fecundació?', ['La unió d\'un òvul i un espermatozoide', 'El naixement del bebé', 'La divisió de l\'embrió'], 0, ''],
    ['Què es forma just després de la fecundació?', ['El fetus', 'El zigot', 'La placenta'], 1, ''],
    ['On es fixa l\'embrió?', ['En la paret de l\'úter', 'En l\'ovari', 'En la vagina'], 0, ''],
    ['Quin és l\'ordre correcte?', ['Zigot → embrió → fetus', 'Fetus → zigot → embrió', 'Embrió → fetus → zigot'], 0, ''],
    ['Quant dura l\'embaràs aproximadament?', ['Tres mesos', 'Nou mesos', 'Un any i mig'], 1, ''],
    ['Què fa la placenta?', ['Recull de la sang de la mare oxigen i nutrients', 'Protegeix el bebé dels colps', 'Produeix òvuls'], 0, ''],
    ['Què uneix la placenta amb el bebé?', ['La trompa de Fal·lopi', 'El cordó umbilical', 'La uretra'], 1, ''],
    ['Què envolta i protegeix l\'embrió?', ['El líquid amniòtic', 'La placenta', 'L\'escrot'], 0, ''],
    ['En quin trimestre el cor comença a bategar?', ['En el primer', 'En el segon', 'En el tercer'], 0, ''],
    ['En quin trimestre el fetus es col·loca de cap per avall?', ['En el primer', 'En el segon', 'En el tercer'], 2, 'Ho fa al final de l\'embaràs per a preparar-se per al part.'],
    ['Quines són les tres fases del part, en ordre?', ['Dilatació, expulsió i infantament', 'Expulsió, dilatació i infantament', 'Infantament, dilatació i expulsió'], 0, ''],
    ['En quina fase del part es talla el cordó umbilical?', ['Dilatació', 'Expulsió', 'Infantament'], 1, ''],
    ['En quina fase s\'expulsa la placenta?', ['Dilatació', 'Expulsió', 'Infantament'], 2, ''],
    ['Qui és la persona més important per a assistir el part?', ['La matrona', 'El pediatre', 'El dentista'], 0, ''],
    ['Què ha d\'evitar una dona embarassada?', ['Fer exercici', 'Fumar i prendre alcohol', 'Menjar fruita'], 1, ''],
    ['Quin canvi de la fase inicial de l\'adolescència té a veure amb la intimitat?', ['Identitat', 'Amics', 'Independència'], 0, ''],
    ['Qui va ser Agnòdice?', ['Una metgessa de l\'antiga Grècia', 'Una reina d\'Egipte', 'Una científica moderna'], 0, 'Va haver de fer-se passar per un home per a poder estudiar medicina.']
  ],

  /* ---------------- REPTE ---------------- */
  repte: {
    titol: 'Som reporters científics!',
    intro: 'Prepararem una entrevista sobre el part. Durant el part, la mare i el bebé han de fer un treball intens, i la majoria de les dones estan acompanyades de professionals. Tria una persona que haja estat en un part (la mare, el pare, algun familiar, una matrona, un obstetra o una infermera) i entrevista-la.',
    exemplesTitol: '1. Qui participa en el part?',
    exemples: [
      ['La matrona', 'La persona més important per a assistir el part. Controla l\'avanç del part, les contraccions i el batec del bebé, i aconsella la mare.'],
      ['L\'obstetra', 'El metge o metgessa que assisteix el part i comprova que no hi haja complicacions.'],
      ['L\'equip d\'infermeria', 'Està present i ajuda durant tot el part.'],
      ['L\'acompanyant', 'Té un paper important donant suport emocional a la mare.']
    ],
    formTitol: '2 a 4. Prepara i fes la teua entrevista',
    camps: [
      ['qui', 'A qui entrevistaré?', 'Ex.: la meua mare, la iaia, una matrona…'],
      ['com', 'Com faré l\'entrevista?', 'Presencial, per videoconferència o per correu electrònic'],
      ['preguntes', 'Les meues preguntes (en ordre)', 'Ex.: Quin paper vas tindre durant el part? Què recordes d\'aquell dia? Com va ser el part?'],
      ['respostes', 'Les respostes', 'Escriu ací el que t\'ha contestat, en net i ordenat'],
      ['conclusio', 'Què he aprés?', 'Ex.: He descobert que…']
    ],
    peu: '5. Explica la teua entrevista a la família o a classe. Hi ha coses en comú amb les entrevistes dels companys?'
  },
  taller: {
    titol: 'Taller: què puc fer jo?',
    intro: 'Quatre passos per a conéixer-te, acceptar-te, expressar-te i respectar-te. Ho pots fer tu sol o amb la família.',
    passos: [
      ['conec', 'Pas 1 · Em conec', 'Saber com reaccionem davant de determinades situacions i com expressem les emocions. També entendre com són els altres. Pensa: què et fa sentir un cadell que pren biberó? I una muntanya russa?', 'Què sent en cada situació…'],
      ['accepte', 'Pas 2 · M\'accepte', 'És necessari estar a gust amb el nostre cos, fugir dels models i agradar-nos com som. Escriu cinc coses que t\'agraden del teu cos.', '1. … 2. … 3. … 4. … 5. …'],
      ['expresse', 'Pas 3 · M\'expresse', 'És important expressar el que sentim, no solament amb paraules: també amb el cos i la mirada. Prova d\'expressar sense parlar alegria, tristesa, enuig i avorriment davant d\'algú de casa. Ho ha endevinat?', 'Com ha anat?'],
      ['respecte', 'Pas 4 · Em respecte', 'Tractar-te sempre amb valoracions positives, no menysprear-te ni considerar-te inferior ni superior a ningú. Respectar-se és necessari per a respectar els altres. Escriu tres coses que t\'agraden de la teua forma de ser.', '1. … 2. … 3. …']
    ]
  }
});
