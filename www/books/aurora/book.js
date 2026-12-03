// Die Aurora – Spezialbuch (Abenteuer, nur App)
// 1912: Ada Falk, zwölf, reist als blinde Passagierin auf dem Luftschiff ihrer Mutter mit.
// Nutzt die Spezialbuch-Technik: Blickrichtungen (views), Nahszenen (scenes), Effekte (fx), Filme.
export default function aurora(api){
const {tr,tf,lang,S,give,take,has,say,sfx,tone,render,win,openLock,openSafe,openPaper,openPaperHTML,flash,cutStyle,room,dialog,closeDialog,goView,zoomOut,playFilm}=api;
const A=name=>'books/aurora/img/'+name;
const V=name=>'books/aurora/video/'+name;
const W=1086, H=1448;
const jf=(x,y,fs)=>`<g font-family="Georgia,serif" font-weight="700" font-size="${fs}" text-anchor="middle" dominant-baseline="middle" letter-spacing="${fs/8}"><text x="${x+1.5}" y="${y+1.5}" fill="#ffe9a8" opacity=".45">J.F.</text><text x="${x}" y="${y}" fill="#3b2a10" opacity=".85">J.F.</text></g>`;
const img=(src,st='')=>`<img src="${A(src)}" alt="" style="display:block;width:100%;${st}">`;

/* ================= BILDZEICHEN (sprachneutral, SVG) ================= */
// Motor wecken – Schritte 1–3 in Adas Notizbuch, 3–5 auf dem Schild in der Gondel (Kapitel 4)
const PICTO={
 tropfen:'<path d="M20 5C14 15 10 20 10 25a10 10 0 0 0 20 0c0-5-4-10-10-20z"/>',
 funke:'<path d="M23 3L9 22h9l-4 15 15-20h-9z"/>',
 hebel:'<circle cx="12" cy="30" r="5"/><path d="M15 27L31 9"/><circle cx="32" cy="8" r="3.4"/><path d="M5 36h22"/>'
};
const picto=(k,n)=>`<div style="text-align:center"><svg viewBox="0 0 40 40" width="46" height="46" fill="none" stroke="#2a3a5a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${PICTO[k]}</svg><div style="font:700 15px/1 Georgia,serif;color:#2a3a5a">${n}</div></div>`;

/* ================= GEGENSTÄNDE ================= */
const ITEMS={
 notizbuch:{n:'Notizbuch',i:'notizbuch.png',paper:['Adas Notizbuch','<b>Mein geheimes Reisetagebuch</b><br>Ada Falk, 12 Jahre<br><br>Morgen startet die Aurora! Mama hat sie gebaut – jede Strebe, jede Niete. Aber in der Zeitung steht nur: „Das Luftschiff des Barons von Ahlen“. Pah.<br><br>Mama sagt, ich bin zu jung für die Überfahrt. Darum reise ich in der großen Hutschachtel.<br><br><b>Was ich über Mama weiß:</b><br>– Zahlen vergisst sie ständig. Darum stellt sie alle ihre Schlösser auf ihr Schiff ein: <b>erst die Motoren, dann die Gaszellen.</b><br>– Ohne ihren Engländer geht sie nirgendwo hin.<br>– So weckt Mama einen Motor (hab ich in der Werft abgezeichnet, der Rest fehlt noch):'+
  '<div style="display:flex;gap:14px;justify-content:center;margin:10px 0 2px">'+picto('tropfen',1)+picto('funke',2)+picto('hebel',3)+'<div style="align-self:center;font-size:22px;color:#2a3a5a">…</div></div>']},
 stablampe:{n:'Stablampe',i:'stablampe.png',d:'Mamas elektrische Stablampe. An Bord der Aurora ist jedes offene Feuer verboten – das Gas über euch würde brennen wie Zunder.'},
 englaender:{n:'Engländer',i:'englaender.png',d:'Mamas Engländer – ein verstellbarer Schraubenschlüssel. In den Griff sind die Buchstaben J.F. geritzt.'},
 leine:{n:'Halteleine',i:'leine.png',d:'Eine lange, feste Leine, wie man sie beim Landen zum Festmachen braucht.'},
 haken:{n:'S-Haken',i:'haken.png',d:'Ein großer eiserner S-Haken. Daran hängt man schwere Gepäckstücke auf.'},
 leineHaken:{n:'Leine mit Haken',i:'leineHaken.png',d:'Die Halteleine, fest an den S-Haken geknotet. Damit kann man sich irgendwo einhaken – und hinabklettern.'}
};

/* ================= BAUPLAN (SVG, zählbar: 4 Motorgondeln, 12 Gaszellen) ================= */
function bauplanSVG(){
 const x0=170,x1=920,cy=640,rh=150;
 // Rumpf als Zigarre, Gaszellen als senkrechte Kammern
 const hull=`M${x0} ${cy}C${x0} ${cy-rh*1.05} ${x0+120} ${cy-rh} ${x0+200} ${cy-rh}H${x1-170}C${x1-60} ${cy-rh} ${x1} ${cy-60} ${x1} ${cy}S${x1-60} ${cy+rh} ${x1-170} ${cy+rh}H${x0+200}C${x0+120} ${cy+rh} ${x0} ${cy+rh*1.05} ${x0} ${cy}z`;
 const cw=(x1-x0-70)/12; let cells='';
 for(let i=0;i<12;i++){ const x=x0+35+i*cw, k=Math.min(1,Math.min(i+.6,12-i-.4)/2.2), h=rh*(.55+.4*k);
  cells+=`<rect x="${x+5}" y="${cy-h}" width="${cw-10}" height="${h*2-18}" rx="${cw/2.6}" stroke-dasharray="7 5"/>`; }
 const gond=[0,1,2,3].map(k=>{ const x=x0+150+k*175, y=cy+rh+(k%2?62:36);
  return `<path d="M${x} ${cy+rh-6}L${x-12} ${y-14}M${x+40} ${cy+rh-6}L${x+52} ${y-14}"/><rect x="${x-22}" y="${y-16}" width="86" height="30" rx="15"/><path d="M${x+70} ${y-26}v52M${x+64} ${y-1}h12" stroke-width="5"/>`; }).join('');
 const fins=`<path d="M${x1-120} ${cy-rh+12}l70-70h40l-20 95zM${x1-120} ${cy+rh-12}l70 70h40l-20-95z"/>`;
 const cabin=`<path d="M${x0+95} ${cy+rh-20}q60 52 160 52h20v-46"/><rect x="${x0+120}" y="${cy+rh-2}" width="120" height="16" rx="5"/>`;
 return `<svg viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;width:100%;height:100%" preserveAspectRatio="none"><g fill="none" stroke="#e9f2ff" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" opacity=".88">
  <path d="${hull}"/>${cells}${fins}${gond}${cabin}
  <path d="M${x0+30} ${cy+rh-8}H${x1-140}" stroke-width="1.6" stroke-dasharray="3 7"/>
  <g transform="translate(${x0+40} ${cy+rh+150})" stroke-width="2"><path d="M0 0h300M0-8v16M300-8v16M150-6v12"/></g></g></svg>`;
}

/* ================= KAPITEL 1: DER GEPÄCKRAUM ================= */
// Licht der schwingenden Lampe: in jeder Ansicht pendelt derselbe Lichtfleck (Aufhängung je Ansicht woanders).
const LAMP={type:'lamp',period:4.6,amp:10,dark:.42};
const R1={
 title:'Der Gepäckraum', chapter:'Kapitel 1', introImg:A('intro1.jpg'),
 introVideo:{src:V('intro1.mp4'),fit:'cover',subs:[[0,4.5,'Frankfurt, im Frühjahr 1912. Mitten in der Nacht gleitet die Aurora aus ihrer Halle.'],[4.5,9,'An Bord: vierzig Passagiere, die Mannschaft – und eine, die gar nicht hier sein dürfte.']]},
 intro:['Ein Ruck reißt dich aus dem Schlaf. Dann noch einer.','Es ist eng und dunkel – richtig, du liegst in der großen Hutschachtel. Seit dem Start bist du die blinde Passagierin der Aurora.','Draußen grollt Donner. Und etwas stimmt nicht: Das Brummen der Motoren ist verstummt.','Du hebst den Deckel an.'],
 onStart(){ give('notizbuch'); },
 firstMsg:'Du bist im Gepäckraum. <b>Wische</b> nach links oder rechts (oder tippe die Pfeile am Rand), um dich umzusehen. In deiner Tasche steckt dein <b>Notizbuch</b>.',
 view:'sued', viewLoop:true,
 combos:[
  {a:'leine',b:'haken',t:()=>{ take('leine'); take('haken'); give('leineHaken'); return 'Du knotest die Leine mit einem doppelten Knoten an den S-Haken – so, wie Mama es dir gezeigt hat. Fertig: eine <b>Leine mit Haken</b>.'; }}
 ],
 comboNo:{'englaender+stablampe':'Die Stablampe ist heil. Da gibt es nichts zu schrauben.','englaender+haken':'Der Haken braucht keine Schraube – nur etwas, woran man ihn befestigt.','englaender+leine':'Eine Leine schraubt man nicht. Man knotet sie.','leine+stablampe':'Eine Lampe an einer Leine? Hübsch, aber du willst hinunterklettern, nicht angeln.','notizbuch+stablampe':'Du leuchtest auf dein Notizbuch. Deine Schrift ist immer noch krakelig.'},
 noUse:(i,id)=>i==='notizbuch'?'Dein Notizbuch hilft dir beim Nachdenken – nicht beim Anfassen.':'',
 views:[
  // SÜD: Adas Versteck
  {id:'sued', name:'Südwand – dein Versteck', imgFor:f=>A(f.haken?'sued_leer.jpg':'sued.jpg'), fx:[{...LAMP,x:560,y:-220,len:340,throw:180,drop:620,r:720},{type:'dust',clip:[200,200,700,800],n:30}],
   hot:[
    {id:'hutschachtel',r:[285,910,460,380],act:()=>'Deine Hutschachtel. Drinnen liegen noch dein Kissen und die Krümel von drei Butterbroten. Zwei Tage hast du hier durchgehalten.'},
    {id:'stapel',r:[0,400,275,900],act:()=>'Hutschachteln über Hutschachteln. Auf einer steht in goldener Schrift ein Pariser Modehaus. Die Damen an Bord reisen nicht mit leichtem Gepäck.'},
    {id:'schrank',r:[765,385,321,915],no:{englaender:'Den Koffer des Barons aufbrechen? Mama würde Ärger bekommen, nicht er.',stablampe:'Du leuchtest auf das Schloss: ein Wappen mit den Buchstaben v. A. – Baron von Ahlen.'},act:()=>'Ein riesiger Schrankkoffer mit Messingecken, Monogramm <b>v. A.</b> Der Koffer des Barons von Ahlen. Fest verschlossen.'},
    {id:'stange',r:[130,220,830,70],vis:()=>S.f.haken,act:()=>'Die Garderobenstange. Leere Bügel schaukeln im Takt des Schiffs.'},
    {id:'haken',r:[480,225,150,185],vis:()=>!S.f.haken,act(){ S.f.haken=1; give('haken'); return 'An der Garderobenstange hängt ein großer eiserner <b>S-Haken</b>. Du hakst ihn aus.'; }}
   ]},
  // WEST: Postsäcke über der Luke, Ballastnetz, dunkle Ecke
  {id:'west', name:'Westwand – die Postluke', imgFor:f=>A(f.luke?'west_offen.jpg':f.sacks?'west_frei.jpg':'west.jpg'),
   fx:f=>FX_WEST,
   hot:[
    {id:'ballast',r:[20,390,330,610],act:()=>'Ein Netz voller Sandsäcke: <b>Ballast</b>. Wirft man ihn ab, steigt das Schiff. Mama sagt, ein Luftschiff ist eine schwebende Waage.'},
    {id:'ecke',r:[840,700,246,600],no:{englaender:'Du stocherst mit dem Engländer im Dunkeln herum. Er stößt gegen etwas Weiches.'},
     act:()=>S.f.leine?'Die Ecke ist leer – bis auf Staub und eine tote Motte.':'Diese Ecke ist <b>stockdunkel</b>. Das Licht der schwingenden Lampe reicht nicht bis hierher. Ab und zu meinst du, etwas schimmern zu sehen.',
     use:{stablampe(){ if(S.f.leine) return 'Nur Staub. Hier ist nichts mehr.'; S.f.leine=1; give('leine'); return 'Der Lichtkegel fällt in die Ecke. Dort liegt eine aufgerollte <b>Halteleine</b> mit einem Messingring – du nimmst sie mit.'; }}},
    {id:'saecke',r:[190,900,650,350],vis:()=>!S.f.sacks,no:{stablampe:'Im Licht siehst du: Die Säcke liegen auf einer <b>Klappe im Boden</b>.',haken:'Du ziehst mit dem Haken am Riemen. Er gibt keinen Millimeter nach – die Mutter hält ihn fest.'},
     act:()=>'Drei schwere Postsäcke, festgezurrt mit einem Lederriemen. Der Riemen ist mit einer großen <b>Flügelmutter</b> an einem Ring im Boden befestigt – völlig festgerostet. Unter den Säcken zeichnet sich eine Kante ab.',
     use:{englaender(){ S.f.sacks=1; sfx('slide'); return 'Du setzt den Engländer an. Ein Ruck – die Mutter dreht sich quietschend. Der Riemen fällt, du rollst die Säcke beiseite. Darunter: die <b>Postluke</b>! Durch sie wirft man über den Städten die Luftpost ab.'; }}},
    {id:'luke',r:[260,1080,580,360],vis:()=>S.f.sacks,zoom:'luke',act:()=>S.f.luke?'':'Die Postluke. Ein Hebel hält sie verschlossen.'}
   ]},
  // NORD: Tür, Pult, Bauplan
  {id:'nord', name:'Nordwand – die Tür', img:A('nord.jpg'), fx:[{...LAMP,x:540,y:-240,len:360,throw:-160,drop:600,r:760}],
   hot:[
    {id:'tuer',r:[300,420,470,780],no:{englaender:'Innen hat die Tür keine Schrauben – nur das Schloss. Und der Riegel sitzt draußen.',stablampe:'Durch den Türspalt fällt kein Licht. Draußen im Gang ist alles dunkel.',haken:'Du schiebst den Haken durch den Spalt. Den Riegel draußen erreichst du nicht.'},
     act(){ if(!S.f.tuer){ S.f.tuer=1; sfx('door'); return 'Du rüttelst an der Tür. <b>Von außen verriegelt!</b> Draußen entfernen sich Schritte. Eine Stimme, die du kennst – der Baron: „… und hier kommt vor dem Morgen niemand heraus.“<br>Hat er dich gehört?'; } return 'Die Tür ist von außen verriegelt. Hier kommst du nicht hinaus.'; }},
    {id:'pult',r:[0,630,345,670],act:()=>'Das Pult des Gepäckmeisters. Im Frachtbuch steht Zeile um Zeile Gepäck. Ganz unten, in Eile gekritzelt: „Schrankkoffer v. A. – <b>nicht</b> wiegen, <b>nicht</b> öffnen. Anweisung des Barons.“'},
    {id:'plan',r:[800,600,245,200],zoom:'bauplan',act:()=>'Ein gerahmter Bauplan der Aurora.'},
    {id:'eimer',r:[825,995,195,240],act:()=>'Ein Feuereimer – voller Sand, nicht Wasser. Über euch schweben Tausende Kubikmeter Gas. Ein einziger Funke …'}
   ]},
  // OST: Kofferstapel, Bullauge, die Lampe selbst
  {id:'ost', name:'Ostwand – das Bullauge', img:A('ost.jpg'), fx:[{...LAMP,x:543,y:185,len:240,spriteY:0,throw:60,drop:420,r:720,sprite:A('lampe_fx.png'),sw:230,sh:296},{type:'lightning',clip:{c:[826,441,128]},every:[7,13],room:.1},{type:'drops',clip:{c:[826,441,128]},n:14}],
   hot:[
    {id:'koffer',r:[0,210,760,1110],zoom:'stapel',act:()=>'Ein wackliger Turm aus Koffern.'},
    {id:'bullauge',r:[650,265,350,360],zoom:'bullauge',act:()=>''},
    {id:'lampe',r:[430,180,230,310],act:()=>'Die Deckenlampe pendelt hin und her. Das ganze Schiff schaukelt – als triebe es steuerlos im Wind.'}
   ]}
 ],
 scenes:{
  bauplan:{img:A('bauplan_nah.jpg'),
   ov:f=>[bauplanSVG().replace(/^<svg[^>]*>|<\/svg>$/g,''),''],
   hot:[{id:'plan2',r:[80,400,925,640],act(){ S.f.plan=1; return 'Der Längsschnitt der Aurora, mit weißer Tusche gezeichnet. Mamas Handschrift erkennst du sofort, auch ohne Worte: oben die <b>Gaszellen</b>, unten die <b>Motorgondeln</b> mit ihren Propellern.'; }}]},
  stapel:{img:A('stapel_nah.jpg'), ov:f=>[jf(541,1044,34),''],
   hot:[
    {id:'mamakoffer',r:[85,830,905,520],zoom:'koffer',act:()=>S.f.koffer?'':'Ganz unten im Stapel: ein abgewetzter Werkzeugkoffer mit den Buchstaben <b>J.F.</b> – Johanna Falk. Mamas Koffer!'},
    {id:'hutkoffer',r:[330,20,520,330],act:()=>'Ein Hutkoffer aus Krokodilleder. Ein Schild verspricht: „Mit größter Sorgfalt behandeln“. Du behandelst ihn mit größter Vorsicht und lässt ihn stehen.'},
    {id:'mitte',r:[40,340,1000,480],act:()=>'Koffer mit Aufklebern aus Hamburg, Paris und New York. Einer riecht nach Zigarren.'}
   ]},
  koffer:{imgFor:f=>A(f.kofferLeer?'koffer_leer.jpg':f.koffer?'koffer_offen.jpg':'koffer_zu.jpg'), ov:f=>[f.koffer?jf(543,162,26):jf(529,628,46),''],
   hot:[
    {id:'schloss',r:[340,700,410,270],vis:()=>!S.f.koffer,no:{englaender:'Mamas Koffer aufbrechen? Mit ihrem eigenen Engländer? Das würde sie dir nie verzeihen.'},
     act(){ openLock({title:'Mamas Koffer',vals:[0,1,2,3,4,5,6,7,8,9],show:x=>x,code:[4,1,2],start:[0,0,0],ok(){ S.f.koffer=1; sfx('unlock'); say('Klack! Der Deckel springt auf. Mamas Werkzeug – sauber in Reih und Glied. Zwei Plätze sind leer, zwei Dinge liegen obenauf.'); render(); }}); return 'Ein Messingschloss mit <b>drei Zahlenrädchen</b>. Es öffnet sich erst, wenn alle drei richtig stehen.'; }},
    {id:'inhalt',r:[90,630,920,460],vis:()=>S.f.koffer,act(){ if(S.f.kofferLeer) return 'Zangen, Feilen, Schraubendreher – und ein leeres Fach in Form eines großen Ventilschlüssels. Wo ist der?'; S.f.kofferLeer=1; give('stablampe'); give('englaender'); return 'Obenauf liegen Mamas <b>Stablampe</b> und ihr <b>Engländer</b>. Du nimmst beide. Seltsam: Ein Fach ist leer – geformt wie ein großer Ventilschlüssel.'; }}
   ]},
  bullauge:{img:A('bullauge_nah.jpg'),
   fx:[{type:'clouds',clip:{c:[543,604,372]},speed:60,color:'120,135,165',alpha:.3},{type:'rain',clip:{c:[543,604,372]},n:60,angle:22},{type:'lightning',clip:{c:[543,604,372]},every:[4,8],room:.12},{type:'drops',clip:{c:[543,604,372]},n:22}],
   hot:[{id:'draussen',r:[170,232,745,745],act(){ S.f.aussen=1; return 'Draußen: Wolken, Regen, Nacht. Beim nächsten Blitz siehst du die Motorgondel auf dieser Seite – <b>ihr Propeller steht still</b>. Die Aurora treibt.'; }}]},
  luke:{imgFor:f=>A(f.luke?'luke_offen.jpg':'luke_zu.jpg'),
   ov:f=>[f.luke&&f.lit?`<defs><radialGradient id="lkL" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient></defs><ellipse cx="543" cy="830" rx="280" ry="220" fill="url(#lkL)"/>`:'',''],
   fx:f=>f.luke?[{type:'dust',clip:[240,520,600,560],n:26,color:'210,220,240,.5'}]:null,
   hot:[
    {id:'hebel',r:[700,620,260,260],vis:()=>!S.f.luke,act(){ S.f.luke=1; sfx('door'); setTimeout(()=>sfx('wind'),300); return 'Du ziehst den Hebel. Die Klappe schwingt nach unten auf – eiskalter Wind heult herauf! Darunter ist alles <b>schwarz</b>.'; }},
    {id:'schacht',r:[240,500,600,600],vis:()=>S.f.luke,
     no:{leine:'Woran willst du die Leine festmachen? Der Lukenrand ist glatt, kein Ring, kein Haken.',haken:'Ein Haken allein hält dich nicht. Daran fehlt noch etwas zum Festhalten.',englaender:'Du klopfst mit dem Engländer an den Rand. Es hallt hohl in die Tiefe.'},
     act:()=>S.f.lit?'Etwa drei Meter unter dir verläuft ein schmaler Steg: der <b>Kiel-Laufgang</b>. Keine Leiter weit und breit.':'Schwarze Tiefe. Wind pfeift herauf. Wie tief es hinuntergeht? Du siehst nichts.',
     use:{stablampe(){ S.f.lit=1; flash(); return 'Du leuchtest hinab. Etwa drei Meter unter dir verläuft ein schmaler Steg zwischen Streben und Stoffbahnen: der <b>Kiel-Laufgang</b>. Zum Springen zu tief.'; },
          leineHaken(){ if(!S.f.lit) return 'Du willst dich in eine Tiefe abseilen, die du nicht einmal sehen kannst? Erst einmal nachsehen, wie weit es hinuntergeht.'; S.f.down=1; take('leineHaken'); sfx('slide'); setTimeout(win,2200); return 'Du hakst den S-Haken fest um die Lukenkante, ziehst zweimal kräftig – hält. Hand über Hand hangelst du dich hinab in den Wind …'; }}}
   ]}
 },
 hint(){ const f=S.f;
  if(!f.koffer&&!f.plan) return ['Lies dein Notizbuch noch einmal. Was weißt du über Mamas Schlösser?','Mama nimmt Zahlen ihres Schiffs. Irgendwo hier hängt ein Plan der Aurora.','Schau dir den Bauplan an der Nordwand aus der Nähe an. Zähle die Motorgondeln und die Gaszellen.'];
  if(!f.koffer) return ['Irgendwo hier steht Mamas Werkzeugkoffer.','Er steckt ganz unten im Kofferstapel (Ostwand). Erst die Motoren, dann die Gaszellen.','4 Motorgondeln, 12 Gaszellen: Stell die Rädchen auf 4 – 1 – 2.'];
  if(!f.kofferLeer) return ['Der Koffer ist offen.','Nimm heraus, was obenauf liegt.'];
  if(!f.leine) return ['In einer Ecke ist es stockdunkel. Manchmal schimmert dort etwas, wenn die Lampe ausschwingt.','Die Ecke an der Westwand. Du hast jetzt Licht.','Benutze die Stablampe an der dunklen Ecke.'];
  if(!f.sacks) return ['Die Postsäcke liegen auf etwas.','Der Riemen hält mit einer festgerosteten Flügelmutter.','Benutze den Engländer an den Postsäcken.'];
  if(!f.luke) return ['Unter den Säcken ist eine Klappe.','Sieh dir die Postluke aus der Nähe an und zieh den Hebel.'];
  if(!f.lit) return ['Wie tief geht es hinunter?','Leuchte mit der Stablampe in die offene Luke.'];
  if(!has('leineHaken')&&!f.haken) return ['Eine Leine allein hält nirgends. Du brauchst etwas zum Einhaken.','An der Garderobenstange (Südwand) hängt ein großer Haken.'];
  if(!has('leineHaken')) return ['Leine und Haken gehören zusammen.','Kombiniere Halteleine und S-Haken im Inventar.'];
  return ['Du hast alles für den Abstieg.','Benutze die Leine mit Haken an der offenen Luke.']; },
 endVideo:{pan:{layers:[{src:A('ende1.jpg'),depth:1}],from:[50,30,1.35],to:[50,70,1.05],dur:7},subs:[[.5,6.5,'Der Kiel-Laufgang: ein schmaler Steg zwischen Himmel und Meer.']]},
 endImg:A('ende1.jpg'),
 end:['Kapitel 1 geschafft','Du landest auf dem schmalen Steg. Über dir knattert die Hülle im Sturm, links und rechts nur gespannter Stoff – und darunter die Nacht über dem Meer.<br><br>Weiter vorn verschwindet ein Lichtschein Richtung Salon. Eine Stimme, kühl und zufrieden: <b>„Falk ist verstaut. Bis zum Morgen ist alles vorbei.“</b><br><br>Der Baron. Und er spricht von Mama.'],
 soon:'Kapitel 2: Der Speisesalon – bald verfügbar'
};
// Westwand: Lampenlicht + kurzes Schimmern in der dunklen Ecke, wenn die Lampe ganz ausschwingt (Hinweis auf die Leine)
const FX_WEST=[{...LAMP,x:520,y:-240,len:360,throw:120,drop:600,r:700,dark:.5},{type:'glint',x:960,y:1060,r:12,sync:'lamp',side:1,vis:()=>!S.f.leine}];

return {
 id:'aurora',
 special:true,
 title:'Die Aurora',
 genre:'Abenteuer',
 tagline:'1912. Das größte Luftschiff der Welt treibt steuerlos durch den Sturm. Deine Mutter hat es gebaut – und jemand will, dass es abstürzt.',
 cover:A('cover.jpg'),
 size:[W,H],
 asset:A,
 items:ITEMS,
 rooms:[R1],
 firstMsg:'Tippe auf Dinge, um sie zu untersuchen.'
};
}
