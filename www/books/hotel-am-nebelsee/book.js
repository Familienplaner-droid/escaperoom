// Das Hotel am Nebelsee – Buch 6 (Grusel, sanft)
// Lotte, ein Geistermädchen, wartet seit 1958 darauf, ihr Lied zu Ende zu spielen.
export default function hotelAmNebelsee(api){
const {tr,tf,lang,S,give,take,has,say,sfx,tone,render,win,openLock,openSafe,openPaper,openPaperHTML,flash,cutStyle,room,dialog,closeDialog}=api;
const A=name=>'books/hotel-am-nebelsee/img/'+name;
const W=1086, H=1448;
const img=(src,st='')=>`<img src="${A(src)}" alt="" style="display:block;width:100%;${st}">`;

/* ================= LOTTES LIED =================
   Töne 0..7 = die weißen Tasten von links nach rechts (eine Oktave).
   Auf jedem Notenblatt stehen vier Töne. Notennamen werden nirgends gezeigt (sprachneutral). */
const SONG={1:[2,4,5,4],2:[2,1,0,1],3:[2,4,5,7],4:[6,5,4,2],5:[1,2,1,0]};
// Notenblatt als Bild: Papier + Notenlinien + Lottes Bleistiftnoten (SVG, 760×546)
const KEYCOL=['#d23b2f','#ee8a1f','#f2cf2c','#4caa45','#5bb6e8','#2f53b8','#8b4fc1','#ef7fb4'];  // Lottes Aufkleber
function staffSVG(notes,{colors=false,label='',x0=230,dx=125}={}){
 const y0=330, st=13;
 const lines=[0,1,2,3,4].map(k=>`<path d="M70 ${y0-k*26}H700"/>`).join('');
 const heads=notes.map((p,k)=>{ const x=x0+k*dx, y=y0+26-p*st, fill=colors?KEYCOL[p]:'#2a1c12';
   const ledger=p===0?`<path d="M${x-22} ${y}h44" stroke-width="2.6"/>`:'';
   return `${ledger}<ellipse cx="${x}" cy="${y}" rx="13" ry="9.5" transform="rotate(-22 ${x} ${y})" fill="${fill}" stroke="${colors?'#2a1c12':'none'}" stroke-width="2"/><path d="M${x+11.5} ${y-3}V${y-78}" stroke-width="3"/>`; }).join('');
 const lab=label?`<text x="96" y="150" font-family="Comic Sans MS,cursive" font-size="64" fill="#8a2a1e" opacity=".85">${label}</text><circle cx="114" cy="130" r="40" fill="none" stroke="#8a2a1e" stroke-width="3" opacity=".6"/>`:'';
 return `<div style="position:relative;max-width:360px;margin:0 auto 10px">${img('noten_blatt.webp')}<svg viewBox="0 0 760 546" style="position:absolute;inset:0;width:100%;height:100%"><g stroke="#3b2a1c" stroke-width="2.2" fill="none" opacity=".85">${lines}</g><g stroke="#2a1c12" fill="none" stroke-linecap="round">${heads}<path d="M700 200v156M692 200v156" stroke-width="2.4" opacity=".8"/></g>${lab}</svg></div>`;
}
const sheetHTML=n=>staffSVG(SONG[n],{label:n});
// Lottes letzte Zeichnung (Kap. 5): Leuchtschild → fünf Schloss-Kästchen mit 1…5 Lichtblitzen (verrät keine Buchstaben)
function drawing5(){
 const flash=(x,y)=>`<path transform="translate(${x} ${y}) scale(1.5)" d="M0 -11l3 8 9-2-7 6 5 8-8-4-3 9-2-9-9 3 6-7-7-6 9 1z" fill="#f2b52c" stroke="#a5620f" stroke-width="1.2"/>`;
 let boxes=''; for(let i=0;i<5;i++){ const x=150+i*115; boxes+=`<rect x="${x-36}" y="292" width="72" height="80" rx="9" fill="none" stroke="#2c4f9a" stroke-width="6"/>`;
  for(let j=0;j<=i;j++){ const row=Math.floor(j/2), col=j%2, inRow=Math.min(2,i+1-row*2); boxes+=flash(x+(inRow===1?0:(col?18:-18)), 406+row*36); } }
 return `<div style="position:relative;max-width:360px;margin:0 auto 10px">${img('noten_blatt.webp')}<svg viewBox="0 0 760 546" style="position:absolute;inset:0;width:100%;height:100%" font-family="Comic Sans MS,cursive">
  <rect x="215" y="60" width="330" height="110" rx="10" fill="none" stroke="#7a3a1a" stroke-width="5"/>
  <text x="380" y="148" text-anchor="middle" font-size="86" font-weight="700" fill="#c8281e" letter-spacing="10">HOTEL</text>
  <g stroke="#e0a21a" stroke-width="5" stroke-linecap="round"><path d="M200 70l-30-18M190 115h-34M200 160l-30 18M560 70l30-18M570 115h34M560 160l30 18"/></g>
  <path d="M380 185v80" stroke="#c8281e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M362 248l18 22 18-22" stroke="#c8281e" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${boxes}<path d="M690 470c-12-16-34-4-22 14l22 22 22-22c12-18-10-30-22-14z" fill="#e06a8a" opacity=".8"/></svg></div>`;
}
const fibelHTML=()=>staffSVG([0,1,2,3,4,5,6,7],{colors:true,x0:130,dx:72});

/* ================= GEGENSTÄNDE ================= */
const ITEMS={
 zeichnungL:{n:'Halbe Zeichnung',i:'zeichnung_l.png',paper:['Eine halbe Zeichnung',img('zeichnung_l.webp','max-width:230px;margin:0 auto 10px')+'Eine Kinderzeichnung in Wachsmalkreide, mitten durchgerissen. Ein Schlüsselbrett – vier Haken sind rot durchgestrichen. Ein Pfeil führt nach rechts … und endet am Riss.']},
 zeichnungR:{n:'Andere Hälfte',i:'zeichnung_r.png',paper:['Die andere Hälfte',img('zeichnung_r.webp','max-width:230px;margin:0 auto 10px')+'Ein Pfeil, der am Riss beginnt und auf eine Schublade zeigt. Darunter zwei Uhren. Oben lächelt dich ein Mädchen mit roter Haarschleife an.']},
 zeichnung:{n:'Lottes Zeichnung',i:'zeichnung.png',paper:['Lottes Zeichnung',img('zeichnung.webp','margin:0 auto 10px')+'Jetzt ergibt es ein Bild: Die durchgestrichenen Haken am Schlüsselbrett führen zur Schublade. Und unter dem Pfeil stehen vier Uhren in einer Reihe – jede zeigt eine spätere Zeit als die davor.']},
 sicherung:{n:'Sicherung',i:'sicherung.png',d:'Eine alte Schraubsicherung aus Porzellan. Der rote Punkt zeigt: Sie ist heil.'},
 uhrschluessel:{n:'Uhrschlüssel',i:'uhrschluessel.png',d:'Ein kleiner Messingschlüssel mit Flügelgriff. So einer gehört zu einer großen Uhr.'},
 liftschluessel:{n:'Liftschlüssel',i:'liftschluessel.png',d:'Ein schwerer Messingschlüssel mit Vierkant und roter Quaste. Für das Bedienpult eines Aufzugs.'},
 notenblatt1:{n:'Notenblatt 1',i:'notenblatt.png',paper:['Notenblatt 1',sheetHTML(1)+'Ein Notenblatt, mit Bleistift von Kinderhand beschrieben. Vier Noten – und oben in der Ecke eine große, rote <b>1</b>.']},
 spieluhrschluessel:{n:'Spieluhrschlüssel',i:'spieluhrschluessel.png',d:'Ein winziger Aufziehschlüssel aus Silber, mit einem Griff in Herzform.'},
 puppe:{n:'Lottes Puppe',i:'puppe.png',d:'Eine alte Porzellanpuppe im hellblauen Kleid, mit roter Haarschleife – genau wie Lotte im Spiegel. Sie ist oft geliebt worden: Die Knie sind ganz abgewetzt.'},
 notenblatt2:{n:'Notenblatt 2',i:'notenblatt.png',paper:['Notenblatt 2',sheetHTML(2)+'Wieder Lottes Bleistiftnoten. Oben in der Ecke eine rote <b>2</b>. Es geht weiter, wo Blatt 1 aufhört.']},
 fibel:{n:'Klavierfibel',i:'fibel.png',paper:['Lottes Klavierfibel',fibelHTML()+'Ein Übungsbuch für Kinder. Auf der ersten Seite stehen acht Noten, von unten nach oben – und jede hat Lotte mit Buntstift ausgemalt. <b>Genau in den Farben der Aufkleber auf den Tasten.</b>']},
 kurbel:{n:'Kurbel',i:'kurbel.png',d:'Die Kurbel des Grammophons. Am Ende ein Vierkant.'},
 streich:{n:'Streichhölzer',i:'streich.png',d:'Eine alte Schachtel Streichhölzer. Ein paar sind noch drin.'},
 kerze:{n:'Kerze',i:'kerze.png',d:'Ein Kerzenstummel vom Kronleuchter. Der Docht ist noch gut.'},
 kerzeAn:{n:'Brennende Kerze',i:'kerze_an.png',d:'Die Kerze brennt. Ein kleines, warmes Licht.'},
 tasteO:{n:'Taste (orange)',i:'taste_orange.png',d:'Eine lose Klaviertaste. Auf dem Elfenbein klebt ein <b>oranger</b> Punkt.'},
 tasteH:{n:'Taste (hellblau)',i:'taste_hellblau.png',d:'Eine lose Klaviertaste. Auf dem Elfenbein klebt ein <b>hellblauer</b> Punkt.'},
 tasteD:{n:'Taste (dunkelblau)',i:'taste_dunkelblau.png',d:'Eine lose Klaviertaste. Auf dem Elfenbein klebt ein <b>dunkelblauer</b> Punkt.'},
 notenblatt3:{n:'Notenblatt 3',i:'notenblatt.png',paper:['Notenblatt 3',sheetHTML(3)+'Lag im Flügel. Eine rote <b>3</b> in der Ecke. Hier geht das Lied weiter – das hat noch niemand gespielt.']},
 waeschestange:{n:'Wäschestange',i:'waeschestange.png',d:'Eine lange Holzstange mit eisernem Haken. Damit hat man früher hohe Wäscheleinen heruntergezogen.'},
 schuppenschluessel:{n:'Schuppenschlüssel',i:'schuppenschluessel.png',d:'Ein großer, rostiger Eisenschlüssel mit einem Stück Seil daran.'},
 schaufel:{n:'Kohlenschaufel',i:'schaufel.png',d:'Eine alte Kohlenschaufel. Leer.'},
 schaufelKohle:{n:'Schaufel mit Kohle',i:'schaufel_kohle.png',d:'Die Schaufel ist voll mit schwarzer Kohle.'},
 zeitung:{n:'Zeitung',i:'zeitung.png',d:'Eine alte, vergilbte Zeitung vom Oktober 1958. Auf dem Foto: das Hotel, mit Fahnen und Lichtern.'},
 fidibus:{n:'Fidibus',i:'fidibus.png',d:'Ein zusammengedrehter Zeitungsstreifen, der brennt. Schnell – er hält nicht lange!'},
 notenblatt4:{n:'Notenblatt 4',i:'notenblatt.png',paper:['Notenblatt 4',sheetHTML(4)+'Glatt gebügelt von der Mangel – und kein bisschen verwischt. Eine rote <b>4</b> in der Ecke.']},
 zange:{n:'Zange',i:'zange.png',d:'Ein alter Seitenschneider mit roten Griffen. Damit lässt sich Draht durchknipsen.'},
 zeichnung5:{n:'Lottes letzte Zeichnung',i:'notenblatt.png',paper:['Lottes letzte Zeichnung',drawing5()+'Oben das Leuchtschild, darunter fünf Kästchen – wie die Rädchen am Schloss des Pianinos. Unter jedem Kästchen hat Lotte kleine Lichtblitze gemalt: unter dem ersten <b>einen</b>, unter dem zweiten <b>zwei</b> … bis <b>fünf</b>.']},
 notenblatt5:{n:'Notenblatt 5',i:'notenblatt.png',paper:['Notenblatt 5',sheetHTML(5)+'Das letzte Blatt, mit einer roten <b>5</b>. Am Ende der Notenlinie: ein doppelter Strich. Hier endet Lottes Lied.']}
};

/* ================= KAPITEL 1: DIE LOBBY ================= */
// Schlüsselbrett: 12 Haken, 3 Reihen à 4. Leer (Gäste noch im Haus): 2, 8, 9, 11.
const EMPTY=[2,8,9,11];
const LOBBY_CODE=['9','2','11','8'];   // nach Ankunftszeit laut Gästebuch
// Haken im Raumbild (Mitte des Rings) und im Nahbild brett.jpg (900×675)
const hookRoom=k=>[278+((k-1)%4)*45.7, 512+Math.floor((k-1)/4)*59.5];
const hookBig=k=>[229+((k-1)%4)*150.2, 193+Math.floor((k-1)/4)*157];
function openBoard(){
 let h='';
 for(let k=1;k<=12;k++){ const [x,y]=hookBig(k);
  h+=`<span class="hbNum" style="position:absolute;left:${x/9}%;top:${(y-60)/6.75}%;transform:translate(-50%,-50%);font:700 clamp(13px,4.2vw,20px)/1 Georgia,serif;color:#3a2608;text-shadow:0 1px 0 #f4d58a88">${k}</span>`;
  if(!EMPTY.includes(k)) h+=`<img src="${A('zimmerschluessel.png')}" alt="" style="position:absolute;left:${x/9}%;top:${(y-9)/6.75}%;width:8.5%;transform:translate(-50%,0) rotate(${(k*37%11)-5}deg);transform-origin:50% 8%;filter:drop-shadow(0 4px 3px #0009)">`; }
 dialog('Das Schlüsselbrett',`<div style="position:relative">${img('brett.jpg')}${h}</div><p>Zwölf Haken. An den meisten hängt noch ein Zimmerschlüssel – <b>vier Haken sind leer</b>. Ein Haken für Zimmer 13 fehlt ganz.</p>`);
 sfx('slide');
}
function openGuestbook(){
 const row=(t,z,g)=>`<tr><td style="padding:3px 8px 3px 0;white-space:nowrap">${t}</td><td style="padding:3px 8px 3px 0;white-space:nowrap">${tr('Zi.')} ${z}</td><td style="padding:3px 0">${tr(g)}</td></tr>`;
 openPaperHTML('Das Gästebuch','<b>31. Oktober 1958 – Ankunft</b><table style="border-collapse:collapse;margin:8px 0 10px;font-size:.95em">'
  +row('16:10',6,'Herr und Frau Albers')+row('17:30',9,'Dr. Kessler')+row('18:05',2,'Fräulein Ostrowski')+row('19:20',11,'Familie Winter')
  +row('20:00',3,'Herr Brückner')+row('20:45',8,'Herr Lindqvist')+row('21:30',13,'Familie Brandt, mit den Töchtern Lotte und Grete')+'</table>'
  +'<i>Darunter, in Eile geschrieben:</i> „Nebel und Hochwasser! Alle Gäste bitte bis Mitternacht abreisen. Das Hotel schließt.“<br><br>'
  +'Brandt … Das ist <b>dein</b> Nachname.');
}
// Lotte erscheint kurz im Spiegel
function ghost(ms){ if(S.f.power) return; S.f.ghost=1; render(); setTimeout(()=>{ S.f.ghost=0; render(); },ms||4200); }
function bell(){ tone(1568,.9,'sine',.1); tone(2350,.5,'sine',.04); }
function giggle(){ [1180,1320,1250,1400,1300].forEach((n,k)=>tone(n,.09,'sine',.035,.15+k*.11)); }
function strike13(){ for(let k=0;k<13;k++) tone(k===12?196:262,.9,'sine',.09,k*.42); }

const R1={
 title:'Die Lobby', chapter:'Kapitel 1', introImg:A('intro1.jpg'),
 img:A('lobby.jpg'), imgFor:f=>A(f.power?'lobby_hell.jpg':'lobby.jpg'),
 intro:['Nebel. So dicht, dass die Scheinwerfer nur noch eine graue Wand beleuchten. Dann ein Ruckeln – und der Motor ist still.','Am Ufer des Sees steht ein riesiges Hotel. Verlassen, seit Jahrzehnten. Und doch: In der Lobby brennt Licht.','Die Tür ist offen. Kerzen flackern auf dem Empfangstresen, als hätte jemand auf dich gewartet. Neben der Klingel liegt ein Schlüssel. Auf dem Anhänger: „Zimmer 13 – Brandt“.','Dein Name.','Hinter dir fällt die Tür ins Schloss. Ganz leise, irgendwo im Haus, kichert ein Kind.'],
 firstMsg:'Wo bist du hier? Tippe auf Dinge in der Lobby, um sie zu untersuchen.',
 combos:[
  {a:'zeichnungL',b:'zeichnungR',t:()=>{ take('zeichnungL'); take('zeichnungR'); give('zeichnung'); return 'Die Risskanten passen genau aneinander. Jetzt hast du <b>Lottes ganze Zeichnung</b>. Tippe sie zweimal an, um sie anzusehen.'; }}
 ],
 comboNo:{
  'sicherung+uhrschluessel':'Eine Sicherung zum Aufziehen? Nein.',
  'liftschluessel+uhrschluessel':'Zwei Schlüssel, zwei ganz verschiedene Schlösser.',
  'sicherung+zeichnung':'Lotte hat keine Sicherung gemalt.'
 },
 cuts:[
  {r:[342,783,340,96],kind:'slide',on:f=>f.drawer},
  {r:[52,335,160,600],kind:'reveal',src:A('lobby_uhr.jpg'),on:f=>f.clock&&!f.power},
  {r:[52,335,160,600],kind:'reveal',src:A('lobby_hell_uhr.jpg'),on:f=>f.clock&&f.power},
  {r:[795,350,250,575],kind:'reveal slow',src:A('lobby_kabine.jpg'),on:f=>f.cabin},
  {r:[478,330,205,370],kind:'reveal slow',src:A('lobby_lotte.jpg'),on:f=>f.ghost}
 ],
 hot:[
  {id:'leuchter',r:[355,0,365,340],act:()=>S.f.power?'Der Kronleuchter brennt. Hunderte Kristalle werfen kleine Lichtpunkte an die Wände.':'Ein riesiger Kronleuchter, grau vor Staub und Spinnweben. Er ist dunkel.'},
  {id:'uhr',r:[58,345,150,575],no:{liftschluessel:'Der Liftschlüssel ist viel zu groß für das winzige Schloss der Uhr.',sicherung:'Die Uhr läuft mit einem Pendel, nicht mit Strom.'},
   act(){ if(S.f.clock) return 'Die Glastür der Standuhr steht offen. Das Pendel schwingt wieder – tick … tack …'; return 'Eine hohe Standuhr. Sie steht still. Hinter der Glastür, am Pendel, <b>glänzt etwas Metallisches</b>. Die Tür ist verschlossen – ein winziges Schlüsselloch.'; },
   use:{uhrschluessel(){ if(S.f.clock) return 'Die Tür ist schon offen.'; S.f.clock=1; take('uhrschluessel'); give('liftschluessel'); sfx('unlock'); setTimeout(strike13,600); setTimeout(()=>ghost(3200),5200);
     return 'Der kleine Schlüssel passt. Die Glastür schwingt auf – am Pendel hängt ein <b>Liftschlüssel</b> mit roter Quaste. Kaum hast du ihn abgenommen, beginnt das Pendel zu schwingen. Die Uhr schlägt … und schlägt … <b>dreizehnmal</b>.'; }}},
  {id:'brett',r:[236,460,224,205],no:{liftschluessel:'Der Liftschlüssel gehört nicht ans Brett.',uhrschluessel:'Der gehört an keinen dieser Haken.'},act(){ openBoard(); return 'Das Schlüsselbrett hinter dem Tresen.'; }},
  {id:'spiegel',r:[486,338,190,350],act:()=>S.f.ghost?'Da ist sie. Ein Mädchen mit Haarschleife, durchscheinend wie Nebel. Sie lächelt – und ist fort.':S.f.vanish?'Nur dein eigenes Spiegelbild. Aber für einen Augenblick war da noch jemand. Ganz sicher.':'Ein hoher, goldgerahmter Spiegel. Das Glas ist blind und fleckig.'},
  {id:'tresen',r:[210,880,575,90],act:()=>'Der Empfangstresen, dunkles Holz, zerkratzt. Hier hat jahrzehntelang niemand mehr Gäste begrüßt.'},
  {id:'schublade',r:[340,780,345,100],no:{uhrschluessel:'Die Schublade hat kein Schlüsselloch – nur vier Zahlenrädchen.',liftschluessel:'Die Schublade hat kein Schlüsselloch – nur vier Zahlenrädchen.'},
   act(){ if(S.f.drawer) return 'Die Portierschublade ist leer.';
    openLock({title:'Die Portierschublade',vals:['1','2','3','4','5','6','7','8','9','10','11','12'],show:c=>`<span style="font:700 26px/1 Georgia,serif;color:#f1dfb6">${c}</span>`,code:LOBBY_CODE,start:[0,0,0,0],
     ok(){ S.f.drawer=1; give('sicherung'); give('uhrschluessel'); say('Klick! Die Schublade gleitet auf. Darin: eine <b>Sicherung</b> und ein kleiner <b>Uhrschlüssel</b>.'); render(); }});
    return 'Die Schublade des Nachtportiers. Statt eines Schlüssellochs: <b>vier Rädchen</b> mit den Zahlen 1 bis 12 – wie die Zimmer am Schlüsselbrett.'; }},
  {id:'buch',r:[398,696,152,52],act(){ openGuestbook(); if(S.f.vanish&&!S.f.gotR){ S.f.gotR=1; give('zeichnungR'); return 'Zwischen den letzten Seiten steckt ein <b>halbes Blatt Papier</b>. Die eine Kante ist zerrissen.'; } return 'Das Gästebuch. Die letzte Seite ist vom 31. Oktober 1958.'; }},
  {id:'klingel',r:[566,694,58,46],act(){ bell(); if(S.f.vanish) giggle(); return S.f.vanish?'Ding! … Von irgendwo antwortet ein leises Kichern.':'Ding! Der Klang hallt durch die leere Lobby. Niemand kommt.'; }},
  {id:'schluessel',r:[688,688,92,62],vis:()=>!S.f.vanish,act(){ S.f.vanish=1; giggle(); ghost(); return 'Du greifst nach dem Schlüssel – da flackern alle Kerzen auf einmal. Ein Kichern, ganz nah. Und der Schlüssel ist <b>weg</b>. Wo er lag, liegt jetzt ein <b>zerrissenes Papier</b>.'; }},
  {id:'papier',r:[688,688,92,62],vis:()=>S.f.vanish&&!S.f.gotL,act(){ S.f.gotL=1; give('zeichnungL'); return 'Du nimmst das Papier: eine <b>halbe Kinderzeichnung</b>.'; }},
  {id:'kerzenL',r:[268,662,80,78],act:()=>'Zwei Kerzen, frisch angezündet. Wer hat das getan?'},
  {id:'kerzenR',r:[632,592,96,100],act:()=>'Ein Kerzenleuchter. Das Wachs ist noch weich.'},
  {id:'kasten',r:[708,500,90,115],no:{uhrschluessel:'Hier gibt es nichts aufzuziehen.',liftschluessel:'Der Sicherungskasten hat kein Schlüsselloch.'},
   act(){ const f=S.f; if(f.power) return 'Im Sicherungskasten summt es leise. Der Hebel steht auf AN.';
    if(!f.fuse) return 'Ein Sicherungskasten mit großem Hebel. Drinnen drei Fassungen für Sicherungen – <b>eine ist leer</b>. Der Hebel lässt sich umlegen, aber ohne die dritte Sicherung bleibt alles dunkel.';
    f.power=1; sfx('door'); return 'Du legst den schweren Hebel um. Es knackt, dann summt es – und der <b>Kronleuchter flammt auf</b>! Über dem Aufzug zuckt die Etagenanzeige.'; },
   use:{sicherung(){ S.f.fuse=1; take('sicherung'); sfx('click'); return 'Du schraubst die Sicherung in die leere Fassung. Sie sitzt. Jetzt noch der <b>Hebel</b>.'; }}},
  {id:'anzeige',r:[832,355,160,82],act:()=>S.f.cabin?'Der Zeiger steht auf <b>E</b> – Erdgeschoss.':'Die Etagenanzeige. Der Zeiger steht ganz oben. Die Kabine ist irgendwo da oben im Haus.'},
  {id:'aufzug',r:[812,468,196,445],no:{uhrschluessel:'Viel zu klein für das Bedienpult.',sicherung:'Die Sicherung gehört in den Sicherungskasten.'},
   act(){ const f=S.f; if(f.cabin) return 'Die Kabine ist da. Holzvertäfelt, ein kleines Lämpchen brennt. Am <b>Bedienpult</b> steckt kein Schlüssel – „Nur für Liftpersonal“.';
    if(!f.power) return 'Ein alter Aufzug mit Scherengitter. Dahinter nur der dunkle Schacht. Ohne Strom rührt sich hier nichts.';
    return 'Das Gitter ist zu, der Schacht leer. Die Kabine steht oben. Neben dem Gitter ist ein <b>Rufknopf</b>.'; },
   use:{liftschluessel(){ const f=S.f; if(!f.cabin) return f.power?'Das Bedienpult ist in der Kabine – und die steht noch oben.':'Das Bedienpult ist in der Kabine. Und ohne Strom kommt die nirgendwohin.';
     f.ride=1; take('liftschluessel'); give('notenblatt1'); sfx('door'); setTimeout(win,3200);
     return 'Du steckst den Schlüssel ins Pult und drehst. Das Gitter schließt sich, die Kabine ruckt an – nach oben. Auf dem Boden liegt etwas: der <b>Schlüssel für Zimmer 13</b>. Und ein <b>Notenblatt</b>.'; }}},
  {id:'knopf',r:[1000,615,48,64],act(){ const f=S.f; if(f.cabin) return 'Die Kabine ist schon da.'; if(!f.power) return 'Du drückst den Rufknopf. Nichts. Kein Strom.';
    if(f.calling) return 'Die Kabine ist unterwegs …'; f.calling=1; sfx('slide'); setTimeout(()=>{ S.f.cabin=1; sfx('door'); say('Rumpeln, Quietschen – dann hält die Kabine. Das Scherengitter faltet sich auf.'); render(); },2400);
    return 'Du drückst den Rufknopf. Hoch oben im Schacht beginnt es zu rumpeln …'; }},
  {id:'wagen',r:[0,668,228,690],act:()=>'Ein Gepäckwagen mit alten Koffern. Auf einem klebt ein verblichenes Schild: „Venedig 1957“. Die Koffer sind leer – die Gäste sind ohne sie gegangen.'},
  {id:'sessel',r:[820,778,182,475],act:()=>'Ein Samtsessel in verblasstem Rosé. In der Sitzfläche ist eine kleine Kuhle – als hätte gerade eben noch ein Kind darin gesessen.'},
  {id:'schirme',r:[998,900,88,400],act:()=>'Ein Schirmständer mit schwarzen Herrenschirmen. Und ganz hinten ein kleiner, roter Kinderschirm.'}
 ],
 hint(){ const f=S.f;
  if(!f.vanish) return ['Auf dem Tresen liegt etwas mit deinem Namen.','Tippe auf den Schlüssel neben der Klingel.'];
  if(!f.gotL) return ['Wo der Schlüssel lag, liegt jetzt etwas anderes.','Nimm das Papier vom Tresen.'];
  if(!f.gotR) return ['Das ist nur eine halbe Zeichnung. Wo könnte die andere Hälfte stecken?','Schau ins Gästebuch auf dem Tresen.'];
  if(!f.drawer&&!has('zeichnung')) return ['Zwei Hälften …','Kombiniere die beiden Hälften im Inventar.'];
  if(!f.drawer) return ['Lotte hat aufgemalt, wie man die Schublade öffnet.','Welche Haken am Schlüsselbrett sind leer? Und in welcher Reihenfolge kamen diese Gäste an? Das steht im Gästebuch.','Leer sind die Haken 2, 8, 9 und 11. Nach Ankunftszeit sortiert: 9 – 2 – 11 – 8.'];
  if(!f.clock) return ['In der Standuhr glänzt etwas.','Öffne die Glastür der Standuhr mit dem Uhrschlüssel.'];
  if(!f.fuse) return ['Ohne Strom fährt kein Aufzug.','Im Sicherungskasten neben dem Aufzug fehlt eine Sicherung.'];
  if(!f.power) return ['Die Sicherung sitzt.','Tippe auf den Sicherungskasten und leg den Hebel um.'];
  if(!f.cabin) return ['Die Kabine steht oben im Haus.','Drück den Rufknopf rechts neben dem Aufzug.'];
  return ['Die Kabine ist da. Das Pult will einen Schlüssel.','Benutze den Liftschlüssel am Aufzug.']; },
 end:['Kapitel 1 geschafft','Der Aufzug hält im ersten Stock. Ein langer Flur, rosa Tapeten, und ganz am Ende eine Tür mit einer goldenen <b>13</b>.<br><br>Der Schlüssel passt. Als du eintrittst, hörst du hinter dir ein Kichern – und die Tür fällt ins Schloss.<br><br>Das Notenblatt in deiner Hand ist mit Kinderschrift beschrieben. Ein Lied. Nur der Anfang.'],
 ov(f){
  // kleine Schlüssel am Schlüsselbrett im Raumbild
  let keys=''; for(let k=1;k<=12;k++) if(!EMPTY.includes(k)){ const [x,y]=hookRoom(k); keys+=`<image href="${A('zimmerschluessel.png')}" x="${x-11}" y="${y-3}" width="22" height="22" transform="rotate(${(k*37%11)-5} ${x} ${y})"/>`; }
  const dim=f.power?'':'style="filter:brightness(.72)"';
  return [`<defs><radialGradient id="glint"><stop offset="0" stop-color="#fff4c8"/><stop offset="1" stop-color="#fff4c8" stop-opacity="0"/></radialGradient></defs>
  <g ${dim}>${keys}</g>
  ${!f.vanish?`<image href="${A('zimmerschluessel.png')}" x="700" y="690" width="58" height="58" transform="rotate(-70 729 719)" style="filter:brightness(.9) drop-shadow(0 3px 2px #000a)"/>`:''}
  ${f.vanish&&!f.gotL?`<image href="${A('zeichnung_l.png')}" x="700" y="694" width="60" height="60" transform="rotate(10 730 724)" style="filter:brightness(.8) drop-shadow(0 3px 2px #000a)"/>`:''}
  ${!f.clock?`<circle class="glint" cx="136" cy="640" r="9" fill="url(#glint)"/>`:''}`,
  `<defs><radialGradient id="cand"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
   <radialGradient id="chan" cx="537" cy="210" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd890" stop-opacity=".22"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient></defs>
  <circle cx="303" cy="690" r="60" fill="url(#cand)" class="flicker"/><circle cx="678" cy="625" r="64" fill="url(#cand)" class="flicker" style="animation-delay:-1.4s"/>
  ${f.power?`<rect width="${W}" height="${H}" fill="url(#chan)" class="flicker" style="animation-duration:5s"/>`:''}`]; }
};

/* ================= KAPITEL 2: ZIMMER 13 ================= */
// Geschnitzte Zeichen (SVG, Feld 0..100)
const SYM={
 mond:'<path d="M62 10a42 42 0 1 0 28 70A34 34 0 1 1 62 10z"/>',
 stern:'<path d="M50 6l12.4 27.6 30 3.2-22.5 20.3 6.4 29.6L50 71.5 23.7 86.7l6.4-29.6L7.6 36.8l30-3.2z"/>',
 vogel:'<path d="M16 68C14 48 30 38 44 40c2-14 12-22 24-20 6 1 10 5 12 10l14 3-13 6c3 16-4 30-20 36-12 4-26 2-34-1L10 88l6-20z"/><path d="M30 52c10 2 20 10 22 20" fill="none" stroke="#0005" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="30" r="3.4" fill="#0006" stroke="none"/>',
 schluessel:'<circle cx="30" cy="50" r="18" fill="none" stroke-width="10"/><path d="M47 45h46v10H47zM74 55h9v16h-9zM86 55h7v12h-7z"/>',
 herz:'<path d="M50 88C18 64 6 48 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 16-12 32-44 56z"/>',
 blume:'<circle cx="50" cy="24" r="16"/><circle cx="76" cy="44" r="16"/><circle cx="66" cy="74" r="16"/><circle cx="34" cy="74" r="16"/><circle cx="24" cy="44" r="16"/><circle cx="50" cy="50" r="12" fill="#0005"/>'
};
const SYM_ORDER=['mond','stern','vogel','schluessel','herz','blume'];
const symSvg=(k,col='#e8c98a',sz='1.7em')=>`<svg viewBox="0 0 100 100" style="width:${sz};height:${sz};vertical-align:-.5em;fill:${col};stroke:${col}">${SYM[k]}</svg>`;
const carved=(t,k)=>t+' '+symSvg(k);
const KOFFER_CODE=['mond','stern','vogel','schluessel'];   // Fenster → Bett → Schrank → Tür
// Lottes Fingerbildchen im beschlagenen Spiegel (Koordinaten im Spiegel-Ausschnitt 130×426)
const MIRROR_ICONS={
 fenster:'<rect x="9" y="5" width="26" height="34" rx="2"/><path d="M22 5v34M9 22h26M4 3c4 10 4 26 2 38M40 3c-4 10-4 26-2 38"/>',
 bett:'<path d="M6 40V6M38 40V6M4 6h36M6 26h32v8H6zM10 26v-5c4-3 9-3 12 0 3-3 8-3 12 0v5"/>',
 schrank:'<rect x="9" y="3" width="26" height="38" rx="1.5"/><path d="M22 3v38"/><circle cx="18.5" cy="22" r="1.6"/><circle cx="25.5" cy="22" r="1.6"/>',
 tuer:'<path d="M11 41V12a11 9 0 0 1 22 0v29z"/><circle cx="28" cy="27" r="2"/>'
};
function mirrorDrawing(){
 const ys=[100,180,260,340];
 const ic=['fenster','bett','schrank','tuer'].map((k,i)=>`<g transform="translate(43 ${ys[i]-22})">${MIRROR_ICONS[k]}</g>`).join('');
 const ar=[140,220,300].map(y=>`<path d="M65 ${y-9}v16M59 ${y+2}l6 6 6-6"/>`).join('');
 return `<defs><filter id="fog" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
 <g fill="none" stroke="#fffdf6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".78" filter="url(#fog)">${ic}${ar}</g>`;
}
function openMirror(){
 dialog('Der beschlagene Spiegel',`<div style="position:relative;width:min(38%,150px);margin:0 auto">${img('spiegel_nebel.webp')}<svg viewBox="0 0 130 426" style="position:absolute;inset:0;width:100%;height:100%">${mirrorDrawing()}</svg></div><p>Lotte hat mit dem Finger in den Hauch gemalt: vier kleine Bilder, mit Pfeilen verbunden.</p>`);
}
function musicBox(){ const f=[659.25,783.99,880,783.99]; f.forEach((n,k)=>{ tone(n,1.1,'sine',.08,.2+k*.55); tone(n*2,.4,'sine',.02,.2+k*.55); }); tone(659.25,1.6,'sine',.04,2.6); }
// Puppenhaus (Nahansicht 720×960, Koordinaten in Prozent)
function openDollhouse(){
 const f=S.f, src=f.moon?'puppenhaus_mond.jpg':'puppenhaus.jpg';
 const bt=(cls,x,y,w,h)=>`<button class="${cls}" aria-label="" style="position:absolute;left:${x/7.2}%;top:${y/9.6}%;width:${w/7.2}%;height:${h/9.6}%;background:none;border:0;padding:0;cursor:pointer"></button>`;
 const doll=f.doll?`<img src="${A('puppe.png')}" alt="" style="position:absolute;left:${455/7.2}%;top:${346/9.6}%;width:${44/7.2}%;transform:rotate(-78deg);filter:brightness(.85) drop-shadow(0 2px 2px #0008)">`:'';
 const body=dialog('Das Puppenhaus',`<div class="dh" style="position:relative;max-width:330px;margin:0 auto">${img(src)}${doll}
  ${bt('dhRoom',390,250,235,180)}${bt('dhBall',105,250,280,180)}${bt('dhLobby',105,440,520,200)}${bt('dhKeller',105,655,520,190)}${bt('dhDach',100,60,520,160)}${bt('dhBed',420,300,100,110)}${bt('dhCurt',515,265,80,110)}
 </div><p class="dhTxt">Das ganze Hotel im Kleinen – jedes Zimmer liebevoll nachgebaut. Oben rechts: ein Zimmer mit Himmelbett. <b>Zimmer 13.</b></p>`);
 body.querySelector('.dh').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const t=body.querySelector('.dhTxt'); const c=b.className;
  if(c==='dhCurt') return dollCurtain(t);
  if(c==='dhBed') return dollBed(t);
  t.innerHTML=tr({dhRoom:'Das kleine Zimmer 13: Himmelbett, Kleiderschrank, Kommode – alles wie hier.',dhBall:'Ein winziger Ballsaal mit einem schwarzen Flügel. Der Deckel ist offen.',dhLobby:'Die Lobby im Kleinen. Am Schlüsselbrett hängen winzige Schlüssel.',dhKeller:'Der Keller: ein kupferner Kessel, Wäscheleinen voller Laken, eine Mangel.',dhDach:'Das Dach: ein Wasserturm und ein Leuchtschild mit vielen kleinen Glühbirnen.'}[c]); sfx('click'); });
}
function dollCurtain(t){ const f=S.f;
 if(f.moon){ t.innerHTML=tr('Die Mini-Vorhänge sind offen.'); return; }
 f.moon=1; sfx('slide'); render(); openDollhouse();
 say('Du ziehst die winzigen Vorhänge auf – und hinter dir rauscht Stoff. <b>Die echten Vorhänge</b> gleiten auseinander! Mondlicht fällt ins Zimmer.');
}
function dollBed(t){ const f=S.f;
 if(f.doll) return;
 if(!has('puppe')){ t.innerHTML=tr('Ein winziges Himmelbett mit Spitzendecke. Es ist leer – als fehlte jemand darin.'); sfx('click'); return; }
 placeDoll();
}
function placeDoll(){ const f=S.f; f.doll=1; take('puppe'); openDollhouse(); giggle(); sfx('door'); render();
 say('Du legst Lottes Puppe in das kleine Himmelbett. Sie passt genau. Ein glückliches Lachen – und hinter dir <b>springt die Zimmertür auf</b>.');
 setTimeout(()=>{ closeDialog(); win(); },3800);
}

