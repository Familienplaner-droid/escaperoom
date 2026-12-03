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
 const p=t=>`<p style="margin:0 0 9px">${tr(t)}</p>`, h=t=>`<p style="margin:0 0 8px;font:700 15px Georgia,serif;font-style:normal;color:#5a1e1e">${tr(t)}</p>`;
 const seiten=[];
 seiten.push(h('Mittwoch, 21. Oktober 1936')+p('Nachtzug D 211, Wien – Triest.')
  +p('Abendessen im Speisewagen. Die Gräfin hat mein Interview abgelehnt – „keine Zeitungen“. Um 22:45 Geschrei aus dem Salonwagen: Die <b>Träne von Ragusa</b> ist weg.')
  +p('Und neben der leeren Schatulle lag <b>mein grüner Füller</b>. Beim Abendessen lag er noch neben meinem Teller! Jetzt bin ich die Diebin. Der Schaffner hat mich eingeschlossen. In Triest wartet die Polizei.'));
 seiten.push(h('Mitreisende')
  +p('<b>Gräfin Ilona Varga</b> – die Besitzerin. Elegant, kühl, kirschroter Lippenstift.')
  +p('<b>Anton Weiss</b> – ihr Sekretär. Schüchtern. Hat mir beim Essen zugenickt, als wollte er etwas sagen.')
  +p('<b>Major a. D. Konrad Hollenstein</b> – laut, Zigarre. Man munkelt von Spielschulden.')
  +p('<b>Lucia Ferri</b> – Opernsängerin aus Triest, fährt weiter nach Venedig.')
  +p('<b>Dr. Felix Lenz</b> – Donau-Versicherung. Soll den Diamanten bewachen. Schöne Bewachung.'));
 if(S.room>0||S.f.gitter) seiten.push(h('Ein Freund?')+p('Jemand will mir helfen: „Ein Freund“. Er schreibt vom <b>langen Tunnel</b>.')
  +(S.room>0||S.f.fahrplan?p('Das Nachbarabteil gehört <b>Anton Weiss</b>. Ob er der Freund ist?'):''));
 if(S.room>=1) seiten.push(h('Beim Abendessen')
   +p('Ich saß an <b>Tisch 1, Platz 2</b>. Nach dem Hauptgang bin ich mit Kopfweh ins Abteil gegangen – noch <b>vor dem Dessert</b>. Mein Füller blieb auf dem Tisch liegen!')
   +p('<b>Die Gräfin</b> trinkt nur Champagner. Und dieser kirschrote Lippenstift …')
   +p('<b>Lucia Ferri</b> schont vor dem Auftritt in Triest ihre Stimme: kein Alkohol, nichts Kaltes.')
   +p('<b>Major Hollenstein</b>: Slibowitz und Zigarren, eine nach der anderen.')
   +p('<b>Dr. Lenz</b>: kein Alkohol im Dienst. Und Zucker rührt er nicht an – „wegen der Linie“.')
   +p('<b>Anton Weiss</b>: trinkt nie Alkohol, nascht aber wie ein Schuljunge.'));
 if(S.room>1||S.f.plan) seiten.push(h('Die Gräfin!')
   +p('<b>Beim Dessert saß die Gräfin direkt neben meinem Platz – neben meinem Füller!</b> Sie hat mit Lucia Ferri den Platz getauscht.')
   +(S.room>1||S.f.gelesen?p('Auf dem Löschblatt, in <b>grüner Tinte</b> – meiner Tinte: „Futter für Bijou in den Gepäckwagen. Postschloss: Abfahrt Graz.“'):''));
 if(S.room>=2&&(S.f.liste||S.f.halsband||S.room>2)){ let t='';
  if(S.room>2||S.f.halsband) t+=p('<b>Bijou</b>, der Hund der Gräfin, trägt ein rotes Halsband mit einem kleinen <b>Schlüssel</b> und einem funkelnden Glasstein.');
  if(S.room>2||S.f.liste) t+=p('Gepäckliste: Koffer <b>Nr. 23</b> (Gräfin Varga, nach Triest) <b>21 kg</b> · Koffer <b>Nr. 31</b> (L. Ferri, nach Venedig) <b>9 kg</b>.');
  if(S.room>2||S.f.w23||S.f.w31) t+=p(tf('Gewogen: Nr. 23 – {0} · Nr. 31 – {1}',S.room>2||S.f.w23?'9 kg':'?',S.room>2||S.f.w31?'21 kg':'?'));
  if(S.room>2||S.f.beweis) t+=p('<b>Die Anhänger sind vertauscht!</b> Der Koffer „Ferri“ gehört in Wahrheit der Gräfin. Er soll nach Venedig – unter falschem Namen.');
  if(S.room>2||S.f.telegramm) t+=p('Im Koffer: ein Telegramm von „B.“ aus Triest. Nur Zahlen: <b>4711 · 2316 · 14</b>. Ein Code?');
  seiten.push(h('Im Gepäckwagen')+t); }
 if(S.room>=3&&(S.f.anton||S.f.fach||S.f.decoded||S.room>3)){ let t='';
  if(S.room>3||S.f.anton) t+=p('Der Zettel in der Schreibmaschine ist mit „Ein Freund“ unterschrieben. <b>Der Freund ist Anton Weiss!</b>');
  if(S.room>3||S.f.fach) t+=p('Im Geheimfach: eine <b>Versicherungspolice</b> über 2 000 000 Schilling für die Träne – zahlbar bei Diebstahl. Abgeschlossen drei Wochen vor der Reise!');
  if(S.room>3||S.f.decoded) t+=p('Das Telegramm, entschlüsselt: <b>4711</b> = „Die Ware reist mit dem Hund“. <b>2316</b> = „Abholung im Gepäckwagen“. <b>14</b> = Zeile 14 im Fahrplan.');
  if(S.room>3||S.f.ort) t+=p('Zeile 14 im Fahrplan: <b>Villa Opicina</b>, an 7:22. Der letzte Halt vor Triest!');
  if(S.room>3||S.f.traene) t+=p('<b>Der „Glasstein“ an Bijous Halsband ist die Träne von Ragusa!</b> Unter der Lupe: der Einschluss in Form eines Sterns, genau wie in der Police beschrieben.');
  seiten.push(h('Im Salonwagen')+t); }
 if(S.room>=4){ let t=p('Zanetti glaubt mir nicht. Ein Richter würde drei Fragen stellen:')
   +p('<b>Gelegenheit:</b> Wer konnte meinen Füller nehmen – und hat damit geschrieben?')
   +p('<b>Motiv:</b> Warum sollte jemand seinen eigenen Diamanten stehlen?')
   +p('<b>Beute:</b> Wo ist die Träne jetzt?');
  if(S.f.beweise) t+=p('<b>Zanetti glaubt mir!</b> In Opicina gibt er dem Vorsteher ein Laternensignal. Aber welches?');
  seiten.push(h('Auf der Lok')+t); }
 const n=seiten.length, btn=(d,t)=>`<button class="nzBlatt" data-d="${d}" style="min-width:44px;min-height:40px;border-radius:10px;border:1px solid #8a6a3a;background:#efe0bd;color:#5a1e1e;font:700 20px Georgia,serif">${t}</button>`;
 return `<div class="nzBuch" data-n="${n}" data-s="${n-1}">
 <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;border-bottom:1px solid #b9a27a;padding-bottom:8px;font-style:normal">
 ${btn(-1,'‹')}<span class="nzSeitenzahl" style="font:13px Georgia,serif;color:#5a4a40">${tf('Seite {0} von {1}',n,n)}</span>${btn(1,'›')}</div>
 ${seiten.map((x,k)=>`<div class="nzSeite" style="${k===n-1?'':'display:none'}">${x}</div>`).join('')}</div>`;
}
// Umblättern im Notizbuch (ein Klick-Handler für das ganze Dokument, nur einmal angemeldet)
if(!window.__nzBlatt){ window.__nzBlatt=1; document.addEventListener('click',e=>{
 const b=e.target.closest('.nzBlatt'); if(!b) return; const buch=b.closest('.nzBuch'); const n=+buch.dataset.n;
 const s=Math.max(0,Math.min(n-1,+buch.dataset.s+(+b.dataset.d))); if(s===+buch.dataset.s) return; buch.dataset.s=s;
 buch.querySelectorAll('.nzSeite').forEach((x,k)=>x.style.display=k===s?'':'none');
 buch.querySelector('.nzSeitenzahl').textContent=tf('Seite {0} von {1}',s+1,n); sfx('click');
 buch.closest('.paper')?.scrollTo?.(0,0); }); }

