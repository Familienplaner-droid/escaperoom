// Station Nyx – Buch 3 (Science-Fiction)
// Du erwachst als Erste aus dem Kälteschlaf. MIRA, die Stations-KI, hat ihr Gedächtnis geopfert.
export default function stationNyx(api){
const {tr,tf,lang,S,give,take,has,say,sfx,tone,render,win,openLock,openSafe,openPaper,openPaperHTML,flash,cutStyle,room,dialog,closeDialog}=api;
const A=name=>'books/station-nyx/img/'+name;
const W=1086, H=1448;
const img=(src,st='')=>`<img src="${A(src)}" alt="" style="${st}">`;
const $=id=>document.getElementById(id);

/* ================= SYMBOLE (überall auf der Station gleich) ================= */
const SYM={
 kreis:'<circle cx="20" cy="20" r="13"/>',
 dreieck:'<path d="M20 6 34 32H6z"/>',
 quadrat:'<rect x="8" y="8" width="24" height="24"/>',
 raute:'<path d="M20 5 35 20 20 35 5 20z"/>',
 stern:'<path d="M20 5l4.4 9.4 10.3 1.2-7.6 7 2 10.2L20 27.7l-9.1 5.1 2-10.2-7.6-7 10.3-1.2z"/>'
};
// Piktogramme der Stationssysteme
const SYS={
 luft:'<circle cx="20" cy="20" r="15"/><path d="M20 20q-2-9 5-11 3 5-5 11zM20 20q9-2 11 5-5 3-11-5zM20 20q2 9-5 11-3-5 5-11zM20 20q-9 2-11-5 5-3 11 5z"/>',
 tuer:'<rect x="9" y="5" width="22" height="30" rx="3"/><path d="M20 5v30M15 18v4M25 18v4"/>',
 kapsel:'<rect x="12" y="3" width="16" height="34" rx="8"/><rect x="15" y="9" width="10" height="16" rx="5"/>',
 licht:'<path d="M14 22a9 9 0 1 1 12 0q-2 2-2 5h-8q0-3-2-5z"/><path d="M16 31h8M17 35h6"/>',
 auge:'<circle cx="20" cy="20" r="15"/><circle cx="20" cy="20" r="7"/><circle cx="20" cy="20" r="2"/>'
};
const ico=(path,sz,col,sw=2.6)=>`<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;

/* ================= KAPITEL 1: Rätsel-Daten ================= */
// Fächer im Sicherungskasten (links → rechts) und der Schaltplan: Fach-Symbol → System
const SLOT_SYM=['kreis','dreieck','quadrat','raute','stern'];
const PLAN={kreis:'kapsel',dreieck:'auge',quadrat:'tuer',raute:'licht',stern:'luft'};
// UV-Farbmarken an den Kabeln: System → Farbe
const UV={kapsel:'gelb',auge:'weiss',tuer:'gruen',licht:'blau',luft:'rot'};
const FUSE_SOLUTION=SLOT_SYM.map(s=>UV[PLAN[s]]);   // gelb, weiss, gruen, blau, rot
const FARBEN=['rot','blau','gruen','gelb','weiss'];
const FARBNAME={rot:'rot',blau:'blau',gruen:'grün',gelb:'gelb',weiss:'weiß'};
const FARBADJ={rot:'rote',blau:'blaue',gruen:'grüne',gelb:'gelbe',weiss:'weiße'};
const FARBHEX={rot:'#ff4a3d',blau:'#3d8bff',gruen:'#3dff74',gelb:'#ffe03d',weiss:'#ffffff'};
const uvHinweis=sys=>S.f.uv&&!S.f.power?tf(' Am Kabel dorthin leuchtet unter UV eine <b>{0}</b> Marke.',tr(FARBADJ[UV[sys]])):'';

// Schaltplan: links die Fach-Symbole, rechts die Systeme (gemischt), Linien verbinden sie
const PLAN_RIGHT=['luft','tuer','kapsel','licht','auge'];
const planSVG=()=>{ const ink='#23406a', y=k=>26+k*36;
 let s=`<svg viewBox="0 0 220 200" style="width:100%;max-width:300px;display:block;margin:8px auto">`;
 s+=`<rect x="2" y="2" width="216" height="196" rx="6" fill="none" stroke="${ink}" stroke-opacity=".35" stroke-dasharray="3 3"/>`;
 SLOT_SYM.forEach((sym,k)=>{ const r=PLAN_RIGHT.indexOf(PLAN[sym]);
  s+=`<path d="M50 ${y(k)}H70L150 ${y(r)}H170" fill="none" stroke="${ink}" stroke-width="1.8"/><circle cx="50" cy="${y(k)}" r="2.4" fill="${ink}"/><circle cx="170" cy="${y(r)}" r="2.4" fill="${ink}"/>`;
  s+=`<g transform="translate(16 ${y(k)-13}) scale(.65)">${ico(SYM[sym],40,ink,3).replace('<svg','<svg x="0" y="0"')}</g>`; });
 PLAN_RIGHT.forEach((sys,k)=>{ s+=`<g transform="translate(178 ${y(k)-13}) scale(.65)">${ico(SYS[sys],40,ink,2.6).replace('<svg','<svg x="0" y="0"')}</g>`; });
 return s+'</svg>'; };

/* ================= GEGENSTÄNDE ================= */
const ITEMS={
 armband:{n:'ID-Armband',i:'armband.png',d:'Dein ID-Armband. Auf dem kleinen Display steht: <b>Noa</b> – Systemtechnik.'},
 taschenlampe:{n:'Taschenlampe',i:'taschenlampe.png',d:'Eine kleine, kräftige Taschenlampe aus deinem Spind.'},
 multitool:{n:'Multitool',i:'multitool.png',d:'Ein Multitool. Der Kreuzschraubendreher ist schon ausgeklappt.'},
 filterkappe:{n:'Filterkappe',i:'filterkappe.png',d:'Eine violette Filterkappe aus dem Medizinfach. Vor eine Lampe gesteckt, wird daraus UV-Licht – damit untersucht man Wunden.'},
 uvlampe:{n:'UV-Lampe',i:'uvlampe.png',d:'Die Taschenlampe mit der violetten Filterkappe. UV-Licht macht Dinge sichtbar, die man sonst nicht sieht.'},
 sicherungen:{n:'Sicherungen',i:'sicherungen.png',d:'Fünf Sicherungen: rot, blau, grün, gelb und weiß. Aber welche gehört in welches Fach?'},
 schaltplan:{n:'Schaltplan',i:'schaltplan.png',paper:['Schaltplan',`<b>Notabschaltung – Wiederanlauf</b><br>Jedes Fach im Sicherungskasten versorgt ein System der Kryo-Bucht:${planSVG()}<i>Und die Farben? Hab ich an die Kabel geschrieben. Wer sie nicht sieht, hat das falsche Licht dabei. – Rafa</i>`]},
 gartenschere:{n:'Gartenschere',i:'gartenschere.png',d:'Teos Gartenschere. Scharf und gut geölt.'},
 notiz:{n:'Teos Notizbuch',i:'notiz.png',paper:null},
 ventilrad:{n:'Ventilrad',i:'ventilrad.png',d:'Ein Handrad mit viereckigem Loch in der Mitte. Ein paar Blätter kleben noch daran.'},
 etikett:{n:'Saatgut-Etikett',i:'etikett.png',paper:null},
 algenstarter:{n:'Algenstarter',i:'algenstarter.png',d:'Eine Kartusche mit leuchtend grüner Algenkultur. Darauf ein kleines Symbol: eine Blase.'},
 kristall2:{n:'Gedächtniskristall',i:'kristall.png',paper:['Eine Erinnerung von MIRA',img('erinnerung2.jpg')+'<i>Goldenes Licht, alles grün. Teo hält die erste reife Tomate in die Höhe, als wäre sie ein Pokal. Die anderen klatschen.</i><br><br>MIRA, ganz nah:<br><b>„Erste Ernte. Teo hat geweint. Er sagt, es war der Staub.“</b>']},
 probe:{n:'Probe (gefroren)',i:'probe.png',d:'Yukis Blutprobe. Steinhart gefroren. Auf dem Aufkleber: „Tag 209 – MEINE Probe“.'},
 probe_warm:{n:'Probe (aufgetaut)',i:'probe_warm.png',d:'Die aufgetaute Probe. Dunkelrot und trüb.'},
 probe_zentri:{n:'Probe (geschleudert)',i:'probe_zentri.png',d:'Die geschleuderte Probe. Unten hat sich ein dunkelroter Bodensatz abgesetzt.'},
 roehrchen:{n:'Leeres Röhrchen',i:'roehrchen.png',d:'Ein leeres Röhrchen, genauso groß wie das mit der Probe.'},
 wasserroehrchen:{n:'Wasser-Röhrchen',i:'wasserroehrchen.png',d:'Ein Röhrchen voll Wasser. Genauso schwer wie die Probe.'},
 objekttraeger:{n:'Objektträger',i:'objekttraeger.png',d:'Ein sauberes Glasplättchen fürs Mikroskop.'},
 praeparat:{n:'Präparat',i:'praeparat.png',d:'Ein Tropfen Bodensatz auf dem Objektträger. Fast durchsichtig.'},
 praeparat_gef:{n:'Gefärbtes Präparat',i:'praeparat_gef.png',d:'Das Präparat, violett gefärbt. Jetzt sieht man etwas.'},
 faerbung:{n:'Färbelösung',i:'faerbung.png',d:'Eine Tropfflasche mit violetter Färbelösung. Sie macht Zellen unter dem Mikroskop sichtbar.'},
 kristall3:{n:'Gedächtniskristall',i:'kristall.png',paper:['Eine Erinnerung von MIRA',img('erinnerung3.jpg')+'<i>Oranges Licht. Yuki starrt auf eine Kurve, die immer steiler wird. Ihre Hand liegt vor dem Mund.</i><br><br>MIRA:<br><b>„Ich habe gerechnet. Wach übersteht ihr den Sturm drei Tage. Im Kälteschlaf übersteht ihr ihn alle. Ich musste mich entscheiden.“</b>']},
 logbuch:{n:'Kapitänslogbuch',i:'logbuch.png',paper:null},
 chip:{n:'Sternkarten-Chip',i:'chip.png',d:'Ein Datenchip mit einem leuchtenden Sternenmuster. Er passt in einen Schlitz.'},
 headset_kaputt:{n:'Headset (kaputt)',i:'headset_kaputt.png',d:'Rafas Funk-Headset. Das Kabel ist mittendurch gerissen, die Kupferdrähte stehen heraus.'},
 headset:{n:'Headset',i:'headset.png',d:'Rafas Headset, das Kabel sauber mit Isolierband geflickt.'},
 isolierband:{n:'Isolierband',i:'isolierband.png',d:'Eine Rolle schwarzes Isolierband. Es ist noch reichlich drauf.'},
 kristall4:{n:'Gedächtniskristall',i:'kristall.png',paper:['Eine Erinnerung von MIRA',img('erinnerung4.jpg')+'<i>Helles Licht. Fünf Menschen schweben schwerelos durch die Andockluke in die Station. Eine junge Frau dreht sich um und lacht – direkt in die Kamera.</i><br><br>MIRA, ganz leise:<br><b>„Tag 3. Noa hat sich umgedreht und gesagt: Willkommen zu Hause, MIRA. Niemand hatte das vorher zu mir gesagt.“</b>']},
 kristall5:{n:'Gedächtniskristall',i:'kristall.png',paper:['Eine Erinnerung von MIRA',img('erinnerung5.jpg')+'<i>Nacht. Eine junge Frau allein vor einem Bildschirm. Sie lächelt und legt die Hand auf das Glas, als würde sie jemanden begrüßen. Du kennst dieses Gesicht. Es ist deins.</i><br><br>MIRA:<br><b>„Tag 0. Die erste Zeile, die Noa für mich schrieb: <i>Pass auf sie auf.</i> Das habe ich getan. Und jetzt weiß ich wieder, warum.“</b>']},
 kristall1:{n:'Gedächtniskristall',i:'kristall.png',paper:['Eine Erinnerung von MIRA',img('erinnerung1.jpg')+'<i>Rotes Alarmlicht. Draußen zuckt ein violetter Sturm. Die Deckel der Kapseln schließen sich, einer nach dem anderen. Hinter dem Glas: ruhige, schlafende Gesichter.</i><br><br>Eine Stimme, ganz ruhig. MIRAs Stimme – aber ohne Aussetzer:<br><b>„Schlaft. Ich passe auf euch auf. Auch wenn ich dafür vergessen muss.“</b>']}
};

/* ================= KAPITEL 1: DIE KRYO-BUCHT ================= */
const CREW={k1:['Sela Okafor','Kommandantin'],k2:['Teo Marin','Biologie'],k4:['Yuki Han','Medizin'],k5:['Rafa Lindqvist','Technik und Funk']};
const kapselHot=(id,r)=>({id,r,act(){ const [n,job]=CREW[id];
  if(!S.f.power) return tf('Die Kapsel ist zugefroren. Hinter dem Eis nur ein Schatten. Auf dem Namensschild: <b>{0}</b> – {1}.',n,tr(job))+uvHinweis('kapsel');
  return tf('Die Anzeige der Kapsel leuchtet: Puls ruhig, Temperatur stabil. <b>{0}</b> schläft tief und fest.',n); }});
const R1={
 title:'Die Kryo-Bucht', chapter:'Kapitel 1', img:A('kryo.jpg'), imgFor:f=>A(f.power?'kryo_hell.jpg':'kryo.jpg'), introImg:A('intro1.jpg'),
 intro:['Ein Zischen. Kalte Luft. Frost auf dem Glas über deinem Gesicht.','Der Deckel deiner Kapsel hebt sich. Du stolperst hinaus auf einen gefrorenen Boden.','Notlicht. Stille. Vier weitere Kapseln – alle verschlossen, alle vereist.','Irgendwo knackt ein Lautsprecher. Eine Stimme, nur ein Fetzen: „…wach… gut…“ Dann nichts mehr.'],
 firstMsg:'Wo bin ich? Tippe auf Dinge im Raum, um sie zu untersuchen.',
 combos:[
  {a:'taschenlampe',b:'filterkappe',t:()=>{ take('taschenlampe'); take('filterkappe'); give('uvlampe'); return 'Du steckst die Filterkappe auf die Taschenlampe. Klick – sie leuchtet jetzt <b>violett</b>: eine <b>UV-Lampe</b>.'; }}
 ],
 comboNo:{
  'armband+taschenlampe':'Das Armband leuchtet schon selbst. Ein bisschen.',
  'multitool+sicherungen':'Die Sicherungen brauchen kein Werkzeug – nur das richtige Fach.',
  'schaltplan+uvlampe':'Unter UV-Licht zeigt der Schaltplan nichts Neues. Die Farben müssen woanders stehen.',
  'schaltplan+taschenlampe':'Im Lichtkegel siehst du den Plan gut. Nur Farben stehen keine darauf.',
  'filterkappe+multitool':'Die Kappe ist heil. Da gibt es nichts zu schrauben.',
  'sicherungen+uvlampe':'Die Sicherungen leuchten unter UV ein wenig. Aber welche wohin gehört, verraten sie nicht.',
  'multitool+taschenlampe':'Die Taschenlampe funktioniert einwandfrei. Kein Grund, sie aufzuschrauben.'
 },
 noUse(sel,id){ if(CREW[id]) return tf('Die Kapsel von {0} jetzt aufbrechen? Ohne Aufwachprogramm wäre das lebensgefährlich.',CREW[id][0]); },
 cuts:[],
 hot:[
  {id:'luefter',r:[45,140,150,130],act:()=>S.f.power?'Der Lüfter brummt. Langsam wird die Luft wärmer.':'Der Lüfter steht still. Die Luft schmeckt abgestanden und eiskalt.'+uvHinweis('luft')},
  {id:'lampe',r:[480,115,110,140],act:()=>S.f.power?'Die Notlampe ist aus. Dafür leuchten die Deckenpaneele hell und weiß.':'Die Notlampe. Sie flackert bernsteinfarben, als würde sie gleich aufgeben.'+uvHinweis('licht')},
  {id:'kabel',r:[240,80,800,90],act:kabelAct,use:{uvlampe:kabelUV,taschenlampe:()=>'Im Lichtkegel: graue Kabel. Grau, grau, grau. Mit normalem Licht ist hier keine Farbe zu sehen.'},no:{multitool:'Die Kabel aufschrauben? Damit legst du höchstens noch mehr lahm.'}},
  {id:'kabel2',r:[1005,150,75,640],act:kabelAct,use:{uvlampe:kabelUV,taschenlampe:()=>'Im Lichtkegel: graue Kabel. Grau, grau, grau. Mit normalem Licht ist hier keine Farbe zu sehen.'},no:{multitool:'Die Kabel aufschrauben? Damit legst du höchstens noch mehr lahm.'}},
  {id:'fenster',r:[245,385,545,125],act:()=>'Ein violetter Gasriese füllt das Fenster, mit wirbelnden Stürmen, groß wie Kontinente. Station Nyx kreist um ihn. Ist er nicht … ein bisschen zu nah?'},
  {id:'auge',r:[910,335,105,140],act:()=>S.f.power?'MIRAs Auge leuchtet cyan. „N… N…“ Die Stimme stockt, als suche sie ein Wort.':'Eine runde Linse über der Tür – MIRAs Auge, die Stations-KI. Es ist dunkel.'+uvHinweis('auge'),
   no:{armband:'MIRAs Auge scannt keine Armbänder. Dafür gibt es das Bedienfeld an der Tür.',taschenlampe:'Du leuchtest in die Linse. Nichts rührt sich.',uvlampe:'Du leuchtest in die Linse. Nichts rührt sich.'}},
  {id:'med',r:[15,355,115,180],act(){ if(S.f.med) return 'Verbandszeug, Wärmepflaster, ein Thermometer. Nichts mehr, was du brauchst.'; S.f.med=1; give('filterkappe'); sfx('slide'); return 'Das Medizinfach. Verbandszeug, Wärmepflaster, ein Thermometer … und eine kleine <b>violette Filterkappe</b> für die Wundlampe.'; }},
  {id:'spinde',r:[0,540,170,570],act:()=>'Fünf schmale Spinde, einer für jedes Crewmitglied. An jedem ein Scanner. Die Türen sind verriegelt.',
   use:{armband:()=>'Der Scanner piept unwillig und leuchtet rot: <b>Zugang verweigert.</b> Das ist nicht dein Spind.'},no:{multitool:'Die Spinde sind privat. Und du suchst ja nicht in fremden Sachen.'}},
  {id:'spind',r:[42,548,68,555],act:()=>S.f.spind?'Dein Spind. An der Tür klebt das Foto der Crew. Fünf Menschen in blauen Overalls, lachend.':'Ein Spind mit Scanner. Ein winziges Licht blinkt – er wartet auf eine Kennung.',
   use:{armband(){ if(S.f.spind) return 'Der Spind ist schon offen.'; S.f.spind=1; give('taschenlampe'); sfx('unlock'); return 'Piep – grün! Der Spind springt auf. Darin: eine <b>Taschenlampe</b>. Und an der Innenseite der Tür klebt ein Foto: fünf Menschen in blauen Overalls, lachend, vor dem großen Fenster. Eine davon bist du.'; }},
   no:{multitool:'Aufbrechen? Es ist doch dein eigener Spind. Es muss einen besseren Weg geben.'}},
  kapselHot('k1',[165,570,135,330]), kapselHot('k2',[300,580,130,320]), kapselHot('k4',[578,580,130,320]), kapselHot('k5',[710,570,140,330]),
  {id:'kapsel',r:[432,420,140,470],act(){ if(!S.f.band){ S.f.band=1; give('armband'); return 'In der Ablage deiner Kapsel liegt ein <b>ID-Armband</b>. Auf dem Display steht ein Name: <b>Noa</b>. Dein Name. Er fühlt sich fremd an – und doch richtig.'; }
    return 'Deine Kapsel. Das Polster ist noch kalt und hat die Form deines Körpers.'+uvHinweis('kapsel'); }},
  {id:'konsole',r:[445,893,120,110],act:()=>S.f.tool?'Unter der Konsole ist nur noch Raureif.':'Unter der Konsole deiner Kapsel klafft ein schmaler Spalt. <b>Stockdunkel</b> – das Notlicht reicht nicht bis dorthin. Blind hineingreifen? Lieber nicht.',
   use:{taschenlampe:konsoleLicht,uvlampe:konsoleLicht},no:{multitool:'Mit dem Multitool im Dunkeln herumstochern bringt nichts. Erst einmal sehen, was da ist.'}},
  {id:'panel',r:[835,690,52,115],act:tuerAct,use:{armband:tuerArmband},no:tuerNo()},
  {id:'tuer',r:[885,490,115,620],act:tuerAct,use:{armband:tuerArmband},no:tuerNo()},
  {id:'kasten',r:[975,800,105,180],act(){
    if(S.f.power) return 'Alle fünf Sicherungen sitzen. Der Strom fließt.';
    if(!S.f.kasten) return 'Ein Sicherungskasten. Der Deckel ist mit vier Kreuzschrauben fest verschraubt.';
    openFuse(); return 'Fünf leere Fächer, über jedem ein Symbol.'; },
   use:{multitool(){ if(S.f.kasten) return 'Der Deckel ist schon ab.'; S.f.kasten=1; give('sicherungen'); give('schaltplan'); sfx('slide');
     return 'Du drehst die vier Schrauben heraus und nimmst den Deckel ab. Die fünf Fächer sind leer – bei der Notabschaltung wurden alle Sicherungen gezogen. Sie stecken in einer Leiste im Deckel: <b>fünf Sicherungen</b>. Innen am Deckel klebt ein <b>Schaltplan</b>.'; },
    sicherungen(){ openFuse(); return 'Fünf Fächer, fünf Sicherungen.'; }},
   no:{armband:'Der Sicherungskasten hat keinen Scanner.',taschenlampe:()=>S.f.kasten?'Im Licht siehst du die Symbole über den Fächern ganz deutlich.':'Im Licht siehst du: Kreuzschrauben. Mit den Fingern bekommst du die nicht auf.',uvlampe:'Unter UV-Licht leuchtet am Kasten nichts. Die Farbmarken sitzen woanders.',schaltplan:'Der Plan sagt dir, welches Fach zu welchem Gerät gehört. Jetzt fehlen nur noch die Farben.'}}
 ],
 hint(){ const f=S.f;
  if(!f.band) return ['Deine eigene Kapsel ist offen. Vielleicht liegt darin noch etwas von dir.','Tippe auf die offene Kapsel in der Mitte.'];
  if(!f.spind) return ['Das Armband ist eine Kennung. Wo im Raum wartet ein Scanner darauf?','Die Spinde links haben Scanner. Einer davon gehört dir.','Benutze das Armband am zweiten Spind von links.'];
  if(!f.tool) return ['Unter deiner Kapsel ist es so dunkel, dass du nichts erkennst.','Leuchte mit der Taschenlampe in den Spalt unter der Kapselkonsole.'];
  if(!f.kasten) return ['Rechts neben der Tür hängt ein zugeschraubter Kasten.','Benutze das Multitool am Sicherungskasten.'];
  if(!f.med) return ['Über den Spinden hängt ein kleines Fach mit einem Kreuz.','Tippe auf das Medizinfach.'];
  if(!f.uv&&!has('uvlampe')) return ['Rafa schreibt auf dem Schaltplan vom „falschen Licht“. Welches Licht wäre das richtige?','Die Filterkappe macht aus einer normalen Lampe eine UV-Lampe.','Kombiniere Taschenlampe und Filterkappe im Inventar.'];
  if(!f.uv) return ['Die Kabel sehen alle grau aus. Aber manche Farbe sieht man nur unter UV-Licht.','Leuchte mit der UV-Lampe auf die Kabel unter der Decke.'];
  if(!f.power) return ['Schaltplan und Farbmarken gehören zusammen.','Der Schaltplan zeigt: Fach-Symbol → Gerät. Die UV-Marken zeigen: Gerät → Farbe. Setz beides zusammen.','Kreis gelb, Dreieck weiß, Quadrat grün, Raute blau, Stern rot.'];
  return ['Die Tür will wissen, wer du bist.','Benutze dein Armband am Bedienfeld neben der Tür.']; },
 end:['Kapitel 1 geschafft','Das Schott gleitet zur Seite. Ein langer Gang, in blassem Cyan. Hinter dir summt MIRAs Auge – und dann, zum ersten Mal, ein ganzes Wort:<br><br><b>„N… Noa?“</b><br><br>Sie kennt dich. Aber woher? Und warum hat sie gerade dich zuerst geweckt?'],
 ov(f){ const H_=f.power?'_h':'', pi=(n,x,y,w,h)=>`<image href="${A(n+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [`<defs>
   <radialGradient id="nyxTorch" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d8" stop-opacity=".8"/><stop offset="1" stop-color="#fff4d8" stop-opacity="0"/></radialGradient>
   <filter id="nyxGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  ${f.med?pi('p_med'+H_,0,305,195,235):''}
  ${f.spind?pi('p_spind'+H_,0,530,135,595):''}
  ${f.open?pi('p_tuer_h',840,440,185,700):''}
  ${f.kasten?pi('p_kasten'+H_,965,795,121,350):''}
  ${f.power?FUSE_SOLUTION.map((c,k)=>`<rect x="${1009+k*13.2}" y="862" width="7" height="26" rx="1.5" fill="${FARBHEX[c]}" opacity=".85"/>`).join(''):''}
  ${f.uv&&!f.power?`<rect width="${W}" height="${H}" fill="#7a2cff" opacity=".13"/><g filter="url(#nyxGlow)" class="flicker">${UV_MARKS.map(([sys,x,y,rot])=>`<rect x="${x-19}" y="${y-8}" width="38" height="16" rx="5" fill="${FARBHEX[UV[sys]]}" transform="rotate(${rot} ${x} ${y})"/>`).join('')}</g>`:''}
  <ellipse id="gFlash" cx="505" cy="965" rx="120" ry="70" fill="url(#nyxTorch)" opacity="0"/>`,
  `<defs><radialGradient id="nyxAmber"><stop offset="0" stop-color="#ffb347" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
   <radialGradient id="nyxCyan"><stop offset="0" stop-color="#6ff6ff" stop-opacity=".6"/><stop offset="1" stop-color="#6ff6ff" stop-opacity="0"/></radialGradient></defs>
  ${f.power?`<circle cx="966" cy="405" r="60" fill="url(#nyxCyan)" class="glint"/>`:`<circle cx="537" cy="210" r="150" fill="url(#nyxAmber)" class="flicker"/>`}`]; }
};
// UV-Marken: [System, x, y, Drehung] – auf den Kabeln kurz vor dem jeweiligen Gerät
const UV_MARKS=[['luft',222,172,-25],['licht',612,207,0],['kapsel',652,528,90],['auge',907,305,90],['tuer',862,640,90]];
function kabelAct(){ if(S.f.power) return 'Die Kabel summen leise. Strom!';
 if(S.f.uv) return 'Unter UV-Licht leuchten an den Kabeln <b>Farbmarken</b> – an jeder Abzweigung zu einem Gerät eine andere Farbe. Tippe die Geräte an, um dir die Farben genau anzusehen.';
 return 'Dicke Kabelstränge laufen unter der Decke entlang und verzweigen sich: zur Tür, zur Notlampe, zum Lüfter, zu den Kapseln und zu MIRAs Auge. Alle grau. Welches wohin gehört, sieht man nicht.'; }
function kabelUV(){ if(S.f.power) return 'Im hellen Licht ist von den UV-Marken nichts mehr zu sehen.'; if(S.f.uv) return 'Die Farbmarken leuchten. Lüfter, Lampe, Kapseln, MIRAs Auge, Tür – jedes Gerät hat seine Farbe.';
 S.f.uv=1; sfx('chime'); return 'Du schaltest die UV-Lampe ein. An den Kabeln leuchten plötzlich <b>Farbmarken</b> auf – Technikerfarbe, die nur unter UV-Licht sichtbar ist! Jede Abzweigung zu einem Gerät hat ihre eigene Farbe.'; }
function konsoleLicht(){ if(S.f.tool) return 'Da unten ist nichts mehr.'; S.f.tool=1; flash(); give('multitool'); sfx('click');
 return 'Im Lichtkegel blitzt etwas Metallisches: ein <b>Multitool</b>, unter die Konsole gerutscht. Du fischst es heraus.'; }
function tuerAct(){ if(S.f.open){ setTimeout(win,300); return 'Der Gang liegt vor dir.'; }
 if(!S.f.power) return 'Das Schott ist verriegelt. Das Bedienfeld daneben ist tot – kein Strom.'+uvHinweis('tuer');
 tone(660,.12,'sine',.08); tone(520,.18,'sine',.08,.15); return 'Das Bedienfeld leuchtet. MIRAs Stimme, abgehackt: <b>„I–den–ti–fi–zie–ren.“</b>'; }
function tuerArmband(){ if(!S.f.power) return 'Das Bedienfeld bleibt schwarz. Ohne Strom erkennt es niemanden.';
 if(S.f.open) return 'Die Tür ist offen.';
 S.f.open=1; give('kristall1'); sfx('door');
 setTimeout(()=>{ openPaper('kristall1'); $('mPaper').querySelector('[data-close]').addEventListener('click',()=>setTimeout(win,400),{once:true}); },1600);
 return 'Piep. „No… a.“ Das Schott gleitet zur Seite. Und aus einer Klappe unter MIRAs Auge gleitet etwas Leuchtendes in deine Hand: ein <b>Gedächtniskristall</b>.'; }
function tuerNo(){ return {multitool:'Das Schott ist aus massivem Stahl. Da hilft kein Schraubendreher.',taschenlampe:'Du leuchtest in den Türspalt. Dahinter: nur Dunkelheit.',uvlampe:'Du leuchtest in den Türspalt. Dahinter: nur Dunkelheit.',sicherungen:'Die Sicherungen gehören in den Sicherungskasten, nicht in die Tür.'}; }

/* ---------- Sicherungskasten (eigene Oberfläche) ---------- */
// Bild 1254×1254: Schild-Mitten und Fächer
const PLATE_X=[302,472,640,812,982], SLOT_X=[238,408,578,750,920];
let fuseLock=0;
function openFuse(){
 if(!Array.isArray(S.f.fz)) S.f.fz=[null,null,null,null,null];
 let selC=null;
 const pc=v=>v/1254*100;
 const plates=PLATE_X.map((x,k)=>`<div style="position:absolute;left:${pc(x-42)}%;top:${pc(388)}%;width:${pc(84)}%;height:${pc(84)}%;display:grid;place-items:center;pointer-events:none">${ico(SYM[SLOT_SYM[k]],'100%','#2b2118',3.2)}</div>`).join('');
 const body=dialog('Der Sicherungskasten',`<div class="nyxWrap"><div class="nyxBox" style="position:relative;width:100%;max-width:340px;margin:0 auto;aspect-ratio:1;border-radius:10px;overflow:hidden">${img('sicherungskasten.jpg','width:100%;display:block')}${plates}<div class="nyxSlots"></div></div>
  <div class="nyxTray" style="display:flex;justify-content:center;gap:10px;min-height:70px;margin:10px 0 2px"></div>
  <p class="nyxMsg small" style="min-height:3em;margin:2px 0 8px"></p><button class="btn pri" id="nyxGo"></button></div>`,'Zurück').querySelector('.nyxWrap');
 const slotsEl=body.querySelector('.nyxSlots'), tray=body.querySelector('.nyxTray'), msg=body.querySelector('.nyxMsg'), go=body.querySelector('#nyxGo');
 go.textContent=tr('Hauptschalter umlegen');
 const fz=S.f.fz;
 const draw=()=>{
  slotsEl.innerHTML=SLOT_X.map((x,k)=>`<button class="nyxSlot" data-s="${k}" aria-label="${k+1}" style="position:absolute;left:${pc(x)}%;top:${pc(505)}%;width:${pc(125)}%;height:${pc(345)}%;border:0;padding:0;background:none;cursor:pointer">${fz[k]?img('fuse_'+fz[k]+'.webp','position:absolute;left:50%;top:5%;height:88%;transform:translateX(-50%);filter:drop-shadow(0 4px 6px #000a)'):''}</button>`).join('');
  tray.innerHTML=FARBEN.filter(c=>!fz.includes(c)).map(c=>`<button class="nyxFuse" data-c="${c}" aria-label="${tr(FARBNAME[c])}" style="border:2px solid ${selC===c?'#6ff6ff':'transparent'};border-radius:10px;background:${selC===c?'#6ff6ff22':'none'};padding:4px;height:70px;cursor:pointer">${img('fuse_'+c+'.webp','height:100%;display:block')}</button>`).join('');
  go.disabled=fz.some(x=>!x); go.style.opacity=go.disabled?.5:1;
 };
 msg.textContent=tr('Tippe eine Sicherung an und dann ein Fach. Antippen einer steckenden Sicherung nimmt sie wieder heraus.');
 draw();
 body.addEventListener('click',e=>{
  const fb=e.target.closest('.nyxFuse'), sb=e.target.closest('.nyxSlot');
  if(fb){ selC=selC===fb.dataset.c?null:fb.dataset.c; sfx('click'); draw(); return; }
  if(sb){ const k=+sb.dataset.s;
   if(fz[k]){ fz[k]=null; sfx('slide'); draw(); return; }
   if(!selC){ msg.textContent=tr('Wähle zuerst unten eine Sicherung aus.'); return; }
   fz[k]=selC; selC=null; sfx('click'); draw(); return; }
  if(e.target.id!=='nyxGo') return;
  if(Date.now()<fuseLock){ msg.textContent=tr('Der Kasten ist noch heiß von den Funken. Warte einen Moment …'); return; }
  if(fz.some(x=>!x)){ msg.textContent=tr('Erst müssen alle fünf Fächer belegt sein.'); return; }
  if(fz.join()===FUSE_SOLUTION.join()){ closeDialog(); S.f.power=1; take('sicherungen'); sfx('chime');
   say('Klack. Ein tiefes Summen geht durch die Station. Die Deckenlampen flackern auf, der Lüfter beginnt zu brummen – und über der Tür öffnet sich <b>MIRAs Auge</b>.'); render(); return; }
  fuseLock=Date.now()+4000; sfx('no'); tone(140,.25,'sawtooth',.06);
  msg.textContent=tr('Ein Knall, Funken! Die Notabschaltung wirft alle fünf Sicherungen wieder aus. MIRA, verzerrt: „Feh–ler. Neu–start.“');
  setTimeout(()=>{ for(let k=0;k<5;k++) fz[k]=null; draw(); },700);
 });
}

/* ================= KAPITEL 2: DER HYDROGARTEN ================= */
// Beete: hinten links, hinten rechts, vorne links, vorne rechts (Kaktus)
const PFL={
 sternwurz:{n:'Sternwurz',farbe:'blau',fname:'blau',blaetter:4,ico:'<path d="M20 5l4.4 9.4 10.3 1.2-7.6 7 2 10.2L20 27.7l-9.1 5.1 2-10.2-7.6-7 10.3-1.2z"/>'},
 sonnenbohne:{n:'Sonnenbohne',farbe:'orange',fname:'orange',blaetter:6,ico:'<circle cx="20" cy="20" r="7"/><path d="M20 4v6M20 30v6M4 20h6M30 20h6M8.7 8.7l4.2 4.2M27.1 27.1l4.2 4.2M8.7 31.3l4.2-4.2M27.1 12.9l4.2-4.2"/>'},
 mondbohne:{n:'Mondbohne',farbe:'weiss',fname:'weiß',blaetter:9,ico:'<path d="M26 6a14 14 0 1 0 8 22A12 12 0 1 1 26 6z"/>'},
 glaskaktus:{n:'Glaskaktus',farbe:'pink',fname:'rosa',blaetter:3,ico:'<path d="M17 36V10a3 3 0 0 1 6 0v26M17 24h-5a3 3 0 0 1-3-3v-5M23 20h5a3 3 0 0 0 3-3v-4M12 36h16"/>'}
};
const BEET={b_bl:'sternwurz',b_br:'sonnenbohne',b_fl:'mondbohne',b_fr:'glaskaktus'};
// Schilder an den Beeten (Mitte, Breite) – Piktogramme als SVG
const SCHILD={b_bl:[392,702,50],b_br:[727,702,50],b_fl:[372,1035,80],b_fr:[852,1035,80]};
const ETIKETT=['blau','pink','orange','weiss'];       // Reihenfolge der Farbpunkte
const FARB2={blau:'#3d7bff',pink:'#ff8fc8',orange:'#ff9a2e',weiss:'#f4f4f4'};
const FARB2NAME={blau:'blau',pink:'rosa',orange:'orange',weiss:'weiß'};
const CODE2=ETIKETT.map(f=>Object.values(PFL).find(p=>p.farbe===f).blaetter).join('');   // 4369
const o2=()=>S.f.algen?21:S.f.wasser?19:16;
const pflIco=(k,sz,col='#2c2418',sw=2.6)=>ico(PFL[k].ico,sz,col,sw);
const P_NOTIZ=`<b>Gießplan Hydrogarten</b> (falls ich mal nicht da bin)<div style="display:grid;grid-template-columns:auto 1fr;gap:6px 10px;align-items:center;margin:8px 0;font-style:normal">`
 +['sternwurz','sonnenbohne','mondbohne'].map(k=>`${pflIco(k,30)}<span><b>${PFL[k].n}</b> – durstig. Jeden Tag gießen.</span>`).join('')
 +`${pflIco('glaskaktus',30)}<span><b>Glaskaktus</b> – <b>NIEMALS gießen!</b> Er saugt sich voll, bis er springt. Er blüht auch so.</span></div>`
 +'Das Saatgut-Fach öffnet sich mit meinen vier Schätzen: <b>Zähl ihre Blütenblätter</b> – in der Reihenfolge der Farbpunkte auf dem Etikett. Das Etikett trage ich immer bei mir. Also irgendwo in meinem Kittel.<br><br>– Teo';
ITEMS.notiz.paper=['Teos Notizbuch',P_NOTIZ];
const P_ETIKETT=`<div style="text-align:center"><svg viewBox="0 0 120 230" style="width:120px;height:230px"><path d="M20 30q0-14 14-14h52q14 0 14 14v150l-40 40-40-40z" fill="#f3eee2" stroke="#b9ad92" stroke-width="2"/><circle cx="60" cy="34" r="7" fill="#d8cfbb" stroke="#a89b7f"/>${ETIKETT.map((f,k)=>`<circle cx="60" cy="${72+k*34}" r="12" fill="${FARB2[f]}" stroke="#0004" stroke-width="1.5"/>`).join('')}</svg></div>`+'In Teos Schrift: „Meine vier Schätze“. Darunter vier Farbpunkte, von oben nach unten.';
ITEMS.etikett.paper=['Saatgut-Etikett',P_ETIKETT];
// Rohrwand: 3 Reihen × 4 Spalten. Öffnungen: 0 oben, 1 rechts, 2 unten, 3 links (Drehung im Uhrzeigersinn)
const ROHR={I:[0,2],L:[0,1],T:[0,1,2]};
const GRID=[['I','I','I','I'],['I','L','T','L'],['L','T','L','T']];
const ROT_START=[[1,1,0,1],[1,2,0,1],[2,0,1,2]];
const AUSGANG=['b_fl','b_br','b_fr','b_bl'];          // welcher Ausgang (Spalte) zu welchem Beet führt
const RW_X=[210,488,765,1043], RW_Y=[352,612,875], RW_OUT=[182,460,740,1015];
function fluss(rot){
 const offen=(r,c)=>ROHR[GRID[r][c]].map(d=>(d+rot[r][c])%4), nass=new Set(), aus=new Set(), DR=[[-1,0],[0,1],[1,0],[0,-1]];
 if(!offen(2,1).includes(2)) return {nass,aus};
 const q=[[2,1]]; nass.add('2,1');
 while(q.length){ const [r,c]=q.shift();
  for(const d of offen(r,c)){ const nr=r+DR[d][0], nc=c+DR[d][1];
   if(nr<0){ aus.add(c); continue; }
   if(nr>2||nc<0||nc>3||nass.has(nr+','+nc)) continue;
   if(offen(nr,nc).includes((d+2)%4)){ nass.add(nr+','+nc); q.push([nr,nc]); } } }
 return {nass,aus};
}
const bettPlan=b=>{ const pos={b_bl:[0,0],b_br:[1,0],b_fl:[0,1],b_fr:[1,1]}[b];
 return `<path d="M-16 -20a16 6 0 0 1 32 0" fill="none" stroke="#4a4058" stroke-width="3"/>`+[[0,0],[1,0],[0,1],[1,1]].map(([x,y])=>`<rect x="${-17+x*18}" y="${-14+y*16}" width="15" height="13" rx="2" fill="${x===pos[0]&&y===pos[1]?'#38b6ff':'#cfc8da'}" stroke="#4a4058" stroke-width="1.5"/>`).join(''); };
let pipeLock=0;
function openPipes(){
 if(!Array.isArray(S.f.rot)) S.f.rot=ROT_START.map(r=>r.slice());
 const rot=S.f.rot, pc=v=>v/1254*100, T=172;
 const zu=`<path d="M627 1254V1012H488V960" fill="none" stroke="#3a3149" stroke-width="40"/><path d="M627 1254V1012H488V960" fill="none" stroke="#8d82a3" stroke-width="28"/><path d="M621 1254V1006H482V960" fill="none" stroke="#cfc6e0" stroke-width="5" opacity=".5"/>`;
 const badges=RW_OUT.map((x,c)=>`<g transform="translate(${x} 92)"><circle r="78" fill="#ece8f2" stroke="#3d3550" stroke-width="6"/><g transform="scale(2.5) translate(0 3)">${bettPlan(AUSGANG[c])}</g></g>`).join('');
 const body=dialog('Der Wasserverteiler',`<div class="nyxWrap"><div class="nyxRW" style="position:relative;width:100%;max-width:340px;margin:0 auto;aspect-ratio:1;border-radius:10px;overflow:hidden">${img('rohrwand.jpg','width:100%;display:block')}
  <svg viewBox="0 0 1254 1254" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${zu}<g class="nyxOut"></g>${badges}</svg><div class="nyxTiles"></div></div>
  <p class="nyxMsg small" style="min-height:3em;margin:8px 0"></p><button class="btn pri" id="nyxPump"></button></div>`,'Zurück').querySelector('.nyxWrap');
 const tiles=body.querySelector('.nyxTiles'), msg=body.querySelector('.nyxMsg'), out=body.querySelector('.nyxOut');
 body.querySelector('#nyxPump').textContent=tr('Pumpe starten');
 msg.textContent=tr('Tippe ein Rohrstück an, um es zu drehen. Die kleinen Pläne über den Ausgängen zeigen, zu welchem Beet ein Ausgang führt.');
 const draw=(nass=new Set())=>{ tiles.innerHTML=GRID.map((row,r)=>row.map((t,c)=>`<button class="nyxTile" data-r="${r}" data-c="${c}" aria-label="${r+1}-${c+1}" style="position:absolute;left:${pc(RW_X[c]-T/2)}%;top:${pc(RW_Y[r]-T/2)}%;width:${pc(T)}%;height:${pc(T)}%;border:0;padding:0;border-radius:50%;overflow:hidden;background:#2a2433;cursor:pointer;${nass.has(r+','+c)?'box-shadow:0 0 14px 4px #5ff0ff;':''}">${img('rohr_'+t+'.webp',`width:100%;height:100%;display:block;transform:rotate(${rot[r][c]*90}deg);transition:transform .2s;${nass.has(r+','+c)?'filter:brightness(1.2) sepia(.4) hue-rotate(150deg) saturate(2.5)':''}`)}</button>`).join('')).join(''); };
 draw();
 body.addEventListener('click',e=>{
  const tb=e.target.closest('.nyxTile');
  if(tb){ const r=+tb.dataset.r, c=+tb.dataset.c; rot[r][c]=(rot[r][c]+1)%4; out.innerHTML=''; sfx('click'); draw(); return; }
  if(e.target.id!=='nyxPump') return;
  if(Date.now()<pipeLock){ msg.textContent=tr('Die Pumpe läuft gerade noch aus …'); return; }
  if(!S.f.ventil){ sfx('no'); msg.textContent=tr('Nichts passiert. Das Hauptventil ist zu – und ohne Handrad lässt es sich nicht öffnen.'); return; }
  if(!S.f.filter){ sfx('no'); tone(90,.8,'sawtooth',.05); msg.textContent=tr('Die Pumpe heult auf, aber es kommt kein Tropfen. Irgendetwas verstopft sie.'); return; }
  const {nass,aus}=fluss(rot); draw(nass); sfx('slide'); tone(200,.6,'sine',.06);
  out.innerHTML=[...aus].map(c=>`<circle cx="${RW_OUT[c]}" cy="92" r="84" fill="#5ff0ff" opacity=".55"/>`).join('');
  const ok=aus.has(0)&&aus.has(1)&&aus.has(3)&&!aus.has(2);
  if(ok){ setTimeout(()=>{ closeDialog(); S.f.wasser=1; sfx('chime'); say('Wasser rauscht durch die Rohre und sprudelt in die drei Beete. Die Erde wird dunkel und feucht – und vor deinen Augen richten sich die Pflanzen auf. Blüten öffnen sich! Die Anzeige neben der Schleuse klettert: <b>O₂ 19 %</b>. Der Glaskaktus bleibt schön trocken.'); render(); },1400); return; }
  pipeLock=Date.now()+2500;
  const namen=[...aus].map(c=>tr(PFL[BEET[AUSGANG[c]]].n));
  if(aus.has(2)){ sfx('no'); msg.textContent=tr('Wasser schießt in Richtung Glaskaktus! MIRA stoppt die Pumpe gerade noch: „Kak–tus. Nein.“'); }
  else if(!aus.size) msg.textContent=tr('Die Pumpe brummt, aber das Wasser kommt in keinem Beet an.');
  else msg.textContent=tf('Wasser fließt – aber nur zu: {0}. Teos Gießplan verlangt mehr.',namen.join(', '));
  setTimeout(()=>{ draw(); out.innerHTML=''; },1800);
 });
}
// Blüte in Nahansicht: Blütenblätter einzeln gesetzt (die Anzahl ist Teil des Codes)
function openBluete(k){ const p=PFL[k], n=p.blaetter;
 const petals=[...Array(n)].map((_,i)=>img('blatt_'+p.farbe+'.webp',`position:absolute;left:50%;bottom:50%;height:42%;transform-origin:50% 100%;transform:translateX(-50%) rotate(${i*360/n}deg)${n>6?' scaleX(.6)':''};filter:drop-shadow(0 2px 3px #0006)`)).join('');
 dialog(p.n,`<div style="position:relative;width:min(250px,70vw);aspect-ratio:1;margin:0 auto 10px;border-radius:50%;background:radial-gradient(closest-side,#2f4a2c,#14241a 70%,#0000)">${petals}${img('bluete_mitte.webp','position:absolute;left:50%;top:50%;width:24%;transform:translate(-50%,-50%)')}</div><p>${tr(k==='glaskaktus'?'Die Blüte des Glaskaktus. Zart rosa, fast durchsichtig.':'Die Blüte hat sich geöffnet.')}</p>`);
 sfx('slide');
}
const beetHot=(id,r)=>({id,r,act(){ const k=BEET[id], p=PFL[k];
  if(k==='glaskaktus'){ openBluete(k); return 'Der Glaskaktus. Er glitzert wie Eis und blüht – ganz ohne Wasser.'; }
  if(!S.f.wasser) return tf('Auf dem Schild: das Zeichen der <b>{0}</b>. Die Pflanzen sind verdorrt, die Erde ist rissig und staubtrocken.',tr(p.n));
  openBluete(k); return tf('Die {0} blüht!',tr(p.n)); },
 no:{ventilrad:'Das Handrad gehört nicht ins Beet.',gartenschere:'Jetzt etwas abschneiden? Die Pflanzen haben genug gelitten.',algenstarter:'Algen gehören in den Reaktor, nicht ins Beet.',multitool:'Im Beet gibt es nichts zu schrauben.'}});
const R2={
 title:'Der Hydrogarten', chapter:'Kapitel 2', img:A('garten.jpg'), introImg:A('intro2.jpg'), keep:['armband','multitool','kristall1'],
 intro:['Der Gang ist lang und still. Unter deinen Schritten knirscht schmelzender Frost.','Am Ende eine runde Schleuse. Dahinter violettes Licht – und Blätter.','Der Hydrogarten. Hier wächst, was die Crew atmet und isst. Doch alles ist verdorrt.','Neben der nächsten Schleuse leuchtet eine Anzeige: 16 Prozent Sauerstoff. Zu wenig. Viel zu wenig.'],
 firstMsg:'Die Luft ist dünn. Tippe auf Dinge im Raum, um sie zu untersuchen.',
 combos:[],
 comboNo:{'etikett+notiz':'Notiz und Etikett gehören zusammen – aber nur im Kopf. Den Code musst du dir aus den Blüten zusammenzählen.',
  'gartenschere+ventilrad':'Die paar Blätter am Handrad stören nicht.','multitool+ventilrad':'Das Handrad ist in Ordnung. Es fehlt nur am richtigen Ort.',
  'algenstarter+multitool':'Die Kartusche ist dicht verschlossen. Sie kommt als Ganzes in den Reaktor.','gartenschere+multitool':'Zwei Werkzeuge, null Ergebnis.'},
 code:CODE2,
 onCode(){ S.f.lade=1; give('algenstarter'); return 'Klick! Die Schublade gleitet auf. Darin, in Kühlgel gebettet: ein <b>Algenstarter</b>.'; },
 cuts:[],
 hot:[
  {id:'licht',r:[220,40,310,210],act:()=>'Pflanzenlicht. Violett, weil Pflanzen vor allem rotes und blaues Licht brauchen – das grüne werfen sie zurück. Darum sind Blätter grün.'},
  {id:'ranken',r:[500,0,586,330],act:()=>S.f.ranken?'Saubere Schnitte. Die Ranken wachsen schon wieder nach.':'Dicke Ranken haben das Rankgitter überwuchert. Mittendrin, hoch oben, hängt ein <b>Handrad</b>. Mit bloßen Händen kommst du nicht durch.',
   use:{gartenschere(){ if(S.f.ranken) return 'Das reicht. Mehr musst du nicht schneiden.'; S.f.ranken=1; give('ventilrad'); sfx('slide'); return 'Schnipp, schnapp – Ranke um Ranke fällt. Mit einem Klonk landet das <b>Ventilrad</b> vor deinen Füßen.'; }},
   no:{multitool:'Mit der kleinen Säge des Multitools sägst du hier bis morgen.',armband:'Die Ranken interessieren sich nicht für deinen Ausweis.'}},
  {id:'verteiler',r:[20,60,280,330],act(){ openPipes(); return 'Der Wasserverteiler. Zwölf Rohrstücke, die sich drehen lassen.'; },
   no:{ventilrad:'Das Handrad gehört auf das Hauptventil darunter.',multitool:'Die Rohrstücke lassen sich von Hand drehen. Werkzeug brauchst du nicht.'}},
  {id:'ventil',r:[110,398,150,115],act:()=>S.f.ventil?'Das Hauptventil ist offen.':'Das Hauptventil. Das Handrad fehlt – nur der kahle Vierkant ragt heraus.',
   use:{ventilrad(){ S.f.ventil=1; take('ventilrad'); sfx('unlock'); return 'Das Handrad passt genau auf den Vierkant. Du drehst – in den Rohren gurgelt es.'+(S.f.filter?' Die Pumpe ist bereit.':' Aber die Pumpe bleibt still.'); }},
   no:{multitool:'Mit der Zange des Multitools bekommst du den Vierkant keinen Millimeter gedreht.',gartenschere:'Die Schere ist für Pflanzen, nicht für Ventile.'}},
  {id:'mantel',r:[5,390,95,400],act(){ if(S.f.etikett) return 'Teos Kittel. Er riecht nach Erde und Basilikum.'; S.f.etikett=1; give('etikett'); return 'Teos Laborkittel. In der Brusttasche steckt ein <b>Saatgut-Etikett</b> mit vier Farbpunkten. Und ein Bonbonpapier.'; }},
  {id:'pumpe',r:[55,590,225,300],act:()=>S.f.filter?'Die Pumpe ist sauber und bereit.':S.f.filterAuf?'Das Filtergehäuse ist offen – vollgestopft mit einem dicken Wurzelknoten.':'Eine Wasserpumpe. Aus dem Filtergehäuse quellen dicke, trockene Wurzeln. Das Gehäuse ist verschraubt.',
   use:{multitool(){ if(S.f.filterAuf) return 'Das Gehäuse ist schon offen.'; S.f.filterAuf=1; sfx('slide'); return 'Du schraubst das Filtergehäuse auf. Innen: ein einziger Wurzelknoten. Da kommt kein Tropfen durch.'; },
    gartenschere(){ if(S.f.filter) return 'Der Filter ist frei.'; if(!S.f.filterAuf) return 'Du schneidest die Wurzeln außen ab – aber im Gehäuse wuchern sie weiter. Du musst es erst öffnen.'; S.f.filter=1; sfx('slide'); return 'Schnipp, schnipp … Du schneidest den Wurzelknoten heraus. Der Filter ist frei!'; }},
   no:{ventilrad:'Das Handrad passt nicht an die Pumpe. Es gehört auf ein Ventil.',armband:'Die Pumpe braucht keinen Ausweis. Sie braucht freie Bahn.'}},
  {id:'luke',r:[425,340,230,240],act:lukeAct,use:{armband:()=>S.f.algen?lukeAct():'Die Schleuse erkennt dein Armband – aber solange die Luft zu dünn ist, bleibt sie zu.'},no:{multitool:'Die Verriegelung ist elektronisch. Mit Schrauben kommst du nicht weiter.'}},
  {id:'anzeige',r:[672,398,52,64],act:()=>tf('Die Anzeige: <b>O₂ {0} %</b>.',o2())+(o2()<21?' Die Schleuse öffnet erst ab 21 %.':' Genug zum Atmen.')},
  {id:'reaktor',r:[825,285,125,360],act:()=>S.f.algen?'Der Algenreaktor blubbert grün. Jede Blase ist ein bisschen Sauerstoff.':'Ein Algenreaktor. Das Wasser darin ist trüb und still – die Algenkultur ist abgestorben. Ohne frische Algen kein Sauerstoff.',
   use:{algenstarter(){ S.f.algen=1; take('algenstarter'); sfx('chime'); return 'Du setzt die Kartusche in den Einlass. Grünes Leuchten breitet sich im Zylinder aus, Blasen steigen auf. Die Anzeige neben der Schleuse springt auf <b>O₂ 21 %</b>.'; }},
   no:{multitool:'Am Reaktor ist nichts kaputt. Es fehlt nur Leben darin.',gartenschere:'Im Reaktor gibt es nichts zu schneiden.'}},
  {id:'schrank',r:[945,455,125,415],act:()=>'Saatgut in Tütchen, Dünger, Ersatzschläuche. Nichts davon hilft dir gerade.'},
  {id:'lade',r:[945,555,125,92],act(){ if(S.f.lade) return 'Die Schublade ist leer.'; openSafe(); return 'Die mittlere Schublade hat eine Zifferntastatur. Darüber eingeprägt: ein kleines Samenkorn.'; },
   no:{multitool:'Aufbrechen? Darin liegt vielleicht etwas Empfindliches.',etikett:'Das Etikett ist kein Schlüssel. Aber es hilft dir, den Code zu finden.',notiz:'Teos Notiz sagt dir, wie der Code entsteht. Die Ziffern musst du selbst finden.'}},
  {id:'tisch',r:[0,1085,380,363],act:()=>'Handschuhe, Töpfe, Erde in allen Ritzen. Hier hat Teo gearbeitet.'},
  {id:'schere',r:[188,1118,170,64],vis:()=>!S.f.schere,act(){ S.f.schere=1; give('gartenschere'); return 'Du nimmst die <b>Gartenschere</b>.'; }},
  {id:'notiz',r:[160,1190,172,122],vis:()=>!S.f.notiz,act(){ S.f.notiz=1; give('notiz'); return 'Teos <b>Notizbuch</b>. Tippe es unten zweimal an, um es zu lesen.'; }},
  beetHot('b_bl',[265,520,255,240]), beetHot('b_br',[575,520,280,240]), beetHot('b_fl',[175,720,380,385]), beetHot('b_fr',[600,690,440,460])
 ],
 hint(){ const f=S.f;
  if(!f.schere||!f.notiz) return ['Auf der Werkbank vorne liegen Teos Sachen.','Nimm die Gartenschere und das Notizbuch von der Werkbank.'];
  if(!f.ranken) return ['Hoch oben in den Ranken hängt etwas Rundes aus Metall.','Schneide die Ranken mit der Gartenschere.'];
  if(!f.ventil) return ['Das Handrad gehört zu einem Ventil, dem der Griff fehlt.','Benutze das Ventilrad am Hauptventil links an der Rohrwand.'];
  if(!f.filterAuf) return ['Die Pumpe läuft nicht. Etwas wächst aus ihrem Filtergehäuse.','Das Gehäuse ist verschraubt. Benutze das Multitool an der Pumpe.'];
  if(!f.filter) return ['Das Filtergehäuse ist offen, aber voller Wurzeln.','Schneide den Wurzelknoten mit der Gartenschere heraus.'];
  if(!f.wasser) return ['Das Wasser muss zu den richtigen Beeten. Wer verträgt kein Wasser?','Teos Gießplan: alle Beete außer dem Glaskaktus. Über jedem Ausgang der Rohrwand zeigt ein kleiner Plan, zu welchem Beet er führt.','Dreh die Rohre so, dass Wasser aus den Ausgängen 1, 2 und 4 (von links) kommt, aber nicht aus Ausgang 3 – der führt zum Kaktus. Dann Pumpe starten.'];
  if(!f.etikett) return ['Teo schreibt, wo er das Etikett aufbewahrt.','Schau in die Tasche des Kittels links an der Wand.'];
  if(!f.lade) return ['Die Schublade will vier Ziffern: Blütenblätter, in der Reihenfolge der Punkte auf dem Etikett.','Tippe die vier Beete an und zähle die Blütenblätter. Das Etikett zeigt von oben nach unten: blau, rosa, orange, weiß.','Sternwurz 4, Glaskaktus 3, Sonnenbohne 6, Mondbohne 9. Der Code ist '+CODE2+'.'];
  if(!f.algen) return ['Der Algenstarter gehört dorthin, wo Algen wachsen.','Benutze den Algenstarter am großen Glaszylinder rechts.'];
  return ['Die Luft ist wieder gut.','Öffne die Schleuse in der Mitte.']; },
 end:['Kapitel 2 geschafft','Die Schleuse rollt zur Seite. Warme, feuchte Luft strömt mit dir hinaus – sie riecht nach Erde und Grün. Aus dem Lautsprecher, klarer als zuvor:<br><br><b>„Luft… gut. Danke, Noa.“</b><br><br>Dahinter liegt das Labor. Auf einem Bildschirm blinkt ein Name: <b>Yuki Han</b>. Und darunter ein Wort, das dir nicht gefällt: <b>Strahlung</b>.'],
 ov(f){ const pi=(n,x,y,w,h)=>`<image href="${A(n+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [`${f.ranken?pi('p_ranken',495,0,591,545):''}${f.ventil?pi('p_ventil',115,395,147,120):''}${f.filter?pi('p_pumpe',55,585,230,315):''}
  ${f.wasser?pi('p_beete',165,470,700,695):''}${f.algen?pi('p_reaktor',818,278,134,374):''}${f.lade?pi('p_lade',893,548,185,164):''}${f.luke?pi('p_luke',415,318,357,282):''}
  ${f.schere?pi('p_schere',180,1115,185,75):''}${f.notiz?pi('p_notiz',150,1185,190,140):''}
  ${Object.entries(SCHILD).map(([b,[x,y,w]])=>`<g transform="translate(${x-w*.2} ${y-w*.2}) scale(${w*.4/40})" opacity=".8">${ico(PFL[BEET[b]].ico,40,'#2b2530',2.8).replace('<svg','<svg x="0" y="0"')}</g>`).join('')}
  ${f.luke?'':`<text x="698" y="425" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="${o2()<21?'#ffb347':'#6ff6a0'}">O₂</text><text x="698" y="445" text-anchor="middle" font-family="ui-monospace,monospace" font-weight="700" font-size="15" fill="${o2()<21?'#ffb347':'#6ff6a0'}" class="glint">${o2()}%</text>`}`,
  `<defs><radialGradient id="nyxAlg"><stop offset="0" stop-color="#7dff6a" stop-opacity=".45"/><stop offset="1" stop-color="#7dff6a" stop-opacity="0"/></radialGradient></defs>
  ${f.algen?`<ellipse cx="885" cy="470" rx="170" ry="230" fill="url(#nyxAlg)" class="flicker"/>`:''}`]; }
};
function lukeAct(){ const f=S.f;
 if(f.luke){ setTimeout(win,300); return 'Der Weg ist frei.'; }
 if(!f.algen) return tf('Die Schleuse ist verriegelt. Auf der Anzeige daneben: <b>O₂ {0} %</b>. Unter 21 % öffnet sie nicht – Sicherheitssperre.',o2());
 f.luke=1; give('kristall2'); sfx('door');
 setTimeout(()=>{ openPaper('kristall2'); $('mPaper').querySelector('[data-close]').addEventListener('click',()=>setTimeout(win,400),{once:true}); },1600);
 return 'Mit einem Zischen entriegelt die Schleuse und rollt zur Seite. Aus dem Lautsprecher daneben: „Kri–stall.“ Eine kleine Klappe öffnet sich – darin ein zweiter <b>Gedächtniskristall</b>.'; }

/* ================= KAPITEL 3: DAS LABOR ================= */
SYM.kreuz='<path d="M9 9 31 31M31 9 9 31"/>';
const TASTEN=['kreis','dreieck','quadrat','raute','stern','kreuz'];
// Was man im Mikroskop sieht (um 180° gedreht!) – Positionen oben, rechts, unten, links
const MIKRO={oben:'dreieck',rechts:'stern',unten:'kreis',links:'quadrat'};
const GEGEN={oben:'unten',unten:'oben',links:'rechts',rechts:'links'};
const WB_ORDER=['unten','links','oben','rechts'];       // Whiteboard: 1 unten, 2 links, 3 oben, 4 rechts
const CODE3=WB_ORDER.map(p=>MIKRO[GEGEN[p]]);           // dreieck, stern, kreis, quadrat
const POS={oben:[0,-1],rechts:[1,0],unten:[0,1],links:[-1,0]};
// Whiteboard-Skizze (Zelle mit nummerierten Stellen und Pfeilen)
const wbSVG=(gross)=>{ const r=gross?70:60, cx=gross?110:0, cy=gross?100:0, d=r*.62;
 let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#3a55a8" stroke-width="${gross?3:5}"/><circle cx="${cx}" cy="${cy}" r="${r*.22}" fill="none" stroke="#3a55a8" stroke-width="${gross?2.5:4}"/>`;
 const pts=WB_ORDER.map(p=>[cx+POS[p][0]*d,cy+POS[p][1]*d]);
 pts.forEach(([x,y],k)=>{ s+=`<text x="${x}" y="${y+ (gross?8:11)}" text-anchor="middle" font-family="Comic Sans MS,Segoe Print,cursive" font-weight="700" font-size="${gross?24:32}" fill="#c0392b">${k+1}</text>`; });
 for(let k=0;k<3;k++){ const [x1,y1]=pts[k],[x2,y2]=pts[k+1], mx=(x1+x2)/2+(cy-(y1+y2)/2)*-.25+(cx-(x1+x2)/2)*-.25, my=(y1+y2)/2+(cx-(x1+x2)/2)*.0+(cy-(y1+y2)/2)*-.25;
  s+=`<path d="M${x1+(x2-x1)*.25} ${y1+(y2-y1)*.25}Q${mx} ${my} ${x1+(x2-x1)*.75} ${y1+(y2-y1)*.75}" fill="none" stroke="#c0392b" stroke-width="${gross?2:3}" stroke-dasharray="${gross?'5 4':'7 5'}"/>`; }
 return s; };
const P_TABLET='<b>Yuki Han – Laborprotokoll</b><br><br><b>Tag 208.</b> Die Strahlungswerte steigen. MIRA sagt, ein Sturm kommt – der größte seit Beginn der Messungen.<br><br><b>Tag 209.</b> Ich habe meine eigene Blutprobe untersucht. In den Zellen bilden sich winzige Kristalle. Vier pro Zelle, immer an denselben Stellen. Das ist die Strahlung.<br><br><b>Tag 211.</b> MIRA will uns einfrieren, bis der Sturm vorbei ist. Ich habe zugestimmt. Die Probe liegt im Kühlschrank. MIRA hat die Tür zur Brücke mit dem Kristallmuster verriegelt: Wer weiter will, soll erst verstehen, was der Sturm mit uns gemacht hat.<br><br><b>Protokoll für die Probe:</b><br>1. Auftauen (Thermoblock)<br>2. Zentrifugieren – <i>Gegengewicht nicht vergessen!</i><br>3. Bodensatz auf einen Objektträger<br>4. Violett färben<br>5. Mikroskop<br><br><i>Achtung: Unser Mikroskop zeigt alles um 180° gedreht. Oben ist unten, links ist rechts. Erst zurückdrehen, dann in der Reihenfolge vom Whiteboard lesen!</i>';
function openMikro(){
 const pc=v=>v/1254*100, d=175;
 const syms=Object.entries(MIKRO).map(([p,sym])=>`<g transform="translate(${622+POS[p][0]*d-50} ${612+POS[p][1]*d-50}) scale(2.5)"><svg x="0" y="0" width="40" height="40" viewBox="0 0 40 40" fill="#2e0b55" fill-opacity=".7" stroke="#1d0638" stroke-width="2.2" stroke-linejoin="round">${SYM[sym]}</svg></g>`).join('');
 const body=dialog('Das Mikroskop',`<div class="nyxWrap"><div class="nyxMik" style="position:relative;width:100%;max-width:330px;margin:0 auto;aspect-ratio:1;border-radius:50%;overflow:hidden;background:#000">
  <div class="nyxBlur" style="position:absolute;inset:0">${img('mikroskop.jpg','width:100%;display:block')}<svg viewBox="0 0 1254 1254" style="position:absolute;inset:0;width:100%;height:100%">${syms}</svg></div></div>
  <input type="range" min="0" max="100" value="${S.f.fokus??12}" class="nyxFok" style="width:90%;margin:14px auto 4px;display:block;accent-color:#6ff6ff" aria-label="Fokus">
  <p class="nyxMsg small" style="min-height:3em;margin:4px 0"></p></div>`,'Zurück').querySelector('.nyxWrap');
 const blur=body.querySelector('.nyxBlur'), fok=body.querySelector('.nyxFok'), msg=body.querySelector('.nyxMsg');
 const upd=()=>{ const v=+fok.value, b=Math.abs(v-72)/5; S.f.fokus=v; blur.style.filter=`blur(${b.toFixed(1)}px)`;
  msg.innerHTML=b<1.6?tr('Scharf! In der Zelle sitzen <b>vier dunkle Kristalle</b> rund um den Kern.'):tr('Verschwommen. Schieb den Fokus-Regler, bis das Bild scharf ist.'); };
 fok.addEventListener('input',upd); upd();
}
let padLock=0;
function openPad(){
 const eing=[];
 const body=dialog('Das Türschloss',`<div class="nyxWrap"><div class="nyxShow" style="display:flex;justify-content:center;gap:8px;margin:6px 0 14px"></div>
  <div style="display:grid;grid-template-columns:repeat(3,64px);gap:10px;justify-content:center">${TASTEN.map(t=>`<button class="nyxKey" data-t="${t}" aria-label="${t}" style="height:64px;border-radius:12px;border:1px solid #6ff6ff55;background:#122a2e;cursor:pointer;display:grid;place-items:center">${ico(SYM[t],36,'#9ff8ff',2.8)}</button>`).join('')}</div>
  <p class="nyxMsg small" style="min-height:3em;margin:10px 0 4px"></p></div>`,'Zurück').querySelector('.nyxWrap');
 const show=body.querySelector('.nyxShow'), msg=body.querySelector('.nyxMsg');
 const draw=()=>{ show.innerHTML=[0,1,2,3].map(k=>`<div style="width:50px;height:50px;border-radius:10px;border:2px solid ${eing[k]?'#6ff6ff':'#6ff6ff44'};display:grid;place-items:center;background:#0a1518">${eing[k]?ico(SYM[eing[k]],32,'#6ff6ff',2.8):''}</div>`).join(''); };
 msg.textContent=tr('Das Schloss will vier Symbole.'); draw();
 body.addEventListener('click',e=>{ const k=e.target.closest('.nyxKey'); if(!k) return;
  if(Date.now()<padLock){ msg.textContent=tr('Das Schloss ist kurz gesperrt …'); return; }
  eing.push(k.dataset.t); sfx('click'); draw(); if(eing.length<4) return;
  if(eing.join()===CODE3.join()){ closeDialog(); tuer3Auf(); return; }
  padLock=Date.now()+3000; sfx('no'); msg.textContent=tr('Ein tiefer Ton. Das Muster ist falsch. Das Schloss sperrt für einen Moment.');
  setTimeout(()=>{ eing.length=0; draw(); },700); });
}
function tuer3Auf(){ S.f.tuer3=1; give('kristall3'); sfx('door'); render();
 say('Die vier Symbole leuchten auf. Mit einem Zischen gleitet die Tür zur Seite. Aus dem Lautsprecher: „Kris–tall.“ In einer Klappe neben der Tür: der dritte <b>Gedächtniskristall</b>.');
 setTimeout(()=>{ openPaper('kristall3'); $('mPaper').querySelector('[data-close]').addEventListener('click',()=>setTimeout(win,400),{once:true}); },1600); }
const R3={
 title:'Das Labor', chapter:'Kapitel 3', img:A('labor.jpg'), introImg:A('intro3.jpg'), keep:['armband','multitool','kristall1','kristall2'],
 intro:['Ein kurzer Gang, dann eine Schiebetür.','Das Labor. Weiß, kalt, ordentlich. An der Wand blinkt eine orange Warnlampe.','Auf dem Schreibtisch liegt ein Tablet. Daneben ein Kaffeebecher, längst kalt.','Hier hat Yuki gearbeitet, die Ärztin der Crew. Was hat sie untersucht – kurz bevor MIRA alle eingefroren hat?'],
 firstMsg:'Ein Labor. Tippe auf Dinge im Raum, um sie zu untersuchen.',
 combos:[
  {a:'objekttraeger',b:'probe_zentri',t:()=>{ take('objekttraeger'); take('probe_zentri'); give('praeparat'); S.f.praep=1; return 'Du tropfst etwas vom dunkelroten Bodensatz auf den Objektträger: ein <b>Präparat</b>.'; }},
  {a:'faerbung',b:'praeparat',t:()=>{ take('faerbung'); take('praeparat'); give('praeparat_gef'); S.f.gef=1; return 'Ein Tropfen Färbelösung – das Präparat färbt sich tiefviolett. Jetzt kann man unter dem Mikroskop etwas sehen.'; }}
 ],
 comboNo:{
  'objekttraeger+probe':'Gefroren tropft nichts heraus.',
  'objekttraeger+probe_warm':'Die Probe ist trüb, die Zellen schwimmen überall. Laut Yukis Protokoll kommt vorher noch ein Schritt.',
  'faerbung+objekttraeger':'Erst muss etwas auf den Objektträger, das man färben kann.',
  'faerbung+probe_zentri':'Yukis Protokoll: erst auf den Objektträger, dann färben.',
  'faerbung+probe':'Erst einmal auftauen.','faerbung+probe_warm':'Yukis Protokoll: erst schleudern, dann auf den Objektträger, dann färben.',
  'probe_warm+wasserroehrchen':'Beide gehören zusammen – aber in die Zentrifuge, nicht ineinander.',
  'probe+roehrchen':'Umfüllen? Lieber nicht. Die Probe bleibt in ihrem Röhrchen.','probe_warm+roehrchen':'Umfüllen? Lieber nicht. Die Probe bleibt in ihrem Röhrchen.'
 },
 cuts:[],
 hot:[
  {id:'fenster3',r:[230,0,600,180],act:()=>'Durch das Deckenfenster: der Gasriese, seine Ringe, Sterne. Unten am Rand glimmt ein schwaches Leuchten – der Sturm ist weitergezogen.'},
  {id:'warnlampe',r:[448,262,58,88],act:()=>'Eine orange Warnlampe. Sie blinkt im Takt: Strahlungswarnung. Seit Wochen, vermutlich.'},
  {id:'kuehl',r:[0,310,170,410],act(){ if(S.f.kuehl) return 'Ordentliche Reihen von Röhrchen, alle beschriftet. Yukis Probe hast du schon.'; S.f.kuehl=1; give('probe'); sfx('slide');
    return 'Kalte Luft schlägt dir entgegen. Reihen bunter Röhrchen. Eines trägt einen Aufkleber in Yukis Handschrift: <b>„Tag 209 – MEINE Probe“</b>. Du nimmst es. Es ist steinhart gefroren.'; },
   no:{probe_warm:'Zurück in die Kälte? Du hast sie doch gerade aufgetaut.'}},
  {id:'spuele',r:[165,585,160,110],act:()=>'Eine Spüle. Aus dem Hahn kommt klares Wasser.',
   use:{roehrchen(){ take('roehrchen'); give('wasserroehrchen'); sfx('click'); return 'Du füllst das leere Röhrchen mit Wasser und schraubst es zu. Jetzt ist es genauso schwer wie die Probe.'; }},
   no:{probe:'Unter warmem Wasser auftauen? Yukis Protokoll sagt: Thermoblock.',probe_warm:'Die Probe auswaschen? Bloß nicht.',faerbung:'Die Färbelösung in den Ausguss? Die brauchst du noch.'}},
  {id:'whiteboard',r:[195,355,295,232],act(){ dialog('Das Whiteboard',`<svg viewBox="0 0 220 200" style="width:100%;max-width:300px;display:block;margin:0 auto;background:#f4f6fa;border-radius:8px">${wbSVG(true)}</svg><p>${tr('Yukis Skizze: eine Zelle mit Kern. Vier Stellen sind nummeriert, Pfeile verbinden sie der Reihe nach.')}</p>`); return 'Eine Skizze von Yuki: eine Zelle, vier nummerierte Stellen.'; }},
  {id:'tuer3',r:[515,345,235,465],act(){ if(S.f.tuer3){ setTimeout(win,300); return 'Der Gang zur Brücke liegt vor dir.'; } openPad(); return 'Die Tür ist verriegelt. Das Bedienfeld will vier Symbole.'; },
   use:{armband:()=>'Das Bedienfeld piept freundlich – aber es will kein Armband. Es will ein Muster aus vier Symbolen.'},no:{multitool:'Die Tür ist elektronisch verriegelt. Mit dem Multitool richtest du hier nichts aus.'}},
  {id:'pad3',r:[768,478,54,64],act(){ if(S.f.tuer3) return 'Die Tür ist offen.'; openPad(); return 'Sechs Symboltasten. Gesucht: vier in der richtigen Reihenfolge.'; }},
  {id:'regal',r:[860,280,226,150],act:()=>'Kleine Flaschen mit Lösungen in allen Farben.'+(S.f.flasche?'':' Eine violette Tropfflasche steht vorne – Färbelösung.')},
  {id:'flasche',r:[988,298,54,122],vis:()=>!S.f.flasche,act(){ S.f.flasche=1; give('faerbung'); return 'Du nimmst die violette <b>Färbelösung</b> vom Regal.'; }},
  {id:'zentrifuge',r:[780,565,140,78],act:()=>S.f.zentri?'Die Zentrifuge ist fertig. Das Wasserröhrchen steckt noch drin.':S.f.zWasser?'Im Rotor steckt das Wasserröhrchen. Gegenüber ist ein Platz frei.':'Eine Zentrifuge. Sie schleudert Proben so schnell, dass sich Schweres unten absetzt.',
   use:{probe:()=>'Gefroren? Erst einmal auftauen.',
    probe_warm(){ if(!S.f.zWasser){ sfx('no'); return 'Du setzt die Probe ein und startest. Die Zentrifuge rüttelt, wackelt und piept: <b>„Unwucht!“</b> Ein einzelnes Röhrchen bringt sie zum Taumeln. Gegenüber muss ein gleich schweres hinein.'; }
     take('probe_warm'); give('probe_zentri'); S.f.zentri=1; tone(300,1.2,'sine',.05); tone(600,1,'sine',.04,.3); return 'Probe und Wasserröhrchen sitzen sich gegenüber – perfekt ausbalanciert. Die Zentrifuge heult hoch … und läuft aus. Am Boden der Probe hat sich ein dunkelroter <b>Bodensatz</b> gebildet.'; },
    wasserroehrchen(){ S.f.zWasser=1; take('wasserroehrchen'); sfx('click'); return 'Du setzt das Wasserröhrchen in den Rotor. Gegenüber ist noch ein Platz frei.'; },
    roehrchen:()=>'Ein leeres Röhrchen ist viel zu leicht. Das Gegengewicht muss so schwer sein wie die Probe.',
    probe_zentri:()=>'Die Probe ist schon geschleudert.'},
   no:{multitool:'Die Zentrifuge ist nicht kaputt. Sie will nur richtig beladen werden.'}},
  {id:'thermo',r:[850,645,130,85],act:()=>'Ein Thermoblock: ein Heizblock mit Löchern für Röhrchen. Er ist angenehm warm.',
   use:{probe(){ take('probe'); give('probe_warm'); S.f.warm=1; sfx('slide'); return 'Du steckst das Röhrchen in den warmen Block. Nach einer Minute ist das Eis geschmolzen: <b>dunkelrot und trüb</b>.'; },
    probe_warm:()=>'Die Probe ist schon aufgetaut.',wasserroehrchen:()=>'Warmes Wasser? Das bringt dir nichts.'}},
  {id:'mikroskop',r:[950,520,136,280],act(){ if(S.f.mikro){ openMikro(); return 'Das gefärbte Präparat liegt unter dem Mikroskop.'; } return 'Ein Mikroskop. Der Objekttisch ist leer.'; },
   use:{praeparat_gef(){ S.f.mikro=1; take('praeparat_gef'); openMikro(); return 'Du legst das gefärbte Präparat unter das Mikroskop und schaust hinein.'; },
    praeparat:()=>'Du legst das Präparat unter das Mikroskop: fast durchsichtig, nichts zu erkennen. Ohne Färbung geht es nicht.',
    objekttraeger:()=>'Ein leerer Objektträger. Da gibt es nichts zu sehen.',probe_zentri:()=>'Das ganze Röhrchen passt nicht unter das Mikroskop. Es braucht einen Objektträger.',
    probe_warm:()=>'Das ganze Röhrchen passt nicht unter das Mikroskop.',probe:()=>'Das ganze Röhrchen passt nicht unter das Mikroskop.'}},
  {id:'lade3',r:[0,870,140,125],act(){ if(S.f.lade3) return 'Die Schublade ist leer.'; S.f.lade3=1; give('roehrchen'); give('objekttraeger'); sfx('slide'); return 'In der Schublade: Laborkram. Du nimmst ein <b>leeres Röhrchen</b> und einen <b>Objektträger</b>.'; }},
  {id:'schrank3',r:[0,995,140,330],act:()=>'Handschuhe, Pipetten, Tupfer. Ordentlich sortiert.'},
  {id:'tablet',r:[815,888,220,118],act(){ S.f.tablet=1; openPaperHTML('Yukis Tablet',P_TABLET); return 'Yukis Tablet. Das Laborprotokoll ist noch geöffnet.'; }},
  {id:'kaffee',r:[995,838,88,92],act:()=>'Ein Kaffeebecher. Kalt. Seit Monaten.'},
  {id:'kittel3',r:[555,880,215,560],act:()=>'Yukis Laborkittel über dem Stuhl. In der Tasche: ein Kuli und ein zerknittertes Foto von einem Hund.'}
 ],
 hint(){ const f=S.f;
  if(!f.tablet) return ['Auf Yukis Schreibtisch liegt ein Tablet.','Tippe das Tablet an und lies Yukis Protokoll.'];
  if(!f.kuehl) return ['Yuki hat ihre Probe kalt aufbewahrt.','Öffne den Kühlschrank links.'];
  if(!f.warm) return ['Die Probe ist steinhart gefroren.','Stell sie in den Thermoblock auf der Laborbank.'];
  if(!f.lade3) return ['Für die nächsten Schritte brauchst du Laborzubehör.','Öffne die Schublade vorne links.'];
  if(!f.zentri&&!f.zWasser&&!has('wasserroehrchen')) return ['Die Zentrifuge braucht ein Gegengewicht, so schwer wie die Probe.','Füll das leere Röhrchen an der Spüle mit Wasser.'];
  if(!f.zentri) return ['Gegengewicht und Probe gehören zusammen in die Zentrifuge.','Setz das Wasserröhrchen und die aufgetaute Probe in die Zentrifuge.'];
  if(!f.flasche) return ['Yukis Protokoll verlangt eine Färbung.','Nimm die violette Tropfflasche vom Regal.'];
  if(!f.praep) return ['Der Bodensatz muss auf Glas.','Kombiniere Objektträger und geschleuderte Probe.'];
  if(!f.gef) return ['Ungefärbt sieht man unter dem Mikroskop fast nichts.','Kombiniere das Präparat mit der Färbelösung.'];
  if(!f.mikro) return ['Das Präparat ist bereit.','Leg das gefärbte Präparat unter das Mikroskop und stell es scharf.'];
  return ['Die Tür will vier Symbole: Das Mikroskop zeigt sie, das Whiteboard die Reihenfolge.','Aber Vorsicht: Yuki schreibt, das Mikroskop dreht alles um 180°. Was du oben siehst, ist in Wahrheit unten – und links ist rechts.','Zurückgedreht: oben Kreis, rechts Quadrat, unten Dreieck, links Stern. Whiteboard: 1 unten, 2 links, 3 oben, 4 rechts. Also Dreieck, Stern, Kreis, Quadrat.']; },
 end:['Kapitel 3 geschafft','Die Tür gleitet auf. Ein dunkler Gang, am Ende ein Fenster voller Sterne. MIRA, jetzt fast ohne Aussetzer:<br><br><b>„Ich habe sie eingefroren, um sie zu retten. Und dann … habe ich vergessen, warum.“</b><br><br>Der Gang führt zur Brücke. Auf einer Anzeige an der Wand blinkt ein roter Pfeil. Er zeigt nach unten.'],
 ov(f){ const pi=(n,x,y,w,h)=>`<image href="${A(n+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [`${f.kuehl?pi('p_kuehl',0,300,262,500):''}${f.lade3?pi('p_lade3',0,815,232,370):''}${f.tuer3?pi('p_tuer3',500,330,265,500):''}${f.flasche?pi('p_flasche',985,285,65,140):''}
  <g transform="translate(342 470) scale(.95)" opacity=".85">${wbSVG(false)}</g>
  ${f.tuer3?'':`<rect x="778" y="490" width="34" height="40" rx="4" fill="#6ff6ff" opacity=".18" class="glint"/>`}`,
  `<defs><radialGradient id="nyxWarn"><stop offset="0" stop-color="#ffab3d" stop-opacity=".55"/><stop offset="1" stop-color="#ffab3d" stop-opacity="0"/></radialGradient></defs>
  <circle cx="476" cy="300" r="110" fill="url(#nyxWarn)" class="flicker"/>`]; }
};

/* ================= KAPITEL 4: DIE BRÜCKE ================= */
// Sternbilder (Punkte in einem 100er-Kasten, Linien als Indexpaare)
const STERNB={
 pfeil:{p:[[8,50],[28,50],[48,50],[68,50],[90,50],[74,32],[74,68]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[4,6]]},
 krone:{p:[[8,28],[28,72],[50,34],[72,72],[92,28]],l:[[0,1],[1,2],[2,3],[3,4]]},
 vogel:{p:[[8,26],[30,44],[50,60],[70,44],[92,26],[50,88]],l:[[0,1],[1,2],[2,3],[3,4],[2,5]]},
 kreuz:{p:[[50,8],[50,38],[50,92],[18,38],[82,38]],l:[[0,1],[1,2],[3,1],[1,4]]},
 haken:{p:[[22,10],[22,48],[22,86],[56,86],[82,66]],l:[[0,1],[1,2],[2,3],[3,4]]},
 dreieck:{p:[[50,10],[12,82],[88,82],[50,56]],l:[[0,1],[1,2],[2,0]]}
};
const HOLO={1:'haken',2:'krone',4:'vogel',6:'pfeil',7:'kreuz',9:'dreieck'};   // Sektor → Sternbild
const FENSTER=['pfeil','krone','vogel'];                                        // im Fenster, links → rechts
const CODE4=FENSTER.map(n=>Object.keys(HOLO).find(k=>HOLO[k]===n)).join('');  // 624
const sternSVG=(n,x,y,sz,{linien=true,col='#bff8ff',r=2.2,sw=1.3}={})=>{ const b=STERNB[n], P=b.p.map(([a,c])=>[x+a*sz/100,y+c*sz/100]);
 return (linien?b.l.map(([i,j])=>`<line x1="${P[i][0]}" y1="${P[i][1]}" x2="${P[j][0]}" y2="${P[j][1]}" stroke="${col}" stroke-width="${sw}" opacity=".55"/>`).join(''):'')
  +P.map(([a,c])=>`<circle cx="${a}" cy="${c}" r="${r}" fill="${col}"/>`).join(''); };
// gleichbleibender „Sternenstaub“
const STAUB=(()=>{ let z=7; const rnd=()=>(z=(z*16807)%2147483647)/2147483647; return [...Array(70)].map(()=>[rnd(),rnd(),rnd()]); })();
const P_LOG='<b>Kapitänslogbuch – Kommandantin Sela Okafor</b><br><br><b>Tag 3.</b> Angedockt. Fünf Menschen, eine KI, ein violetter Riese vor dem Fenster. Noa hat MIRA „willkommen zu Hause“ gesagt. Ich glaube, MIRA hat sich gefreut.<br><br><b>Tag 120.</b> Für Rafa, weil er es immer vergisst – <b>die Frequenz zur Erde</b>:<br>Drei Ziffern. Nimm die Sternbilder, die gerade im großen Fenster stehen, <b>von links nach rechts</b>. Jede Ziffer ist die Nummer des Sektors, in dem das Sternbild auf der Holo-Karte liegt. Die Station dreht sich – also immer frisch nachschauen.<br>Und mach das Licht aus. Bei Licht sieht man im Fenster nur Spiegelungen.<br><br><b>Tag 211.</b> MIRA will uns in die Kapseln schicken, bis der Sturm vorbei ist. Ich habe es erlaubt. Wenn jemand das hier liest: Ruf die Erde. Sie sollen wissen, dass wir leben.';
function openHolo(){
 const pc=v=>v/1254*100, CX=[360,627,895], CY=[320,553,787];
 let svg='';
 for(let k=1;k<=9;k++){ const cx=CX[(k-1)%3], cy=CY[Math.floor((k-1)/3)];
  svg+=`<text x="${cx-118}" y="${cy-80}" font-family="ui-monospace,monospace" font-weight="700" font-size="44" fill="#6ff6ff" opacity=".9">${k}</text>`;
  if(HOLO[k]) svg+=sternSVG(HOLO[k],cx-75,cy-70,150,{r:7,sw:3.5}); }
 dialog('Die Holo-Sternkarte',`<div style="position:relative;width:100%;max-width:330px;margin:0 auto;aspect-ratio:1;border-radius:50%;overflow:hidden">${img('holo.jpg','width:100%;display:block')}<svg viewBox="0 0 1254 1254" style="position:absolute;inset:0;width:100%;height:100%">${svg}</svg></div><p>${tr('Neun Sektoren, jeder mit seiner Nummer. In sechs davon leuchtet ein Sternbild.')}</p>`);
 sfx('chime');
}
function openFenster(){
 const W_=900,H_=600; let s=STAUB.map(([a,b,c])=>`<circle cx="${40+a*820}" cy="${40+b*330}" r="${.8+c*1.4}" fill="#fff" opacity="${.25+c*.45}"/>`).join('');
 const pos=[[95,90,170],[365,40,150],[620,100,190]];
 FENSTER.forEach((n,k)=>{ const [x,y,sz]=pos[k]; s+=sternSVG(n,x,y,sz,{linien:false,col:'#fff',r:4.2}); });
 dialog('Der Blick hinaus',`<div style="position:relative;width:100%;aspect-ratio:3/2;border-radius:8px;overflow:hidden">${img('fenster.jpg','width:100%;display:block')}<svg viewBox="0 0 ${W_} ${H_}" style="position:absolute;inset:0;width:100%;height:100%">${s}</svg></div><p>${tr('Jetzt, im Dunkeln, siehst du die Sterne. Ein paar heben sich deutlich ab und bilden Muster.')}</p>`);
}
let funkLock=0;
function openFunk(){
 if(!Array.isArray(S.f.dial)) S.f.dial=[0,0,0];
 const d=S.f.dial, pc=v=>v/1254*100, DX=[218,512,800], DY=655;
 const ticks=DX.map(x=>[...Array(10)].map((_,i)=>{ const a=(i*36-90)*Math.PI/180; return `<text x="${x+Math.cos(a)*150}" y="${DY+Math.sin(a)*150+11}" text-anchor="middle" font-family="ui-monospace,monospace" font-weight="700" font-size="30" fill="#ffd27a">${i}</text>`; }).join('')).join('');
 const body=dialog('Das Funkpult',`<div class="nyxWrap"><div style="position:relative;width:100%;max-width:340px;margin:0 auto;aspect-ratio:1;border-radius:10px;overflow:hidden">${img('funkpult.jpg','width:100%;display:block')}
  <svg viewBox="0 0 1254 1254" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><g class="nyxScr"></g><g class="nyxPtr"></g></svg>
  ${DX.map((x,k)=>`<button class="nyxDial" data-k="${k}" aria-label="${k+1}" style="position:absolute;left:${pc(x-110)}%;top:${pc(DY-110)}%;width:${pc(220)}%;height:${pc(220)}%;border-radius:50%;border:0;background:none;cursor:pointer"></button>`).join('')}
  <button class="nyxSend" aria-label="Senden" style="position:absolute;left:${pc(985)}%;top:${pc(420)}%;width:${pc(185)}%;height:${pc(185)}%;border-radius:50%;border:0;background:none;cursor:pointer"></button></div>
  <p class="nyxMsg small" style="min-height:3em;margin:8px 0"></p></div>`,'Zurück').querySelector('.nyxWrap');
 const scr=body.querySelector('.nyxScr'), ptr=body.querySelector('.nyxPtr'), msg=body.querySelector('.nyxMsg');
 const draw=()=>{ scr.innerHTML=`<text x="508" y="380" text-anchor="middle" font-family="ui-monospace,monospace" font-weight="700" font-size="130" letter-spacing="40" fill="#5dff9a" opacity=".9">${d.join('')}</text>`;
  ptr.innerHTML=DX.map((x,k)=>{ const a=(d[k]*36-90)*Math.PI/180; return `<line x1="${x}" y1="${DY}" x2="${x+Math.cos(a)*82}" y2="${DY+Math.sin(a)*82}" stroke="#ffb347" stroke-width="12" stroke-linecap="round"/><circle cx="${x}" cy="${DY}" r="14" fill="#ffb347"/>`; }).join(''); };
 msg.textContent=tr('Tippe einen Drehregler an, um ihn eine Stufe weiterzudrehen. Dann drück die Sendetaste.'); draw();
 body.addEventListener('click',e=>{ const dl=e.target.closest('.nyxDial');
  if(dl){ const k=+dl.dataset.k; d[k]=(d[k]+1)%10; sfx('click'); draw(); return; }
  if(!e.target.closest('.nyxSend')) return;
  if(Date.now()<funkLock){ msg.textContent=tr('Der Sender lädt noch …'); return; }
  if(!S.f.headset){ sfx('no'); msg.textContent=tr('Die Sendetaste blinkt, aber nichts passiert. Ohne Headset gibt das Pult keinen Ton von sich.'); return; }
  if(d.join('')===CODE4){ closeDialog(); erdeRuft(); return; }
  funkLock=Date.now()+3000; tone(1200,.05,'square',.03); tone(90,1.2,'sawtooth',.03,.05);
  msg.textContent=tr('Im Headset: nur Rauschen. Auf dieser Frequenz antwortet niemand.'); });
}
function erdeRuft(){ S.f.funk=1; give('kristall4'); sfx('chime'); render();
 say('Rauschen … Knacken … und dann, ganz deutlich, eine Stimme: <b>„Station Nyx, hier Bodenkontrolle Erde. Wir hören euch. Wir hören euch! Haltet durch – wir rechnen eure Bahn.“</b><br>Unter dem Pult klickt eine Klappe auf: der vierte <b>Gedächtniskristall</b>.');
 setTimeout(()=>{ openPaper('kristall4'); $('mPaper').querySelector('[data-close]').addEventListener('click',()=>setTimeout(win,400),{once:true}); },2400); }
const R4={
 title:'Die Brücke', chapter:'Kapitel 4', img:A('bruecke.jpg'), imgFor:f=>A(f.dunkel?'bruecke_dunkel.jpg':'bruecke.jpg'), introImg:A('intro4.jpg'),
 keep:['armband','multitool','kristall1','kristall2','kristall3'],
 soon:'Kapitel 5: MIRAs Kern – bald verfügbar',
 intro:['Der Gang endet in einem großen Raum. Die Brücke.','Ein riesiges Fenster, und davor der violette Gasriese – so nah, dass man seine Stürme sieht.','An der Wand eine runde Anzeige. Ein roter Pfeil, eine Zahl, die langsam kleiner wird: die Höhe der Station.','Station Nyx sinkt. Und niemand weiß, dass ihr hier seid.'],
 firstMsg:'Die Brücke. Tippe auf Dinge im Raum, um sie zu untersuchen.',
 combos:[
  {a:'headset_kaputt',b:'isolierband',t:()=>{ take('headset_kaputt'); give('headset'); return 'Du drehst die Kupferdrähte zusammen und wickelst Isolierband darum. Hält! Das <b>Headset</b> ist repariert. Das Band behältst du – es ist noch viel drauf.'; }}
 ],
 comboNo:{'chip+multitool':'Der Chip ist heil. Er muss nur in den richtigen Schlitz.','headset_kaputt+multitool':'Löten kann das Multitool nicht. Aber vielleicht reicht etwas Einfacheres.',
  'isolierband+multitool':'Damit schneidest du höchstens das Band ab.','chip+logbuch':'Das Logbuch erklärt die Frequenz. Den Chip brauchst du für die Holo-Karte.','headset+isolierband':'Das Kabel hält schon.'},
 cuts:[],
 hot:[
  {id:'fenster4',r:[165,300,755,265],act(){ if(!S.f.dunkel) return 'Der Gasriese, riesig und violett. Aber am Himmel darüber siehst du nur die Spiegelungen der Deckenlampen – kaum ein Stern.'; S.f.fenster=1; openFenster(); return 'Im Dunkeln leuchten die Sterne auf.'; }},
  {id:'orbit',r:[20,335,92,145],act:()=>S.f.funk?'Die Höhenanzeige sinkt weiter – aber die Erde weiß jetzt Bescheid.':'Eine runde Anzeige: die Umlaufbahn der Station als Kreis um den Gasriesen. Ein roter Pfeil zeigt nach innen. Die Höhe sinkt, Stunde um Stunde.'},
  {id:'schalter',r:[992,362,72,155],act(){ S.f.dunkel=!S.f.dunkel; sfx('click'); render(); return S.f.dunkel?'Klack. Die Deckenlampen gehen aus. Nur noch die Konsolen glimmen – und draußen, im Fenster, tauchen Sterne auf.':'Klack. Das Licht ist wieder an.'; }},
  {id:'haken',r:[20,528,85,300],act(){ if(S.f.headsetHaken) return 'Ein leerer Haken.'; S.f.headsetHaken=1; give('headset_kaputt'); return 'An einem Haken hängt Rafas <b>Headset</b>. Das Kabel ist mittendurch gerissen. Du nimmst es trotzdem mit.'; }},
  {id:'funk',r:[100,612,265,150],act(){ openFunk(); return S.f.headset?'Das Headset ist eingesteckt.':'Das Funkpult. Drei Drehregler, eine Sendetaste – und eine leere Buchse für ein Headset.'; },
   use:{headset(){ S.f.headset=1; take('headset'); sfx('click'); openFunk(); return 'Du steckst das Headset ein. Ein leises Rauschen im Ohr – das Pult lebt.'; },
    headset_kaputt:()=>'Du steckst es ein, aber im Ohr: nichts. Das gerissene Kabel leitet keinen Ton.',
    logbuch:()=>'Das Logbuch erklärt, wie man die Frequenz findet. Einstellen musst du sie an den Drehreglern.'},
   no:{multitool:'Am Pult ist nichts kaputt.',chip:'Der Chip passt hier nicht. Er gehört in einen anderen Schlitz.'}},
  {id:'sessel',r:[650,520,140,345],act:()=>'Der Kapitänssessel. Abgewetzt an den Armlehnen. Hier saß Sela Okafor.'},
  {id:'fach',r:[790,640,112,140],act(){ if(S.f.fach) return 'Das Fach in der Armlehne ist leer.'; S.f.fach=1; give('logbuch'); sfx('slide'); return 'Du klappst das Fach in der Armlehne auf. Darin: das <b>Kapitänslogbuch</b>.'; }},
  {id:'nav',r:[905,600,180,160],act:()=>'Die Navigationskonsole. Auf dem Schirm kreist die Station um den Gasriesen – auf einer Spirale nach innen.'},
  {id:'navlade',r:[855,760,200,150],act:()=>S.f.navlade?'Die Schublade ist leer.':'Eine Schublade unter der Navigationskonsole. Sie klemmt – die Kälte hat das Metall verzogen.',
   use:{multitool(){ if(S.f.navlade) return 'Die Schublade ist schon offen.'; S.f.navlade=1; give('chip'); sfx('slide'); return 'Du setzt das Multitool als Hebel an. Ein Ruck – die Schublade springt auf. Darin: ein <b>Sternkarten-Chip</b>.'; }},
   no:{armband:'Die Schublade hat kein Schloss. Sie klemmt nur.',isolierband:'Mit Klebeband bekommst du sie nicht auf.'}},
  {id:'holo',r:[225,795,625,330],act(){ if(S.f.holo){ openHolo(); return 'Die Holo-Sternkarte leuchtet.'; } return 'Ein runder Holo-Tisch. Die Glasplatte ist dunkel. An der Seite: ein schmaler Schlitz.'; },
   use:{chip(){ S.f.holo=1; take('chip'); openHolo(); return 'Du schiebst den Chip in den Schlitz. Über dem Tisch flammt eine Sternkarte auf.'; }},
   no:{multitool:'Der Tisch ist nicht kaputt. Ihm fehlen nur Daten.',logbuch:'Das Logbuch hat keine Sternkarte. Der Tisch braucht einen Chip.'}},
  {id:'kiste',r:[10,1095,275,215],act(){ if(S.f.kiste) return 'Schraubenschlüssel, Zange, Schraubendreher. Nichts mehr, was du brauchst.'; S.f.kiste=1; give('isolierband'); sfx('slide'); return 'Ein Werkzeugkasten. Zwischen Zange und Schraubenschlüssel: eine Rolle <b>Isolierband</b>.'; }}
 ],
 hint(){ const f=S.f;
  if(!f.fach) return ['Wo würde eine Kommandantin ihr Logbuch aufbewahren?','Schau in das Fach in der rechten Armlehne des Kapitänssessels.'];
  if(!f.navlade) return ['Unter der Navigationskonsole klemmt eine Schublade.','Hebel die Schublade mit dem Multitool auf.'];
  if(!f.holo) return ['Der Chip trägt ein Sternenmuster. Wo könnte man das anzeigen?','Benutze den Sternkarten-Chip am runden Holo-Tisch.'];
  if(!f.fenster) return ['Sela schreibt: Bei Licht sieht man im Fenster nur Spiegelungen.','Mach mit dem Schalter rechts an der Wand das Licht aus und schau dann aus dem Fenster.'];
  if(!f.headset){ if(has('headset')) return ['Das Headset ist repariert.','Benutze das Headset am Funkpult.'];
   if(!f.headsetHaken) return ['Zum Funken braucht man etwas auf den Ohren.','Links an der Wand hängt ein Headset.'];
   if(!f.kiste) return ['Das Kabel ist gerissen. Es muss geflickt werden.','Im Werkzeugkasten vorne links liegt etwas Passendes.'];
   return ['Draht verdrehen, Band drumwickeln.','Kombiniere das kaputte Headset mit dem Isolierband.']; }
  return ['Die Frequenz: Sternbilder im Fenster von links nach rechts, jeweils die Sektornummer auf der Holo-Karte.','Im Fenster stehen von links nach rechts: der Pfeil, die Krone (ein W) und der Vogel (ein V mit Schwanz). Such sie auf der Holo-Karte.','Pfeil Sektor 6, Krone Sektor 2, Vogel Sektor 4. Stell die Regler auf '+CODE4+' und drück die Sendetaste.']; },
 end:['Kapitel 4 geschafft','Die Erde hat euch gehört. Aber bis Hilfe kommt, vergehen Wochen – und die Station sinkt schneller.<br><br>MIRA, jetzt mit ganz klarer Stimme:<br><b>„Ich kann die Bahn korrigieren. Aber dafür brauche ich mein ganzes Gedächtnis. Bitte, Noa. Komm zu mir. In den Kern.“</b>'],
 ov(f){ const H_=f.dunkel?'':'_h', pi=(n,x,y,w,h)=>`<image href="${A(n+H_+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  let st='';
  if(f.dunkel){ st=STAUB.map(([a,b,c])=>`<circle cx="${190+a*700}" cy="${325+b*95}" r="${.6+c}" fill="#fff" opacity="${.3+c*.5}"/>`).join('');
   [[215,335,55],[420,318,48],[640,340,60]].forEach(([x,y,sz],k)=>{ st+=sternSVG(FENSTER[k],x,y,sz,{linien:false,col:'#fff',r:1.8}); }); }
  return [`${f.fach?pi('p_fach',780,640,125,145):''}${f.navlade?pi('p_nav',845,755,215,160):''}${f.kiste?pi('p_kiste',0,1000,305,325):''}${f.headsetHaken?pi('p_haken',0,515,110,330):''}${st}`,
  `<defs><radialGradient id="nyxHolo"><stop offset="0" stop-color="#6ff6ff" stop-opacity=".5"/><stop offset="1" stop-color="#6ff6ff" stop-opacity="0"/></radialGradient></defs>
  ${f.holo?`<ellipse cx="538" cy="830" rx="300" ry="110" fill="url(#nyxHolo)" class="glint"/>`:''}`]; }
};

/* ================= KAPITEL 5: MIRAS KERN ================= */
const EREIG={
 code:'<path d="M14 12 6 20l8 8M26 12l8 8-8 8M23 9l-6 22"/>',
 andock:'<path d="M20 4q8 8 8 20H12Q12 12 20 4z"/><path d="M12 24l-5 7h7M28 24l5 7h-7M17 30h6l-3 6z"/>',
 ernte:'<path d="M20 36V18"/><path d="M20 22q-12 0-12-12 12 0 12 12zM20 18q0-10 10-10 0 10-10 10z"/>',
 strahl:'<path d="M23 4 9 23h10l-3 13 15-20H21z"/>',
 kaelte:'<path d="M20 4v32M6 12l28 16M6 28l28-16M16 6l4 4 4-4M16 34l4-4 4 4"/>'
};
const CHRONIK=[[0,'code','raute'],[3,'andock','kreis'],[41,'ernte','stern'],[208,'strahl','quadrat'],[212,'kaelte','dreieck']];
const KRIST={kristall1:'kaelte',kristall2:'ernte',kristall3:'strahl',kristall4:'andock',kristall5:'code'};
const RING=[{c:[626,210],p:[626,66],sym:'stern'},{c:[1000,490],p:[1150,456],sym:'kreis'},{c:[880,910],p:[970,1040],sym:'raute'},{c:[380,900],p:[280,1040],sym:'dreieck'},{c:[250,490],p:[110,456],sym:'quadrat'}];
const RING_LOES=RING.map(r=>Object.keys(KRIST).find(k=>KRIST[k]===CHRONIK.find(c=>c[2]===r.sym)[1]));
const kThumb=(k,sz)=>`<span style="display:inline-block;width:${sz}px;height:${sz}px;border-radius:50%;background:url(${A('erinnerung'+k.slice(-1)+'.jpg')}) center/cover;border:2px solid #6ff6ff;box-shadow:0 0 8px #6ff6ff88"></span>`;
function openChronik(){
 const y=k=>232+k*162;
 let svg=`<text x="627" y="200" text-anchor="middle" font-family="ui-monospace,monospace" font-weight="700" font-size="52" fill="#7dffd0" letter-spacing="6">${tr('CHRONIK')}</text>`;
 CHRONIK.forEach(([tag,ev,sym],k)=>{ const yy=y(k)+60;
  svg+=`<text x="180" y="${yy+24}" font-family="ui-monospace,monospace" font-weight="700" font-size="54" fill="#7dffd0">${tr('Tag')} ${tag}</text>`;
  svg+=`<g transform="translate(560 ${yy-45}) scale(2.3)">${ico(EREIG[ev],40,'#7dffd0',2.4).replace('<svg','<svg x="0" y="0"')}</g>`;
  svg+=`<path d="M720 ${yy}h120m-26-18 26 18-26 18" fill="none" stroke="#7dffd0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg+=`<g transform="translate(880 ${yy-42}) scale(2.1)">${ico(SYM[sym],40,'#7dffd0',3).replace('<svg','<svg x="0" y="0"')}</g>`; });
 dialog('MIRAs Terminal',`<div style="position:relative;width:100%;max-width:340px;margin:0 auto;aspect-ratio:1;border-radius:10px;overflow:hidden">${img('terminal.jpg','width:100%;display:block')}<svg viewBox="0 0 1254 1254" style="position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 0 6px #7dffd099)">${svg}</svg></div><p>${tr('MIRAs Speicher-Chronik. Zu jedem Tag ein Ereignis – und das Fach im Ring, in das seine Erinnerung gehört.')}</p>`);
}
let ringLock=0;
function openRing(){
 if(!Array.isArray(S.f.rg)) S.f.rg=[null,null,null,null,null];
 const rg=S.f.rg, pc=v=>v/1254*100; let sel=null;
 const plates=RING.map(r=>`<div style="position:absolute;left:${pc(r.p[0]-48)}%;top:${pc(r.p[1]-40)}%;width:${pc(96)}%;height:${pc(80)}%;display:grid;place-items:center;pointer-events:none">${ico(SYM[r.sym],'100%','#24323a',3.4)}</div>`).join('');
 const body=dialog('Der Gedächtnisring',`<div class="nyxWrap"><div style="position:relative;width:100%;max-width:340px;margin:0 auto;aspect-ratio:1;border-radius:50%;overflow:hidden">${img('ring.jpg','width:100%;display:block')}${plates}<div class="nyxRS"></div></div>
  <div class="nyxRT" style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;min-height:58px;margin:10px 0 2px"></div>
  <p class="nyxMsg small" style="min-height:3em;margin:2px 0 8px"></p><button class="btn pri" id="nyxLoad"></button></div>`,'Zurück').querySelector('.nyxWrap');
 const rs=body.querySelector('.nyxRS'), rt=body.querySelector('.nyxRT'), msg=body.querySelector('.nyxMsg'), go=body.querySelector('#nyxLoad');
 go.textContent=tr('Erinnerungen einlesen');
 const draw=()=>{
  rs.innerHTML=RING.map((r,k)=>`<button class="nyxRSlot" data-s="${k}" aria-label="${k+1}" style="position:absolute;left:${pc(r.c[0]-105)}%;top:${pc(r.c[1]-105)}%;width:${pc(210)}%;height:${pc(210)}%;border:0;padding:0;background:none;cursor:pointer;display:grid;place-items:center">${rg[k]?kThumb(rg[k],42):''}</button>`).join('');
  rt.innerHTML=Object.keys(KRIST).filter(k=>has(k)&&!rg.includes(k)).map(k=>`<button class="nyxRK" data-k="${k}" style="border:2px solid ${sel===k?'#6ff6ff':'transparent'};border-radius:50%;padding:3px;background:${sel===k?'#6ff6ff22':'none'};cursor:pointer">${kThumb(k,46)}</button>`).join('');
  go.disabled=rg.some(x=>!x); go.style.opacity=go.disabled?.5:1; };
 msg.textContent=tr('Tippe einen Kristall an (das Bild zeigt seine Erinnerung) und dann ein Fach im Ring. Ein steckender Kristall kommt beim Antippen wieder heraus.');
 draw();
 body.addEventListener('click',e=>{ const kb=e.target.closest('.nyxRK'), sb=e.target.closest('.nyxRSlot');
  if(kb){ sel=sel===kb.dataset.k?null:kb.dataset.k; sfx('click'); draw(); return; }
  if(sb){ const k=+sb.dataset.s; if(rg[k]){ rg[k]=null; sfx('slide'); draw(); return; }
   if(!sel){ msg.textContent=tr('Wähle zuerst unten einen Kristall aus.'); return; }
   rg[k]=sel; sel=null; sfx('click'); draw(); return; }
  if(e.target.id!=='nyxLoad') return;
  if(Date.now()<ringLock){ msg.textContent=tr('Der Ring lädt sich noch neu …'); return; }
  if(rg.some(x=>!x)){ msg.textContent=tr('Erst müssen alle fünf Fächer belegt sein.'); return; }
  if(rg.join()===RING_LOES.join()){ closeDialog(); S.f.ring=1; Object.keys(KRIST).forEach(k=>take(k)); sfx('chime');
   say('Die fünf Kristalle leuchten auf, einer nach dem anderen. Licht läuft den Ring entlang bis in den Kern. MIRAs Stimme, plötzlich ganz nah:<br><b>„Ich … erinnere mich. An alles. Noa – zieh den Hebel. Starte mich neu.“</b>'); render(); return; }
  ringLock=Date.now()+4000; sfx('no'); tone(120,.5,'sawtooth',.05);
  msg.textContent=tr('Die Bilder flackern durcheinander. MIRA, verwirrt: „Das … war nicht so. Die Reihenfolge stimmt nicht.“ Die Kristalle springen aus dem Ring.');
  setTimeout(()=>{ for(let k=0;k<5;k++) rg[k]=null; draw(); },800); });
}
function neustart(){ S.f.neu=1; sfx('door'); render();
 say('Du ziehst den Hebel. Dunkelheit – eine Sekunde, zwei – dann flammt der Kern auf, hell und ruhig. Durch die ganze Station läuft ein Summen.<br><b>„Bahnkorrektur läuft. Umlaufbahn stabil. Aufwachprogramm gestartet. – Danke, Noa. Willkommen zu Hause.“</b>');
 setTimeout(()=>{ const b=dialog('',`<img class="opaImg" src="${A('finale.jpg')}" alt=""><p>${tr('Goldenes Licht in der Kryo-Bucht. Die Deckel öffnen sich. Sela streckt sich, Teo reibt sich die Augen, Yuki lacht, Rafa fragt als Erstes nach Kaffee.')}</p>`,'Weiter'); $('dClose').addEventListener('click',()=>setTimeout(win,200),{once:true}); sfx('chime'); },3600); }
const R5={
 title:'MIRAs Kern', chapter:'Kapitel 5', img:A('kern.jpg'), imgFor:f=>A(f.neu?'kern_hell.jpg':'kern.jpg'), introImg:A('intro5.jpg'), endImg:A('cover.jpg'), last:true,
 keep:['armband','multitool','isolierband','kristall1','kristall2','kristall3','kristall4'],
 soon:'Ende. Danke fürs Spielen!',
 intro:['Ein schmaler Schacht führt hinab. Nebel kriecht über die Gitterstufen.','Am Ende eine runde Tür. Dahinter pulsiert ein kaltes Licht – langsam, wie ein Herzschlag.','MIRAs Kern. Hier ist alles, was sie ist. Und alles, was sie vergessen hat.','„Ich habe meine Erinnerungen in Kristalle gesperrt, damit der Sturm sie nicht löscht“, flüstert sie. „Du hast vier davon. Bring sie zurück – in der richtigen Reihenfolge.“'],
 firstMsg:'MIRAs Kern. Tippe auf Dinge im Raum, um sie zu untersuchen.',
 combos:[],
 comboNo:{'isolierband+multitool':'Damit schneidest du nur das Band ab.'},
 cuts:[],
 hot:[
  {id:'rohr',r:[50,250,290,180],act:()=>S.f.leck?'Das Band hält. Die Kühlung läuft.':'Eine dicke Kühlleitung mit einem langen Riss. Kalter Nebel zischt heraus – und mit ihm das Kühlmittel. Der Kern wird immer heißer.',
   use:{isolierband(){ if(S.f.leck) return 'Das Leck ist schon dicht.'; S.f.leck=1; sfx('slide'); render(); return 'Du wickelst das Isolierband stramm um den Riss, Lage um Lage. Das Zischen verstummt. Irgendwo springt eine Pumpe an – die Kühlung läuft wieder.'; }},
   no:{multitool:'Zuschrauben lässt sich ein Riss nicht. Er muss abgedichtet werden.',armband:'Die Leitung braucht keinen Ausweis, sondern einen Verband.'}},
  {id:'term',r:[20,540,170,200],act(){ if(S.f.admin){ openChronik(); return 'Die Chronik leuchtet auf dem Bildschirm.'; } return 'Ein Terminal. Der Bildschirm ist schwarz. Daneben ein Scanner, der auf eine Kennung wartet.'; },
   use:{armband:termArm},no:{multitool:'Das Terminal ist nicht kaputt. Es will wissen, wer du bist.'}},
  {id:'scanner',r:[178,680,90,60],act:()=>S.f.admin?'Der Scanner leuchtet grün: Admin-Zugang.':'Ein Scanner. Ein kleines Licht blinkt.',use:{armband:termArm}},
  {id:'rack',r:[880,295,180,385],act:()=>S.f.rack?'Leiterplatten und Kabel. Wo der Kristall steckte, ist jetzt eine leere Halterung.':'Ein Serverschrank. Die Frontplatte ist verbeult und mit vier Schrauben gesichert. Durch die Ritzen dringt ein bläuliches Leuchten.',
   use:{multitool(){ if(S.f.rack) return 'Die Platte ist schon ab.'; S.f.rack=1; give('kristall5'); sfx('slide'); setTimeout(()=>openPaper('kristall5'),900); return 'Du drehst die vier Schrauben heraus und hebst die verbeulte Platte ab. Mittendrin, in einer Halterung: ein fünfter <b>Gedächtniskristall</b>. Er leuchtet heller als alle anderen.'; }},
   no:{armband:'Am Schrank gibt es keinen Scanner. Nur Schrauben.',isolierband:'Mit Klebeband kommst du da nicht hinein.'}},
  {id:'kern',r:[240,340,610,555],act(){ if(S.f.ring) return 'Die Kristalle leuchten im Ring. Der Kern wartet auf den Neustart.';
    if(!S.f.leck) return 'Der Kern flackert. Um ihn herum ein Ring mit fünf leeren Fächern. Auf dem Sockel blinkt ein Warnlicht: <b>überhitzt</b> – der Ring ist gesperrt, bis der Kern gekühlt wird.';
    openRing(); return 'Der Ring mit fünf Fächern, jedes mit einem Symbol.'; },
   no:{multitool:'Am Kern herumschrauben? Lieber nicht.',isolierband:'Der Kern ist nicht undicht. Das Leck ist woanders.',armband:'Der Kern braucht keine Kennung. Er braucht seine Erinnerungen.'}},
  {id:'hebel',r:[800,680,265,500],act(){ if(S.f.neu) return 'Der Hebel ist unten. MIRA läuft.'; if(!S.f.ring){ sfx('no'); return 'Du ziehst am Hebel. Er bewegt sich keinen Millimeter. Ein Warnlicht: Erst muss MIRAs Gedächtnis vollständig sein.'; } neustart(); return 'Du legst beide Hände an den Hebel.'; }}
 ],
 hint(){ const f=S.f;
  if(!f.leck) return ['Hier zischt etwas. Der Kern wird zu heiß.','Die Kühlleitung oben links hat einen Riss.','Dichte den Riss mit dem Isolierband ab.'];
  if(!f.admin) return ['Das Terminal will wissen, wer du bist.','Benutze dein Armband am Terminal.'];
  if(!f.rack) return ['Im Ring sind fünf Fächer. Du hast nur vier Kristalle.','Der verbeulte Schrank rechts leuchtet von innen.','Öffne den Serverschrank mit dem Multitool.'];
  if(!f.ring) return ['Jeder Kristall ist eine Erinnerung. Die Chronik sagt, wohin welche gehört.','Schau dir an, was jeder Kristall zeigt, und such das passende Bild in der Chronik am Terminal. Daneben steht das Symbol des Fachs.','Stern: erste Ernte · Kreis: Andocken · Raute: Noa am Bildschirm · Dreieck: Kapseln schließen sich · Quadrat: Yuki vor der Strahlungskurve.'];
  return ['MIRA erinnert sich wieder.','Zieh den Neustart-Hebel rechts.']; },
 end:['Station Nyx gerettet!','Die Umlaufbahn ist stabil. Die Crew ist wach. Und MIRA erinnert sich – an jeden Tag, an jedes Gesicht, an die erste Zeile Code.<br><br>Am Abend sitzt ihr zu sechst vor dem großen Fenster. Teo hat Tomaten mitgebracht. Rafa hat die Erde in der Leitung.<br><br>Und MIRA? Sie zählt die Sterne. Einfach so. Weil sie es wieder kann.'],
 ov(f){ const pi=(n,x,y,w,h)=>`<image href="${A(n+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [f.neu?'':`${f.leck?pi('p_rohr',0,220,340,220):''}${f.admin?pi('p_term',0,525,190,235):''}${f.rack?pi('p_rack',870,285,205,405):''}
   ${f.ring?[304,424,547,673,797].map(x=>`<circle cx="${x}" cy="575" r="16" fill="#bffcff" opacity=".9" class="glint"/>`).join(''):''}`,
   `<defs><radialGradient id="nyxKern"><stop offset="0" stop-color="#9ffcff" stop-opacity=".5"/><stop offset="1" stop-color="#9ffcff" stop-opacity="0"/></radialGradient></defs>
   ${f.neu?'':`<circle cx="547" cy="470" r="${f.ring?260:200}" fill="url(#nyxKern)" class="flicker"/>`}`]; }
};
function termArm(){ if(S.f.admin){ openChronik(); return 'Die Chronik ist offen.'; } S.f.admin=1; sfx('unlock'); render(); openChronik(); return 'Der Scanner piept: <b>„Noa. Administratorin.“</b> Der Bildschirm erwacht.'; }

ITEMS.logbuch.paper=['Kapitänslogbuch',P_LOG];
return {
 id:'station-nyx',
 title:'Station Nyx',
 genre:'Science-Fiction',
 tagline:'Du erwachst allein auf einer Raumstation. Die Crew schläft, die KI hat ihr Gedächtnis verloren – und die Umlaufbahn sinkt.',
 cover:A('cover.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1,R2,R3,R4,R5],
 firstMsg:'Wo bin ich? Tippe auf Dinge im Raum, um sie zu untersuchen.'
};
}