const R2={
 title:'Zimmer 13', chapter:'Kapitel 2', introImg:A('intro2.jpg'),
 img:A('zimmer.jpg'),
 intro:['Zimmer 13. Hinter dir fällt die Tür ins Schloss – und von innen hat sie kein Schlüsselloch.','Eine Kerze brennt auf dem Nachttisch. Das Himmelbett ist gemacht, als hätte jemand gerade erst die Decke glattgestrichen.','Und auf dem Tisch steht ein Puppenhaus. Es sieht genauso aus wie das Hotel.'],
 firstMsg:'Hier hat Lotte gewohnt. Schau dich um.',
 keep:['notenblatt1'],
 combos:[],
 comboNo:{'puppe+spieluhrschluessel':'Die Puppe hat kein Uhrwerk.','notenblatt1+spieluhrschluessel':'Ein Schlüssel und ein Notenblatt – das ergibt nichts.'},
 cuts:[
  {r:[0,0,W,H],kind:'reveal slow',src:A('zimmer_mond.jpg'),on:f=>f.moon},
  {r:[100,115,145,440],kind:'reveal slow',src:A('zimmer_nebel.jpg'),on:f=>f.mirror&&!f.ghost},
  {r:[100,115,145,440],kind:'reveal slow',src:A('zimmer_lotte.jpg'),on:f=>f.ghost},
  {r:[462,770,185,190],kind:'reveal',src:A('zimmer_koffer.jpg'),on:f=>f.koffer}
 ],
 hot:[
  {id:'tuer',r:[0,0,116,1448],no:{spieluhrschluessel:'Viel zu klein – und diese Tür hat innen gar kein Schlüsselloch.',puppe:'Die Puppe will nicht hinaus. Sie will nach Hause.'},
   act:()=>carved('Die Tür ist zu. Die Klinke rührt sich nicht – als hielte jemand sie von außen fest. Oben in den Türrahmen ist ein Zeichen geschnitzt:','schluessel')},
  {id:'spiegel',r:[110,125,125,425],act(){ const f=S.f; if(f.ghost) return 'Lotte! Sie lächelt dich aus dem Nebel an, legt einen Finger an den Spiegel …'; if(f.mirror){ openMirror(); return 'Im beschlagenen Spiegel sind Lottes Fingerbilder.'; } return 'Ein ovaler Spiegel in goldenem Rahmen. Darin nur dein eigenes Gesicht – blass im Kerzenlicht.'; }},
  {id:'spieluhr',r:[128,545,104,75],no:{puppe:'Die Puppe passt nicht in die Spieluhr.'},
   act:()=>S.f.box?'Die Spieluhr ist abgelaufen. Die kleine Tänzerin steht still.':'Eine hölzerne Spieluhr mit gemalten Rosen. Vorne ist ein kleines Loch für einen Aufziehschlüssel.',
   use:{spieluhrschluessel(){ const f=S.f; f.box=1; take('spieluhrschluessel'); musicBox(); f.ghost=1;
     setTimeout(()=>{ S.f.ghost=0; S.f.mirror=1; render(); say('Lotte ist fort. Aber der Spiegel bleibt beschlagen – und darin sind <b>Bilder</b>, mit dem Finger gemalt.'); },6500);
     return 'Du ziehst die Spieluhr auf. Eine zarte Melodie erklingt – die Melodie von deinem Notenblatt! Der Spiegel darüber beschlägt von innen … und darin erscheint <b>ein Mädchen</b>.'; }}},
  {id:'kamin',r:[115,620,150,395],act:()=>'Ein kalter Kamin. Im Rost liegt alte Asche, sonst nichts.'},
  {id:'nachttisch',r:[256,595,94,230],act:()=>carved('Ein Nachttisch mit brennender Kerze. Die Schublade ist leer. Vorne ist ein Zeichen eingeschnitzt:','herz')},
  {id:'bett',r:[325,235,440,530],act:()=>carved('Ein Himmelbett mit Spitzendecke, rosa Vorhänge ringsum. In den Bettpfosten ist ein Zeichen geschnitzt:','stern')},
  {id:'unterbett',r:[395,768,300,95],act(){ const f=S.f; if(!f.moon) return 'Unter dem Bett ist es stockdunkel. Das Kerzenlicht reicht nicht bis dahin – und ins Schwarze greifen willst du lieber nicht.';
    if(!f.key){ f.key=1; give('spieluhrschluessel'); return 'Jetzt fällt das Mondlicht bis unter das Bett. Da glänzt etwas: ein winziger <b>Aufziehschlüssel</b> mit Herzgriff.'; } return 'Unter dem Bett liegt nur noch Staub.'; }},
  {id:'koffer',r:[476,838,160,115],no:{spieluhrschluessel:'Der Koffer hat kein Schlüsselloch – nur vier Drehrädchen mit Zeichen.'},
   act(){ if(S.f.koffer) return 'Lottes Kinderkoffer ist offen und leer.';
    openLock({title:'Lottes Kinderkoffer',vals:SYM_ORDER,show:k=>symSvg(k,'#f1dfb6','30px'),code:KOFFER_CODE,start:[4,4,4,4],
     ok(){ S.f.koffer=1; give('puppe'); give('notenblatt2'); say('Klick – der Deckel springt auf! Darin liegen <b>Lottes Puppe</b> und ein <b>Notenblatt</b>.'); render(); }});
    return 'Ein kleiner Kinderkoffer. Statt Zahlen haben die vier Rädchen am Schloss <b>Zeichen</b>.'; }},
  {id:'fenster',r:[700,160,272,478],act:()=>S.f.moon?carved('Draußen Nebel und ein voller Mond. Im Mondlicht siehst du: In den Fenstergriff ist ein Zeichen geschnitzt:','mond'):'Schwere Samtvorhänge. Sie bewegen sich keinen Zentimeter – als wären sie festgenäht. Dahinter muss das Fenster sein.'},
  {id:'kommode',r:[765,640,185,172],act:()=>carved('Eine Kommode. Die Schubladen sind leer. Vorne ist ein Zeichen eingeschnitzt:','blume')},
  {id:'schrank',r:[955,180,131,600],act:()=>carved('Ein hoher Kleiderschrank. Drinnen hängen nur leere Bügel – und ein kleines rotes Kinderkleid. Auf der Tür ist ein Zeichen geschnitzt:','vogel')},
  {id:'puppenhaus',r:[795,780,291,310],no:{spieluhrschluessel:'Das Puppenhaus hat kein Uhrwerk.'},act(){ openDollhouse(); return 'Du klappst die Vorderseite des Puppenhauses auf.'; },
   use:{puppe(){ placeDoll(); return ''; }}},
  {id:'tisch',r:[715,1095,371,300],act:()=>'Ein alter Tisch voller Spinnweben. Nur das Puppenhaus darauf ist ganz sauber – als würde es jemand jeden Tag abstauben.'}
 ],
 hint(){ const f=S.f;
  if(!f.moon) return ['Es ist sehr dunkel hier. Vielleicht hilft Licht von draußen.','Die echten Vorhänge klemmen. Aber im Puppenhaus gibt es ein Zimmer, das genauso aussieht wie dieses …','Öffne das Puppenhaus und zieh im kleinen Zimmer 13 die Mini-Vorhänge auf.'];
  if(!f.key) return ['Das Mondlicht reicht jetzt bis unter das Bett.','Schau unter das Bett.'];
  if(!f.box) return ['Ein kleiner Schlüssel mit Herzgriff …','Zieh die Spieluhr auf dem Kaminsims damit auf.'];
  if(!f.mirror) return ['Warte einen Moment. Schau in den Spiegel.','Lotte zeigt sich im Spiegel. Gleich verschwindet sie wieder.'];
  if(!f.koffer) return ['Lotte hat dir etwas in den Spiegel gemalt.','Schau dir die Bilder im Spiegel an. Dann such an genau diesen Möbeln die geschnitzten Zeichen.','Fenster: Mond – Bett: Stern – Schrank: Vogel – Tür: Schlüssel. Stell den Koffer so ein.'];
  return ['Die Puppe gehört ins Bett. Aber in welches?','Leg die Puppe ins kleine Himmelbett im Puppenhaus.']; },
 end:['Kapitel 2 geschafft','Die Tür von Zimmer 13 steht offen. Draußen im Flur flackern die Wandlampen auf – eine nach der anderen, bis hinunter zur großen Treppe. Als wollte dir jemand den Weg zeigen.<br><br>Von unten, aus dem Ballsaal, klingt ein einzelner Klavierton herauf.'],
 ov(f){
  return ['',`<defs><radialGradient id="cand2"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient><radialGradient id="glint2"><stop offset="0" stop-color="#f4f8ff"/><stop offset="1" stop-color="#f4f8ff" stop-opacity="0"/></radialGradient></defs>
  <circle cx="307" cy="625" r="70" fill="url(#cand2)" class="flicker"/>
  ${f.moon&&!f.key?`<image href="${A('spieluhrschluessel.png')}" x="650" y="815" width="34" height="34" transform="rotate(70 667 832)" style="filter:brightness(.75)"/><circle class="glint" cx="664" cy="826" r="9" fill="url(#glint2)"/>`:''}
  ${f.mirror&&!f.ghost?`<g transform="translate(108 122)">${mirrorDrawing()}</g>`:''}`]; }
};

