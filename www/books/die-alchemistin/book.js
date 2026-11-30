// Die Alchemistin von Prag – Buch 4 (Fantasy)
// Konzept und Rätselketten: docs/buecher/04-die-alchemistin.md
export default function dieAlchemistin(api){
const {tr,tf,lang,S,give,take,has,say,sfx,tone,render,win,openLock,openSafe,openPaper,openPaperHTML,flash,cutStyle,room,dialog,closeDialog}=api;
const A=name=>'books/die-alchemistin/img/'+name;
const W=1086, H=1448;

/* ================= PLANETEN-SYMBOLE (sprachneutral, als SVG) ================= */
const PL={
 sonne:'<circle cx="20" cy="20" r="13"/><circle cx="20" cy="20" r="2.6" fill="currentColor"/>',
 mond:'<path d="M24 5.5a14.5 14.5 0 1 0 0 29 11.5 11.5 0 1 1 0-29z"/>',
 merkur:'<circle cx="20" cy="19" r="7"/><path d="M13 5q7 7.5 14 0M20 26v11M14.5 32h11"/>',
 venus:'<circle cx="20" cy="14" r="9"/><path d="M20 23v14M14 31h12"/>',
 mars:'<circle cx="16" cy="24" r="9"/><path d="M22.5 17.5 33 7M24.5 7H33v8.5"/>',
 jupiter:'<path d="M9 13q3-8 9-5 5 4-6 18h22M27 9v28"/>',
 saturn:'<path d="M15 4v28M10 9h10M15 21q5-7 10-3 3 4-2 9-3 4 2 8"/>'
};
const sym=(p,sz='1.15em',col='currentColor')=>`<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" style="vertical-align:-.22em" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${PL[p]}</svg>`;
const flames=n=>`<span style="color:#c2410c;white-space:nowrap">${'<svg viewBox="0 0 20 28" width=".8em" height="1.1em" style="vertical-align:-.2em"><path d="M10 2q8 9 6 17a6.5 6.5 0 0 1-12 0q-1-5 3-9 0 4 3 5-2-6 0-13z" fill="currentColor"/></svg>'.repeat(n)}</span>`;

/* ================= PAPIERE ================= */
// Zutaten-Bildchen für den Rezeptzettel
const ZUT={
 1:'<svg viewBox="0 0 40 40" width="34" height="34"><path d="M20 4q12 14 12 22a12 12 0 0 1-24 0q0-8 12-22z" fill="#1f9d55" stroke="#0b4d2a" stroke-width="2"/><path d="M14 26q0 5 5 6" stroke="#b9f5cf" stroke-width="2" fill="none"/></svg>',
 2:'<svg viewBox="0 0 40 40" width="34" height="34"><circle cx="20" cy="20" r="12" fill="#e59a1f" stroke="#7a4708" stroke-width="2"/><circle cx="15.5" cy="15.5" r="3.5" fill="#ffe3a6"/></svg>',
 3:'<svg viewBox="0 0 40 40" width="34" height="34"><path d="M20 4l4.2 10.6L35 16l-8.6 7 2.8 11L20 28l-9.2 6 2.8-11L5 16l10.8-1.4z" fill="#f4e7a1" stroke="#8a6d12" stroke-width="2"/></svg>',
 4:'<svg viewBox="0 0 40 40" width="34" height="34"><path d="M20 6q11 13 11 21a11 11 0 0 1-22 0q0-8 11-21z" fill="#5b8fd6" stroke="#1d3d6b" stroke-width="2"/><path d="M23 19a6 6 0 1 0 0 11 4.6 4.6 0 1 1 0-11z" fill="#f5f0c8"/></svg>',
 5:'<svg viewBox="0 0 40 40" width="34" height="34"><path d="M8 34Q14 14 33 5q-3 18-21 25" fill="#26213a" stroke="#0e0b18" stroke-width="2"/><path d="M8 34 28 11" stroke="#8c86a6" stroke-width="1.5"/></svg>'
};
// Flammen-Stufe je Zutat (wird in Kapitel 4 gebraucht)
const HITZE={1:2,2:4,3:5,4:1,5:3};
const REZEPT_MIX=['merkur','merkur','venus'];
function rezeptHTML(){
 const row=(n,mid)=>`<tr><td style="padding:5px 6px;font:700 17px Georgia,serif;color:#4a2a10">${['','I','II','III','IV','V'][n]}</td><td style="padding:5px 4px">${ZUT[n]}</td><td style="padding:5px 4px;color:#3b2410;white-space:nowrap">${mid}</td><td style="padding:5px 4px;text-align:right">${flames(HITZE[n])}</td></tr>`;
 return `<div style="position:relative;border-radius:6px;overflow:hidden;background:#d9b77e url(${A('pergament.jpg')}) center/cover;padding:18px 14px 16px;color:#3b2410;font-style:normal">
 <div style="font:700 22px/1.2 Georgia,serif;text-align:center;letter-spacing:.04em;color:#4a2a10">Wachstrank</div>
 <div style="text-align:center;font-size:13px;opacity:.8;margin:2px 0 8px">gegen den Schrumpftrank</div>
 <table style="width:100%;border-collapse:collapse">
 ${row(1,REZEPT_MIX.map(p=>sym(p,'22px','#3b2410')).join(''))}
 ${row(2,'')}${row(3,'')}${row(4,'')}${row(5,'')}
 </table>
 <div style="margin-top:10px;font-size:14px;line-height:1.4">Jedes Zeichen bei I: ein Fingerhut voll aus der passenden Flasche.<br>Die Flämmchen: so heiß muss das Feuer sein, wenn die Zutat in den Trank kommt.</div>
 <div style="text-align:right;margin-top:6px;font:italic 15px Georgia,serif">– L.</div></div>`;
}
// Notenstreifen des Wiegenlieds (Kapitel 1–4 je ein Streifen, Kapitel 5 setzt sie zusammen)
const LIED=['mond','venus','sonne','saturn','merkur'];
function streifenHTML(n){
 return `<div style="font-style:normal">${LIED.slice(0,n).map(p=>`<div style="position:relative;margin:0 auto 6px;max-width:420px"><img src="${A('notenstreifen.webp')}" alt="" style="width:100%;display:block"><div style="position:absolute;left:44%;top:33%;width:12%;height:34%;display:flex;align-items:center;justify-content:center;color:#3b1d0c">${sym(p,'100%','#3b1d0c')}</div></div>`).join('')}
 <p>${n<5?n+' von 5 Streifen eines Notenblatts. Ludmilas Siegel ist darauf. Statt Noten steht auf jedem Streifen nur ein Zeichen.':''}</p></div>`;
}

/* ================= GEGENSTÄNDE ================= */
const ITEMS={
 rezept:{n:'Ludmilas Rezeptzettel',i:'rezept.png',paper:['Ludmilas Rezeptzettel',rezeptHTML()]},
 fingerhut:{n:'Fingerhut',i:'fingerhut.png',d:'Ludmilas silberner Fingerhut. Für dich ist er Eimer, Helm und Messbecher zugleich.'},
 nadel:{n:'Nähnadel',i:'nadel.png',d:'Eine Nähnadel, so lang wie ein Speer. Fest und ein bisschen biegsam – ein guter Hebel.'},
 nadelfaden:{n:'Nadel mit Faden',i:'nadelfaden.png',d:'Die Nadel, eingefädelt mit dem Faden der Garnrolle. Der Faden rollt sich ab, so lang du willst.'},
 flaeschchen:{n:'Leeres Fläschchen',i:'flaeschchen.png',d:'Ein Probierfläschchen mit Korken. Für dich ist es so groß wie eine Kanne – aber du kannst es gerade noch tragen.'},
 tinktur:{n:'Smaragdtinktur',i:'tinktur.png',d:'Die erste Zutat für den Wachstrank. Sie leuchtet grün wie eine kleine Laterne.'},
 noten1:{n:'Notenstreifen (1/5)',i:'noten.png',paper:['Ein Notenstreifen',streifenHTML(1)]},
 noten2:{n:'Notenstreifen (2/5)',i:'noten.png',paper:['Zwei Notenstreifen',streifenHTML(2)]},
 zahnstocher:{n:'Zahnstocher',i:'zahnstocher.png',d:'Ein Zahnstocher aus dem Mäusezaun. Für dich ein langer, spitzer Stab.'},
 mandel:{n:'Zuckermandel',i:'mandel.png',d:'Eine Zuckermandel, groß wie ein Kürbis und herrlich süß. Für eine Maus ein Schatz.'},
 karte:{n:'Gangkarte',i:'karte.png',paper:['Pípas Gangkarte',null]},
 knopf:{n:'Silberknopf',i:'knopf.png',d:'Ein Silberknopf mit Ranken am Rand. Er glänzt wie ein kleiner Mond.'},
 noten3:{n:'Notenstreifen (3/5)',i:'noten.png',paper:['Drei Notenstreifen',streifenHTML(3)]},
 muenze:{n:'Kupfermünze',i:'muenze.png',d:'Eine alte Kupfermünze mit einer Krone. Für dich so groß wie ein Wagenrad – und sie glänzt.'},
 linse:{n:'Okular-Linse',i:'linse.png',d:'Eine geschliffene Glaslinse in einem Messingring. Sie gehört ins Fernrohr.'},
 sternenstaub:{n:'Sternenstaub',i:'sternenstaub.png',d:'Die dritte Zutat für den Wachstrank: Staub von einem Stern, der vom Himmel gefallen ist. Er funkelt bei jeder Bewegung.'},
 brief:{n:'Ludmilas Brief',i:'brief.png',paper:['Ludmilas Brief','Jakub,<br><br>wenn du das liest, ist etwas schiefgegangen.<br><br>Der <b>Golem</b> ist erwacht. Er sammelt unter der Stadt alles, was ihm wertvoll scheint – Glocken, Kerzenleuchter, Kinderspielzeug. Ich habe einen Schrumpftrank gebraut, um durch den Spalt am Brunnen in der <b>Goldmachergasse</b> zu ihm hinunterzuschlüpfen.<br><br>Wütend ist er nicht. Nur einsam. Sein <b>Wiegenlied</b> beruhigt ihn. Ich habe das Notenblatt zerrissen und die Stücke versteckt, damit kein Fremder es findet. Eines liegt bei diesem Brief.<br><br>Korvin kennt den Weg.<br><br><i>– L.</i>']},
 noten4:{n:'Notenstreifen (4/5)',i:'noten.png',paper:['Vier Notenstreifen',streifenHTML(4)]},
 feder:{n:'Korvins Feder',i:'feder.png',d:'Die fünfte Zutat: eine Rabenfeder, freiwillig geschenkt. Sie schimmert blau und violett.'},
 holzspan:{n:'Holzspan',i:'holzspan.png',d:'Ein trockener, gekringelter Holzspan. Brennt bestimmt wie Zunder.'},
 wasser:{n:'Mitternachtswasser',i:'wasser.png',d:'Dein Fingerhut, randvoll mit Brunnenwasser, um Mitternacht geschöpft. Darin spiegelt sich der Mond. Die vierte Zutat.'},
 wachstrank:{n:'Wachstrank',i:'wachstrank.png',d:'Der Wachstrank! Er leuchtet golden und funkelt wie ein Sternenhimmel.'},
 trankrest:{n:'Rest Wachstrank',i:'wachstrank.png',d:'Ein Rest Wachstrank in der Phiole. Genug für einen einzigen Schluck – für jemanden, der so klein ist, wie du es warst.'},
 streifen5:{n:'Notenstreifen (5/5)',i:'noten.png',paper:['Der letzte Notenstreifen',null]},
 zunder:{n:'Zunderkästchen',i:'zunder.png',d:'Ludmilas Zunderkästchen mit Feuerstahl und Feuerstein. Ein paar Schläge, und es brennt.'},
 kloeppel:{n:'Glockenklöppel',i:'kloeppel.png',d:'Der Klöppel aus der alten Glocke. Schwer, aus Bronze – damit bringt man Metall zum Klingen.'},
 wiegenlied:{n:'Das Wiegenlied',i:'wiegenlied.png',paper:['Das Wiegenlied des Golems',null]},
 bernstein:{n:'Bernsteinperle',i:'bernstein.png',d:'Die zweite Zutat für den Wachstrank. In der Perle steckt eine winzige Mücke, seit tausend Jahren.'}
};

/* ================= KAPITEL 5: DIE KATAKOMBEN DES GOLEMS ================= */
// Relief: Planet über Metall (Prozent in relief.jpg)
const RELIEF=['sonne','mond','merkur','venus','mars','jupiter','saturn'];
const RELIEF_X=[11.9,24.7,37.3,50.2,62.8,75.5,88.4];
// Klangschalen von links nach rechts: Eisen, Zinn, Gold, Blei, Silber, Kupfer, Quecksilber
const SCHALEN=['mars','jupiter','sonne','saturn','mond','venus','merkur'];
const SCHALE_X=[9,22.8,36.4,50,63.5,77.2,90.9];
const TON={sonne:392,mond:440,merkur:587,venus:494,mars:330,jupiter:294,saturn:262};
const STREIFEN_Y=[15.9,33.5,49.7,67.3,83.9];
ITEMS.streifen5.paper[1]=`<div style="position:relative;margin:0 auto;max-width:420px"><img src="${A('notenstreifen.webp')}" alt="" style="width:100%;display:block"><div style="position:absolute;left:44%;top:33%;width:12%;height:34%;display:flex;align-items:center;justify-content:center">${sym('merkur','100%','#3b1d0c')}</div></div><p>Der fünfte Streifen, aus Ludmilas Tasche. Er passt genau an die anderen vier.</p>`;
ITEMS.wiegenlied.paper[1]=`<div style="position:relative;max-width:340px;margin:0 auto"><img src="${A('notenblatt.webp')}" alt="" style="width:100%;display:block">${LIED.map((p,k)=>`<div style="position:absolute;left:43%;top:${STREIFEN_Y[k]-4.5}%;width:14%;height:9%;display:flex;align-items:center;justify-content:center">${sym(p,'100%','#3b1d0c')}</div>`).join('')}</div><p>Fünf Streifen, ein Notenblatt. Von oben nach unten: das Wiegenlied des Golems. Statt Noten – Zeichen.</p>`;
function openRelief(){
 dialog('Das Steinrelief',`<div style="position:relative;border-radius:10px;overflow:hidden"><img src="${A('relief.jpg')}" alt="" style="width:100%;display:block">
  ${RELIEF.map((p,k)=>`<div style="position:absolute;left:${RELIEF_X[k]-4.6}%;top:27.8%;width:9.2%;height:10.4%;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 1px 1px #fff6) drop-shadow(0 -1px 1px #0008)">${sym(p,'100%','#3a2210')}</div>`).join('')}</div>
  <p>Unter dem Bild der Stadt, in den Stein gehauen: sieben Zeichen. Unter jedem eine runde Scheibe aus Metall.</p>`);
}
let liedLock=0;
function openSchalen(){
 const f=S.f, mit=has('kloeppel');
 let gespielt=[];
 const body=dialog('Die Klangschalen',`<p class="small" style="margin-top:0">${mit?'Schlag die Schalen mit dem Klöppel an. Nach dem fünften Ton zeigt sich, ob der Golem sein Lied erkennt.':'Sieben Schalen aus verschiedenen Metallen. Mit bloßen Fingern klingen sie kaum.'}</p>
  <div class="alSch" style="position:relative;border-radius:10px;overflow:hidden"><img src="${A('schalen.jpg')}" alt="" style="width:100%;display:block">
  ${SCHALEN.map((p,k)=>`<button class="alSb" data-k="${k}" aria-label="${k+1}" style="position:absolute;left:${SCHALE_X[k]-6.5}%;top:41%;width:13%;height:17%;background:none;border:0;border-radius:50%;cursor:pointer;transition:box-shadow .3s"></button>`).join('')}</div>
  <div class="alTn" style="display:flex;gap:8px;justify-content:center;margin:10px 0 2px">${[0,1,2,3,4].map(()=>'<span style="width:14px;height:14px;border-radius:50%;border:2px solid #c9a86a;display:inline-block"></span>').join('')}</div>
  <p class="alMsg small" style="min-height:2.6em;text-align:center"></p>`,'Zurück');
 const msg=body.querySelector('.alMsg'), dots=[...body.querySelectorAll('.alTn span')];
 const show=()=>dots.forEach((d,k)=>d.style.background=k<gespielt.length?'#c9a86a':'none');
 body.querySelector('.alSch').addEventListener('click',e=>{ const b=e.target.closest('.alSb'); if(!b) return; const p=SCHALEN[+b.dataset.k];
  if(!mit){ tone(TON[p],.25,'sine',.05); msg.textContent=tr('Ein leises Pling. Viel zu leise – du brauchst etwas zum Anschlagen.'); return; }
  if(S.f.schlaf){ tone(TON[p],1.6,'sine',.12); msg.textContent=tr('Ein sanfter Ton. Der Golem schläft tief.'); return; }
  if(Date.now()<liedLock){ msg.textContent=tr('Der Golem grollt noch. Warte, bis er sich beruhigt hat.'); return; }
  tone(TON[p],1.8,'sine',.14); tone(TON[p]*2,1.2,'sine',.03);
  b.style.boxShadow='0 0 24px 6px #ffd98a88'; setTimeout(()=>b.style.boxShadow='none',500);
  gespielt.push(p); show(); msg.textContent='';
  if(gespielt.length<5) return;
  const ok=gespielt.join()===LIED.join();
  setTimeout(()=>{
   if(ok){ S.f.schlaf=1; sfx('chime'); msg.innerHTML=tr('Die Augen des Golems werden matt. Er seufzt, tief wie ein Erdbeben – und schläft ein.'); render();
    setTimeout(()=>{ closeDialog(); say('Der Golem schläft. Seine riesige Hand liegt still neben dem Glas.'); },2000); return; }
   sfx('door'); liedLock=Date.now()+5000; gespielt=[]; show(); flash();
   msg.innerHTML=tr('Der Golem hebt den Kopf. Seine Augen glühen heller, ein tiefes Grollen rollt durch das Gewölbe. <i>Das war nicht sein Lied.</i>');
  },700);
 });
}
const korvin5=()=>{ const f=S.f;
 if(!f.licht) return 'Durch das Gitter hoch oben fällt ein Schatten. Korvin! „Krah! Im Dunkeln siehst du nicht, was zählt – mach Licht, bevor dir alles fehlt!“';
 if(!f.schlaf) return '„Krah! Sein Lied macht ihn müd, das ist bekannt – gespielt auf dem Metall, das zu jedem Stern gehört, nicht aus der Hand!“';
 return '„Krah! Er schläft! Jetzt schnell, du Held – hol die Meisterin zurück in die Welt!“';
};
const R5={
 title:'Die Katakomben des Golems', chapter:'Kapitel 5', img:A('kata_d.jpg'), imgFor:f=>A(f.licht?'kata.jpg':'kata_d.jpg'), introImg:A('intro5.jpg'), keep:['trankrest','noten4'],
 soon:'Ende. Danke fürs Spielen!', endImg:A('finale.jpg'), last:true,
 intro:['Unter dem Brunnen führt eine Treppe hinab, glitschig und kalt. Stufe um Stufe steigst du hinunter.','Das Grollen wird lauter. Dann stehst du in einem Gewölbe – und dort sitzt er.','Der Golem. Groß wie ein Haus, aus Lehm und Rissen. Seine Augen glimmen im Dunkeln. Neben ihm ein Berg aus Schätzen: Glocken, Leuchter, Spielzeug.','Und ganz oben, in einem Einmachglas: eine winzige Gestalt im Umhang. Meisterin Ludmila.'],
 firstMsg:'Die Katakomben. Es ist fast dunkel. Der Golem beobachtet dich.',
 comboNo:{'kloeppel+trankrest':'Vorsicht mit der Phiole!','trankrest+zunder':'Den Trank anzünden? Lieber nicht.','noten4+wiegenlied':'Das Notenblatt ist schon vollständig.'},
 combos:[
  {a:'noten4',b:'streifen5',t:()=>{ take('noten4'); take('streifen5'); give('wiegenlied'); sfx('pick'); return 'Du legst die fünf Streifen aneinander. Die Risse passen genau: <b>Das Wiegenlied</b> des Golems! Tippe es zweimal an, um es zu lesen.'; }}
 ],
 cuts:[],
 hot:[
  {id:'golem',r:[150,270,520,680],act:()=>S.f.schlaf?'Der Golem schläft tief und fest. Er atmet langsam, wie ein Berg, der träumt.':S.f.licht?'Der Golem. Seine Augen folgen dir. Er ist nicht wütend – eher wachsam. Wie ein Kind, das seine Schätze hütet.':'Zwei glühende Augen im Dunkeln. Ein Atmen, tief wie ein Brunnen.',
   no:{trankrest:'Dem Golem den Trank geben? Ein Riese, der noch größer wird – lieber nicht!',kloeppel:'Den Golem anschlagen? Er hebt warnend die Hand. Lieber nicht.',wiegenlied:'Der Golem kann nicht lesen. Man muss es ihm vorspielen.',zunder:'Funken vor dem Gesicht des Golems? Er grollt. Schnell weg damit.'}},
  {id:'gitter',r:[700,0,240,90],act:korvin5},
  {id:'fackel',r:[0,0,145,400],act:()=>S.f.licht?'Die Fackel brennt hell und wirft tanzende Schatten an die Wände.':'Eine Fackel in einer eisernen Halterung. Sie ist nicht angezündet.',
   use:{zunder(){ if(S.f.licht) return 'Die Fackel brennt schon.'; S.f.licht=1; sfx('unlock'); flash(); return 'Ratsch – ratsch – Funken springen. Die Fackel fängt Feuer! Warmes Licht flutet das Gewölbe. Jetzt siehst du alles: das Relief an der Wand, die <b>sieben Schalen</b> auf dem Sims, die alte Glocke.'; }},
   no:{trankrest:'Die Fackel braucht Feuer, keinen Trank.',kloeppel:'Mit dem Klöppel gegen die Fackel? Davon wird sie nicht hell.'}},
  {id:'relief',r:[125,160,185,305],act(){ if(!S.f.licht) return 'An der Wand ist etwas in den Stein gehauen. Zu dunkel, um es zu erkennen.'; openRelief(); return 'Das Steinrelief.'; }},
  {id:'schalen',r:[560,280,526,80],act(){ if(!S.f.licht) return 'Auf einem Sims stehen Schalen. Im Dunkeln kannst du nicht einmal zählen, wie viele.'; openSchalen(); return 'Die Klangschalen.'; },
   use:{kloeppel(){ if(!S.f.licht) return 'Im Dunkeln triffst du nichts.'; openSchalen(); return 'Die Klangschalen.'; }},
   no:{wiegenlied:'Das Lied muss man spielen, nicht vorzeigen.'}},
  {id:'glas',r:[860,450,170,215],act:()=>S.f.schlaf?'Ludmila im Glas! Sie klopft gegen die Scheibe und zeigt auf deine Phiole. Der Deckel ist mit rotem Wachs versiegelt.':S.f.licht?'Im Glas sitzt Ludmila, winzig klein. Sie legt einen Finger an die Lippen und deutet auf den Golem. Seine Hand liegt direkt neben dem Glas.':'Oben auf dem Schatzberg glänzt ein Glas. Darin bewegt sich etwas.',
   use:{trankrest(){ if(!S.f.schlaf){ sfx('door'); return 'Kaum streckst du die Hand aus, glühen die Augen des Golems auf. Ein tiefes Grollen. Du weichst zurück. Er muss erst schlafen.'; }
     S.f.frei5=1; take('trankrest'); sfx('chime'); setTimeout(()=>{ flash(); render(); },1400); setTimeout(win,3600);
     return 'Ganz leise nimmst du das Glas vom Schatzberg und hältst den Deckel an die Fackel. Das Wachs schmilzt, der Deckel springt auf. Ludmila klettert auf deine Hand – und trinkt den letzten Schluck Wachstrank …'; }},
   no:{kloeppel:'Das Glas zerschlagen? Ludmila sitzt darin!',zunder:'Das Wachs mit ein paar Funken schmelzen? Dafür brauchst du eine richtige Flamme.'}},
  {id:'schatz',r:[580,620,280,330],act:()=>'Kerzenleuchter, ein Schaukelpferd, Münzen, eine Glocke, ein Zinnsoldat. Alles, was der Golem für wertvoll hält.'},
  {id:'schatz2',r:[930,670,156,250],act:()=>'Truhen und Leuchter. Der Golem hat wirklich alles gesammelt, was glänzt.'},
  {id:'tasche',r:[10,1045,320,290],act(){ if(!S.f.tasche){ S.f.tasche=1; give('zunder'); give('streifen5'); sfx('pick'); return 'Ludmilas Tasche! Darin: ein <b>Zunderkästchen</b> und ein Papierstreifen mit ihrem Siegel – der <b>fünfte Notenstreifen</b>.'; } return 'Ludmilas Ledertasche. Jetzt leer.'; }},
  {id:'kloeppel',r:[790,1200,170,248],vis:()=>!S.f.kloeppel,act(){ if(!S.f.licht) return 'Unter der umgekippten Glocke ist es stockfinster. Da tastest du nicht blind herum.'; S.f.kloeppel=1; give('kloeppel'); sfx('pick'); return 'Im Fackelschein siehst du ihn: den <b>Klöppel</b> der alten Glocke. Du ziehst ihn heraus.'; }},
  {id:'glocke',r:[650,920,436,280],act:()=>'Eine alte Bronzeglocke mit einem Riss. Sie liegt auf der Seite.'+(S.f.kloeppel?'':S.f.licht?' Darin hängt noch der <b>Klöppel</b>.':'')},
  {id:'treppe',r:[0,700,140,330],act:()=>'Die Treppe hinauf zum Brunnen. Ohne Ludmila gehst du nicht zurück.'}
 ],
 hint(){ const f=S.f;
  if(!f.tasche) return ['Auf der Treppe liegt etwas, das Ludmila gehört.','Tippe auf die Ledertasche unten links.'];
  if(!f.licht) return ['Es ist zu dunkel. Was in Ludmilas Tasche kann Feuer machen?','Benutze das Zunderkästchen an der Fackel.'];
  if(!has('wiegenlied')) return ['Du hast fünf Notenstreifen. Gehören sie zusammen?','Kombiniere den Notenstreifen (4/5) mit dem fünften Streifen.'];
  if(!f.kloeppel) return ['Die Schalen brauchen etwas zum Anschlagen.','In der alten Glocke hängt etwas.','Tippe auf den Klöppel in der umgekippten Glocke unten rechts.'];
  if(!f.schlaf) return ['Das Wiegenlied besteht aus fünf Planetenzeichen. Die Schalen zeigen keine Zeichen, nur Metalle.','Das Relief an der Wand verrät, welches Metall zu welchem Planeten gehört. Spiel das Lied in der Reihenfolge des Notenblatts.','Silber, Kupfer, Gold, Blei, Quecksilber – die 5., 6., 3., 4. und 7. Schale von links.'];
  return ['Der Golem schläft. Jetzt zu Ludmila!','Benutze den Rest Wachstrank am Glas.']; },
 end:['Das Ende','Ludmila wächst, bis sie wieder vor dir steht, groß, streng und mit Tränen in den Augen. „Du dummer, mutiger Junge“, sagt sie und drückt dich an sich.<br><br>Gemeinsam singt ihr dem Golem sein Lied, wieder und wieder, und führt ihn schlafwandelnd durch die Gänge hinaus zur Moldau. Als die Sonne aufgeht, legt er sich an die Karlsbrücke und rührt sich nicht mehr: ein Stein unter Steinen, mit Moos und Blumen. Er hütet jetzt die ganze Stadt.<br><br>Korvin landet auf deiner Schulter. „Krah! Ende gut, alles gut – und Jakub hat jetzt Alchemistenmut!“'],
 ov(f){ return [`
  ${f.schlaf?`<image href="${A('p_schlaf.webp')}" x="395" y="345" width="120" height="55"/>`:''}
  ${f.kloeppel?`<image href="${A('p_kloeppel.webp')}" x="780" y="1200" width="200" height="248"/>`:''}
  ${(!f.licht&&!f.schlaf)?`<g class="flicker"><ellipse cx="425" cy="378" rx="18" ry="6" fill="#ffb02e" opacity=".35"/><ellipse cx="474" cy="368" rx="16" ry="6" fill="#ffb02e" opacity=".35"/></g>`:''}
  ${f.frei5?`<ellipse cx="944" cy="560" rx="110" ry="130" fill="#fff4cc" opacity=".55"/>`:''}`,
  `<defs><radialGradient id="alFk" cx="70" cy="80" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffb35a" stop-opacity=".28"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient></defs>
  ${f.licht?`<rect width="${W}" height="${H}" fill="url(#alFk)" class="flicker"/>`:''}`]; }
};

/* ================= KAPITEL 4: DIE GOLDMACHERGASSE ================= */
// Häuser: Hauszeichen, Fenster (Raumkoordinaten) und welche davon leuchten
const HAEUSER=[
 {z:'venus',sign:[265,630],box:[165,385,150,170],fen:[[188,403,25,47],[227,418,22,44],[262,433,20,44],[185,468,25,49],[223,482,24,45],[260,495,20,43]],an:[0,2,3,4]},
 {z:'saturn',sign:[377,664],box:[310,478,125,140],fen:[[335,492,18,36],[363,502,18,36],[391,512,16,35],[333,543,19,37],[362,552,18,36],[389,561,17,36]],an:[1,5]},
 {z:'merkur',sign:[473,688],box:[425,522,100,122],fen:[[445,537,15,30],[469,543,15,30],[492,550,14,30],[443,580,16,32],[468,588,15,30],[490,595,15,30]],an:[0,1,2,4,5]}
];
const KAEFIG_CODE=['5','4','2'];
// Schloss-Skins der Engine mischen Symbole per Multiply ins Bild – für helle Symbole hier abschalten
if(!document.getElementById('alCss')){ const st=document.createElement('style'); st.id='alCss'; st.textContent='.lsSym:has(.alAst){mix-blend-mode:normal;opacity:1}'; document.head.appendChild(st); }
const fensterSVG=h=>h.fen.map(([x,y,w,hh],k)=>h.an.includes(k)?`<rect x="${x+1}" y="${y+1}" width="${w-2}" height="${hh-2}" fill="#ffb347" opacity=".55" filter="url(#alWin)"/><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${hh-4}" fill="url(#alKz)"/><path d="M${x+w/2} ${y+2}v${hh-4}M${x+2} ${y+hh*.45}h${w-4}" stroke="#4a2a12" stroke-width="1.2" opacity=".8"/>`:'').join('');
const schildSVG=h=>`<g transform="translate(${h.sign[0]-13} ${h.sign[1]-13}) scale(.65)" fill="none" stroke="#2a170b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${PL[h.z].replace('fill="currentColor"','fill="#2a170b"')}</g>`;
const WINF='<filter id="alWin" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3"/></filter><radialGradient id="alKz" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffc05a"/><stop offset="1" stop-color="#b8601c"/></radialGradient>';
function openHaus(k){
 const h=HAEUSER[k], [x,y,w,hh]=h.box;
 dialog('Ein Nachbarhaus',`<svg viewBox="${x} ${y} ${w} ${hh}" style="width:100%;max-width:320px;max-height:42vh;display:block;margin:0 auto;border-radius:10px"><defs>${WINF}</defs><image href="${A('gasse.jpg')}" width="${W}" height="${H}"/>${fensterSVG(h)}${schildSVG(h)}</svg>
  <p style="display:flex;align-items:center;gap:10px;justify-content:center"><svg viewBox="${h.sign[0]-30} ${h.sign[1]-22} 60 44" style="width:84px;border-radius:6px"><image href="${A('gasse.jpg')}" width="${W}" height="${H}"/>${schildSVG(h)}</svg><span>Das Schild über der Tür.</span></p><p>Du legst den Kopf in den Nacken. In manchen Fenstern brennen Kerzen.</p>`);
}
function zettel4(){
 const k=z=>`<div style="text-align:center">${sym(z,'38px','#3b2410')}<br><svg viewBox="0 0 24 34" width="22" height="30"><path d="M12 2q5 6 1 11-3 3-1 0-4 2-3-4z" fill="#e8882a"/><rect x="7" y="14" width="10" height="18" rx="2" fill="#efe4cf" stroke="#3b2410" stroke-width="1.5"/></svg><div style="font:700 20px Georgia,serif">?</div></div>`;
 openPaperHTML('Ein Zettel an der Werkstatttür',`Mein Käfigschloss? Die drei Zahlen vergesse ich nie. Ich zähle einfach die Kerzen in den Fenstern meiner Nachbarn – immer in dieser Reihenfolge:<div style="display:flex;justify-content:space-around;margin:12px 0;font-style:normal">${['merkur','venus','saturn'].map(k).join('')}</div><i>– Der Glasbläser</i>`);
}
const GLUT=['#3a1a14','#c0281c','#f07c1e','#f7d23c','#f6f2e6','#5aa9ff'];
function tafel4(){
 openPaperHTML('Die Glutfarben-Tafel',`<div style="background:#2f3134;border-radius:8px;padding:12px;font-style:normal">${[1,2,3,4,5].map(n=>`<div style="display:flex;align-items:center;gap:12px;margin:6px 0"><span style="flex:0 0 120px;text-align:right">${flames(n).replace('#c2410c','#f1ede4')}</span><span style="flex:1;height:22px;border-radius:11px;background:${GLUT[n]};box-shadow:0 0 10px ${GLUT[n]}"></span></div>`).join('')}</div><p>Mit Kreide an die Tafel gemalt: Wie viele Flämmchen – welche Farbe hat die Glut.</p>`);
}
const ZUT_ITEM={1:'tinktur',2:'bernstein',3:'sternenstaub',4:'wasser',5:'feder'};
let brauLock=0;
function openOfen(){
 const f=S.f;
 let rein=[]; // [zutat, hitze]
 const body=dialog('Der Glasofen',`<div class="alOfen" style="position:relative;border-radius:10px;overflow:hidden"><img src="${A('ofen.jpg')}" alt="" style="width:100%;display:block">
  <div class="alGlut" style="position:absolute;left:50.2%;top:45.9%;width:20.7%;height:18.3%;border-radius:45% 45% 6% 6%;mix-blend-mode:screen;transition:background .5s,box-shadow .5s"></div>
  <div class="alPhi" style="position:absolute;left:61%;top:27%;width:6%;height:8%;border-radius:50%;transition:background .6s,box-shadow .6s"></div>
  <button class="alBalg" aria-label="Blasebalg" style="position:absolute;left:2%;top:46%;width:46%;height:34%;background:none;border:0;cursor:pointer"></button>
  <button class="alKlappe" aria-label="Klappe" style="position:absolute;left:79%;top:39%;width:16%;height:16%;background:none;border:0;cursor:pointer"></button></div>
  <p class="small" style="margin:8px 0 4px;text-align:center">Auf den Blasebalg springen: heißer. Die Klappe rechts öffnen: kühler. Zutaten unten antippen: in die Phiole.</p>
  <div class="alZut" style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap"></div>
  <p class="alMsg small" style="min-height:2.6em;text-align:center"></p>`,'Zurück');
 const glut=body.querySelector('.alGlut'), phi=body.querySelector('.alPhi'), zut=body.querySelector('.alZut'), msg=body.querySelector('.alMsg');
 const show=()=>{ const g=f.hitze||0; glut.style.background=`radial-gradient(ellipse at 50% 85%,${GLUT[g]} 0%,${GLUT[g]}aa 35%,transparent 75%)`; glut.style.boxShadow=g?`0 0 40px 10px ${GLUT[g]}66`:'none';
  phi.style.background=rein.length?'#d9a441aa':'transparent'; phi.style.boxShadow=rein.length?'0 0 12px #f7c75a':'none';
  zut.innerHTML=[1,2,3,4,5].filter(n=>has(ZUT_ITEM[n])&&!rein.some(r=>r[0]===n)).map(n=>`<button class="alZb" data-n="${n}" aria-label="${n}" style="width:52px;height:52px;border-radius:10px;border:1px solid #c9a86a;background:#1b140c;padding:4px;cursor:pointer"><img src="${A(ITEMS[ZUT_ITEM[n]].i)}" alt="" style="width:100%;height:100%"></button>`).join(''); };
 show();
 if(!f.holz){ msg.innerHTML=tr('Die Glut ist fast erloschen. Ohne neues Brennholz wird hier nichts heiß.'); }
 body.querySelector('.alOfen').addEventListener('click',e=>{
  if(e.target.closest('.alBalg')){ if(!f.holz){ msg.textContent=tr('Du springst auf den Blasebalg. Pfff – Asche wirbelt auf. Ohne Brennholz gibt es kein Feuer.'); sfx('no'); return; }
   if((f.hitze||1)>=5){ msg.textContent=tr('Heißer geht es nicht. Die Glut ist schon blau.'); return; } f.hitze=(f.hitze||1)+1; sfx('slide'); msg.textContent=tr('Du springst auf den Blasebalg. Fauch! Die Glut wird heißer.'); show(); render(); return; }
  if(e.target.closest('.alKlappe')){ if(!f.holz) return; if((f.hitze||1)<=1){ msg.textContent=tr('Kühler geht es nicht, sonst geht das Feuer aus.'); return; } f.hitze--; sfx('click'); msg.textContent=tr('Du ziehst an der Klappe. Kalte Luft strömt hinein, die Glut wird kühler.'); show(); render(); }
 });
 zut.addEventListener('click',e=>{ const b=e.target.closest('.alZb'); if(!b) return;
  if(!f.holz){ msg.textContent=tr('In eine kalte Phiole? Erst muss das Feuer brennen.'); return; }
  if(Date.now()<brauLock){ msg.textContent=tr('Die Phiole ist noch zu heiß. Warte einen Moment.'); return; }
  const n=+b.dataset.n; rein.push([n,f.hitze||1]); sfx('pick'); show();
  if(rein.length<5){ msg.textContent=tr('Du wirfst die Zutat in die Phiole. Es zischt leise.'); return; }
  const ok=rein.every(([z,hz],k)=>z===k+1&&hz===HITZE[z]);
  msg.textContent=tr('Die fünfte Zutat … der Trank brodelt …');
  setTimeout(()=>{
   if(ok){ f.trank=1; take('tinktur'); take('bernstein'); take('sternenstaub'); take('wasser'); take('feder'); give('wachstrank'); phi.style.background='#ffcf4a'; phi.style.boxShadow='0 0 30px 10px #ffd86a'; sfx('chime');
    msg.innerHTML=tr('Gold! Der Trank leuchtet golden und funkelt wie ein Sternenhimmel: der <b>Wachstrank</b>!'); render();
    setTimeout(()=>{ closeDialog(); trinken(); },1800); return; }
   sfx('no'); brauLock=Date.now()+5000; phi.style.background='#6b665c'; rein=[];
   msg.innerHTML=tr('Der Trank wird grau und fällt zischend in sich zusammen. <i>Das stimmte nicht.</i> Zum Glück sinken deine Zutaten unversehrt zu Boden – du fischst sie wieder heraus.');
   setTimeout(show,2500);
  },900);
 });
}
function trinken(){
 say('Du hebst die Phiole an die Lippen und trinkst einen großen Schluck. Es kribbelt in den Zehen … in den Knien … im Bauch …');
 setTimeout(()=>{ take('wachstrank'); give('trankrest'); take('noten3'); give('noten4'); S.f.gross=1; sfx('door'); flash(); render(); },1600);
 setTimeout(win,4200);
}
const korvin4=()=>{ const f=S.f;
 if(!f.frei) return 'Korvin sitzt im Vogelkäfig und rüttelt am Gitter. „Krah! Eine Murmel glänzte so schön – zack, war die Tür zu!“ Dann leiser: „Die Nachbarn halten den Code für dich bereit: Zähl ihre Kerzen in der Dunkelheit!“';
 if(!has('wasser')&&!f.trank) return 'Korvin sitzt auf der Laterne. „Krah! Mitternachtswasser, frisch vom Brunnen – ich heb dich hinauf, dann wird’s gelingen!“';
 return '„Krah! Das Rezept sagt, wie heiß es sein muss – die Tafel an der Wand, welche Farbe das ist.“';
};
const R4={
 title:'Die Goldmachergasse', chapter:'Kapitel 4', img:A('gasse.jpg'), introImg:A('intro4.jpg'), keep:['rezept','tinktur','fingerhut','bernstein','sternenstaub','noten3'],
 soon:'',
 intro:['Korvin gleitet über die Dächer von Prag hinunter in eine schmale Gasse. Er setzt dich auf dem nassen Pflaster ab.','Die Goldmachergasse. Hier wohnen Glasbläser und Goldschmiede in winzigen, bunten Häusern. Von der Burg schlägt es Mitternacht.','Aus der Werkstatt des Glasbläsers glimmt Licht. Darin steht ein Ofen – genau richtig, um einen Trank zu brauen.','Doch kaum hast du dich umgedreht, schnappt etwas zu. Korvin krächzt empört.'],
 firstMsg:'Die Goldmachergasse. Wo ist Korvin?',
 comboNo:{'feder+tinktur':'Gemischt wird im Ofen, nicht in der Hand.','bernstein+sternenstaub':'Zwei Zutaten – gemischt wird im Ofen, nach Rezept.','fingerhut+holzspan':'Der Holzspan passt in den Fingerhut. Brennen tut er da aber nicht.','holzspan+tinktur':'Die Tinktur leuchtet, aber sie brennt nicht. Der Span bleibt kalt.'},
 combos:[], cuts:[],
 hot:[
  {id:'himmel',r:[150,0,450,200],act:()=>'Der Vollmond über der Prager Burg. Von irgendwo schlägt eine Glocke zwölf.'},
  {id:'haus1',r:[175,390,125,300],act(){ openHaus(0); return 'Ein ockergelbes Häuschen.'; }},
  {id:'haus2',r:[318,478,105,225],act(){ openHaus(1); return 'Ein blaues Häuschen.'; }},
  {id:'haus3',r:[428,525,40,185],act(){ openHaus(2); return 'Ein rosa Häuschen.'; }},
  {id:'loewe',r:[0,90,160,330],act:()=>'Ein bronzener Löwenkopf. Aus seinem Maul plätschert Wasser in das Brunnenbecken.'},
  {id:'brunnen',r:[0,420,225,690],act:()=>S.f.frei?(has('wasser')||S.f.trank?'Der Brunnen plätschert. Im Wasser spiegelt sich der Mond.':'Der Brunnenrand ist hoch wie eine Mauer. Korvin hockt schon bereit: Er würde dich hinaufheben.'):'Der Brunnenrand ist für dich hoch wie eine Mauer. Glatt, nass, kein Halt. Da kommst du allein nicht hinauf.',
   use:{fingerhut(){ if(!S.f.frei) return 'Du hältst den Fingerhut hoch. Er reicht nicht annähernd bis zum Wasser. Der Rand ist viel zu hoch.'; take('fingerhut'); give('wasser'); sfx('slide'); return 'Korvin packt dich vorsichtig mit den Krallen und setzt dich auf den Brunnenrand. Du tauchst den Fingerhut ins Wasser: <b>Mitternachtswasser</b>, und der Mond schwimmt darin.'; }},
   no:{tinktur:'Grünes Licht im Brunnen. Hübsch. Aber du brauchst Wasser, nicht Licht.'}},
  {id:'laterne',r:[470,270,110,680],act:()=>'Eine Straßenlaterne. Für dich so hoch wie ein Kirchturm.'},
  {id:'korvinL',r:[455,145,130,125],vis:()=>S.f.frei,act:korvin4},
  {id:'kaefig',r:[800,30,190,360],vis:()=>!S.f.frei,act(){ openLock({title:'Das Käfigschloss',skin:{img:A('kaefigschloss.jpg'),slots:[[30.9,54,12,12],[44.4,54,12,12],[57.4,54,12,12]]},vals:['0','1','2','3','4','5','6','7','8','9'],show:c=>`<span class="alAst" style="font:700 clamp(22px,7vw,30px)/1 Georgia,serif;color:#f3cf6b;text-shadow:0 0 4px #000">${c}</span>`,code:KAEFIG_CODE,start:[0,0,0],ok(){ S.f.frei=1; give('feder'); sfx('chime'); say('Klack! Die Käfigtür springt auf. Korvin flattert heraus und landet auf der Laterne. Dann zupft er sich eine Feder aus der Brust und lässt sie dir vor die Füße segeln. „Krah! Freiwillig geschenkt, so steht’s im Rezept – die fünfte Zutat, damit es klappt!“'); render(); }}); return korvin4(); },
   no:{fingerhut:'Du klopfst mit dem Fingerhut gegen das Gitter. Korvin klopft genervt zurück.',tinktur:'Im grünen Licht: ein Schloss mit drei Zahlenrädchen.',holzspan:'Mit einem Holzspan bekommst du kein Schloss auf.'}},
  {id:'tafel',r:[935,345,151,320],act(){ tafel4(); return 'Eine Schiefertafel neben der Tür.'; }},
  {id:'fenster',r:[630,190,170,320],act:()=>'Im Werkstattfenster glühen bunte Glasflaschen im Feuerschein.'},
  {id:'ofen',r:[735,685,195,265],act(){ openOfen(); return S.f.holz?'Der Glasofen.':'Du schlüpfst durch den Türspalt. Drinnen steht ein Glasofen – die Glut ist fast erloschen.'; },
   use:{holzspan(){ if(S.f.holz) return 'Das Feuer brennt schon.'; S.f.holz=1; S.f.hitze=1; take('holzspan'); sfx('unlock'); return 'Du schleppst den Holzspan durch den Türspalt und schiebst ihn in die Glut. Er fängt sofort Feuer – die Glut glüht wieder <b>dunkelrot</b>.'; },
        tinktur(){ openOfen(); return 'Der Glasofen.'; }},
   no:{fingerhut:'Wasser in den Ofen? Dann ist die Glut ganz aus.',wasser:'Wasser in den Ofen? Dann ist die Glut ganz aus. Das Wasser gehört in die Phiole.',feder:'Die Feder gehört in die Phiole, nicht ins Feuer.'}},
  {id:'ofen2',r:[868,440,62,245],act(){ openOfen(); return S.f.holz?'Der Glasofen.':'Du schlüpfst durch den Türspalt. Drinnen steht ein Glasofen – die Glut ist fast erloschen.'; },
   use:{holzspan(){ if(S.f.holz) return 'Das Feuer brennt schon.'; S.f.holz=1; S.f.hitze=1; take('holzspan'); sfx('unlock'); return 'Du schleppst den Holzspan durch den Türspalt und schiebst ihn in die Glut. Er fängt sofort Feuer – die Glut glüht wieder <b>dunkelrot</b>.'; },
        tinktur(){ openOfen(); return 'Der Glasofen.'; }},
   no:{fingerhut:'Wasser in den Ofen? Dann ist die Glut ganz aus.',wasser:'Wasser in den Ofen? Dann ist die Glut ganz aus. Das Wasser gehört in die Phiole.',feder:'Die Feder gehört in die Phiole, nicht ins Feuer.'}},
  {id:'zettel',r:[785,515,75,165],act(){ zettel4(); return 'Ein Zettel an der Werkstatttür.'; }},
  {id:'spaene',r:[790,850,296,220],act(){ if(!S.f.span){ S.f.span=1; give('holzspan'); return 'Du ziehst einen langen, gekringelten <b>Holzspan</b> aus dem Haufen. Für dich ist er so groß wie ein Baumstamm.'; } return 'Holzspäne. Einer reicht für den Ofen.'; }},
  {id:'pflaster',r:[230,1100,856,348],act:()=>'Nasses Kopfsteinpflaster. Jeder Stein ist für dich so groß wie ein Felsbrocken.'}
 ],
 hint(){ const f=S.f;
  if(!f.frei) return ['Korvin sitzt im Käfig. Das Schloss will drei Zahlen. Was steht auf dem Zettel an der Werkstatttür?','Der Zettel nennt drei Hauszeichen. Tippe die drei Häuser an und zähle, in wie vielen Fenstern eine Kerze brennt.',`Haus ${sym('merkur')} (rosa): 5, Haus ${sym('venus')} (gelb): 4, Haus ${sym('saturn')} (blau): 2. Der Code ist 5 4 2.`];
  if(!has('wasser')) return ['Die vierte Zutat ist Wasser mit einem Mond darin.','Der Brunnen ist zu hoch – aber Korvin ist jetzt frei.','Benutze den Fingerhut am Brunnen.'];
  if(!f.holz) return f.span?['Der Ofen ist fast aus.','Benutze den Holzspan am Ofen (Werkstatttür).']:['Der Ofen in der Werkstatt ist fast aus. Du brauchst Brennholz.','Vor der Werkstatt liegt ein Haufen Holzspäne.','Nimm einen Holzspan und benutze ihn am Ofen.'];
  return ['Alle Zutaten sind da. Das Rezept sagt die Reihenfolge und wie viele Flämmchen.','Die Tafel neben der Tür zeigt, welche Glutfarbe zu wie vielen Flämmchen gehört. Mit dem Blasebalg wird es heißer, mit der Klappe kühler.','I bei Orange, II bei Weiß, III bei Blau, IV bei Dunkelrot, V bei Gelb.']; },
 end:['Kapitel 4 geschafft','Es kribbelt, es zieht, es knackt – und dann stehst du wieder groß in der Gasse. Die Laterne reicht dir nur noch bis zur Schulter. Der Brunnen ist ein Brunnen, kein Berg.<br><br>Korvin landet auf deiner Schulter und legt dir einen <b>vierten Notenstreifen</b> in die Hand. „Krah! Lag im Käfig, bei der Murmel – Ludmila hat ihn verloren, beim Gemurmel.“<br><br>In der Phiole ist noch ein Rest Wachstrank. Und unter dem Brunnen, tief in der Erde, <b>grollt es</b>.'],
 ov(f){ return [`<defs>${WINF}</defs>
  ${f.frei?`<image href="${A('p_kaefig.webp')}" x="790" y="25" width="220" height="370"/><image href="${A('p_korvin.webp')}" x="440" y="140" width="150" height="150"/>`:''}
  ${f.span?`<image href="${A('p_spaene.webp')}" x="780" y="840" width="306" height="235"/>`:''}
  ${HAEUSER.map(h=>fensterSVG(h)+schildSVG(h)).join('')}
  <rect x="799" y="532" width="48" height="128" fill="none"/><g opacity=".75" transform="translate(800 545) scale(.5)">${['merkur','venus','saturn'].map((z,k)=>`<g transform="translate(${k*30} 0) scale(.7)" fill="none" stroke="#3b2410" stroke-width="3.4">${PL[z].replace('fill="currentColor"','fill="#3b2410"')}</g>`).join('')}</g>
  <g opacity=".85">${[1,2,3,4,5].map(n=>`<rect x="1000" y="${400+n*40}" width="58" height="16" rx="8" fill="${GLUT[n]}"/><g fill="#f1ede4">${[...Array(n)].map((_,k)=>`<circle cx="${960+ (k%3)*11}" cy="${404+n*40+Math.floor(k/3)*9}" r="3.5"/>`).join('')}</g>`).join('')}</g>
  ${f.holz?`<rect x="893" y="460" width="24" height="480" fill="${GLUT[f.hitze||1]}" opacity=".35" class="flicker"/>`:''}`,
  `<defs><radialGradient id="alLt4" cx="515" cy="310" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".3"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
  <radialGradient id="alGr" cx="543" cy="724" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe6a0" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#alLt4)" class="flicker"/>
  ${f.gross?`<rect width="${W}" height="${H}" fill="url(#alGr)" opacity=".7"/>`:''}`]; }
};

/* ================= KAPITEL 3: DIE STERNWARTE ================= */
const PLANETEN=['sonne','mond','merkur','venus','mars','jupiter','saturn'];
const ASTRO_CODE=['mars','saturn','jupiter'];
// Symbole im Deckengemälde (decke.jpg, Prozent): neben jedem Medaillon
const DECKE_POS={sonne:[49.8,29],mond:[79.5,37.5],saturn:[23.9,37.5],jupiter:[14,63.8],merkur:[83,63.8],mars:[34.3,85],venus:[65.4,85]};
function openDecke(){
 dialog('Das Deckengemälde',`<div style="position:relative;border-radius:10px;overflow:hidden"><img src="${A('decke.jpg')}" alt="" style="width:100%;display:block">
  ${PLANETEN.map(p=>{ const [x,y]=DECKE_POS[p]; return `<div style="position:absolute;left:${x-3.6}%;top:${y-3.6}%;width:7.2%;height:7.2%;filter:drop-shadow(0 0 3px #000) drop-shadow(0 0 2px #000)">${sym(p,'100%','#f3cf6b')}</div>`; }).join('')}</div>
  <p>Im Mondlicht leuchtet das alte Deckengemälde: sieben Himmelskörper in goldenen Rahmen, jeder mit seinem Zeichen.</p>`);
}
// Fernrohr: drei Planeten nebeneinander (gemalt als SVG, passend zum Deckengemälde)
function himmelSVG(){
 return `<svg viewBox="0 0 100 100" style="position:absolute;inset:0;width:100%;height:100%">
  <defs><radialGradient id="alMa" cx=".35" cy=".35"><stop offset="0" stop-color="#f08a5d"/><stop offset="1" stop-color="#8c2a1a"/></radialGradient>
  <radialGradient id="alSa" cx=".35" cy=".35"><stop offset="0" stop-color="#fbe7b0"/><stop offset="1" stop-color="#b48a45"/></radialGradient>
  <linearGradient id="alJu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d6b5"/><stop offset=".3" stop-color="#b98a5e"/><stop offset=".45" stop-color="#efe0c4"/><stop offset=".6" stop-color="#a7764d"/><stop offset=".8" stop-color="#e6d2b0"/><stop offset="1" stop-color="#9c7350"/></linearGradient></defs>
  <circle cx="24" cy="41" r="4.6" fill="url(#alMa)"/>
  <g transform="translate(50 39)"><ellipse rx="11" ry="3" fill="none" stroke="#e8d7a8" stroke-width="1.3" transform="rotate(-14)"/><circle r="5.6" fill="url(#alSa)"/><path d="M-10.6 2.4A11 3 -14 0 0 10.6-2.4" fill="none" stroke="#e8d7a8" stroke-width="1.3" transform="rotate(0)"/></g>
  <circle cx="75" cy="42" r="6.4" fill="url(#alJu)"/>${[[84,41.4],[87.5,42.6],[66,42.8],[91,41]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="#f4f1e6"/>`).join('')}
 </svg>`;
}
function openFernrohr(){
 const body=dialog('Durchs Fernrohr',`<div class="alScope" style="position:relative;max-width:300px;margin:0 auto;border-radius:50%;overflow:hidden;aspect-ratio:1"><div class="alSky" style="position:absolute;inset:0;transition:filter .15s"><img src="${A('fernrohr.jpg')}" alt="" style="width:100%;height:100%;display:block">${himmelSVG()}</div></div>
  <p class="small" style="text-align:center;margin:10px 0 2px">Dreh am Rädchen, bis das Bild scharf ist.</p>
  <input class="alFok" type="range" min="0" max="100" value="12" style="width:100%;accent-color:#c9a86a">
  <p class="alTxt" style="min-height:3.2em;text-align:center"></p>`,'Zurück');
 const sky=body.querySelector('.alSky'), r=body.querySelector('.alFok'), t=body.querySelector('.alTxt');
 const upd=()=>{ const b=Math.abs(+r.value-67)/5; sky.style.filter=`blur(${b.toFixed(1)}px)`;
  t.innerHTML=b<1.2?tr('Gestochen scharf! Mitten im Sternenband stehen <b>drei Planeten</b> nebeneinander: ein roter, einer mit einem Ring und ein großer, gestreifter mit vier kleinen Monden.'):''; };
 r.addEventListener('input',upd); upd(); sfx('slide');
}
const korvin3=()=>{ const f=S.f;
 if(!f.klinke) return 'Korvin sitzt auf dem Himmelsglobus und plustert sich auf. „Krah! Ein Rabe hilft gern, doch nicht umsonst: Erst bring mir was Glänzendes – das ist meine Kunst!“';
 if(!f.astro) return '„Krah! Wie die Wanderer am Himmel stehn, so lass sie im Kästchen von links nach rechts gehn.“';
 return 'Korvin hüpft vom Globus und duckt sich vor dir auf den Boden. „Krah! Steig auf, kleiner Wicht – zur Goldmachergasse, bevor’s wird licht!“';
};
const R3={
 title:'Die Sternwarte', chapter:'Kapitel 3', img:A('sternwarte.jpg'), imgFor:f=>A(f.kuppel?'sternwarte_mond.jpg':'sternwarte.jpg'), introImg:A('intro3.jpg'), keep:['rezept','tinktur','fingerhut','bernstein','noten2'],
 soon:'',
 intro:['Du stemmst die Bodendiele hoch und kletterst hinaus.','Die Sternwarte. Ganz oben im Turm, unter einer hölzernen Kuppel. Hier hat Ludmila jede klare Nacht verbracht.','Das riesige Fernrohr zeigt zur Kuppel – doch die ist geschlossen. Nur eine kleine Öllampe brennt.','Irgendwo hier liegt die dritte Zutat: Sternenstaub.'],
 firstMsg:'Die Sternwarte. Korvin wartet schon auf dem Himmelsglobus.',
 comboNo:{'linse+tinktur':'Durch die Linse wirkt das grüne Licht riesig. Hübsch, aber nutzlos.','fingerhut+muenze':'Die Münze passt nicht in den Fingerhut. Sie ist für dich so groß wie ein Wagenrad.','muenze+tinktur':'Grün beleuchtet glänzt die Münze noch schöner. Korvin würde sie lieben.','bernstein+sternenstaub':'Zwei Zutaten. Gemischt wird später – nach Rezept.'},
 combos:[], cuts:[],
 hot:[
  {id:'decke',r:[150,0,440,300],act(){ if(!S.f.kuppel) return 'Die Kuppel liegt im tiefen Schatten. Ist da oben etwas gemalt? Du erkennst nichts.'; openDecke(); return 'Das Deckengemälde im Mondlicht.'; }},
  {id:'decke2',r:[780,0,306,250],act(){ if(!S.f.kuppel) return 'Die Kuppel liegt im tiefen Schatten. Ist da oben etwas gemalt? Du erkennst nichts.'; openDecke(); return 'Das Deckengemälde im Mondlicht.'; }},
  {id:'klappe',r:[590,0,190,290],act:()=>S.f.kuppel?'Die Kuppelklappe steht offen. Dahinter: Sterne, so viele Sterne. Und der Mond.':'Eine Klappe in der Kuppel. <b>Geschlossen.</b> Ein Seil führt von ihr hinunter zu dem großen Rad an der Wand.'},
  {id:'rad',r:[0,120,300,860],act(){ const f=S.f; if(f.kuppel) return 'Das große Rad steht still. Die Klappe ist offen.'; if(!f.klinke) return 'Ein riesiges Zahnrad mit einem Seil, das hinauf zur Kuppelklappe führt. Eine schwere eiserne <b>Sperrklinke</b> steckt zwischen den Zähnen. Du kannst sie nicht einmal ein bisschen anheben.'; f.kuppel=1; sfx('door'); return 'Du kletterst auf die Speichen des Rads. Dein Gewicht reicht nicht … also springst du, Speiche um Speiche. Knarr – knarr – das Rad dreht sich, das Seil spannt sich, und oben schwingt die <b>Kuppelklappe auf</b>! Mondlicht flutet herein.'; },
   no:{muenze:'Das Rad will keine Münze. Aber vielleicht kennst du jemanden, der Glänzendes liebt …',fingerhut:'Mit dem Fingerhut gegen die Klinke klopfen? Pling. Sie rührt sich nicht.'}},
  {id:'korvin',r:[855,245,231,150],act:()=>{ if(S.f.astro){ S.f.flug=1; take('noten2'); give('noten3'); setTimeout(win,2200); return 'Du kletterst auf Korvins Rücken und hältst dich an seinen Federn fest. Er breitet die Flügel aus – und stößt sich ab, hinauf zur offenen Kuppel!'; } return korvin3(); },
   use:{muenze(){ S.f.klinke=1; take('muenze'); sfx('unlock'); return 'Korvins Augen funkeln. „Krah! Gold ist’s nicht, doch es glänzt!“ Er schnappt sich die Münze, fliegt hinüber zum Rad und hebt mit dem Schnabel die schwere <b>Sperrklinke</b> heraus. Klonk.'; },
        brief(){ return S.f.astro?korvin3():'„Krah! Lesen? Ich? Lies du, ich flieg.“'; }},
   no:{bernstein:'„Krah! Golden …“ Korvin starrt die Perle an. Du steckst sie schnell weg. Die brauchst du selbst.',tinktur:'„Krah! Ich trink nichts Grünes mehr.“',sternenstaub:'Korvin niest. Sternenstaub kitzelt.',linse:'Korvin betrachtet sich in der Linse. Er findet sich sehr schön.',fingerhut:'Korvin setzt sich den Fingerhut auf den Kopf. Er steht ihm nicht.'}},
  {id:'globus',r:[790,395,296,300],act:()=>'Ein Himmelsglobus mit goldenen Sternbildern: ein Bär, ein Skorpion, ein geflügeltes Pferd. Für dich so groß wie ein Haus.'},
  {id:'fenster',r:[310,500,150,230],act:()=>'Durch das kleine Fenster siehst du die Dächer von Prag und die Burg. Alles schläft.'},
  {id:'okular',r:[345,750,245,165],act(){ const f=S.f; if(!f.linse) return 'Das Ende des Fernrohrs – genau auf deiner Höhe. Aber im Okular <b>fehlt die Linse</b>. Nur ein leerer Messingring.'; if(!f.kuppel) return 'Du schaust hindurch … und siehst Holzbretter. Die Kuppel ist ja noch zu.'; openFernrohr(); return 'Du schaust durchs Fernrohr.'; },
   use:{linse(){ S.f.linse=1; take('linse'); sfx('click'); return 'Du hebst die Linse in den Messingring und drehst sie fest. Klick. Das Fernrohr ist wieder ganz.'+(S.f.kuppel?'':' Nur zeigt es leider auf eine geschlossene Klappe.'); }},
   no:{tinktur:'Grünes Licht ins Fernrohr? Die Sterne leuchten von selbst.',muenze:'Die Münze ist keine Linse.'}},
  {id:'rohr',r:[380,215,350,535],act:()=>'Ein gewaltiges Messing-Fernrohr auf einem Dreibein. Es zeigt hinauf zur Kuppelklappe. Bewegen kannst du es keinen Millimeter – zum Glück steht es richtig.'},
  {id:'pult',r:[760,630,326,250],act:()=>'Ludmilas Schreibpult. Ganz oben liegen bestimmt ihre Sternkarten. Für dich unerreichbar.'},
  {id:'luecke',r:[870,880,216,345],act:()=>S.f.lfund?'Unter dem Pult: Staub und eine tote Spinne. Sonst nichts.':'Unter dem Pult ist es <b>stockdunkel</b>. Nicht einmal das Mondlicht reicht hier hinein.',
   use:{tinktur(){ if(S.f.lfund) return 'Da liegt nichts mehr.'; S.f.lfund=1; give('linse'); sfx('chime'); return 'Im grünen Schein blitzt etwas Rundes: eine <b>Okular-Linse</b>! Sie muss Ludmila beim Putzen hinuntergerollt sein.'; }},
   no:{fingerhut:'Im Dunkeln mit dem Fingerhut herumschaufeln? Du siehst nicht einmal, wo du gräbst.'}},
  {id:'lampe',r:[190,860,165,350],act:()=>'Eine kleine Öllampe. Sie brennt ruhig. Zu schwer zum Tragen – und unter das Pult reicht ihr Licht nicht.'},
  {id:'astro',r:[440,925,265,150],act(){ if(S.f.astro) return 'Das Astrolabium-Kästchen steht offen. Leer.'; openLock({title:'Ludmilas Astrolabium',skin:{img:A('astrolab.jpg'),slots:[[7.7,35.4,22.1,22.1],[39.3,35.4,22.1,22.1],[70.6,35.4,22.1,22.1]]},vals:PLANETEN,show:p=>`<span class="alAst" style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;filter:drop-shadow(0 0 4px #000)">${sym(p,'70%','#f3cf6b')}</span>`,code:ASTRO_CODE,start:[0,1,2],ok(){ S.f.astro=1; give('sternenstaub'); give('brief'); sfx('chime'); say('Klick – klick – klick. Der Deckel springt auf! Darin: ein Fläschchen <b>Sternenstaub</b> und ein <b>Brief</b> mit Ludmilas Siegel.'); render(); }}); return 'Ein rundes Kästchen wie ein Astrolabium. Drei Fenster mit drehbaren Ringen voller Planetenzeichen.'; },
   no:{muenze:'Das Kästchen hat keinen Münzschlitz.',fingerhut:'Mit dem Fingerhut klopfst du auf den Deckel. Hohl. Da ist etwas drin.'}},
  {id:'sand',r:[120,1195,300,110],act:()=>S.f.muenze?'Ein zerwühlter Sandhaufen. Nichts mehr drin.':'Sand aus der zerbrochenen Sanduhr. Zwischen den Körnern blitzt etwas. Aber überall liegen <b>Glassplitter</b> – mit bloßen Händen wühlst du da lieber nicht.',
   use:{fingerhut(){ if(S.f.muenze) return 'Da ist nichts mehr.'; S.f.muenze=1; give('muenze'); sfx('slide'); return 'Mit dem Fingerhut als Schaufel gräbst du dich vorsichtig zwischen den Splittern durch. Klonk – eine <b>Kupfermünze</b>!'; }},
   no:{tinktur:'Im grünen Licht funkeln die Glassplitter. Und darunter etwas Rundes.'}},
  {id:'sanduhr',r:[0,1030,330,170],act:()=>'Eine zerbrochene Sanduhr. Ludmila hat sie bestimmt nicht absichtlich fallen lassen.'}
 ],
 hint(){ const f=S.f;
  if(!f.kuppel){
   if(!f.klinke){ if(!f.muenze) return ['Korvin will etwas Glänzendes. Im Sand der zerbrochenen Sanduhr blitzt etwas.','Mit bloßen Händen ist es zu gefährlich – Glassplitter.','Benutze den Fingerhut am Sandhaufen.']; return ['Korvin will etwas Glänzendes.','Gib Korvin die Kupfermünze.']; }
   return ['Die Sperrklinke ist weg. Was hält die Kuppel noch zu?','Tippe auf das große Rad an der Wand.']; }
  if(!f.linse){ if(!f.lfund) return ['Dem Fernrohr fehlt die Linse. Wo könnte sie hingerollt sein?','Unter dem Pult ist es zu dunkel. Was leuchtet hier?','Leuchte mit der Smaragdtinktur unter das Pult.']; return ['Die Linse gehört ins Fernrohr.','Benutze die Linse am Okular – dem Ende des Fernrohrs.']; }
  if(!f.astro) return ['Das Astrolabium will drei Planeten. Welche stehen heute Nacht am Himmel?','Schau durchs Fernrohr: drei Planeten nebeneinander. Das Deckengemälde zeigt, welches Zeichen zu welchem gehört.',`Von links nach rechts: ${sym('mars')} ${sym('saturn')} ${sym('jupiter')} (rot, mit Ring, mit vier Monden).`];
  return ['Du hast die dritte Zutat. Wie kommst du hier heraus?','Tippe auf Korvin.']; },
 end:['Kapitel 3 geschafft','Korvin trägt dich durch die Kuppel hinaus in die Nacht. Unter dir glitzern die Dächer von Prag, die Moldau, die Karlsbrücke.<br><br>In Ludmilas Brief steckte ein dritter <b>Notenstreifen</b>. Drei Zeichen hast du jetzt.<br><br>Korvin legt sich in die Kurve, hinunter zu einer schmalen Gasse mit winzigen, bunten Häusern. Die <b>Goldmachergasse</b>. Unten plätschert ein Brunnen.'],
 ov(f){ return [`
  ${f.linse?`<circle cx="467" cy="833" r="66" fill="#9fb6e8" opacity=".28"/><path d="M430 800q25-22 60-10" stroke="#eef4ff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>`:''}
  ${f.astro?`<image href="${A('p_astro.webp')}" x="425" y="815" width="415" height="275"/>`:''}
  ${f.lfund?'':`<radialGradient id="alLuG"><stop offset="0" stop-color="#000" stop-opacity=".0"/></radialGradient>`}`,
  `<defs><radialGradient id="alLa3" cx="270" cy="985" r="380" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".3"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#alLa3)" class="flicker"/>`]; }
};

/* ================= KAPITEL 2: DIE MÄUSEGÄNGE – Zeichen, Karte, Warntafel ================= */
const ZEICHEN={
 kreis:'<circle cx="20" cy="20" r="11"/>',
 dreieck:'<path d="M20 7 33 31H7z"/>',
 quadrat:'<path d="M9 9h22v22H9z"/>',
 welle:'<path d="M5 17q5-7 10 0t10 0 10 0M5 26q5-7 10 0t10 0 10 0"/>',
 pfote:'<ellipse cx="20" cy="26" rx="7.5" ry="6"/><circle cx="10.5" cy="15" r="3"/><circle cx="20" cy="10.5" r="3"/><circle cx="29.5" cy="15" r="3"/>',
 raute:'<path d="M20 5 33 20 20 35 7 20z"/>'
};
const RATTE=['dreieck','raute','welle'];
const zeichen=(z,sz=24,col='#3b2410',sw=3)=>`<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" style="vertical-align:middle" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ZEICHEN[z]}</svg>`;
const RATTENKOPF='<path d="M4 22q2-9 13-11 9-1 15 5l5 2-5 3q-5 6-15 5Q6 25 4 22z" fill="#2a2222"/><circle cx="14" cy="11" r="4.5" fill="#2a2222"/><circle cx="27" cy="17" r="1.4" fill="#ff5a4a"/><path d="M4 22q-3 2-2 6" stroke="#2a2222" stroke-width="2" fill="none"/>';
// Gangnetz: Kreuzungen in 3 Reihen, Start unten, Ausgang oben. Jeder Gang trägt ein Mäusezeichen.
const KN={S:[150,392],a1:[60,310],a2:[150,310],a3:[240,310],b1:[60,220],b2:[150,220],b3:[240,220],c1:[60,130],c2:[150,130],c3:[240,130],E:[150,40]};
const GAENGE=[['S','a1','pfote'],['S','a2','dreieck'],['S','a3','kreis'],['a1','a2','quadrat'],['a2','a3','raute'],
 ['a1','b1','welle'],['a2','b2','dreieck'],['a3','b3','quadrat'],['b1','b2','kreis'],['b2','b3','pfote'],
 ['b1','c1','quadrat'],['b2','c2','raute'],['b3','c3','welle'],['c1','c2','dreieck'],['c2','c3','kreis'],
 ['c1','E','pfote'],['c2','E','welle'],['c3','E','raute']];
const gang=(a,b)=>GAENGE.find(g=>(g[0]===a&&g[1]===b)||(g[0]===b&&g[1]===a));
function karteSVG(weg=[]){
 const lines=GAENGE.map(([a,b,z])=>{ const [x1,y1]=KN[a],[x2,y2]=KN[b], mx=(x1+x2)/2, my=(y1+y2)/2;
  return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#5a3a1c" stroke-width="9" stroke-linecap="round" opacity=".35"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#5a3a1c" stroke-width="2.2" stroke-dasharray="1 5" stroke-linecap="round"/>
  <g transform="translate(${mx-11} ${my-11}) scale(.55)"><circle cx="20" cy="20" r="18" fill="#e9d3a6" stroke="none"/><g fill="none" stroke="#3b2410" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${ZEICHEN[z]}</g></g>`; }).join('');
 const path=weg.length>1?`<path d="M${weg.map(k=>KN[k].join(' ')).join('L')}" stroke="#1f9d55" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`:'';
 const nodes=Object.entries(KN).map(([k,[x,y]])=>k==='S'?`<g transform="translate(${x} ${y})"><path d="M-14 8q0-20 14-20t14 20z" fill="#3b2410"/><path d="M-9 8q0-13 9-13t9 13" fill="#f0c56a"/></g>`
  :k==='E'?`<g transform="translate(${x} ${y})"><circle r="17" fill="#2b2140"/><path d="M0-11l3.2 7.6 8.2.7-6.2 5.4 1.9 8L0 6.6-7.1 10.7l1.9-8-6.2-5.4 8.2-.7z" fill="#f4e7a1"/></g>`
  :`<circle cx="${x}" cy="${y}" r="${weg.includes(k)?9:7}" fill="${weg.includes(k)?'#1f9d55':'#3b2410'}"/>`).join('');
 return `<svg viewBox="0 0 300 420" style="width:100%;display:block">${lines}${path}${nodes}</svg>`;
}
const karteHTML=()=>`<div style="background:#d9b77e url(${A('pergament.jpg')}) center/cover;border-radius:6px;padding:10px 14px;font-style:normal">${karteSVG()}</div><p>${('Pípas Karte der Mäusegänge. Unten der Eingang beim Dorf, oben der Ausgang – dort ist ein Stern gemalt. Jeder Gang ist mit einem Mäusezeichen markiert.')}</p>`;
ITEMS.karte.paper[1]=karteHTML();
function tafelHTML(){
 return `<div style="background:#3a3d40;border-radius:8px;padding:16px 10px;box-shadow:inset 0 0 30px #000;font-style:normal">
  <div style="display:flex;justify-content:space-around;align-items:center">${RATTE.map(z=>`<div style="text-align:center">${zeichen(z,46,'#f1ede4',2.6)}<br><svg viewBox="0 0 40 30" width="48" height="36" style="filter:invert(1) opacity(.9)">${RATTENKOPF}</svg></div>`).join('')}</div>
  <div style="text-align:center;margin-top:10px"><svg viewBox="0 0 120 60" width="130" height="64"><g transform="translate(8 6) scale(1.3)" opacity=".95">${RATTENKOPF.replace(/#2a2222/g,'#f1ede4')}</g><path d="M2 2 118 58M118 2 2 58" stroke="#e5534b" stroke-width="5" stroke-linecap="round"/></svg></div>
 </div><p>${('Mit Kreide gemalt, von Mäusepfoten: drei Zeichen, unter jedem ein Rattenkopf. Und darunter eine durchgestrichene Ratte.')}</p>`;
}
let wegLock=0;
const RICHTIG=['S','a3','b3','b2','b1','c1','E'];
function openWeg(){
 let weg=['S'];
 const body=dialog('Die Gangkarte',`<p class="small" style="margin-top:0">Tippe die Kreuzungen nacheinander an, vom Eingang (unten) bis zum Stern (oben). Dann „Losgehen“.</p>
  <div class="alMap" style="position:relative;max-width:250px;margin:0 auto;background:#d9b77e url(${A('pergament.jpg')}) center/cover;border-radius:8px;padding:8px 12px"></div>
  <div style="display:flex;gap:8px;justify-content:center;margin-top:10px"><button class="btn" id="alNeu" style="flex:1;min-width:0;width:auto;padding-left:6px;padding-right:6px">Neu</button><button class="btn pri" id="alGo" style="flex:1;min-width:0;width:auto;padding-left:6px;padding-right:6px">Losgehen</button></div>
  <p class="alMsg small" style="min-height:2.6em;text-align:center"></p>`,'Zurück');
 const map=body.querySelector('.alMap'), msg=body.querySelector('.alMsg');
 const draw=()=>{ map.innerHTML=karteSVG(weg)+Object.entries(KN).filter(([k])=>k!=='S').map(([k,[x,y]])=>`<button class="alKn" data-k="${k}" aria-label="${k}" style="position:absolute;left:calc(12px + (100% - 24px)*${(x-24)/300});top:calc(8px + (100% - 16px)*${(y-24)/420});width:calc((100% - 24px)*${48/300});aspect-ratio:1;border-radius:50%;background:none;border:0;cursor:pointer"></button>`).join(''); };
 draw();
 map.addEventListener('click',e=>{ const b=e.target.closest('.alKn'); if(!b) return; const k=b.dataset.k, last=weg[weg.length-1];
  if(last==='E') return;
  if(weg.length>1&&k===weg[weg.length-2]){ weg.pop(); sfx('click'); draw(); return; }
  if(weg.includes(k)||!gang(last,k)){ msg.textContent=tr('Von hier führt kein Gang dorthin.'); return; }
  weg.push(k); sfx('click'); msg.textContent=''; draw(); });
 body.querySelector('#alNeu').onclick=()=>{ weg=['S']; msg.textContent=''; draw(); };
 body.querySelector('#alGo').onclick=()=>{
  if(Date.now()<wegLock){ msg.textContent=tr('Du bist noch ganz außer Atem. Warte einen Moment.'); return; }
  if(weg[weg.length-1]!=='E'){ msg.textContent=tr('Dein Weg endet noch nicht am Stern.'); return; }
  if(weg.join()===RICHTIG.join()){ sfx('slide'); closeDialog(); S.f.weg=1; render();
   say('Du läufst los – rechts, hinauf, nach links, immer weiter. Kein Rascheln, kein Fauchen. Nur Stille. Und dann: Sternenlicht über dir.'); setTimeout(win,2600); return; }
  sfx('no'); wegLock=Date.now()+5000; weg=['S']; draw();
  msg.innerHTML=tr('Du läufst los … in einem Gang hörst du Krallen kratzen und rote Augen funkeln! Du rennst zurück, so schnell du kannst – und kommst bei der Käserinde wieder heraus.');
 };
}
const pipaText=()=>{ const f=S.f;
 if(!f.mandel) return 'Pípa wischt über ihre Theke. „Willkommen, Riesling! Pípa tauscht – Pípa schenkt nie. Die <b>Gangkarte</b> gibt’s für etwas <b>Süßes</b>. Die <b>Bernsteinperle</b> – und den Schlüssel zum Tunnel – für etwas <b>Glänzendes</b>.“';
 if(!f.tor) return 'Pípa reibt sich die Pfoten. „Die Bernsteinperle und der Tunnelschlüssel, Riesling – für etwas <b>Glänzendes</b>. Silber, am liebsten.“';
 return '„Gute Reise, Riesling. Und denk dran: Wo die Ratte wohnt, steht an unserer Tafel.“';
};
function pipa(t){ dialog('Pípa',`<img src="${A('pipa.jpg')}" alt="" style="width:100%;max-width:300px;display:block;margin:0 auto 10px;border-radius:10px"><p>${t}</p>`); }
const korvin2=()=>{ const f=S.f;
 if(!f.tafel) return 'Durch den Spalt in der Vertäfelung blitzt ein schwarzes Auge. Korvin! „Krah! Die Mäuse malen’s an die Tafel dort im Dunkeln: wo Rattenaugen in den Gängen funkeln.“';
 if(!f.tor) return '„Krah! Wer Pípa nichts Glänzendes bringt, der bleibt, wo die Käserinde stinkt.“';
 return '„Krah! Ich flieg außen herum und warte oben. Lauf nicht, wo die Ratten toben!“';
};
const R2={
 title:'Die Mäusegänge', chapter:'Kapitel 2', img:A('maeuse.jpg'), introImg:A('intro2.jpg'), keep:['rezept','tinktur','fingerhut','noten1'],
 soon:'',
 intro:['Das Mauseloch ist warm und riecht nach Käse und Kerzenwachs.','Hinter der Wandvertäfelung liegt ein ganzes Dorf: Häuser aus Streichholzschachteln, Laternen mit Glühwürmchen, ein Laden in einer Walnussschale.','Von hier aus führen die Mäusegänge durch die Wände bis hinauf in die Sternwarte. Aber die Mäuse flüstern von einer Ratte, die in manchen Gängen wohnt.'],
 firstMsg:'Ein Mäusedorf! Schau dich um. Deine Smaragdtinktur leuchtet in dunklen Ecken.',
 comboNo:{'mandel+zahnstocher':'Eine Mandel am Spieß. Lecker – aber Pípa will sie im Ganzen.','fingerhut+knopf':'Der Knopf passt in den Fingerhut. Hübsch. Bringt aber nichts.','knopf+tinktur':'Im grünen Licht glänzt der Knopf noch schöner.','bernstein+tinktur':'Grün und Gold. Zwei Zutaten – aber gemischt wird erst später.','karte+tinktur':'Im grünen Licht siehst du die Karte gut. Welche Gänge gefährlich sind, steht aber nicht darauf.'},
 combos:[],
 cuts:[],
 hot:[
  {id:'tafel',r:[50,55,200,200],act(){ if(!S.f.tafel) return 'In der finsteren Ecke hängt etwas Graues an einem Nagel. Viel zu dunkel, um mehr zu erkennen.'; openPaperHTML('Die Warntafel der Mäuse',tafelHTML()); return 'Die Warntafel der Mäuse.'; },
   use:{tinktur(){ S.f.tafel=1; flash(); openPaperHTML('Die Warntafel der Mäuse',tafelHTML()); return 'Im grünen Schein erkennst du eine <b>Schiefertafel</b>. Mäusepfoten haben mit Kreide darauf gemalt.'; }},
   no:{fingerhut:'Im Dunkeln tastest du mit dem Fingerhut an der Wand herum. Pling. Eine glatte, kalte Fläche.'}},
  {id:'spalt',r:[890,0,110,235],act:korvin2,no:{knopf:'Korvin hätte den Knopf zu gern. „Krah! Gib her!“ Lieber nicht.',bernstein:'„Krah! So schön golden …“ Korvin klappert gierig mit dem Schnabel. Du steckst die Perle schnell weg.'}},
  {id:'haus',r:[10,345,320,345],act:()=>'Ein Haus aus drei Streichholzschachteln. Hinter dem Fenster kichern Mäusekinder. „Ein Riese, ein Riese!“ – na ja, für sie bist du einer.'},
  {id:'zaun',r:[0,690,350,195],act(){ if(!S.f.zahn){ S.f.zahn=1; give('zahnstocher'); return 'Du ziehst einen <b>Zahnstocher</b> aus dem Mäusezaun. Er wackelte sowieso.'; } return 'Ein Zaun aus Zahnstochern. Jetzt mit Lücke.'; }},
  {id:'laterne',r:[372,340,85,165],act:()=>'Eine Laterne aus einem Glas. Darin sitzt ein Glühwürmchen und leuchtet. Es winkt dir zu – glaubst du.'},
  {id:'pipa',r:[465,370,210,225],act(){ pipa(pipaText()); return 'Pípa, die Händlerin.'; },
   use:{mandel(){ S.f.mandel=1; take('mandel'); give('karte'); sfx('pick'); pipa('Pípas Schnurrhaare zittern. „Eine Zuckermandel! Aus der Falle? Du bist mutig, Riesling.“ Sie gibt dir eine eingerollte <b>Gangkarte</b>. „Damit findest du nach oben. Aber nicht jeder Gang ist sicher …“'); return 'Du hast die <b>Gangkarte</b>! Tippe sie im Inventar zweimal an.'; },
        knopf(){ if(!S.f.mandel) return '„Silber! Schön! Aber zuerst die Karte – für etwas Süßes, Riesling. Pípa macht eins nach dem anderen.“'; S.f.tor=1; take('knopf'); give('bernstein'); take('noten1'); give('noten2'); sfx('unlock');
          pipa('„Silber! Echtes Silber!“ Pípa beißt hinein und strahlt. Sie gibt dir die <b>Bernsteinperle</b> und schließt das Tunneltor auf. Dann zieht sie einen Papierstreifen unter der Theke hervor: „Hat deine Meisterin hier verloren. Gestern Nacht. Sie war genauso klein wie du.“'); return 'Die <b>Bernsteinperle</b> – Zutat II! Und ein zweiter <b>Notenstreifen</b>. Das Tunneltor steht offen.'; }},
   no:{tinktur:'„Hui, das leuchtet!“ Pípa schnuppert. „Aber das brauchst du selbst, Riesling. Pípa sieht so was.“',fingerhut:'„Fingerhüte hab ich schon drei.“',rezept:'„Lesen kann Pípa nicht. Rechnen schon.“',zahnstocher:'„Zahnstocher? Davon steht ein ganzer Zaun da draußen.“',noten1:'„Papier frisst Pípa nicht.“',karte:'„Die Karte gehört jetzt dir. Pípa tauscht nicht zurück.“'}},
  {id:'perle',r:[675,480,130,120],vis:()=>!S.f.tor,act:()=>'Auf der Theke glänzt eine große <b>Bernsteinperle</b>. Sie sieht genau aus wie Zutat II auf deinem Rezeptzettel! „Finger weg, Riesling“, sagt Pípa. „Nur gegen etwas Glänzendes.“'},
  {id:'stand',r:[375,590,445,320],act:()=>'Pípas Laden: eine halbe Walnussschale auf einer Garnrolle. Knöpfe, Samen, eine blaue Glasperle.'},
  {id:'tor',r:[840,290,246,350],act(){ if(!S.f.tor) return 'Ein Tor aus Streichhölzern vor einem steilen Tunnel nach oben. Es ist mit einem kleinen Schloss aus einer gebogenen Nadel zu. „Den Schlüssel hat Pípa“, piepst ein Mäusekind.'; if(!has('karte')) return 'Dahinter: ein Gewirr aus Gängen. Ohne Karte verläufst du dich.'; openWeg(); return 'Welchen Weg nimmst du?'; },
   use:{karte(){ if(!S.f.tor) return 'Das Tor ist noch zu.'; openWeg(); return 'Welchen Weg nimmst du?'; },
        tinktur(){ return S.f.tor?'Im grünen Licht siehst du nur: Gänge, Gänge, Gänge. Du brauchst eine Karte.':'Hinter dem Tor: ein steiler Gang nach oben.'; }},
   no:{zahnstocher:'Mit dem Zahnstocher im Schloss herumstochern? Das Schloss ist aus einer Nadel gebogen und erstaunlich stabil.',fingerhut:'Das Tor ist verschlossen, nicht verstopft.'}},
  {id:'falle',r:[0,905,560,440],act(){ if(S.f.falle) return 'Die Falle ist zugeschnappt. Gut, dass du nicht drinsteckst.'; return 'Eine Mausefalle! Auf der Klappe liegt eine <b>Zuckermandel</b>. Um sie zu holen, müsstest du auf die Klappe steigen – und dann: SCHNAPP. Lieber nicht mit den Händen.'; },
   use:{zahnstocher(){ if(S.f.falle) return 'Die Falle ist schon zu.'; S.f.falle=1; take('zahnstocher'); give('mandel'); sfx('door'); return 'Du stupst mit dem Zahnstocher auf die Klappe. <b>SCHNAPP!</b> Der Bügel kracht herunter und zerbricht den Zahnstocher. Die <b>Zuckermandel</b> kullert dir vor die Füße.'; },
        fingerhut(){ return 'Den Fingerhut auf die Klappe werfen? Er ist zu leicht, die Falle merkt es nicht.'; }},
   no:{tinktur:'Im grünen Licht sieht die Falle noch gemeiner aus.',rezept:'Mit dem Zettel auf die Klappe tippen? Viel zu leicht.'}},
  {id:'kaese',r:[505,935,180,100],act:()=>'Eine alte Käserinde. Sie riecht so streng, dass dir die Augen tränen.'},
  {id:'rohr',r:[905,690,181,300],act:()=>'Ein undichtes Rohr. Tropf … tropf … tropf … direkt in die Tasse darunter.'},
  {id:'tasse',r:[620,990,466,458],act:()=>S.f.knopf?'Eine Tasse voll kaltem, schwarzem Wasser. Leer gefischt.':S.f.glanz?'Am Grund der Tasse glänzt etwas Silbernes. Viel zu tief zum Tauchen – das Wasser ist eiskalt.':'Eine Teetasse, randvoll mit schwarzem Wasser. Es ist so dunkel hier, dass du nicht auf den Grund sehen kannst.',
   use:{tinktur(){ if(S.f.glanz) return 'Am Grund glänzt der Silberknopf.'; S.f.glanz=1; sfx('chime'); return 'Du hältst die Tinktur über das Wasser. Grünes Licht fällt hinein – und am Grund <b>glänzt etwas Silbernes</b>!'; },
        fingerhut(){ if(S.f.knopf) return 'Da ist nichts mehr drin.'; if(!S.f.glanz) return 'Wasser schöpfen – aber wozu? Du siehst nicht einmal, was in der Tasse ist.'; S.f.knopf=1; give('knopf'); sfx('slide'); return 'Du schöpfst und schöpfst, Fingerhut um Fingerhut, bis dir die Arme wehtun. Dann kannst du hineinlangen: ein <b>Silberknopf</b>!'; }},
   no:{zahnstocher:'Du stocherst im Wasser. Der Zahnstocher ist zu kurz für die tiefe Tasse.'}}
 ],
 hint(){ const f=S.f;
  if(!f.mandel&&!has('mandel')) return f.zahn?['In der Mausefalle liegt etwas Süßes. Mit den Händen ist das gefährlich.','Löse die Falle aus der Ferne aus.','Benutze den Zahnstocher an der Mausefalle.']:['Pípa will für die Karte etwas Süßes. Wo gibt es hier Süßes?','In der Mausefalle liegt eine Zuckermandel. Du brauchst etwas Langes, um die Falle auszulösen.','Zieh einen Zahnstocher aus dem Zaun und benutze ihn an der Falle.'];
  if(!f.mandel) return ['Pípa tauscht die Karte gegen etwas Süßes.','Gib Pípa die Zuckermandel.'];
  if(!f.tor){ if(f.knopf) return ['Pípa will etwas Glänzendes.','Gib Pípa den Silberknopf.'];
   if(!f.glanz) return ['Pípa will etwas Glänzendes. In einer dunklen Ecke könnte etwas liegen.','Leuchte mit der Smaragdtinktur in die Teetasse.'];
   return ['Am Grund der Tasse liegt der Knopf. Das Wasser ist zu tief.','Schöpf die Tasse aus. Womit?','Benutze den Fingerhut an der Teetasse.']; }
  if(!f.tafel) return ['Nicht jeder Gang ist sicher. Wer weiß, wo die Ratte wohnt?','Korvin spricht von einer Tafel im Dunkeln. Oben links in der Ecke hängt etwas.','Leuchte mit der Smaragdtinktur auf die Tafel oben links.'];
  return ['Auf der Karte trägt jeder Gang ein Zeichen. Die Tafel sagt, welche Zeichen zur Ratte gehören.','Meide alle Gänge mit Dreieck, Raute und Welle. Es gibt genau einen Weg nur über Kreis, Quadrat und Pfote.','Vom Eingang rechts hoch (Kreis), weiter hoch (Quadrat), nach links (Pfote), nach links (Kreis), hoch (Quadrat), zum Stern (Pfote).']; },
 end:['Kapitel 2 geschafft','Der letzte Gang endet unter einer Bodendiele. Du stemmst dich dagegen – und kletterst hinaus in die <b>Sternwarte</b>. Über dir wölbt sich die Kuppel, und durch einen Spalt fällt Mondlicht auf das riesige Fernrohr.<br><br>Auf dem Himmelsglobus sitzt Korvin. „Krah! Zwei Zutaten hast du schon. Die dritte liegt bei den Sternen – sie fiel vom Himmel, das weiß ich schon.“'],
 ov(f){ return [`
  ${f.zahn?`<image href="${A('p_zaun.webp')}" x="130" y="690" width="145" height="145"/>`:''}
  ${f.falle?`<image href="${A('p_falle.webp')}" x="0" y="895" width="580" height="365"/>`:''}
  ${f.tor?`<image href="${A('p_bernstein.webp')}" x="665" y="470" width="150" height="140"/><image href="${A('p_tor.webp')}" x="835" y="275" width="251" height="375"/>`:''}
  ${f.tafel?`<g transform="rotate(-4 150 155)" opacity=".85">${RATTE.map((z,k)=>`<g transform="translate(${78+k*50} 105) scale(.95)" fill="none" stroke="#efe9da" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ZEICHEN[z]}</g><g transform="translate(${80+k*50} 150) scale(.9)" opacity=".8">${RATTENKOPF.replace(/#2a2222/g,'#efe9da')}</g>`).join('')}</g>`:''}
  ${f.glanz&&!f.knopf?`<g class="glint"><circle cx="880" cy="1085" r="6" fill="#f4f8ff"/><path d="M880 1068v34M863 1085h34" stroke="#f4f8ff" stroke-width="2"/></g>`:''}
  <radialGradient id="alFl2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8dffbf" stop-opacity=".55"/><stop offset="1" stop-color="#8dffbf" stop-opacity="0"/></radialGradient>
  <ellipse id="gFlash" cx="150" cy="155" rx="150" ry="130" fill="url(#alFl2)" opacity="0"/>`,
  `<defs><radialGradient id="alLaG"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>
  <circle cx="735" cy="235" r="110" fill="url(#alLaG)" class="flicker"/><circle cx="430" cy="745" r="110" fill="url(#alLaG)" class="flicker" style="animation-delay:-1.2s"/>
  ${(f.glanz||f.tafel)?'':''}`]; }
};

/* ================= KAPITEL 1: DAS LABORATORIUM ================= */
// Flaschen von links nach rechts und ihr (nur im Dunkeln leuchtendes) Zeichen
const FLASCHEN=['venus','sonne','merkur','mond','mars'];
const ETIKETT=[[142,300],[201,300],[262,300],[320,300],[374,300]]; // im Raumbild
const MIX_X=[16.9,34.2,51.2,68.4,85.6];                               // in mischen.jpg, Prozent
let mixLock=0;
function openMix(){
 const f=S.f, dark=!!f.dark;
 const lbl=k=>dark?`<div style="position:absolute;left:${MIX_X[k]-5.5}%;top:38%;width:11%;height:14%;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 0 6px #b8ffd8) drop-shadow(0 0 12px #6dffb0)">${sym(FLASCHEN[k],'100%','#e9fff2')}</div>`:'';
 const liquid=f.mix?'#2fe27f':'#3a2a22';
 const body=dialog('Ludmilas Tinkturen',`<p class="small" style="margin-top:0">${f.mix?'Im Tiegel leuchtet die Tinktur.':has('fingerhut')?'Tippe eine Flasche an: ein Fingerhut voll in den Tiegel. Nach dem dritten Maß zeigt sich, ob die Mischung stimmt.':'Die Flaschen sind riesig. Ohne etwas zum Abmessen kannst du nichts ausgießen.'}</p>
 <div class="alMix" style="position:relative;border-radius:10px;overflow:hidden">
  <img src="${A('mischen.jpg')}" alt="" style="width:100%;display:block;${dark?'filter:brightness(.3) saturate(.55) hue-rotate(-12deg)':''}">
  ${FLASCHEN.map((_,k)=>lbl(k)+`<button class="alFl" data-k="${k}" aria-label="${k+1}" style="position:absolute;left:${MIX_X[k]-8}%;top:17%;width:16%;height:46%;background:none;border:0;border-radius:12px;cursor:pointer"></button>`).join('')}
  <div class="alLiq" style="position:absolute;left:33%;top:63.5%;width:34%;height:12%;border-radius:50%;background:${liquid};opacity:${f.mix?1:0};transition:opacity .5s,background .8s,box-shadow .8s;${f.mix?'box-shadow:0 0 26px 8px #36ff95aa':''}"></div>
 </div>
 <div class="alMas" style="display:flex;gap:8px;justify-content:center;margin:10px 0 2px">${[0,1,2].map(()=>`<span style="width:16px;height:16px;border-radius:50%;border:2px solid #c9a86a;display:inline-block"></span>`).join('')}</div>
 <p class="alMsg small" style="min-height:2.6em;text-align:center"></p>`,'Zurück');
 if(f.mix||!has('fingerhut')) return;
 let poured=[];
 const liq=body.querySelector('.alLiq'), msg=body.querySelector('.alMsg'), dots=[...body.querySelectorAll('.alMas span')];
 const show=()=>{ dots.forEach((d,k)=>d.style.background=k<poured.length?'#c9a86a':'none'); liq.style.opacity=poured.length?1:0; liq.style.background='#3a2a22'; liq.style.boxShadow='none'; };
 body.querySelector('.alMix').addEventListener('click',e=>{
  const b=e.target.closest('.alFl'); if(!b||S.f.mix) return;
  if(Date.now()<mixLock){ msg.textContent=tr('Der Tiegel schäumt noch. Warte, bis er sich beruhigt hat.'); return; }
  if(poured.length>=3) return;
  poured.push(FLASCHEN[+b.dataset.k]); sfx('slide'); show();
  msg.textContent=tr(poured.length<3?'Du kippst die Flasche, füllst den Fingerhut und gießt ihn in den Tiegel. Die Flüssigkeit ist dunkel, fast schwarz.':'Das dritte Maß. Der Tiegel beginnt zu blubbern …');
  if(poured.length<3) return;
  const ok=[...poured].sort().join()===[...REZEPT_MIX].sort().join();
  setTimeout(()=>{
   if(ok){ S.f.mix=1; liq.style.background='#2fe27f'; liq.style.boxShadow='0 0 26px 8px #36ff95aa'; sfx('chime');
    msg.innerHTML=tr('Die Mischung färbt sich <b>smaragdgrün</b> und beginnt zu leuchten!'); render();
    setTimeout(()=>{ closeDialog(); say('Im Tiegel leuchtet jetzt <b>Smaragdtinktur</b> – die erste Zutat! Du brauchst ein Gefäß, um sie mitzunehmen.'); },1500);
    return; }
   sfx('no'); mixLock=Date.now()+4000; liq.style.background='#6b665c';
   msg.innerHTML=tr('Grauer Schaum quillt hoch und riecht nach faulen Eiern. <i>Das war nicht die richtige Mischung.</i> Du kippst den Tiegel aus.');
   setTimeout(()=>{ poured=[]; show(); },2200);
  },900);
 });
}
const korvin=()=>{ const f=S.f;
 if(!f.zettel) return '„Krah! Klein wie ein Käfer, du armer Wicht – im großen Buch steckt ein Zettel. Siehst du ihn nicht?“';
 if(!f.dark) return '„Krah! Die Meisterin schreibt mit Tinte aus Mondlicht – wo die Kerze brennt, da liest man sie nicht.“';
 if(!f.mix) return '„Krah! Ein Zeichen – ein Fingerhut. Mischst du richtig, wird alles gut.“';
 if(!f.ritze) return '„Krah! Grünes Licht in deiner Hand – leuchte hinab am Tischesrand!“';
 return '„Krah! Ich würd dich ja tragen, doch eins ist klar: Wer so klein ist, wird schnell Rabenfutter – Gefahr!“ Er klappert verlegen mit dem Schnabel. Du kletterst lieber selbst.';
};
const R1={
 title:'Das Laboratorium', chapter:'Kapitel 1', img:A('labor.jpg'), imgFor:f=>A(f.dark?'labor_d.jpg':'labor.jpg'), introImg:A('intro1.jpg'),
 soon:'',
 intro:['Ein Krachen. Glas klirrt. Dann wird alles grün.','Du bist Jakub, Lehrling der Alchemistin Ludmila. Eben hast du noch deinen Morgentee getrunken – aus einer grünen Flasche, die nach Minze roch.','Jetzt stehst du auf der Werkbank. Die Kerze ist hoch wie ein Turm, der Fingerhut groß wie ein Eimer. Du bist kleiner als ein Daumen.','Von Meisterin Ludmila keine Spur. Nur ihr Rabe Korvin schaut von oben auf dich herab.'],
 firstMsg:'Du bist winzig! Tippe auf Dinge auf der Werkbank, um sie zu untersuchen.',
 comboNo:{'fingerhut+nadel':'Fingerhut auf, Nadel rein – nähen kannst du später.','fingerhut+flaeschchen':'Wasser schöpfen? Erst brauchst du etwas, das hineinsoll.','nadel+tinktur':'Die Nadel in die Tinktur tauchen? Dann ist sie grün. Sonst nichts.','nadelfaden+tinktur':'Ein leuchtender Faden wäre hübsch. Hilft aber nicht.','rezept+tinktur':'Im grünen Schein liest sich der Zettel wunderbar. Es steht aber dasselbe darauf.','fingerhut+tinktur':'Die Tinktur in den Fingerhut kippen? Im Fläschchen ist sie besser aufgehoben.','flaeschchen+nadel':'Mit der Nadel ins Fläschchen stochern bringt nichts. Es ist leer.'},
 combos:[],
 cuts:[],
 hot:[
  {id:'sphaere',r:[0,0,170,190],act:()=>'Ludmilas Armillarsphäre. Von hier unten sieht sie aus wie ein riesiger Käfig aus Ringen.'},
  {id:'laden',r:[230,0,470,195],act:()=>'Die Fensterläden sind zu. Durch die Ritzen dämmert es blau. Viel zu weit weg für dich.'},
  {id:'korvin',r:[805,100,281,215],act:korvin,no:{nadel:'Korvin beäugt die Nadel. „Krah! Piekst du mich, pick ich dich.“',nadelfaden:'Korvin beäugt die Nadel. „Krah! Piekst du mich, pick ich dich.“',fingerhut:'Korvin klopft mit dem Schnabel gegen den Fingerhut. Pling! Er findet das sehr lustig.',tinktur:'„Krah! Ich trink nichts Grünes mehr. Nie, nie mehr.“',flaeschchen:'Korvin schaut ins leere Fläschchen und dann vorwurfsvoll dich an.',rezept:'Korvin liest nicht. Korvin reimt.'}},
  {id:'flasche',r:[395,290,255,195],act:()=>'Die grüne Flasche, aus der du getrunken hast. Am Hals klebt ein Etikett in Ludmilas Schrift: <b>„Schrumpftrank – NICHT TRINKEN!“</b> Zu spät.',no:{fingerhut:'Die Flasche ist leer. Zum Glück.',flaeschchen:'Vom Schrumpftrank ist nichts mehr übrig. Und mehr davon brauchst du wirklich nicht.'}},
  {id:'buch',r:[645,330,441,355],act:()=>'Ludmilas Rezeptbuch. Jede Seite ist größer als dein Bett. Umblättern kannst du keine einzige.'+(S.f.zettel?'':' Unten ragt ein <b>Zettel</b> heraus.')},
  {id:'zettel',r:[735,688,175,180],vis:()=>!S.f.zettel,act(){ S.f.zettel=1; give('rezept'); sfx('slide'); return 'Du ziehst mit aller Kraft – der Zettel rutscht aus dem Buch: <b>Ludmilas Rezeptzettel</b>. Tippe ihn im Inventar zweimal an, um ihn zu lesen.'; }},
  {id:'kerze',r:[640,115,155,400],act:()=>S.f.dark?'Die Kerze ist aus. Ein dünner Rauchfaden steigt auf.':'Die Kerze ist dreimal so hoch wie du. Ihre Flamme ist das einzige warme Licht im Raum.',
   use:{fingerhut(){ if(S.f.dark) return 'Die Kerze ist schon aus.'; S.f.dark=1; sfx('slide'); return 'Du schleppst den Fingerhut den Kerzenhalter hinauf und stülpst ihn über die Flamme. <i>Pff.</i> Dunkel. Du nimmst ihn wieder herunter – und auf den Etiketten der Flaschen <b>leuchten Zeichen</b> auf!'; }},
   no:{nadel:'Die Nadel in die Flamme halten? Dann ist die Nadel heiß – und die Kerze brennt weiter.',nadelfaden:'Der Faden würde Feuer fangen. Lieber nicht.',flaeschchen:'Der Hals des Fläschchens ist zu schmal für die Flamme.',rezept:'Ludmilas Zettel verbrennen? Bloß nicht!',tinktur:'Die Kerze ist aus. Die Tinktur leuchtet, aber sie brennt nicht.'}},
  {id:'tinkturen',r:[85,190,330,168],act(){ openMix(); return S.f.dark?'Fünf dunkle Flaschen. Im Dunkeln leuchten auf den Etiketten Zeichen.':'Fünf dunkle Flaschen mit Tinkturen. Die Etiketten sind <b>leer</b>. Seltsam – Ludmila beschriftet sonst alles.'; },
   use:{fingerhut(){ openMix(); return 'Wähle eine Flasche.'; }},
   no:{flaeschchen:'Erst muss die Tinktur gemischt werden. Das Fläschchen brauchst du danach.',nadel:'Du klopfst mit der Nadel gegen die Flaschen. Pling, pling. Sie sind voll.'}},
  {id:'tiegel',r:[410,525,215,205],act(){ if(S.f.tink) return 'Ein leerer Tiegel mit grünem Rand.'; if(S.f.mix) return 'Im Tiegel leuchtet die <b>Smaragdtinktur</b>. Du brauchst ein Gefäß, um sie mitzunehmen.'; openMix(); return 'Ein leerer Tiegel aus Ton. Darin mischt Ludmila ihre Tinkturen.'; },
   use:{flaeschchen(){ if(!S.f.mix) return 'Der Tiegel ist leer. Erst muss etwas hinein.'; if(S.f.tink) return 'Da ist nichts mehr drin.'; S.f.tink=1; take('flaeschchen'); give('tinktur'); sfx('pick'); return 'Du tauchst das Fläschchen in den Tiegel und korkst es zu. Die <b>Smaragdtinktur</b> leuchtet in deiner Hand wie eine kleine grüne Laterne.'; },
        fingerhut(){ if(S.f.mix) return 'Im Fingerhut würde die Tinktur bei jedem Schritt herausschwappen. Du brauchst etwas mit Korken.'; openMix(); return 'Wähle eine Flasche.'; }}},
  {id:'waage',r:[0,358,405,357],act:()=>S.f.waage?'Die Waage ist umgekippt. Die Schalen sind leer, das Gewicht liegt daneben.':'Eine Krämerwaage aus Messing. In der <b>oberen Schale</b> steht ein Fläschchen – viel zu hoch für dich. In der unteren liegt ein Messinggewicht, schwerer als du.',
   use:{nadel(){ return kippen(); }, nadelfaden(){ return kippen(); }},
   no:{fingerhut:'Den Fingerhut in die untere Schale legen? Dann wird sie nur noch schwerer.',tinktur:'Die Waage braucht kein Licht, sondern Kraft.'}},
  {id:'nadel',r:[55,565,92,195],vis:()=>!S.f.nadel,act(){ S.f.nadel=1; give('nadel'); sfx('slide'); return 'Du stemmst die Füße gegen das Kissen und ziehst. Plopp! Die <b>Nähnadel</b> gehört dir – lang wie ein Speer.'; }},
  {id:'kissen',r:[0,715,240,290],act:()=>'Ein Nadelkissen aus rotem Samt. Weich wie ein Sofa. Du würdest am liebsten kurz darauf schlafen.'},
  {id:'fingerhut',r:[240,808,190,170],vis:()=>!S.f.hut,act(){ S.f.hut=1; give('fingerhut'); return 'Du rollst den <b>Fingerhut</b> zu dir herüber und stellst ihn auf. Er ist so groß wie ein Eimer.'; }},
  {id:'garn',r:[885,748,201,320],act:()=>'Eine Garnrolle, so groß wie ein Fass. Das Fadenende liegt lose auf dem Tisch.',
   use:{nadel(){ take('nadel'); give('nadelfaden'); sfx('slide'); return 'Du fädelst das Fadenende durch das Nadelöhr und knotest es fest. Jetzt hast du eine <b>Nadel mit Faden</b> – und der Faden auf der Rolle reicht ewig.'; }},
   no:{fingerhut:'Den Faden in den Fingerhut wickeln? Das gibt ein Knäuel, kein Seil.',tinktur:'Im grünen Schein: weißer Faden, sehr viel weißer Faden.'}},
  {id:'kante',r:[0,1045,1086,150],act:()=>S.f.ritze?'Weit unten der Boden und das Mauseloch. Direkt vor dir: eine tiefe <b>Ritze</b> im Holz der Tischkante.':S.f.dark?'Unter der Tischkante: schwarze Tiefe. Du siehst nicht einmal, wie weit es hinuntergeht.':'Die Kerze beleuchtet nur die Tischplatte. Unter der Kante gähnt <b>schwarze Tiefe</b>. Da kletterst du nicht blind hinunter.',
   use:{tinktur(){ if(S.f.ritze) return 'Der Weg nach unten ist zu sehen. Jetzt brauchst du nur noch ein Seil.'; S.f.ritze=1; sfx('chime'); return 'Du hältst die leuchtende Tinktur über die Kante. Grünes Licht fällt in die Tiefe: Weit unten ist der Boden, dort das Mauseloch. Und direkt vor deinen Füßen klafft eine tiefe <b>Ritze</b> im Holz.'; },
        nadelfaden(){ if(!S.f.ritze) return 'Wohin damit? Es ist so dunkel, dass du nicht siehst, wo die Nadel halten könnte.'; S.f.down=1; take('nadelfaden'); sfx('slide'); setTimeout(()=>{ give('noten1'); sfx('chime'); },1600); setTimeout(win,3200); return 'Du rammst die Nadel tief in die Ritze. Sie sitzt fest. Dann packst du den Faden und lässt dich hinab – Hand über Hand, immer tiefer …'; },
        nadel(){ return S.f.ritze?'Die Nadel würde in der Ritze halten – aber woran willst du dann hinunterklettern?':'Im Dunkeln stocherst du mit der Nadel ins Leere.'; }},
   no:{fingerhut:'Den Fingerhut hinunterwerfen? Pling … pling … pling. Und dann ist er weg.',rezept:'Den Zettel als Fallschirm? Netter Gedanke. Lieber nicht.',flaeschchen:'Das leere Fläschchen leuchtet nicht.'}},
  {id:'loch',r:[540,1295,90,85],act:()=>'Ganz unten in der Wandvertäfelung: ein Mauseloch. Darin flackert ein winziges Licht.'}
 ],
 hint(){ const f=S.f;
  if(!f.zettel) return ['Im großen Rezeptbuch steckt etwas.','Tippe auf den Zettel, der unten aus dem Rezeptbuch ragt.'];
  if(!f.waage&&!f.nadel) return ['Das Fläschchen auf der Waage steht zu hoch. Die untere Schale ist zu schwer für dich.','Mit einem langen, dünnen Hebel könntest du das Gewicht herausschieben. Schau aufs Nadelkissen.','Nimm die Nadel aus dem Nadelkissen und benutze sie an der Waage.'];
  if(!f.waage) return ['Das Fläschchen steht zu hoch. Die untere Schale ist zu schwer.','Die Nadel ist ein guter Hebel.','Benutze die Nadel an der Waage.'];
  if(!f.dark) return f.hut?['Die Etiketten auf Ludmilas Flaschen sind leer. Was reimt Korvin über ihre Tinte?','Mondtinte sieht man nur im Dunkeln. Wie löschst du die Kerze?','Benutze den Fingerhut an der Kerze.']:['Die Etiketten auf Ludmilas Flaschen sind leer. Was reimt Korvin über ihre Tinte?','Mondtinte sieht man nur im Dunkeln. Neben dem Nadelkissen liegt etwas, das eine Flamme ersticken kann.','Nimm den Fingerhut und benutze ihn an der Kerze.'];
  if(!f.mix) return ['Lies den Rezeptzettel: Welche Zeichen stehen bei der ersten Zutat?','Jedes Zeichen ist ein Fingerhut voll – aus der Flasche, auf der dasselbe Zeichen leuchtet.',`Zweimal aus der Flasche mit ${sym('merkur')} (Mitte), einmal aus der mit ${sym('venus')} (ganz links).`];
  if(!f.tink) return ['Die Tinktur leuchtet im Tiegel. Du brauchst ein Gefäß mit Korken.','Benutze das Fläschchen am Tiegel.'];
  if(!f.ritze) return ['Unter der Tischkante ist es stockdunkel. Was leuchtet hier?','Halte die Smaragdtinktur an die Tischkante.'];
  if(!has('nadelfaden')) return ['Wie kommt jemand, der kleiner als ein Daumen ist, von einem Tisch herunter?','Ein Faden ist für dich ein Seil. Fädle ihn ein.','Benutze die Nadel an der Garnrolle.'];
  return ['Die Ritze an der Kante hält eine Nadel fest.','Benutze die Nadel mit Faden an der Tischkante.']; },
 end:['Kapitel 1 geschafft','Unten wartet schon Korvin. Er legt dir etwas vor die Füße: einen <b>Papierstreifen</b> mit Ludmilas Siegel. Statt Noten steht nur ein einziges Zeichen darauf.<br><br>„Krah! Ein Lied, ein Lied, in Stücke gerissen – der Golem, der Golem … das solltest du wissen.“<br><br>Aus dem Mauseloch dringt Licht. Und leises Piepsen.'],
 ov(f){ const d=f.dark?'_d':'';
  return [`<defs>
   <radialGradient id="alTeG"><stop offset="0" stop-color="#7dffb5" stop-opacity=".9"/><stop offset=".5" stop-color="#2fe27f" stop-opacity=".35"/><stop offset="1" stop-color="#2fe27f" stop-opacity="0"/></radialGradient>
   <filter id="alGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  ${f.nadel?`<image href="${A('p_nadel'+d+'.webp')}" x="40" y="560" width="110" height="215"/>`:''}
  ${f.hut?`<image href="${A('p_fingerhut'+d+'.webp')}" x="225" y="795" width="215" height="195"/>`:''}
  ${f.zettel?`<image href="${A('p_zettel'+d+'.webp')}" x="720" y="680" width="195" height="192"/>`:''}
  ${f.waage?`<image href="${A('p_waage'+d+'.webp')}" x="0" y="270" width="435" height="470"/>`:''}
  ${f.mix&&!f.tink?`<ellipse cx="517" cy="552" rx="120" ry="45" fill="url(#alTeG)" class="flicker"/><ellipse cx="517" cy="551" rx="84" ry="15" fill="#3ff08f" opacity=".85"/>`:''}
  ${f.dark?`<g filter="url(#alGlow)" class="flicker" color="#e9fff2">${FLASCHEN.map((p,k)=>`<g transform="translate(${ETIKETT[k][0]-15} ${ETIKETT[k][1]-15}) scale(.75)" fill="none" stroke="#e9fff2" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${PL[p].replace('fill="currentColor"','fill="#e9fff2"')}</g>`).join('')}</g>`:''}
  ${f.ritze?`<path d="M440 1066q8 6 14 3t16 6" stroke="#8dffbf" stroke-width="3" fill="none" opacity=".8" class="flicker"/>`:''}
  ${f.down?`<path d="M455 1072v376" stroke="#efe9dc" stroke-width="3"/><path d="M455 1050l6 26" stroke="#d9dde2" stroke-width="4" stroke-linecap="round"/><path d="M455 1072q120-30 260-52t200-40" stroke="#efe9dc" stroke-width="2.4" fill="none"/>`:''}`,
  `<defs>
   <radialGradient id="alCand" cx="713" cy="150" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".28"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
   <radialGradient id="alHand" cx="543" cy="1448" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#46ff9b" stop-opacity=".28"/><stop offset=".55" stop-color="#2fe27f" stop-opacity=".12"/><stop offset="1" stop-color="#2fe27f" stop-opacity="0"/></radialGradient>
  </defs>
  ${f.dark?'':`<rect width="${W}" height="${H}" fill="url(#alCand)" class="flicker"/><circle cx="713" cy="160" r="40" fill="#ffd98a" opacity=".25" class="flicker"/>`}
  ${(f.tink&&f.dark)?`<rect width="${W}" height="${H}" fill="url(#alHand)" class="flicker"/>`:''}`]; }
};
function kippen(){
 if(S.f.waage) return 'Die Waage ist schon gekippt.';
 S.f.waage=1; give('flaeschchen'); sfx('slide');
 return 'Du stemmst die Nadel unter das Gewicht – es poltert aus der Schale! Die Waage kippt, und das <b>Fläschchen</b> rollt dir vor die Füße.';
}

return {
 id:'die-alchemistin',
 title:'Die Alchemistin von Prag',
 genre:'Fantasy',
 tagline:'Prag, 1601. Ein missglückter Trank, ein Rabe, der in Reimen spricht – und du bist plötzlich kleiner als ein Daumen.',
 cover:A('cover.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1,R2,R3,R4,R5],
 firstMsg:'Tippe auf Dinge, um sie zu untersuchen.'
};
}