/* ================= GEGENSTÄNDE ================= */
const ITEMS={
 notizbuch:{n:'Notizbuch',i:'notizbuch.png',get paper(){ return ['Milas Notizbuch',notizHTML()]; }},
 fahrplan:{n:'Fahrplan',i:'fahrplan.png',get paper(){ return ['Fahrplan',fahrplanHTML()]; }},
 muenze:{n:'Münze',i:'muenze.png',d:'Ein Schilling mit Edelweiß. Dünn und fest – der Rand passt genau in einen Schraubenschlitz.'},
 zettel1:{n:'Zettel',i:'zettel.png',paper:['Ein Zettel aus dem Lüftungsgitter','Fräulein Novak,<br><br>ich weiß, dass Sie es nicht waren. Ihr Füller wurde Ihnen gestohlen. Kommen Sie in den <b>Speisewagen</b> – dort finden Sie mehr.<br><br>Das Abteil neben Ihnen ist leer.<br><br>Der Schaffner verlässt seinen Platz nur ein einziges Mal: im <b>langen Tunnel</b>. Dann muss er alle Gangfenster schließen, wegen des Rauchs.<br><br>– Ein Freund']},
 puderdose:{n:'Puderdose',i:'puderdose.png',d:'Deine Puderdose. Im Deckel steckt ein kleiner, runder Spiegel.'},
 schuhloeffel:{n:'Schuhlöffel',i:'schuhloeffel.png',d:'Ein langer, flacher Schuhlöffel aus Messing. Dünn genug, um unter einer Tür durchzupassen.'},
 zettel2:{n:'Zettel',i:'zettel.png',paper:['Ein Zettel unter deiner Serviette','Fräulein Novak,<br><br>die Tischkarten lügen.<br><br>Fragen Sie sich, wer beim <b>Dessert</b> neben Ihrem Platz saß – neben Ihrem Füller.<br><br>– Ein Freund']},
 rechnungen:{n:'Rechnungen',i:'rechnungen.png',get paper(){ return ['Rechnungen vom Spieß',bonsHTML()]; }},
 streichhoelzer:{n:'Streichhölzer',i:'streichhoelzer.png',d:'Eine Schachtel Streichhölzer. Noch drei Stück darin.'},
 wurst:{n:'Wurst',i:'wurst.png',d:'Ein Stück Krakauer aus der Jause des Gepäckschaffners. Duftet kräftig.'},
 halsband:{n:'Halsband',i:'halsband.png',d:'Bijous rotes Halsband. Daran: ein kleiner Kofferschlüssel und ein tropfenförmiger, funkelnder Stein – Glas, vermutlich.'},
 telegramm:{n:'Telegramm',i:'telegramm.png',get paper(){ return ['Telegramm',telegrammHTML()]; }},
 lupe:{n:'Lupe',i:'lupe.png',d:'Antons Briefmarkenlupe aus Messing. Sie vergrößert stark.'},
 police:{n:'Versicherungspolice',i:'police.png',get paper(){ return ['Versicherungspolice',policeHTML()]; }},
 codebuch:{n:'Codebuch',i:'codebuch.png',get paper(){ return ['Telegrafen-Codebuch',codebuchHTML()]; }},
 handschuhe:{n:'Handschuhe',i:'handschuhe.png',d:'Dicke Lederhandschuhe des Heizers, schwarz vom Kohlenstaub. Damit fasst man heißes Eisen an.'},
 span:{n:'Span',i:'span.png',d:'Ein dünner Holzspan zum Anzünden.'},
 span_brennt:{n:'Brennender Span',i:'span_brennt.png',d:'Der Span brennt. Schnell, bevor er ausgeht!'},
 signalbuch:{n:'Signalbuch',i:'signalbuch.png',get paper(){ return ['Signalbuch',signalbuchHTML()]; }},
 loeschblatt:{n:'Löschblatt',i:'loeschblatt.png',get paper(){ return ['Löschblatt',loeschHTML(false)]; }}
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
 body.onclick=e=>{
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
 };
}
function openSpiegel(){
 dialog('Im Spiegel',`<div style="border-radius:12px;overflow:hidden">${img('spiegel.jpg','width:100%;display:block')}</div><p>${tr('Du schiebst die offene Puderdose flach an den Spalt und kippst den Spiegel. Auf der anderen Seite, ganz unten an der Tür: ein <b>Fußriegel</b> aus Messing, fest in seine Öse geschoben.')}</p>`);
}

