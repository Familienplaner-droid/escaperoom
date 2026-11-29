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
 soon:'Kapitel 3: Das Labor – bald verfügbar',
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

return {
 id:'station-nyx',
 title:'Station Nyx',
 genre:'Science-Fiction',
 tagline:'Du erwachst allein auf einer Raumstation. Die Crew schläft, die KI hat ihr Gedächtnis verloren – und die Umlaufbahn sinkt.',
 cover:A('kryo_hell.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1,R2],
 firstMsg:'Wo bin ich? Tippe auf Dinge im Raum, um sie zu untersuchen.'
};
}
