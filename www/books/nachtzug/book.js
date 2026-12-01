// Nachtzug nach Triest – Buch 5 (Krimi)
// Konzept und Rätselketten: docs/buecher/05-nachtzug.md
export default function nachtzug(api){
const {tr,tf,lang,S,give,take,has,say,sfx,tone,render,win,openLock,openSafe,openPaper,openPaperHTML,flash,cutStyle,room,dialog,closeDialog}=api;
const A=name=>'books/nachtzug/img/'+name;
const W=1086, H=1448;
const img=(src,st='')=>`<img src="${A(src)}" alt="" style="${st}">`;

/* ================= ROTE FÄDEN ================= */
// Fahrplan D 211: [Bahnhof, an, ab]. Zeilennummer = Index + 1 (wird in Kap. 4 gebraucht).
const FAHRPLAN=[
 ['Wien Südbahnhof','','21:05'],['Wiener Neustadt','21:48','21:51'],['Gloggnitz','22:28','22:31'],['Payerbach-Reichenau','22:39','22:42'],
 ['Semmering','23:44','23:47'],['Mürzzuschlag','0:10','0:15'],['Bruck an der Mur','0:58','1:03'],['Graz','1:42','1:50'],
 ['Spielfeld-Straß','2:35','3:05'],['Maribor','3:20','3:28'],['Zidani Most','4:31','4:36'],['Ljubljana','5:18','5:30'],
 ['Postumia','6:38','6:55'],['Villa Opicina','7:22','7:25'],['Trieste Centrale','7:48','']
];
const GRENZE={8:1,12:1}; // Grenzbahnhöfe (Index)
const papier=inner=>`<div style="background:url(${A('papier.jpg')}) center/cover;margin:-18px;padding:16px 14px;border-radius:6px;font-style:normal">${inner}</div>`;
function fahrplanHTML(){
 const th=(al='center')=>`style="text-align:${al};border-bottom:1.5px solid #3b3a52;padding:3px 4px;font:600 11px Georgia,serif;letter-spacing:.04em;text-transform:uppercase;color:#3b3a52"`;
 return papier(`<div style="text-align:center;font:700 17px Georgia,serif;color:#2c2b44;letter-spacing:.06em">D 211</div>
 <div style="text-align:center;font:italic 13px Georgia,serif;color:#4a4560;margin-bottom:8px">Wien – Trieste · ${tr('Schlafwagen · Speisewagen')}</div>
 <table style="width:100%;border-collapse:collapse;font:13.5px/1.25 Georgia,serif;color:#2a2416">
 <tr><th ${th()}>${tr('Nr.')}</th><th ${th('left')}>${tr('Bahnhof')}</th><th ${th('right')}>${tr('an')}</th><th ${th('right')}>${tr('ab')}</th></tr>
 ${FAHRPLAN.map(([n,an,ab],k)=>`<tr style="${k%2?'background:#0000000a':''}"><td style="text-align:center;padding:2px 4px;color:#6a6070;font-size:12px">${k+1}</td><td style="padding:2px 4px">${n}${GRENZE[k]?` <span style="font-size:11px;color:#7a3020">(${tr('Grenze')})</span>`:''}</td><td style="text-align:right;padding:2px 6px;font-variant-numeric:tabular-nums">${an||'–'}</td><td style="text-align:right;padding:2px 6px;font-variant-numeric:tabular-nums">${ab||'–'}</td></tr>`).join('')}
 </table>`);
}
// Streckenkarte der Semmeringbahn: Bahnhöfe als Punkte, Tunnel als schwarze Bögen
function streckeHTML(){
 const st=[[30,'Payerbach-Reichenau',1,'start'],[118,'Breitenstein',1],[210,'Semmering',-1],[288,'Steinhaus',1],[334,'Mürzzuschlag',1,'end']];
 const y=x=>x<210?172-(x-30)*.56:71+(x-210)*.5;               // Steigung bis zum Scheitel, dann bergab
 const tun=[[92,100],[140,147],[154,160],[184,191],[216,264]];  // der letzte: der lange Scheiteltunnel
 const seg=([a,b])=>{ const pts=[]; for(let x=a;x<=b;x+=2) pts.push(`${x},${y(x).toFixed(1)}`); return pts.join(' '); };
 return papier(`<div style="text-align:center;font:700 17px Georgia,serif;color:#2c2b44;letter-spacing:.06em">${tr('Semmeringbahn')}</div>
 <svg viewBox="0 0 360 215" style="width:100%;display:block">
  <path d="M0 190 L35 150 L70 165 L110 95 L140 120 L180 60 L205 85 L230 38 L260 70 L295 55 L325 95 L360 80 L360 215 L0 215z" fill="#cdbb96" opacity=".5"/>
  <path d="M0 205 L45 178 L90 190 L140 145 L180 160 L225 118 L270 140 L310 132 L360 158 L360 215 L0 215z" fill="#b9a47c" opacity=".5"/>
  <polyline points="${seg([16,346])}" fill="none" stroke="#3a3348" stroke-width="2.4" stroke-dasharray="6 3"/>
  ${tun.map(t=>`<polyline points="${seg(t)}" fill="none" stroke="#141018" stroke-width="8" stroke-linecap="round"/>`).join('')}
  ${st.map(([x,n,o,an])=>{ const big=n==='Semmering'; return `<circle cx="${x}" cy="${y(x)}" r="${big?5.5:4.5}" fill="#fff8e6" stroke="#2c2b44" stroke-width="2"/><text x="${an==='start'?x-8:an==='end'?x+8:x}" y="${y(x)+(o>0?26:-14)}" font-family="Georgia,serif" font-size="${big?18:14}" font-weight="${big?700:400}" fill="#2c2b44" text-anchor="${an||'middle'}">${n}</text>`; }).join('')}
 </svg>
 <div style="display:flex;gap:14px;justify-content:center;font:12.5px Georgia,serif;color:#3b3a52;margin-top:2px">
  <span><svg width="26" height="10"><line x1="2" y1="5" x2="24" y2="5" stroke="#141018" stroke-width="7" stroke-linecap="round"/></svg> ${tr('Tunnel')}</span>
  <span><svg width="12" height="12"><circle cx="6" cy="6" r="4" fill="#fff8e6" stroke="#2c2b44" stroke-width="2"/></svg> ${tr('Bahnhof')}</span></div>`);
}
// Mila's Notizbuch: wächst Kapitel für Kapitel
function notizHTML(){
 const p=t=>`<p style="margin:0 0 9px">${tr(t)}</p>`, h=t=>`<p style="margin:12px 0 4px;font:700 14px Georgia,serif;font-style:normal;color:#5a1e1e">${tr(t)}</p>`;
 let s=p('Mittwoch, 21. Oktober 1936. Nachtzug D 211, Wien – Triest.')
  +p('Abendessen im Speisewagen. Die Gräfin hat mein Interview abgelehnt – „keine Zeitungen“. Um 22:45 Geschrei aus dem Salonwagen: Die <b>Träne von Ragusa</b> ist weg.')
  +p('Und neben der leeren Schatulle lag <b>mein grüner Füller</b>. Beim Abendessen lag er noch neben meinem Teller! Jetzt bin ich die Diebin. Der Schaffner hat mich eingeschlossen. In Triest wartet die Polizei.')
  +h('Mitreisende')
  +p('<b>Gräfin Ilona Varga</b> – die Besitzerin. Elegant, kühl, kirschroter Lippenstift.')
  +p('<b>Anton Weiss</b> – ihr Sekretär. Schüchtern. Hat mir beim Essen zugenickt, als wollte er etwas sagen.')
  +p('<b>Major a. D. Konrad Hollenstein</b> – laut, Zigarre. Man munkelt von Spielschulden.')
  +p('<b>Lucia Ferri</b> – Opernsängerin aus Triest, fährt weiter nach Venedig.')
  +p('<b>Dr. Felix Lenz</b> – Donau-Versicherung. Soll den Diamanten bewachen. Schöne Bewachung.');
 if(S.room===0&&S.f.gitter) s+=h('Neu')+p('Jemand will mir helfen: „Ein Freund“. Er schreibt vom <b>langen Tunnel</b>.');
 if(S.room===0&&S.f.fahrplan) s+=p('Das Nachbarabteil gehört <b>Anton Weiss</b>. Ob er der Freund ist?');
 return s;
}

/* ================= GEGENSTÄNDE ================= */
const ITEMS={
 notizbuch:{n:'Notizbuch',i:'notizbuch.png',get paper(){ return ['Milas Notizbuch',notizHTML()]; }},
 fahrplan:{n:'Fahrplan',i:'fahrplan.png',get paper(){ return ['Fahrplan',fahrplanHTML()]; }},
 muenze:{n:'Münze',i:'muenze.png',d:'Ein Schilling mit Edelweiß. Dünn und fest – der Rand passt genau in einen Schraubenschlitz.'},
 zettel1:{n:'Zettel',i:'zettel.png',paper:['Ein Zettel aus dem Lüftungsgitter','Fräulein Novak,<br><br>ich weiß, dass Sie es nicht waren. Ihr Füller wurde Ihnen gestohlen. Kommen Sie in den <b>Speisewagen</b> – dort finden Sie mehr.<br><br>Das Abteil neben Ihnen ist leer.<br><br>Der Schaffner verlässt seinen Platz nur ein einziges Mal: im <b>langen Tunnel</b>. Dann muss er alle Gangfenster schließen, wegen des Rauchs.<br><br>– Ein Freund']},
 puderdose:{n:'Puderdose',i:'puderdose.png',d:'Deine Puderdose. Im Deckel steckt ein kleiner, runder Spiegel.'},
 schuhloeffel:{n:'Schuhlöffel',i:'schuhloeffel.png',d:'Ein langer, flacher Schuhlöffel aus Messing. Dünn genug, um unter einer Tür durchzupassen.'}
};

/* ================= KAPITEL 1: DAS ABTEIL ================= */
const NOW=[23,31];              // Uhrzeit im Abteil
const OK_MIN=23*60+47, OK_MAX=23*60+49;   // Semmering ab 23:47, dahinter der lange Tunnel
let weckLock=0, weck=[23,3,0];  // Stunde, Zehnerminute, Minute
function zeiger(h,m,len,w,col,extra=''){ const a=((h%12)+m/60)*30; return `<line x1="360" y1="344" x2="${360+len*Math.sin(a*Math.PI/180)}" y2="${344-len*Math.cos(a*Math.PI/180)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`; }
function minutenZeiger(m,len,w,col){ const a=m*6; return `<line x1="360" y1="344" x2="${360+len*Math.sin(a*Math.PI/180)}" y2="${344-len*Math.cos(a*Math.PI/180)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; }
function zifferblatt(ah,am){
 const z=[...Array(12)].map((_,k)=>{ const n=k||12, a=n*30*Math.PI/180; return `<text x="${360+132*Math.sin(a)}" y="${344-132*Math.cos(a)+11}" text-anchor="middle" font-family="Georgia,serif" font-size="32" fill="#3a2c18">${n}</text>`; }).join('');
 const s=[...Array(60)].map((_,k)=>{ const a=k*6*Math.PI/180, r1=k%5?160:152; return `<line x1="${360+r1*Math.sin(a)}" y1="${344-r1*Math.cos(a)}" x2="${360+166*Math.sin(a)}" y2="${344-166*Math.cos(a)}" stroke="#5a4628" stroke-width="${k%5?1.5:3}"/>`; }).join('');
 const alarm=ah==null?'':`<g opacity=".95">${zeiger(ah,am,118,5,'#b3261e')}<circle cx="${360+118*Math.sin(((ah%12)+am/60)*30*Math.PI/180)}" cy="${344-118*Math.cos(((ah%12)+am/60)*30*Math.PI/180)}" r="7" fill="#b3261e"/></g>`;
 return `<svg viewBox="0 0 720 720" style="position:absolute;inset:0;width:100%;height:100%">${s}${z}${alarm}
  ${zeiger(NOW[0],NOW[1],88,10,'#1d1a16')}${minutenZeiger(NOW[1],128,7,'#1d1a16')}<circle cx="360" cy="344" r="10" fill="#a07c3a" stroke="#3a2c18" stroke-width="2"/></svg>`;
}
const fmt=([h,t,m])=>`${h}:${t}${m}`;
function openWecker(){
 const can=S.f.tuer&&!S.f.weck;
 const body=dialog('Reisewecker',`<p class="small" style="margin-top:0">${can?'Wann willst du los? Stell die Weckzeit ein. Den Wecker steckst du unters Kissen – das Summen hört nur du.':'Dein Reisewecker. Die Leuchtzeiger zeigen <b>23:31</b>.'}</p>
 <div class="nzWk" style="position:relative;border-radius:12px;overflow:hidden;aspect-ratio:1">${img('wecker.jpg','width:100%;display:block')}<div class="nzFace"></div></div>
 ${can?`<div style="display:flex;justify-content:center;align-items:center;gap:6px;margin:10px 0 4px;font:700 26px Georgia,serif;color:var(--amber)">
  ${[0,1,2].map(k=>`${k===1?'<span>:</span>':''}<div style="display:flex;flex-direction:column;align-items:center"><button class="btn nzW" data-k="${k}" data-d="1" style="min-width:0;min-height:38px;width:52px;padding:0;margin:2px 0;font-size:15px">▲</button><span class="nzD" style="min-width:${k?22:40}px;text-align:center">0</span><button class="btn nzW" data-k="${k}" data-d="-1" style="min-width:0;min-height:38px;width:52px;padding:0;margin:2px 0;font-size:15px">▼</button></div>`).join('')}</div>
  <button class="btn pri nzSet">${tr('Wecker stellen')}</button><p class="nzMsg small" style="min-height:2.6em"></p>`:''}`,'Zurück');
 const face=body.querySelector('.nzFace'); face.style.cssText='position:absolute;inset:0';
 const draw=()=>{ face.innerHTML=zifferblatt(can?weck[0]:null,can?weck[1]*10+weck[2]:0);
  body.querySelectorAll('.nzD').forEach((d,k)=>d.textContent=k?weck[k]:weck[0]); };
 draw(); if(!can) return;
 const msg=body.querySelector('.nzMsg');
 body.addEventListener('click',e=>{
  const b=e.target.closest('.nzW');
  if(b){ const k=+b.dataset.k, n=[24,6,10][k]; weck[k]=(weck[k]+(+b.dataset.d)+n)%n; sfx('click'); draw(); msg.textContent=''; return; }
  if(!e.target.closest('.nzSet')) return;
  if(Date.now()<weckLock){ msg.textContent=tr('Du zögerst noch. Rechne lieber noch einmal nach.'); return; }
  const t=weck[0]*60+weck[1]*10+weck[2];
  if(t>=OK_MIN&&t<=OK_MAX){ S.f.weck=1; sfx('chime'); render(); closeDialog();
   say(tf('Du stellst den Wecker auf <b>{0}</b>, schiebst ihn unters Kissen und wartest im Dunkeln … Der Zug hält in Semmering. Dann ruckt er wieder an – und taucht in den Tunnel.',fmt(weck)));
   setTimeout(win,3200); return; }
  sfx('no'); weckLock=Date.now()+5000;
  msg.innerHTML=tr('Du rechnest noch einmal nach … Nein. Um diese Zeit sitzt der Schaffner bestimmt auf seinem Klappsitz im Gang. Das wäre viel zu riskant.');
 });
}
function openSpiegel(){
 dialog('Im Spiegel',`<div style="border-radius:12px;overflow:hidden">${img('spiegel.jpg','width:100%;display:block')}</div><p>Du schiebst die offene Puderdose flach an den Spalt und kippst den Spiegel. Auf der anderen Seite, ganz unten an der Tür: ein <b>Fußriegel</b> aus Messing, fest in seine Öse geschoben.</p>`);
}

const R1={
 title:'Das Abteil', chapter:'Kapitel 1', img:A('abteil.jpg'), imgFor:f=>A(f.dark?'abteil_d.jpg':'abteil.jpg'), introImg:A('intro1.jpg'),
 intro:['Oktober 1936. Der Nachtzug D 211 von Wien nach Triest kriecht durch die Nacht den Semmering hinauf.','Vor einer Stunde ist im Salonwagen die „Träne von Ragusa“ verschwunden – der berühmte Diamant der Gräfin Varga.','Neben der leeren Schatulle fand man einen grünen Füller. Deinen.','Der Schaffner hat dich in dein Abteil gesperrt. In Triest wartet bei Sonnenaufgang die Polizei.','Du bist Mila Novak, Reporterin. Und du hast nichts gestohlen.'],
 onStart(){ give('notizbuch'); },
 firstMsg:'Eingesperrt. Bei dir: dein <b>Notizbuch</b>. Tippe es unten zweimal an, um es zu lesen.',
 soon:'Kapitel 2: Der Speisewagen – bald verfügbar',
 combos:[],
 comboNo:{
  'fahrplan+zettel1':'Der Zettel sagt, <i>was</i> passiert, der Fahrplan, <i>wann</i> der Zug wo ist. Fehlt nur noch, <i>wo</i> der lange Tunnel liegt.',
  'muenze+puderdose':'Mit der Münze den Spiegel polieren? Er ist sauber genug.',
  'puderdose+schuhloeffel':'Spiegel und Schuhlöffel. Klingt nach einem Trick – aber beides gehört an die Tür, nicht zusammen.',
  'notizbuch+zettel1':'Du legst den Zettel ins Notizbuch. Die Schrift ist sauber und schräg. Ein Mann, vermutlich.'
 },
 cuts:[],
 hot:[
  {id:'gitter',r:[8,0,150,245],
   act:()=>S.f.gitter?'Hinter dem Gitter ist nur ein Luftschacht zum Gang. Viel zu klein für dich.':'Ein Lüftungsgitter aus Messing, mit vier <b>Schlitzschrauben</b> festgeschraubt. Zwischen den Lamellen klemmt ein <b>Papierzipfel</b> – jemand hat ihn vom Gang aus hineingeschoben. Mit den Fingern bekommst du ihn nicht zu fassen.',
   no:{schuhloeffel:'Du stocherst mit dem Schuhlöffel zwischen den Lamellen. Der Zettel rutscht nur tiefer hinein.',puderdose:'Im Spiegel siehst du: Hinter dem Gitter steckt tatsächlich ein zusammengefalteter Zettel.',notizbuch:'Das Notizbuch ist zu dick für die Lamellen.'},
   use:{muenze(){ if(S.f.gitter) return 'Das Gitter ist schon ab.'; S.f.gitter=1; take('muenze'); give('zettel1'); sfx('slide');
    return 'Die Münze passt genau in die Schlitze. Schraube für Schraube … das Gitter löst sich. Der Zettel fällt dir entgegen: Er ist an <b>dich</b> adressiert.'; }}},
  {id:'gangtuer',r:[0,255,150,880],
   act(){ S.f.klopf=(S.f.klopf||0)+1; return ['Du rüttelst an der Klinke. Abgeschlossen. Draußen knarrt ein Klappsitz. „Ruhe da drin, Fräulein! In Triest können Sie der Polizei alles erzählen.“','Du klopfst. Der Schaffner hustet. „Ich bin die ganze Nacht hier. Schlafen Sie.“','Die Gangtür schließt unten dicht ab. Und davor sitzt der Schaffner. So kommst du nicht hinaus.'][Math.min(S.f.klopf,3)-1]; },
   no:{muenze:'Du schiebst die Münze in den Türschlitz. „Behalten Sie Ihr Geld, Fräulein!“, brummt der Schaffner.',schuhloeffel:'Unter der Gangtür ist kein Spalt. Und davor sitzt der Schaffner.',puderdose:'Unter der Gangtür ist kein Spalt, durch den der Spiegel sehen könnte.',zettel1:'Den Zettel zurück auf den Gang schieben? Dann findet ihn der Schaffner.',fahrplan:'Der Schaffner liest keine Fahrpläne vor, schon gar nicht für Diebinnen.'}},
  {id:'lampe',r:[440,0,210,150],act:()=>'Die Deckenlampe. Der Schalter ist links an der Wand, neben dem Mantel.'},
  {id:'mantel',r:[206,345,107,630],act(){ if(!S.f.dose){ S.f.dose=1; give('puderdose'); return 'Du durchsuchst deinen Mantel. In der Tasche: deine <b>Puderdose</b>. Und natürlich kein Füller.'; } return 'Dein Wollmantel. Nur noch ein Taschentuch und die Fahrkarte nach Triest.'; }},
  {id:'schalter',r:[146,466,58,94],act(){ S.f.dark=!S.f.dark; sfx('click');
   if(S.f.dark&&!S.f.spalt){ S.f.spalt=1; return 'Klick. Nur noch blaues Nachtlicht. Und plötzlich: Unter der <b>Verbindungstür</b> leuchtet ein <b>Lichtstreifen</b>. Drüben brennt Licht – da unten ist ein Spalt!'; }
   return S.f.dark?'Klick. Blaues Nachtlicht. Unter der Verbindungstür leuchtet der Lichtstreifen.':'Klick. Das Deckenlicht geht wieder an.'; }},
  {id:'bild',r:[262,366,112,202],act(){ openPaperHTML('Streckenkarte',streckeHTML()); return 'Unter dem gerahmten Panorama steckt eine kleine Karte der Strecke über den Semmering.'; }},
  {id:'fenster',r:[378,308,268,358],act:()=>S.f.dark?'Im Dunkeln siehst du draußen mehr: Mondlicht auf Schnee, ein steinerner Viadukt, und weit oben die Lichter eines Bahnhofs.':'Der Zug windet sich in Kehren den Berg hinauf. Unten im Mondlicht ein steinerner Viadukt. Das Fenster lässt sich nur einen Spalt öffnen.',
   no:{muenze:'Eine Münze aus dem Fenster werfen und sich etwas wünschen? Lieber nicht.',zettel1:'Den Zettel aus dem Fenster werfen? Dann wärst du deinen einzigen Freund los.'}},
  {id:'tisch',r:[340,752,288,100],act:()=>'Ein Klapptischchen aus Mahagoni. Eine Karaffe, dein Reisewecker'+(S.f.muenze?'.':' und eine Münze.')},
  {id:'muenze',r:[470,725,66,48],vis:()=>!S.f.muenze,act(){ S.f.muenze=1; give('muenze'); return 'Eine <b>Münze</b> – das Trinkgeld, das du dem Schaffner geben wolltest. Er hat es liegen lassen. „Von einer Diebin nehme ich nichts.“'; }},
  {id:'karaffe',r:[526,626,60,126],act:()=>'Eine Karaffe mit Wasser. Sie klirrt leise im Takt der Schienen.'},
  {id:'wecker',r:[388,676,92,82],act(){ openWecker(); return S.f.tuer?'Dein Reisewecker. Jetzt fehlt nur noch die richtige Zeit.':'Dein Reisewecker. Es ist <b>23:31</b>.'; },
   no:{fahrplan:'Fahrplan und Wecker – das gehört zusammen. Aber erst einmal musst du überhaupt aus dem Abteil kommen.'}},
  {id:'vtuer',r:[652,338,98,652],vis:()=>!S.f.tuer,
   act(){ if(!S.f.spalt) return 'Eine schmale Verbindungstür zum Nachbarabteil. Dein Riegel ist offen – trotzdem rührt sie sich nicht. Sie muss <b>von drüben</b> verriegelt sein.';
    return 'Die Verbindungstür ist von drüben verriegelt. Unten ist ein schmaler <b>Spalt</b>'+(S.f.dark?', durch den Licht fällt.':'.')+(S.f.riegel?' Dahinter sitzt der Fußriegel.':''); },
   no:{muenze:'Die Münze rutscht unter der Tür durch … und kullert drüben davon. Zum Glück hast du sie noch rechtzeitig festgehalten.',notizbuch:'Das Notizbuch passt nicht durch den Spalt.',zettel1:'Du schiebst den Zettel unter der Tür hindurch und ziehst ihn wieder zurück. Dabei spürst du: Der Spalt ist breit genug für etwas Flaches.'},
   use:{puderdose(){ if(!S.f.spalt) return 'Du hältst den Spiegel an die Tür. Du siehst … eine Tür. Unten scheint sie dicht zu schließen.';
     S.f.riegel=1; openSpiegel(); return 'Im Spiegel: ein <b>Fußriegel</b> auf der anderen Seite. Wenn man ihn nur zurückschieben könnte …'; },
    schuhloeffel(){ if(!S.f.spalt) return 'Wo soll der Schuhlöffel durch? Die Tür scheint unten dicht zu schließen.';
     if(!S.f.riegel) return 'Du schiebst den Schuhlöffel durch den Spalt und stocherst blind herum. Wo sitzt der Riegel überhaupt? Du müsstest auf die andere Seite <b>sehen</b> können.';
     S.f.tuer=1; take('schuhloeffel'); sfx('door'); return 'Du schiebst den Schuhlöffel flach unter der Tür hindurch, tastest nach dem Knauf des Riegels … ein Ruck, ein Klacken. Die Verbindungstür schwingt auf!'; }}},
  {id:'nachbar',r:[652,338,98,652],vis:()=>S.f.tuer,act(){
   if(!S.f.fahrplan){ S.f.fahrplan=1; give('fahrplan'); return 'Das Nachbarabteil ist leer und ordentlich. Auf dem Koffer ein Monogramm: <b>A. W.</b> – Anton Weiss, der Sekretär der Gräfin! Auf dem Tischchen liegt ein <b>Fahrplan</b>. Du steckst ihn ein.'; }
   return 'Antons Abteil. Die Gangtür drüben ist nicht abgeschlossen. Aber am Ende des Gangs sitzt der Schaffner und wacht.'; }},
  {id:'waschtisch',r:[742,628,140,232],act:()=>'Ein kleines Waschbecken aus Marmor. Seife mit dem Wappen der Schlafwagengesellschaft.',no:{puderdose:'Puder auffrischen? Später. Erst musst du hier raus.'}},
  {id:'spiegel',r:[768,368,84,192],act:()=>'Im Spiegel: dein müdes Gesicht. Wie eine Diebin siehst du jedenfalls nicht aus.'},
  {id:'netz',r:[838,178,248,282],act:()=>'Im Gepäcknetz: dein Koffer und deine Hutschachtel. Kleider, Schreibpapier, ein Reiseführer, ein Hut mit Feder. Nichts, was dich hier herausbringt.'},
  {id:'bett',r:[742,730,344,700],act:()=>S.f.tuer?'Unter dem Kissen hört man einen Wecker kaum.':'Das Bett ist frisch bezogen. An Schlaf ist nicht zu denken.'},
  {id:'schuhe',r:[640,1092,165,108],act:()=>'Deine Schuhe. Für eine Flucht über den Gang wären Strümpfe leiser.'},
  {id:'loeffel',r:[700,1185,160,110],vis:()=>!S.f.loeffel,act(){ S.f.loeffel=1; give('schuhloeffel'); return 'Du nimmst den <b>Schuhlöffel</b>. Lang, flach, aus Messing.'; }}
 ],
 hint(){ const f=S.f;
  if(!f.muenze&&!f.gitter) return ['Über der Gangtür klemmt etwas im Lüftungsgitter.','Das Gitter ist mit Schlitzschrauben befestigt. Was passt in so einen Schlitz?','Nimm die Münze vom Klapptisch und benutze sie am Lüftungsgitter.'];
  if(!f.gitter) return ['Das Lüftungsgitter ist mit Schlitzschrauben befestigt.','Benutze die Münze am Lüftungsgitter.'];
  if(!f.spalt) return ['Der Zettel sagt: Das Abteil nebenan ist leer. Wie kommst du dorthin?','Die Verbindungstür ist von drüben verriegelt. Im Hellen siehst du an ihr nichts Besonderes.','Schalte das Licht aus (Schalter links an der Wand) und schau dir die Verbindungstür an.'];
  if(!f.riegel&&!has('puderdose')) return ['Unter der Verbindungstür ist ein Spalt. Wie kannst du auf die andere Seite sehen?','Du hast etwas mit einem Spiegel dabei – im Mantel.','Nimm die Puderdose aus dem Mantel und benutze sie an der Verbindungstür.'];
  if(!f.riegel) return ['Wie kannst du durch den Spalt auf die andere Seite sehen?','Benutze die Puderdose (mit Spiegel) an der Verbindungstür.'];
  if(!f.tuer) return ['Drüben sitzt ein Fußriegel. Du brauchst etwas Langes und Flaches.','Schau bei deinen Schuhen.','Nimm den Schuhlöffel und benutze ihn an der Verbindungstür.'];
  if(!f.fahrplan) return ['Die Verbindungstür ist offen. Schau ins Nachbarabteil.','Tippe auf die offene Verbindungstür.'];
  return ['Der Schaffner geht nur im langen Tunnel weg. Wann ist der Zug dort?','Die Streckenkarte zeigt, wo der lange Tunnel beginnt – direkt hinter einem Bahnhof. Der Fahrplan sagt, wann der Zug dort abfährt.','Der lange Tunnel beginnt direkt hinter Semmering (ab 23:47). Stell den Wecker auf 23:47.']; },
 end:['Kapitel 1 geschafft','Unter dem Kissen summt der Wecker. Im selben Moment donnert der Zug in den Tunnel. Rauch beißt in der Nase, draußen auf dem Gang schlagen Fenster zu – der Schaffner ist am anderen Ende des Wagens.<br><br>Du huschst durch Antons Abteil hinaus. Der Klappsitz ist leer, seine Mütze liegt darauf. Am Ende des Gangs: die Tür zum <b>Speisewagen</b>. Dort hat alles angefangen.'],
 ov(f){ const s=f.dark?'_d':'';
  const P=(n,x,y,w,h)=>`<image href="${A(n+s+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [`<defs><radialGradient id="nzGlow"><stop offset="0" stop-color="#a6ffcf" stop-opacity=".55"/><stop offset="1" stop-color="#a6ffcf" stop-opacity="0"/></radialGradient>
   <radialGradient id="nzWarm"><stop offset="0" stop-color="#ffd690" stop-opacity=".35"/><stop offset="1" stop-color="#ffd690" stop-opacity="0"/></radialGradient></defs>
   ${f.gitter?P('p_gitter',0,0,175,262):''}${f.muenze?P('p_muenze',470,728,70,50):''}${f.loeffel?P('p_loeffel',690,1165,175,140):''}${f.tuer?P('p_tuer',636,330,134,675):''}`,
   f.dark?`<circle cx="432" cy="722" r="42" fill="url(#nzGlow)" class="flicker"/><ellipse cx="700" cy="${f.tuer?975:978}" rx="${f.tuer?90:60}" ry="16" fill="url(#nzWarm)" class="flicker"/>`
         :`<ellipse cx="543" cy="80" rx="170" ry="120" fill="url(#nzWarm)" class="flicker"/>`]; }
};

return {
 id:'nachtzug',
 title:'Nachtzug nach Triest',
 genre:'Krimi',
 tagline:'Herbst 1936. Ein gestohlener Diamant, ein falscher Verdacht – und nur eine Nacht bis Triest.',
 cover:A('abteil.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1],
 firstMsg:'Tippe auf Dinge, um sie zu untersuchen.'
};
}
