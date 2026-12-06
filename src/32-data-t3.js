/* ==========================================================
   DADES · TEMA 3 · L'EDAT CONTEMPORÀNIA  (llibre pàg. 47-69)
   ========================================================== */
TEMES.push({
  id: "t3", num: 3, titol: "L'edat contemporània", titolA: "L'edat", titolB: "contemporània", pagines: "47-69",
  subtitol: "Els segles XIX i XX: els grans canvis, Espanya de la Guerra de la Independència a la democràcia, el dret al vot i l'art contemporani",
  heroHtml: `<div class="figs" style="grid-template-columns:repeat(3,minmax(0,1fr));margin:0">${fig("bastilla", "1789")}${fig("teler", "Revolució Industrial")}${fig("sufragi", "Dret al vot")}</div>`,
  heroCap: "De la Revolució Francesa al segle XX",
  labTitol: "Línia del temps",
  objectius: [
    "Compartir l'espai i els materials.",
    "Descobrir l'edat contemporània, des del més general al més concret.",
    "Conéixer Espanya en l'edat contemporània.",
    "Comprendre la importància del dret al vot.",
    "Valorar l'art i la cultura contemporànies.",
    "Anticipar problemes per a protegir el patrimoni cultural."
  ],
  comencem: {
    titol: "Imagina que vius fa 200 anys",
    html: `<p style="margin:0 0 8px">No hi ha electricitat a casa, molts xiquets de la teua edat treballen en fàbriques, les dones no poden votar i el rei té tot el poder. En aquest tema descobriràs com va canviar tot això en els segles XIX i XX, fins a arribar al món en què vivim ara.</p>
      <p class="hint">Quins d'aquests canvis creus que van ser més importants? Per què?</p>`
  },

  /* ---------------- RESUM ---------------- */
  resum: [
    { id: "politics", titol: "Els canvis polítics", pag: "48", html: `
      <div class="split-img"><div>
      <p>L'<b class="k">edat contemporània</b> és la que ens trobem ara. Va començar amb l'esclat de la <b>Revolució Francesa</b> en <b>1789</b>. En aquesta, el poble francés va destronar el rei <b>Lluís XVI</b>, que governava amb una <b class="k">monarquia absoluta</b>.</p>
      <p class="tip"><b>Monarquia absoluta:</b> forma de govern en la qual el rei té tot el poder.</p>
      <p>La Revolució Francesa va representar la <b>fi de l'antic règim</b> i l'<b>inici de l'edat contemporània</b>. El poble es va alçar contra la monarquia absolutista i contra el poder de la noblesa.</p>
      <p class="tip"><b>Antic règim:</b> la manera d'organitzar-se d'abans de 1789: un rei amb tot el poder i una noblesa i un clero amb privilegis.</p>
      </div>${fig("lluis16", "Retrat del rei Lluís XVI.")}</div>
      <p>Des d'aquell moment i fins a la dècada de 1860 es van succeir <b>revolucions</b> polítiques en diferents llocs. Alguns països es van formar com els coneixem actualment.</p>
      <p>Entre els anys <b>1914 i 1945</b> es van viure la <b class="k">Primera Guerra Mundial</b> i la <b class="k">Segona Guerra Mundial</b>, amb un període d'entreguerres. Al final de la Segona Guerra Mundial es va crear l'<b class="k">ONU</b> per a mantindre la pau entre els països.</p>
      <p>Després de les guerres mundials, el món es va dividir en dos blocs amb idees polítiques diferents: el bloc <b>comunista</b> i el bloc <b>capitalista</b>. La divisió va durar fins a <b>1990</b>. Després, el món es va anar <b>globalitzant</b> fins a arribar a ser com el coneixem ara.</p>
      <div class="figs">${fig("bastilla", "Presa de la Bastilla (1789).")}${fig("bombes", "Fàbrica de bombes durant la Primera Guerra Mundial.")}</div>`
    },
    { id: "economia", titol: "Els canvis econòmics", pag: "49", html: `
      <p>Un poc abans de la Revolució Francesa, en <b>1769</b>, <b>James Watt</b> va inventar la <b class="k">màquina de vapor</b>. Amb aquesta es va iniciar la <b class="k">Revolució Industrial</b> a <b>Anglaterra</b>. Al llarg dels segles XVIII, XIX i principi del XX, la Revolució Industrial va anar arribant a la resta dels països.</p>
      <div class="ex"><span class="ex-t">Com funcionava?</span>La màquina de vapor funcionava amb carbó. El carbó es cremava per a calfar enormes calderes d'aigua. El vapor que produïen aquestes calderes s'usava per a obtindre energia i generar moviment.</div>
      <div class="split-img">${fig("teler", "El teler de vapor va permetre mecanitzar la producció de teixits.")}<div>
      <p>Els aparells que funcionaven amb la màquina de vapor, com la <b>locomotora</b>, el <b>teler</b> o algunes <b>màquines agràries</b>, van permetre que els treballadors passaren de produir de manera <b>artesanal</b> a treballar a les <b class="k">fàbriques</b> de les ciutats i <b>produir a més escala</b>.</p>
      <p>D'altra banda, els <b>propietaris de les fàbriques</b>, que moltes vegades eren <b class="k">burgesos</b>, van començar a obtindre grans sumes de diners.</p></div></div>
      <p class="tip">Resumeix-ho així: <b>màquina de vapor → Revolució Industrial → fàbriques → més producció → burgesos més rics</b>.</p>`
    },
    { id: "social", titol: "Els canvis socials", pag: "50", html: `
      ${fig("vaga", "Una vaga d'obrers en una fàbrica (pintura de finals del segle XIX).")}
      <p>La societat va canviar amb l'aparició de les <b class="k">classes socials</b> al segle XIX. Les classes socials es dividien segons els <b>diners</b> que tenia cada individu:</p>
      <div class="trio">
        <div class="trio-i"><span class="trio-t">Classe alta</span><span>Era rica. Per exemple, els <b>grans burgesos</b>.</span></div>
        <div class="trio-i"><span class="trio-t">Classe mitjana</span><span>Entre les dues: comerciants, professionals…</span></div>
        <div class="trio-i on"><span class="trio-t">Classe baixa</span><span>Era pobra. Per exemple, els <b>obrers</b>.</span></div>
      </div>
      <div class="split-img"><div>
      <p>Els obrers de les fàbriques es van associar per a exigir unes <b>condicions laborals i de vida dignes</b>. Van protagonitzar les primeres <b>vagues</b> i protestes, que van donar lloc al sorgiment del <b class="k">moviment obrer</b>.</p>
      <p>També altres persones van lluitar per ampliar els drets com el <b class="k">sufragi</b>.</p>
      <p class="tip"><b>Sufragi:</b> vot. <b>Sufragar</b>, en aquest context, vol dir votar per a elegir els representants.</p></div>
      ${fig("xiquets", "Xiquets treballant en una fàbrica.")}</div>`
    },
    { id: "tecnic", titol: "Els canvis tècnics i científics", pag: "51", html: `
      <div class="figs two-up">${fig("arada", "Llaurar amb una arada i animals.")}${fig("tractor", "Un dels primers tractors.")}</div>
      <p>Des del començament de l'edat contemporània, les <b class="k">condicions de vida</b> van millorar gràcies als <b>avanços tècnics</b>. Per exemple, les innovacions en l'agricultura van facilitar la producció de <b>més aliments</b>.</p>
      <p>A més, les noves <b>mesures higièniques</b>, com ara banyar-se amb més freqüència, i els <b>avanços mèdics</b>, com les <b>vacunes</b>, van evitar milers de morts. Per això la població va <b>augmentar</b>.</p>`
    },
    { id: "xix", titol: "El segle XIX a Espanya", pag: "52-53", html: `
      <h4>La guerra de la Independència i Ferran VII</h4>
      <div class="split-img"><div>
      <p>El líder francés <b>Napoleó Bonaparte</b> volia conquistar Espanya. Entre <b>1808 i 1814</b>, durant el regnat de <b>Ferran VII</b>, els espanyols van lluitar per a alliberar-se de les tropes franceses: és la <b class="k">guerra de la Independència</b>. El rei <b>Ferran VII</b> va estar <b>empresonat</b> per les forces de Napoleó.</p>
      <p>Enmig de la guerra, mentre lluitaven per la seua llibertat, els espanyols també van pensar com volien que fóra el país en el futur. En <b>1812</b>, a la ciutat de <b>Cadis</b>, es va redactar la <b class="k">primera constitució d'Espanya</b>, coneguda com <b>«la Pepa»</b>. Establia lleis més justes i modernes i era <b>liberal</b>, ja que defensava les llibertats civils i econòmiques del poble.</p>
      <p class="tip">Es diu <b>«la Pepa»</b> perquè es va aprovar el <b>19 de març</b>, el dia de Sant Josep (Pepe).</p>
      <p><b>Els espanyols van guanyar la guerra.</b> En <b>1814</b> Ferran VII va tornar al tron, va <b>suspendre la Constitució</b> i va governar com un rei <b class="k">absolutista</b>. Durant el seu govern es van independitzar moltes <b>colònies americanes</b>.</p>
      </div>${fig("batalla", "Batalla durant la guerra de la Independència espanyola.")}</div>
      <h4>La minoria d'edat d'Isabel II</h4>
      <p><b>Isabel II</b>, filla de Ferran VII, va nàixer l'<b>octubre de 1830</b>. Quan va morir el seu pare, en <b>1833</b>, ella el va succeir, però només tenia 3 anys: <b>era una xiqueta i no podia governar</b>. Mentre era menor d'edat hi va haver dos <b class="k">regents</b>:</p>
      <div class="two">
        <div class="box"><b>Maria Cristina de Borbó</b> (1833-1840)<br>La seua mare. Va rebre el suport dels liberals i, en <b>1837</b>, es va proclamar una altra <b>constitució liberal</b>. En aquest període, Carles Maria Isidre (l'oncle d'Isabel) i els seus descendents van reclamar el tron: van ser les <b>guerres carlines</b>, que van acabar amb la derrota dels carlins.</div>
        <div class="box"><b>Baldomero Espartero</b> (fins a 1843)<br>Quan Isabel va ser declarada major d'edat amb <b>13 anys</b>, va començar a regnar.</div>
      </div>
      <p class="tip"><b>Regent:</b> persona que governa un país durant la minoria d'edat del rei o la reina.</p>
      <p>En el regnat d'Isabel II es van alternar els governs liberals:</p>
      <div class="two">
        <div class="box b-teal"><div class="split-img" style="grid-template-columns:minmax(0,1fr) 90px;margin:0"><div><b>Liberals moderats</b> (Narváez)<br>Suport de les classes <b>altes</b>. Llibertat més <b>restringida</b>. Van aprovar la <b>Constitució de 1845</b>, que afavoria la Corona i la burgesia.</div>${fig("narvaez", "Narváez")}</div></div>
        <div class="box b-nerve"><div class="split-img" style="grid-template-columns:minmax(0,1fr) 90px;margin:0"><div><b>Liberals progressistes</b> (Espartero)<br>Suport de les classes <b>mitjanes i baixes</b>. Volien <b>més llibertat</b>. Van prendre mesures per a consolidar la classe mitjana.</div>${fig("espartero", "Espartero")}</div></div>
      </div>
      <h4>L'exili d'Isabel II</h4>
      <div class="split-img"><div>
      <p>En <b>1868</b> un grup de militars es va alçar contra Isabel II i ella es va <b>exiliar</b>. En <b>1869</b> es va proclamar una nova constitució: Espanya era una <b class="k">monarquia parlamentària</b>. Com que no volien un Borbó, van elegir <b>Amadeu I de Savoia</b>, que era italià, en <b>1871</b>.</p>
      </div>${fig("flaca1", "Vinyeta de la revista <i>La Flaca</i>: <i>Una familia modelo</i>.")}</div>
      <h4>La Primera República i la Restauració</h4>
      <div class="split-img"><div>
      <p>Amadeu I va tindre molts problemes per a governar i va <b>abdicar</b> (renunciar al tron). L'<b>11 de febrer de 1873</b> es va proclamar la <b class="k">Primera República</b>: com que ja no hi havia rei, es va fer un govern sense rei. Una república és un sistema de govern en el qual no hi ha reis ni reines: el dirigeix un <b>president</b>.</p>
      <p>La Primera República va acabar en <b>1874</b> amb un <b>alçament militar</b>. Els militars van posar un nou rei, <b>Alfons XII</b>, fill d'Isabel II. Els Borbons tornaven al tron: per això aquesta època s'anomena la <b class="k">Restauració</b>.</p>
      </div>${fig("castelar", "Emilio Castelar va ser president de la Primera República.")}</div>
      <p>Alfons XII va promulgar la <b>Constitució de 1876</b>, que era <b>conservadora</b>. S'alternaven en el govern dos partits: els <b>conservadors</b>, liderats per <b>Cánovas del Castillo</b>, i els <b>liberals</b>, liderats per <b>Sagasta</b>. Aquesta constitució i aquest sistema de dos partits van continuar durant el regnat d'Alfons XIII.</p>
      <p>Quan va morir Alfons XII, en <b>1885</b>, el seu fill <b>encara no havia nascut</b>. La seua esposa, <b>Maria Cristina d'Habsburg</b>, que estava <b>embarassada</b>, va ser <b>regent</b>. El fill, <b>Alfons XIII</b>, va nàixer en 1886 i va ser <b>rei des que va nàixer</b> fins a la proclamació de la Segona República (1931).</p>
      <p class="tip">La <b>Restauració</b> va de 1874 a 1931: regnat d'Alfons XII, regència de Maria Cristina d'Habsburg i regnat d'Alfons XIII.</p>
      <p>Durant la regència, en <b>1898</b>, es van perdre les <b>últimes colònies</b> a Amèrica i Àsia: <b>Cuba, Puerto Rico i Filipines</b>, la qual cosa va provocar una crisi.</p>
      ${fig("flaca2", "Vinyeta de <i>La Flaca</i>: <i>Se colocan reyes</i>. Fa broma sobre la recerca d'un rei per a Espanya.")}`
    },
    { id: "xx", titol: "El segle XX a Espanya", pag: "54-55", html: `
      <div class="figs">${fig("alfons13", "Alfons XIII")}${fig("primo", "Primo de Rivera")}</div>
      <h4>1902-1931 · Regnat d'Alfons XIII</h4>
      <p>Alfons XIII era rei des que va nàixer, però va començar a governar ell mateix en <b>1902</b>, amb 16 anys. El país estava en crisi després de la pèrdua de les colònies. Seguint les idees del <b class="k">regeneracionisme</b>, es van fer reformes polítiques i socials, com reduir les hores de treball. Però la població estava <b>descontenta</b> i hi va haver una <b>guerra al Marroc</b> (1911-1927).</p>
      <div class="ex"><span class="ex-t">Regeneracionisme</span>Moviment ideològic que va tindre lloc a Espanya com a conseqüència de la pèrdua de les colònies en 1898. Defensava una regeneració completa del país a través d'una reforma política, social i econòmica.</div>
      <p>El general <b>Miguel Primo de Rivera</b>, un militar, va donar un <b>colp d'estat</b> en <b>1923</b> i va començar una <b class="k">dictadura</b> que va acabar amb la forma de govern que hi havia: es van suprimir les llibertats i drets democràtics. La dictadura va acabar en <b>1930</b> a causa de la <b>crisi econòmica mundial</b> (que va començar en 1929) i del malestar que ja existia.</p>
      <p class="tip"><b>Compte amb les dates:</b> el colp d'estat de Primo de Rivera és de <b>1923</b>. El <b>1929</b> és l'any de la crisi econòmica mundial, i el <b>1930</b>, el de la fi de la dictadura.</p>
      <h4>1931 · La Segona República</h4>
      <p>El <b>14 d'abril de 1931</b>, després que els partits <b>republicans</b> guanyaren les eleccions, es va proclamar la <b class="k">Segona República</b>. El rei <b>Alfons XIII es va exiliar</b>.</p>
      <p>Es va aprovar una <b>constitució democràtica</b> i es van fer reformes socials, polítiques i econòmiques (per exemple, el vot de les dones). Però va créixer la <b>tensió</b> entre els partits d'<b>esquerres</b> i els de <b>dretes</b> (liberals i conservadors).</p>
      <h4>1936-1939 · La Guerra Civil</h4>
      <p>En <b>1936</b> un grup de militars es va alçar contra el Govern de la República, per la <b>crisi econòmica</b> que hi havia i perquè <b>no estaven d'acord amb les mesures</b> que havia pres la República. Va començar la <b class="k">Guerra Civil</b>: un enfrontament entre dos bàndols del poble espanyol que va durar <b>3 anys</b> (de 1936 a 1939).</p>
      <div class="two">
        <div class="box b-nerve"><b>Bàndol republicà</b> (els republicans)<br>Camperols, obrers, intel·lectuals i burgesos d'esquerres. Va rebre ajuda de la <b>Unió Soviètica</b>.</div>
        <div class="box b-teal"><b>Bàndol revoltat</b> (també anomenat <b>bàndol nacional</b>: els nacionals)<br>Una part de l'exèrcit, la burgesia de dretes i un sector de l'Església. Va rebre ajuda d'<b>Alemanya, Itàlia i Portugal</b>.</div>
      </div>
      <p>El <b>bàndol nacional (revoltat)</b> va guanyar la guerra i va acabar amb la Segona República. El seu cap, el general <b>Francisco Franco</b>, es va convertir en dictador.</p>
      <h4>1939-1975 · La dictadura de Francisco Franco</h4>
      <p>Al principi hi va haver <b>racionament</b> d'aliments i es van reconstruir les ciutats arrasades en la guerra. Es van <b>eliminar les lleis democràtiques i les llibertats</b>, com la llibertat d'expressió, i es va perseguir tots els que estaven en contra de la dictadura.</p>
      <p>En els <b>anys seixanta</b> va créixer l'economia, va augmentar la natalitat, molta gent dels pobles va emigrar a les ciutats i Espanya es va <b>obrir al món</b> (turisme): és el <b class="k">desenvolupisme</b>. <b>Franco va morir en 1975.</b></p>`
    },
    { id: "transicio", titol: "La Transició i la democràcia", pag: "55 i full de classe", html: `
      <h4>1975-1982 · La Transició</h4>
      <p>La <b class="k">Transició</b> és el període de l'edat contemporània en què Espanya va <b>passar de la dictadura a la democràcia</b> actual. Va començar en <b>1975</b>, amb la mort de Franco, i va durar fins a <b>1982</b>, quan hi va haver eleccions.</p>
      <div class="two">
        <div class="box"><b>El rei Joan Carles I</b><br>Va ser rei des de 1975. Espanya es va convertir en una <b class="k">monarquia parlamentària</b>: el rei no governa, les lleis les fa el Parlament elegit pel poble. (Des de 2014 el rei és el seu fill, <b>Felip VI</b>.)</div>
        <div class="box b-teal"><b>El president Adolfo Suárez</b><br>Va fer una <b>labor molt important</b> per a posar d'acord tots els grups polítics i <b>reconciliar Espanya</b>. Es van legalitzar els partits polítics i en <b>1977</b> hi va haver les primeres eleccions lliures.</div>
      </div>
      <p>En <b>1978</b> es va aprovar la <b class="k">Constitució actual</b> (el 6 de desembre, per això aquest dia és festa: el Dia de la Constitució). Els presidents de la Transició van ser <b>Adolfo Suárez</b> i <b>Leopoldo Calvo Sotelo</b>.</p>
      <h4>La democràcia</h4>
      <div class="tw"><table class="t">
        <thead><tr><th>Any</th><th>Què va passar</th></tr></thead>
        <tbody>
          <tr><td><b>1982</b></td><td>Eleccions: guanya Felipe González. Acaba la Transició.</td></tr>
          <tr><td><b>1985</b></td><td>Es firma el <b>tractat d'adhesió a la Comunitat Econòmica Europea (CEE)</b>. Espanya hi entra l'1 de gener de 1986. Hui la CEE s'anomena <b>Unió Europea</b>.</td></tr>
          <tr><td><b>2002</b></td><td><b>Desapareix definitivament la pesseta</b>: la nova moneda és l'<b>euro</b>.</td></tr>
        </tbody>
      </table></div>
      <h4>Els presidents del Govern de la democràcia</h4>
      <div class="tw"><table class="t">
        <thead><tr><th>President</th><th>Partit</th><th>Anys</th></tr></thead>
        <tbody>
          <tr><td>Adolfo Suárez</td><td>UCD</td><td>1976-1981 (Transició)</td></tr>
          <tr><td>Leopoldo Calvo Sotelo</td><td>UCD</td><td>1981-1982 (Transició)</td></tr>
          <tr><td><b>Felipe González</b></td><td>PSOE</td><td>1982-1996</td></tr>
          <tr><td><b>José María Aznar</b></td><td>PP</td><td>1996-2004</td></tr>
          <tr><td><b>José Luis Rodríguez Zapatero</b></td><td>PSOE</td><td>2004-2011</td></tr>
          <tr><td><b>Mariano Rajoy</b></td><td>PP</td><td>2011-2018</td></tr>
          <tr><td><b>Pedro Sánchez</b></td><td>PSOE</td><td>des de 2018</td></tr>
        </tbody>
      </table></div>
      <p class="tip"><b>Truc per a recordar l'ordre:</b> després de la Transició, els presidents van alternant PSOE i PP: <b>González (PSOE) → Aznar (PP) → Zapatero (PSOE) → Rajoy (PP) → Sánchez (PSOE)</b>.</p>
      <p class="hint">Notícia d'actualitat: en les eleccions del 29 de novembre de 2026 va guanyar el PP d'Alberto Núñez Feijóo. Mentre no es forme el nou govern, Pedro Sánchez continua com a president en funcions.</p>`
    },
    { id: "vida", titol: "La vida a Espanya als segles XIX i XX", pag: "56-57", html: `
      <h4>L'impuls de l'economia</h4>
      <div data-widget="svg-espanya"></div>
      <p>La <b>Revolució Industrial</b> va tardar bastant a arribar a Espanya. Quan va arribar, la industrialització es va concentrar sobretot al <b class="k">País Basc</b> i a <b class="k">Catalunya</b>, i en grans <b>ciutats</b>. Els transports moderns, com el <b>ferrocarril</b>, no van arribar fins a la <b>segona meitat del segle XIX</b> (el primer de la Península va ser el Barcelona–Mataró, en 1848).</p>
      <p>Aquesta situació va millorar en els <b>anys seixanta del segle XX</b>, amb la inversió en carreteres, ponts o preses, i amb el <b>turisme</b> que va arribar a Espanya.</p>
      <h4>Les classes socials</h4>
      <div class="split-img"><div>
      <p>Les <b>classes baixes</b>, com els <b>obrers</b> i els <b>camperols</b>, patien condicions laborals molt dures i vivien en la <b>pobresa</b>. La classe obrera va demanar millors condicions laborals i més drets.</p>
      <p>Encara que la industrialització va ser lenta, la <b class="k">burgesia</b> va prosperar i es va enriquir. Es va basar en les idees liberals per a exigir més drets i es va convertir en la <b>classe social dominant</b>.</p>
      </div>${fig("pobles", "Quadre de l'inici de l'edat contemporània a Espanya: gent del poble.")}</div>
      ${fig("obrers", "Obrers d'una fàbrica.")}
      <div class="split-img"><div>
      <p>La majoria de la població era <b class="k">analfabeta</b>. Al segle XIX i principi del XX, només una <b>minoria</b> gaudia de la <b>vida cultural</b>.</p>
      <p>Actualment, l'educació és <b>obligatòria i gratuïta</b>, i moltes més persones tenen accés a la vida cultural.</p>
      </div>${fig("liceu", "Burgesos a l'eixida del teatre del Liceu, a Barcelona.")}</div>`
    },
    { id: "vot", titol: "El dret al vot", pag: "58-59", html: `
      <div class="split-img"><div>
      <p>Hui, en molts països, totes les persones majors d'edat poden votar, però no sempre ha sigut així. El <b class="k">moviment sufragista</b> reivindicava el vot femení. Es va iniciar als <b>Estats Units</b> i es va estendre per la resta del món a la fi del segle XIX.</p>
      </div>${fig("sufragi", "Seu del moviment sufragista a Ohio (Estats Units), 1912.")}</div>
      <div class="tw"><table class="t">
        <thead><tr><th>Any</th><th>Qui</th><th>Què va passar</th></tr></thead>
        <tbody>
          <tr><td><b>1673</b></td><td>François Poullain</td><td>Aquest francés va escriure <i>De la igualtat dels dos sexes</i>, un tractat sobre la igualtat.</td></tr>
          <tr><td><b>1789</b></td><td>Revolució Francesa</td><td>Es publica la <i>Declaració dels drets de l'home i del ciutadà</i>.</td></tr>
          <tr><td><b>1791</b></td><td>Olympe de Gouges</td><td>Va escriure la <i>Declaració dels drets de la dona i de la ciutadana</i> per a reclamar els mateixos drets que tenien els homes.</td></tr>
          <tr><td><b>1893</b></td><td>Nova Zelanda</td><td>És el primer país que va reconéixer el dret al sufragi femení.</td></tr>
        </tbody>
      </table></div>
      <div class="figs">${fig("gouges", "Olympe de Gouges")}${fig("egalite", "<i>De l'égalité des deux sexes</i>, de Poullain")}</div>
      <h4>El vot femení durant la Segona República espanyola</h4>
      <p>En les eleccions generals del <b>19 de novembre de 1933</b>, les dones espanyoles van <b>votar per primera vegada</b>. Abans, en les Corts de la República, hi va haver un gran debat entre dues diputades:</p>
      <div class="two">
        <div class="box"><b>Victoria Kent</b> (volia ajornar-lo)<p class="quote" style="margin:6px 0 0">«Crec que el vot femení ha d'ajornar-se, ho diu una dona que, en el moment crític de dir-ho, renuncia a un ideal.»</p></div>
        <div class="box b-teal"><b>Clara Campoamor</b> (a favor)<p class="quote" style="margin:6px 0 0">«Considere que seria un profund error polític deixar la dona al marge d'aquest dret.»</p></div>
      </div>
      <p>Finalment, es va aprovar el vot de les dones (1931) i van poder votar en les eleccions de 1933.</p>`
    },
    { id: "fonts", titol: "Les fonts històriques", pag: "60", html: `
      <p>Les persones que estudien la <b>història</b> busquen informació en les <b class="k">fonts històriques</b>: objectes, documents, testimoniatges o representacions. Després interpreten i contrasten la informació, perquè el treball dels <b>historiadors</b> és comprendre el que va ocórrer en el passat.</p>
      <div class="tw"><table class="t">
        <thead><tr><th>Material</th><th>Oral</th><th>Escrita</th><th>Iconogràfica</th><th>Cartogràfica</th></tr></thead>
        <tbody><tr><td>Escultures, edificis, eines, joies…</td><td>Cançons, testimoniatges, contes…</td><td>Cartes, diaris, llibres, lleis…</td><td>Quadres, fotografies, dibuixos…</td><td>Mapes</td></tr></tbody>
      </table></div>
      <div class="two">
        <div class="box b-teal"><b>Fonts primàries</b><br>Es van elaborar en l'<b>època</b> en què van ocórrer els fets. Ex.: una carta escrita per Ferran VII.</div>
        <div class="box"><b>Fonts secundàries</b><br>Són el que s'ha dit <b>després</b> sobre un fet, a partir de les fonts primàries. Ex.: un llibre d'història actual.</div>
      </div>
      <p class="tip">Si una historiadora del futur volguera conéixer la teua vida, quines fonts primàries podria consultar? Fotos, el teu quadern, missatges, vídeos…</p>`
    },
    { id: "art19", titol: "L'art al segle XIX", pag: "61", html: `
      <p>L'art també és una <b>font històrica</b>: reflecteix l'<b>època</b> en la qual es desenvolupa i ens mostra la cultura d'una societat. Per això és important conservar el <b class="k">patrimoni cultural</b>.</p>
      <p>Al segle XIX, l'<b>alta burgesia</b> demanava un tipus d'art amb el qual es poguera identificar i es va convertir en <b>protagonista</b>, ja que encarregava i pagava obres.</p>
      <div class="tw"><table class="t">
        <thead><tr><th>Estil</th><th>Com és</th><th>Artistes</th></tr></thead>
        <tbody>
          <tr><td><b>Neoclassicisme</b></td><td>Reprén l'art grec i romà.</td><td>Edificis amb columnes</td></tr>
          <tr><td><b>Romanticisme</b></td><td>Reflecteix les revolucions, la burgesia i les tradicions populars.</td><td>Goya</td></tr>
          <tr><td><b>Realisme</b></td><td>S'interessa per la vida a les ciutats, sobretot en els ambients més durs.</td><td></td></tr>
          <tr><td><b>Impressionisme</b></td><td>Estudia la influència de la llum en els paisatges i edificis.</td><td>Sorolla</td></tr>
          <tr><td><b>Postimpressionisme</b></td><td>Reflecteix la realitat de manera més distorsionada.</td><td>Van Gogh, Cézanne, Gauguin</td></tr>
          <tr><td><b>Modernisme</b></td><td>S'inspira en la naturalesa.</td><td>Gaudí</td></tr>
        </tbody>
      </table></div>
      <div class="figs">${fig("romant", "Romanticisme: <i>El 3 de maig</i>, de Goya.")}${fig("realisme", "Realisme")}${fig("impress", "Impressionisme")}${fig("cezanne", "Postimpressionisme: Cézanne")}${fig("vangogh", "Postimpressionisme: Van Gogh")}${fig("gauguin", "Postimpressionisme: Gauguin")}</div>`
    },
    { id: "avantguardes", titol: "L'art al segle XX: les avantguardes", pag: "62", html: `
      <div class="split-img"><div>
      <p>Al segle XX van aparéixer dues tècniques noves: la <b>fotografia</b> i el <b>cinema</b>. Amb aquestes es va produir un <b>canvi en el concepte d'art</b>. Els artistes ja no volien reproduir la realitat exactament, perquè la fotografia ja la representa, sinó que buscaven l'<b>abstracte</b> i la <b>llibertat</b> d'expressió.</p>
      <p>Anar a l'<b class="k">avantguarda</b> vol dir estar en el punt més avançat. Per això aquests estils s'anomenen <i>avantguardes</i>.</p>
      </div>${fig("expo1900", "L'art d'avantguarda va començar en l'Exposició Universal de París de 1900.")}</div>
      <div class="tw"><table class="t">
        <thead><tr><th>Avantguarda</th><th>Característica</th><th>Exemple</th></tr></thead>
        <tbody>
          <tr><td><b>Fauvisme</b></td><td>El més important és el color.</td><td><i>La dansa</i>, de Henri Matisse</td></tr>
          <tr><td><b>Cubisme</b></td><td>Utilitza dibuixos geomètrics.</td><td><i>La finestra oberta</i>, de Juan Gris</td></tr>
          <tr><td><b>Expressionisme</b></td><td>Reflecteix els estats d'ànim.</td><td><i>Nit de primavera</i>, d'Edvard Munch</td></tr>
          <tr><td><b>Futurisme</b></td><td>Representa els avanços tècnics.</td><td><i>Dinamisme d'un automòbil</i>, de Luigi Russolo</td></tr>
          <tr><td><b>Dadaisme</b></td><td>Es fonamenta en l'absurd.</td><td><i>Amenaça sobre el prat verd</i>, de Hannah Höch</td></tr>
          <tr><td><b>Surrealisme</b></td><td>S'inspira en els somnis.</td><td><i>L'enigma sense fi</i>, de Salvador Dalí</td></tr>
          <tr><td><b>Art abstracte</b></td><td>No representa objectes recognoscibles.</td><td><i>Groc, roig i blau</i>, de Kandinsky</td></tr>
          <tr><td><b>Hiperrealisme</b></td><td>És com una foto.</td><td><i>Lavabo i espill</i>, d'Antonio López</td></tr>
        </tbody>
      </table></div>
      <div class="figs">${fig("matisse", "Fauvisme: Matisse")}${fig("gris", "Cubisme: Juan Gris")}${fig("munch", "Expressionisme: Munch")}${fig("russolo", "Futurisme: Russolo")}${fig("kandinsky_grb", "Art abstracte: Kandinsky")}</div>
      <p class="tip">Les obres de Dalí, Hannah Höch, Antonio López i Picasso les pots veure al llibre (pàgines 62 i 63).</p>`
    },
    { id: "plata", titol: "L'edat de plata i la cultura des de 1936", pag: "63", html: `
      <div class="split-img"><div>
      <p>A Espanya, entre finals del segle XIX i la Guerra Civil, hi va haver un gran desenvolupament cultural, tecnològic, industrial i educatiu: és l'<b class="k">edat de plata</b>.</p>
      <p>En <b>1910</b> es va permetre que <b>homes i dones</b> pogueren llicenciar-se i fer classes en la <b>universitat</b>. La <b>Residència de Senyoretes</b> i la <b>Residència d'Estudiants</b> completaven la formació de la universitat, i en aquestes convivien intel·lectuals i artistes.</p>
      </div>${fig("resid", "La Residència d'Estudiants, a Madrid.")}</div>
      <div class="two">
        <div class="box"><b>Escriptors</b><br>Pío Baroja, Ramón María del Valle-Inclán, Concha Espina</div>
        <div class="box"><b>Pensadors i polítics</b><br>José Ortega y Gasset (pensador); Manuel Azaña i Clara Campoamor (polítics)</div>
      </div>
      <h4>La cultura a partir de 1936</h4>
      <p>En <b>1937</b>, Pablo Picasso va pintar el <b><i>Guernica</i></b>, un quadre sobre el bombardeig d'aquesta població durant la Guerra Civil.</p>
      <div class="trio">
        <div class="trio-i"><span class="trio-t">Van morir</span><span>Federico García Lorca, Miguel Hernández</span></div>
        <div class="trio-i"><span class="trio-t">Es van exiliar</span><span>Pablo Picasso, Elena Fortún</span></div>
        <div class="trio-i"><span class="trio-t">Es van quedar</span><span>Carmen Laforet, Camilo José Cela (van reflectir la vida d'aquella època)</span></div>
      </div>`
    },
    { id: "kandinsky", titol: "Amplia l'horitzó: art abstracte", pag: "69", html: `
      <p>El primer pintor abstracte va ser <b>Kandinsky</b>. Per a ell eren molt importants les línies senzilles, el color i la música. Relacionava cada color amb una sensació i un so:</p>
      <div class="split-img"><div class="tw"><table class="t" style="min-width:0">
        <thead><tr><th>Color</th><th>Sensació</th><th>So</th></tr></thead>
        <tbody>
          <tr><td><b style="color:#C0392B">roig</b></td><td>força</td><td>trompeta</td></tr>
          <tr><td><b style="color:#2F6FD0">blau</b></td><td>timidesa</td><td>flauta</td></tr>
          <tr><td><b style="color:#3F8F3A">verd</b></td><td>tranquil·litat</td><td>violí</td></tr>
          <tr><td><b>blanc</b></td><td>fred</td><td>sense so, una pausa</td></tr>
        </tbody>
      </table></div>${fig("kandinsky8", "<i>Composició VIII</i>, de Kandinsky.")}</div>
      <div class="taller"><span class="ex-t">Taller a casa</span>Tria una cançó i escolta-la mentre pintes un quadre seguint l'esquema de colors de Kandinsky. Quin significat i quin so té cada color per a tu?</div>`
    }
  ],

  /* ---------------- LÍNIA DEL TEMPS ---------------- */
  timeline: {
    start: 1760, end: 2026, px: 9,
    salts: [["Revolució Francesa", 1765], ["Segle XIX a Espanya", 1800], ["Segle XX a Espanya", 1895], ["Guerra Civil i Franco", 1925], ["Transició i democràcia", 1965]],
    rows: [
      { titol: "Al món", items: [
        { a: 1769, t: "Màquina de vapor", c: "sun", img: "teler", imgCap: "Teler de vapor.", d: "James Watt inventa la màquina de vapor. Comença la <b>Revolució Industrial</b> a Anglaterra." },
        { a: 1789, t: "Revolució Francesa", c: "nerve", img: "bastilla", imgCap: "Presa de la Bastilla.", d: "El poble francés destrona Lluís XVI. Comença l'<b>edat contemporània</b>. Es publica la <i>Declaració dels drets de l'home i del ciutadà</i>." },
        { a: 1791, t: "Olympe de Gouges", c: "teal", img: "gouges", imgCap: "Olympe de Gouges.", d: "Escriu la <i>Declaració dels drets de la dona i de la ciutadana</i>." },
        { a: 1893, t: "Nova Zelanda: vot femení", c: "teal", d: "És el primer país que reconeix el dret al sufragi femení." },
        { a: 1900, t: "Exposició de París", c: "sun", img: "expo1900", imgCap: "Exposició Universal de París.", d: "A l'Exposició Universal de París comença l'art d'<b>avantguarda</b>." },
        { a: 1914, b: 1918, t: "1a Guerra Mundial", c: "nerve", img: "bombes", imgCap: "Fàbrica de bombes.", d: "La <b>Primera Guerra Mundial</b>." },
        { a: 1929, t: "Crisi econòmica mundial", c: "sun", d: "Una gran crisi econòmica mundial. A Espanya contribueix a la fi de la dictadura de Primo de Rivera." },
        { a: 1939, b: 1945, t: "2a Guerra Mundial", c: "nerve", d: "La <b>Segona Guerra Mundial</b>. Entre les dues guerres hi ha el període d'entreguerres." },
        { a: 1945, t: "Es crea l'ONU", c: "teal", d: "Al final de la Segona Guerra Mundial es crea l'<b>ONU</b> per a mantindre la pau entre els països." },
        { a: 1947, b: 1990, t: "El món dividit en dos blocs", c: "ink", d: "El món es divideix en el bloc <b>comunista</b> i el bloc <b>capitalista</b> fins a 1990. Després, el món es globalitza." }
      ] },
      { titol: "Governs d'Espanya", items: [
        { a: 1808, b: 1814, t: "Guerra de la Independència", c: "nerve", img: "batalla", imgCap: "Batalla de la guerra de la Independència.", d: "Els espanyols lluiten contra les tropes de Napoleó. En 1812 s'aprova la primera constitució, que és liberal." },
        { a: 1814, b: 1833, t: "Ferran VII", c: "ink", d: "Rei <b>absolutista</b>: suprimeix la Constitució de 1812. S'independitzen moltes colònies americanes." },
        { a: 1833, b: 1840, t: "Regència de Maria Cristina", c: "sun", d: "La mare d'Isabel II governa mentre ella és menor d'edat. Rep el suport dels liberals. Constitució de 1837 i guerres carlines." },
        { a: 1840, b: 1843, t: "Espartero", c: "sun", img: "espartero", imgCap: "Espartero.", d: "Regència de Baldomero Espartero, fins que Isabel II és declarada major d'edat amb 13 anys." },
        { a: 1843, b: 1868, t: "Isabel II", c: "teal", img: "narvaez", imgCap: "Narváez, líder dels moderats.", d: "S'alternen els governs dels <b>liberals moderats</b> (Narváez, Constitució de 1845) i els <b>progressistes</b> (Espartero). En 1868 un alçament militar l'obliga a exiliar-se." },
        { a: 1868, b: 1871, t: "Nova constitució", c: "ink", img: "flaca1", imgCap: "Una familia modelo (La Flaca).", d: "Exili d'Isabel II. La <b>Constitució de 1869</b> diu que Espanya és una monarquia parlamentària. Busquen un rei que no siga Borbó." },
        { a: 1871, b: 1873, t: "Amadeu I", c: "teal", img: "flaca2", imgCap: "Se colocan reyes (La Flaca).", d: "Amadeu I de Savoia, un rei italià. Té molts problemes per a governar i renuncia al tron." },
        { a: 1873, b: 1874, t: "Primera República", c: "nerve", img: "castelar", imgCap: "Emilio Castelar.", d: "Govern sense reis ni reines, dirigit per un president. Acaba en 1874 amb un alçament militar." },
        { a: 1874, b: 1885, t: "Restauració: Alfons XII", c: "teal", d: "El fill d'Isabel II torna el tron als Borbons. Constitució de 1876 (conservadora). S'alternen conservadors (Cánovas) i liberals (Sagasta)." },
        { a: 1885, b: 1902, t: "Regència de Maria Cristina d'Habsburg", c: "sun", d: "La vídua d'Alfons XII governa com a regent. En 1898 es perden Cuba, Puerto Rico i Filipines." },
        { a: 1902, b: 1931, t: "Alfons XIII", c: "teal", img: "alfons13", imgCap: "Alfons XIII.", d: "Reformes del <b>regeneracionisme</b>, descontentament i guerra al Marroc (1911-1927). En 1931 s'exilia." },
        { a: 1923, b: 1930, t: "Dictadura de Primo de Rivera", c: "ink", img: "primo", imgCap: "Primo de Rivera.", d: "Colp d'estat en 1923. Se suprimeixen les llibertats. Acaba en 1930 per la crisi econòmica i el malestar." },
        { a: 1931, b: 1936, t: "Segona República", c: "nerve", d: "Constitució democràtica i reformes socials, polítiques i econòmiques. Creix la tensió entre esquerres i dretes." },
        { a: 1936, b: 1939, t: "Guerra Civil", c: "nerve", d: "Un colp d'estat inicia la guerra entre el bàndol <b>republicà</b> i el bàndol <b>revoltat</b>. Guanya el bàndol revoltat." },
        { a: 1939, b: 1975, t: "Dictadura de Franco", c: "ink", d: "Racionament, persecució i sense llibertats. En els anys 60, desenvolupisme: creix l'economia i molta gent emigra a les ciutats." },
        { a: 1975, b: 1982, t: "Transició", c: "sun", d: "Pas de la dictadura a la democràcia. Rei Joan Carles I (monarquia parlamentària). Adolfo Suárez posa d'acord els partits. Constitució de 1978. Presidents: Suárez i Calvo Sotelo. Acaba amb les eleccions de 1982." },
        { a: 1982, b: 2026, t: "Democràcia →", c: "teal", d: "Democràcia i monarquia parlamentària. Presidents: Felipe González, José María Aznar, José Luis Rodríguez Zapatero, Mariano Rajoy i Pedro Sánchez." }
      ] },
      { titol: "Presidents de la democràcia", items: [
        { a: 1976, b: 1981, t: "Suárez", c: "sun", d: "<b>Adolfo Suárez</b> (UCD). President de la Transició: va posar d'acord tots els grups polítics." },
        { a: 1981, b: 1982, t: "Calvo Sotelo", c: "sun", d: "<b>Leopoldo Calvo Sotelo</b> (UCD). Segon president de la Transició." },
        { a: 1982, b: 1996, t: "Felipe González (PSOE)", c: "nerve", d: "<b>Felipe González</b> (PSOE). En 1985 firma l'entrada d'Espanya a la CEE." },
        { a: 1996, b: 2004, t: "Aznar (PP)", c: "teal", d: "<b>José María Aznar</b> (PP). En 2002 desapareix la pesseta i arriba l'euro." },
        { a: 2004, b: 2011, t: "Zapatero (PSOE)", c: "nerve", d: "<b>José Luis Rodríguez Zapatero</b> (PSOE)." },
        { a: 2011, b: 2018, t: "Rajoy (PP)", c: "teal", d: "<b>Mariano Rajoy</b> (PP)." },
        { a: 2018, b: 2026, t: "Sánchez (PSOE)", c: "nerve", d: "<b>Pedro Sánchez</b> (PSOE), des de 2018. En les eleccions del 29 de novembre de 2026 guanya el PP d'Alberto Núñez Feijóo; Sánchez continua en funcions fins al nou govern." }
      ] },
      { titol: "Fets a Espanya", items: [
        { a: 1812, t: "Constitució de 1812", c: "teal", d: "Primera constitució d'Espanya, redactada a <b>Cadis</b> i coneguda com <b>«la Pepa»</b>. És <b>liberal</b>: defensa les llibertats civils i econòmiques." },
        { a: 1814, t: "Torna Ferran VII", c: "ink", d: "Els espanyols guanyen la guerra. Ferran VII torna al tron, suspén la Constitució i governa com a rei absolutista." },
        { a: 1830, t: "Naix Isabel II", c: "sun", d: "L'octubre de 1830 naix Isabel II, filla de Ferran VII. En 1833 hereta el tron, però és una xiqueta i governen els regents." },
        { a: 1833, b: 1840, t: "1a guerra carlina", c: "nerve", d: "Carles Maria Isidre, l'oncle d'Isabel II, reclama el tron. Els carlins són derrotats." },
        { a: 1837, t: "Constitució de 1837", c: "teal", d: "Constitució liberal, durant la regència de Maria Cristina de Borbó." },
        { a: 1845, t: "Constitució de 1845", c: "teal", d: "Dels liberals moderats. Afavoreix la Corona i la burgesia." },
        { a: 1848, t: "Primer ferrocarril", c: "sun", d: "La primera línia de tren de la Península: Barcelona–Mataró. El ferrocarril s'estén en la segona meitat del segle XIX." },
        { a: 1869, t: "Constitució de 1869", c: "teal", d: "Espanya és una monarquia parlamentària." },
        { a: 1873, t: "11-2-1873: República", c: "nerve", d: "L'11 de febrer de 1873 abdica Amadeu I. Com que no hi ha rei, es proclama la Primera República." },
        { a: 1876, t: "Constitució de 1876", c: "teal", d: "Conservadora, d'Alfons XII. Continua vigent durant el regnat d'Alfons XIII." },
        { a: 1886, t: "Naix Alfons XIII", c: "sun", d: "Alfons XII havia mort en 1885 i la reina Maria Cristina estava embarassada. Alfons XIII és rei des que naix." },
        { a: 1898, t: "Pèrdua de les colònies", c: "nerve", d: "Es perden Cuba, Puerto Rico i Filipines. Crisi i naixement del regeneracionisme." },
        { a: 1910, t: "Dones a la universitat", c: "sun", img: "resid", imgCap: "Residència d'Estudiants.", d: "Homes i dones poden llicenciar-se i fer classes a la universitat. És l'<b>edat de plata</b>." },
        { a: 1931, t: "14-4-1931: Segona República", c: "teal", d: "El 14 d'abril de 1931, després que els republicans guanyen les eleccions, es proclama la Segona República i Alfons XIII s'exilia. Constitució democràtica i vot de les dones." },
        { a: 1933, t: "Primer vot de les dones", c: "sun", d: "El 19 de novembre de 1933 les dones espanyoles voten per primera vegada." },
        { a: 1937, t: "Guernica", c: "ink", d: "Picasso pinta el <i>Guernica</i> durant la Guerra Civil." },
        { a: 1960, b: 1973, t: "Desenvolupisme i turisme", c: "sun", d: "Creix l'economia, s'inverteix en carreteres, ponts i preses i arriben molts turistes." },
        { a: 1975, t: "Mor Franco", c: "ink", d: "Mor el dictador Francisco Franco. Joan Carles I és rei i comença la Transició." },
        { a: 1978, t: "Constitució actual", c: "teal", d: "La Constitució de 1978, la que tenim ara. Es va aprovar el 6 de desembre." },
        { a: 1985, t: "Tractat de la CEE", c: "sun", d: "Espanya firma el tractat d'adhesió a la Comunitat Econòmica Europea (hui, Unió Europea). Hi entra l'1 de gener de 1986." },
        { a: 2002, t: "Adéu a la pesseta", c: "sun", d: "Desapareix definitivament la pesseta. La moneda passa a ser l'euro." }
      ] }
    ],
    claus: [["1769", "Màquina de vapor (James Watt)"], ["1789", "Revolució Francesa: comença l'edat contemporània"], ["1808-1814", "Guerra de la Independència"], ["1812", "La Pepa: primera constitució (Cadis)"], ["1814", "Torna Ferran VII, absolutista"], ["1830", "Naix Isabel II"], ["1868", "Exili d'Isabel II"], ["11-2-1873", "Primera República"], ["1874", "Restauració (Alfons XII)"], ["1898", "Pèrdua de les últimes colònies"], ["1914-1918", "Primera Guerra Mundial"], ["1923", "Dictadura de Primo de Rivera"], ["14-4-1931", "Segona República"], ["1933", "Primer vot de les dones a Espanya"], ["1936-1939", "Guerra Civil"], ["1939-1945", "Segona Guerra Mundial"], ["1939-1975", "Dictadura de Franco"], ["1975", "Mort de Franco: comença la Transició"], ["1978", "Constitució actual"], ["1982", "Eleccions: acaba la Transició"], ["1985", "Tractat d'adhesió a la CEE"], ["2002", "Desapareix la pesseta: arriba l'euro"]]
  },

  /* ---------------- EXERCICIS ---------------- */
  blocs: [
    { titol: "⭐ Per a l'examen: Espanya de 1808 a hui", ex: ["g-dates", "g-dates2", "g-pepa", "g-regents", "g-ordena-tot", "g-transicio", "g-presidents", "g-partits", "g-vf-full"] },
    { titol: "Els canvis de l'edat contemporània", ex: ["g-intro", "g-canvis", "g-industrial", "g-classes", "g-imatges"] },
    { titol: "El segle XIX a Espanya", ex: ["g-xix", "g-liberals", "g-personatges", "g-constitucions"] },
    { titol: "El segle XX a Espanya", ex: ["g-regen", "g-xx", "g-bandols", "g-dictadures"] },
    { titol: "La vida i el dret al vot", ex: ["g-mapa-esp", "g-vida", "g-vot"] },
    { titol: "Les fonts històriques i l'art", ex: ["g-fonts", "g-primaries", "g-estils19", "g-quadres", "g-avant", "g-artistes"] },
    { titol: "Repassem tot", ex: ["g-mapa", "g-vf"] }
  ],
  exercicis: {
    "g-dates": { tipus: "parelles", titol: "Les dates de l'examen (1)",
      enunciat: "Uneix cada data amb el que va passar.",
      parelles: [["1769", "Màquina de vapor: comença la Revolució Industrial"], ["1789", "Revolució Francesa: comença l'edat contemporània"], ["1808-1814", "Guerra de la Independència"], ["1812", "La Pepa, la primera constitució"], ["Octubre de 1830", "Naix Isabel II"], ["11 de febrer de 1873", "Primera República"], ["1874", "Alçament militar: Alfons XII és rei"]] },
    "g-dates2": { tipus: "parelles", titol: "Les dates de l'examen (2)",
      enunciat: "Uneix cada data amb el que va passar.",
      parelles: [["1923", "Colp d'estat de Primo de Rivera"], ["14 d'abril de 1931", "Segona República"], ["1936-1939", "Guerra Civil"], ["1975", "Mor Franco"], ["1978", "Constitució actual"], ["1985", "Tractat d'adhesió a la CEE"], ["2002", "Desapareix la pesseta"]] },
    "g-pepa": { tipus: "completa", titol: "La guerra de la Independència i la Pepa",
      enunciat: "Toca un buit i després la paraula que hi va.",
      html: `<p>La guerra de la Independència va ser un conflicte entre Espanya i [[França]] que va durar de [[1808]] a 1814. Els espanyols van lluitar per a alliberar-se del líder francés [[Napoleó]] Bonaparte, que volia conquistar Espanya. El rei [[Ferran VII]] va estar empresonat.</p>
             <p>Enmig de la guerra, en 1812, a la ciutat de [[Cadis]], es va redactar la primera [[constitució]] d'Espanya, coneguda com «la [[Pepa]]». Era [[liberal]]: defensava les llibertats del poble.</p>
             <p>Els espanyols van [[guanyar]] la guerra. Quan Ferran VII va tornar al tron, va suspendre la Constitució i va fer una monarquia [[absolutista]].</p>`,
      extra: ["Anglaterra", "perdre", "València", "Isabel II"] },
    "g-regents": { tipus: "parelles", titol: "Reis, reines i regents",
      enunciat: "Uneix cada persona amb el que li correspon.",
      parelles: [["Maria Cristina de Borbó", "Mare d'Isabel II i primera regent"], ["Baldomero Espartero", "General i segon regent d'Isabel II"], ["Isabel II", "Filla de Ferran VII; va nàixer en 1830"], ["Amadeu I de Savoia", "Rei italià; en abdicar va vindre la Primera República"], ["Alfons XII", "Fill d'Isabel II; rei després de l'alçament de 1874"], ["Maria Cristina d'Habsburg", "Regent embarassada quan va morir Alfons XII"], ["Alfons XIII", "Rei des que va nàixer fins a 1931"], ["Joan Carles I", "Rei de la Transició"]] },
    "g-ordena-tot": { tipus: "ordena", titol: "De la Revolució Francesa a hui",
      enunciat: "Toca les etapes en l'ordre en què van passar.",
      items: ["Revolució Francesa (1789)", "Guerra de la Independència i la Pepa", "Ferran VII, rei absolutista", "Isabel II i els seus regents", "Amadeu I de Savoia", "Primera República (1873)", "Restauració: Alfons XII", "Alfons XIII i la dictadura de Primo de Rivera", "Segona República (1931)", "Guerra Civil (1936-1939)", "Dictadura de Franco", "Transició (1975-1982)", "Entrada a la CEE i arribada de l'euro"] },
    "g-transicio": { tipus: "completa", titol: "La Transició",
      enunciat: "Completa el text sobre la Transició.",
      html: `<p>La Transició és el període en què Espanya va passar de la [[dictadura]] a la [[democràcia]]. Va començar en [[1975]], quan va morir Franco, i va durar fins a [[1982]], quan hi va haver eleccions.</p>
             <p>En [[1978]] es va aprovar la Constitució actual. Espanya va ser una monarquia [[parlamentària]] amb el rei [[Joan Carles I]].</p>
             <p>El president [[Adolfo Suárez]] va fer una gran labor per a posar d'acord tots els grups polítics. L'altre president de la Transició va ser [[Calvo Sotelo]].</p>
             <p>En [[1985]] Espanya va firmar el tractat d'adhesió a la CEE i en [[2002]] va desaparéixer la pesseta.</p>`,
      extra: ["1939", "absoluta", "Alfons XIII", "Felipe González"] },
    "g-presidents": { tipus: "ordena", titol: "Els presidents de la democràcia",
      enunciat: "Toca els presidents del Govern en ordre, del primer a l'actual.",
      items: ["Adolfo Suárez", "Leopoldo Calvo Sotelo", "Felipe González", "José María Aznar", "José Luis Rodríguez Zapatero", "Mariano Rajoy", "Pedro Sánchez"] },
    "g-partits": { tipus: "classifica", titol: "De quin partit era?",
      enunciat: "Classifica cada president segons el seu partit.",
      grups: ["UCD (Transició)", "PSOE", "PP"],
      items: [["Adolfo Suárez", 0], ["Leopoldo Calvo Sotelo", 0], ["Felipe González", 1], ["José Luis Rodríguez Zapatero", 1], ["Pedro Sánchez", 1], ["José María Aznar", 2], ["Mariano Rajoy", 2]] },
    "g-vf-full": { tipus: "vf", titol: "Vertader o fals? (preguntes del full)",
      enunciat: "Decideix si cada frase és vertadera o falsa.",
      items: [
        ["La Revolució Francesa va representar la fi de l'antic règim.", true, "I l'inici de l'edat contemporània."],
        ["La màquina de vapor es va inventar a França en 1789.", false, "Es va inventar a Anglaterra en 1769 (James Watt)."],
        ["La Pepa es va redactar a Cadis en 1812.", true, "Va ser la primera constitució d'Espanya."],
        ["Els francesos van guanyar la guerra de la Independència.", false, "La van guanyar els espanyols."],
        ["Quan Ferran VII va tornar, va defensar la Constitució de 1812.", false, "La va suspendre i va governar com a rei absolutista."],
        ["Isabel II no podia governar perquè era una xiqueta.", true, "Per això hi va haver regents: Maria Cristina de Borbó i Espartero."],
        ["Durant el regnat d'Isabel II s'alternaven liberals moderats i liberals progressistes.", true, ""],
        ["Amadeu I era un Borbó.", false, "Era italià, de la casa de Savoia. No volien un Borbó."],
        ["La Primera República es va proclamar l'11 de febrer de 1873, quan va abdicar Amadeu I.", true, ""],
        ["La Primera República va acabar amb un alçament militar que va posar Alfons XII.", true, "En 1874. Alfons XII era fill d'Isabel II."],
        ["Alfons XIII va ser rei des que va nàixer.", true, "Son pare, Alfons XII, va morir abans que ell nasquera."],
        ["El colp d'estat de Primo de Rivera va ser en 1931.", false, "Va ser en 1923. En 1931 es va proclamar la Segona República."],
        ["La Segona República es va proclamar el 14 d'abril de 1931.", true, "I Alfons XIII es va exiliar."],
        ["La Guerra Civil va durar 3 anys i la va guanyar el bàndol nacional.", true, "De 1936 a 1939."],
        ["En els anys 60 l'economia espanyola va créixer i Espanya es va obrir al món.", true, "És el desenvolupisme."],
        ["La Transició va durar de 1975 a 1982.", true, ""],
        ["La pesseta va desaparéixer en 1985.", false, "Va desaparéixer en 2002. En 1985 es va firmar l'entrada a la CEE."],
        ["Felipe González i Pedro Sánchez són del PSOE.", true, "Zapatero també. Aznar i Rajoy són del PP."]
      ] },
    "g-intro": { tipus: "completa", titol: "Com és l'edat contemporània?",
      enunciat: "Toca un buit i després la paraula que hi va.",
      html: `<p>L'edat contemporània va començar amb la [[Revolució Francesa]] en [[1789]]. El poble francés va destronar el rei Lluís XVI, que governava amb una [[monarquia absoluta]].</p>
             <p>Entre 1914 i 1945 es van viure les dues [[guerres mundials]]. Al final, es va crear l'[[ONU]] per a mantindre la pau.</p>
             <p>Després, el món es va dividir en el bloc [[comunista|b]] i el bloc [[capitalista|b]] fins a [[1990]].</p>`,
      extra: ["1492", "república", "Revolució Industrial"] },
    "g-canvis": { tipus: "classifica", titol: "Quin tipus de canvi és?",
      enunciat: "Classifica cada fet segons el tipus de canvi.",
      grups: ["Polític", "Econòmic", "Social", "Tècnic i científic"],
      items: [["La Revolució Francesa", 0], ["La creació de l'ONU", 0], ["Les dues guerres mundials", 0], ["La màquina de vapor i les fàbriques", 1], ["Els burgesos s'enriqueixen", 1], ["L'aparició de les classes socials", 2], ["El moviment obrer i les vagues", 2], ["La lluita pel sufragi", 2], ["Les vacunes", 3], ["El tractor i les noves màquines agrícoles", 3]] },
    "g-industrial": { tipus: "completa", titol: "La Revolució Industrial",
      enunciat: "Toca un buit i després la paraula que hi va.",
      html: `<p>En [[1769]], [[James Watt]] va inventar la màquina de vapor. Amb aquesta es va iniciar la Revolució Industrial a [[Anglaterra]].</p>
             <p>La màquina de vapor funcionava amb [[carbó]], que calfava calderes d'aigua. El [[vapor]] generava moviment.</p>
             <p>Aparells com la [[locomotora]] o el teler van fer que els treballadors passaren de produir de manera [[artesanal]] a treballar en [[fàbriques]]. Els propietaris, sovint [[burgesos]], es van enriquir.</p>`,
      extra: ["França", "petroli", "camperols"] },
    "g-classes": { tipus: "classifica", titol: "Les classes socials del segle XIX",
      enunciat: "A quina classe social pertany cada persona?",
      grups: ["Classe alta", "Classe mitjana", "Classe baixa"],
      items: [["Un gran burgés propietari de fàbriques", 0], ["Un banquer molt ric", 0], ["Un comerciant amb una botiga", 1], ["Un metge o un advocat", 1], ["Un obrer d'una fàbrica", 2], ["Un camperol", 2], ["Un xiquet que treballa en una fàbrica", 2]] },
    "g-imatges": { tipus: "opcio", titol: "Llig les imatges",
      enunciat: "Observa cada imatge i tria la resposta correcta.",
      items: [
        ["lluis16", "Qui és?", ["Ferran VII", "Lluís XVI", "Alfons XIII"], 1, "Lluís XVI, el rei absolut destronat en la Revolució Francesa."],
        ["bastilla", "Quin fet representa?", ["La presa de la Bastilla", "La Guerra Civil", "La guerra del Marroc"], 0, "Va ser l'inici de la Revolució Francesa, en 1789."],
        ["teler", "Què és?", ["Una locomotora", "Un tractor", "Un teler de vapor"], 2, "Va permetre mecanitzar la producció de teixits."],
        ["xiquets", "Què mostra aquesta foto?", ["Una escola", "Treball infantil en una fàbrica", "Una vaga"], 1, "En el segle XIX molts xiquets de classe baixa treballaven."],
        ["liceu", "Quina classe social hi apareix?", ["La burgesia", "Els obrers", "Els camperols"], 0, "Els burgesos eren una minoria que gaudia de la vida cultural."],
        ["flaca2", "De què fa broma aquesta vinyeta?", ["De la recerca d'un nou rei", "De la Segona República", "De la crisi de 1929"], 0, "Després de l'exili d'Isabel II es va buscar un rei: Amadeu I."],
        ["castelar", "Qui era Emilio Castelar?", ["Un rei Borbó", "Un general colpista", "Un president de la Primera República"], 2, ""],
        ["sufragi", "Què reivindicaven aquestes dones?", ["El dret al vot", "Treballar en fàbriques", "Més colònies"], 0, "El moviment sufragista."]
      ] },
    "g-xix": { tipus: "ordena", titol: "El segle XIX a Espanya",
      enunciat: "Toca els fets en l'ordre en què van passar.",
      items: ["Guerra de la Independència i Constitució de 1812", "Regnat de Ferran VII", "Regència de Maria Cristina de Borbó", "Regnat d'Isabel II", "Regnat d'Amadeu I", "Primera República", "Restauració: Alfons XII", "Pèrdua de les últimes colònies (1898)"] },
    "g-liberals": { tipus: "classifica", titol: "Moderats o progressistes?",
      enunciat: "En el regnat d'Isabel II s'alternaven dos tipus de liberals.",
      grups: ["Liberals moderats", "Liberals progressistes"],
      items: [["Suport de les classes altes", 0], ["Llibertat més restringida", 0], ["Constitució de 1845", 0], ["Narváez", 0], ["Suport de les classes mitjanes i baixes", 1], ["Volien més llibertat", 1], ["Mesures per a consolidar la classe mitjana", 1], ["Espartero", 1]] },
    "g-personatges": { tipus: "parelles", titol: "Qui és qui?",
      enunciat: "Uneix cada personatge amb el que va fer.",
      parelles: [["Ferran VII", "Rei absolutista que va suprimir la Constitució de 1812"], ["Isabel II", "Reina que es va exiliar en 1868"], ["Amadeu I", "Rei italià de la casa de Savoia"], ["Cánovas del Castillo", "Líder dels conservadors a la Restauració"], ["Sagasta", "Líder dels liberals a la Restauració"], ["Maria Cristina d'Habsburg", "Regent quan es van perdre les colònies en 1898"]] },
    "g-constitucions": { tipus: "parelles", titol: "Les constitucions",
      enunciat: "Uneix cada constitució amb la seua característica.",
      parelles: [["1812", "Primera constitució, liberal"], ["1837", "Liberal, en la regència de Maria Cristina de Borbó"], ["1845", "Dels moderats: afavoria la Corona i la burgesia"], ["1869", "Monarquia parlamentària"], ["1876", "Conservadora, d'Alfons XII"], ["1931", "Democràtica, de la Segona República"], ["1978", "La constitució actual"]] },
    "g-regen": { tipus: "completa", titol: "El regeneracionisme",
      enunciat: "Completa la definició de regeneracionisme.",
      html: `<p>El regeneracionisme va ser un moviment ideològic que va tindre lloc a [[Espanya]] com a conseqüència de la pèrdua de les colònies en [[1898]]. Defensava una [[regeneració]] completa del país a través d'una reforma [[política|r]], [[social|r]] i [[econòmica|r]].</p>`,
      extra: ["França", "1789"] },
    "g-xx": { tipus: "ordena", titol: "El segle XX a Espanya",
      enunciat: "Toca els fets en l'ordre en què van passar.",
      items: ["Regnat d'Alfons XIII", "Colp d'estat de Primo de Rivera (1923)", "Proclamació de la Segona República (1931)", "Colp d'estat i Guerra Civil (1936)", "Dictadura de Francisco Franco (1939)", "Mort de Franco i tornada de la democràcia (1975)"] },
    "g-bandols": { tipus: "classifica", titol: "Els bàndols de la Guerra Civil",
      enunciat: "Qui formava cada bàndol i qui l'ajudava?",
      grups: ["Bàndol republicà", "Bàndol revoltat (nacional)"],
      items: [["Camperols i obrers", 0], ["Intel·lectuals", 0], ["Burgesos d'esquerres", 0], ["Ajuda de la Unió Soviètica", 0], ["Una part de l'exèrcit", 1], ["La burgesia de dretes", 1], ["Un sector de l'Església", 1], ["Ajuda d'Alemanya, Itàlia i Portugal", 1]] },
    "g-dictadures": { tipus: "classifica", titol: "Primo de Rivera o Franco?",
      enunciat: "A quina dictadura correspon cada fet? Alguns fets corresponen a totes dues.",
      grups: ["Primo de Rivera", "Franco", "Totes dues"],
      items: [["Va començar amb un colp d'estat en 1923", 0], ["Va acabar en 1930 per la crisi econòmica", 0], ["Va durar de 1939 a 1975", 1], ["Racionament d'aliments", 1], ["Desenvolupisme en els anys 60", 1], ["Es van suprimir les llibertats i els drets democràtics", 2]] },
    "g-mapa-esp": { tipus: "etiqueta", titol: "On hi havia indústria?", svg: "espanya",
      enunciat: "Al segle XIX la indústria es va concentrar en poques zones. Toca un número i després el nom del lloc.",
      punts: [[282.8, 48.9, "País Basc", 330, 26], [486.8, 146.1, "Catalunya", 520, 100], [252, 196.6, "Madrid", 200, 250], [166, 43.7, "Astúries", 110, 24], [384.8, 246, "València", 450, 280], [223.2, 389, "Màlaga", 270, 425]] },
    "g-vida": { tipus: "vf", titol: "La vida als segles XIX i XX",
      enunciat: "Decideix si cada frase és vertadera o falsa.",
      items: [
        ["La Revolució Industrial va arribar molt prompte a Espanya.", false, "Va tardar bastant a arribar i es va desenvolupar lentament."],
        ["La indústria es va concentrar al País Basc, a Catalunya i en grans ciutats.", true, ""],
        ["El ferrocarril va arribar a la segona meitat del segle XIX.", true, "La primera línia de la Península va ser Barcelona–Mataró, en 1848."],
        ["En els anys seixanta del segle XX va arribar el turisme a Espanya.", true, ""],
        ["La majoria de la població del segle XIX sabia llegir i escriure.", false, "La majoria era analfabeta."],
        ["La burgesia es va convertir en la classe social dominant.", true, ""],
        ["Al segle XIX tothom podia anar al teatre i a l'òpera.", false, "Només una minoria gaudia de la vida cultural."]
      ] },
    "g-vot": { tipus: "parelles", titol: "La història del vot femení",
      enunciat: "Uneix cada data o persona amb el que va passar.",
      parelles: [["1673", "François Poullain escriu De la igualtat dels dos sexes"], ["1789", "Declaració dels drets de l'home i del ciutadà"], ["1791", "Olympe de Gouges escriu la Declaració dels drets de la dona"], ["1893", "Nova Zelanda: primer país amb sufragi femení"], ["1933", "Les dones espanyoles voten per primera vegada"], ["Clara Campoamor", "Diputada que defensava el vot femení"], ["Victoria Kent", "Diputada que volia ajornar el vot femení"]] },
    "g-fonts": { tipus: "classifica", titol: "Quin tipus de font històrica és?",
      enunciat: "Classifica cada font.",
      grups: ["Material", "Oral", "Escrita", "Iconogràfica", "Cartogràfica"],
      items: [["Una escultura", 0], ["Un collar antic", 0], ["Un aqüeducte romà", 0], ["Una cançó popular", 1], ["El testimoni d'una iaia", 1], ["Una carta", 2], ["Un diari antic", 2], ["Un quadre", 3], ["Una fotografia", 3], ["Un mapa", 4]] },
    "g-primaries": { tipus: "classifica", titol: "Font primària o secundària?",
      enunciat: "Primària: feta en l'època dels fets. Secundària: feta després, a partir d'altres fonts.",
      grups: ["Primària", "Secundària"],
      items: [["Una carta de Carles IV al seu fill Ferran VII", 0], ["Un diari publicat el dia que es va proclamar la Primera República", 0], ["Un mapa de 1516 amb els territoris colonitzats a Amèrica", 0], ["Una fotografia de 1933 de dones votant", 0], ["Un mapa fet en 2006 de la guerra de la Independència", 1], ["Un llibre d'història actual sobre la Guerra Civil", 1], ["Un documental de hui sobre la Revolució Industrial", 1]] },
    "g-estils19": { tipus: "completa", titol: "Els estils del segle XIX",
      enunciat: "Completa el text amb el nom de cada estil.",
      html: `<p>El [[neoclassicisme]] reprén l'art grec i romà.</p>
             <p>El [[romanticisme]] va reflectir les revolucions, la burgesia i les tradicions populars. Alguns quadres de Goya són d'aquest estil.</p>
             <p>El [[realisme]] es va interessar per la vida a les ciutats, sobretot en els ambients més durs.</p>
             <p>El [[postimpressionisme]] reflecteix la realitat de manera més distorsionada. Els seus representants són Van Gogh, Cézanne i Gauguin.</p>
             <p>El [[modernisme]] s'inspirava en la naturalesa, com en les obres de Gaudí.</p>`,
      extra: ["cubisme", "futurisme"] },
    "g-quadres": { tipus: "opcio", titol: "De quin estil és?",
      enunciat: "Observa cada obra i tria l'estil al qual pertany.",
      items: [
        ["romant", "Goya, El 3 de maig", ["Neoclassicisme", "Romanticisme", "Cubisme"], 1, "Reflecteix una revolució: l'aixecament contra les tropes franceses."],
        ["cezanne", "Cézanne, Natura morta", ["Surrealisme", "Romanticisme", "Postimpressionisme"], 2, ""],
        ["vangogh", "Van Gogh", ["Postimpressionisme", "Hiperrealisme", "Neoclassicisme"], 0, "Distorsiona la realitat amb colors i pinzellades molt marcades."],
        ["gris", "Juan Gris, La finestra oberta", ["Fauvisme", "Cubisme", "Impressionisme"], 1, "Utilitza formes geomètriques."],
        ["matisse", "Henri Matisse, La dansa", ["Futurisme", "Realisme", "Fauvisme"], 2, "El més important és el color."],
        ["munch", "Edvard Munch, Nit de primavera", ["Expressionisme", "Cubisme", "Neoclassicisme"], 0, "Reflecteix els estats d'ànim."],
        ["russolo", "Luigi Russolo, Dinamisme d'un automòbil", ["Romanticisme", "Futurisme", "Art abstracte"], 1, "Representa els avanços tècnics i la velocitat."],
        ["kandinsky_grb", "Kandinsky, Groc, roig i blau", ["Realisme", "Hiperrealisme", "Art abstracte"], 2, "No representa objectes recognoscibles."],
        ["gauguin2", "Gauguin", ["Cubisme", "Postimpressionisme", "Futurisme"], 1, "És del segle XIX: la realitat, però distorsionada."]
      ] },
    "g-avant": { tipus: "parelles", titol: "Les avantguardes",
      enunciat: "Uneix cada avantguarda amb la seua característica.",
      parelles: [["Fauvisme", "El més important és el color"], ["Cubisme", "Utilitza dibuixos geomètrics"], ["Expressionisme", "Reflecteix els estats d'ànim"], ["Futurisme", "Representa els avanços tècnics"], ["Dadaisme", "Es fonamenta en l'absurd"], ["Surrealisme", "S'inspira en els somnis"], ["Art abstracte", "No representa objectes recognoscibles"], ["Hiperrealisme", "És com una foto"]] },
    "g-artistes": { tipus: "classifica", titol: "Els artistes i la Guerra Civil",
      enunciat: "Què els va passar a aquests artistes durant la Guerra Civil i el franquisme?",
      grups: ["Van morir", "Es van exiliar", "Es van quedar a Espanya"],
      items: [["Federico García Lorca", 0], ["Miguel Hernández", 0], ["Pablo Picasso", 1], ["Elena Fortún", 1], ["Carmen Laforet", 2], ["Camilo José Cela", 2]] },
    "g-mapa": { tipus: "completa", titol: "L'esquema del Repassem", mapa: true,
      enunciat: "Completa l'esquema de la pàgina 67. Toca un buit i després la paraula.",
      html: `<div class="mapa">
        <div class="m-root">EDAT CONTEMPORÀNIA</div>
        <div class="m-cols">
          <div class="m-col c-teal"><div class="m-head">Canvis [[polítics]]</div>
            <div class="m-list"><span class="m-sub">Revolució [[Francesa]]</span><span class="m-sub">[[Guerres]] Mundials</span><span class="m-sub">Creació de l'[[ONU]]</span></div></div>
          <div class="m-col c-sun"><div class="m-head">Canvis econòmics</div>
            <div class="m-list"><span class="m-sub">Revolució [[Industrial]]</span></div>
            <div class="m-head" style="margin-top:8px">Canvis socials</div>
            <div class="m-list"><span class="m-sub">Moviment [[obrer]]</span><span class="m-sub">Dret al [[vot]]</span></div></div>
          <div class="m-col c-nerve"><div class="m-head">Art</div>
            <div class="m-lab">segle XIX</div><div class="m-list">[[romanticisme|x]][[postimpressionisme|x]]</div>
            <div class="m-lab">avantguardes</div><div class="m-list">[[cubisme|a]][[surrealisme|a]]</div></div>
        </div></div>`,
      extra: [] },
    "g-vf": { tipus: "vf", titol: "Vertader o fals?",
      enunciat: "Decideix si cada frase és vertadera o falsa. Després llig la correcció.",
      items: [
        ["L'edat contemporània va començar amb la Revolució Francesa, en 1789.", true, "I continua fins avui."],
        ["En una monarquia absoluta el rei comparteix el poder amb el Parlament.", false, "En una monarquia absoluta el rei té tot el poder."],
        ["James Watt va inventar la màquina de vapor.", true, "En 1769."],
        ["Ferran VII va defensar la Constitució de 1812.", false, "Era absolutista i la va suprimir."],
        ["Isabel II va regnar quan va ser declarada major d'edat amb 13 anys.", true, ""],
        ["Amadeu I era un rei de la família dels Borbons.", false, "Era italià, de la casa de Savoia. No volien un Borbó."],
        ["En una república no hi ha reis ni reines: la dirigeix un president.", true, ""],
        ["En 1898 Espanya va perdre Cuba, Puerto Rico i Filipines.", true, ""],
        ["La Guerra Civil la va guanyar el bàndol republicà.", false, "La va guanyar el bàndol revoltat, que va instaurar la dictadura de Franco."],
        ["Les fonts primàries s'elaboren molt de temps després dels fets.", false, "Es fan en l'època dels fets. Les que es fan després són secundàries."],
        ["Kandinsky va ser el primer pintor abstracte.", true, ""],
        ["L'edat de plata va ser una època de gran desenvolupament cultural a Espanya.", true, "Des de finals del segle XIX fins a la Guerra Civil."]
      ] }
  },

  /* ---------------- VOCABULARI ---------------- */
  vocab: [
    ["Edat contemporània", "L'etapa de la història en què vivim. Va començar amb la Revolució Francesa (1789)."],
    ["Revolució Francesa", "Revolució de 1789 en què el poble francés va destronar el rei Lluís XVI."],
    ["Monarquia absoluta", "Forma de govern en la qual el rei té tot el poder."],
    ["Monarquia parlamentària", "Monarquia en què el rei no té tot el poder: el Parlament fa les lleis. És la forma de govern actual d'Espanya."],
    ["República", "Sistema de govern sense reis ni reines, dirigit per un president."],
    ["Constitució", "La llei més important d'un país. Diu com s'organitza i quins drets tenen les persones."],
    ["ONU", "Organització creada al final de la Segona Guerra Mundial per a mantindre la pau entre els països."],
    ["Globalització", "Procés pel qual els països del món estan cada vegada més connectats."],
    ["Màquina de vapor", "Màquina inventada per James Watt en 1769 que funcionava amb carbó i vapor d'aigua."],
    ["Revolució Industrial", "Gran canvi en la manera de produir: de la producció artesanal a les fàbriques i les màquines."],
    ["Fàbrica", "Lloc on es produeixen coses en gran quantitat amb màquines."],
    ["Burgesia", "Grup social de propietaris de fàbriques, comerciants i banquers. Es va convertir en la classe dominant."],
    ["Classes socials", "Grups en què es dividia la societat segons els diners: alta, mitjana i baixa."],
    ["Obrer", "Persona que treballa en una fàbrica a canvi d'un sou."],
    ["Moviment obrer", "Unió dels obrers per a exigir condicions laborals i de vida dignes."],
    ["Vaga", "Protesta en què els treballadors deixen de treballar per a reclamar millores."],
    ["Sufragi", "Vot. El sufragi universal és el dret a votar de totes les persones majors d'edat."],
    ["Moviment sufragista", "Moviment que reivindicava el vot de les dones."],
    ["Absolutista", "Partidari de la monarquia absoluta, com Ferran VII."],
    ["Liberal", "Partidari de les llibertats civils i econòmiques i d'una constitució."],
    ["Regent", "Persona que governa un país durant la minoria d'edat del rei o la reina."],
    ["Guerres carlines", "Guerres en què Carles Maria Isidre i els seus descendents van reclamar el tron d'Isabel II."],
    ["Restauració", "Època en què els Borbons van tornar al tron amb Alfons XII (des de 1874)."],
    ["Colònies", "Territoris governats per un altre país. Espanya va perdre les últimes en 1898."],
    ["Regeneracionisme", "Moviment que, després de 1898, defensava una reforma política, social i econòmica d'Espanya."],
    ["Colp d'estat", "Presa del poder per la força, normalment per militars."],
    ["Dictadura", "Govern en què una persona té tot el poder i no hi ha llibertats ni drets democràtics."],
    ["Guerra Civil", "Guerra entre persones d'un mateix país. A Espanya va durar de 1936 a 1939."],
    ["Desenvolupisme", "Època dels anys seixanta en què va créixer l'economia i molta gent va emigrar a les ciutats."],
    ["Democràcia", "Sistema en què els ciutadans elegeixen els seus representants amb el vot i tenen llibertats."],
    ["Analfabet", "Persona que no sap llegir ni escriure."],
    ["Fonts històriques", "Objectes, documents, testimoniatges o representacions que ens informen del passat."],
    ["Font primària", "Font elaborada en l'època en què van ocórrer els fets."],
    ["Font secundària", "Font elaborada després, a partir de les fonts primàries."],
    ["Patrimoni cultural", "Obres, edificis i tradicions que hem heretat i que cal conservar."],
    ["Avantguardes", "Estils artístics del segle XX que buscaven noves formes d'expressió."],
    ["Edat de plata", "Època de gran desenvolupament cultural a Espanya, des de finals del segle XIX fins a la Guerra Civil."],
    ["Exili", "Haver d'anar-se'n a viure fora del propi país, sovint per motius polítics."],
    ["Turisme sostenible", "Manera de fer turisme que cuida el medi ambient i el patrimoni."],
    ["Antic règim", "La manera d'organitzar-se abans de 1789: rei absolut i una noblesa i un clero amb privilegis. La Revolució Francesa hi va posar fi."],
    ["La Pepa", "El nom popular de la Constitució de 1812, redactada a Cadis. Va ser la primera constitució d'Espanya."],
    ["Abdicar", "Renunciar al tron. Quan Amadeu I va abdicar, en 1873, es va proclamar la Primera República."],
    ["Alçament militar", "Quan un grup de militars s'alça contra el govern per a prendre el poder."],
    ["Bàndol nacional", "Un altre nom del bàndol revoltat en la Guerra Civil. El va guanyar."],
    ["Transició", "Període de 1975 a 1982 en què Espanya va passar de la dictadura a la democràcia."],
    ["CEE", "Comunitat Econòmica Europea, la Unió Europea d'ara. Espanya va firmar l'adhesió en 1985."],
    ["Euro", "La moneda actual. Va substituir definitivament la pesseta en 2002."]
  ],

  /* ---------------- BANC DE L'EXAMEN ---------------- */
  examen: [
    ["Amb quin fet comença l'edat contemporània?", ["La Revolució Francesa", "El descobriment d'Amèrica", "La Guerra Civil"], 0, "En 1789."],
    ["En quin any va començar la Revolució Francesa?", ["1492", "1789", "1898"], 1, ""],
    ["Què és una monarquia absoluta?", ["Un govern en què el rei té tot el poder", "Un govern sense rei", "Un govern elegit pel poble"], 0, ""],
    ["Per a què es va crear l'ONU?", ["Per a mantindre la pau entre els països", "Per a fer la guerra", "Per a construir fàbriques"], 0, ""],
    ["En quins dos blocs es va dividir el món després de les guerres mundials?", ["Comunista i capitalista", "Liberal i absolutista", "Republicà i revoltat"], 0, ""],
    ["Qui va inventar la màquina de vapor?", ["James Watt", "Napoleó", "Kandinsky"], 0, "En 1769."],
    ["On va començar la Revolució Industrial?", ["A Espanya", "A Anglaterra", "Als Estats Units"], 1, ""],
    ["Amb què funcionava la màquina de vapor?", ["Amb electricitat", "Amb carbó", "Amb petroli"], 1, ""],
    ["Quin canvi va portar la Revolució Industrial?", ["Es va passar del treball artesanal a les fàbriques", "Es van tancar les ciutats", "Es va deixar de produir"], 0, ""],
    ["Segons què es dividien les classes socials?", ["Segons els diners", "Segons l'edat", "Segons la ciutat"], 0, ""],
    ["Què és el moviment obrer?", ["La unió dels obrers per a exigir condicions dignes", "Un estil artístic", "Un partit dels burgesos"], 0, ""],
    ["Què vol dir sufragi?", ["Vot", "Guerra", "Fàbrica"], 0, ""],
    ["Per què va augmentar la població?", ["Pels avanços tècnics, la higiene i les vacunes", "Per les guerres", "Perquè no hi havia fàbriques"], 0, ""],
    ["Com era Ferran VII?", ["Un rei absolutista", "Un rei liberal", "Un president"], 0, "Va suprimir la Constitució de 1812."],
    ["Com era la Constitució de 1812?", ["Liberal", "Absolutista", "Comunista"], 0, ""],
    ["Qui va ser la primera regent durant la minoria d'edat d'Isabel II?", ["Maria Cristina de Borbó", "Maria Cristina d'Habsburg", "Clara Campoamor"], 0, "La seua mare."],
    ["Què eren les guerres carlines?", ["Guerres per reclamar el tron d'Isabel II", "Guerres contra França", "Guerres mundials"], 0, ""],
    ["Amb quina edat va ser declarada major d'edat Isabel II?", ["13 anys", "18 anys", "21 anys"], 0, ""],
    ["Quins liberals tenien el suport de les classes altes?", ["Els moderats", "Els progressistes", "Els carlins"], 0, ""],
    ["Què va passar en 1868?", ["Isabel II es va exiliar", "Va començar la Guerra Civil", "Es va crear l'ONU"], 0, ""],
    ["D'on era Amadeu I?", ["D'Itàlia", "De França", "D'Anglaterra"], 0, "Era de la casa de Savoia."],
    ["Què és una república?", ["Un sistema sense reis, dirigit per un president", "Un sistema amb un rei absolut", "Una dictadura militar"], 0, ""],
    ["Quan es va proclamar la Primera República?", ["1873", "1931", "1975"], 0, ""],
    ["Com s'anomena l'època en què va regnar Alfons XII?", ["Restauració", "Desenvolupisme", "Edat de plata"], 0, ""],
    ["Qui eren Cánovas i Sagasta?", ["Els líders dels dos partits de la Restauració", "Dos pintors", "Dos generals colpistes"], 0, ""],
    ["Quines colònies es van perdre en 1898?", ["Cuba, Puerto Rico i Filipines", "Mèxic i el Perú", "El Marroc i Guinea"], 0, ""],
    ["Què defensava el regeneracionisme?", ["Una reforma política, social i econòmica", "Tornar a la monarquia absoluta", "Recuperar les colònies amb una guerra"], 0, ""],
    ["Qui va donar un colp d'estat en 1923?", ["Primo de Rivera", "Franco", "Espartero"], 0, ""],
    ["Quan es va proclamar la Segona República?", ["1873", "1931", "1939"], 1, ""],
    ["Quan va començar la Guerra Civil?", ["1931", "1936", "1945"], 1, ""],
    ["Quin país va ajudar el bàndol republicà?", ["La Unió Soviètica", "Alemanya", "Itàlia"], 0, ""],
    ["Qui va guanyar la Guerra Civil?", ["El bàndol revoltat", "El bàndol republicà", "Ningú"], 0, ""],
    ["Quant va durar la dictadura de Franco?", ["De 1939 a 1975", "De 1923 a 1930", "De 1936 a 1939"], 0, ""],
    ["Què és el desenvolupisme?", ["L'època de creixement econòmic dels anys 60", "Un estil d'art", "Una guerra"], 0, ""],
    ["Què va passar després de la mort de Franco?", ["Va tornar la democràcia", "Va començar una altra dictadura", "Es va proclamar la Primera República"], 0, ""],
    ["On es va concentrar la indústria a Espanya?", ["Al País Basc, Catalunya i grans ciutats", "A les Illes Balears", "A Extremadura"], 0, ""],
    ["Quan va arribar el ferrocarril a Espanya?", ["A la segona meitat del segle XIX", "Al segle XVI", "En 1975"], 0, ""],
    ["Quin va ser el primer país a reconéixer el vot femení?", ["Nova Zelanda", "Espanya", "França"], 0, "En 1893."],
    ["Qui va escriure la Declaració dels drets de la dona i de la ciutadana?", ["Olympe de Gouges", "Clara Campoamor", "Victoria Kent"], 0, ""],
    ["Quan van votar per primera vegada les dones a Espanya?", ["En les eleccions de 1933", "En 1789", "En 1975"], 0, ""],
    ["Quina diputada defensava el vot femení?", ["Clara Campoamor", "Victoria Kent", "Isabel II"], 0, ""],
    ["Què és una font primària?", ["Una font feta en l'època dels fets", "Una font feta molt després", "Una font inventada"], 0, ""],
    ["Quin tipus de font és un quadre?", ["Iconogràfica", "Oral", "Cartogràfica"], 0, ""],
    ["Quin estil reprén l'art grec i romà?", ["Neoclassicisme", "Cubisme", "Surrealisme"], 0, ""],
    ["Quin estil s'inspirava en la naturalesa, com les obres de Gaudí?", ["Modernisme", "Futurisme", "Realisme"], 0, ""],
    ["Quina avantguarda utilitza dibuixos geomètrics?", ["Cubisme", "Fauvisme", "Hiperrealisme"], 0, ""],
    ["Quina avantguarda s'inspira en els somnis?", ["Surrealisme", "Expressionisme", "Futurisme"], 0, ""],
    ["Qui va ser el primer pintor abstracte?", ["Kandinsky", "Goya", "Sorolla"], 0, ""],
    ["Què és l'edat de plata?", ["Una època de gran desenvolupament cultural a Espanya", "Una guerra", "Un tipus de moneda"], 0, ""],
    ["Quin quadre va pintar Picasso en 1937?", ["El Guernica", "El 3 de maig", "La dansa"], 0, ""]
  ],

  /* ---------------- REPTE ---------------- */
  repte: {
    titol: "Turistes prudents!",
    intro: "Ens comprometem amb el turisme sostenible. El canvi climàtic i el turisme massiu no afecten només el patrimoni natural: també afecten el patrimoni cultural. Ajuda Paula i Martí a elaborar una infografia sobre el turisme sostenible perquè el teu patrimoni estiga ben cuidat!",
    exemplesTitol: "Alguns llocs patrimoni de la humanitat",
    exemples: [
      ["La Llotja de la Seda (València)", "Edifici gòtic on es comerciava amb seda. Patrimoni de la humanitat des de 1996."],
      ["El Palmerar d'Elx", "El bosc de palmeres més gran d'Europa. Patrimoni de la humanitat des de 2000."],
      ["El teatre romà de Mèrida", "Forma part del conjunt arqueològic de Mèrida, patrimoni de la humanitat des de 1993."],
      ["Els dòlmens d'Antequera", "Grans construccions de pedra de la prehistòria. Patrimoni de la humanitat des de 2016."]
    ],
    formTitol: "Fes el repte pas a pas",
    camps: [
      ["lloc", "Pas 1 · Quin lloc patrimoni de la humanitat tens a prop?", "Ex.: la Llotja de la Seda"],
      ["amenaces", "Quines són les principals amenaces climàtiques per a aquest lloc?", "Ex.: pluges torrencials, calor, humitat…"],
      ["causes", "Pas 2 · Diagrama d'Ishikawa: per què es deteriora?", "Canvi climàtic: les pluges torrencials fan malbé paisatges i edificis…\nTurisme massiu: …\nContaminació: …\nAltres causes: …"],
      ["solucions", "Pas 3 · Una solució per a cada amenaça", "Ex.: limitar el nombre de visitants cada dia…"],
      ["infografia", "Pas 4 · Consells per a la teua infografia de turisme sostenible", "Ex.: No toques les pedres. Fes servir el transport públic. No deixes fem…"],
      ["apres", "Com t'ha anat el repte? Què has aprés sobre com protegir el patrimoni?", "He aprés que…"]
    ],
    peu: "Si no hi ha solució per a evitar una amenaça, potser hi ha alguna manera de suavitzar-ne els efectes. Dibuixa la teua infografia en un full i ensenya-la a la família."
  },
  taller: {
    titol: "Taller: la taula d'invents",
    intro: "Tria un invent de l'edat contemporània per a cada tema. Escriu en quin segle es va inventar, quin problema resol i com s'havia resolt abans.",
    passos: [
      ["salut", "Salut", "Per exemple: les vacunes, l'anestèsia o els raigs X.", "Invent i segle: …\nQuin problema resol? …\nCom s'havia resolt abans? …"],
      ["cultura", "Cultura", "Per exemple: la fotografia, el cinema o la ràdio.", "Invent i segle: …\nQuin problema resol? …\nCom s'havia resolt abans? …"],
      ["transports", "Transports", "Per exemple: la locomotora, l'automòbil o l'avió.", "Invent i segle: …\nQuin problema resol? …\nCom s'havia resolt abans? …"],
      ["quotidiana", "Vida quotidiana", "Per exemple: la bombeta, el telèfon o la rentadora.", "Invent i segle: …\nQuin problema resol? …\nCom s'havia resolt abans? …"],
      ["conclusio", "En quin tema s'ha avançat més?", "Compara els quatre invents i explica per què ho penses.", "Crec que s'ha avançat més en…"]
    ]
  }
});
