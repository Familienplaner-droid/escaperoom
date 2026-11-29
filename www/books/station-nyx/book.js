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
 kristall1:{n:'Gedächtniskristall',i:'kristall.png',paper:['Eine Erinnerung von MIRA',img('erinnerung1.jpg')+'<i>Rotes Alarmlicht. Draußen zuckt ein violetter Sturm. Die Deckel der Kapseln schließen sich, einer nach dem anderen. Hinter dem Glas: ruhige, schlafende Gesichter.</i><br><br>Eine Stimme, ganz ruhig. MIRAs Stimme – aber ohne Aussetzer:<br><b>„Schlaft. Ich passe auf euch auf. Auch wenn ich dafür vergessen muss.“</b>']}
};

/* ================= KAPITEL 1: DIE KRYO-BUCHT ================= */
const CREW={k1:['Sela Okafor','Kommandantin'],k2:['Teo Marin','Biologie'],k4:['Yuki Han','Medizin'],k5:['Rafa Lindqvist','Technik und Funk']};
const kapselHot=(id,r)=>({id,r,act(){ const [n,job]=CREW[id];
  if(!S.f.power) return tf('Die Kapsel ist zugefroren. Hinter dem Eis nur ein Schatten. Auf dem Namensschild: <b>{0}</b> – {1}.',n,tr(job))+uvHinweis('kapsel');
  return tf('Die Anzeige der Kapsel leuchtet: Puls ruhig, Temperatur stabil. <b>{0}</b> schläft tief und fest.',n); }});
const R1={
 title:'Die Kryo-Bucht', chapter:'Kapitel 1', img:A('kryo.jpg'), imgFor:f=>A(f.power?'kryo_hell.jpg':'kryo.jpg'), introImg:A('intro1.jpg'),
 soon:'Kapitel 2: Der Hydrogarten – bald verfügbar',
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

return {
 id:'station-nyx',
 title:'Station Nyx',
 genre:'Science-Fiction',
 tagline:'Du erwachst allein auf einer Raumstation. Die Crew schläft, die KI hat ihr Gedächtnis verloren – und die Umlaufbahn sinkt.',
 cover:A('kryo_hell.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1],
 firstMsg:'Wo bin ich? Tippe auf Dinge im Raum, um sie zu untersuchen.'
};
}