/* ================= KAPITEL 3: DER BALLSAAL ================= */
const FREQ=[261.63,293.66,329.63,349.23,392,440,493.88,523.25];
const pianoTone=(k,d=0,v=.12)=>{ tone(FREQ[k],1.1,'triangle',v,d); tone(FREQ[k]*2,.5,'sine',v/4,d); };
const MELODY=[...SONG[1],...SONG[2]];
const MISSING={1:'tasteO',4:'tasteH',5:'tasteD'};
let played=[];
// Klaviatur (Kap. 3: Flügel mit Lücken, Kap. 5: Pianino). cfg: {melody, missing, onWin}
function pianoSVG(cfg){ const f=S.f, miss=cfg.missing||{};
 let w='',b='';
 for(let k=0;k<8;k++){ const x=40+k*90, gap=miss[k]&&!f['in_'+miss[k]];
  if(gap) w+=`<g class="pk" data-k="g${k}"><rect x="${x+2}" y="60" width="86" height="220" fill="#140c07"/><rect x="${x+6}" y="64" width="78" height="10" fill="#7a1d1d"/></g>`;
  else w+=`<g class="pk" data-k="${k}" style="cursor:pointer"><rect x="${x+2}" y="60" width="86" height="220" rx="5" fill="#efe4c8" stroke="#6b5534" stroke-width="2"/><circle cx="${x+45}" cy="238" r="15" fill="${KEYCOL[k]}" stroke="#3a2a18" stroke-width="2"/></g>`; }
 for(const k of [0,1,3,4,5]){ const x=40+(k+1)*90-27; b+=`<g class="pk" data-k="s${k}"><rect x="${x}" y="60" width="54" height="130" rx="4" fill="#15110e" stroke="#000"/></g>`; }
 const n=cfg.melody.length, sp=Math.min(44,700/n);
 const dots=cfg.melody.map((_,i)=>`<circle cx="${400-(n-1)*sp/2+i*sp}" cy="28" r="${Math.min(9,sp/2.6)}" fill="${i<played.length?'#f3d18a':'none'}" stroke="#f3d18a" stroke-width="2"/>`).join('');
 return `<svg class="piano" viewBox="0 0 800 300" style="width:100%;display:block;touch-action:manipulation"><rect width="800" height="300" rx="10" fill="#2a160c"/><rect x="30" y="52" width="740" height="236" fill="#0d0805"/>${w}${b}${dots}</svg>`;
}
function openKeys(title,cfg,hintAll,hintMissing){
 const miss=cfg.missing||{}, all=Object.values(miss).every(i=>S.f['in_'+i]);
 played=[]; let locked=!!cfg.prelude;
 const body=dialog(title,`<div class="pianoWrap">${pianoSVG(cfg)}</div><p class="pTxt">${all?hintAll:hintMissing}</p>`);
 const wrap=body.querySelector('.pianoWrap'), txt=body.querySelector('.pTxt');
 if(cfg.prelude){ txt.innerHTML=tr(cfg.prelude.text); cfg.prelude.notes.forEach((k,i)=>pianoTone(k,.3+i*.42,.09)); setTimeout(()=>{ locked=false; txt.innerHTML=tr(hintAll); },300+cfg.prelude.notes.length*420+400); }
 wrap.addEventListener('click',e=>{ const g=e.target.closest('.pk'); if(!g||cfg.done()) return; const k=g.dataset.k;
  if(k[0]==='g'){ txt.innerHTML=tr('Hier fehlt eine Taste.'); sfx('no'); return; }
  if(k[0]==='s'){ tone(110,.4,'triangle',.05); return; }
  if(!all||locked){ pianoTone(+k); return; }
  pianoTone(+k); played.push(+k); wrap.innerHTML=pianoSVG(cfg);
  if(played.length<cfg.melody.length) return;
  if(played.join()===cfg.melody.join()){ setTimeout(cfg.onWin,700); }
  else { setTimeout(()=>{ tone(196,.6,'sawtooth',.04); tone(207.65,.6,'sawtooth',.04); played=[]; wrap.innerHTML=pianoSVG(cfg); txt.innerHTML=tr('Hm. Das klingt nicht wie Lottes Lied. Versuch es noch einmal von vorn.'); },500); }
 });
}
const FLUEGEL={melody:MELODY,missing:MISSING,done:()=>S.f.played,onWin:()=>pianoWin()};
function openPiano(){ openKeys('Der Flügel',FLUEGEL,'Alle Tasten sind da. Tippe die Tasten an, um zu spielen. Nach acht Tönen hörst du, ob es Lottes Lied war.','Drei weiße Tasten fehlen – dort klaffen dunkle Lücken. Auf den anderen Tasten kleben bunte Punkte.'); }
function pianoWin(){ const f=S.f; f.played=1;
 MELODY.forEach((k,i)=>{ pianoTone(k,i*.42,.1); pianoTone(Math.max(0,k-2),i*.42,.05); });
 closeDialog(); give('notenblatt3'); sfx('chime'); render();
 say('Kaum ist der letzte Ton verklungen, spielen <b>unsichtbare Hände</b> mit – leise, ganz vorsichtig. Lotte! Dann klappt der Deckel des Flügels auf, und darin liegt <b>Notenblatt 3</b>. Hinten auf der Bühne knarrt die schmale Tür.');
 setTimeout(win,7500);
}

