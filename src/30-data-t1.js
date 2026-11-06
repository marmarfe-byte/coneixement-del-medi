/* ==========================================================
   DADES · TEMA 1 · ENS RELACIONEM  (llibre pàg. 8-25)
   ========================================================== */
TEMES.push({
  id: 't1', num: 1, titol: 'Ens relacionem', titolA: 'Ens', titolB: 'relacionem', pagines: '8-25',
  heroSvg: 'neurona', heroCap: 'Una neurona enviant un impuls nerviós',
  comencem: {
    titol: 'Invents que ajuden les persones',
    html: `<ul class="obj">
          <li><b>Implant coclear</b>: ajuda a sentir persones sordes.</li>
          <li><b>Ulleres intel·ligents</b>: mostren informació davant dels ulls.</li>
          <li><b>Exoesquelet</b>: ajuda a caminar persones amb lesions.</li>
          <li><b>Rellotge intel·ligent</b>: vibra per a avisar de missatges.</li>
        </ul>
        <p class="hint">Quines persones podrien necessitar-los per a captar la informació del medi? Coneixes altres invents que ajuden les persones?</p>`
  },
  subtitol: 'La funció de relació, els sentits, el sistema nerviós i com ens cuidem',
  objectius: [
    'Explicar en què consisteix la funció de relació.',
    'Comprendre quins elements intervenen en la funció de relació.',
    'Adquirir hàbits saludables i valorar si una font és fiable.',
    'Aprendre a relacionar-nos a través de dispositius digitals.',
    'Fer un ús controlat, saludable i responsable de les eines digitals.'
  ],
  lab: ['ull', 'orella', 'nervios', 'neurona'],

  /* ---------------- RESUM ---------------- */
  resum: [
    { id: 'relacio', titol: 'La funció de relació', pag: '10', html: `
      <p>Les persones, com la resta dels éssers vius, ens relacionem amb tot el que ens envolta. Gràcies a la <b class="k">funció de relació</b> podem <b>obtindre informació</b> del que passa dins i fora del nostre cos i <b>reaccionar</b> davant d'això.</p>
      <div class="trio">
        <div class="trio-i"><span class="trio-t">Nutrició</span><span>Obtenim energia i matèria per a viure: menjar, respirar…</span></div>
        <div class="trio-i on"><span class="trio-t">Relació</span><span>Captem informació i hi responem.</span></div>
        <div class="trio-i"><span class="trio-t">Reproducció</span><span>Tenim descendència.</span></div>
      </div>
      <p class="cap">Són les <b>tres funcions vitals</b> que fan tots els éssers vius.</p>
      <h4>Els estímuls</h4>
      <p>La informació que captem s'anomena <b class="k">estímul</b>. Hi ha dos tipus:</p>
      <div class="two">
        <div class="box b-teal"><b>Estímuls externs</b><br>Venen de fora del cos.<br><i>Una aranya, el soroll d'un tro, la llum, el fred, una olor.</i></div>
        <div class="box b-nerve"><b>Estímuls interns</b><br>Es generen dins del cos.<br><i>La set, la fam, el mal de panxa, el cansament.</i></div>
      </div>
      <p>Els estímuls són captats pels <b class="k">receptors</b>. Els estímuls externs els capten els <b>òrgans dels sentits</b>, i els interns, altres receptors repartits pel cos.</p>
      <h4>Les respostes</h4>
      <div class="two">
        <div class="box"><b>Resposta motora</b><br>Mou els músculs.<br><i>Córrer, escriure, apartar la mà, botar.</i></div>
        <div class="box"><b>Resposta glandular</b><br>Produeix substàncies.<br><i>Suar, plorar, fer saliva.</i></div>
      </div>
      <div class="ex"><span class="ex-t">Exemple</span>El xiquet està al sol i té molta calor i set (<b>estímuls</b>). La seua pell comença a <b>suar</b> (resposta glandular) i ell <b>agafa la botella i beu</b> (resposta motora).</div>`
    },
    { id: 'cami', titol: 'Com viatja la informació?', pag: '11', html: `
      <p>La informació viatja a través dels <b class="k">nervis</b> fins al <b>cervell</b>. Allí s'elabora una resposta, que torna a viatjar pels nervis fins als <b class="k">òrgans efectors</b> (els músculs o les glàndules), que són els que l'executen.</p>
      <div data-widget="cami"></div>
      <div class="ex"><span class="ex-t">Exemple</span>La xiqueta veu una aranya. L'<b>ull</b> capta l'estímul → els <b>nervis</b> porten la informació al <b>cervell</b> → el cervell decideix «perill!» → els <b>nervis</b> porten l'ordre als <b>músculs</b> → la xiqueta s'aparta d'un bot.</div>
      <p class="tip">Recorda-ho amb aquesta cadena: <b>estímul → receptor → nervis → sistema nerviós → nervis → efector → resposta</b>.</p>`
    },
    { id: 'sentits', titol: 'Els òrgans dels sentits', pag: '12-13', html: `
      <p>Els <b class="k">òrgans dels sentits</b> s'encarreguen de <b>captar</b> la informació del que passa al nostre voltant. Són cinc:</p>
      <div class="tw"><table class="t">
        <thead><tr><th>Sentit</th><th>Òrgan</th><th>On estan els receptors?</th><th>Què capta</th></tr></thead>
        <tbody>
          <tr><td><b>Vista</b></td><td>Ull</td><td>Retina</td><td>La llum, les formes i els colors</td></tr>
          <tr><td><b>Oïda</b></td><td>Orella</td><td>Caragol</td><td>Els sons</td></tr>
          <tr><td><b>Olfacte</b></td><td>Nas</td><td>Pituïtària</td><td>Les olors</td></tr>
          <tr><td><b>Gust</b></td><td>Llengua</td><td>Papil·les gustatives</td><td>Els sabors: àcid, dolç, salat, amarg i umami</td></tr>
          <tr><td><b>Tacte</b></td><td>Pell</td><td>Receptors per tota la pell</td><td>El fred, la calor, el dolor, la pressió i les textures</td></tr>
        </tbody>
      </table></div>
      <p class="tip"><b>Umami</b> és el sabor «gustós» del brou, el formatge curat o la tomaca ben madura.</p>
      <h4>L'ull</h4>
      <div class="split">
        <div data-widget="svg-ull"></div>
        <p>La llum entra en l'ull per la <b class="k">pupil·la</b>, travessa el <b class="k">cristal·lí</b> i arriba a la <b class="k">retina</b>, que es comunica amb el cervell a través del <b class="k">nervi òptic</b>.</p>
      </div>
      <h4>L'orella</h4>
      <div class="split">
        <div data-widget="svg-orella"></div>
        <p>Els sons entren en l'orella i travessen el <b class="k">conducte auditiu</b> fins al <b class="k">timpà</b>. D'allí passen per la <b class="k">cadena d'ossets</b> fins al <b class="k">caragol</b>, que es comunica amb el cervell a través del <b class="k">nervi auditiu</b>.</p>
      </div>
      <p class="tip">Sabies que…? La cadena d'ossets la formen el <b>martell</b>, l'<b>enclusa</b> i l'<b>estrep</b>, els ossos més xicotets del cos!</p>
      <div class="taller"><span class="ex-t">Taller a casa</span>Demana a algú de casa que t'amague objectes per a cada sentit (coses de colors, aliments dolços o salats, coses amb olor, textures diferents, sons). Amb els ulls tapats, endevina-les! De quin sentit t'ha costat més?</div>`
    },
    { id: 'nervios', titol: 'El sistema nerviós', pag: '14', html: `
      <p>El <b class="k">sistema nerviós</b> és l'encarregat de <b>rebre</b> la informació, <b>interpretar-la</b>, <b>transmetre ordres</b> i <b>controlar</b> el funcionament de tots els òrgans del cos. Treballa sense parar: respirar, el batec del cor o parpellejar també els controla ell!</p>
      <div class="two">
        <div class="box b-nerve"><b>Sistema nerviós central</b>
          <ul><li>L'<b class="k">encèfal</b>, que conté el <b>cervell</b>. Rep i processa la informació i controla el pensament, la memòria i el funcionament dels òrgans vitals, com el cor.</li>
          <li>La <b class="k">medul·la espinal</b>, dins de la columna vertebral. Elabora <b>respostes ràpides</b> que es fan de manera <b>automàtica</b>.</li></ul></div>
        <div class="box b-teal"><b>Sistema nerviós perifèric</b>
          <ul><li>Està format per tots els <b class="k">nervis</b> que recorren el cos.</li><li>S'encarreguen de <b>transmetre la informació</b>.</li></ul></div>
      </div>
      <p class="tip"><b>Automàtic</b>: que funciona per si mateix, sense que intervinga l'encèfal.</p>
      <div class="ex"><span class="ex-t">Exemple</span>Et punxes amb una espina i <b>apartes la mà</b> abans de pensar-ho. Ha respost la <b>medul·la espinal</b>, perquè és una resposta ràpida i automàtica. Un moment després, l'encèfal t'avisa: «ai, quin mal!».</div>
      <h4>Les neurones</h4>
      <p>El sistema nerviós està format per unes cèl·lules anomenades <b class="k">neurones</b>, que es comuniquen entre elles a través d'<b class="k">impulsos nerviosos</b>. Un impuls nerviós és un senyal elèctric molt ràpid que viatja d'una neurona a la següent.</p>
      <div class="split"><div data-widget="svg-neurona"></div>
      <p>Cada neurona té un <b>cos cel·lular</b> amb el <b>nucli</b>, unes branques curtes anomenades <b>dendrites</b>, que reben els impulsos, i una prolongació llarga, l'<b>axó</b>, que els envia a la neurona següent.</p></div>`
    },
    { id: 'efectors', titol: 'Els òrgans efectors', pag: '15', html: `
      <p>Els <b class="k">òrgans efectors</b> són els encarregats d'<b>executar</b> les respostes elaborades pel sistema nerviós. Són l'<b>aparell locomotor</b> i les <b>glàndules</b>.</p>
      <h4>L'aparell locomotor</h4>
      <p>Quan les respostes són motores, actua l'<b class="k">aparell locomotor</b>, format pels <b>ossos</b>, els <b>músculs</b> i els elements que els uneixen. Els <b class="k">tendons</b> uneixen els músculs als ossos.</p>
      <div data-widget="braç"></div>
      <div class="two">
        <div class="box"><b>Alguns ossos</b><br>crani (frontal, temporal, maxil·lar), vèrtebres, costelles, húmer, radi, cúbit, pelvis, fèmur, ròtula, tíbia, peroné</div>
        <div class="box"><b>Alguns músculs</b><br>orbicular, esternocleidomastoidal, deltoides, pectorals, bíceps, tríceps, abdominals, oblics, quàdriceps, bessó</div>
      </div>
      <h4>Les articulacions</h4>
      <p>Les <b class="k">articulacions</b> són les unions entre dos o més ossos.</p>
      <div class="trio">
        <div class="trio-i"><span class="trio-t">Fixes</span><span>No es mouen.<br><i>El crani.</i></span></div>
        <div class="trio-i"><span class="trio-t">Semimòbils</span><span>Moviment limitat.<br><i>La columna vertebral.</i></span></div>
        <div class="trio-i"><span class="trio-t">Mòbils</span><span>Es mouen molt.<br><i>El colze, el genoll.</i></span></div>
      </div>
      <h4>Les glàndules</h4>
      <p>Quan la resposta és glandular, actuen les <b class="k">glàndules</b>, que produeixen substàncies: la <b>suor</b>, les <b>llàgrimes</b>, la <b>saliva</b>…</p>`
    },
    { id: 'cures', titol: 'Com cuidem la nostra salut?', pag: '16-17', html: `
      <p>És important que <b>cuidem</b> els diferents elements que intervenen en la funció de relació amb <b class="k">conductes i hàbits saludables</b>.</p>
      <div class="tw"><table class="t">
        <thead><tr><th>Òrgan</th><th>Com el cuidem</th></tr></thead>
        <tbody>
          <tr><td><b>Ulls</b></td><td>Llegir, dibuixar i escriure amb llum adequada. No mirar les pantalles molt de prop.</td></tr>
          <tr><td><b>Orelles</b></td><td>Evitar el soroll excessiu. Escoltar música a un volum adequat.</td></tr>
          <tr><td><b>Pell</b></td><td>Posar-se crema protectora al sol. Rentar-se les mans.</td></tr>
          <tr><td><b>Nas</b></td><td>Netejar-se el nas diàriament.</td></tr>
        </tbody>
      </table></div>
      <h4>Per a cuidar el sistema nerviós</h4>
      <div class="chips-static"><span>Tindre amics</span><span>Evitar lesions</span><span>Practicar esport</span><span>Dormir prou</span><span>Portar una dieta saludable</span><span>Previndre accidents</span></div>
      <h4>Les pantalles</h4>
      <p>Passar massa temps davant de la tauleta o la videoconsola també és perjudicial.</p>
      <div class="two">
        <div class="box"><b>Efectes personals</b><br>Falta de son, vista cansada, mal de cap, nerviosisme, poc moviment.</div>
        <div class="box"><b>Efectes socials</b><br>Aïllament, menys temps amb la família i els amics, conflictes.</div>
      </div>
      <h4>Les substàncies nocives</h4>
      <p>Les <b class="k">substàncies nocives</b> són les que perjudiquen la salut, com l'alcohol, el tabac i altres drogues. Cal evitar consumir-les.</p>
      <div class="two">
        <div class="box b-nerve"><b>El tabac</b><br>Conté <b>nicotina</b> i moltes substàncies que provoquen <b>càncer</b> i malalties del <b>cor</b>. El fum també afecta les persones no fumadores. Cal evitar els llocs amb fum i els dispositius electrònics per a inhalar (vapejadors).</div>
        <div class="box b-nerve"><b>L'alcohol</b><br>És la droga més consumida del món. La <b>intoxicació etílica</b> pot provocar fins i tot la mort. S'absorbeix en l'<b>intestí prim</b> i arriba a tots els òrgans per la sang. El seu consum continuat afecta el <b>fetge</b>.</div>
      </div>
      <div class="box">Altres drogues, com la <b>cocaïna</b>, l'<b>heroïna</b> o les <b>pastilles</b>, arriben a tot el cos per la sang, ataquen el <b>cervell</b> i perjudiquen la persona i el seu entorn.</div>
      <div class="ex"><span class="ex-t">Dada del llibre</span>L'any 2019, el 77,5 % dels estudiants de 14 a 18 anys va reconéixer haver consumit alcohol algun dia en l'últim any. De mitjana, començaven als 14 anys. És a dir: <b>quasi 8 de cada 10</b> adolescents ja l'havien provat, i molt jóvens.</div>`
    },
    { id: 'virtual', titol: 'Amics reals o virtuals?', pag: '18-19', html: `
      <p>Els <b class="k">avanços en tecnologia</b> ens permeten comunicar-nos en entorns digitals, on l'emissor i el receptor pot ser que no es troben en el mateix lloc ni en el mateix moment.</p>
      <div class="two">
        <div class="box b-teal"><b>Avantatges</b><br>Parlem amb gent que està lluny, compartim coses ràpidament, ens organitzem.</div>
        <div class="box b-nerve"><b>Desavantatges</b><br>Es perd part de la informació (gestos, to de veu), usem malament els signes de puntuació, triem paraules poc adequades… i es generen <b>conflictes</b>.</div>
      </div>
      <div class="ex"><span class="ex-t">Exemple</span>«Però què dius?» pot voler dir sorpresa o enfadament. En persona ho sabem per la cara, però en un missatge no!</div>
      <p>Quan ens comuniquem amb dispositius, cal aplicar <b class="k">normes d'educació</b>. Som <b>responsables</b> de les nostres paraules, accions i comentaris, tant en persona com a través de dispositius.</p>
      <div class="chips-static"><span>Respectar els torns per a parlar</span><span>No insultar</span><span>Dona prioritat al contacte directe</span><span>Quan estigues amb algú, aparca el mòbil</span><span>Llig el missatge abans d'enviar-lo</span></div>`
    },
    { id: 'cajal', titol: 'Amplia l\'horitzó: Ramón y Cajal', pag: '25', html: `
      <p><b>Santiago Ramón y Cajal</b> (1852-1934) va ser un metge espanyol que es va especialitzar en l'estudi de l'estructura i el funcionament del <b>sistema nerviós</b>, que en aquella època encara no es coneixia bé.</p>
      <p>Va desenvolupar mètodes per a observar amb detall el teixit nerviós i va demostrar que estava format per cèl·lules anomenades <b class="k">neurones</b>, capaces de transmetre's informació entre elles.</p>
      <p>Pels seus descobriments va rebre el <b>Premi Nobel de Medicina l'any 1906</b>.</p>
      <p class="tip">De xicotet volia ser dibuixant, però son pare, que era metge, el va convéncer per a estudiar medicina. Saber dibuixar el va ajudar molt: els seus dibuixos de neurones fets amb el microscopi s'assemblen moltíssim a les fotografies actuals!</p>`
    }
  ],

  /* ---------------- EXERCICIS ---------------- */
  blocs: [
    { titol: 'La funció de relació', ex: ['e-estimuls', 'e-respostes', 'e-cami', 'e-buits'] },
    { titol: 'Els òrgans dels sentits', ex: ['e-sentits', 'e-ull', 'e-orella'] },
    { titol: 'Sistema nerviós i òrgans efectors', ex: ['e-snc', 'e-qui', 'e-ossos', 'e-muscles', 'e-artic'] },
    { titol: 'Cures i salut', ex: ['e-habits', 'e-cures', 'e-nocives'] },
    { titol: 'El món virtual', ex: ['e-virtual'] },
    { titol: 'Repassem tot', ex: ['e-mapa', 'e-incendi', 'e-vf'] }
  ],
  exercicis: {
    'e-estimuls': { tipus: 'classifica', titol: 'Estímuls interns o externs?',
      enunciat: 'Toca cada estímul i després el grup on va.',
      grups: ['Extern', 'Intern'],
      items: [['La sensació de fred', 0], ['Les formes i els colors', 0], ['La necessitat de beure', 1], ['La suavitat d\'un teixit', 0], ['El mal de panxa', 1], ['El soroll d\'un tro', 0], ['La fam', 1], ['L\'olor del pa calent', 0], ['El cansament', 1]] },
    'e-respostes': { tipus: 'classifica', titol: 'Resposta motora o glandular?',
      enunciat: 'Motora si mou músculs; glandular si produeix substàncies.',
      grups: ['Motora', 'Glandular'],
      items: [['Suar', 1], ['Escriure', 0], ['Plorar', 1], ['Córrer', 0], ['Fer saliva quan olores el menjar', 1], ['Apartar el braç quan s\'hi posa una mosca', 0], ['Tremolar de fred', 0], ['Saltar a corda', 0]] },
    'e-cami': { tipus: 'ordena', titol: 'L\'aranya: ordena el camí',
      enunciat: 'La xiqueta veu una aranya i s\'espanta. Toca els passos en l\'ordre correcte.',
      items: ['L\'ull capta l\'estímul: una aranya', 'Els nervis porten la informació al cervell', 'El cervell interpreta la informació i elabora una resposta', 'Els nervis porten l\'ordre als músculs', 'Els músculs de les cames la fan apartar-se d\'un bot'] },
    'e-buits': { tipus: 'completa', titol: 'Completa el resum',
      enunciat: 'Toca un buit i després la paraula que hi va.',
      html: `<p>Mitjançant la funció de [[relació]] percebem els estímuls que ocorren dins i fora del nostre cos i elaborem les respostes adequades.</p>
             <p>Els estímuls poden ser [[interns]], quan es generen en el nostre interior, o [[externs]], quan venen de fora.</p>
             <p>Els estímuls externs els capten els òrgans dels [[sentits]], i la informació viatja al cervell a través dels [[nervis]].</p>
             <p>Les respostes poden ser [[motores|r]] o [[glandulars|r]].</p>`,
      extra: ['nutrició', 'ossos', 'reproducció'] },
    'e-sentits': { tipus: 'parelles', titol: 'Cada receptor amb el seu sentit',
      enunciat: 'Toca un element de l\'esquerra i després la seua parella de la dreta.',
      parelles: [['Retina', 'Vista'], ['Caragol', 'Oïda'], ['Pituïtària', 'Olfacte'], ['Papil·les gustatives', 'Gust'], ['Receptors de la pell', 'Tacte']] },
    'e-ull': { tipus: 'etiqueta', titol: 'Les parts de l\'ull', svg: 'ull',
      enunciat: 'Toca un número i després el nom que li correspon.',
      punts: [[126, 130, 'Pupil·la', 60, 50], [152, 140, 'Cristal·lí', 80, 222], [281, 81, 'Retina', 330, 34], [352, 130, 'Nervi òptic', 356, 214]] },
    'e-orella': { tipus: 'etiqueta', titol: 'Les parts de l\'orella', svg: 'orella',
      enunciat: 'Toca un número i després el nom que li correspon.',
      punts: [[52, 95, 'Orella (pavelló)'], [145, 133, 'Conducte auditiu'], [204, 128, 'Timpà', 196, 34], [236, 114, 'Cadena d\'ossets', 250, 34], [312, 150, 'Caragol'], [392, 126, 'Nervi auditiu']] },
    'e-snc': { tipus: 'classifica', titol: 'Central o perifèric?',
      enunciat: 'A quina part del sistema nerviós pertany cada element?',
      grups: ['Sistema nerviós central', 'Sistema nerviós perifèric'],
      items: [['Encèfal', 0], ['Medul·la espinal', 0], ['Cervell', 0], ['Nervis dels braços', 1], ['Nervi òptic', 1], ['Nervi auditiu', 1], ['Nervis de les cames', 1]] },
    'e-qui': { tipus: 'classifica', titol: 'Qui elabora la resposta?',
      enunciat: 'Les respostes ràpides i automàtiques les fa la medul·la; les que cal pensar, l\'encèfal.',
      grups: ['Encèfal (cervell)', 'Medul·la espinal'],
      items: [['Apartar la mà quan et punxes amb una espina', 1], ['Resoldre un problema de mates', 0], ['Apartar el peu quan trepitges una cosa que crema', 1], ['Recordar l\'aniversari d\'un amic', 0], ['Decidir cap a on xutar el penal', 0], ['Aprendre una cançó', 0]] },
    'e-ossos': { tipus: 'etiqueta', titol: 'Els ossos', svg: 'cos',
      enunciat: 'Toca un número i després el nom de l\'os.',
      punts: [[150, 38, 'Crani'], [126, 165, 'Costelles'], [150, 222, 'Columna vertebral'], [78, 182, 'Húmer'], [60, 272, 'Radi i cúbit'], [150, 292, 'Pelvis'], [123, 360, 'Fèmur'], [120, 410, 'Ròtula'], [119, 458, 'Tíbia i peroné']] },
    'e-muscles': { tipus: 'etiqueta', titol: 'Els músculs', svg: 'cos',
      enunciat: 'Toca un número i després el nom del múscul.',
      punts: [[212, 130, 'Deltoides'], [172, 158, 'Pectorals'], [229, 190, 'Bíceps'], [150, 238, 'Abdominals'], [190, 262, 'Oblics'], [180, 362, 'Quàdriceps'], [184, 458, 'Bessó (per darrere)']] },
    'e-artic': { tipus: 'classifica', titol: 'Quin tipus d\'articulació?',
      enunciat: 'Busca-les en el teu cos i prova si es mouen.',
      grups: ['Fixa', 'Semimòbil', 'Mòbil'],
      items: [['Crani', 0], ['Columna vertebral', 1], ['Colze', 2], ['Genoll', 2], ['Espatla', 2], ['Canell', 2]] },
    'e-habits': { tipus: 'classifica', titol: 'Hàbit saludable o perjudicial?',
      enunciat: 'Pensa si aquest hàbit cuida o no la teua salut.',
      grups: ['Saludable', 'Perjudicial'],
      items: [['Llegir amb llum adequada', 0], ['Escoltar música a tot volum', 1], ['Posar-se crema protectora al sol', 0], ['Mirar la tele molt de prop', 1], ['Dormir prou hores', 0], ['Passar tota la vesprada amb la videoconsola', 1], ['Portar casc amb la bici', 0], ['Posar-se el cinturó al cotxe', 0], ['Estar en llocs amb fum de tabac', 1]] },
    'e-cures': { tipus: 'parelles', titol: 'Quin òrgan cuidem?',
      enunciat: 'Uneix cada hàbit amb l\'òrgan que cuida.',
      parelles: [['Llegir amb bona llum', 'Ulls'], ['Música a volum adequat', 'Orelles'], ['Crema protectora al sol', 'Pell'], ['Netejar-se el nas', 'Nas'], ['Dormir prou i tindre amics', 'Sistema nerviós']] },
    'e-nocives': { tipus: 'completa', titol: 'Les substàncies nocives',
      enunciat: 'Toca un buit i després la paraula que hi va.',
      html: `<p>El tabac conté [[nicotina]] i moltes substàncies que provoquen càncer i malalties del [[cor]].</p>
             <p>L'alcohol s'absorbeix en l'[[intestí prim]] i arriba a tots els òrgans per la [[sang]]. El seu consum continuat afecta el [[fetge]].</p>
             <p>Altres drogues, com la cocaïna, ataquen el [[cervell]] i perjudiquen la persona i el seu entorn.</p>`,
      extra: ['pulmó dret', 'estómac', 'retina'] },
    'e-virtual': { tipus: 'classifica', titol: 'Bon ús o mal ús dels dispositius?',
      enunciat: 'Pensa en com t\'agradaria que et tractaren a tu.',
      grups: ['Bon ús', 'Mal ús'],
      items: [['Llegir el missatge abans d\'enviar-lo', 0], ['Escriure-ho TOT EN MAJÚSCULES', 1], ['Compartir la foto d\'un amic sense permís', 1], ['Aparcar el mòbil quan estàs amb algú', 0], ['Insultar en un xat perquè ningú et veu', 1], ['Tindre paciència si l\'altre no contesta de seguida', 0], ['Fer servir emoticones per a explicar com et sents', 0]] },
    'e-mapa': { tipus: 'completa', titol: 'El mapa conceptual', mapa: true,
      enunciat: 'Completa el mapa de la pàgina 23. Toca un buit i després la paraula.',
      html: `<div class="mapa">
        <div class="m-root">LA FUNCIÓ DE RELACIÓ</div>
        <div class="m-cols">
          <div class="m-col c-sun"><div class="m-head">Els òrgans dels sentits</div>
            <div class="m-lab">que són</div><div class="m-list">[[ulls|s]][[orelles|s]][[nas|s]][[llengua|s]][[pell|s]]</div>
            <div class="m-lab">la seua funció és</div><div class="m-list">[[captar estímuls]]</div></div>
          <div class="m-col c-teal"><div class="m-head">El sistema nerviós</div>
            <div class="m-lab">format pel</div>
            <div class="m-list"><span class="m-sub">Sistema nerviós [[central]]</span><span class="m-ind">[[encèfal|c]][[medul·la espinal|c]]</span>
            <span class="m-sub">Sistema nerviós [[perifèric]]</span><span class="m-ind">[[nervis]]</span></div>
            <div class="m-lab">la seua funció és</div><div class="m-list"><span class="m-fix">Interpretar la informació i elaborar respostes</span></div></div>
          <div class="m-col c-nerve"><div class="m-head">Els òrgans efectors</div>
            <div class="m-lab">formats per</div>
            <div class="m-list">[[glàndules]]<span class="m-sub">[[aparell locomotor]]</span><span class="m-ind">[[ossos|o]][[músculs|o]]</span></div>
            <div class="m-lab">la seua funció és</div><div class="m-list">[[executar les respostes]]</div></div>
        </div></div>`,
      extra: [] },
    'e-incendi': { tipus: 'ordena', titol: 'Foc a casa: ordena la seqüència',
      enunciat: 'Dos germans veuen la tele i passa una cosa… Ordena el que ocorre.',
      items: ['Els germans estan veient la tele tranquil·lament', 'El nas capta un estímul: olor de fum', 'Giren el cap i els ulls veuen foc a la llar', 'El cervell elabora una resposta: perill!', 'Els músculs de les cames els fan eixir corrents de casa'] },
    'e-vf': { tipus: 'vf', titol: 'Vertader o fals?',
      enunciat: 'Decideix si cada frase és vertadera o falsa. Després llig la correcció.',
      items: [
        ['Quan utilitzem dispositius digitals no cal mantindre el respecte, perquè no coincidim amb l\'altra persona.', false, 'Sempre cal mantindre el respecte, en persona i a través de dispositius.'],
        ['Som responsables de les nostres accions, paraules i comentaris, tant en persona com a través de dispositius.', true, ''],
        ['Els avanços tecnològics promouen la comunicació, però també l\'aparició de conflictes.', true, ''],
        ['La relació és una de les tres funcions vitals.', true, 'Les altres dues són la nutrició i la reproducció.'],
        ['Els receptors olfactius estan en la llengua.', false, 'Estan en una zona del nas anomenada pituïtària.'],
        ['La medul·la espinal forma part del sistema nerviós perifèric.', false, 'Forma part del sistema nerviós central, junt amb l\'encèfal.'],
        ['Suar és una resposta glandular.', true, 'Les glàndules de la pell produeixen la suor.'],
        ['Les articulacions del crani són mòbils.', false, 'Són fixes: no es mouen.'],
        ['Els tendons uneixen els músculs als ossos.', true, ''],
        ['Ramón y Cajal va descobrir que el sistema nerviós està format per neurones.', true, 'Per això va rebre el Premi Nobel l\'any 1906.']
      ] }
  },

  /* ---------------- VOCABULARI ---------------- */
  vocab: [
    ['Funció de relació', 'Funció vital que ens permet obtindre informació del que passa dins i fora del cos i respondre-hi.'],
    ['Estímul', 'Informació que captem del nostre interior o de l\'exterior.'],
    ['Estímul extern', 'Estímul que ve de fora del cos. Ex.: un soroll, la llum.'],
    ['Estímul intern', 'Estímul que es genera dins del cos. Ex.: la set, la fam.'],
    ['Receptor', 'Part del cos que capta els estímuls.'],
    ['Òrgans dels sentits', 'Ulls, orelles, nas, llengua i pell. Capten els estímuls externs.'],
    ['Pituïtària', 'Zona del nas on estan els receptors de l\'olfacte.'],
    ['Papil·les gustatives', 'Receptors de la llengua que capten els sabors.'],
    ['Pupil·la', 'Forat de l\'ull per on entra la llum.'],
    ['Cristal·lí', 'Part transparent de l\'ull que travessa la llum abans d\'arribar a la retina.'],
    ['Retina', 'Capa del fons de l\'ull on hi ha els receptors de la llum.'],
    ['Nervi òptic', 'Nervi que comunica la retina amb el cervell.'],
    ['Conducte auditiu', 'Tub per on entren els sons fins al timpà.'],
    ['Timpà', 'Membrana que vibra quan hi arriben els sons.'],
    ['Cadena d\'ossets', 'Tres ossos menuts que porten les vibracions del timpà al caragol.'],
    ['Caragol', 'Part de l\'orella interna on estan els receptors de l\'oïda.'],
    ['Nervi auditiu', 'Nervi que comunica el caragol amb el cervell.'],
    ['Sistema nerviós', 'Rep la informació, la interpreta, transmet ordres i controla tots els òrgans.'],
    ['Sistema nerviós central', 'Format per l\'encèfal i la medul·la espinal.'],
    ['Sistema nerviós perifèric', 'Format per tots els nervis que recorren el cos.'],
    ['Encèfal', 'Conté el cervell. Processa la informació i controla el pensament i la memòria.'],
    ['Medul·la espinal', 'Va dins de la columna vertebral i elabora respostes ràpides i automàtiques.'],
    ['Nervis', 'Cordons que transmeten la informació pel cos.'],
    ['Neurona', 'Cèl·lula del sistema nerviós que es comunica amb impulsos nerviosos.'],
    ['Impuls nerviós', 'Senyal molt ràpid que viatja per les neurones.'],
    ['Automàtic', 'Que funciona per si mateix, sense que intervinga l\'encèfal.'],
    ['Òrgans efectors', 'Executen les respostes: l\'aparell locomotor i les glàndules.'],
    ['Resposta motora', 'Resposta que implica moviment dels músculs.'],
    ['Resposta glandular', 'Resposta que implica la producció de substàncies.'],
    ['Aparell locomotor', 'Format pels ossos, els músculs i els elements que els uneixen.'],
    ['Tendó', 'Element que uneix un múscul a un os.'],
    ['Articulació', 'Unió entre dos o més ossos. Pot ser fixa, semimòbil o mòbil.'],
    ['Glàndula', 'Òrgan que produeix substàncies, com la suor o les llàgrimes.'],
    ['Substància nociva', 'Substància que perjudica la salut: tabac, alcohol i altres drogues.'],
    ['Normes d\'educació digital', 'Regles per a comunicar-nos amb respecte a través de dispositius.']
  ],

  /* ---------------- BANC DE L'EXAMEN ---------------- */
  examen: [
    ['Quines són les tres funcions vitals?', ['Nutrició, relació i reproducció', 'Vista, oïda i tacte', 'Respirar, menjar i dormir'], 0, 'Tots els éssers vius fan aquestes tres funcions.'],
    ['Què és un estímul?', ['Una ordre del cervell als músculs', 'La informació que captem de dins o de fora del cos', 'Un tipus de neurona'], 1, ''],
    ['Quin d\'aquests és un estímul intern?', ['El soroll d\'un tro', 'L\'olor del pa', 'La set'], 2, 'La set es genera dins del cos.'],
    ['Quin d\'aquests és un estímul extern?', ['El mal de panxa', 'La llum del sol', 'El cansament'], 1, ''],
    ['Qui capta els estímuls externs?', ['Els òrgans dels sentits', 'Les glàndules', 'Els músculs'], 0, ''],
    ['Per on viatja la informació des dels sentits fins al cervell?', ['Per la sang', 'Pels nervis', 'Pels ossos'], 1, ''],
    ['Quin és l\'ordre correcte?', ['Òrgans dels sentits → nervis → cervell → nervis → òrgans efectors', 'Cervell → òrgans dels sentits → músculs → nervis', 'Òrgans efectors → cervell → òrgans dels sentits'], 0, ''],
    ['Plorar és una resposta…', ['motora', 'glandular', 'automàtica de la medul·la'], 1, 'Les glàndules llagrimals produeixen les llàgrimes.'],
    ['Escriure és una resposta…', ['motora', 'glandular', 'olfactiva'], 0, 'Movem els músculs de la mà.'],
    ['On estan els receptors de l\'olfacte?', ['En les papil·les gustatives', 'En la pituïtària', 'En la retina'], 1, ''],
    ['Quins sabors capten les papil·les gustatives?', ['Àcid, dolç, salat, amarg i umami', 'Calent, fred i tebi', 'Només dolç i salat'], 0, ''],
    ['Quin d\'aquests NO el capta el tacte?', ['El dolor', 'La pressió', 'Els colors'], 2, 'Els colors els capta la vista.'],
    ['Per on entra la llum en l\'ull?', ['Per la retina', 'Per la pupil·la', 'Pel nervi òptic'], 1, ''],
    ['Quina part de l\'ull comunica la retina amb el cervell?', ['El cristal·lí', 'La pupil·la', 'El nervi òptic'], 2, ''],
    ['Quin és el camí de la llum dins de l\'ull?', ['Pupil·la → cristal·lí → retina', 'Retina → pupil·la → cristal·lí', 'Cristal·lí → retina → pupil·la'], 0, ''],
    ['Quin és el camí del so dins de l\'orella?', ['Timpà → conducte auditiu → caragol → ossets', 'Conducte auditiu → timpà → cadena d\'ossets → caragol', 'Caragol → timpà → conducte auditiu'], 1, ''],
    ['Quina part de l\'orella vibra quan hi arriba el so?', ['El timpà', 'El nervi auditiu', 'El caragol'], 0, ''],
    ['On estan els receptors de l\'oïda?', ['En el timpà', 'En el caragol', 'En el pavelló de l\'orella'], 1, ''],
    ['De quines parts està format el sistema nerviós central?', ['Dels nervis', 'De l\'encèfal i la medul·la espinal', 'Del cor i el cervell'], 1, ''],
    ['El sistema nerviós perifèric està format per…', ['els nervis', 'l\'encèfal', 'la medul·la espinal'], 0, ''],
    ['Quina part elabora respostes ràpides i automàtiques?', ['L\'encèfal', 'La medul·la espinal', 'El caragol'], 1, ''],
    ['Quina part controla el pensament i la memòria?', ['L\'encèfal', 'La medul·la espinal', 'Els tendons'], 0, ''],
    ['Et punxes amb una espina i apartes la mà de colp. Qui ha respost?', ['L\'encèfal', 'La medul·la espinal', 'Les glàndules'], 1, 'És una resposta ràpida i automàtica.'],
    ['Com s\'anomenen les cèl·lules del sistema nerviós?', ['Neurones', 'Glàndules', 'Papil·les'], 0, ''],
    ['Com es comuniquen les neurones entre elles?', ['Amb impulsos nerviosos', 'Amb llàgrimes', 'Amb sons'], 0, ''],
    ['Quins són els òrgans efectors?', ['Els ulls i les orelles', 'L\'aparell locomotor i les glàndules', 'L\'encèfal i la medul·la'], 1, ''],
    ['L\'aparell locomotor està format per…', ['ossos, músculs i els elements que els uneixen', 'nervis i neurones', 'glàndules i receptors'], 0, ''],
    ['Quin d\'aquests és un múscul?', ['El fèmur', 'El bíceps', 'La tíbia'], 1, ''],
    ['Quin d\'aquests és un os?', ['El quàdriceps', 'El deltoides', 'L\'húmer'], 2, ''],
    ['Què uneix els músculs als ossos?', ['Els tendons', 'Les articulacions', 'Els nervis'], 0, ''],
    ['Les articulacions del crani són…', ['mòbils', 'semimòbils', 'fixes'], 2, ''],
    ['El colze és una articulació…', ['fixa', 'semimòbil', 'mòbil'], 2, ''],
    ['La columna vertebral té articulacions…', ['semimòbils', 'fixes', 'que no existeixen'], 0, ''],
    ['Quin hàbit cuida les orelles?', ['Escoltar música a tot volum', 'Evitar el soroll excessiu', 'Llegir amb poca llum'], 1, ''],
    ['Quin hàbit cuida la pell?', ['Posar-se crema protectora al sol', 'Mirar la pantalla de prop', 'Dormir poc'], 0, ''],
    ['Quin d\'aquests ajuda a cuidar el sistema nerviós?', ['Dormir prou', 'Estar hores amb la videoconsola', 'Fumar'], 0, ''],
    ['Quina substància del tabac apareix en el llibre?', ['La nicotina', 'La saliva', 'La suor'], 0, ''],
    ['Quin òrgan afecta especialment el consum continuat d\'alcohol?', ['El fetge', 'El timpà', 'La retina'], 0, ''],
    ['Quina és la droga més consumida del món?', ['L\'alcohol', 'La cafeïna de la xocolata', 'El sucre'], 0, 'Ho diu el llibre a la pàgina 17.'],
    ['Per què es poden generar conflictes en els missatges digitals?', ['Perquè es perd part de la informació, com els gestos', 'Perquè els mòbils són massa grans', 'Perquè sempre escrivim bé'], 0, ''],
    ['Quina d\'aquestes és una bona norma digital?', ['Insultar si ningú et veu', 'Aparcar el mòbil quan estàs amb algú', 'Escriure tot en majúscules'], 1, ''],
    ['Qui va descobrir que el sistema nerviós està format per neurones?', ['Santiago Ramón y Cajal', 'Isaac Newton', 'Marie Curie'], 0, 'Premi Nobel de Medicina l\'any 1906.']
  ],

  /* ---------------- REPTE ---------------- */
  repte: {
    titol: 'Inventem un dispositiu!',
    intro: 'La tecnologia ajuda a solucionar problemes relacionats amb la funció de relació. L\'implant coclear, l\'exoesquelet o els audiòfons són alguns dels avanços que ajuden les persones amb alguna lesió. Ara et toca a tu: inventa un dispositiu o una aplicació que ajude persones amb problemes en els òrgans receptors, efectors o en el sistema nerviós.',
    exemples: [
      ['Implant coclear', 'Capta els sons amb un micròfon i envia senyals directament al nervi auditiu. Ajuda persones sordes.'],
      ['Exoesquelet', 'Estructura amb motors que es posa sobre les cames i ajuda a caminar persones amb lesions.'],
      ['Ulleres intel·ligents', 'Tenen una càmera i una pantalla xicoteta. Poden llegir textos en veu alta o mostrar informació.'],
      ['Rellotge intel·ligent', 'Vibra per a avisar de missatges o sorolls. Útil per a persones que no hi senten bé.']
    ],
    camps: [
      ['nom', 'Nom del meu invent', 'Ex.: Bastó que parla'],
      ['qui', 'A qui ajuda?', 'Ex.: persones cegues o amb poca vista'],
      ['organ', 'Quin òrgan o part substitueix o ajuda?', 'Ex.: els ulls (òrgans receptors)'],
      ['utilitat', 'Utilitat: serveix per a…', 'Ex.: avisar dels obstacles que hi ha davant'],
      ['funciona', 'Funcionament: com funciona?', 'Ex.: té un sensor que detecta objectes i vibra o fa un so'],
      ['materials', 'Materials', 'Ex.: un bastó, un sensor, una bateria, un altaveu']
    ]
  },
  decaleg: ['Respectar els torns per a parlar', 'No insultar mai, ni en persona ni en línia', 'Dona prioritat al contacte directe, sense pantalles', 'Quan estigues amb algú, aparca el mòbil', 'Llig el missatge abans d\'enviar-lo', 'No compartir fotos d\'altres sense permís', 'No escriure tot en majúscules (sembla que crides)', 'Tindre paciència si no et contesten de seguida', 'Usar emoticones per a explicar com et sents', 'Si un missatge et molesta, parla-ho en persona', 'No dir en línia el que no diries a la cara', 'Limitar el temps de pantalles', 'Demanar ajuda a un adult si alguna cosa et fa sentir malament', 'Saludar i acomiadar-se també als xats']
});
