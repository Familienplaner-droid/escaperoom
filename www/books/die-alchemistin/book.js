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
 <p>${n<5?tf('{0} von 5 Streifen eines Notenblatts. Ludmilas Siegel ist darauf. Statt Noten steht auf jedem Streifen nur ein Zeichen.',n):''}</p></div>`;
}

/* ================= GEGENSTÄNDE ================= */
const ITEMS={
 rezept:{n:'Ludmilas Rezeptzettel',i:'rezept.png',paper:['Ludmilas Rezeptzettel',rezeptHTML()]},
 fingerhut:{n:'Fingerhut',i:'fingerhut.png',d:'Ludmilas silberner Fingerhut. Für dich ist er Eimer, Helm und Messbecher zugleich.'},
 nadel:{n:'Nähnadel',i:'nadel.png',d:'Eine Nähnadel, so lang wie ein Speer. Fest und ein bisschen biegsam – ein guter Hebel.'},
 nadelfaden:{n:'Nadel mit Faden',i:'nadelfaden.png',d:'Die Nadel, eingefädelt mit dem Faden der Garnrolle. Der Faden rollt sich ab, so lang du willst.'},
 flaeschchen:{n:'Leeres Fläschchen',i:'flaeschchen.png',d:'Ein Probierfläschchen mit Korken. Für dich ist es so groß wie eine Kanne – aber du kannst es gerade noch tragen.'},
 tinktur:{n:'Smaragdtinktur',i:'tinktur.png',d:'Die erste Zutat für den Wachstrank. Sie leuchtet grün wie eine kleine Laterne.'},
 noten1:{n:'Notenstreifen (1/5)',i:'noten.png',paper:['Ein Notenstreifen',streifenHTML(1)]}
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
 soon:'Kapitel 2: Die Mäusegänge – bald verfügbar',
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
 cover:A('labor.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1],
 firstMsg:'Tippe auf Dinge, um sie zu untersuchen.'
};
}