const R3={
 title:'Der Ballsaal', chapter:'Kapitel 3', introImg:A('intro3.jpg'),
 img:A('ballsaal.jpg'),
 imgFor:f=>A(f.low?(f.lit?'ballsaal_unten_licht.jpg':f.open?'ballsaal_unten_offen.jpg':'ballsaal_unten.jpg'):(f.open?'ballsaal_offen.jpg':'ballsaal.jpg')),
 intro:['Du folgst den flackernden Lampen die große Treppe hinunter.','Die Flügeltüren des Ballsaals stehen einen Spalt offen. Drinnen: Mondlicht, Staub, ein schwarzer Flügel.','Als du eintrittst, schlägt jemand eine einzelne Taste an. Dann ist es still. Niemand ist zu sehen.'],
 firstMsg:'Der Ballsaal. Hier wollte Lotte ihr Lied spielen.',
 keep:['notenblatt1','notenblatt2'],
 combos:[
  {a:'kerze',b:'streich',t:()=>{ take('kerze'); give('kerzeAn'); return 'Du zündest die Kerze an. Ein kleines, warmes Licht. Die Streichhölzer steckst du wieder ein.'; }}
 ],
 comboNo:{'kurbel+streich':'Damit lässt sich nichts anzünden.','kerze+kurbel':'Eine Kerze zum Kurbeln? Eher nicht.','fibel+notenblatt1':'Leg sie nebeneinander – die Fibel verrät, welche Farbe zu welcher Note gehört.','fibel+notenblatt2':'Leg sie nebeneinander – die Fibel verrät, welche Farbe zu welcher Note gehört.'},
 cuts:[{r:[848,936,84,72],kind:'reveal',src:A('ballsaal_ohnekurbel.jpg'),on:f=>f.kurbel}],
 hot:[
  {id:'leuchter',r:[150,170,330,310],vis:()=>!S.f.low,no:{kurbel:'Der Kronleuchter hängt viel zu hoch. Aber irgendwo muss das Seil ja enden …'},act:()=>'Ein riesiger Kronleuchter, grau vor Staub. Zwischen den Kristallen blitzt etwas Weißes – aber er hängt viel zu hoch.'},
  {id:'leuchterUnten',r:[300,815,305,330],vis:()=>S.f.low,act(){ const f=S.f; if(f.gotB) return 'Der Kronleuchter hängt knapp über dem Parkett. Ein paar Kristalle klirren leise.';
    f.gotB=1; give('tasteH'); give('kerze'); return 'Zwischen den Kristallen steckt eine <b>Klaviertaste</b> mit hellblauem Punkt! Und einen <b>Kerzenstummel</b> kannst du aus seiner Fassung ziehen.'; }},
  {id:'winde',r:[935,395,145,170],no:{kerze:'Die Winde braucht eine Kurbel, kein Licht.',streich:'Die Winde braucht eine Kurbel, kein Licht.'},
   act:()=>S.f.low?'Das Seil ist ganz abgerollt.':'Eine eiserne Seilwinde. Das Seil läuft hinauf zur Decke – bis zum Kronleuchter. Die Kurbel fehlt, nur ein <b>Vierkant</b> ragt heraus.',
   use:{kurbel(){ const f=S.f; f.low=1; take('kurbel'); sfx('slide'); tone(80,1.6,'triangle',.06); return 'Die Kurbel passt genau auf den Vierkant. Knarrend rollt das Seil ab – und der Kronleuchter <b>senkt sich</b>, Stück für Stück, bis er knapp über dem Boden hängt.'; }}},
  {id:'grammophon',r:[695,775,215,215],act(){ const f=S.f; if(f.kurbel) return 'Das Grammophon ist stumm – die Feder ist gebrochen, und die Kurbel hast du.';
    f.kurbel=1; give('kurbel'); return 'Ein Grammophon. Du drehst an der Kurbel, aber drinnen knackt es nur: Die Feder ist gebrochen. Die <b>Kurbel</b> lässt sich abziehen – du nimmst sie mit.'; }},
  {id:'tischchen',r:[680,990,240,270],act:()=>'Ein Beistelltisch mit Marmorplatte, voller Spinnweben.'},
  {id:'garderobe',r:[925,615,161,720],act(){ const f=S.f; if(f.coat) return 'Der Frack des Kapellmeisters. Die Taschen sind leer.';
    f.coat=1; give('tasteO'); give('streich'); return 'Ein Frack, wie ihn Kapellmeister tragen. In der Tasche: eine <b>Klaviertaste</b> mit orangem Punkt – und eine Schachtel <b>Streichhölzer</b>.'; }},
  {id:'fluegel',r:[0,690,350,345],no:{kurbel:'Der Flügel hat nichts zum Kurbeln.',kerze:'Kein Platz für eine Kerze – und Wachs auf dem Flügel? Lieber nicht.',kerzeAn:'Kein Platz für eine Kerze – und Wachs auf dem Flügel? Lieber nicht.'},
   act(){ openPiano(); return S.f.played?'Der Flügel schweigt jetzt. Aber er klingt noch nach.':'Ein schwarzer Flügel. Der Deckel ist offen.'; },
   use:Object.fromEntries(Object.values(MISSING).map(i=>[i,()=>{ S.f['in_'+i]=1; take(i); sfx('click'); const n=Object.values(MISSING).filter(x=>S.f['in_'+x]).length;
    return n<3?tf('Die Taste rastet in ihre Lücke ein. ({0} von 3)',n):'Klick – die letzte Taste sitzt! Der Flügel ist wieder vollständig.'; }]))},
  {id:'bank',r:[160,1045,232,215],act(){ const f=S.f; if(f.fibel) return 'Die Klavierbank ist leer.'; f.fibel=1; give('fibel'); return 'Du hebst den Sitz der Klavierbank an. Darin liegt ein Kinderbuch: <b>Lottes Klavierfibel</b>.'; }},
  {id:'fenster',r:[0,415,555,300],act:()=>'Hohe Fenster. Draußen treibt der Nebel über den See, der Mond schimmert hindurch.'},
  {id:'vorhang',r:[590,360,320,425],vis:()=>!S.f.open,act(){ S.f.open=1; sfx('slide'); return 'Du ziehst den schweren Samtvorhang zur Seite. Dahinter: <b>nichts als Schwärze</b>.'; }},
  {id:'buehne',r:[590,360,320,425],vis:()=>S.f.open,no:{kerze:'Die Kerze brennt ja nicht.',streich:'Ein Streichholz allein brennt nur ein paar Sekunden. Du brauchst etwas, das länger leuchtet.'},
   act:()=>S.f.lit?'Die Kerze flackert auf der Bühne. Ein Kinderstuhl, ein Notenständer – und hinten eine schmale Tür.':'Die Bühne ist stockdunkel. Du siehst nicht einmal den Boden.',
   use:{kerzeAn(){ S.f.lit=1; take('kerzeAn'); sfx('click'); return 'Du stellst die brennende Kerze vorne auf die Bühne. Ihr Licht reicht bis nach hinten: ein <b>kleiner Stuhl</b>, ein Notenständer, eine schmale <b>Tür</b>.'; }}},
  {id:'stuhl',r:[612,665,78,100],vis:()=>S.f.lit,act(){ const f=S.f; if(f.gotC) return 'Ein Kinderstuhl. Hier hat Lotte gesessen und zugehört, wenn die Kapelle spielte.';
    f.gotC=1; give('tasteD'); return 'Unter dem kleinen Stuhl liegt die letzte <b>Klaviertaste</b> – mit dunkelblauem Punkt.'; }},
  {id:'buehnentuer',r:[650,610,70,105],vis:()=>S.f.lit,act:()=>S.f.played?'Die Tür steht offen.':'Eine schmale Tür ohne Klinke und ohne Schlüsselloch. Ins Holz ist ein kleiner <b>Flügel</b> geritzt.'},
  {id:'pult',r:[785,610,75,120],vis:()=>S.f.lit,act:()=>'Ein Notenständer in Kindergröße. Leer.'}
 ],
 hint(){ const f=S.f; const ins=Object.values(MISSING).filter(x=>f['in_'+x]).length;
  if(!f.coat) return ['Drei Tasten fehlen am Flügel. Lotte hat sie im Saal versteckt.','Schau in die Taschen des Fracks an der Garderobe.'];
  if(!f.kurbel&&!f.low) return ['Hoch oben am Kronleuchter blitzt etwas.','Der Kronleuchter hängt an einem Seil, das Seil an einer Winde. Und die Winde braucht eine Kurbel – das Grammophon hat eine.'];
  if(!f.low) return ['Die Kurbel passt nicht nur ans Grammophon.','Benutze die Kurbel an der Seilwinde rechts an der Wand.'];
  if(!f.gotB) return ['Der Kronleuchter ist unten.','Tippe auf den Kronleuchter.'];
  if(!f.open) return ['Und hinter dem Bühnenvorhang?','Zieh den Bühnenvorhang auf.'];
  if(!f.lit&&!has('kerzeAn')) return ['Auf der Bühne ist es stockdunkel.','Kombiniere die Kerze mit den Streichhölzern.'];
  if(!f.lit) return ['Die Kerze brennt.','Stell die brennende Kerze auf die Bühne.'];
  if(!f.gotC) return ['Im Kerzenlicht siehst du einen kleinen Stuhl.','Schau dir den Kinderstuhl auf der Bühne an.'];
  if(ins<3) return ['Du hast alle drei Tasten.','Setz die Tasten in den Flügel ein.'];
  if(!f.fibel) return ['Wer Klavier lernt, hat ein Übungsbuch.','Schau in die Klavierbank.'];
  return ['Lottes Lied steht auf deinen Notenblättern 1 und 2.','Die Klavierfibel zeigt, welche Note zu welcher Farbe gehört. Spiel die acht Noten von Blatt 1 und dann Blatt 2.','Farben: Gelb, Hellblau, Dunkelblau, Hellblau – Gelb, Orange, Rot, Orange.']; },
 end:['Kapitel 3 geschafft','Die letzten Töne hängen noch in der Luft, da öffnet sich hinten auf der Bühne die schmale Tür. Dahinter führt eine steile Personaltreppe nach unten. Warme, feuchte Luft steigt herauf – es riecht nach Seife und Kohle.<br><br>Lotte hat mitgespielt. Und im Flügel lag <b>Notenblatt 3</b>: der Teil des Liedes, den nie jemand gehört hat.'],
 ov(f){ return ['',f.lit?`<defs><radialGradient id="cand3"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs><circle cx="746" cy="735" r="75" fill="url(#cand3)" class="flicker"/>`:'']; }
};