const R1={
 title:'Das Abteil', chapter:'Kapitel 1', img:A('abteil.jpg'), imgFor:f=>A(f.dark?'abteil_d.jpg':'abteil.jpg'), introImg:A('intro1.jpg'),
 intro:['Oktober 1936. Der Nachtzug D 211 von Wien nach Triest kriecht durch die Nacht den Semmering hinauf.','Vor einer Stunde ist im Salonwagen die „Träne von Ragusa“ verschwunden – der berühmte Diamant der Gräfin Varga.','Neben der leeren Schatulle fand man einen grünen Füller. Deinen.','Der Schaffner hat dich in dein Abteil gesperrt. In Triest wartet bei Sonnenaufgang die Polizei.','Du bist Mila Novak, Reporterin. Und du hast nichts gestohlen.'],
 onStart(){ give('notizbuch'); },
 firstMsg:'Eingesperrt. Bei dir: dein <b>Notizbuch</b>. Tippe es unten zweimal an, um es zu lesen.',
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

/* ================= KAPITEL 2: DER SPEISEWAGEN ================= */
// Plätze: Tisch 1 = 1 (hinten Fenster), 2 (hinten Gang, Mila), 3 (vorn Fenster), 4 (vorn Gang); Tisch 2 = 5 (hinten), 6 (vorn).
// Sitzordnung beim Dessert (wahr) – die Tischkarten zeigen noch die alte: 1 Lucia, 5 Gräfin.
const LEUTE=['Gräfin','Lucia','Major','Lenz','Anton'];
const SITZ={1:'Gräfin',3:'Major',4:'Lenz',5:'Lucia',6:'Anton'};
const KARTE={1:'Lucia Ferri',2:'Mila Novak',3:'Major Hollenstein',4:'Dr. Felix Lenz',5:'Gräfin Varga',6:'Anton Weiss'};
const BONS=[[1,'1 Stück Sachertorte','½ Flasche Champagner'],[2,'1 Mokka – nicht serviert, Gast gegangen'],[3,'2 × Slibowitz','1 Virginia-Zigarre'],[4,'1 Mineralwasser'],[5,'1 Kamillentee mit Honig'],[6,'1 Himbeerlimonade','1 Apfelstrudel']];
const POST_CODE=['0','1','5','0'];   // Graz ab 1:50
function bonsHTML(){
 return papier(`<div style="text-align:center;font:700 15px Georgia,serif;color:#5a1e1e;letter-spacing:.05em">${tr('Speisewagen D 211')}</div>
 <div style="text-align:center;font:italic 13px Georgia,serif;color:#5a4a40;margin-bottom:8px">${tr('Dessert und Getränke, nach dem Hauptgang')}</div>
 ${BONS.map(([n,...z])=>`<div style="border-top:1px dashed #9a7a5a;padding:5px 2px;font:14px/1.35 Georgia,serif;color:#2a2416"><b style="color:#5a1e1e">${tf('Tisch {0} · Platz {1}',n<5?1:2,n)}</b><br>${z.map(x=>tr(x)).join('<br>')}</div>`).join('')}`);
}
// Löschblatt: grüne Schrift, spiegelverkehrt (im Spiegel lesbar)
function loeschHTML(lesbar){
 const zeilen=['Herr Ober – um 1 Uhr bitte','Futter für Bijou','in den Gepäckwagen.','Das Postschloss:','Abfahrt Graz!','I. V.'];
 const t=zeilen.map((z,k)=>`<text x="${k===5?520:70}" y="${120+k*62}" font-family="'Brush Script MT','Segoe Script','Lucida Handwriting',cursive" font-size="${k===4?46:38}" fill="#1f6b33" opacity="${lesbar?.92:.7}">${tr(z)}</text>`).join('');
 return `<div style="margin:-18px;position:relative;border-radius:6px;overflow:hidden">${img('loeschblatt_nah.jpg','width:100%;display:block')}
 <svg viewBox="0 0 720 540" style="position:absolute;inset:0;width:100%;height:100%"><g transform="${lesbar?'rotate(-3 360 270)':'translate(720 0) scale(-1 1) rotate(-3 360 270)'}">${t}</g></svg></div>
 <p style="margin:26px 0 0;font-style:normal">${tr(lesbar?'Im Spiegel der Puderdose wird die grüne Schrift lesbar.':'Rosa Löschpapier voller Kleckse. Darauf grüne Schrift – aber verkehrt herum. Spiegelschrift!')}</p>`;
}
const CHIP=[[23.1,41.9],[43,41.9],[21.2,68],[41.8,68],[79.8,41],[80.5,68]];
let plan={1:null,3:null,4:null,5:null,6:null}, planLock=0;
function openSitzplan(text){
 const body=dialog('Sitzplan beim Dessert',`${text?`<p class="small" style="margin-top:0">${text}</p>`:''}
 <p class="small" style="margin:4px 0 8px">${tr('Tippe auf einen Platz, um eine Person hinzusetzen. Platz 2 ist deiner.')}</p>
 <div style="position:relative;border-radius:12px;overflow:hidden">${img('tische.jpg','width:100%;display:block')}
 ${CHIP.map(([x,y],k)=>`<button class="nzChip" data-p="${k+1}" style="position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);min-width:15%;padding:2px 4px;border-radius:7px;border:1.5px solid #6b4a1e;background:#f6ecd2e6;color:#2a1c0c;font:700 11.5px/1.1 Georgia,serif;box-shadow:0 2px 6px #0008"></button>`).join('')}</div>
 <button class="btn pri nzPlanOk">${tr('Sitzplan prüfen')}</button><p class="nzPlanMsg small" style="min-height:2.6em"></p>`,'Zurück');
 const draw=()=>body.querySelectorAll('.nzChip').forEach(c=>{ const n=+c.dataset.p; c.innerHTML=`<small style="font-weight:400;opacity:.7">${n}</small><br>${n===2?tr('Mila'):plan[n]?tr(plan[n]):'?'}`; });
 draw(); const msg=body.querySelector('.nzPlanMsg');
 body.onclick=e=>{
  const c=e.target.closest('.nzChip');
  if(c){ const n=+c.dataset.p; if(n===2){ msg.textContent=tr('Das war dein Platz – bis du vor dem Dessert gegangen bist.'); return; }
   const k=plan[n]?LEUTE.indexOf(plan[n])+1:0; plan[n]=k<LEUTE.length?LEUTE[k]:null; sfx('click'); draw(); msg.textContent=''; return; }
  if(!e.target.closest('.nzPlanOk')) return;
  const v=Object.values(plan);
  if(v.includes(null)){ msg.textContent=tr('Es fehlen noch Personen. Jeder Platz war besetzt.'); return; }
  if(new Set(v).size<v.length){ msg.textContent=tr('Jede Person kann nur auf einem Platz sitzen.'); return; }
  if(Date.now()<planLock){ msg.textContent=tr('Lies lieber noch einmal in Ruhe nach.'); return; }
  if(Object.keys(SITZ).every(n=>plan[n]===SITZ[n])){ S.f.plan=1; sfx('chime'); closeDialog(); render();
   say('Natürlich! Beim Dessert hat die <b>Gräfin</b> mit Lucia Ferri den Platz getauscht – die Tischkarten zeigen noch die alte Ordnung. Die Gräfin saß direkt neben deinem leeren Platz. <b>Neben deinem Füller.</b>'); return; }
  sfx('no'); planLock=Date.now()+5000; msg.innerHTML=tr('Irgendetwas passt nicht zusammen. Vergleiche die Rechnungen, dein Notizbuch und die Reste auf den Tischen noch einmal.');
 };
}
function platz(n,rest){
 const text=tf('Tisch {0}, Platz {1}.',n<5?1:2,n)+' '+tr(rest)+' '+tf('Auf der Tischkarte steht: <b>{0}</b>.',KARTE[n]);
 if(n===2&&!S.f.zettel2){ S.f.zettel2=1; give('zettel2'); render(); return text+' '+tr('Unter deiner Serviette steckt ein <b>Zettel</b>!'); }
 if(has('rechnungen')&&!S.f.plan){ openSitzplan(text); return text; }
 return text;
}
const R2={
 title:'Der Speisewagen', chapter:'Kapitel 2', img:A('speisewagen.jpg'), introImg:A('intro2.jpg'),
 intro:['23:52. Der Zug hat den Tunnel verlassen und rollt hinunter ins Mürztal.','Der Speisewagen ist leer. Hinter einem Vorhang schnarcht der Kellner.','Hier lag dein Füller, als du vor dem Dessert gegangen bist. Wer hat ihn genommen?'],
 keep:['notizbuch','fahrplan','puderdose'],
 firstMsg:'Der Speisewagen nach dem Abendessen. Du hast an <b>Tisch 1, Platz 2</b> gesessen – hinten links, am Gang.',
 combos:[{a:'loeschblatt',b:'puderdose',t(){ S.f.gelesen=1; openPaperHTML('Im Spiegel',loeschHTML(true)); render(); return 'Im Spiegel steht da, in grüner Tinte: „Herr Ober – um 1 Uhr bitte Futter für Bijou in den Gepäckwagen. Das Postschloss: <b>Abfahrt Graz</b>! – I. V.“ <b>I. V. – Ilona Varga.</b> Und die Tinte ist grün. Deine Tinte.'; }}],
 comboNo:{
  'fahrplan+rechnungen':'Die Uhrzeiten auf dem Fahrplan helfen dir beim Sitzplan nicht weiter.',
  'notizbuch+rechnungen':'Genau so geht es: Wer trinkt was – und was wurde an welchem Platz bestellt? Tippe auf einen Platz, um den Sitzplan aufzuzeichnen.',
  'puderdose+rechnungen':'Die Rechnungen sind ganz normal geschrieben. Kein Grund für einen Spiegel.',
  'puderdose+zettel2':'Der Zettel ist ganz normal geschrieben.',
  'fahrplan+loeschblatt':'Erst musst du lesen können, was auf dem Löschblatt steht.',
  'loeschblatt+notizbuch':'Du könntest das Löschblatt abschreiben – wenn du die Schrift lesen könntest.'
 },
 cuts:[],
 hot:[
  {id:'fenster',r:[0,160,212,450],act:()=>'Draußen glitzert die Mürz im Mondlicht. Der Zug rollt bergab, die Schienen singen.'},
  {id:'vorhang',r:[300,195,140,300],act:()=>'Hinter dem schweren Vorhang schnarcht der Kellner auf einem Hocker. Wenn du ihn weckst, holt er sofort den Schaffner.',no:{rechnungen:'Den Kellner wecken und fragen? Dann bist du schneller wieder eingesperrt, als du „Dessert“ sagen kannst.'}},
  {id:'vitrine',r:[440,240,115,195],act:()=>'Karaffen, Gläser, eine Flasche Slibowitz – fast leer. Der Major war fleißig.'},
  {id:'spiess',r:[378,410,96,108],act(){ if(!S.f.bons){ S.f.bons=1; give('rechnungen'); render(); return 'Auf dem Spieß stecken die <b>Rechnungen</b> vom Dessert, säuberlich nach Plätzen. Du ziehst sie ab.'; } return 'Der Rechnungsspieß ist leer.'; }},
  {id:'mappe',r:[458,462,160,72],act(){
   if(S.f.loesch) return 'Briefpapier der Schlafwagengesellschaft. Sonst nichts.';
   if(!S.f.plan) return 'Eine Schreibmappe für die Gäste: Briefpapier und ein <b>Löschblatt</b> voller Kleckse. Das kann von jedem sein.';
   S.f.loesch=1; give('loeschblatt'); render(); return 'Die Gräfin saß neben deinem Füller. Hat sie damit geschrieben? Du nimmst das <b>Löschblatt</b> aus der Mappe: frische Abdrücke in <b>Grün</b> – der Farbe deiner Tinte!'; },
   no:{puderdose:'Nimm das Löschblatt erst aus der Mappe.'}},
  {id:'tuer',r:[652,248,186,400],act(){ openLock({title:'Das Postschloss',skin:{img:A('postschloss.jpg'),slots:[[34.1,60.2,7.6,13.6],[42.7,60.2,7.6,13.6],[51.1,60.2,7.6,13.6],[59.6,60.2,7.6,13.6]]},vals:['0','1','2','3','4','5','6','7','8','9'],show:c=>`<span style="font:700 clamp(20px,6vw,28px)/1 Georgia,serif;color:#3a2608">${c}</span>`,code:POST_CODE,start:[0,0,0,0],ok(){ S.f.offen=1; sfx('door'); render(); say('Klack! Das Schloss springt auf. Die Tür zum Gepäckwagen schwingt auf …'); setTimeout(win,2600); }});
   return 'Die Tür zum Gepäckwagen. Ein schweres <b>Postschloss</b> mit vier Zahlenrädern.'; },
   no:{loeschblatt:'Die Spiegelschrift verrät dir den Code nicht, solange du sie nicht lesen kannst.',puderdose:'Im Spiegel siehst du die Rückseite des Schlosses. Keine Zahlen.'}},
  {id:'platz1',r:[122,676,186,156],act:()=>platz(1,'Ein Champagnerglas mit einem <b>kirschroten Lippenabdruck</b>, Krümel von Sachertorte.')},
  {id:'platz2',r:[322,688,166,148],act:()=>platz(2,'Dein Platz. Deine Serviette, dein halbes Glas Rotwein. Der Füller ist weg.')},
  {id:'platz3',r:[66,846,186,116],act:()=>platz(3,'Ein Aschenbecher mit einem <b>Zigarrenstummel</b>, ein leeres Schnapsglas.')},
  {id:'platz4',r:[330,840,160,116],act:()=>platz(4,'Ein Glas <b>Wasser</b>, ein sauberer Teller. Kein Krümel.')},
  {id:'platz5',r:[838,616,132,104],act:()=>platz(5,'Eine Teetasse – noch warm duftet es nach <b>Kamille</b>.')},
  {id:'platz6',r:[896,660,140,126],act:()=>platz(6,'Ein Glas <b>Himbeerlimonade</b> mit Strohhalm. Daneben Strudelkrümel.')}
 ],
 hint(){ const f=S.f;
  if(!f.zettel2) return ['Fang an deinem eigenen Platz an.','Dein Platz: Tisch 1, Platz 2 – links hinten, am Gang. Tippe ihn an.'];
  if(!f.bons) return ['Wer saß beim Dessert wo? Der Kellner schreibt alles auf.','Auf der Bar steckt etwas auf einem Spieß.','Nimm die Rechnungen vom Spieß auf der Bar.'];
  if(!f.plan) return ['Die Tischkarten zeigen die alte Sitzordnung. Wer saß beim Dessert wirklich wo?','Die Rechnungen sagen, was an welchem Platz bestellt wurde. Dein Notizbuch sagt, wer was trinkt. Tippe auf einen Platz, um den Sitzplan zu zeichnen.','Platz 1 Gräfin, 3 Major, 4 Lenz, 5 Lucia, 6 Anton.'];
  if(!f.loesch) return ['Die Gräfin saß neben deinem Füller. Hat sie damit etwas geschrieben?','Auf der Bar liegt eine Schreibmappe.','Nimm das Löschblatt aus der Schreibmappe auf der Bar.'];
  if(!f.gelesen) return ['Die grüne Schrift auf dem Löschblatt ist spiegelverkehrt.','Du hast etwas mit einem Spiegel dabei.','Kombiniere das Löschblatt mit der Puderdose.'];
  return ['Das Postschloss: „Abfahrt Graz“. Wo steht, wann der Zug in Graz abfährt?','Schau in den Fahrplan: Graz, Spalte „ab“.','Graz ab 1:50 – stell das Postschloss an der Tür auf 0150.']; },
 end:['Kapitel 2 geschafft','Klack. Hinter der Tür: Dunkelheit, der Geruch von Leder, Kohle und Postsäcken – und ein leises, empörtes Kläffen.<br><br>Bijou, der Hund der Gräfin. Was hat sie ihm in den Gepäckwagen geschickt? Du schlüpfst hinein und ziehst die Tür hinter dir zu.'],
 ov(f){ const P=(n,x,y,w,h)=>`<image href="${A(n+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [`<defs><radialGradient id="nzWarm2"><stop offset="0" stop-color="#ffd690" stop-opacity=".3"/><stop offset="1" stop-color="#ffd690" stop-opacity="0"/></radialGradient></defs>
   ${f.zettel2?P('p_serviette',318,742,274,124):''}${f.bons?P('p_spiess',372,420,108,92):''}${f.loesch?P('p_mappe',452,456,172,84):''}${f.offen?P('p_tuer2',636,236,216,436):''}`,
   `<ellipse cx="68" cy="610" rx="120" ry="90" fill="url(#nzWarm2)" class="flicker"/><ellipse cx="1020" cy="560" rx="100" ry="80" fill="url(#nzWarm2)" class="flicker"/>`]; }
};

/* ================= KAPITEL 3: DER GEPÄCKWAGEN ================= */
const LISTE=[[7,'Hollenstein, K., Major a. D.','Trieste',32],[12,'Lenz, F., Dr.','Trieste',14],[18,'Post (6 Säcke)','Trieste',120],[23,'Varga, I., Gräfin','Trieste',21],[31,'Ferri, L.','Venezia',9],[40,'Hund „Bijou“ im Korb','Trieste',5],[44,'Fahrrad','Ljubljana',16]];
const GEWICHT={23:9,31:21};    // was die Koffer wirklich wiegen (Anhänger vertauscht)
function listeHTML(){
 const th='style="text-align:left;border-bottom:1.5px solid #3b3a52;padding:3px 4px;font:600 11px Georgia,serif;text-transform:uppercase;color:#3b3a52"';
 return papier(`<div style="text-align:center;font:700 16px Georgia,serif;color:#2c2b44">${tr('Gepäckliste D 211')}</div>
 <div style="text-align:center;font:italic 13px Georgia,serif;color:#4a4560;margin-bottom:8px">${tr('Wien Südbahnhof, 21. Oktober 1936')}</div>
 <table style="width:100%;border-collapse:collapse;font:13.5px/1.3 Georgia,serif;color:#2a2416"><tr><th ${th}>${tr('Nr.')}</th><th ${th}>${tr('Reisender')}</th><th ${th}>${tr('nach')}</th><th ${th} style="text-align:right;border-bottom:1.5px solid #3b3a52;padding:3px 4px;font:600 11px Georgia,serif;color:#3b3a52">kg</th></tr>
 ${LISTE.map(([n,w,z,kg],k)=>`<tr style="${k%2?'background:#0000000a':''}"><td style="padding:3px 4px">${n}</td><td style="padding:3px 4px">${tr(w)}</td><td style="padding:3px 4px">${z}</td><td style="padding:3px 4px;text-align:right">${kg}</td></tr>`).join('')}</table>
 <p style="margin:10px 0 0;font:italic 12.5px Georgia,serif;color:#5a4a40">${tr('Gewogen und angehängt: Gepäckmeister J. Pototschnig')}</p>`);
}
function telegrammHTML(){
 const z=['TRIESTE 20 OKT 1936 18H40 =','AN GRAEFIN I VARGA = D 211 WIEN-TRIESTE =','4711 · 2316 · 14 =','B ='];
 return `<div style="margin:-18px;position:relative;border-radius:6px;overflow:hidden">${img('telegrammblatt.jpg','width:100%;display:block')}
 <div style="position:absolute;left:8%;right:8%;top:33%;display:flex;flex-direction:column;gap:14px;align-items:flex-start">
 ${z.map((t,k)=>`<span style="background:#f3e6c4;box-shadow:0 1px 3px #0005;padding:5px 10px;font:700 ${k===2?18:13}px/1.2 'Courier New',monospace;letter-spacing:.06em;color:#222;${k===3?'align-self:flex-end':''}">${tr(t)}</span>`).join('')}</div></div>
 <p style="margin:26px 0 0;font-style:normal">${tr('Ein Telegramm aus Triest an die Gräfin. Statt Worten nur Zahlen – ein Code.')}</p>`;
}
function pruefeBeweis(){
 if(S.f.beweis||!(S.f.liste&&S.f.w23&&S.f.w31)) return '';
 S.f.beweis=1; render(); return ' <b>Jetzt ist es klar:</b> Laut Gepäckliste wiegt Nr. 23 (Gräfin) 21 kg und Nr. 31 (Ferri) 9 kg. Auf der Waage ist es genau umgekehrt. <b>Die Anhänger sind vertauscht!</b> Der Koffer mit „Ferri“ gehört der Gräfin.';
}
let waageK=23, waagePos=0;
function openWaage(k){
 if(k) waageK=k;
 const body=dialog('Die Waage',`<p class="small" style="margin-top:0">${tf('Koffer Nr. {0} liegt auf der Waage. Schieb das Laufgewicht, bis die Zunge rechts genau waagerecht steht.',waageK)}</p>
 <div style="position:relative;border-radius:12px;overflow:hidden">${img('waage.jpg','width:100%;display:block')}<div class="nzW1" style="position:absolute;inset:0"></div></div>
 <div class="nzBalken" style="margin-top:8px;background:#1d1510;border-radius:10px;padding:2px 4px"></div>
 <div style="display:flex;justify-content:center;gap:6px;margin:10px 0 2px">${[[-5,'◀◀'],[-1,'◀'],[1,'▶'],[5,'▶▶']].map(([d,t])=>`<button class="btn nzWg" data-d="${d}" style="min-width:0;width:60px;min-height:44px;padding:0;margin:0;font-size:15px">${t}</button>`).join('')}</div>
 <p class="nzWMsg small" style="min-height:2.6em"></p>
 <button class="btn nzWk2">${tf('Stattdessen Koffer Nr. {0} wiegen',waageK===23?31:23)}</button>`,'Zurück');
 const ov=body.querySelector('.nzW1'), msg=body.querySelector('.nzWMsg'), balken=body.querySelector('.nzBalken');
 const X=kg=>22+kg*9;
 const draw=()=>{ const w=GEWICHT[waageK], d=waagePos-w, ang=Math.max(-24,Math.min(24,d*3));
  ov.innerHTML=`<svg viewBox="0 0 960 720" style="width:100%;height:100%"><text x="421" y="596" text-anchor="middle" font-family="'Courier New',monospace" font-size="24" font-weight="700" fill="#2a1c08">${waageK}</text></svg>`;
  const ticks=[...Array(31)].map((_,kg)=>`<line x1="${X(kg)}" y1="${kg%5?46:42}" x2="${X(kg)}" y2="${kg%5?54:58}" stroke="#3a2608" stroke-width="${kg%5?1:1.8}"/>${kg%5?'':`<text x="${X(kg)}" y="30" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#f3d98f">${kg}</text>`}`).join('');
  balken.innerHTML=`<svg viewBox="0 0 360 92" style="width:100%;display:block">
   <defs><linearGradient id="nzMs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d48a"/><stop offset=".5" stop-color="#c79a3e"/><stop offset="1" stop-color="#8a6420"/></linearGradient></defs>
   <rect x="12" y="40" width="294" height="20" rx="3" fill="url(#nzMs)" stroke="#4a3410"/>${ticks}
   <g transform="translate(${X(waagePos)} 50)"><rect x="-9" y="-17" width="18" height="34" rx="3" fill="#6b4a1e" stroke="#f3d98f" stroke-width="1.5"/><polygon points="-5,20 5,20 0,12" fill="#f3d98f"/></g>
   <line x1="312" y1="50" x2="352" y2="50" stroke="#f3d98f" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="312" cy="50" r="4" fill="#4a3410"/>
   <g transform="rotate(${ang} 312 50)"><polygon points="312,45 350,50 312,55" fill="#d8382c" stroke="#3a0a06"/></g>
   <text x="332" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#d8c8a0">${tr('Zunge')}</text></svg>`;
  if(d===0){ const neu=!S.f['w'+waageK]; S.f['w'+waageK]=1; const t=tf('Die Zunge steht genau waagerecht. Koffer Nr. {0} wiegt <b>{1} kg</b>.',waageK,w); msg.innerHTML=t;
   if(neu){ const b=pruefeBeweis(); say(t+(b?tr(b):'')); if(b) msg.innerHTML=t+tr(b); } }
  else msg.textContent=tr(d<0?'Die Zunge zeigt nach oben – das Laufgewicht ist zu leicht eingestellt.':'Die Zunge zeigt nach unten – das Laufgewicht steht zu weit draußen.');
 };
 draw();
 body.onclick=e=>{
  const b=e.target.closest('.nzWg');
  if(b){ waagePos=Math.max(0,Math.min(30,waagePos+(+b.dataset.d))); sfx('click'); draw(); return; }
  if(e.target.closest('.nzWk2')){ openWaage(waageK===23?31:23); }
 };
}
function openWaageWahl(){
 const body=dialog('Die Waage',`<p>${tr('Welchen Koffer legst du auf die Waage?')}</p>${[23,31].map(k=>`<button class="btn nzWahl" data-k="${k}">${tf('Koffer Nr. {0}',k)}</button>`).join('')}`,'Zurück');
 body.onclick=e=>{ const b=e.target.closest('.nzWahl'); if(b) openWaage(+b.dataset.k); };
}
const dunkel=()=>!S.f.licht;
const R3={
 title:'Der Gepäckwagen', chapter:'Kapitel 3', img:A('gepaeck.jpg'), imgFor:f=>A(f.licht?'gepaeck.jpg':'gepaeck_d.jpg'), introImg:A('intro3.jpg'),
 intro:['0:50. Hinter dir fällt die Tür ins Schloss. Stockdunkel.','Es riecht nach Leder, Kohle und Postsäcken. Irgendwo im Finstern knurrt ein kleiner Hund.','Bijou. Was hat die Gräfin ihm in den Gepäckwagen geschickt?'],
 keep:['notizbuch','fahrplan','loeschblatt'],
 firstMsg:'Stockdunkel. Nur durch ein vergittertes Fenster fällt etwas Mondlicht.',
 combos:[],
 comboNo:{
  'halsband+wurst':'Bijou hat das Halsband nicht mehr – und die Wurst gehört jetzt ihm.',
  'fahrplan+telegramm':'Die Zahl 14 … Zeile 14 im Fahrplan wäre Villa Opicina. Aber was bedeuten 4711 und 2316? Dafür fehlt dir noch ein Schlüssel.',
  'loeschblatt+telegramm':'Zwei Schriftstücke, die beide zur Gräfin führen. Aber der Code bleibt ein Rätsel.',
  'halsband+notizbuch':'Du notierst: Halsband mit Schlüssel und funkelndem Glasstein.',
  'notizbuch+telegramm':'Du schreibst die Zahlen ab: 4711 · 2316 · 14. Was sie bedeuten, weißt du noch nicht.'
 },
 cuts:[],
 hot:[
  {id:'fenster',r:[900,170,128,272],act:()=>'Ein vergittertes Fenster. Draußen Mond, Wald und die Lichter eines Dorfes, das vorbeihuscht.'},
  {id:'laterne',r:[112,160,120,252],act(){ if(S.f.licht) return 'Die Laterne brennt ruhig und taucht den Wagen in warmes Licht.'; return 'Eine Petroleumlaterne am Haken. Kalt. Du brauchst Feuer.'; },
   use:{streichhoelzer(){ if(S.f.licht) return 'Die Laterne brennt schon.'; S.f.licht=1; take('streichhoelzer'); sfx('chime'); render(); return 'Ratsch – das Streichholz flammt auf. Der Docht fängt Feuer, und warmes Licht füllt den Wagen: Postsäcke, Kisten, Hutschachteln – und in einem Korb ein kleiner, sehr empörter <b>Pekinese</b>.'; }},
   no:{loeschblatt:'Das Löschblatt als Fidibus? Es ist ein Beweisstück!'}},
  {id:'fahrrad',r:[262,226,244,248],act:()=>dunkel()?'Über dir an der Wand: etwas mit Rädern.':'Ein Fahrrad, nach Ljubljana aufgegeben. Für eine Flucht aus dem fahrenden Zug eher ungeeignet.'},
  {id:'saecke',r:[255,480,300,320],act:()=>dunkel()?'Weiche, schwere Säcke. Post, vermutlich.':'Postsäcke mit Plomben und Kisten. Das Briefgeheimnis ist heilig – und hier ist nichts für dich.'},
  {id:'tuer',r:[520,262,182,412],act:()=>dunkel()?'Am Ende des Wagens: eine Tür. Sie führt nach vorn.':'Die Stirntür nach vorn – zum Salonwagen der Gräfin. Erst willst du wissen, was die Gräfin hier versteckt hat.'},
  {id:'pult',r:[35,600,300,300],act:()=>dunkel()?'Das Pult des Gepäckschaffners. Im Mondlicht: eine Blechdose, ein Klemmbrett'+(S.f.streich?'.':' und eine kleine Schachtel.'):'Das Pult des Gepäckmeisters. Er selbst sitzt wohl im Speisewagen beim Kartenspiel.'},
  {id:'liste',r:[132,545,174,165],act(){ if(dunkel()) return 'Ein Klemmbrett mit einer Liste. Viel zu dunkel zum Lesen.'; S.f.liste=1; openPaperHTML('Gepäckliste',listeHTML()); render(); return 'Die Gepäckliste: Nummer, Reisender, Ziel, Gewicht.'+pruefeBeweis(); }},
  {id:'jause',r:[44,610,148,130],act(){ if(S.f.wurst) return 'Die Blechdose ist leer. Der Gepäckmeister wird sich wundern.'; if(dunkel()) return 'Eine Blechdose. Du tastest am Verschluss – drinnen riecht es nach Wurst. Aber im Dunkeln willst du nicht herumfummeln.';
   S.f.wurst=1; give('wurst'); render(); return 'Die Jause des Gepäckmeisters: Brot und ein Stück <b>Wurst</b>. Du nimmst die Wurst. Verzeihung, Herr Gepäckmeister.'; }},
  {id:'streich',r:[192,700,70,46],vis:()=>!S.f.streich,act(){ S.f.streich=1; give('streichhoelzer'); render(); return 'Eine kleine Schachtel <b>Streichhölzer</b>!'; }},
  {id:'hutschachteln',r:[708,378,172,150],act:()=>dunkel()?'Runde Umrisse übereinander. Hutschachteln?':'Hutschachteln der Gräfin, mit Wappen. Darin nur Hüte, Federn und Seidenpapier.'},
  {id:'bijou',r:[712,520,330,230],act(){
   if(S.f.halsband) return 'Bijou kaut selig an der Wurst. Ohne Halsband sieht er fast zerzaust aus.';
   if(dunkel()) return 'Aus dem Dunkeln funkeln zwei Augen – und darunter etwas Glitzerndes. Ein leises Knurren.';
   dialog('Bijou',`<div style="border-radius:12px;overflow:hidden">${img('bijou.jpg','width:100%;display:block')}</div><p>${tr('Bijou fletscht die winzigen Zähne. Am roten Halsband baumeln ein kleiner <b>Schlüssel</b> und ein funkelnder <b>Stein</b>. Wenn du die Hand ausstreckst, schnappt er zu.')}</p>`);
   return 'Bijou knurrt. An seinem Halsband: ein Schlüssel und ein funkelnder Stein.'; },
   use:{wurst(){ if(dunkel()) return 'Im Dunkeln willst du ihm die Hand nicht hinhalten.'; S.f.halsband=1; take('wurst'); give('halsband'); sfx('pick'); render();
    return 'Bijou schnuppert … und schnappt sich die Wurst. Während er glücklich schmatzt, öffnest du vorsichtig die Schnalle und nimmst das <b>Halsband</b> ab. Ein kleiner Kofferschlüssel und ein funkelnder Glasstein hängen daran.'; }},
   no:{streichhoelzer:'Einem Hund mit Feuer drohen? Niemals.',loeschblatt:'Bijou schnüffelt am Löschblatt und niest.'}},
  {id:'waage',r:[548,740,497,650],act(){ if(dunkel()) return 'Ein großes eisernes Gestell. Eine Waage? Viel zu dunkel, um etwas abzulesen.'; if(S.f.offen) return 'Die Dezimalwaage. Du weißt jetzt, was du wissen musstest.'; openWaageWahl(); return 'Eine Dezimalwaage für Gepäck, mit Laufgewicht.'; }},
  {id:'koffer23',r:[258,788,206,384],act(){ if(dunkel()) return 'Zwei dunkle, gleich große Umrisse. Koffer?';
   return 'Anhänger: <b>Nr. 23 – Gräfin I. Varga – Trieste</b>. Ein brauner Lederkoffer mit Messingecken, abgeschlossen.'; },
   use:{halsband(){ if(dunkel()) return 'Zu dunkel, um das Schloss zu finden.'; S.f.passt=1; return 'Du steckst den kleinen Schlüssel vom Halsband ins Schloss. Er passt <b>nicht</b>! Seltsam – der Schlüssel der Gräfin passt nicht in den Koffer mit ihrem Namen?'; }},
   no:{wurst:'Der Koffer hat keinen Hunger.'}},
  {id:'koffer31',r:[464,788,150,384],vis:()=>!S.f.offen,act(){ if(dunkel()) return 'Zwei dunkle, gleich große Umrisse. Koffer?';
   return 'Anhänger: <b>Nr. 31 – L. Ferri – Venezia</b>. Genau derselbe Koffer wie der daneben – wie ein Zwilling.'; },
   use:{halsband(){ if(dunkel()) return 'Zu dunkel, um das Schloss zu finden.';
    if(!S.f.beweis) return 'Auf dem Anhänger steht „L. Ferri“. Fräulein Ferris Koffer aufschließen? Ohne Beweis wühlst du nicht in fremdem Gepäck – du bist Reporterin, keine Diebin.';
    S.f.offen=1; S.f.telegramm=1; give('telegramm'); sfx('unlock'); render();
    dialog('Der Koffer der Gräfin',`<div style="border-radius:12px;overflow:hidden">${img('koffer_offen.jpg','width:100%;display:block')}</div><p>${tr('Der Schlüssel dreht sich. Seidenkleider der Gräfin, Abendhandschuhe, ein leeres Samtsäckchen – und obenauf ein <b>Telegramm</b>.')}</p>`);
    setTimeout(win,4200);
    return 'Klick! Der Schlüssel passt. Seide, Handschuhe, ein leeres Samtsäckchen – und ein <b>Telegramm</b> aus Triest. Da rumpelt der Zug: Bremsen quietschen. Die Grenze!'; }},
   no:{wurst:'Der Koffer hat keinen Hunger.'}},
  {id:'koffer31o',r:[404,790,300,400],vis:()=>S.f.offen,act:()=>'Der offene Koffer der Gräfin. Seide, Handschuhe, ein leeres Samtsäckchen.'}
 ],
 hint(){ const f=S.f;
  if(!f.streich&&!f.licht) return ['Es ist stockdunkel. Was erkennst du im Mondlicht?','Auf dem Pult liegt etwas Kleines.','Nimm die Streichhölzer vom Pult (links).'];
  if(!f.licht) return ['Du brauchst Licht.','Über dem Pult hängt eine Laterne.','Benutze die Streichhölzer an der Laterne.'];
  if(!f.halsband) return ['Bijou trägt etwas an seinem Halsband. Aber er schnappt zu.','Hunde lassen sich bestechen. Der Gepäckmeister hat seine Jause auf dem Pult gelassen.','Nimm die Wurst aus der Blechdose und gib sie Bijou.'];
  if(!f.passt&&!f.beweis) return ['Am Halsband hängt ein Kofferschlüssel. Welcher Koffer gehört der Gräfin?','Probier den Schlüssel am Koffer mit dem Namen der Gräfin.'];
  if(!f.beweis) return ['Der Schlüssel passt nicht in den Koffer „Varga“. Sind die Anhänger vielleicht vertauscht?','Die Gepäckliste auf dem Pult nennt das Gewicht jedes Koffers. Was wiegen die beiden Koffer wirklich?','Lies die Gepäckliste auf dem Pult und wiege beide Koffer auf der Waage: Nr. 23 wiegt 9 kg, Nr. 31 wiegt 21 kg – genau umgekehrt.'];
  return ['Jetzt hast du den Beweis: Der Koffer „Ferri“ gehört der Gräfin.','Benutze das Halsband (mit dem Schlüssel) am rechten Koffer, Nr. 31.']; },
 end:['Kapitel 3 geschafft','Der Zug hält in Spielfeld, an der Grenze. Draußen Stimmen, Laternen, Stiefelschritte – der Zoll kommt zum Gepäckwagen!<br><br>Du steckst das Telegramm ein, behältst das Halsband und huschst durch die Stirntür nach vorn. Vor dir: der Salonwagen der Gräfin. Das Siegel des Schaffners hängt lose am Griff. Die Tür ist nur angelehnt.'],
 ov(f){ const P=(n,x,y,w,h)=>`<image href="${A(n+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [`<defs><radialGradient id="nzLat"><stop offset="0" stop-color="#ffc870" stop-opacity=".45"/><stop offset="1" stop-color="#ffc870" stop-opacity="0"/></radialGradient></defs>
   ${f.licht?(f.streich?P('p_streich',185,695,85,55):'')+(f.wurst?P('p_jause',32,575,208,150):'')+(f.halsband?P('p_hund',755,495,260,210):'')+(f.offen?P('p_koffer',398,778,310,414):''):(f.streich?P('p_streich_d',188,700,60,44):'')}`,
   f.licht?`<ellipse cx="172" cy="330" rx="170" ry="150" fill="url(#nzLat)" class="flicker"/>`:`<circle cx="862" cy="628" r="9" fill="#fff" opacity=".7" class="flicker"/>`]; }
};

/* ================= KAPITEL 4: DER SALONWAGEN ================= */
const SYMBOLE=['Hirsch','Krone','Rose','Stern','Lilie','Anker'];
const FACH_CODE=[0,1,2,3];   // Wappen im Uhrzeigersinn ab oben links: Hirsch, Krone, Rose, Stern
const CODES=[['1204','Alles läuft nach Plan.'],['2316','Abholung im Gepäckwagen.'],['3088','Die Polizei ist gewarnt.'],['4711','Die Ware reist mit dem Hund.'],['5120','Die Ware reist im Koffer.'],['6034','Treffen im Hotel.'],['7702','Bezahlung bei Übergabe.']];
function policeHTML(){
 const r=(a,b)=>`<div style="border-top:1px dotted #9a7a5a;padding:4px 0;font:14px/1.35 Georgia,serif;color:#2a2416"><div style="font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;color:#6a5a48">${tr(a)}</div>${tr(b)}</div>`;
 return papier(`<div style="text-align:center;font:700 16px Georgia,serif;color:#2c2b44;letter-spacing:.05em">${tr('DONAU-VERSICHERUNG · WIEN')}</div>
 <div style="text-align:center;font:italic 13px Georgia,serif;color:#4a4560;margin-bottom:8px">${tr('Police Nr. 7/1936 – Schmuck und Juwelen')}</div>
 ${r('Versicherungsnehmerin','Gräfin Ilona Varga')}${r('Gegenstand','Diamant „Träne von Ragusa“')}
 ${r('Beschreibung','Tropfenschliff, 31 Karat, farblos. Kennzeichen: ein winziger Einschluss in Form eines <b>Sterns</b>.')}
 ${r('Versicherungssumme','2 000 000 Schilling')}${r('Auszahlung','bei Diebstahl binnen 30 Tagen')}${r('Begleitung auf Reisen','Dr. Felix Lenz')}
 <p style="margin:10px 0 0;font:italic 12.5px Georgia,serif;color:#5a4a40">${tr('Wien, am 30. September 1936')}</p>`);
}
function codebuchHTML(){
 return papier(`<div style="text-align:center;font:700 16px Georgia,serif;color:#1f3a28">${tr('Telegrafen-Code')}</div>
 <div style="text-align:center;font:italic 13px Georgia,serif;color:#4a4560;margin-bottom:8px">${tr('Privat – nur für I. V. und B.')}</div>
 ${CODES.map(([c,t])=>`<div style="display:flex;gap:10px;border-top:1px dotted #9a7a5a;padding:4px 0;font:14px/1.3 Georgia,serif;color:#2a2416"><b style="font-family:'Courier New',monospace;flex:0 0 46px">${c}</b><span>${tr(t)}</span></div>`).join('')}
 <p style="margin:10px 0 0;font:italic 13px Georgia,serif;color:#5a1e1e;border-top:1px solid #9a7a5a;padding-top:8px">${tr('Eine Zahl ohne Code bedeutet: die Zeile im Fahrplan des Zuges – dort ist der Ort.')}</p>`);
}
function antonHTML(){
 return papier(`<div style="font:15px/1.55 'Courier New',monospace;color:#222;white-space:pre-wrap">${tr('Für den Gast, der hierher findet:')}\n\n${tr('Das Fach im Sekretär öffnet sich, wenn man das Wappen der Familie drückt – im Uhrzeigersinn, oben links beginnend.')}\n\n${tr('Darin liegt alles, was Sie brauchen.')}\n\n${tr('– Ein Freund')}</div>`);
}
const MED=[14.7,28.9,43.0,57.1,71.2,85.5];
let fachEingabe=[], fachLock=0;
function openSekretaer(){
 fachEingabe=[];
 const body=dialog('Der Sekretär',`<p class="small" style="margin-top:0">${tr('Sechs eingelegte Medaillons. Sie geben nach, wenn man darauf drückt.')}</p>
 <div style="border-radius:12px;overflow:hidden">${img('sekretaer.jpg','width:100%;display:block')}</div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 4px 4px">
 ${SYMBOLE.map((n,k)=>`<button class="nzMed" data-k="${k}" aria-label="${tr(n)}" style="border-radius:50%;border:2px solid #6b4a1e;padding:0;overflow:hidden;aspect-ratio:1;background:#2a160c">${img('med'+k+'.webp','width:100%;display:block;pointer-events:none')}</button>`).join('')}</div>
 <p class="nzFachMsg small" style="min-height:2.6em"></p>`,'Zurück');
 const msg=body.querySelector('.nzFachMsg');
 const draw=()=>body.querySelectorAll('.nzMed').forEach(b=>{ const on=fachEingabe.includes(+b.dataset.k); b.style.boxShadow=on?'0 0 0 3px #ffd98a, 0 0 16px #ffcf6a':'none'; b.style.transform=on?'scale(.94)':'none'; });
 body.onclick=e=>{
  const b=e.target.closest('.nzMed'); if(!b) return;
  if(Date.now()<fachLock){ msg.textContent=tr('Die Medaillons klemmen noch. Warte einen Moment.'); return; }
  const k=+b.dataset.k; if(fachEingabe.includes(k)) return;
  fachEingabe.push(k); sfx('click'); draw(); msg.textContent='';
  if(fachEingabe.length<4) return;
  if(fachEingabe.every((v,i)=>v===FACH_CODE[i])){ S.f.fach=1; give('police'); give('codebuch'); sfx('unlock'); render(); closeDialog();
   say('Klick – klick – klick – klick. Unter den Medaillons springt eine schmale <b>Geheimschublade</b> auf! Darin: eine <b>Versicherungspolice</b> und ein kleines grünes <b>Codebuch</b>.'); return; }
  sfx('no'); fachLock=Date.now()+5000; fachEingabe=[]; setTimeout(draw,600);
  msg.textContent=tr('Klack. Nichts. Die Medaillons springen zurück in ihre Fassung.');
 };
}
function pruefeK4(){
 if(S.f.traene&&S.f.ort&&!S.f.k4fertig){ S.f.k4fertig=1; setTimeout(win,3600); return ' <b>Jetzt verstehst du den ganzen Plan.</b> Da knarrt hinter dir die Tür …'; }
 return '';
}
const R4={
 title:'Der Salonwagen', chapter:'Kapitel 4', img:A('salon.jpg'), introImg:A('intro4.jpg'),
 intro:['3:30. Die Grenze liegt hinter dir. Der Zug rollt durch die Nacht nach Süden.','Der Salonwagen der Gräfin. Hier verschwand die Träne. Hier lag dein Füller.','Die Gräfin schläft für den Rest der Nacht im Schlafwagen. Der Salon ist versiegelt – und leer.'],
 keep:['notizbuch','fahrplan','loeschblatt','halsband','telegramm'],
 firstMsg:'Der Salon der Gräfin. Im ersten Morgengrauen glänzen Samt und Messing.',
 combos:[
  {a:'codebuch',b:'telegramm',t(){ if(S.f.decoded) return 'Schon entschlüsselt: 4711 – die Ware reist mit dem Hund. 2316 – Abholung im Gepäckwagen. Und 14 ist eine Zeile im Fahrplan.'; S.f.decoded=1; render();
   return 'Du legst das Telegramm neben das Codebuch. <b>4711</b>: „Die Ware reist mit dem Hund.“ <b>2316</b>: „Abholung im Gepäckwagen.“ Und die <b>14</b> hat keinen Code – also eine Zeile im Fahrplan.'; }},
  {a:'fahrplan',b:'telegramm',t(){ if(!S.f.decoded) return 'Die 14 könnte eine Zeile im Fahrplan sein – Villa Opicina. Aber was bedeuten 4711 und 2316? Dafür brauchst du den Schlüssel zum Code.';
   if(S.f.ort) return 'Zeile 14: Villa Opicina, an 7:22.'; S.f.ort=1; render();
   return 'Zeile 14 im Fahrplan: <b>Villa Opicina</b>, an 7:22 – der letzte Halt vor Triest. Dort soll jemand im Gepäckwagen „die Ware“ abholen, die mit dem Hund reist.'+pruefeK4(); }},
  {a:'halsband',b:'lupe',t(){
   if(!S.f.fach) return 'Durch die Lupe: ein tropfenförmiger, geschliffener Stein. Hübsch. Glas, vermutlich – du verstehst nichts von Edelsteinen.';
   if(!S.f.traene){ S.f.traene=1; render(); dialog('Durch die Lupe',`<div style="border-radius:12px;overflow:hidden">${img('lupenblick.jpg','width:100%;display:block')}</div><p>${tr('Tief im Inneren des Steins: ein winziger <b>Stern</b>. Genau wie in der Police beschrieben.')}</p>`); }
   return 'Unter der Lupe: tief im Stein ein winziger Einschluss in Form eines <b>Sterns</b> – wie in der Police! Das ist kein Glas. <b>Das ist die Träne von Ragusa.</b> Du trägst sie seit dem Gepäckwagen mit dir herum!'+(S.f.ort?pruefeK4():' Aber warum hängt sie an Bijous Halsband? Das Telegramm muss es verraten.'); }}
 ],
 comboNo:{
  'codebuch+fahrplan':'Das Codebuch sagt: Eine Zahl ohne Code ist eine Zeile im Fahrplan. Aber welche Zahl? Die steht im Telegramm.',
  'halsband+police':'Die Police beschreibt die Träne genau. Um den Stein zu vergleichen, müsstest du ihn genauer ansehen können.',
  'lupe+telegramm':'Durch die Lupe sind die Zahlen auch nicht klüger: 4711 · 2316 · 14.',
  'lupe+police':'Unter der Lupe: das Kleingedruckte. Auszahlung bei Diebstahl binnen 30 Tagen.',
  'loeschblatt+lupe':'Grüne Tinte, ganz frisch. Deine Tinte.',
  'loeschblatt+police':'Ein Beweis für die Gelegenheit, einer für das Motiv. Fehlt noch die Beute.'
 },
 cuts:[],
 hot:[
  {id:'bild',r:[45,78,208,392],act(){ dialog('Ölbild',`<div style="border-radius:12px;overflow:hidden">${img('portraet.jpg','width:100%;display:block')}</div><p>${tr('Bijou auf seinem Samtkissen, stolz wie ein Kaiser. Am roten Halsband: nur die Schnalle. <b>Kein Stein.</b>')}</p>`); return 'Ein Ölbild von Bijou. Sein Halsband trägt auf dem Bild keinen Stein.'; }},
  {id:'fenster',r:[408,248,302,272],act:()=>'Draußen dämmert es. Nebel liegt über bewaldeten Hügeln. Bald seid ihr in Ljubljana.'},
  {id:'grammophon',r:[788,358,150,220],act:()=>'Ein Grammophon. Auf dem Teller eine Platte: Lucia Ferri singt Puccini. Die Gräfin hat Geschmack – und Fräulein Ferri eine Bewunderin.'},
  {id:'sofa',r:[320,545,490,250],act:()=>'Ein rotes Samtsofa. Zwischen den Polstern steckt nichts außer einer Haarnadel.'},
  {id:'tuer',r:[965,180,121,620],act:()=>S.f.k4fertig?'Die Tür nach vorn – zum Tender und zur Lok.':'Die Tür nach vorn – zum Tender und zur Lokomotive. Erst brauchst du Beweise, sonst glaubt dir niemand.'},
  {id:'sekretaer',r:[30,495,312,640],act(){ if(S.f.fach) return 'Die Geheimschublade steht offen. Leer.'; openSekretaer(); return 'Ein Sekretär mit eingelegten Medaillons. Verschlossen – aber das Schlüsselloch ist nur Zierde.'; },
   no:{halsband:'Der kleine Kofferschlüssel ist viel zu klein für den Sekretär.',lupe:'Unter der Lupe: feinste Intarsien. Hirsch, Krone, Rose, Stern, Lilie, Anker.'}},
  {id:'schatulle',r:[360,732,212,258],act:()=>'Die Schmuckschatulle der Gräfin. Leer. Im blauen Samt ein Abdruck in Form eines <b>Tropfens</b>, etwa so groß wie ein Daumennagel. Hier lag die Träne.',
   no:{halsband:'Du hältst den Stein über den Abdruck im Samt. Er passt. Genau.'}},
  {id:'tablett',r:[580,846,214,86],act:()=>'Ein Silbertablett mit Telegrammen an die Gräfin. Glückwünsche, eine Einladung nach Venedig – und eins von der Donau-Versicherung: „POLICE BESTAETIGT. DR LENZ BEGLEITET.“'},
  {id:'mappe',r:[516,928,272,150],act(){ S.f.wappen=1; render(); dialog('Briefpapier',`<div style="border-radius:12px;overflow:hidden">${img('briefkopf.jpg','width:100%;display:block')}</div><p>${tr('Das Briefpapier der Gräfin, mit eingeprägtem Familienwappen: ein Schild mit vier Feldern.')}</p>`); return 'Briefpapier mit dem Wappen der Familie Varga.'; }},
  {id:'schreibmaschine',r:[842,640,220,170],act(){ const neu=!S.f.anton; S.f.anton=1; render(); openPaperHTML('Ein Bogen in der Schreibmaschine',antonHTML());
   return neu?'Getippt – auf <b>Antons</b> Schreibmaschine! Und unterschrieben wie die Zettel: „Ein Freund“. Der Freund ist <b>Anton Weiss</b>, der Sekretär der Gräfin.':'Antons Bogen: Das Wappen im Uhrzeigersinn drücken, oben links beginnend.'; }},
  {id:'marken',r:[850,815,215,205],act:()=>'Antons Briefmarkensammlung. Ordentlich, in Reih und Glied.'+(S.f.lupe?'':' Obendrauf liegt eine <b>Lupe</b>.')},
  {id:'lupe',r:[930,872,122,94],vis:()=>!S.f.lupe,act(){ S.f.lupe=1; give('lupe'); render(); return 'Du nimmst die <b>Lupe</b>. Anton wird sie dir sicher leihen.'; }}
 ],
 hint(){ const f=S.f;
  if(!f.fach){
   if(!f.anton) return ['Anton hat hier gearbeitet. Was liegt auf seinem Tischchen?','In der Schreibmaschine steckt ein Bogen.','Lies den Bogen in der Schreibmaschine (rechts).'];
   if(!f.wappen) return ['Antons Bogen spricht vom Wappen der Familie. Wo ist es abgebildet?','Schau in die grüne Schreibmappe auf dem runden Tisch.','Das Briefpapier zeigt das Wappen. Dann drück die Medaillons am Sekretär in der Reihenfolge des Wappens.'];
   return ['Welche vier Symbole hat das Wappen – und wo sitzen sie?','Im Uhrzeigersinn, oben links beginnend: oben links, oben rechts, unten rechts, unten links.','Drück am Sekretär: Hirsch, Krone, Rose, Stern.']; }
  if(!f.decoded) return ['Das Telegramm ist verschlüsselt. Du hast jetzt den Schlüssel.','Kombiniere das Telegramm mit dem Codebuch.'];
  if(!f.ort) return ['Die 14 im Telegramm hat keinen Code. Was sagt das Codebuch dazu?','Kombiniere das Telegramm mit dem Fahrplan.'];
  if(!f.traene) return ['„Die Ware reist mit dem Hund.“ Was hast du von Bijou mitgenommen?','Schau dir den Stein am Halsband genauer an. Auf Antons Briefmarkenkasten liegt eine Lupe.','Kombiniere die Lupe mit dem Halsband und vergleiche mit der Police.'];
  return ['Gleich ist es geschafft.']; },
 end:['Kapitel 4 geschafft','In der Tür steht <b>Anton Weiss</b>, blass, das Haar zerzaust. „Sie haben es gefunden“, flüstert er. „Ich habe gesehen, wie die Gräfin Ihren Füller nahm. Und wie sie Bijou den Stein umhängte. Ich hatte Angst – sie hätte mich entlassen, und niemand hätte mir geglaubt.“<br><br>„Jetzt glaubt man uns beiden“, sagst du. „Aber nur, wenn in Opicina die Polizei wartet, nicht der Käufer.“<br><br>Anton nickt zur Stirntür. „Dann müssen wir zur Lok. Nur der Lokführer kann den Bahnhof warnen.“'],
 ov(f){ const P=(n,x,y,w,h)=>`<image href="${A(n+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [`<defs><radialGradient id="nzWarm4"><stop offset="0" stop-color="#ffd690" stop-opacity=".3"/><stop offset="1" stop-color="#ffd690" stop-opacity="0"/></radialGradient></defs>
   ${f.fach?P('p_fach',160,668,158,84):''}${f.lupe?P('p_lupe',922,872,136,96):''}${f.wappen?P('p_mappe4',484,921,326,173):''}`,
   `<ellipse cx="310" cy="300" rx="80" ry="70" fill="url(#nzWarm4)" class="flicker"/><ellipse cx="930" cy="300" rx="80" ry="70" fill="url(#nzWarm4)" class="flicker"/>`]; }
};

/* ================= KAPITEL 5: DIE LOKOMOTIVE ================= */
const FARBE={r:['rot','#d8382c'],g:['grün','#2fa84a'],w:['weiß','#f4efe0'],b:['blau','#2f5fd8']};
const SIGNALE=[['rrr','Sofort halten! Gefahr auf der Strecke.'],['gwg','Arzt an den Zug.'],['rwb','Polizei an die Lokomotive.'],['bwr','Polizei an den Gepäckwagen.'],['bgb','Polizei an den Speisewagen.'],['wwg','Verspätung, sonst alles in Ordnung.'],['grg','Einen Wagen abhängen.']];
const SIGNAL_OK='bwr';
const BEWEIS_OK={gelegenheit:'loeschblatt',motiv:'police',beute:'halsband'};
const punkt=c=>`<span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:${FARBE[c][1]};border:2px solid #2a1c08;vertical-align:middle;margin-right:3px"></span>`;
function signalbuchHTML(){
 return papier(`<div style="text-align:center;font:700 16px Georgia,serif;color:#2c2b44">${tr('Signalbuch')}</div>
 <div style="text-align:center;font:italic 13px Georgia,serif;color:#4a4560;margin-bottom:8px">${tr('Laternensignale an den Stationsvorsteher – drei Farben nacheinander')}</div>
 ${SIGNALE.map(([c,t])=>`<div style="display:flex;align-items:center;gap:10px;border-top:1px dotted #9a7a5a;padding:6px 0;font:14px/1.3 Georgia,serif;color:#2a2416"><span style="flex:0 0 72px">${[...c].map(punkt).join('')}</span><span>${tr(t)}</span></div>`).join('')}`);
}
let beweis={gelegenheit:null,motiv:null,beute:null}, beweisLock=0;
function openBeweise(){
 const kand=()=>S.inv.filter(i=>!['handschuhe','span','span_brennt','signalbuch'].includes(i));
 const body=dialog('Lokführer Zanetti',`<p class="small" style="margin-top:0">${tr('„Gelegenheit, Motiv, Beute – wie vor Gericht. Zeigen Sie es mir, Fräulein.“ Tippe auf ein Feld, um ein Beweisstück hineinzulegen.')}</p>
 <div style="display:flex;flex-direction:column;gap:8px">${['gelegenheit','motiv','beute'].map(k=>`<button class="btn nzBw" data-k="${k}" style="display:flex;align-items:center;gap:10px;justify-content:flex-start;text-align:left;margin:0;min-height:64px">
  <span style="flex:0 0 92px;font:700 13px Georgia,serif;color:var(--amber)">${tr({gelegenheit:'Gelegenheit',motiv:'Motiv',beute:'Beute'}[k])}</span><span class="nzBwI" style="display:flex;align-items:center;gap:8px"></span></button>`).join('')}</div>
 <button class="btn pri nzBwOk">${tr('Beweise vorlegen')}</button><p class="nzBwMsg small" style="min-height:2.6em"></p>`,'Zurück');
 const msg=body.querySelector('.nzBwMsg');
 const draw=()=>body.querySelectorAll('.nzBw').forEach(b=>{ const i=beweis[b.dataset.k], it=i&&ITEMS[i];
  b.querySelector('.nzBwI').innerHTML=it?`<img src="${A(it.i)}" alt="" style="width:40px;height:40px;flex:0 0 40px"><span style="font-size:13px;line-height:1.2;white-space:normal;overflow-wrap:anywhere">${tr(it.n)}</span>`:`<span style="opacity:.6">${tr('– leer –')}</span>`; });
 draw();
 body.onclick=e=>{
  const b=e.target.closest('.nzBw');
  if(b){ const k=b.dataset.k, l=kand(), cur=l.indexOf(beweis[k]); beweis[k]=cur+1<l.length?l[cur+1]:null; sfx('click'); draw(); msg.textContent=''; return; }
  if(!e.target.closest('.nzBwOk')) return;
  if(Object.values(beweis).includes(null)){ msg.textContent=tr('Zanetti wartet. „Drei Dinge, Fräulein. Nicht weniger.“'); return; }
  if(Date.now()<beweisLock){ msg.textContent=tr('Zanetti winkt ab. „Denken Sie erst nach.“'); return; }
  if(Object.keys(BEWEIS_OK).every(k=>beweis[k]===BEWEIS_OK[k])){ S.f.beweise=1; sfx('chime'); closeDialog(); render();
   say('Zanetti betrachtet das Löschblatt, liest die Police, hält den Stein ins Morgenlicht. Lange sagt er nichts. Dann: „Grüne Tinte. Zwei Millionen. Und der Diamant am Hund … <b>Ich glaube Ihnen.</b> In Opicina gebe ich dem Vorsteher ein Laternensignal. Zünden Sie die Signallaterne an – ich muss den Regler halten. Das Signalbuch liegt im Spind.“'); return; }
  sfx('no'); beweisLock=Date.now()+5000;
  msg.textContent=tr('Zanetti schüttelt den Kopf. „Das beweist gar nichts. Ein Richter würde Sie auslachen.“');
 };
}
let signal=[null,null,null], signalLock=0;
function openSignal(){
 const body=dialog('Signallaterne',`<p class="small" style="margin-top:0">${tr('Stell die drei Farben ein, die Zanetti in Opicina nacheinander zeigen soll.')}</p>
 <div style="position:relative;border-radius:12px;overflow:hidden">${img('signallaterne.jpg','width:100%;display:block')}<div class="nzLicht" style="position:absolute;left:50%;top:51%;width:27%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;mix-blend-mode:color;transition:background .3s"></div></div>
 <div style="display:flex;justify-content:center;gap:14px;margin:12px 0 4px">${[0,1,2].map(k=>`<button class="nzSg" data-k="${k}" style="width:62px;height:62px;border-radius:50%;border:3px solid #6b4a1e;font:700 12px Georgia,serif;color:#2a1c08"></button>`).join('')}</div>
 <button class="btn pri nzSgOk">${tr('Signal geben')}</button><p class="nzSgMsg small" style="min-height:2.6em"></p>`,'Zurück');
 const msg=body.querySelector('.nzSgMsg'), licht=body.querySelector('.nzLicht'); let zuletzt=null;
 const draw=()=>{ body.querySelectorAll('.nzSg').forEach(b=>{ const c=signal[+b.dataset.k]; b.style.background=c?FARBE[c][1]:'#3a2c20'; b.textContent=c?'':(+b.dataset.k+1); b.setAttribute('aria-label',c?tr(FARBE[c][0]):'?'); });
  licht.style.background=zuletzt?FARBE[zuletzt][1]:'transparent'; };
 draw();
 body.onclick=e=>{
  const b=e.target.closest('.nzSg');
  if(b){ const k=+b.dataset.k, o='rgwb', cur=signal[k]?o.indexOf(signal[k]):-1; signal[k]=cur+1<4?o[cur+1]:null; zuletzt=signal[k]; sfx('click'); draw(); msg.textContent=''; return; }
  if(!e.target.closest('.nzSgOk')) return;
  if(signal.includes(null)){ msg.textContent=tr('Ein Signal hat drei Farben.'); return; }
  if(Date.now()<signalLock){ msg.textContent=tr('Zanetti hebt die Hand. „Ruhig. Noch einmal überlegen.“'); return; }
  if(signal.join('')===SIGNAL_OK){ S.f.signal=1; sfx('chime'); closeDialog(); render();
   say('Zanetti zieht an der Pfeife. Der Zug rollt in Villa Opicina ein. Er hebt die Laterne: <b>Blau – Weiß – Rot.</b> Auf dem Bahnsteig reißt der Vorsteher die Augen auf – und läuft zum Telefon …'); setTimeout(win,4200); return; }
  sfx('no'); signalLock=Date.now()+5000;
  msg.textContent=tr('Zanetti zögert. „Sind Sie sicher? Ein falsches Signal – und der Käufer ist gewarnt.“');
 };
}
const R5={
 title:'Die Lokomotive', chapter:'Kapitel 5', img:A('lok.jpg'), introImg:A('intro5.jpg'), endImg:A('finale.jpg'), last:true,
 intro:['6:55. Postumia. Die Sonne geht über dem Karst auf.','Anton und du klettert über die Kohlen des Tenders nach vorn. Der Wind reißt an deinem Mantel.','Auf dem Führerstand fährt Lokführer Bruno Zanetti herum. „Die Diebin! Was wollen Sie auf meiner Lok?“','Noch eine halbe Stunde bis Villa Opicina. Dort wartet der Käufer.'],
 keep:['notizbuch','fahrplan','loeschblatt','halsband','telegramm','codebuch','police'],
 firstMsg:'Der Führerstand. Lokführer Zanetti lehnt am rechten Fenster, die Hand am Regler, und lässt dich nicht aus den Augen.',
 soon:'Ende. Danke fürs Spielen!',
 combos:[],
 comboNo:{
  'signalbuch+span_brennt':'Das Signalbuch anzünden? Bist du verrückt?',
  'handschuhe+span':'Die Handschuhe brauchst du für die heiße Feuertür, nicht für den Span.',
  'codebuch+signalbuch':'Zwei Codes: einer für Telegramme, einer für Laternen. Was im Telegramm stand, sagt dir, welches Laternensignal passt.',
  'signalbuch+telegramm':'„Abholung im Gepäckwagen.“ Dorthin muss die Polizei. Such im Signalbuch das passende Signal.',
  'halsband+handschuhe':'Den Diamanten mit Handschuhen anfassen? Gute Idee für die Fingerabdrücke – aber jetzt nicht wichtig.'
 },
 cuts:[],
 hot:[
  {id:'lokfuehrer',r:[958,190,128,390],act(){ if(S.f.beweise) return S.f.laterne?'„Die Laterne brennt. Welches Signal soll ich geben, Fräulein?“':'„Zünden Sie die Laterne an. Das Signalbuch ist im Spind. Ich halte den Regler.“';
   openBeweise(); return '„Gelegenheit, Motiv, Beute“, brummt Zanetti. „Zeigen Sie es mir.“'; }},
  {id:'fenster',r:[10,170,186,400],act:()=>'Die Sonne geht über dem Karst auf. Weiße Steine, Wacholder, der Wind pfeift durch den Führerstand.'},
  {id:'front',r:[345,128,452,132],act:()=>'Durch die runden Fenster: die Gleise, die sich durch die Steinwüste winden. Irgendwo dahinter liegt Opicina.'},
  {id:'armaturen',r:[262,205,620,460],act:()=>'Manometer, Wasserstandsgläser, der Regler. Zanetti hat alles im Blick.',no:{lupe:'Die Zeiger zittern. Volle Fahrt.'}},
  {id:'pfeife',r:[205,0,52,412],act:()=>'Der Zug für die Dampfpfeife. Lieber nicht – sonst weckst du den ganzen Zug. Und die Gräfin.'},
  {id:'bremse',r:[110,580,240,620],act:()=>'Der Bremshebel. Zanetti knurrt: „Finger weg.“'},
  {id:'handschuhe',r:[12,652,136,306],vis:()=>!S.f.hand,act(){ S.f.hand=1; give('handschuhe'); render(); return 'Die <b>Handschuhe</b> des Heizers. Er ist hinten im Tender und schaufelt Kohlen.'; }},
  {id:'spaene',r:[8,1045,200,295],act(){ if(has('span')||has('span_brennt')||S.f.laterne) return 'Eine Kiste mit Anzündspänen.'; give('span'); return 'Du nimmst einen <b>Span</b> aus der Kiste.'; }},
  {id:'feuer',r:[368,688,394,384],act(){ if(S.f.feuer) return 'Die Feuertür steht offen. Die Glut brüllt.'; return 'Die Feuertür. Durch die Ritzen leuchtet rote Glut. Der Griff ist glühend heiß.'; },
   use:{handschuhe(){ if(S.f.feuer) return 'Die Tür ist schon offen.'; S.f.feuer=1; take('handschuhe'); sfx('door'); render(); return 'Mit den dicken Handschuhen packst du den Griff und reißt die Feuertür auf. Hitze schlägt dir entgegen.'; },
    span(){ if(!S.f.feuer) return 'Die Feuertür ist zu – und der Griff viel zu heiß, um ihn mit bloßen Händen anzufassen.'; take('span'); give('span_brennt'); return 'Du hältst den Span in die Glut. Er fängt sofort Feuer.'; }},
   no:{signalbuch:'Das Signalbuch ins Feuer? Niemals!',police:'Den Beweis verbrennen? Genau das würde der Gräfin gefallen.'}},
  {id:'schaufel',r:[650,700,180,510],act:()=>'Die Kohlenschaufel des Heizers.'},
  {id:'spind',r:[884,594,190,316],act(){ if(S.f.spind) return 'Der Spind ist offen. Mützen, Ölkanne, Lappen.'; S.f.spind=1; give('signalbuch'); render(); return 'Im Spind: Mützen, eine Ölkanne – und das <b>Signalbuch</b>.'; }},
  {id:'laterne',r:[838,878,214,396],act(){
   if(!S.f.laterne) return 'Die Signallaterne mit Farbscheiben: rot, grün, weiß, blau. Sie ist aus.';
   if(!S.f.beweise) return 'Die Laterne brennt. Aber Zanetti glaubt dir noch nicht – er wird kein Signal geben.';
   openSignal(); return 'Die Signallaterne brennt. Welche Farben?'; },
   use:{span_brennt(){ if(S.f.laterne) return 'Die Laterne brennt schon.'; S.f.laterne=1; take('span_brennt'); sfx('chime'); render(); return 'Du hältst den brennenden Span an den Docht. Die Signallaterne leuchtet auf – rot, grün, weiß, blau.'; }},
   no:{span:'Der Span brennt nicht. Du brauchst Feuer.',handschuhe:'Die Laterne ist kalt. Handschuhe brauchst du woanders.'}}
 ],
 hint(){ const f=S.f;
  if(!f.beweise) return ['Zanetti will Beweise: Gelegenheit, Motiv, Beute.','Dein Notizbuch stellt die drei Fragen. Wer hatte deinen Füller? Warum der Diebstahl? Wo ist die Träne?','Tippe auf Zanetti (rechtes Fenster): Gelegenheit = Löschblatt, Motiv = Police, Beute = Halsband.'];
  if(!f.laterne){
   if(!f.feuer) return ['Die Signallaterne muss brennen. Woher bekommst du Feuer?','Die Feuertür ist glühend heiß. Am Haken links hängt etwas.','Nimm die Handschuhe und benutze sie an der Feuertür.'];
   return ['Das Feuer brennt. Wie bringst du es zur Laterne?','In der Kiste links liegen Anzündspäne.','Halte einen Span ins Feuer und benutze den brennenden Span an der Laterne.']; }
  if(!f.spind) return ['Zanetti sagt: Das Signalbuch ist im Spind.','Öffne den Spind rechts.'];
  return ['Welche Signale gibt es? Lies das Signalbuch.','Wo soll der Käufer die „Ware“ abholen? Das steht im entschlüsselten Telegramm.','Polizei an den Gepäckwagen: Blau – Weiß – Rot. Tippe auf die Laterne.']; },
 end:['Ende – Nachtzug nach Triest','In Villa Opicina warten keine Käufer auf Bijou, sondern zwei Carabinieri. Herr Bassi, Juwelier aus Triest, wird am Hundekorb verhaftet – mit einem Gepäckschein auf den Namen „L. Ferri“ in der Tasche.<br><br>Um 7:48, im goldenen Morgenlicht, rollt der Zug in Trieste Centrale ein. Auf dem Bahnsteig wartet die Polizei, wie versprochen. Aber sie nimmt nicht dich mit. Gräfin Ilona Varga verlässt den Zug in Handschellen, Anton Weiss sagt als Zeuge aus, und Bijou bekommt ein neues Halsband.<br><br>Und du? Du bekommst deinen grünen Füller zurück. Die Titelgeschichte schreibst du noch am selben Morgen, in einem Café am Hafen:<br><b>„Die Träne von Ragusa – eine Nacht im D 211“.</b>'],
 ov(f){ const P=(n,x,y,w,h)=>`<image href="${A(n+'.webp')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  return [`<defs><radialGradient id="nzFeuer"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient></defs>
   ${f.hand?P('p_hand',10,650,140,315):''}${f.feuer?P('p_feuer',300,680,540,680):''}${f.spind?P('p_spind',872,586,210,332):''}${f.laterne?P('p_laterne',830,870,245,510):''}`,
   (f.feuer?`<ellipse cx="560" cy="900" rx="260" ry="230" fill="url(#nzFeuer)" class="flicker"/>`:`<ellipse cx="565" cy="890" rx="150" ry="140" fill="url(#nzFeuer)" opacity=".35" class="flicker"/>`)
   +(f.laterne?`<ellipse cx="950" cy="1100" rx="120" ry="110" fill="url(#nzFeuer)" class="flicker"/>`:'')]; }
};

return {
 id:'nachtzug',
 title:'Nachtzug nach Triest',
 genre:'Krimi',
 tagline:'Herbst 1936. Ein gestohlener Diamant, ein falscher Verdacht – und nur eine Nacht bis Triest.',
 cover:A('cover.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1,R2,R3,R4,R5],
 firstMsg:'Tippe auf Dinge, um sie zu untersuchen.'
};
}
