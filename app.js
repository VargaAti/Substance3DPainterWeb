const modules = [
 {id:'alapok',letter:'A',title:'Alapfogalmak és kezelőfelület',desc:'A Painter működése, a munkaterület elemei, projektek, nézetek és a PBR-szemlélet alapfogalmai.',icon:'◈'},
 {id:'mesh-uv',letter:'B',title:'Mesh, UV és Texture Setek',desc:'Geometria-előkészítés, UV-kiosztás, texel density, material ID-k és UDIM munkafolyamatok.',icon:'⬡'},
 {id:'baking',letter:'C',title:'Baking és mesh mapek',desc:'Baking-folyamatok, vetítési beállítások, mesh mapek, cage, skew correction és hibajelenségek.',icon:'◉'},
 {id:'layers',letter:'D',title:'Rétegek, csatornák és maszkok',desc:'Layer Stack, Fill és Paint Layer, maszkok, generátorok, Anchor Pointok és blend módok.',icon:'▱'},
 {id:'anyagok',letter:'E',title:'Anyagok, ecsetek és felületi effektek',desc:'Smart Materialek, ecsetek, alfák, kopás, szennyeződés, projekció és felületi részletek.',icon:'✧'},
 {id:'workflow',letter:'F',title:'Textúrázási technikák',desc:'Hard-surface és organikus felületek, színkezelés, anyaglogika és gyakori produkciós megoldások.',icon:'⚒'},
 {id:'export',letter:'G',title:'Export és engine-integráció',desc:'Output Template-ek, channel packing, Unreal és Unity export, projektmentés és átadás.',icon:'⇧'},
 {id:'halado',letter:'H',title:'Haladó funkciók és verzióreferencia',desc:'OpenPBR, Python API, teljesítmény, hibakeresés és a Painter 2026 verzióváltozásai.',icon:'⌘'}
];
const R = (id,module,title,desc,_level,_time,tags,keywords,sections,sources=[],extra={})=>({id,module,title,desc,tags,keywords,sections,sources,...extra});
const entries = [
R('pbr-alapok','alapok','Mit csinál a Substance 3D Painter?','A modell felületének textúrázása réteges, nem destruktív és PBR-alapú munkafolyamatban.','Kezdő','12 perc',['PBR','alapok','textúrázás'],['Painter','Substance Painter','textúra','material','anyag','PBR','albedo','shader'],[
 ['A Painter feladata',`<p>A <strong>Substance 3D Painter</strong> egy 3D textúrafestő alkalmazás. A már elkészített mesh felületére festhetsz, anyagokat helyezhetsz el, maszkokkal szabályozhatod a hatásukat, majd a végeredményt textúratérképként exportálhatod egy renderelőbe vagy játékmotorba.</p><p>A Painter nem helyettesíti a teljes modellezést vagy az UV-k előkészítését. A jó eredményhez tiszta geometria, megfelelő UV-kiosztás, következetes material ID-k és a célplatformhoz illeszkedő shader szükséges.</p>`],
 ['A PBR szemlélet',`<p>A <strong>Physically Based Rendering (PBR)</strong> olyan anyagleírási módszer, amely a fény és a felület kölcsönhatását következetes paraméterekkel közelíti. A Painterben a leggyakoribb csatornák a Base Color, Metallic, Roughness és Normal; a projekttől függően Height, Ambient Occlusion, Opacity és további csatornák is használhatók.</p><ul><li><strong>Base Color:</strong> a felület színe, közvetlen megvilágítási és árnyékinformáció nélkül.</li><li><strong>Metallic:</strong> jelzi, hogy a felület fémes vagy dielektromos jellegű-e.</li><li><strong>Roughness:</strong> a mikrofelület érdessége; alacsony értéknél élesebb, magasnál szélesebb és tompább a tükröződés.</li><li><strong>Normal:</strong> a fény számításához használt normálirány-eltérés, nem a geometria tényleges módosítása.</li></ul>`],
 ['Mikor melyik eszközt használd?',`<p>A Painterben a kézzel festett részletek és a procedurális rétegek jól kiegészítik egymást. A festőréteg egyedi jelekhez, a Fill Layer egységes anyaghoz, a maszk és a Generator pedig szabályozott, sokszor újrahangolható elosztáshoz ideális.</p><div class="callout">Jó gyakorlat: először a nagy anyagfelületeket és a valós anyaglogikát építsd fel, utána jöjjenek a kopások, szennyeződések és apró vizuális részletek.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/getting-started/project-creation','https://experienceleague.adobe.com/en/docs/substance-3d/general-knowledge/openpbr/openpbr-overview']),
R('felulet','alapok','A kezelőfelület és a fő panelek','Ismerd meg a Viewport, Layer Stack, Texture Set List, Assets és Properties szerepét.','Kezdő','10 perc',['UI','panelek','kezelőfelület'],['interface','viewport','layer stack','texture set list','assets','shelf','properties','2D view','3D view','panel'],[
 ['A fő munkaterület',`<p>A középső <strong>Viewport</strong> mutatja a modellt és a textúrázás eredményét. A 3D és 2D nézet együtt segít: a 3D-n a felület valós megjelenését, a 2D-n a textúra UV-térben elfoglalt helyét ellenőrzöd.</p><ul><li><strong>Layers / Layer Stack:</strong> a kiválasztott Texture Set rétegeinek hierarchiája.</li><li><strong>Texture Set List:</strong> a modell material slotjaihoz tartozó festhető textúrakészletek.</li><li><strong>Assets / Shelf:</strong> ecsetek, anyagok, Smart Materialek, maszkok, alfasablonok és egyéb erőforrások.</li><li><strong>Properties:</strong> a kijelölt eszköz, réteg, maszk vagy effekt paraméterei.</li><li><strong>Texture Set Settings:</strong> a csatornák, felbontás és mesh mapek beállításai.</li></ul>`],
 ['A kijelölés logikája',`<p>A Properties panel mindig az aktuális kijelöléshez igazodik. Ha a layer sorát választod ki, a réteg paramétereit látod; ha a maszkot vagy a Generator effektet jelölöd ki, azok saját beállításai jelennek meg. Ez fontos hibakeresési szempont: sokszor azért nem találod a paramétert, mert nem a megfelelő hierarchiaszint van kijelölve.</p><p>A Texture Set Listben kiválasztott készlethez tartozó Layer Stack és shader-beállítás jelenik meg. A dokumentáció szerint egyszerre egy Texture Set szerkeszthető/festhető.</p>`],
 ['Munkaterület testreszabása',`<p>A paneleket a saját munkafolyamatod szerint rendezheted. Érdemes úgy beállítani az ablakot, hogy a 3D nézet legyen domináns, de a Layer Stack és a Properties panel folyamatosan elérhető maradjon. A túl sok nyitott panel csökkenti a tényleges festési területet; a ritkán használt ablakokat nyugodtan rejtsd el.</p><div class="callout">Ha egy panel eltűnik, először a Window menüben keresd, és csak ezután állítsd vissza az egész munkaterületet.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/texture-set/texture-set-list','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/layer-stack/layer-stack']),
R('projekt-letrehozas','alapok','Új projekt létrehozása helyesen','Mesh importálása, template, shader, textúrafelbontás és UV Tile opciók kiválasztása.','Kezdő','15 perc',['projekt','import','shader'],['new project','project creation','import mesh','template','shader','resolution','normal format','uv tile','udim'],[
 ['Projektindítás lépései',`<ol><li>Készítsd elő a végleges vagy tesztelésre szánt mesh-t, és ellenőrizd az UV-kat a DCC alkalmazásodban.</li><li>Indíts új projektet, válaszd ki a mesh fájlt (például FBX vagy OBJ), majd ellenőrizd a projekt template-et.</li><li>Állítsd be a megfelelő shader workflow-t. A 2026-os verzióban az OpenPBR kiemelt opció; régebbi pipeline-okban továbbra is használatos lehet az Adobe Standard Material (ASM).</li><li>Válaszd ki a dokumentum felbontását. Teszteléshez kisebb, végleges munkához a célplatform által indokolt felbontás használható.</li><li>UDIM projekt esetén engedélyezd a UV Tile workflow-hoz tartozó megfelelő importbeállítást.</li><li>Hozd létre a projektet, majd ellenőrizd a Texture Seteket és a modell megjelenését.</li></ol>`],
 ['Shader és template nem ugyanaz',`<p>A <strong>shader</strong> határozza meg, hogyan jelenik meg a material a Painter viewportjában, illetve milyen csatornákat és paramétereket kezel. A projekt template többek között előre összeállított beállításokat és exporthoz kapcsolódó kiindulópontot adhat. A célalkalmazásodhoz illeszkedő workflow-t válassz, ne pusztán a legújabb elnevezés alapján dönts.</p>`],
 ['Import utáni ellenőrzés',`<ul><li>Nem fordult-e meg vagy nem torzult-e a mesh?</li><li>Minden material slot külön Texture Setként jelenik-e meg, ahogyan tervezted?</li><li>Az UV-k a megfelelő tile-okban vannak-e?</li><li>A normálok és a tangent space megfelelőnek tűnnek-e?</li><li>A felbontás nem túl nagy-e a teszteléshez, és nem túl kicsi-e a végső célhoz?</li></ul><div class="callout warn">A Painterben később módosítható beállítások nem pótolják a hibás topológiát vagy a rosszul előkészített UV-kat. A forrásmesh-t javítsd, ha a probléma geometriai eredetű.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/getting-started/project-creation']),
R('viewport','alapok','3D és 2D nézet, kamera és megjelenítés','Navigáció, anyagellenőrzés, environment map és Display Settings.','Kezdő','9 perc',['viewport','kamera','megjelenítés'],['3d view','2d view','camera','environment','display settings','tone mapping','lighting','navigation'],[
 ['A két nézet feladata',`<p>A 3D nézetben azt vizsgálod, hogyan viselkedik az anyag a geometrián és a fényben. A 2D nézetben a textúratérkép, az UV-szigetek és a festési elhelyezés látható. A két nézetet együtt használd: a 2D-n szépen kinéző textúra a 3D modellre vetítve még lehet hibás, és fordítva.</p>`],
 ['Fény és környezet',`<p>Az Environment Map a viewport megvilágítását adja. Az anyagok összehasonlításakor maradj következetes környezetnél, mert a fényforrások és a környezet megváltoztatása könnyen megtévesztheti a szemünket. A Display Settings posztfeldolgozása a nézet megjelenítését befolyásolja, nem helyettesíti a textúra helyes értékeit.</p><p>A 12.0-tól a Display Settings ablakban kibővített post-process hatások érhetők el, többek között Depth of Field, Bloom, Glare, Lens Flare, Vignette, Sharpen, Film Grain és Tone Mapping. Ezek elsősorban a viewport/render megjelenését finomítják.</p>`],
 ['Ellenőrzési módszer',`<ol><li>Nézd meg a modellt neutrális, jól olvasható HDR környezetben.</li><li>Forgasd a fényt és a modellt, hogy a tükröződés ne csak egy kameraállásból legyen jó.</li><li>Válts egyes csatornák nézetére, ha a roughness vagy normal hibát keresed.</li><li>Kapcsold ki ideiglenesen a látványos post effecteket, amikor a tényleges textúraértékeket ellenőrzöd.</li></ol>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-0']),
R('shortcuts','alapok','Hasznos gyorsbillentyűk és navigáció','A gyakran használt réteg-, bake-, export- és Polygon Fill műveletek gyors elérése.','Kezdő','10 perc',['shortcuts','hotkeys','gyorsbillentyűk'],['shortcut','hotkey','keyboard','ctrl d','ctrl g','ctrl m','ctrl shift e','f8','shift a','navigation'],[
 ['Gyakori billentyűk',`<ul><li><strong>F8:</strong> váltás Baking módba.</li><li><strong>Ctrl/Cmd + Shift + E:</strong> Export Textures ablak megnyitása.</li><li><strong>Ctrl/Cmd + D:</strong> kijelölt réteg duplikálása.</li><li><strong>Ctrl/Cmd + G:</strong> kijelölt rétegek csoportosítása.</li><li><strong>Ctrl/Cmd + M:</strong> Layer Flattening művelet a 12.0-tól.</li><li><strong>Shift + A:</strong> ideiglenes Polygon Loop Fill mód a 12.2-ben.</li><li><strong>A nyomva tartása:</strong> az előző stroke folytatása a Polygon Fill workflow-ban.</li></ul>`],
 ['Mikor melyiket használd?',`<p>A gyorsbillentyűk a gyakori műveletekhez adnak rövid utat, de a pontos elérhetőség az aktív eszköztől és a verziótól függhet. A Ctrl helyett macOS rendszeren sok esetben Cmd használatos. Ha a billentyű nem a leírt módon működik, ellenőrizd a Keyboard Shortcuts beállításokat, mert a kiosztás személyre szabható.</p>`],
 ['Hatékony navigáció',`<p>Tanulás közben a legjobb módszer, ha először a fontos parancsokat a menüből is megtanulod, majd a hozzájuk tartozó billentyűkombinációt rögzíted. Így akkor is megtalálod a funkciót, ha egy másik munkaállomáson eltérő a kiosztás.</p><div class="callout">A gyorsbillentyűk nem helyettesítik a megfelelő workflow-t: különösen a Flatten művelet előtt mindig legyen mentésed, hogy az eredeti rétegek megmaradjanak.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/how-to-bake-mesh-maps','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/layer-stack/creating-layers','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-0','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-2']),
R('mesh-elokeszites','mesh-uv','Mesh előkészítése Painterhez','Topológia, normálok, trianguláció, objektumnevek és high/low poly párosítás.','Kezdő','14 perc',['mesh','modellezés','előkészítés'],['mesh','geometry','topology','normals','triangulation','high poly','low poly','match by name','fbx','scale'],[
 ['Mit érdemes ellenőrizni export előtt?',`<p>A textúrázás minőségét jelentősen meghatározza a forrásmodell. A mesh legyen konzisztens skálájú, helyes normálokkal, kiszámítható objektum- és materialnevekkel. A hard-surface részeken különösen fontos a bevel/edge treatment és a simítási csoportok összhangja.</p><ul><li>Ne maradjanak véletlenül duplikált vagy rejtett mesh-ek.</li><li>Kerüld a vékony, degenerált és egymást átfedő poligonokat.</li><li>Véglegesítsd a triangulációt, ha a célengine másképp triangulálhat.</li><li>A high-poly és low-poly objektumnevek legyenek párosíthatók, ha Match by Name sütést használsz.</li><li>Állítsd be az ésszerű objektum- és material-határokat.</li></ul>`],
 ['Normálok és tangent space',`<p>A normal map sütés és megjelenítés függ a mesh normáljaitól, a triangulációtól és a tangent basis beállításoktól. Ha a Painterben és a célengine-ben másképp jelennek meg az élek, vizsgáld meg, hogy a két oldal azonos vagy kompatibilis tangent space megoldást használ-e. A trianguláció véglegesítése segít elkerülni, hogy a háromszögek irányának különbsége eltérő shadinget hozzon létre.</p>`],
 ['Névkonvenció példa',`<pre>SM_Radio_LP
SM_Radio_HP
SM_Radio_Body
M_Radio_PaintedMetal
M_Radio_Rubber</pre><p>A fenti elnevezés csak egy következetes példa. A lényeg, hogy a low- és high-poly elemek, valamint az anyagcsoportok géppel is felismerhetően legyenek rendezve.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/how-to-bake-mesh-maps']),
R('uv-mapping','mesh-uv','UV mapping és texel density','UV-szigetek, padding, torzulás, UV space és felbontás tudatos kezelése.','Kezdő','16 perc',['UV','texel density','padding'],['uv','uv map','unwrap','texel density','island','seam','padding','dilation','overlap','uv space'],[
 ['UV-k szerepe',`<p>A UV-koordináták mondják meg, hogy a 3D felület melyik 2D textúrarészre kerül. A szigetek közötti varrat (seam) mentén a textúra különböző részei találkoznak. A torzított UV, a túl kicsi sziget vagy a nem megfelelő padding látható minőségi hibákat okozhat.</p>`],
 ['Texel density',`<p>A <strong>texel density</strong> azt fejezi ki, hogy a modellen egy adott valós méretre mennyi textúrapixel jut. Ha azonos részletességet szeretnél, az UV-szigetek méretét a modell valós méretéhez igazítsd. Egy fontos, közelről látható alkatrész kaphat nagyobb texel density-t, míg a rejtett felület kevesebbet.</p><p>Ne keverd össze a UV-sziget kihasználtságát a textúra felbontásával: a nagy felbontás sem segít, ha a kritikus felület nagyon kis UV-területet kapott.</p>`],
 ['Seam és padding',`<p>A padding vagy dilation a szigetek körüli színkiterjesztés, amely segít megelőzni a széleken jelentkező szűrési hibákat. A padding méretét a végső textúrafelbontáshoz és a mipmap használathoz igazítsd. UV-overlap csak akkor elfogadható, ha tudatosan alkalmazol tükrözött vagy egymást megosztó felületeket, és a textúrázási igény ezt megengedi.</p><div class="callout">Ellenőrizd a modellt több kameratávolságból és a célengine mipmapjeivel is. A Painter viewportja önmagában nem minden exporthibát mutat meg.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/getting-started/project-creation']),
R('texture-set','mesh-uv','Texture Setek és Material ID-k','Hogyan lesz a mesh material slotjaiból külön szerkeszthető textúrakészlet?','Kezdő','13 perc',['Texture Set','Material ID','material slot'],['texture set','material id','material slot','texture set list','material assignment','sub-object'],[
 ['Mi az a Texture Set?',`<p>A Texture Set a mesh egyik material hozzárendeléséhez tartozó textúracsomag. A Texture Set Listben a modell importált material ID-i alapján jelennek meg a készletek. Ha a Blenderben vagy más DCC-ben több anyagot rendelsz különböző felületekhez, ezek a Painterben jellemzően külön Texture Setek lesznek.</p><p>Ezért a túl sok material slot feleslegesen sok textúracsomagot hozhat létre, míg egyetlen material slot túl nagy, nehezen kezelhető készletet eredményezhet. A megfelelő felosztás a memória-, teljesítmény- és exportigényektől függ.</p>`],
 ['Csatornák és beállítások készletenként',`<p>Minden Texture Setnek saját Layer Stackje és beállításai vannak. A csatornák és a felbontás a Texture Set Settings alatt kezelhetők; a mesh mapek ugyancsak ehhez a készlethez kapcsolódnak. A listában a készletek láthatósága, kijelölése és engedélyezése is befolyásolja, mit látsz és mit szerkesztesz.</p>`],
 ['Tervezési tanács',`<ul><li>Anyag szerint válaszd szét a felületeket, ha külön textúrázni és exportálni kell őket.</li><li>Ne hozz létre minden apró színkülönbséghez külön material slotot.</li><li>Ne feledd: egyszerre csak egy Texture Seten történik a tényleges festés.</li><li>Export előtt ellenőrizd, hogy minden szükséges Texture Set ki van-e jelölve.</li></ul>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/texture-set/texture-set-list']),
R('udim','mesh-uv','UDIM és UV Tiles workflow','Több UV-tile kezelése egy Texture Seten belül, nagyobb felbontású textúrázáshoz.','Közép','17 perc',['UDIM','UV Tiles','nagy felbontás'],['udim','uv tiles','1001','1002','tile','multi tile','uv tile mask','texture resolution'],[
 ['UV Tiles alapelve',`<p>Hagyományos UV workflow-ban az UV-tartomány ismétlődhet, UV Tiles esetén viszont minden tile külön textúrát kap. Ez lehetővé teszi, hogy egy nagy objektum több UV-tartományon keresztül nagyobb összfelbontást kapjon. A Painter UV Tiles rendszere az UDIM elnevezési konvenciót használja.</p><p>Azonos Texture Seten belül az UV Tiles egymás mellett jelenhetnek meg a 2D nézetben, és festhetőek lehetnek tile-ok között.</p>`],
 ['Mikor használd?',`<p>UDIM különösen hasznos filmes, látványtervezési és nagy felbontású asset workflow-ban, ahol a kamera közelről mutatja a felületet. Játékokban is alkalmazható, de csak akkor, ha a célengine, a shader, a memória- és streamingstratégia megfelelően kezeli.</p>`],
 ['Teljesítmény és export',`<p>A több tile több textúrafájlt, memóriát és exportidőt jelenthet. Az Adobe SSD-t javasol a munkafájlokhoz és a cache-hez, mert az UV Tile projektek terhelőek lehetnek. A Texture Set felbontását és tile-onkénti felbontását a tényleges igényhez igazítsd; ne adj minden tile-nak automatikusan maximális felbontást.</p><div class="callout warn">A Painter UV Tile támogatása nem garantálja, hogy minden játékengine és material graph ugyanúgy kezeli az UDIM textúrákat. Előre teszteld a célpipeline-t.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/features/uv-tiles/uv-tiles']),
R('reimport-auto-unwrap','mesh-uv','Mesh újraimportálása és Auto Unwrap','Hogyan frissítsd a geometriát, és mikor érdemes a Painter automatikus UV-kiosztását használni?','Közép','12 perc',['reimport','Auto Unwrap','UV javítás'],['reimport mesh','reload mesh','auto unwrap','automatic uv','hard surface','geometry update','uv changes'],[
 ['Újraimportálás',`<p>Modellezés közben gyakori, hogy módosul a geometria. A mesh újraimportálásakor figyelj a vertex sorrendre, a material assignmentekre, a UV-k változására és a Texture Setek megfeleltetésére. Ha a mesh topológiája vagy UV-kiosztása jelentősen megváltozik, előfordulhat, hogy a korábbi festés és a sütött mapek nem illeszkednek tökéletesen.</p><ol><li>Mentsd el a projektet.</li><li>Frissítsd a mesh fájlt a DCC-ben.</li><li>Painterben használd a mesh reimport funkciót.</li><li>Ellenőrizd a Texture Seteket, az UV-kat és a Layer Stack megjelenését.</li><li>Szükség esetén süsd újra a mesh mapeket, és javítsd a maszkok elhelyezését.</li></ol>`],
 ['Auto Unwrap',`<p>Az Auto Unwrap akkor hasznos, ha a mesh nem rendelkezik UV-val, vagy gyors teszteléshez szükséged van automatikus kiosztásra. A Painterben az Auto Unwrap módjai és beállításai a geometria jellegétől függően eltérő eredményt adhatnak. A végleges, kézzel optimalizált UV-kiosztás továbbra is jobb kontrollt ad a texel density, seam és packing felett.</p><p>A 12.1-es verzió új Hard Surface módot hozott az Auto Unwraphoz, amely a nem organikus, kemény felületekhez készült, és a kiadási jegyzetek szerint gyorsabb feldolgozást is kínálhat.</p>`],
 ['Mikor ne bízd automatikára?',`<p>Ha az objektum közelről látszik, fontosak a pontos UV-seamek, vagy a játékengine-ben a textúra méretét optimalizálnod kell, érdemes a DCC alkalmazásban kézzel megtervezni az UV-kat. Az automatikus megoldás jó kiindulópont, nem minden esetben végleges asset-UV.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-1','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/getting-started/project-creation']),
R('bake-alapok','baking','Mi az a baking és miért szükséges?','A high-poly információk leképezése a low-poly modell textúráira.','Kezdő','14 perc',['baking','high poly','low poly'],['bake','baking','mesh maps','high poly','low poly','sütés','mesh map'],[
 ['A bake lényege',`<p>A baking során a Painter a 3D geometria vagy a high-poly modell információit 2D textúrákba számolja. Ezeket a textúrákat a Painter <strong>mesh mapeknek</strong> nevezi. A mapek információt adnak a felület irányáról, görbületéről, környezeti takarásáról, pozíciójáról vagy azonosítóiról.</p><p>A leggyakoribb eset: egy részletes high-poly modellt egy optimalizált low-poly meshre sütünk. A textúrák a low-poly modellen illúzióként megőrzik a részletesség egy részét anélkül, hogy a rendereléshez minden high-poly poligont használni kellene.</p>`],
 ['Mire épülnek a Smart Maskok?',`<p>A Curvature map segíthet az éleken történő kopás maszkolásában, az Ambient Occlusion a szűk rések és érintkezési zónák jelölésében, a Position map pedig magasság vagy irány szerinti elosztást tesz lehetővé. A mesh mapek ezért nem pusztán exportfájlok: a Painter procedurális eszközeinek fontos bemenetei.</p>`],
 ['Alap munkafolyamat',`<ol><li>Importáld a megfelelő low-poly modellt.</li><li>Állítsd be a high-poly mesh-t, ha használsz ilyet.</li><li>Nyisd meg a Texture Set Settings panelt, majd a Bake Mesh Maps ablakot.</li><li>Válaszd ki a szükséges baker-eket és ellenőrizd a Common beállításokat.</li><li>Futtasd a bake-et, majd minden mapet külön vizsgálj át.</li><li>Hibás projekció vagy ray distance esetén javítsd a beállításokat, és süsd újra az érintett mapeket.</li></ol><div class="callout">A bakinget ne hagyd a textúrázás legvégére: a Smart Materialek és Generatorok minősége már a munka elején függ a jó mesh mapektől.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/how-to-bake-mesh-maps']),
R('mesh-maps','baking','Mesh mapek: AO, Curvature, Normal és ID','A legfontosabb baked mapek jelentése, felhasználása és korlátai.','Kezdő','18 perc',['AO','Curvature','Normal','ID map'],['ambient occlusion','ao','curvature','normal map','world space normal','id map','position','thickness','bent normals','height'],[
 ['A legfontosabb térképek',`<ul><li><strong>Normal:</strong> a felület normal irányának eltérését tartalmazza; a high-poly részletek megjelenítéséhez és későbbi normal workflow-khoz fontos.</li><li><strong>World Space Normal:</strong> a felület világkoordinátában értelmezett irányait kódolja, így irányfüggő maszkokhoz használható.</li><li><strong>Ambient Occlusion (AO):</strong> a geometria által takart, kevésbé megvilágított zónákat becsüli. Hasznos maszkokhoz és kiegészítő árnyékinformációhoz, de nem helyettesíti a valós dinamikus árnyékokat.</li><li><strong>Curvature:</strong> az élek és mélyedések görbületi információit írja le; edge wear és egyéb generátorok használják.</li><li><strong>Position:</strong> a felület helyzetét írja le a mesh bounding boxához viszonyítva; magasság- és iránymaszkokhoz praktikus.</li><li><strong>ID:</strong> színalapú részeket választ szét; gyors material mask készíthető belőle.</li><li><strong>Thickness:</strong> a felület vastagságára vonatkozó információ, például vékony részek vagy organikus anyagok esetén használható.</li></ul>`],
 ['Miért kell külön-külön ellenőrizni?',`<p>Egy rosszul beállított AO map túl sötét, foltos vagy túl széles árnyékokat hozhat létre. A Curvature hibája miatt az Edge Wear a rossz helyen jelenhet meg. A Normal map hibája pedig látszólag hibás geometriát vagy fénytörést okozhat. Ne csak a kész Smart Material eredményét nézd: a mesh mapeket közvetlenül is ellenőrizd.</p>`],
 ['Gyakorlati döntés',`<p>Nem szükséges minden projekthez minden mapet kisütni. Csak azt számold ki, amelyre a választott effekt vagy shader ténylegesen támaszkodik. Ez csökkentheti a bake időt és a projekt méretét.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/how-to-bake-mesh-maps','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/mesh-map-settings']),
R('bake-settings','baking','Baking beállítások és gyakori hibák','Ray distance, cage, antialiasing, dilation és mesh matching gyakorlatban.','Közép','20 perc',['ray distance','cage','dilation'],['bake settings','frontal distance','rear distance','ray distance','cage','antialiasing','dilation','padding','skew','projection'],[
 ['Ray distance és cage',`<p>A bake során a Painter sugarakkal vetíti át az információt. A <strong>frontal</strong> és <strong>rear distance</strong> határozza meg, milyen távolságon belül keressen találatot a low-poly felületről kifelé és befelé. Ha a távolság túl kicsi, hiányozhatnak a high-poly részletek; ha túl nagy, a sugarak nem kívánt részeket találhatnak el.</p><p>A cage egy olyan vetítőháló, amely meghatározza a sugarak kiindulási tartományát. Bonyolult, egymáshoz közeli alkatrészeknél a cage és a matching beállítások különösen fontosak.</p>`],
 ['Antialiasing és dilation',`<p>Az antialiasing csökkenti a pixeles éleket a baked textúrákon, de nagyobb érték számítási időt igényelhet. A dilation/padding kiterjeszti a felület színét az UV-szigetek szélein túl. Ha a padding kevés, mipmap vagy textúraszűrés mellett világos/dark seam csíkok jelenhetnek meg.</p>`],
 ['Tünet → lehetséges ok',`<ul><li><strong>Fekete vagy hiányzó folt:</strong> a ray distance nem éri el a high-poly-t, vagy hibás az objektum matching.</li><li><strong>Másik alkatrész részlete jelenik meg:</strong> túl nagy ray distance, rossz cage vagy hibás mesh párosítás.</li><li><strong>Hullámos normal:</strong> eltérő trianguláció, normálok vagy tangent space.</li><li><strong>UV-széleken csík:</strong> kevés padding, átfedő UV vagy nem megfelelő szűrés.</li><li><strong>AO túl erős:</strong> túl nagy occluder distance, self-occlusion vagy túl agresszív utólagos kompozitálás.</li></ul>`],
 ['Hatékony hibakeresés',`<p>Egyszerre csak egy beállítást változtass, és az érintett mapet süsd újra. Így tudni fogod, melyik módosítás oldotta meg a problémát. A nagy felbontású végleges bake előtt alacsonyabb mintaszámú teszt is hasznos lehet.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/mesh-map-settings']),
R('bake-match-id','baking','Match by Name és ID map workflow','Különálló alkatrészek biztonságos sütése, material ID-k és színválasztás.','Közép','15 perc',['Match by Name','ID map','alkatrészek'],['match by name','matching','id map','material color','mesh id','polygroup','file id','bake by name'],[
 ['Miért fontos a matching?',`<p>Összetett modelleknél a low-poly egyes részei közel lehetnek egymáshoz. Ha a bake nem megfelelően választja ki, hogy mely high-poly elemek tartoznak mely low-poly részekhez, átszivárgó részletek vagy hibás árnyékok jelenhetnek meg. A <strong>Match by Name</strong> elnevezési szabályok alapján párosítja a megfelelő részeket, így csökkenthető az idegen geometria hatása.</p>`],
 ['ID map forrásai',`<p>Az ID map többféle forrásból készülhet, például Material Color, Vertex Color, File ID vagy Mesh ID/Polygroup alapján. A forrást a modell előkészítéséhez igazítsd: ha a DCC-ben már külön material ID-k vannak, a Material Color logikus választás; ha külön színattribútumokat használsz, a Vertex Color is megfelelő lehet.</p>`],
 ['Tiszta ID színek',`<p>Az ID map célja az egyértelmű területi elkülönítés. Kerüld az antialiasing okozta kevert széleket, ha a Color Selection maszknak pontos határra van szüksége. A kapott maszkot mindig ellenőrizd, és szükség esetén szűkítsd vagy lágyítsd.</p><div class="callout">A 12.2.1 béta jegyzetében megjelent egy Match by Name alapú high-poly matching error vizualizáció. Ez béta funkció; ne tekintsd a stabil 12.2.0 részeként.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/how-to-bake-mesh-maps','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/mesh-map-settings','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/beta']),
R('skew-baking','baking','Skew correction és Auto-Rebaking (12.1)','A normálvetítésből eredő ferde vagy elcsúszó részletek javítása baking közben.','Haladó','16 perc',['Skew','Auto-Rebaking','baking 12.1'],['skew painting','skew correction','auto rebake','edge protection','paint skew','12.1'],[
 ['Mi az a skew?',`<p>A skew jelenség akkor fordulhat elő, amikor a bake sugáriránya és a high-poly felületi részlet viszonya miatt a részlet elcsúszva vagy torzulva kerül a low-poly normal mapre. Ez gyakran hosszúkás, ferdén futó vagy erősen eltérő felületeknél feltűnő.</p>`],
 ['Skew painting',`<p>A 12.1-es verzió baking workflow-ja bővült a skew correction festésével. A korrekciós információ közvetlenül a modellen festhető, és az Edge Protectionhez hasonló segédfunkciók támogatják a pontosabb javítást. Ez finom kontrollt ad olyan helyeken, ahol a globális bake beállítás mindenhol nem működne megfelelően.</p>`],
 ['Auto-Rebaking',`<p>Az Auto-Rebaking beállítással az adott mesh map automatikusan újrasülhet, amikor a hozzá tartozó baking paramétert módosítod. Ez gyorsítja az iterációt, különösen skew javítás közben. Érdemes csak a ténylegesen szerkesztett mapre bekapcsolni, mert folyamatosan újraszámoltatni minden térképet felesleges teljesítményterhelés lehet.</p><div class="callout warn">A 12.1 funkcióit ne keverd össze a 12.2 Cage Paintinggel: előbbi a skew korrekcióra, utóbbi a cage lokális eltolásának festésére fókuszál.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-1']),
R('cage-painting','baking','Cage Painting – a Painter 12.2 újdonsága','A bake cage lokális távolságának festése a low-poly modellen, a projekciós hibák célzott javításához.','Haladó','18 perc',['Cage Painting','12.2','baking'],['cage painting','paint cage','cage offset','baking 12.2','per pixel cage','strength','polygon fill cage'],[
 ['Mit old meg?',`<p>A 12.2-es verzió egyik fontos újdonsága a <strong>Cage Painting</strong>. A funkcióval nemcsak globális cage distance értéket állíthatsz, hanem a cage távolságát lokálisan, a modellen festve is módosíthatod. Így azok a területek javíthatók, ahol a high-poly kilóg a cage-ből, miközben a teljes mesh más részein már megfelelő a vetítés.</p>`],
 ['Működés',`<p>A Baking módban elérhető Paint Cage mód köztes textúrába írja a lokális offsetet, amely a bake során a cage mesh módosítására használódik. A Paint, Eraser és Polygon Fill eszközök használhatók a cage távolságának beállítására. A Strength paraméter adja meg a festés offsetértékét; a szokásos Size, Flow, Stroke Opacity és Spacing vezérlők is használhatók. A funkció támogatja a Symmetryt is.</p>`],
 ['Ajánlott workflow',`<ol><li>Először állítsd be a globális Cage Distance értéket.</li><li>Futtass egy teszt bake-et, és keresd meg a kilógó vagy hibásan vetített részeket.</li><li>Válts Paint Cage módra, és lokálisan módosítsd a cage távolságát.</li><li>Használd a Polygon Fill eszközt nagyobb mesh-részek gyors kijelölésére; a felugró Cage Strength csúszkával egy teljes rész gyorsan növelhető vagy csökkenthető.</li><li>Futtasd újra a bake-et, és ellenőrizd a Normal/AO eredményt.</li></ol><div class="callout">A Cage Painting nem helyettesíti a tiszta low/high poly párosítást. A lokális javítás akkor a leghasznosabb, ha az alap cage már közel jó, de néhány terület külön korrekciót igényel.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-2']),
R('channels','layers','PBR csatornák és Texture Set Settings','A Base Color, Metallic, Roughness, Normal, Height, Opacity és további csatornák szerepe.','Kezdő','18 perc',['channels','PBR','roughness'],['channel','base color','albedo','metallic','roughness','normal','height','opacity','ambient occlusion','coat','subsurface','texture set settings'],[
 ['A csatornák alapjai',`<ul><li><strong>Base Color:</strong> az anyag alapszíne. Ne fess bele olyan megvilágítási árnyékot vagy csillanást, amelyet a shadernek kell kiszámolnia.</li><li><strong>Metallic:</strong> a fémes/dielektrikum jelleg megadására szolgál. A legtöbb hagyományos metallic workflow-ban az érték többnyire 0 vagy 1 közötti, a köztes értékek nem univerzális „félfém” anyagot jelentenek.</li><li><strong>Roughness:</strong> a mikrofelület érdessége. A sima lakkozott felület alacsonyabb, a matt vagy érdes felület magasabb értéket igényel.</li><li><strong>Normal:</strong> felületi irányeltérés, amely a fény számítását módosítja.</li><li><strong>Height:</strong> magasságinformáció, amely shader- vagy tessellation/parallax workflow-ban ténylegesebb reliefet adhat; önmagában nem garantál geometriai kiemelkedést minden nézetben.</li><li><strong>Opacity:</strong> áttetszőségi/maszkolási érték, ha a shader támogatja.</li><li><strong>Ambient Occlusion:</strong> gyakran baked vagy kompozitált kiegészítő takarási információ; a felhasználása engine-függő.</li></ul>`],
 ['Csatornák engedélyezése',`<p>A Texture Set Settingsben adhatod hozzá vagy távolíthatod el az adott Texture Sethez tartozó csatornákat. A rendelkezésre álló csatornák a használt shaderhez kötődhetnek. A rétegcsatornákat a Layer Stack nézetválasztójában is megtekintheted, mivel egy réteg egyszerre több csatornát is tartalmazhat.</p>`],
 ['Mire figyelj?',`<p>A csatornákat mindig a célshader és a célengine elvárásai szerint kezeld. A Height, Normal és Displacement nem ugyanazt jelentik. A Roughness és Glossiness egymás inverz jellegű változatai, ezért a pipeline-ban tisztázd, melyiket várja a material. Az AO-t pedig ne égesd be automatikusan a Base Colorba, ha a célengine külön kezeli.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/texture-set/texture-set-list','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export']),
R('layer-stack','layers','Layer Stack: Paint, Fill, Folder és blending','A réteghierarchia felépítése, sorrendje, opacity és csatornánkénti keverése.','Kezdő','17 perc',['Layer Stack','Paint Layer','Fill Layer'],['layer stack','paint layer','fill layer','folder','group','opacity','blend mode','blending','layer order','duplicate'],[
 ['A rétegtípusok',`<ul><li><strong>Paint Layer:</strong> ecsettel és festőeszközökkel közvetlenül festhetsz rá.</li><li><strong>Fill Layer:</strong> egy vagy több csatornát egységes értékkel, anyaggal vagy procedurális forrással tölt ki. Nem közvetlen ecsetfestésre való; maszkkal és effektel szabályozható.</li><li><strong>Folder:</strong> rétegek csoportosítására szolgál, nagyobb anyagokat és munkaszakaszokat rendezhetsz vele.</li></ul>`],
 ['Sorrend és keverés',`<p>A Layer Stack alján lévő réteg kerül először a felületre, a feljebb lévő rétegek utána következnek. A rétegenkénti opacity és blending mode csatornánként is szabályozható. Ez azt jelenti, hogy ugyanaz a layer például a Base Colorra más keverési móddal hat, mint a Roughnessre.</p><p>A nézetválasztóval kiválaszthatod, mely csatornához tartozó bélyegképet, blend módot és opacity értéket nézed. Ez különösen hasznos, ha egy réteg csak egy adott csatornát módosít.</p>`],
 ['Rendezett rétegstruktúra',`<p>Használj értelmes csoportneveket, például <code>01_Base_Materials</code>, <code>02_Color_Variation</code>, <code>03_Wear</code>, <code>04_Dirt</code> és <code>05_Details</code>. A csoportokon belül is adj magyarázó neveket a Fill Layernek és maszkoknak. A rendezett stack később könnyebben módosítható, megosztható és optimalizálható.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/layer-stack/layer-stack','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/layer-stack/creating-layers']),
R('masks','layers','Maszkok: fekete, fehér, grayscale és color selection','A réteg hatásának korlátozása kézi festéssel vagy procedurális logikával.','Kezdő','16 perc',['mask','black mask','white mask'],['mask','black mask','white mask','grayscale','color selection','mask editor','opacity mask','hide reveal'],[
 ['A maszk működése',`<p>A maszk meghatározza, hol látszik a hozzá tartozó réteg. A fehér területek teljes hatást engednek, a fekete területek elrejtik azt, a szürke átmeneti erősséget ad. A maszk a réteg tartalmát nem törli, így a textúrázás nem destruktív marad.</p>`],
 ['White mask vagy Black mask?',`<p><strong>White Mask:</strong> a réteg teljes felületén láthatóvá válik, majd feketével elrejtheted a nem kívánt helyeket. Akkor praktikus, ha csak néhány zónát akarsz kizárni.</p><p><strong>Black Mask:</strong> kezdetben mindent elrejt, majd fehérrel felfested, hol hasson a réteg. Akkor ideális, ha csak meghatározott területeken jelenjen meg az anyag vagy effekt.</p>`],
 ['Kézi és procedurális maszk',`<p>Ecsettel egyedi formát rajzolhatsz, a Polygon Fill eszközzel UV/mesh részeket tölthetsz ki, Color Selectionnel pedig egy ID map színei alapján választhatsz felületeket. A Generatorok és Filterek a maszk alatt elhelyezve automatikus, újrahangolható mintázatot hoznak létre. A két módszert kombinálhatod: egy Generator alapot ad, Paint Effecttel pedig kézzel korrigálhatod.</p><div class="callout">Ne töröld ki a réteget, ha csak bizonyos helyeken nem kell látszania. Maszkkal megőrizheted a későbbi módosítás lehetőségét.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/features/smart-materials-and-masks']),
R('generators-filters','layers','Generators és Filters','Mesh mapekből épülő automatikus maszkok, valamint a rétegek módosító effektjei.','Közép','17 perc',['Generator','Filter','procedurális'],['generator','filter','procedural','curvature generator','ambient occlusion generator','position generator','levels','blur','warp','effect stack'],[
 ['Generators',`<p>A Generatorok a mesh topológiájából és a baked utility mapekből (például Position, Curvature, World Space Normal) hoznak létre maszkot vagy textúrát. Gyakori példa az edge wear, amely a Curvature map alapján az élekre helyez kopást. A Generator lehet a maszk vagy akár a layer része is.</p>`],
 ['Filters',`<p>A Filter egy bemenő rétegtartalmat vagy maszkot módosít. Ilyen például a blur, levels, warp vagy más Substance effekt. A Filterekkel finomíthatod a kontrasztot, elmoshatod a maszkot, torzíthatod a mintázatot vagy más vizuális hatást érhetsz el.</p>`],
 ['Helyes felépítés',`<ol><li>Hozz létre egy Fill Layer-t vagy egy maszkolni kívánt anyagréteget.</li><li>Adj hozzá maszkot, ha csak egyes részekre kell a hatás.</li><li>A maszkon jobb kattintással adj hozzá Generatort.</li><li>Válaszd ki a konkrét generátort a Properties panelen.</li><li>Állítsd be a kontrasztot, kopásmennyiséget és a szükséges bemeneti mapeket.</li><li>Paint Effecttel kézzel korrigáld az eredményt, ha a procedurális eloszlás túl szabályos.</li></ol><p>A Generator eredményét a bemeneti mesh mapek minősége korlátozza. Ha a Curvature map hibás, az edge wear sem lesz megbízható.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/effects/generators/generator']),
R('anchor-points','layers','Anchor Point – rétegek közötti kapcsolat','Korábban létrehozott réteg- vagy maszktartalom újrafelhasználása másik effekt bemeneteként.','Haladó','18 perc',['Anchor Point','hivatkozás','nonlinear workflow'],['anchor point','anchor','reference','fill layer','filter input','layer reference','mask reference'],[
 ['Mi az Anchor Point?',`<p>Az Anchor Point lehetővé teszi, hogy egy réteg vagy maszk tartalmát a Layer Stack más pontján hivatkozhatóvá tedd. Így egyetlen forrásrétegből több másik réteg vagy effekt is kiindulhat, különböző módosításokkal. Ez a Painter réteglogikáját nemlineárisabbá és újrafelhasználhatóbbá teszi.</p>`],
 ['Hogyan állítsd be?',`<ol><li>Jelöld ki azt a réteget vagy maszkot, amelynek tartalmát meg szeretnéd osztani.</li><li>Az Effects menüből adj hozzá Anchor Pointot.</li><li>Nevezd el úgy, hogy a funkciója később egyértelmű legyen.</li><li>Egy másik Fill Layer, Fill Effect vagy Substance Filter bemeneténél válaszd ki ezt az Anchor Pointot.</li><li>Az Anchor Pointot a hivatkozó réteg fölött/alatt elhelyezett rétegként kezeld a stack sorrendje szerint.</li></ol>`],
 ['Korlátozások',`<p>Az Anchor Point csak azon a Texture Seten belül hivatkozható, ahol létrehoztad. A rá hivatkozó elem számára csak az alatta található Anchor Pointok érhetők el; ha az Anchor Pointot a hivatkozó réteg fölé mozgatod, a hivatkozás megszakadhat. A Properties panel a kijelölt Anchor Pointnál megmutathatja, mely rétegek használják referenciaként.</p>`],
 ['Példa',`<p>Készíts egy alap karcolásmaszkot, amely meghatározza a kopás helyét. Ugyanerre az Anchor Pointra hivatkozhat egy Base Color fill, amely világosabb fémet mutat, és egy Roughness fill, amely a karcos zónákat simábbá teszi. Így a kopás színe és felületi tulajdonsága ugyanazt a forrásmaszkot követi.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/effects/anchor-point']),
R('polygon-fill','layers','Polygon Fill – gyors felületkijelölés (12.2)','Polygon, polygon loop és partial loop kitöltés; több csatorna és blending mód kezelése.','Közép','15 perc',['Polygon Fill','12.2','selection'],['polygon fill','polygon loop fill','partial polygon loop fill','shift a','visible polygons only','hit-test','symmetry','fill mode'],[
 ['A 12.2-es változás',`<p>A Painter 12.2 megújította a Polygon Fill eszközt. Az új kezelőfelület mellett két új loop-alapú kijelölési mód jelent meg: <strong>Polygon Loop Fill</strong>, amely teljes quad loopot tölthet ki, valamint a <strong>Partial Polygon Loop Fill</strong>, amely egy loop csak egy részét választja ki. A kijelölés útvonalát az eszköz vizuálisan is segíti.</p>`],
 ['Új kijelölési lehetőségek',`<ul><li><strong>Polygon Loop Fill:</strong> egy kattintással teljes quad loop tölthető; húzással az ellenkező irányba is kiterjeszthető.</li><li><strong>Partial Polygon Loop Fill:</strong> csak a loop egy részét tölti ki, húzással tovább bővíthető.</li><li><strong>Hit-test:</strong> szabályozza, hogyan kerülnek be a poligonok a kijelölésbe (Intersection, Contained center, Visible polygons only).</li><li><strong>Blending és Opacity:</strong> a Polygon Fill támogatja a Layer Stack blend módjait és opacity szabályozását.</li><li><strong>Több csatorna:</strong> a Material szekcióban engedélyezett több csatorna is egyszerre kitölthető.</li></ul>`],
 ['Hasznos gyorsbillentyű és korlát',`<p>A dokumentáció szerint a <code>Shift + A</code> ideiglenesen Polygon Loop Fill módra válthat, illetve a <code>A</code> nyomva tartásával visszaállítható az előző stroke folytatása. A loop módok a symmetryvel is működnek, de a radiális szimmetria kevésbé megbízható lehet.</p><div class="callout">A Polygon Fill az aktív Texture Set geometriájára korlátozódik. Ha másik Texture Sethez tartozó poligont próbálsz kiválasztani, az eszköz ezt tiltottként jelzi.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-2']),
R('flatten-layers','layers','Layer Flattening – összeolvasztás 12.0-tól','Rétegcsoport lapítása és a kimenet közvetlen exportja, az eredeti rétegek megőrzése mellett.','Közép','12 perc',['Flatten','12.0','optimalizálás'],['flatten layers','flatten group','ctrl m','cmd m','export flattened','batch operations','layer merge'],[
 ['Mit csinál a Flatten?',`<p>A 12.0 verzióban megjelent Flatten művelet a kijelölt layer group vagy tartalom összesített, lapított másolatát hozza létre. A forráscsoport automatikusan letiltott állapotba kerül, de megmarad, így később visszaállítható vagy Smart Materialként elmenthető. Ez gyors iterációt tesz lehetővé anélkül, hogy azonnal destruktívan törölnéd az eredeti rétegeket.</p>`],
 ['Gyors művelet',`<p>Rétegek kijelölése után csoportosítsd őket (<code>Ctrl/Cmd + G</code>), majd a Layer Stack helyi menüjében vagy a <code>Ctrl/Cmd + M</code> gyorsbillentyűvel készíts lapított másolatot. A lapított tartalmat közvetlenül lemezre is exportálhatod.</p>`],
 ['Mikor hasznos?',`<ul><li>Nagy, összetett rétegcsoportból gyorsan készítenél textúramásolatot.</li><li>Külső alkalmazásban szeretnél iterálni egy adott maszk vagy réteg eredményével.</li><li>Batch művelettel több layer, group vagy mask tartalmát szeretnéd egyszerre lapítani vagy exportálni.</li><li>Meg akarod tartani az eredeti, szerkeszthető stack-et biztonsági másolatként.</li></ul><div class="callout warn">A Flatten eredmény már nem ugyanúgy szerkeszthető, mint az eredeti réteghierarchia. A forráscsoportot csak akkor töröld, ha biztosan nincs rá szükséged.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-0']),
R('smart-materials','anyagok','Smart Materials használata és testreszabása','Összetett anyag-előbeállítások beillesztése, meshre adaptálása és saját változat mentése.','Kezdő','17 perc',['Smart Material','material','preset'],['smart material','smart materials','preset','shelf','asset','material layers','adapt mesh','procedural material'],[
 ['Mi a Smart Material?',`<p>A Smart Material több rétegből, maszkból, effektből és paraméterből álló előre összeállított anyagstruktúra. Nem pusztán egyetlen Base Color/Roughness textúra: a benne lévő generátorok és mesh map alapú maszkok a célmesh topológiájához igazíthatják a megjelenést.</p>`],
 ['Hozzáadás',`<p>A Smart Materialt az Assets/Shelf panelről a Layer Stackbe húzhatod, vagy a Layer Stack dedikált Smart Material gombjával választhatod ki. A Smart Mask ezzel szemben csak az effect stackben használható; ez fontos különbség.</p>`],
 ['Testreszabás',`<p>Hozzáadás után bontsd ki a csoportot, és vizsgáld meg, mely rétegek felelnek a színért, roughnessért, kopásért és szennyeződésért. Ne csak az egész Smart Material opacity-jét állítsd: a belső maszkok és Fill Layerek módosításával természetesebb és kontrolláltabb eredményt kapsz.</p><div class="callout warn">Az Adobe dokumentációja megjegyzi: a Stackbe helyezett Smart Material eredeti forrása később nem feltétlenül azonosítható vissza egyetlen művelettel. Frissítés esetén a struktúrát manuálisan kell összevetni, az egyes resource-ok pedig Resources Updaterrel frissíthetők.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/features/smart-materials-and-masks']),
R('edge-wear','anyagok','Edge Wear, kopás és szennyeződés','Életszerű anyaghasználati nyomok felépítése Curvature, AO, Position és kézi maszkok segítségével.','Közép','20 perc',['edge wear','kopás','dirt'],['edge wear','wear','dirt','grunge','curvature','ambient occlusion','ao','position','rust','scratch','weathering'],[
 ['Ne csak a generátorra bízd',`<p>Az Edge Wear és a Dirt Generator gyors kiindulópont, de önmagában gyakran túl egyenletes, zajos vagy indokolatlan mintázatot ad. A valós kopás oka legyen értelmezhető: érintkezés, súrlódás, karbantartás, víz, por, kézhasználat vagy környezeti kitettség.</p>`],
 ['Réteges anyaglogika',`<ol><li>Hozd létre az alapfestést vagy alapfémet.</li><li>Adj hozzá egy külön Fill Layert a kopott fémhez, majd Black Masket.</li><li>A maszkra helyezz Curvature alapú edge wear generátort.</li><li>Változtasd a kopás mennyiségét, kontrasztját és szélességét.</li><li>Paint Effecttel töröld a véletlenszerű helyeken megjelenő kopást, és kézzel erősítsd az érintkezési pontokon.</li><li>Külön rétegben építsd fel a port, olajat, rozsdát vagy lerakódást, a felület anyagának megfelelő Roughness és Height értékekkel.</li></ol>`],
 ['Mik a túlzás jelei?',`<ul><li>Minden él ugyanolyan mértékben kopott.</li><li>A rozsda és a kosz díszítő mintának tűnik, nem környezeti hatásnak.</li><li>A karcolások túl nagyok a tárgy fizikai méretéhez képest.</li><li>A Roughness nem követi a felületi állapotot.</li><li>A kopás olyan helyen van, ahol a használat nem indokolja.</li></ul><p>A valósághűséghez a kopást a funkcióhoz és a használati történethez igazítsd, ne pusztán a látványos kontraszthoz.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/effects/generators/generator']),
R('brush-tools','anyagok','Brush, Alpha, Stencil és Particle eszközök','Kézi részletek, minták, sablonok és részecskealapú stroke-ok használata.','Kezdő','15 perc',['Brush','Alpha','Stencil'],['brush','alpha','stencil','particle brush','stroke','flow','spacing','size','projection painting'],[
 ['Ecset paraméterek',`<p>A Brush Size a stroke szélességét, a Flow a festék felhalmozódását, az Opacity a stroke áttetszőségét, a Spacing pedig az egymást követő ecsetlenyomatok távolságát szabályozza. A pontos elnevezések és elérhetőség az aktív eszköztől függhetnek.</p>`],
 ['Alpha és Stencil',`<p>Az Alpha az ecsetlenyomat alakját szabályozó szürkeárnyalatos forma. A Stencil egy nagyobb vetített sablon, amelyen keresztül festhetsz. Használhatod jelölésekhez, kopásmintákhoz, ismétlődő mintázatokhoz vagy egyedi felületi részletekhez. A vetítés méretét és irányát a 3D modellen is ellenőrizd.</p>`],
 ['Particle alapú ecset',`<p>A Particle Brush vagy részecskealapú stroke összetettebb, szimulált mozgással helyezi el a festéket. Inkább különleges felületi hatásokhoz, szóródó anyaghoz és organikus variációhoz praktikus, nem minden hard-surface textúrázási feladathoz ideális.</p><div class="callout">A kézi ecsetelésnél használd a 3D és 2D nézetet együtt, és külön rétegen dolgozz, hogy az egyedi részletek könnyen módosíthatók maradjanak.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/layer-stack/creating-layers']),
R('height-normal','anyagok','Height vs Normal: mikor melyiket használd?','A magassági információ, a normal map és a tényleges geometriai displacement közötti különbség.','Közép','14 perc',['Height','Normal','Displacement'],['height','normal','displacement','bump','parallax','surface detail','normal map'],[
 ['Normal map',`<p>A Normal Map a felület látszólagos irányait módosítja a fény számításához. Apró horpadásokat, karcokat és finom domborzati részleteket képes megjeleníteni anélkül, hogy a mesh valóban megváltozna. A nézetfüggő sziluett azonban nem változik tőle.</p>`],
 ['Height csatorna',`<p>A Height egy magassági mezőt tárol, amelyet a Painter shaderje megjeleníthet reliefként, illetve más csatornákkal kombinálhat. A végső célalkalmazásban a Height értelmezése a shadertől függ: parallax, displacement vagy más módszer használható, de nem feltételezhető automatikusan, hogy a textúra tényleges geometriát hoz létre.</p>`],
 ['Együtt használat',`<p>A finom részleteket gyakran Normal, a nagyobb, lassabban változó felületi reliefet Height csatornával építik fel. A túl nagy Height érték átfedést, törést vagy természetellenes sziluetthatást okozhat. Az exportnál mindig egyeztesd a csatornák nevét, irányát, erősségét és a célengine shaderének elvárását.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/texture-set/texture-set-list']),
R('projection-decals','anyagok','Projection, Warp és decal elhelyezés','Logók, feliratok, matricák és képi textúrák felhelyezése görbült felületekre.','Közép','15 perc',['Projection','Warp','decal'],['projection','warp projection','warp to geometry','decal','stencil','image projection','text label','logo'],[
 ['Projekció alapjai',`<p>A projekcióval egy képi erőforrást vagy mintát vetíthetsz a modell felületére. Ez gyors módszer logók, címkék, feliratok és egyedi textúrarészletek elhelyezésére. A projekció transzformációjával méretezheted, forgathatod és pozicionálhatod a tartalmat.</p>`],
 ['Warp to Geometry – 12.0',`<p>A Painter 12.0 új Warp to Geometry módja a warp projekciót a mesh felületéhez tudja igazítani. Bekapcsolva a vetítés követi az alatta lévő felület görbületét és topológiáját, így összetett vagy görbült felületeken kevesebb kézi korrekció szükséges. A rácspontok mozgatásakor a mód igyekszik megőrizni a korábban beállított deformációt.</p>`],
 ['Tipikus hiba',`<p>Ha a decal a 3D modell egyik oldalán jól látszik, a másikon viszont torzul, ellenőrizd a projekciós irányt és a mesh görbületét. A végleges eredményt mindig 3D-ben és UV nézetben is vizsgáld meg. A feliratoknál ügyelj arra, hogy a textúra felbontása elegendő maradjon az olvashatósághoz.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-0']),
R('prop-workflow','workflow','Teljes prop textúrázási workflow','Egy kisebb játékbeli tárgy textúrázásának ajánlott lépései a mesh előkészítéstől az exportig.','Közép','25 perc',['prop','pipeline','workflow'],['prop texturing','workflow','game asset','pipeline','radio','tool','asset texturing'],[
 ['1. Előkészítés',`<p>Határozd meg a tárgy anyagait, a célengine-t, a textúrafelbontást és a Texture Setek számát. Ellenőrizd a low-poly geometriát, a UV-kat, a material ID-kat és a high-poly párosítást. Mentsd el a Painter projektet beszédes néven.</p>`],
 ['2. Bake és alapanyag',`<p>Süsd ki a szükséges mesh mapeket, majd ellenőrizd a Normal, AO, Curvature és ID eredményeket. Hozd létre a fő anyagokat Fill Layerekkel: festett fém, csupasz fém, gumi, műanyag, üveg vagy fa. A Metallic és Roughness csatornákat az anyagtulajdonságok alapján állítsd be, ne csak a szín alapján.</p>`],
 ['3. Felületi történet',`<p>Építsd fel a használati nyomokat külön rétegcsoportokban. A kopást a fogási és érintkezési helyekre koncentráld; a port a vízszintes és kevésbé tisztított részekre; az olajat és zsírt a mozgó illesztések közelébe. Használj Generator alapot, majd kézzel korrigáld a maszkot.</p>`],
 ['4. Részletek és review',`<p>Helyezd el a feliratokat, matricákat, csavarjelöléseket és egyedi karcokat. Vizsgáld a modellt több nézetből, semleges környezetben. Ellenőrizd az UV seam-eket, a roughness folytonosságát és a texel density-t. A túl sok apró zaj csökkentheti a tárgy olvashatóságát.</p>`],
 ['5. Export',`<p>Használd a célengine-hez illeszkedő Output Template-et. Exportálás után importáld a textúrákat egy tesztmaterialba, és ellenőrizd, hogy a Normal irány, a csatornapakolás és a színtér helyes-e.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/how-to-bake-mesh-maps']),
R('hard-surface','workflow','Hard-surface objektumok textúrázása','Éles peremek, bevel, panelvonalak, festett fém, karcok és gyártási részletek.','Közép','19 perc',['Hard Surface','metal','edge wear'],['hard surface','metal','painted metal','bevel','panel line','edge wear','scratch','industrial','mechanical'],[
 ['A bevel szerepe',`<p>A hard-surface anyagok megjelenését nagyban meghatározzák a bevel élek és a helyes normal shading. A túl éles, fizikailag nulla szélességű élek kevés fényt fognak, ezért nehéz lesz rajtuk természetes csillanást látni. A high-poly bake a bevel részleteit átviheti a low-poly felületre, de csak akkor, ha a cage és a matching helyes.</p>`],
 ['Anyagok rétegezése',`<p>Építs külön réteget a festett alapfémnek, a kopott alatta lévő fémnek, az oxidációnak vagy szennyeződésnek és a jelöléseknek. Az edge wear legyen arányos a tárgy léptékével. A festékréteg kopása ne legyen egyenletesen minden élen: a kiálló részeken, csatlakozásoknál és gyakran megfogott pontokon intenzívebb lehet.</p>`],
 ['Ipari részletek',`<p>A csavarok, csatlakozók, panelvonalak és kezelőfeliratok segítik a funkció olvashatóságát. Ezeket a részleteket külön rétegben kezeld, hogy a kontraszt és az elhelyezés könnyen módosítható legyen. A valóságos méretekhez igazított karcok és porrétegek sokkal hitelesebbek, mint a véletlenszerű grunge.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/features/smart-materials-and-masks']),
R('organic-workflow','workflow','Organikus felületek és természetes anyagok','Fa, bőr, kő, textil és szerves felületek változatossága.','Közép','18 perc',['organikus','wood','fabric'],['organic','wood','leather','stone','fabric','skin','natural material','roughness variation'],[
 ['Anyagkarakter',`<p>Az organikus felületeknél a felület változása gyakran nem szabályos, de nem is teljesen véletlenszerű. A fa erezete irányt követ, a bőr gyűrődései a feszülési irányokhoz igazodnak, a textil szövetszerkezete ismétlődő, a kő szemcsézettsége pedig lépték- és rétegszerű variációt mutat.</p>`],
 ['Módszerek',`<p>Használj Fill Layer alapú anyagokat, tile-olható textúrákat és maszkokat, majd a mintát projekcióval vagy UV transzformációval igazítsd a felülethez. A Roughness változatossága sokszor többet ad a hitelességhez, mint a túl erős Base Color zaj. Height és Normal részletekkel csak a megfelelő léptékű reliefet építsd fel.</p>`],
 ['A lépték ellenőrzése',`<p>Mindig a teljes objektum méretéhez viszonyítva ellenőrizd a mintázatot. Egy túl nagy faerezet vagy textilszál mikroméretben hiteltelen, egy túl apró kőszemcse pedig zajként olvad össze a célképernyőn. Nézd meg távolabbról is, ahol az anyag fő karakterének még olvashatónak kell maradnia.</p>`]
],[]),
R('color-management','workflow','PBR ellenőrzés és színkezelés','Base Color, kijelzőprofil, shader és viewport eltérések kezelése.','Haladó','16 perc',['PBR review','color management'],['color management','color space','base color','display','sRGB','linear','shader mismatch','viewport'],[
 ['Színkezelés alapja',`<p>A Base Color és más színcsatornák kezelése eltérhet a nem színjellegű adatokétól. Az Adobe dokumentációja külön jelzi, hogy a color management nem minden csatornára vonatkozik ugyanúgy: a Base Color színkezelt, míg például Roughness, Metallic, Normal és Height jellegű adatcsatornák nem színként értelmezendők.</p>`],
 ['Miért néz ki másként az engine-ben?',`<p>A Painter viewport és a célengine eltérő shaderrel, tone mappinggel, fényforrással és színkezeléssel dolgozhat. Ha a textúra színei eltérnek, ne azonnal a Base Color textúrát módosítsd. Először egyeztesd a megvilágítást, a shader modellt, az input texture színterét és a post-process beállításokat.</p>`],
 ['Review checklist',`<ul><li>Base Color textúra megfelelő színtérben van-e importálva?</li><li>Roughness/Metallic/Normal adatként, nem színként kezelődik-e?</li><li>A Normal map formátuma a célengine konvencióját követi-e?</li><li>A material shader csatornái és a Painter projekt shaderének elvárásai megfelelnek-e?</li><li>A fény és a kamera beállításai összehasonlíthatók-e?</li></ul>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/features/color-management/color-management']),
R('export-basics','export','Export Textures – alapbeállítások','Textúrák exportálása, Texture Set kiválasztása, felbontás, formátum és kimeneti útvonal.','Kezdő','16 perc',['export','textures','resolution'],['export textures','ctrl shift e','output template','texture resolution','png','tga','exr','bit depth','file format'],[
 ['Export megnyitása',`<p>A Textures export ablakot a <strong>File &gt; Export Textures</strong> menüből vagy a <code>Ctrl + Shift + E</code> gyorsbillentyűvel nyithatod meg. Az ablak három fő területet kezel: Export Settings, Output Templates és List of Exports.</p>`],
 ['Export Settings',`<p>Válaszd ki, mely Texture Setek exportálódjanak. A Global Settings segítségével közös beállítást adhatsz több készletnek, az egyedi Texture Set beállítás pedig felülírhatja a globális értéket. Add meg a kimeneti méretet, a fájlformátumot, bit depth-et és a mentési útvonalat. A beállításokat a projektben is elmentheted.</p>`],
 ['Exportálás ellenőrzése',`<ol><li>Válaszd ki a célplatformnak megfelelő Output Template-et.</li><li>Ellenőrizd, hogy a szükséges Texture Setek exportja engedélyezett.</li><li>Vizsgáld meg a textúraméretet, formátumot és csatornapakolást.</li><li>Indítsd el az exportot.</li><li>A List of Exports fülön ellenőrizd az eredményt és az esetleges hibákat.</li><li>Nyisd meg a kimeneti mappát, és ellenőrizd a fájlneveket és textúrákat.</li></ol>`],
 ['Mentési logika',`<p>Az Output Template határozza meg többek között a kimeneti textúrák nevét, a csatornák összepakolását és az exportált fájlok formátumát. A Painter több előre elkészített sablont is ad gyakori DCC- és engine-workflow-khoz.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export-window/export-window']),
R('export-templates','export','Output Template-ek és channel packing','Egyedi export preset létrehozása, textúranév-konvenció és több adatcsatorna egy fájlba rendezése.','Közép','18 perc',['Output Template','packing','preset'],['output template','output templates','channel packing','orm','rma','export preset','texture naming','converted map'],[
 ['Mi az Output Template?',`<p>Az Output Template határozza meg, hogy a Painter milyen textúrákat készítsen, azok milyen néven és formátumban jelenjenek meg, valamint mely csatornák kerüljenek egy-egy fájl különböző színcsatornáiba. A sablon bal oldalán a preset lista, középen a kimeneti textúralista, jobb oldalon a felhasználható csatornák és konvertált textúrák találhatók.</p>`],
 ['Channel packing',`<p>Játékengine-ekben gyakori, hogy több grayscale térképet egyetlen RGB textúrába csomagolnak. Például egy projekt használhat AO, Roughness és Metallic csatornát egy RGB fájlban (gyakran ORM néven emlegetett konvenció). A pontos sorrend engine- és shaderfüggő, ezért mindig dokumentáld és ellenőrizd a material graphban.</p><pre>Példa – csak konvenció, nem univerzális szabály:
R = Ambient Occlusion
G = Roughness
B = Metallic</pre>`],
 ['Saját sablon létrehozása',`<ol><li>Nyisd meg az Export Textures ablakot, majd az Output Templates fület.</li><li>Válassz egy hasonló presetet, és duplikáld.</li><li>Nevezd el a projekt vagy engine szerint.</li><li>Hozd létre a kimeneti textúrákat és állítsd be a fájlnév-konvenciót.</li><li>Rendeld hozzá a megfelelő csatornákat és converted mapeket.</li><li>Mentsd el, majd készíts egy próbaexportot.</li></ol><p>A saját sablonok külön fájlként tárolhatók, így csapattagokkal is megoszthatók.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/output-templates/creating-export-presets','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export-window/output-templates']),
R('unreal-export','export','Unreal Engine 5 export workflow','Base Color, Normal, ORM vagy különálló mapek importja és material bekötése Unrealben.','Közép','19 perc',['Unreal Engine','UE5','normal map'],['unreal','ue5','unreal engine','orm','normal directx','base color','roughness','metallic','ambient occlusion','texture import'],[
 ['A kimeneti textúrák',`<p>Unreal Engine workflow-hoz készíts a materialod által elvárt textúrákat: tipikusan Base Color, Normal és Roughness/Metallic/AO külön vagy packed formában. A pontos export presetet mindig az aktuális UE material graphodhoz igazítsd. Ha ORM textúrát használsz, ellenőrizd az RGB csatornák sorrendjét, mert ez nem minden projektben egységes.</p>`],
 ['Normal map konvenció',`<p>A Painter képes OpenGL és DirectX normal map változatok kezelésére és exportjára. Unreal projektekben a DirectX jellegű normal convention elterjedt; ha a normálmap zöld csatornája fordított, a felületi megvilágítás hibásnak látszhat. Ne találgatással javíts: ellenőrizd a célengine importbeállítását és a Painter export template-et.</p>`],
 ['Import Unrealbe',`<ol><li>Importáld a textúrákat a Content Browserbe.</li><li>Ellenőrizd a textúra típusát: a Base Color színtextúra, a Normal normal map, a packed maszk pedig lineáris adat.</li><li>Kapcsold ki a sRGB-t a nem színjellegű packed mapeken, ha az adott textúratípus ezt igényli.</li><li>Hozz létre Materialt, és kösd be a Base Color, Normal, Roughness, Metallic és AO csatornákat.</li><li>Ellenőrizd a materialt valós játéktérben, különböző fények és kameratávolságok mellett.</li></ol>`],
 ['Gyakori hibák',`<ul><li>Fordított zöld csatorna a Normal mapen.</li><li>Rossz ORM csatornasorrend.</li><li>sRGB bekapcsolva adattextúrákon.</li><li>Túl magas felbontás indokolatlanul sok texture memoryval.</li><li>A Painter és Unreal material paraméterei eltérő skálán vagy shaderlogikán működnek.</li></ul>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export-window/output-templates']),
R('unity-export','export','Unity export workflow','Textúrakimenetek, Normal map importtípus és material csatornák ellenőrzése Unityben.','Közép','14 perc',['Unity','export','material'],['unity','unity engine','normal map','metallic smoothness','roughness','texture import settings','export preset'],[
 ['Export és material logika',`<p>Unity pipeline-ban a célshader határozza meg, milyen textúrákra és csatornapakolásra van szükség. A Standard vagy URP/HDRP shader beállításai eltérhetnek, ezért az export presetet ne tekintsd univerzálisnak. A Roughness/Metallic workflow egyes shaderben Smoothness/Metallic megoldással jelenik meg; a Roughness gyakran a Smoothness inverze.</p>`],
 ['Import ellenőrzése',`<p>A Normal mapet Unityben állítsd Normal Map típusra, a szín- és adattextúrákat pedig a szerepüknek megfelelő importbeállítással kezeld. Packed grayscale adatcsatornáknál figyelj a színtérre és arra, hogy a shader a megfelelő csatornát olvassa-e.</p>`],
 ['Gyors validáció',`<ol><li>Állíts össze egy tesztmaterialt a célshaderrel.</li><li>Kösd be a Base Color és Normal textúrát.</li><li>Ellenőrizd a Metallic/Smoothness vagy Roughness leképezést.</li><li>Vizsgáld a materialt több fényforrásnál.</li><li>Hasonlítsd össze a Painter viewporttal, de a célengine-ben véglegesítsd az értékeket.</li></ol>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export']),
R('project-backup','export','Projektmentés, backup és átadás','SPP fájl, forrásmesh, külső erőforrások, exportok és csapatmunka biztonságos kezelése.','Kezdő','12 perc',['SPP','backup','projektátadás'],['spp','project file','backup','autosave','resource','assets','archive','team handoff','source mesh'],[
 ['A projekt nem csak a textúrafájl',`<p>A Painter natív projektfájlja (<code>.spp</code>) megőrzi a réteghierarchiát, maszkokat, effektet és a munkaállapotot. A teljes projektátadáshoz azonban a forrásmesh-re, az egyedi importált resource-okra és a használt kiegészítő fájlokra is szükség lehet. Ne csak a végleges PNG/TGA textúrákat tartsd meg, ha később újra szerkeszteni szeretnél.</p>`],
 ['Javasolt mappastruktúra',`<pre>Asset_Radio/
  Source/
    Radio_LP.fbx
    Radio_HP.fbx
  Painter/
    Radio_Texturing.spp
    Assets_Custom/
  Export/
    UE5/
    Preview/
  Docs/
    texture_spec.txt
    changelog.txt</pre>`],
 ['Biztonságos átadás',`<ul><li>Mentés előtt ellenőrizd, hogy nincs-e hiányzó külső resource.</li><li>Készíts verziózott mentést nagyobb módosítások előtt.</li><li>Az export presetet is add át, ha egyedi.</li><li>Rögzítsd a Painter verzióját és a shader/pipeline megkötéseket.</li><li>Írd le a packed map csatornasorrendjét és a Normal konvenciót.</li></ul>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/features/plugins/plugins']),
R('openpbr','halado','OpenPBR a Substance Painter 2026-ban','Az újabb, alkalmazások közötti konzisztenciát célzó PBR anyagmodell alapjai és migrációs szempontjai.','Haladó','18 perc',['OpenPBR','shader','2026'],['openpbr','open pbr','asm','adobe standard material','shader migration','material model','coat','subsurface','translucency'],[
 ['Mi az OpenPBR?',`<p>Az OpenPBR egy nyílt, fizikailag alapú felületi shading modell, amelynek célja, hogy az anyagok különböző 3D alkalmazásokban és renderelőkben következetesebben legyenek leírhatók. A modell egységesebb paraméterezést céloz, és olyan rétegezett tulajdonságokat is kezelhet, mint például a coat, subsurface vagy más fejlettebb anyaghatások.</p><p>A Painter 12.1 támogatást adott az OpenPBR material definícióhoz. A 12.0 új projektek létrehozásakor már kiemelten kezelte az OpenPBR-t, a 12.1 pedig tovább bővítette ezt a workflow-t.</p>`],
 ['ASM és OpenPBR nem egy kattintásos csere',`<p>A régi Adobe Standard Material (ASM) projektek megnyitásakor megőrzik a jelenlegi shaderüket. Az Adobe dokumentációja szerint nincs automatikus ASM → OpenPBR konverzió. Manuális átállásnál válaszd ki az OpenPBR shadert, add hozzá a szükséges OpenPBR csatornákat a Texture Set Settingsben, majd ellenőrizd a rétegeket, hogy a megfelelő csatornákra írnak-e.</p>`],
 ['Mikor válaszd?',`<p>Új, több alkalmazás között mozgó material pipeline esetén az OpenPBR jó kiindulópont lehet, de mindig teszteld a célalkalmazás tényleges implementációját. Az OpenPBR támogatás nem feltétlenül jelenti minden specifikációs funkció teljes körű megvalósítását. Ha a csapat meglévő engine shaderre és ASM-alapú assetekre épít, a kompatibilitás és a migráció költsége fontosabb lehet, mint a shader újabb neve.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-1','https://experienceleague.adobe.com/en/docs/substance-3d/general-knowledge/openpbr/openpbr-overview','https://experienceleague.adobe.com/en/docs/substance-3d/general-knowledge/openpbr/openpbr-faq']),
R('python-api','halado','Python API, scriptek és automatizálás','Painter projektek és textúraexport automatizálása Python API-val; plugin és script alapok.','Haladó','20 perc',['Python API','automatizálás','plugin'],['python api','python','scripting','plugin','automation','export module','project module','textureset module','substance_painter'],[
 ['Mit lehet automatizálni?',`<p>A Substance 3D Painter Python API hozzáférést biztosít a Painter funkcióinak és felületének egy részéhez. A dokumentáció olyan területeket sorol fel, mint a projektkezelés, export, baking, layer stack, Texture Setek, resource-ok, események és UI. A Python API használható ismétlődő exportfeladatokhoz, projektkonfigurációhoz és saját eszközök készítéséhez.</p>`],
 ['Első lépések',`<ol><li>Nyisd meg a Painter Help menüjéből a scripting/API dokumentációt.</li><li>Ismerkedj meg a <code>substance_painter</code> csomag modulszerkezetével.</li><li>Kezdj egyszerű, biztonságos próbával, például logolással vagy egy exportbeállítás kiolvasásával.</li><li>Ezután építs egy kis feladatot, amely egy Texture Set csatornáit exportálja egy adott preset alapján.</li><li>Hibakezelést és naplózást tegyél minden fájlművelet köré.</li></ol>`],
 ['Python vagy JavaScript plugin?',`<p>A Painter pluginrendszere a hivatalos leírás szerint JavaScript és QML használatával is bővíthető, míg a külön Python API scriptelési és automatizálási feladatokra ad felületet. Ne keverd össze a két kiterjesztési modellt: a cél és a támogatott API eltérhet. Egy csapaton belüli automatizálásnál mindig rögzítsd, mely Painter verzióval tesztelted a scriptet.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-dev/painter-python/api/api-overview','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/features/plugins/plugins','https://experienceleague.adobe.com/en/docs/substance-3d-dev/painter-python/substance-3d-painter-python']),
R('performance','halado','Teljesítmény és nagy projektek optimalizálása','Felbontás, Texture Set mennyiség, cache, UDIM, viewport és erőforráskezelés.','Közép','15 perc',['performance','VRAM','cache'],['performance','optimization','vram','gpu memory','cache','ssd','texture resolution','udim performance','large project'],[
 ['Első számú optimalizálási pontok',`<ul><li><strong>Felbontás:</strong> munka közben használj kisebb felbontást, majd a végső export előtt emeld meg, ha szükséges.</li><li><strong>Texture Setek:</strong> csak indokolt anyaghatárokhoz hozz létre külön készletet.</li><li><strong>UDIM:</strong> csak ott használd, ahol a nagyobb texel density indokolt.</li><li><strong>Mesh mapek:</strong> csak a ténylegesen használt bake mapeket számold ki.</li><li><strong>Layer Stack:</strong> a feleslegesen komplex, egymásra halmozott effekt- és generátorláncokat egyszerűsítsd.</li><li><strong>Cache:</strong> lehetőleg gyors SSD-n legyen a projektek és cache állománya.</li></ul>`],
 ['Diagnosztika',`<p>Ha a viewport akadozik, először különítsd el, hogy a probléma a GPU memóriából, a nagy felbontású textúrákból, a komplex effektláncból vagy a projekt betöltéséből ered-e. Teszteld ideiglenesen a felbontás csökkentésével, a nehéz layer groupok kikapcsolásával és a nem használt Texture Setek kizárásával.</p>`],
 ['2026-os megjegyzés',`<p>A Painter 12.0 kiadási jegyzete javított integrált GPU/unified memory felismerést említ, amely pontosabb videomemória-detekciót és kevesebb grafikai problémát céloz. Ez nem jelenti azt, hogy minden integrált GPU-val minden projekt problémamentesen fut: a projektméret, driver és memória továbbra is számít.</p>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-0','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/features/uv-tiles/uv-tiles']),
R('troubleshooting','halado','Hibakeresési útmutató: 12 gyakori probléma','Gyors diagnosztika a bake, UV, maszk, normal, export és shader eltérésekhez.','Közép','18 perc',['troubleshooting','hibakeresés','checklist'],['troubleshooting','error','problem','issue','seam','black texture','normal artifacts','missing texture','generator not working','export error'],[
 ['A hiba forrásának leszűkítése',`<p>Először döntsd el, hogy a hiba már a Painter projektben látszik-e, csak export után jelentkezik, vagy kizárólag a célengine-ben jelenik meg. Ez a három eset eltérő hibaforrásra utal. Ha csak Unrealben vagy Unityben hibás, ne a Painter rétegeit kezdd el újrafesteni: először az importbeállításokat, a csatornapakolást és a material shaderét ellenőrizd.</p>`],
 ['Gyors hibatáblázat',`<ul><li><strong>Fekete/fehér textúra:</strong> csatorna hiányzik, shader eltér, vagy nem megfelelő resource van betöltve.</li><li><strong>Normal map megfordult:</strong> OpenGL/DirectX konvenció eltérés vagy hibás importbeállítás.</li><li><strong>Seam csík:</strong> UV padding kevés, sziget túl közel van, vagy a mipmap szűrés kiemeli a hibát.</li><li><strong>Edge Wear rossz helyen:</strong> hibás Curvature bake, túl nagy generator-kontraszt vagy rossz maszk.</li><li><strong>AO túl sötét:</strong> ray distance, self-occlusion vagy nem megfelelő compositing.</li><li><strong>Decal torz:</strong> projekciós irány vagy warp beállítás nem követi a felületet.</li><li><strong>Exportból hiányzó Texture Set:</strong> az adott készlet nincs exportálásra kijelölve.</li><li><strong>Nem frissül a mesh:</strong> ellenőrizd az újraimportálást, a material elnevezést, az UV-kat és a projekt mentését.</li></ul>`],
 ['Módszeres diagnózis',`<ol><li>Másold le a projektet, és az eredeti fájlban ne kísérletezz.</li><li>Kapcsold ki az összes nem szükséges layert, majd egyenként kapcsold vissza.</li><li>Ellenőrizd az érintett csatornát önálló nézetben.</li><li>Vizsgáld meg a baked mapet, ha a hiba maszkhoz vagy generátorhoz kapcsolódik.</li><li>Exportálj kis tesztfelbontást, és nézd meg a célengine-ben.</li><li>Jegyezd fel, melyik változtatás javította vagy rontotta a hibát.</li></ol>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/all-changes']),
R('release-2026','halado','Substance Painter 2026 – verziótörténet és újdonságok','A stabil 12.2.0 fő újdonságai, a 12.0 és 12.1 változásai, valamint a béta elkülönítése.','Kezdő','13 perc',['2026','12.2.0','release notes'],['2026','12.2','12.2.0','12.1','12.0','release notes','stable','beta','cage painting','polygon fill','openpbr'],[
 ['Aktuális stabil kiadás',`<p>Az Adobe nyilvános, 2026. október 21-én frissített összesített változáslistája szerint a Painter 12-es ágának legfrissebb stabil kiadása a <strong>12.2.0</strong>, kiadási dátuma 2026. október 21. A 12.2 az improved Polygon Fill mellett bevezette a Cage Painting funkciót, a Texture Set kiemelését a viewportban és az order-independent transparency támogatást realtime megjelenítéshez.</p>`],
 ['12.0 – 2026. március 9.',`<ul><li>Layer Flattening: rétegcsoportok, maszkok és rétegek lapított másolata, illetve közvetlen exportja.</li><li>Warp to Geometry: a warp projekció automatikusan alkalmazkodhat a mesh felületéhez.</li><li>Új és bővített post-process hatások a Display Settingsben.</li><li>Megújított projektlétrehozási és Project Settings workflow.</li></ul>`],
 ['12.1 – 2026. június 22.',`<ul><li>Skew correction painting és Auto-Rebaking a baking workflow-ban.</li><li>OpenPBR anyagmodell támogatása.</li><li>Hard Surface mód az Auto Unwrap funkcióban.</li><li>Fejlesztések a baking és mesh map kezelési folyamatokban.</li></ul>`],
 ['12.2 – 2026. október 21.',`<ul><li>Cage Painting: lokális cage offset festése.</li><li>Polygon Loop Fill és Partial Polygon Loop Fill.</li><li>A Polygon Fill blending módot és opacity-t kezel, több csatornán is működik.</li><li>Jobb kijelölési visszajelzés Texture Setek között.</li><li>Order-independent transparency realtime renderelésben.</li></ul>`],
 ['Béta és stabil kiadás különbsége',`<p>Az Adobe 2026. november 6-án frissített bétaoldala 12.2.1 béta buildet is felsorol, benne natív Windows ARM64 támogatással és további javításokkal. Ez a tudástár a stabil 12.2.0-ra épít; a béta funkciókat külön jelöli, és nem állítja róluk, hogy minden felhasználónál stabilan elérhetők.</p><div class="callout warn">Verziófrissítés előtt ellenőrizd a saját telepített buildet: Help &gt; About. A kiadási csatorna és a béta/stabil státusz befolyásolhatja, hogy egy funkció elérhető-e.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/all-changes','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-0','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-1','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-2','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/beta']),
R('production-checklist','halado','Produkciós leadás előtti ellenőrzőlista','Átadás előtti textúraminőség, engine kompatibilitás, export és fájlrendezés ellenőrzése.','Közép','10 perc',['QA','leadás','ellenőrzőlista'],['checklist','qa','production','final review','deliverable','export validation','asset handoff'],[
 ['Mesh és UV',`<ul><li>Végleges low-poly mesh és trianguláció.</li><li>UV-k szigetelése, overlap és texel density ellenőrzése.</li><li>Texture Setek és material ID-k logikus felosztása.</li><li>High/low poly matching szükség esetén ellenőrizve.</li></ul>`],
 ['Baking és textúra',`<ul><li>Normal, AO, Curvature, ID és más szükséges mesh mapek hibamentesek.</li><li>Nincs nem kívánt bake projection vagy cage artefakt.</li><li>Base Color, Metallic, Roughness és további csatornák fizikailag értelmesek.</li><li>A maszkok és generátorok a megfelelő mesh mapet használják.</li><li>UV seam, padding és mipmap ellenőrizve.</li></ul>`],
 ['Export és átadás',`<ul><li>Helyes Output Template és csatornapakolás.</li><li>Megfelelő Normal map konvenció.</li><li>Fájlnevek és Texture Setek megfelelnek a csapat konvenciójának.</li><li>Textúrák célengine-be importálva és materialban ellenőrizve.</li><li>SPP projekt, forrásmesh, egyedi resource-ok és exportok elmentve.</li><li>A Painter verziója és a pipeline-specifikus megjegyzések dokumentálva.</li></ul><div class="callout">Egy asset akkor tekinthető leadásra késznek, ha nemcsak a Painter viewportban néz ki jól, hanem a célengine-ben is a megfelelő shaderrel és fényekkel működik.</div>`]
],['https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/export','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/export/output-templates/creating-export-presets'])
];

const aliases = {
 'ao':['ambient occlusion','kornyezet arnyek','kornyezeti takaras','occlusion'],
 'ambient occlusion':['ao','kornyezeti takaras','kornyezet arnyek'],
 'roughness':['erdesség','erdesseg','glossiness inverse','feluleti erdesseg'],
 'érdesség':['roughness','glossiness'], 'erdesseg':['roughness','glossiness'],
 'normal':['normal map','feluleti normal','tangent space'], 'normal map':['normal','directx','opengl'],
 'sütés':['baking','bake','mesh map'], 'sutes':['baking','bake','mesh map'], 'bake':['baking','sutes','mesh map'],
 'kosz':['dirt','grunge','ambient occlusion','ao'], 'szennyeződés':['dirt','grunge','weathering'], 'szennyezodes':['dirt','grunge','weathering'],
 'kopás':['edge wear','wear','curvature'], 'kopas':['edge wear','wear','curvature'], 'karc':['scratch','wear','normal'], 'karcolás':['scratch','wear'],
 'udim':['uv tiles','1001','1002'], 'uv tile':['udim','uv tiles'],
 'réteg':['layer','layer stack','paint layer','fill layer'], 'reteg':['layer','layer stack','paint layer','fill layer'],
 'maszk':['mask','black mask','white mask','generator'], 'anyag':['material','smart material','pbr'], 'anyagok':['material','smart material','pbr'],
 'kimenet':['export','output template','channel packing'], 'export':['kimenet','output template','texture export'],
 'unreal':['ue5','unreal engine','normal directx','orm'], 'ue5':['unreal','unreal engine'],
 'fém':['metallic','metal','painted metal'], 'fem':['metallic','metal','painted metal'],
 'cage':['cage painting','baking','12.2'], 'cage painting':['cage','baking','12.2'],
 'openpbr':['shader','asm','12.1','material model'],
 'lassú':['performance','cache','ssd','texture resolution'], 'lassu':['performance','cache','ssd','texture resolution'],
 'hiba':['troubleshooting','normal artifacts','seam','baking'], 'hibakeresés':['troubleshooting','error','issue'], 'hibakereses':['troubleshooting','error','issue']
};
const $ = s=>document.querySelector(s);
const content=$('#content');
const searchInputId='smartSearch';
let currentView='home',currentModule=null,currentQuery='';

function norm(s){return String(s||'').toLocaleLowerCase('hu').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9_+.-]+/g,' ').trim();}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function getModule(id){return modules.find(m=>m.id===id);}
function getEntry(id){return entries.find(entry=>entry.id===id);}
function expandQuery(q){
 const tokens=norm(q).split(/\s+/).filter(Boolean);let more=[...tokens];
 for(const [k,v] of Object.entries(aliases)){
  const nk=norm(k);
  if(nk && (nk===norm(q)||tokens.includes(nk)||norm(q).includes(nk)))more.push(...v.map(norm));
 }
 return [...new Set(more)];
}
function entryText(l){return norm([l.title,l.desc,l.tags.join(' '),l.keywords.join(' '),l.sections.map(s=>s[0]+' '+s[1].replace(/<[^>]*>/g,' ')).join(' ')].join(' '));}
function searchEntries(q){
 const query=norm(q);
 if(!query)return [...entries].sort((a,b)=>a.title.localeCompare(b.title,'hu'));
 const tokens=expandQuery(q);
 return entries.map(l=>{
  const title=norm(l.title),desc=norm(l.desc),tags=norm(l.tags.join(' ')),keys=norm(l.keywords.join(' ')),body=norm(l.sections.map(s=>s[0]+' '+s[1].replace(/<[^>]*>/g,' ')).join(' '));
  let score=0;
  if(title.includes(query))score+=28;
  if(desc.includes(query))score+=12;
  if(tags.includes(query))score+=13;
  if(keys.includes(query))score+=15;
  if(body.includes(query))score+=4;
  for(const t of tokens){
   if(!t)continue;
   if(title.split(' ').includes(t))score+=10;else if(title.includes(t))score+=6;
   if(keys.includes(t))score+=4;if(tags.includes(t))score+=5;if(desc.includes(t))score+=2;if(body.includes(t))score+=.8;
  }
  for(const t of norm(q).split(' ').filter(x=>x.length>4)){
   const candidates=(title+' '+keys+' '+tags).split(' ');
   if(candidates.some(c=>Math.abs(c.length-t.length)<=1&&levenshtein(c,t)<=1))score+=2;
  }
  return {entry:l,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.entry.title.localeCompare(b.entry.title,'hu')).map(x=>x.entry);
}
function levenshtein(a,b){
 if(Math.abs(a.length-b.length)>2)return 3;
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  let cur=[i];
  for(let j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
  prev=cur;
 }
 return prev[b.length];
}
function categoryName(id){return getModule(id)?.title||'Egyéb';}
function categoryIcon(id){return getModule(id)?.icon||'◇';}
function sortedEntries(list){return [...list].sort((a,b)=>a.title.localeCompare(b.title,'hu'));}
function setNav(view,moduleId=null){
 currentView=view;currentModule=moduleId;currentQuery='';
 document.querySelectorAll('#mainNav button,#moduleNav button,#quickNav button').forEach(b=>b.classList.remove('active'));
 const btn=moduleId?document.querySelector(`#moduleNav [data-module="${moduleId}"]`):document.querySelector(`#mainNav [data-view="${view}"]`);
 if(btn)btn.classList.add('active');
 $('#sidebar').classList.remove('open');$('#scrim').classList.remove('show');render();window.scrollTo({top:0,behavior:'smooth'});
}
function searchBox(){return `
 <div class="search-panel">
  <div class="search-wrap"><span class="search-icon">⌕</span><input id="${searchInputId}" type="search" autocomplete="off" placeholder="Keress fogalomra, eszközre, beállításra vagy hibára…" value="${escapeHTML(currentQuery)}"><span class="kbd">Ctrl K</span></div>
  <div class="search-hint"><span>Magyar és angol kifejezések · szinonimák · elírástűrés · teljes szövegű keresés</span><span>Enter: első találat</span></div>
  <div class="chips"><button class="chip" data-query="Roughness">Roughness / érdesség</button><button class="chip" data-query="AO">AO</button><button class="chip" data-query="Cage Painting">Cage Painting</button><button class="chip" data-query="Unreal export">Unreal export</button><button class="chip" data-query="OpenPBR">OpenPBR</button></div>
 </div>`;}
function referenceCard(l,i=0){
 const m=getModule(l.module);
 return `<article class="reference-card" role="button" tabindex="0" data-entry="${l.id}">
  <div class="reference-card-top"><span class="category-pill">${escapeHTML(m?.title||'Referencia')}</span><span class="card-index">${String(i+1).padStart(2,'0')}</span></div>
  <h3>${escapeHTML(l.title)}</h3><p>${escapeHTML(l.desc)}</p>
  <div class="card-tags">${l.tags.slice(0,4).map(t=>`<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
  <div class="card-bottom"><span>${l.sections.length} tartalmi rész</span><span class="card-arrow">Megnyitás <b>↗</b></span></div>
 </article>`;
}
function categoryCard(m){
 const list=entries.filter(l=>l.module===m.id);
 const samples=sortedEntries(list).slice(0,3).map(l=>`<span>${escapeHTML(l.title)}</span>`).join('');
 return `<article class="category-card" role="button" tabindex="0" data-module="${m.id}">
  <div class="category-card-head"><span class="category-icon">${m.icon}</span><span class="category-total">${list.length} szócikk</span></div>
  <h3>${escapeHTML(m.title)}</h3><p>${escapeHTML(m.desc)}</p>
  <div class="category-examples">${samples}</div>
  <div class="category-open">Témakör megnyitása <b>→</b></div>
 </article>`;
}
function renderHome(){
 const featured=['pbr-alapok','felulet','bake-alapok','layer-stack','smart-materials','export-basics'].map(getEntry).filter(Boolean);
 return `<section class="hero">
  <div class="hero-copy"><div class="eyebrow">Magyar szakmai referencia · 2026</div>
   <h1>Adobe Substance 3D Painter<br><span>magyar nyelvű tudástár.</span></h1>
   <p>Fogalmak, eszközök, panelek, paraméterek és munkafolyamatok egy helyen. Gyorsan kereshető magyarázatok a Substance 3D Painter használatához. Minden bejegyzés önálló referencia, amely közvetlenül a keresőből vagy a témaköri indexből nyitható meg.</p>
   <div class="hero-meta"><span>43 szócikk</span><i></i><span>8 témakör</span><i></i><span>Magyar és angol terminológia</span></div>
  </div>
  <div class="hero-emblem">SP<span>REFERENCE</span></div>
 </section>
 ${searchBox()}
 <section class="section-block"><div class="section-heading"><div><div class="eyebrow">Tartalomjegyzék</div><h2>Témakörök</h2></div><span class="section-aside">Böngészés szakterület szerint</span></div>
  <div class="category-grid">${modules.map(categoryCard).join('')}</div>
 </section>
 <section class="section-block"><div class="section-heading"><div><div class="eyebrow">Gyors hozzáférés</div><h2>Gyakran keresett referenciák</h2></div><button class="text-action" data-view="all">Minden szócikk <b>→</b></button></div>
  <div class="reference-grid">${featured.map((l,i)=>referenceCard(l,i)).join('')}</div>
 </section>
 <section class="bottom-info-grid">
  <div class="info-panel version-panel"><div class="panel-kicker">Verzióreferencia</div><h3>Painter 12.2.0 · 2026</h3><p>A kézikönyv verzióalapja a stabil 12.2.0 kiadás. A verzióhoz kötött funkciók külön jelölést kapnak, a béta és stabil állapotot pedig érdemes külön ellenőrizni.</p><button class="btn small" data-view="latest">2026-os változások áttekintése →</button></div>
  <div class="info-panel"><div class="panel-kicker">Hasznos kiindulópont</div><h3>Nem találod, amit keresel?</h3><p>Próbáld meg a funkció angol nevét, a magyar megfelelőjét vagy egy kapcsolódó kifejezést. Például: „érdesség”, „Roughness”, „fémesség”, „Metallic”.</p><div class="inline-links"><button data-entry="troubleshooting">Hibakeresés</button><button data-entry="shortcuts">Gyorsbillentyűk</button></div></div>
 </section>
 <div class="footer"><span>SUBSTANCE LAB · Lexikon és kézikönyv</span><span>Önálló HTML · helyi kereső · offline használat</span></div>`;
}
function renderCategory(id){
 const m=getModule(id);if(!m)return renderHome();
 const list=sortedEntries(entries.filter(l=>l.module===id));
 return `<div class="page-hero compact-hero"><button class="back-link" data-view="home">← Főoldal</button><div class="eyebrow">Témakör · ${m.letter}</div><h1>${escapeHTML(m.title)}</h1><p>${escapeHTML(m.desc)}</p><div class="page-meta"><span>${list.length} szócikk</span><span>${m.icon} Referenciaanyag</span></div></div>
 ${searchBox()}
 <div class="list-heading"><div><div class="eyebrow">Témaköri index</div><h2>A témakör szócikkei</h2></div><span>${list.length} bejegyzés · betűrendben</span></div>
 <div class="reference-grid">${list.map(referenceCard).join('')}</div>
 <div class="footer"><span>SUBSTANCE LAB · ${escapeHTML(m.title)}</span><span>${list.length} szócikk</span></div>`;
}
function renderAll(){
 const list=sortedEntries(entries);
 return `<div class="page-hero compact-hero"><div class="eyebrow">Teljes tartalomjegyzék</div><h1>Összes szócikk</h1><p>A Substance Painter fogalmai, eszközei, beállításai és munkafolyamatai egyetlen, kereshető indexben.</p><div class="page-meta"><span>${entries.length} szócikk</span><span>${modules.length} témakör</span><span>Betűrend</span></div></div>
 ${searchBox()}
 <div class="list-heading"><div><div class="eyebrow">A–Z index</div><h2>Teljes referenciaindex</h2></div><span>Betűrend szerint rendezve</span></div>
 <div class="reference-grid">${list.map(referenceCard).join('')}</div>
 <div class="footer"><span>SUBSTANCE LAB · Teljes referenciaindex</span><span>${list.length} szócikk</span></div>`;
}
function renderLatest(){
 const ids=['release-2026','cage-painting','polygon-fill','flatten-layers','skew-baking','openpbr','reimport-auto-unwrap','projection-decals'];
 const list=ids.map(getEntry).filter(Boolean);
 return `<div class="page-hero compact-hero"><button class="back-link" data-view="home">← Főoldal</button><div class="eyebrow">Verzióreferencia · 2026</div><h1>2026-os funkciók és változások</h1><p>A Painter 12.x verzióiban megjelent vagy továbbfejlesztett funkciók, valamint az ezekhez kapcsolódó dokumentációs bejegyzések.</p><div class="page-meta"><span>12.0 · 2026. március 9.</span><span>12.1 · 2026. június 22.</span><span>12.2 · 2026. október 21.</span></div></div>
 <div class="notice-box"><strong>Verzióállapot:</strong> a fő referencia a stabil 12.2.0. A 12.2.1 béta jegyzeteiben szereplő funkciók nem tekintendők automatikusan stabil kiadás részének. A telepített build elérhetőségét a Help → About alatt ellenőrizd.</div>
 <div class="reference-grid">${list.map(referenceCard).join('')}</div>
 <div class="footer"><span>SUBSTANCE LAB · Verzióreferencia</span><span>12.2.0 stabil alap</span></div>`;
}
function renderSearchResults(){
 const hits=searchEntries(currentQuery);
 return `<div class="page-hero compact-hero search-title"><div class="eyebrow">Keresés a kézikönyvben</div><h1>Találatok</h1><p>A kereső a címekben, leírásokban, kulcsszavakban és a szócikkek teljes szövegében is keres.</p></div>
 ${searchBox()}
 <div class="list-heading"><div><div class="eyebrow">Keresési eredmények</div><h2>„${escapeHTML(currentQuery)}”</h2></div><span>${hits.length} találat · relevancia szerint</span></div>
 ${hits.length?`<div class="reference-grid">${hits.map(referenceCard).join('')}</div>`:`<div class="empty-state"><strong>Nem találtam egyezést.</strong><p>Próbálj rövidebb kifejezést, angol szakmai nevet vagy rokon értelmű szót.</p><div class="chips"><button class="chip" data-query="baking">Baking</button><button class="chip" data-query="roughness">Roughness</button><button class="chip" data-query="Smart Material">Smart Material</button><button class="chip" data-query="export">Export</button></div></div>`}
 <div class="footer"><span>SUBSTANCE LAB · Kereső</span><span>${hits.length} találat</span></div>`;
}
function renderEntry(id){
 const l=getEntry(id);if(!l)return renderHome();
 const m=getModule(l.module);
 const sources=(l.sources||[]).map(url=>`<a href="${url}" target="_blank" rel="noopener">${sourceLabel(url)} ↗</a>`).join('');
 const sections=l.sections.map((s,i)=>`<section id="section-${i}"><h2>${escapeHTML(s[0])}</h2>${s[1]}</section>`).join('');
 const toc=l.sections.map((s,i)=>`<a href="#section-${i}">${escapeHTML(s[0])}</a>`).join('');
 const related=entries.filter(x=>x.id!==l.id).map(x=>({entry:x,score:x.tags.filter(t=>l.tags.includes(t)).length+x.keywords.filter(k=>l.keywords.includes(k)).length})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.entry);
 return `<div class="page-hero entry-hero"><button class="back-link" data-module="${m.id}">← ${escapeHTML(m.title)}</button><div class="eyebrow">${m.icon} ${escapeHTML(m.title)}</div><h1>${escapeHTML(l.title)}</h1><p>${escapeHTML(l.desc)}</p><div class="entry-tags">${l.tags.map(t=>`<button class="tag-button" data-query="${escapeHTML(t)}">${escapeHTML(t)}</button>`).join('')}</div></div>
 <div class="entry-layout"><article class="article">${sections}<div class="entry-endnote">A szócikk a Substance 3D Painter ${'2026'}-os, 12.x verziócsaládjához készült referencia. A menüpontok és funkciók elnevezése verziótól, munkaterülettől és beállítástól függően eltérhet.</div></article>
 <aside class="entry-sidebar">
  <div class="side-panel"><h3>Szócikk adatai</h3><div class="fact-row"><span>Témakör</span><strong>${escapeHTML(m.title)}</strong></div><div class="fact-row"><span>Tartalmi részek</span><strong>${l.sections.length}</strong></div><div class="fact-row"><span>Kapcsolódó címkék</span><strong>${l.tags.length}</strong></div></div>
  <div class="side-panel"><h3>Az oldalon</h3><nav class="toc-list">${toc}</nav></div>
  <div class="side-panel"><h3>Adobe dokumentáció</h3><div class="source-list">${sources||'<span class="subtle">Ehhez a szócikkhez nincs külön hivatkozás.</span>'}</div></div>
  ${related.length?`<div class="side-panel"><h3>Kapcsolódó szócikkek</h3><div class="related-list">${related.map(x=>`<button data-entry="${x.id}">${escapeHTML(x.title)} <span>↗</span></button>`).join('')}</div></div>`:''}
 </aside></div>
 <div class="footer"><span>SUBSTANCE LAB · ${escapeHTML(m.title)}</span><span>Szócikk · ${escapeHTML(l.title)}</span></div>`;
}
function sourceLabel(url){const map={'release-notes/version-12-0':'Painter 12.0 release notes','release-notes/version-12-1':'Painter 12.1 release notes','release-notes/version-12-2':'Painter 12.2 release notes','release-notes/all-changes':'Összes kiadás és változás','release-notes/beta':'Béta kiadási jegyzetek','features/uv-tiles/uv-tiles':'UV Tiles / UDIM','interface/texture-set/texture-set-list':'Texture Set List','interface/layer-stack/layer-stack':'Layer Stack','interface/layer-stack/creating-layers':'Creating Layers','baking/how-to-bake-mesh-maps':'How to bake mesh maps','baking/mesh-map-settings':'Mesh map settings','features/smart-materials-and-masks':'Smart Materials and Masks','effects/generators/generator':'Generators','effects/anchor-point':'Anchor Point','export/export':'Export','export/export-window/export-window':'Export window','export/output-templates/creating-export-presets':'Output templates','export/export-window/output-templates':'Output templates reference','features/color-management/color-management':'Color management','general-knowledge/openpbr/openpbr-overview':'OpenPBR overview','general-knowledge/openpbr/openpbr-faq':'OpenPBR FAQ','api/api-overview':'Python API reference','substance-3d-painter-python':'Python API learning hub','features/plugins/plugins':'Painter plugins','getting-started/project-creation':'Project creation'};for(const [k,v] of Object.entries(map))if(url.includes(k))return v;return 'Adobe dokumentáció';}
function pageLabel(){
 if(currentQuery)return 'Keresési eredmények';
 if(currentView==='entry')return 'Szócikk';
 if(currentView==='category')return getModule(currentModule)?.title||'Témakör';
 if(currentView==='all')return 'Összes szócikk';
 if(currentView==='latest')return '2026-os változások';
 return 'Főoldal';
}
function render(){
 if(!content)return;
 let html;
 if(currentQuery){html=renderSearchResults();}
 else if(currentView==='entry'){html=renderEntry(currentModule);}
 else if(currentView==='category'){html=renderCategory(currentModule);}
 else if(currentView==='all'){html=renderAll();}
 else if(currentView==='latest'){html=renderLatest();}
 else{html=renderHome();}
 content.innerHTML=html;
 $('#crumbCurrent').textContent=pageLabel();
 bindContent();
}
function bindContent(){
 const inp=$('#'+searchInputId);
 if(inp){
  inp.addEventListener('input',e=>{
   currentQuery=e.target.value;
   const pos=e.target.selectionStart;
   render();
   const next=$('#'+searchInputId);
   if(next){next.focus();next.setSelectionRange(pos,pos);}
  });
  inp.addEventListener('keydown',e=>{
   if(e.key==='Enter'){const first=searchEntries(currentQuery)[0];if(first)openEntry(first.id);}
   if(e.key==='Escape'){currentQuery='';render();}
  });
 }
}
function openEntry(id){
 if(!getEntry(id))return;
 currentView='entry';currentModule=id;currentQuery='';render();window.scrollTo({top:0,behavior:'smooth'});
 $('#sidebar').classList.remove('open');$('#scrim').classList.remove('show');
}
function renderNav(){
 const nav=$('#moduleNav');
 nav.innerHTML=modules.map(m=>`<button data-module="${m.id}"><span class="nav-ico">${m.icon}</span>${m.letter} · ${escapeHTML(m.title)}<span class="nav-count">${entries.filter(l=>l.module===m.id).length}</span></button>`).join('');
 $('#navEntryCount').textContent=entries.length;
}
function goToSearch(){
 let input=$('#'+searchInputId);
 if(!input){currentView='home';currentModule=null;currentQuery='';render();input=$('#'+searchInputId);}
 input?.focus();
}
$('#focusSearch').addEventListener('click',goToSearch);
$('#menuBtn').addEventListener('click',()=>{$('#sidebar').classList.toggle('open');$('#scrim').classList.toggle('show');});
$('#scrim').addEventListener('click',()=>{$('#sidebar').classList.remove('open');$('#scrim').classList.remove('show');});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();goToSearch();}
 else if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();goToSearch();}
 else if(e.key==='Escape'){$('#sidebar').classList.remove('open');$('#scrim').classList.remove('show');}
});
document.addEventListener('click',e=>{
 const entry=e.target.closest('[data-entry]');
 if(entry){openEntry(entry.dataset.entry);return;}
 const query=e.target.closest('[data-query]');
 if(query){currentQuery=query.dataset.query;currentModule=null;render();$('#'+searchInputId)?.focus();return;}
 const module=e.target.closest('[data-module]');
 if(module){setNav('category',module.dataset.module);return;}
 const view=e.target.closest('[data-view]');
 if(view){setNav(view.dataset.view);return;}
});
content.addEventListener('keydown',e=>{
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role="button"][data-entry], [role="button"][data-module]')){
  e.preventDefault();e.target.click();
 }
});
renderNav();render();
