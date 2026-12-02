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
function sheetHTML(n){
 const y0=330, st=13;                     // unterste Linie, halber Linienabstand
 const lines=[0,1,2,3,4].map(k=>`<path d="M70 ${y0-k*26}H700"/>`).join('');
 const notes=SONG[n].map((p,k)=>{ const x=230+k*125, y=y0+26-p*st;
   const ledger=p===0?`<path d="M${x-22} ${y}h44" stroke-width="2.6"/>`:'';
   return `${ledger}<ellipse cx="${x}" cy="${y}" rx="13" ry="9.5" transform="rotate(-22 ${x} ${y})" fill="#2a1c12" stroke="none"/><path d="M${x+11.5} ${y-3}V${y-78}" stroke-width="3"/>`; }).join('');
 return `<div style="position:relative;max-width:360px;margin:0 auto 10px">${img('noten_blatt.webp')}<svg viewBox="0 0 760 546" style="position:absolute;inset:0;width:100%;height:100%"><g stroke="#3b2a1c" stroke-width="2.2" fill="none" opacity=".85">${lines}</g><g stroke="#2a1c12" fill="none" stroke-linecap="round">${notes}<path d="M700 200v156M692 200v156" stroke-width="2.4" opacity=".8"/></g><text x="96" y="150" font-family="Comic Sans MS,cursive" font-size="64" fill="#8a2a1e" opacity=".85">${n}</text><circle cx="114" cy="130" r="40" fill="none" stroke="#8a2a1e" stroke-width="3" opacity=".6"/></svg></div>`;
}

/* ================= GEGENSTÄNDE ================= */
const ITEMS={
 zeichnungL:{n:'Halbe Zeichnung',i:'zeichnung_l.png',paper:['Eine halbe Zeichnung',img('zeichnung_l.webp','max-width:230px;margin:0 auto 10px')+'Eine Kinderzeichnung in Wachsmalkreide, mitten durchgerissen. Ein Schlüsselbrett – vier Haken sind rot durchgestrichen. Ein Pfeil führt nach rechts … und endet am Riss.']},
 zeichnungR:{n:'Andere Hälfte',i:'zeichnung_r.png',paper:['Die andere Hälfte',img('zeichnung_r.webp','max-width:230px;margin:0 auto 10px')+'Ein Pfeil, der am Riss beginnt und auf eine Schublade zeigt. Darunter zwei Uhren. Oben lächelt dich ein Mädchen mit roter Haarschleife an.']},
 zeichnung:{n:'Lottes Zeichnung',i:'zeichnung.png',paper:['Lottes Zeichnung',img('zeichnung.webp','margin:0 auto 10px')+'Jetzt ergibt es ein Bild: Die durchgestrichenen Haken am Schlüsselbrett führen zur Schublade. Und unter dem Pfeil stehen vier Uhren in einer Reihe – jede zeigt eine spätere Zeit als die davor.']},
 sicherung:{n:'Sicherung',i:'sicherung.png',d:'Eine alte Schraubsicherung aus Porzellan. Der rote Punkt zeigt: Sie ist heil.'},
 uhrschluessel:{n:'Uhrschlüssel',i:'uhrschluessel.png',d:'Ein kleiner Messingschlüssel mit Flügelgriff. So einer gehört zu einer großen Uhr.'},
 liftschluessel:{n:'Liftschlüssel',i:'liftschluessel.png',d:'Ein schwerer Messingschlüssel mit Vierkant und roter Quaste. Für das Bedienpult eines Aufzugs.'},
 notenblatt1:{n:'Notenblatt 1',i:'notenblatt.png',paper:['Notenblatt 1',sheetHTML(1)+'Ein Notenblatt, mit Bleistift von Kinderhand beschrieben. Vier Noten – und oben in der Ecke eine große, rote <b>1</b>.']}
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
 soon:'Kapitel 2: Zimmer 13 – bald verfügbar',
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

return {
 id:'hotel-am-nebelsee',
 title:'Das Hotel am Nebelsee',
 genre:'Grusel',
 tagline:'Ein verlassenes Hotel im Nebel. Ein Zimmerschlüssel mit deinem Namen. Und ein kleines Mädchen, das seit 1958 auf dich wartet.',
 cover:A('lobby.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1],
 firstMsg:'Tippe auf Dinge im Raum, um sie zu untersuchen.'
};
}