/* ================= KAPITEL 4: WÄSCHEREI UND KELLER ================= */
const LIFT_CODE=['1','2','8','5'];   // Druck 12, Temperatur 85 (laut Heizerbuch: erst Druck, dann Temperatur)
// Manometer: Nahbild 900×675, Zifferblätter bei (249|208) und (650|208)
function gauge(cx,cy,max,step,minor,val,unit){
 const ang=v=>(-135+270*v/max)*Math.PI/180, P=(v,r)=>[cx+r*Math.sin(ang(v)),cy-r*Math.cos(ang(v))];
 let t='';
 for(let v=0;v<=max+1e-6;v+=minor){ const major=Math.abs(v/step-Math.round(v/step))<1e-6, [x1,y1]=P(v,major?100:106), [x2,y2]=P(v,116);
  t+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke-width="${major?3.2:1.6}"/>`;
  if(major){ const [tx,ty]=P(v,80); t+=`<text x="${tx.toFixed(1)}" y="${(ty+8).toFixed(1)}" text-anchor="middle" stroke="none" fill="#2b1c10" font-family="Georgia,serif" font-size="22" font-weight="700">${v}</text>`; } }
 const [nx,ny]=P(val,104);
 return `<g stroke="#2b1c10" fill="none">${t}</g><text x="${cx}" y="${cy+58}" text-anchor="middle" fill="#5a3a20" font-family="Georgia,serif" font-size="22" font-style="italic">${unit}</text>
  <path d="M${cx} ${cy}L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="#8e1b12" stroke-width="5" stroke-linecap="round" style="transition:all 1.5s"/><circle cx="${cx}" cy="${cy}" r="11" fill="#3a2614"/>`;
}
function openGauges(){ const hot=S.f.fire;
 dialog('Die Anzeigen am Kessel',`<div style="position:relative">${img('manometer.jpg')}<svg viewBox="0 0 900 675" style="position:absolute;inset:0;width:100%;height:100%">${gauge(249,208,20,5,1,hot?12:0,'bar')}${gauge(650,208,120,30,5,hot?85:0,'°C')}</svg></div><p>${hot?'Der Kessel arbeitet. Links der <b>Druck</b>, rechts die <b>Temperatur</b>.':'Links der Druck, rechts die Temperatur. Beide Zeiger stehen auf null – der Kessel ist kalt.'}</p>`);
}
function openLogbook(){
 openPaperHTML('Das Heizerbuch','<i>Kesselbuch – Grand Hotel</i><br><br>29.10.1958 – Kessel gereinigt.<br>30.10.1958 – Mangel klemmt wieder. Muss geölt werden.<br><b>31.10.1958 – Neuer Code für den Wäscheaufzug: erst der Druck, dann die Temperatur. Bei vollem Feuer an den Anzeigen ablesen.</b><br><br>Darunter, in krakeliger Kinderschrift: <i>Lotte war hier!</i> und ein kleines Herz.');
}
function k4win(){ say('Das Gitter des Wäscheaufzugs gleitet zur Seite. Du kletterst hinein, die Kette rasselt – und es geht <b>nach oben</b>.'); sfx('door'); setTimeout(win,3200); }

const R4={
 title:'Die Wäscherei', chapter:'Kapitel 4', introImg:A('intro4.jpg'),
 img:A('keller_000000.jpg'),
 imgFor:f=>A(`keller_${f.line?1:0}${f.door?1:0}${f.pole?1:0}${f.shov?1:0}${f.fire?1:0}${f.mang?1:0}.jpg`),
 intro:['Die schmale Treppe führt hinab in den Keller. Warm ist es hier, feucht, und es riecht nach Seife.','Die Wäscherei des Hotels: ein kupferner Kessel, eine alte Mangel, Laken an einer Leine – als wäre der letzte Waschtag gestern gewesen.','Hinter dir fällt die Tür zur Treppe zu. Irgendwo zwischen den Laken kichert jemand.'],
 firstMsg:'Die Wäscherei. Ganz rechts an der Wand: ein kleiner Wäscheaufzug.',
 keep:['notenblatt1','notenblatt2','notenblatt3','fibel','streich'],
 combos:[
  {a:'streich',b:'zeitung',t:()=>{ take('zeitung'); take('streich'); give('fidibus'); return 'Du drehst die Zeitung zu einem festen Strang und zündest ihn mit dem letzten Streichholz an. Ein <b>Fidibus</b> – er brennt!'; }}
 ],
 comboNo:{'schaufel+zeitung':'Zeitung auf der Schaufel bringt nichts. Erst Kohle holen.','schaufelKohle+streich':'Kohle fängt nicht so einfach Feuer. Du brauchst etwas, das gut brennt.','fidibus+schaufelKohle':'Erst die Kohle in den Kessel – dann anzünden.'},
 cuts:[{r:[330,130,590,450],kind:'reveal slow',src:A('keller_lotte.jpg'),on:f=>f.ghost}],
 hot:[
  {id:'stange',r:[6,278,124,780],vis:()=>!S.f.pole,act(){ S.f.pole=1; give('waeschestange'); return 'Eine lange <b>Wäschestange</b> mit Haken. Du nimmst sie mit.'; }},
  {id:'kessel',r:[95,320,285,665],no:{schaufel:'Die Schaufel ist leer. Erst Kohle holen.',zeitung:'Die Zeitung allein brennt nicht von selbst.',streich:'Ein Streichholz in einen kalten Kessel voller Nichts? Erst Kohle, dann etwas zum Anzünden.',waeschestange:'Mit der Stange stocherst du in der leeren Feuerung. Da ist nichts.'},
   act(){ const f=S.f; if(f.fire) return 'Das Feuer prasselt, der Kessel summt. Oben zischt Dampf aus dem Ventil.'; if(f.coal) return 'Kohle liegt in der Feuerung. Jetzt fehlt nur noch etwas zum Anzünden.'; return 'Ein riesiger kupferner Kessel. Die Feuerung unten ist kalt und leer.'; },
   use:{schaufelKohle(){ S.f.coal=1; take('schaufelKohle'); sfx('slide'); return 'Du öffnest die Feuerklappe und schüttest die Kohle hinein. Die Schaufel stellst du in die Ecke.'; },
    fidibus(){ const f=S.f; if(!f.coal) return 'Der Fidibus brennt – aber in der leeren Feuerung hat das Feuer nichts, woran es sich festhalten kann. Erst Kohle!';
     f.fire=1; take('fidibus'); tone(70,2.4,'triangle',.07); sfx('door'); return 'Du hältst den brennenden Fidibus an die Kohle. Erst knistert es, dann <b>prasselt ein Feuer</b>! Der Kessel beginnt zu summen, oben zischt Dampf.'; }}},
  {id:'buch',r:[118,448,98,170],act(){ openLogbook(); return 'Ein abgegriffenes Heft hängt an einem Nagel am Kessel.'; }},
  {id:'manometer',r:[225,195,130,115],act(){ openGauges(); return S.f.fire?'Die Zeiger stehen nicht mehr auf null.':'Zwei runde Anzeigen über dem Kessel.'; }},
  {id:'schaufel',r:[352,632,118,355],vis:()=>!S.f.shov,act(){ S.f.shov=1; give('schaufel'); return 'Du nimmst die <b>Kohlenschaufel</b>.'; }},
  {id:'leine',r:[345,145,560,420],no:{schuppenschluessel:'An der Leine hängt nur Wäsche.'},
   act:()=>S.f.line?'Die Laken hängen jetzt tief. Sie riechen nach Seife – und ein ganz kleines bisschen nach Rosen.':'Eine Wäscheleine, hoch unter der Decke. Zwischen den Laken hängt eine dunkle <b>Arbeitsjacke</b>. Viel zu hoch zum Greifen.',
   use:{waeschestange(){ const f=S.f; if(f.line) return 'Die Leine hängt schon unten.'; f.line=1; give('schuppenschluessel'); sfx('slide'); f.ghost=1; giggle(); setTimeout(()=>{ S.f.ghost=0; render(); },3800);
     return 'Du hakst die Stange in die Leine und ziehst sie herunter. Die Jacke rutscht dir in die Arme – in der Tasche klimpert ein <b>rostiger Schlüssel</b>. Und hinter einem Laken … ein kleiner Schatten mit Haarschleife.'; }}},
  {id:'tuer',r:[592,455,215,390],no:{schaufel:'Die Tür ist noch zu.',waeschestange:'Die Tür ist abgeschlossen.'},
   act:()=>S.f.door?'Der Bootsschuppen: schwarzes Wasser, ein altes Ruderboot, Nebel – und ein Haufen <b>Kohle</b> auf den Planken.':'Eine alte Holztür mit Vorhängeschloss. Dahinter hörst du leise Wasser plätschern.',
   use:{schuppenschluessel(){ S.f.door=1; take('schuppenschluessel'); sfx('unlock'); return 'Das Schloss knirscht – dann springt es auf. Hinter der Tür: der <b>Bootsschuppen</b>. Nebel, schwarzes Seewasser, ein Ruderboot. Und auf den Planken ein Haufen <b>Kohle</b>.'; },
    schaufel(){ if(!S.f.door) return 'Die Tür ist noch zu.'; take('schaufel'); give('schaufelKohle'); sfx('slide'); return 'Du schaufelst die Schaufel voll mit <b>Kohle</b>.'; }}},
  {id:'aufzug',r:[915,172,158,505],no:{waeschestange:'Das Gitter rührt sich nicht – es ist abgeschlossen.'},
   act(){ const f=S.f; if(f.lift){ if(!f.nb4) return 'Das Gitter ist offen. Aber hier unten wartet noch etwas auf dich – Lotte lässt dich noch nicht gehen.'; return ''; }
    openLock({title:'Der Wäscheaufzug',vals:['0','1','2','3','4','5','6','7','8','9'],show:c=>`<span style="font:700 28px/1 Georgia,serif;color:#f1dfb6">${c}</span>`,code:LIFT_CODE,start:[0,0,0,0],
     ok(){ S.f.lift=1; render(); if(S.f.nb4) k4win(); else say(S.f.fire?'Klick – das Schloss ist offen! Aber bevor du einsteigst: Die Mangel rattert – als wollte dir jemand noch etwas zeigen.':'Klick – das Schloss ist offen! Aber hinter den Laken kichert es leise. Hier unten wartet noch etwas auf dich.'); }});
    return 'Ein kleiner Wäscheaufzug mit Scherengitter – gerade groß genug für einen Menschen. Am Gitter: ein Schloss mit <b>vier Zahlenrädern</b>.'; }},
  {id:'mangel',r:[558,665,522,585],act(){ const f=S.f; if(f.mang) return 'Die Mangel steht still. Das Laken liegt ordentlich gefaltet auf dem Brett.';
    if(!f.fire) return 'Eine große Dampfmangel. Zwischen den Walzen klemmt ein Laken. Ohne Dampf bewegt sich hier nichts.';
    f.mang=1; f.nb4=1; give('notenblatt4'); sfx('slide'); tone(90,1.8,'sawtooth',.03);
    if(f.lift) setTimeout(k4win,2600);
    return 'Mit Dampf drehen sich die Walzen! Das Laken gleitet heraus und faltet sich – und darin steckt, glatt gebügelt: <b>Notenblatt 4</b>.'; }},
  {id:'korb',r:[0,1112,325,336],act(){ const f=S.f; if(f.paper) return 'Nur noch alte Zeitungen. Eine reicht.'; f.paper=1; give('zeitung'); return 'Im Wäschekorb liegt ein Stapel alter Zeitungen. Du nimmst eine mit.'; }},
  {id:'gully',r:[378,1068,115,50],act:()=>'Ein Abfluss im Boden. Von tief unten gluckert Seewasser.'}
 ],
 hint(){ const f=S.f;
  if(!f.line&&!f.pole) return ['Die Jacke an der Leine hängt viel zu hoch.','In der Ecke links lehnt eine lange Stange mit Haken.'];
  if(!f.line) return ['Mit dem Haken kommst du an die Leine.','Benutze die Wäschestange an der Wäscheleine.'];
  if(!f.door) return ['Ein rostiger Schlüssel …','Schließ damit die Holztür hinten auf.'];
  if(!f.coal&&!f.shov) return ['Im Bootsschuppen liegt Kohle. Womit holst du sie?','Nimm die Schaufel, die am Kessel lehnt.'];
  if(!f.coal&&!has('schaufelKohle')) return ['Die Schaufel ist bereit.','Benutze die Schaufel an der offenen Schuppentür.'];
  if(!f.coal) return ['Eine Schaufel voll Kohle.','Schütte die Kohle in den Kessel.'];
  if(!f.fire&&!has('fidibus')&&!f.paper) return ['Kohle brennt nicht von allein. Du brauchst etwas zum Anzünden.','Im Wäschekorb liegen alte Zeitungen.'];
  if(!f.fire&&!has('fidibus')) return ['Zeitung und Streichhölzer …','Kombiniere die Zeitung mit den Streichhölzern.'];
  if(!f.fire) return ['Das Papier brennt – schnell!','Halte den Fidibus in den Kessel.'];
  if(!f.mang) return ['Der Kessel macht Dampf. Was hier läuft mit Dampf?','Schau dir die Mangel an.'];
  return ['Der Wäscheaufzug hat ein Zahlenschloss.','Lies das Heizerbuch am Kessel. Dann schau auf die Anzeigen.','Druck 12, Temperatur 85: Der Code ist 1 – 2 – 8 – 5.']; },
 end:['Kapitel 4 geschafft','Der Wäscheaufzug rattert nach oben, Stockwerk um Stockwerk. Früher fuhr er die frische Wäsche aufs Dach, zum Trocknen im Wind.<br><br>Dann hält er. Kalte Nachtluft, Nebel – und irgendwo über dir glimmt schwach ein rotes Schild.'],
 ov(f){ return ['',f.fire?`<defs><radialGradient id="fire4"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient></defs><circle cx="230" cy="840" r="190" fill="url(#fire4)" class="flicker"/>`:'']; }
};

/* ================= KAPITEL 5: DIE DACHTERRASSE ================= */
const BLINK={H:2,O:5,T:1,E:4,L:3};                    // so oft blinkt jeder Buchstabe
const PIANINO_CODE=['T','H','L','E','O'];             // sortiert nach Blinkzahl (Lottes Zeichnung)
const FINALE=[...SONG[3],...SONG[4],...SONG[5]];
// Leuchtbuchstaben im Turmblick (900×675): Position der Einzel-Ebenen turm_X.png
const TURM={H:[298,216,105,130],O:[378,215,101,131],T:[453,216,99,130],E:[530,216,97,130],L:[603,216,100,132]};
function openTower(){ const f=S.f;
 const L=Object.entries(TURM).map(([k,[x,y,w,h]])=>`<img class="tl tl${k}" src="${A('turm_'+k+'.png')}" alt="" style="position:absolute;left:${x/9}%;top:${y/6.75}%;width:${w/9}%;opacity:${f.lit?1:0};transition:opacity .12s">`).join('');
 const sheet=!f.nb5?`<button class="tNb" aria-label="" style="position:absolute;left:62%;top:66%;width:13%;height:17%;background:url(${A('notenblatt.png')}) center/contain no-repeat;border:0;transform:rotate(-14deg);filter:drop-shadow(0 3px 3px #000a)"></button>`:'';
 const body=dialog('Auf dem Wasserturm',`<div class="tw" style="position:relative">${img('turmblick.jpg')}${L}${sheet}</div><p class="tTxt">${f.lit?'Über dem Nebel siehst du das Schild ganz klar. Die Buchstaben leuchten – aber einer nach dem anderen <b>blinkt</b>. Schau genau hin.':'Hier oben bist du über dem Nebel. Vor dir ragt das Leuchtschild heraus – dunkel.'}</p>`);
 const b=body.querySelector('.tNb'); if(b) b.onclick=()=>{ S.f.nb5=1; give('notenblatt5'); b.remove(); sfx('pick'); body.querySelector('.tTxt').innerHTML=tr('Am Geländer hatte sich ein Blatt verfangen: <b>Notenblatt 5</b> – das letzte!'); render(); };
 if(!f.lit) return;
 // Ablauf: jeder Buchstabe geht der Reihe nach N-mal kurz aus, dann lange Pause
 const seq=[]; for(const k of 'HOTEL'){ for(let i=0;i<BLINK[k];i++){ seq.push([k,0],[k,1]); } seq.push(['',1],['',1],['',1]); } for(let i=0;i<5;i++) seq.push(['',1]);
 let step=0; const tw=body.querySelector('.tw');
 const timer=setInterval(()=>{ if(!document.body.contains(tw)||!tw.isConnected||!tw.closest('.modal.on')){ clearInterval(timer); return; }
  const [k,on]=seq[step%seq.length]; if(k){ tw.querySelector('.tl'+k).style.opacity=on; if(!on) tone(1800,.03,'square',.01); } step++; },330);
}
const PIANINO={melody:FINALE,done:()=>S.f.fin,onWin:()=>finale(),prelude:{notes:MELODY,text:'Bevor du eine Taste berührst, senken sich die Tasten wie von selbst: <b>Lotte spielt den Anfang</b>. Dann hört sie auf – und wartet auf dich.'}};
function finale(){ const f=S.f; f.fin=1;
 [...MELODY,...FINALE].forEach((k,i)=>{ pianoTone(k,i*.38,.09); pianoTone(Math.max(0,k-2),i*.38,.045); });
 closeDialog(); sfx('chime'); render();
 say('Zum ersten Mal klingt Lottes Lied <b>ganz</b> – bis zum letzten Ton. Neben dir sitzt ein Mädchen mit roter Schleife auf der Klavierbank und spielt mit. Sie lacht.');
 setTimeout(win,9000);
}

const R5={
 title:'Die Dachterrasse', chapter:'Kapitel 5', introImg:A('intro5.jpg'),
 img:A('dach_0000.jpg'),
 imgFor:f=>A(`dach_${f.box?1:0}${f.lit?1:0}${f.ladder?1:0}${f.pia?1:0}.jpg`),
 intro:['Der Wäscheaufzug hält ganz oben. Du stehst auf dem Dach des Hotels – mitten im Nebel.','Ein Musikpavillon voller Rosen, ein alter Wasserturm, ein riesiges Leuchtschild. Im Pavillon steht ein kleines Klavier, ein Pianino.','Lottes Lied hat fünf Teile. Vier davon hast du. Hier oben, irgendwo, muss das Ende sein.'],
 firstMsg:'Das Dach. Hier wollte Lotte ihr Lied zu Ende spielen.',
 keep:['waeschestange','notenblatt1','notenblatt2','notenblatt3','notenblatt4','fibel'],
 combos:[],
 comboNo:{'waeschestange+zange':'Damit baust du nichts Sinnvolles.','fibel+notenblatt5':'Leg sie nebeneinander – die Fibel verrät, welche Farbe zu welcher Note gehört.'},
 cuts:[],
 hot:[
  {id:'pavillon',r:[0,20,440,560],act(){ const f=S.f; if(f.z5) return 'Ein Musikpavillon aus weißem Eisen, umrankt von Rosen. Die Lampe darin brennt – wer hat sie angezündet?';
    f.z5=1; give('zeichnung5'); return 'Ein Musikpavillon aus weißem Eisen. An einer der Säulen steckt eine <b>Kinderzeichnung</b>. Lottes letzte.'; }},
  {id:'pianino',r:[86,580,220,225],no:{zange:'Das Schloss ist aus Messing – mit der Zange machst du nur das Pianino kaputt.',waeschestange:'Mit Gewalt geht hier nichts.'},
   act(){ const f=S.f;
    if(f.pia){ if(!f.fin) openKeys('Das Pianino',PIANINO,'Jetzt du: Spiel weiter, wo Lotte aufgehört hat. Nach zwölf Tönen hörst du, ob es stimmt.','');  return f.fin?'Das Pianino ist still. Das Lied ist zu Ende gespielt.':'Das Pianino ist offen.'; }
    openLock({title:'Das Pianino',vals:['H','O','T','E','L'],show:c=>`<span style="font:700 30px/1 Georgia,serif;color:#f1dfb6">${c}</span>`,code:PIANINO_CODE,start:[0,0,0,0,0],
     ok(){ S.f.pia=1; sfx('unlock'); say('Das Schloss klickt auf. Du klappst den Tastendeckel hoch – auf den Tasten kleben dieselben bunten Punkte wie unten im Ballsaal.'); render(); }});
    return 'Ein kleines Pianino. Der Tastendeckel ist zu – mit einem Schloss aus <b>fünf Buchstabenrädchen</b>: H, O, T, E, L.'; }},
  {id:'schild',r:[445,430,400,190],act:()=>S.f.lit?'Das Schild leuchtet rot. Einzelne Buchstaben flackern – aber von hier unten, durch den Nebel, kannst du nicht erkennen, welche.':'Ein riesiges Leuchtschild: <b>HOTEL</b>. Hunderte Glühbirnen – alle dunkel.'},
  {id:'turm',r:[860,60,226,770],no:{zange:'Hier gibt es keinen Draht.'},
   act(){ const f=S.f; if(!f.ladder) return 'Ein hoher Wasserturm aus Holz. Die eiserne Leiter ist <b>hochgeklappt</b> – die unterste Sprosse hängt weit über deinem Kopf.';
    openTower(); return 'Du kletterst die Leiter hinauf, Sprosse für Sprosse – bis über den Nebel.'; },
   use:{waeschestange(){ const f=S.f; if(f.ladder) return 'Die Leiter ist schon unten.'; f.ladder=1; take('waeschestange'); sfx('slide'); return 'Du hakst die Wäschestange in die unterste Sprosse und ziehst. Mit lautem Rasseln gleitet die <b>Leiter</b> herunter.'; }}},
  {id:'kasten',r:[140,870,235,260],no:{waeschestange:'Der Draht ist zu fest gewickelt. Du brauchst etwas zum Durchknipsen.'},
   act(){ const f=S.f; if(f.lit) return 'Der Hebel steht oben. Im Kasten summt es leise.';
    if(!f.box) return 'Ein Schaltkasten. Die Tür ist mit dickem <b>Draht</b> zugebunden – ganz fest, viele Male herumgewickelt.';
    f.lit=1; sfx('door'); tone(60,1.4,'sawtooth',.03); return 'Du drückst den schweren Hebel nach oben. Es knackt und summt – und hinter dir flammt <b>das Leuchtschild</b> auf, rot im Nebel.'; },
   use:{zange(){ const f=S.f; if(f.box) return 'Der Draht ist schon durch.'; f.box=1; take('zange'); sfx('click'); return 'Knips – knips – knips. Der Draht fällt ab, die Tür des Schaltkastens schwingt auf. Jetzt noch der <b>Hebel</b>.'; }}},
  {id:'kiste',r:[722,1005,350,320],act(){ const f=S.f; if(f.tool) return 'Schraubenschlüssel, eine Dose, ein Lappen. Nichts mehr, was du brauchst.'; f.tool=1; give('zange'); return 'Eine rostige Werkzeugkiste. Zwischen Schraubenschlüsseln liegt eine <b>Zange</b> mit roten Griffen.'; }},
  {id:'mond',r:[660,40,120,110],act:()=>'Der Vollmond. Er scheint durch den Nebel wie durch Milchglas.'}
 ],
 hint(){ const f=S.f;
  if(!f.box&&!f.tool) return ['Der Schaltkasten ist mit Draht zugebunden.','In der Werkzeugkiste rechts findest du etwas zum Durchknipsen.'];
  if(!f.box) return ['Eine Zange …','Knips damit den Draht am Schaltkasten durch.'];
  if(!f.lit) return ['Der Schaltkasten ist offen.','Tippe noch einmal auf den Schaltkasten und leg den Hebel um.'];
  if(!f.ladder) return ['Von hier unten siehst du das Schild nur durch den Nebel.','Die Leiter am Wasserturm ist hochgeklappt. Die Wäschestange hat einen Haken.'];
  if(!f.nb5) return ['Die Leiter ist unten.','Klettere auf den Wasserturm. Am Geländer hängt etwas.'];
  if(!f.z5) return ['Im Pavillon steckt etwas an einer Säule.','Tippe auf den Pavillon.'];
  if(!f.pia) return ['Das Pianino hat ein Buchstabenschloss.','Lottes Zeichnung: Ins erste Kästchen gehört der Buchstabe, der einmal blinkt, ins zweite der, der zweimal blinkt … Zähl es oben auf dem Wasserturm nach.','T blinkt 1×, H 2×, L 3×, E 4×, O 5×. Der Code ist T – H – L – E – O.'];
  return ['Lotte hat den Anfang gespielt. Jetzt du.','Spiel die Noten von Blatt 3, 4 und 5 – die Fibel verrät die Farben.','Gelb, Hellblau, Dunkelblau, Rosa – Lila, Dunkelblau, Hellblau, Gelb – Orange, Gelb, Orange, Rot.']; },
 end:['Das Ende','Mit dem letzten Ton reißt der Nebel auf. Über dem See geht die Sonne auf, rosa und golden, und das Wasser liegt ganz still.<br><br>Lotte steht im Pavillon und winkt dir zu. Sie lächelt – und wird mit jedem Sonnenstrahl ein bisschen durchsichtiger, bis nur noch das Licht da ist.<br><br>Im Pianino liegt ein altes Foto: zwei Mädchen vor dem Hotel, Hand in Hand. Auf der Rückseite steht in Kinderschrift: <i>Lotte und Grete, Sommer 1958.</i><br><br>Grete. So hieß deine Großmutter.<br><br><img src="'+A('foto.webp')+'" alt="" style="display:block;width:62%;max-width:240px;margin:10px auto;transform:rotate(-3deg);box-shadow:0 6px 16px #000a">'],
 soon:'Ende. Danke fürs Spielen!', endImg:A('finale.jpg'), last:true,
 ov(f){ return ['',f.lit?`<defs><radialGradient id="neon5"><stop offset="0" stop-color="#ff3b2e" stop-opacity=".22"/><stop offset="1" stop-color="#ff3b2e" stop-opacity="0"/></radialGradient></defs><ellipse cx="645" cy="500" rx="260" ry="150" fill="url(#neon5)" class="flicker"/>`:'']; }
};

return {
 id:'hotel-am-nebelsee',
 title:'Das Hotel am Nebelsee',
 genre:'Grusel',
 tagline:'Ein verlassenes Hotel im Nebel. Ein Zimmerschlüssel mit deinem Namen. Und ein kleines Mädchen, das seit 1958 auf dich wartet.',
 cover:A('cover.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1,R2,R3,R4,R5],
 firstMsg:'Tippe auf Dinge im Raum, um sie zu untersuchen.'
};
}
