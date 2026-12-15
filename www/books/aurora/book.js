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
 leineHaken:{n:'Leine mit Haken',i:'leineHaken.png',d:'Die Halteleine, fest an den S-Haken geknotet. Damit kann man sich irgendwo einhaken – und hinabklettern.'},
 schlafpulver:{n:'Schlafpulver',i:'schlafpulver.png',d:'Ein gefaltetes Papierbriefchen mit Resten von weißem Pulver. Es riecht bitter. Das hat der Baron in die Bowle gemischt – darum schläft die ganze Mannschaft. <b>Ein Beweis!</b>'},
 kelle:{n:'Bowlenkelle',i:'kelle.png',d:'Eine silberne Bowlenkelle mit langem Stiel und tiefer Schöpfkelle.'},
 spazierstock:{n:'Spazierstock',i:'spazierstock.png',d:'Der Spazierstock des Barons: schwarzes Holz, ein Silberknauf mit den Buchstaben v. A.'},
 kellenStock:{n:'Stock mit Kelle',i:'kellenStock.png',d:'Der Spazierstock, die Bowlenkelle fest in den Griff geklemmt. Eine lange Schaufel – damit kommt man auch ganz nach hinten.'},
 kurbel:{n:'Kurbel',i:'kurbel.png',d:'Eine Messingkurbel mit Holzgriff. Sie gehört an die Registrierkasse.'},
 dienstschluessel:{n:'Dienstschlüssel',i:'dienstschluessel.png',d:'Ein großer Schlüssel mit einem Messinganhänger in Form eines Ankers. Er öffnet die Dienstür zum Mannschaftsgang.'},
 schluesselchen:{n:'Kleiner Schlüssel',i:'schluesselchen.png',d:'Ein kleiner Messingschlüssel aus der Jacke des Funkers.'},
 zange:{n:'Zange',i:'zange.png',d:'Eine Kneifzange mit roten Griffen. Sie kneift Draht durch und zieht Isolierung ab.'},
 telegramm:{n:'Telegramm',i:'telegramm.png',paper:['Telegramm-Durchschlag','<div style="font-family:monospace;font-size:15px;line-height:1.5">AN: REEDEREI AURORA, HAMBURG<br>VON: BARON VON AHLEN, AN BORD<br>ZEIT: 21:40<br><br>MOTOREN DEFEKT = SCHIFF IN GEFAHR = SCHULD TRAEGT ALLEIN KONSTRUKTEURIN JOHANNA FALK = FEHLER IN IHREM ENTWURF = VERSICHERUNG BITTE SOFORT VERSTAENDIGEN =</div><br><i>21:40? Da waren die Motoren noch in Ordnung! Der Baron hat das abgeschickt, <b>bevor</b> sie ausfielen. Er wusste es vorher – und er will Mama die Schuld geben. Ein Beweis!</i>']},
 kabel:{n:'Kabel',i:'kabel.png',d:'Ein Stück Kupferkabel mit dicker Gummi-Isolierung.'},
 kabelAb:{n:'Abisoliertes Kabel',i:'kabelAb.png',d:'Das Kabelstück, an beiden Enden blank. Jetzt kann Strom hindurchfließen.'},
 gurt:{n:'Sicherheitsgurt',i:'gurt.png',d:'Ein Ledergurt mit einem großen Karabinerhaken. Mamas Regel: Draußen immer angeleint.'},
 landehaken:{n:'Landehaken',i:'landehaken.png',d:'Eine lange Holzstange mit einem Messinghaken an der Spitze. Damit greift man beim Landen die Leinen.'},
 zuendkappe:{n:'Zündkappe',i:'zuendkappe.png',d:'Eine kleine Kappe aus Messing und schwarzem Gummi. Sie gehört auf den Zündmagneten des Motors.'},
 rohr:{n:'Ersatzrohr',i:'rohr.png',d:'Ein Stück Stahlrohr, etwa so lang wie dein Arm.'},
 langerHebel:{n:'Langer Hebel',i:'langerHebel.png',d:'Mamas Engländer, das Rohr über den Griff geschoben. Ein richtig langer Hebel.'},
 oel:{n:'Ölkanne',i:'oel.png',d:'Eine kleine Ölkanne mit langem Schnabel. Öl löst Rost.'},
 lack:{n:'Spannlack',i:'lack.png',d:'Eine Dose Spannlack mit Pinsel. Damit wird die Stoffhülle gestrafft und geklebt.'},
 segeltuch:{n:'Segeltuch',i:'segeltuch.png',d:'Ein Stück festes Segeltuch aus der Segelmacherkammer.'},
 flicken:{n:'Flicken',i:'flicken.png',d:'Segeltuch, dick mit Spannlack bestrichen. Bereit zum Aufkleben.'},
 police:{n:'Versicherungspolice',i:'police.png',lbl:{t:'VERSICHERUNG',x:50,y:33.8,s:5.6,c:'#3d3b36'},paper:['Versicherungspolice','<div style="font-family:Georgia,serif"><div style="text-align:center;font-weight:700">HANSEATISCHE LUFTFAHRT-VERSICHERUNG</div><br>Versicherungsnehmer: <b>Baron Konrad von Ahlen</b><br>Versichert: Luftschiff <b>Aurora</b><br>Bei Totalverlust zahlbar: <b>2.000.000 Mark</b><br>Abgeschlossen: 3 Tage vor der ersten Fahrt<br><br><i>Mama tippt auf das Datum: „Drei Tage vorher. Und am selben Abend hat er seine Schulden bei der Bank nicht bezahlt. Er braucht das Geld – und dafür muss die Aurora abstürzen.“</i></div>']},
 mappe:{n:'Beweismappe',i:'mappe.png',d:'Eine Mappe aus Wachstuch mit dem Telegramm und der Police. Sie zeigt, warum der Baron die Aurora opfern will – aber noch nicht, wie er es angestellt hat.'},
 mappeVoll:{n:'Vollständige Beweismappe',i:'mappe.png',d:'Telegramm, Police und das Schlafpulver aus der Bowle. Alles, was der Kapitän wissen muss.'},
 funkspruch:{n:'Funkspruch',i:'funkspruch.png',paper:['Der Funkspruch','<i>Mitgeschrieben in deinem krakeligen Bleistift:</i><br><br><b>„Verstanden. Gewitterfront reicht bis 900 m. Landeplatz liegt auf Kurs 70.“</b>']}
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
 introVideo:{src:V('intro1.mp4'),fit:'cover',subs:[[0,3,'Frankfurt, im Frühjahr 1912. Mitten in der Nacht startet die Aurora.'],[3,6.2,'An Bord: vierzig Passagiere, die Mannschaft – und eine, die gar nicht hier sein dürfte.']]},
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
   ov:f=>[f.luke&&f.lit?`<defs><radialGradient id="lkL" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient></defs><ellipse cx="600" cy="560" rx="300" ry="250" fill="url(#lkL)"/>`:'',''],
   fx:f=>f.luke?[{type:'dust',clip:[285,290,630,540],n:26,color:'210,220,240,.5'}]:null,
   hot:[
    {id:'hebel',r:[530,420,480,360],vis:()=>!S.f.luke,act(){ S.f.luke=1; sfx('door'); setTimeout(()=>sfx('wind'),300); return 'Du ziehst den Hebel. Die Klappe schwingt nach unten auf – eiskalter Wind heult herauf! Darunter ist alles <b>schwarz</b>.'; }},
    {id:'schacht',r:[280,285,640,550],vis:()=>S.f.luke,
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
 soon:''
};
// Westwand: Lampenlicht + kurzes Schimmern in der dunklen Ecke, wenn die Lampe ganz ausschwingt (Hinweis auf die Leine)
const FX_WEST=[{...LAMP,x:520,y:-240,len:360,throw:120,drop:600,r:700,dark:.5},{type:'glint',x:960,y:1060,r:12,sync:'lamp',side:1,vis:()=>!S.f.leine}];

/* ================= KAPITEL 2: DER SPEISESALON ================= */
// Wände: zwei Panoramen (fenster|bar und eingang|fluegel), mit tools/panorama.py in je zwei Ansichten geteilt.
const PICTO2={
 suppe:'<path d="M5 18h30a15 11 0 0 1-30 0z"/><path d="M14 13c-2-3 2-4 0-7M20 13c-2-3 2-4 0-7M26 13c-2-3 2-4 0-7"/>',
 fisch:'<path d="M4 20c6-8 18-8 24 0-6 8-18 8-24 0z"/><path d="M28 20l8-6v12z"/><circle cx="11" cy="18" r="1.4"/>',
 braten:'<path d="M8 27c-4-9 4-19 14-17 8 2 11 10 8 16-3 5-15 7-22 1z"/><path d="M30 26l6 6M33 34l4-1-1-4"/>',
 torte:'<path d="M6 30L34 30 34 20 6 12z"/><path d="M6 20l28 4"/><circle cx="14" cy="9" r="2"/>',
 bowle:'<path d="M5 14h30c0 10-6 16-15 16S5 24 5 14z"/><path d="M13 30l-2 5h18l-2-5"/><path d="M26 6l-6 14"/>'
};
const pic2=k=>`<svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#3b2a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${PICTO2[k]}</svg>`;
const KARTE=[['suppe','Suppe',3],['fisch','Fisch',14],['braten','Braten',18],['torte','Torte',5],['bowle','Bowle (eine Schüssel für den ganzen Tisch)',21]];
function speisekarte(){
 openPaperHTML('Die Speisekarte','<div style="text-align:center;font-style:italic;margin-bottom:8px">Kapitänsdinner an Bord der Aurora</div>'+
  KARTE.map(([k,n,p])=>`<div style="display:flex;align-items:center;gap:12px;border-bottom:1px dotted #8a6a3a;padding:5px 0">${pic2(k)}<span style="flex:1">${tr(n)}</span><b style="font:700 20px Georgia,serif">${p} M</b></div>`).join(''));
}
// Registrierkasse: je Spalte (Hunderter, Zehner, Einer) eine Taste drücken, dann die Kurbel drehen.
// Rückmeldung erst beim Kurbeln – kein Erraten Stelle für Stelle.
function kasse(){
 if(!S.f.kurbel) return say('Eine prächtige Registrierkasse aus Messing. Drei Reihen Tasten mit Zahlen – aber an der Seite, wo die <b>Kurbel</b> sitzen sollte, ist nur ein leerer Vierkant.');
 if(S.f.offen) return say('Die Lade ist offen und leer.');
 const sel=[null,null,null], col=['100','10','1'];
 const body=dialog('Die Registrierkasse','<div class="kasse">'+[0,1,2].map(c=>`<div class="kcol"><div class="khead">${col[c]}</div>${[9,8,7,6,5,4,3,2,1,0].map(n=>`<button class="kkey" data-c="${c}" data-n="${n}">${n}</button>`).join('')}</div>`).join('')+
  '</div><button class="kcrank btn">'+tr('Kurbel drehen')+'</button>','Zurück');
 body.querySelectorAll('.kkey').forEach(b=>b.onclick=()=>{ const c=+b.dataset.c; sel[c]=+b.dataset.n; sfx('click');
  body.querySelectorAll(`.kkey[data-c="${c}"]`).forEach(x=>x.classList.toggle('on',x===b)); });
 body.querySelector('.kcrank').onclick=()=>{
  sfx('slide');
  if(sel.join('')==='109'){ S.f.offen=1; closeDialog(); setTimeout(()=>{ tone(1568,.35,'sine',.08); tone(2093,.5,'sine',.06,.12); },300); give('dienstschluessel');
   say('Rrrrt – <b>Kling!</b> Oben springen die Fähnchen auf <b>109 Mark</b>, die Lade schießt heraus. Darin: der <b>Dienstschlüssel</b> mit dem Ankeranhänger!'); render(); return; }
  sel.fill(null); body.querySelectorAll('.kkey').forEach(x=>x.classList.remove('on'));
  closeDialog(); say('Rrrrt – die Kasse rattert, die Fähnchen klappen zurück auf null. Die Lade bleibt zu. Das war nicht die Rechnung vom Kapitänstisch.');
 };
}
const GUST={type:'gust',every:[16,26]};
const WIN_CLIP={poly:[40,215,1000,215,1000,690,40,690]};
const R2={
 title:'Der Speisesalon', chapter:'Kapitel 2', introImg:A('fenster.jpg'),
 intro:['Der Kiel-Laufgang endet an einer schmalen Wendeltreppe. Oben drückst du eine Klappe auf – und stehst mitten im Speisesalon der Aurora.','Kerzenförmige Lampen flackern, die Tische sind noch gedeckt. Niemand ist hier. Draußen vor den großen Fenstern zucken Blitze.','Da packt eine Böe das Schiff. Gläser klirren – und etwas fällt klappernd von der Bar und rollt quer über das Parkett, bis unter den Flügel.'],
 keep:['notizbuch','stablampe','englaender'],
 firstMsg:'Der Speisesalon. Irgendwo muss es weitergehen – zur Mannschaft, zum Kapitän, zu Mama.',
 view:'bar', viewLoop:true,
 combos:[{a:'kelle',b:'spazierstock',t:()=>{ take('kelle'); take('spazierstock'); give('kellenStock'); return 'Du klemmst den Stiel der Bowlenkelle fest in den Griff des Spazierstocks. Eine lange Schaufel: der <b>Stock mit Kelle</b>.'; }}],
 comboNo:{'englaender+spazierstock':'Den Silberknauf abschrauben? Er sitzt bombenfest. Und du brauchst den Stock lang, nicht kurz.','kelle+stablampe':'Licht in der Kelle? Hübsch – aber nicht hilfreich.','englaender+kelle':'Die Kelle ist aus einem Stück. Da gibt es nichts zu schrauben.','schlafpulver+stablampe':'Im Licht glitzern die Pulverkrümel. Ganz klar: Schlafpulver.'},
 noUse:(i,id)=>i==='schlafpulver'?'Das Briefchen ist ein Beweis. Das hebst du gut auf.':i==='notizbuch'?'Dein Notizbuch hilft dir beim Nachdenken – nicht beim Anfassen.':'',
 views:[
  {id:'fenster', name:'Die Fensterfront', img:A('fenster.jpg'), fx:[{type:'clouds',clip:WIN_CLIP,speed:50,color:'110,125,160',alpha:.28},{type:'lightning',clip:WIN_CLIP,every:[6,12],room:.12},{type:'rain',clip:WIN_CLIP,n:50,angle:25},GUST],
   hot:[
    {id:'fenster',r:[40,210,960,450],act:()=>'Riesige, schräge Fenster. Dahinter nur Wolkenfetzen, Regen und Blitze. Kein Licht unten, keine Küste – nur das schwarze Meer.'},
    {id:'tisch',r:[80,660,830,660],zoom:'tisch',act:()=>'Der Kapitänstisch, noch gedeckt.'}
   ]},
  {id:'bar', name:'Die Bar', imgFor:f=>A(f.kurbel?'bar_kurbel.jpg':'bar.jpg'), fx:[GUST,{type:'dust',clip:[100,250,900,700],n:24}],
   hot:[
    {id:'regal',r:[50,280,900,190],act:()=>'Flaschen in allen Farben. Bei jeder Böe klirren sie leise gegeneinander – zum Glück sind sie festgezurrt.'},
    {id:'tresen',r:[580,470,400,360],zoom:'barnah',act:()=>''}
   ]},
  {id:'eingang', name:'Der Eingang', img:A('eingang.jpg'),
   ov:f=>[f.stock?'':`<image href="${A('stock_fx.png')}" x="148" y="660" width="443" height="470" transform="matrix(-1 0 0 1 739 0)"/>`,''],
   fx:[GUST],
   hot:[
    {id:'garderobe',r:[140,350,450,800],act(){ if(S.f.stock) return 'Die Garderobe. Ein Zylinder, ein Damenhut mit Federn – die Mäntel sind mit ihren Besitzern in die Kabinen gegangen.'; S.f.stock=1; give('spazierstock'); return 'An der Garderobe lehnt ein schwarzer <b>Spazierstock</b> mit Silberknauf – v. A. Der Baron hat ihn nach dem Dinner vergessen. Du nimmst ihn mit.'; }},
    {id:'staender',r:[450,600,210,540],act(){ S.f.karte=1; speisekarte(); return ''; }},
    {id:'dienstuer',r:[680,280,300,810],no:{englaender:'Die Tür ist aus Eiche und hat ein Sicherheitsschloss. Da hilft kein Engländer.',stablampe:'Im Licht siehst du einen kleinen Messinganker über dem Schlüsselloch.'},
     act:()=>'Die <b>Dienstür</b> zum Mannschaftsgang. Verschlossen. Über dem Schlüsselloch ist ein kleiner Messinganker eingelassen.',
     use:{dienstschluessel(){ take('dienstschluessel'); sfx('unlock'); setTimeout(win,1800); return 'Der Schlüssel passt. Klack – die Dienstür schwingt auf. Dahinter ein schmaler Gang, ganz am Ende brennt Licht.'; }}}
   ]},
  {id:'fluegel', name:'Der Flügel', img:A('fluegel.jpg'), fx:[GUST],
   hot:[
    {id:'fluegel',r:[300,600,620,350],act(){ [523,659,784,1047].forEach((n,i)=>tone(n,.9,'triangle',.05,i*.12)); return 'Du schlägst einen Akkord an. Er klingt viel zu laut im leeren Salon. Schnell lässt du die Tasten wieder los.'; }},
    {id:'unterfluegel',r:[380,955,560,240],zoom:'unter',act:()=>''}
   ]}
 ],
 scenes:{
  tisch:{imgFor:f=>A(f.kelle?'tisch_ohne_kelle.jpg':'tisch.jpg'),
   hot:[
    {id:'p_kapitaen',r:[400,160,480,260],act:()=>'Neben dem Gedeck liegt die <b>Schirmmütze des Kapitäns</b>. Sein Platz: ein leerer Suppenteller, ein Teller mit Fischgräten und ein Tortenteller voller Krümel.'},
    {id:'p_baron',r:[740,420,330,480],act(){ if(S.f.pulver) return 'Der Platz des Barons: ein leerer Suppenteller, ein Teller mit Bratensoße, ein Tortenteller. Und sein vergessenes Monokel.'; S.f.pulver=1; give('schlafpulver'); return 'Ein vergessenes <b>Monokel</b> – der Platz des Barons. Ein leerer Suppenteller, ein Teller mit Bratensoße, ein Tortenteller. Unter der Serviette knistert etwas: ein Papierbriefchen mit weißem Pulver. <b>Schlafpulver!</b> Darum schlafen alle so tief.'; }},
    {id:'p_mama',r:[130,830,830,330],act:()=>'<b>Mamas Rechenschieber!</b> Sie hat nur Fisch gegessen, und auch den nur halb – als wäre sie früh aufgesprungen. Auf ihre Serviette hat sie mit Bleistift die Aurora gezeichnet: ein Pfeil zum Gasraum und ein dickes Ausrufezeichen.'},
    {id:'p_funker',r:[0,390,340,500],act:()=>'Über der Stuhllehne hängen die <b>Kopfhörer des Funkers</b>. Ein leerer Suppenteller, ein Teller mit Bratensoße und ein Tortenteller.'},
    {id:'bowle',r:[375,440,330,380],act(){ if(S.f.kelle) return 'Die Bowleschüssel – eine für den ganzen Tisch, fast leer. Es riecht süß und ein bisschen bitter.'; S.f.kelle=1; give('kelle'); return 'Die Bowleschüssel – eine für den ganzen Tisch, fast leer. Es riecht süß und ein bisschen bitter. Du nimmst die silberne <b>Bowlenkelle</b> mit.'; }}
   ]},
  barnah:{imgFor:f=>A(f.offen?'bar_nah_offen.jpg':f.kurbel?'bar_nah_kurbel.jpg':'bar_nah.jpg'),
   hot:[
    {id:'zettel',r:[55,350,180,260],act(){ openPaperHTML('Ein Zettel an der Bar','An den Nachtsteward:<br><br>Der Schlüssel zur Dienstür liegt heute in der Kasse. Die Lade öffnet sich erst, wenn du die <b>Rechnung vom Kapitänstisch</b> eintippst und die Kurbel drehst.<br><br>– Brenner, Obersteward'); return ''; }},
    {id:'kasse',r:[250,300,840,750],no:{englaender:'Die Kasse aufbrechen? Das gäbe einen Höllenlärm – und der Baron ist irgendwo an Bord.'},
     act(){ kasse(); return ''; },
     use:{kurbel(){ take('kurbel'); S.f.kurbel=1; sfx('unlock'); return 'Die Kurbel rastet mit einem satten Klack auf dem Vierkant ein. Jetzt fehlt nur noch der richtige Betrag.'; }}}
   ]},
  unter:{imgFor:f=>A(f.kurbelWeg?'unter_fluegel_leer.jpg':'unter_fluegel.jpg'),
   ov:f=>[f.lit2&&!f.kurbelWeg?`<defs><radialGradient id="ufL" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient></defs><ellipse cx="812" cy="745" rx="210" ry="130" fill="url(#ufL)"/>`:'',''],
   hot:[
    {id:'tiefe',r:[150,450,800,650],
     no:{kelle:'Die Kelle allein ist viel zu kurz. Du müsstest ganz unter den Flügel kriechen – zwischen Pedale und Kabel.',englaender:'Zu kurz. Die Kurbel liegt ganz hinten an der Wand.'},
     act:()=>S.f.kurbelWeg?'Nur noch Staub und ein verlorener Manschettenknopf.':S.f.lit2?'Ganz hinten an der Wand, zwischen Staubflocken: die <b>Kurbel</b>. Viel zu weit weg für deinen Arm.':'Unter dem Flügel ist es <b>stockdunkel</b>. Irgendwo dahinten muss die Kurbel liegen.',
     use:{
      stablampe(){ S.f.lit2=1; return 'Der Lichtkegel tastet über das Parkett … da! Ganz hinten an der Wand liegt die <b>Kurbel</b>. Viel zu weit weg für deinen Arm.'; },
      spazierstock(){ if(!S.f.lit2) return 'Du stocherst blind im Dunkeln. Erst einmal sehen, wo die Kurbel überhaupt liegt.'; return 'Du stupst die Kurbel mit dem Stock an – sie rollt nur noch weiter nach hinten. Damit kannst du sie nicht greifen. Du bräuchtest eine Art Schaufel.'; },
      kellenStock(){ if(!S.f.lit2) return 'Du stocherst blind im Dunkeln. Erst einmal sehen, wo die Kurbel überhaupt liegt.'; S.f.kurbelWeg=1; give('kurbel'); return 'Du schiebst die Kelle unter die Kurbel, hebst sie vorsichtig an … und ziehst sie heraus. Du hast die <b>Kurbel</b>!'; }
     }}
   ]}
 },
 hint(){ const f=S.f;
  if(!f.kurbel&&!has('kurbel')){
   if(!f.lit2) return ['Etwas ist vorhin unter den Flügel gerollt.','Unter dem Flügel ist es dunkel. Du hast Licht dabei.','Sieh dir den Platz unter dem Flügel aus der Nähe an und benutze dort die Stablampe.'];
   if(!has('kellenStock')){
    if(!f.stock) return ['Für die Kurbel brauchst du etwas Langes.','An der Garderobe beim Eingang lehnt etwas Langes.','Nimm den Spazierstock von der Garderobe.'];
    if(!f.kelle) return ['Ein Stock allein schubst die Kurbel nur weg. Du brauchst etwas zum Schaufeln.','Auf dem Kapitänstisch steht eine Bowle.','Nimm die Bowlenkelle vom Kapitänstisch und kombiniere sie mit dem Spazierstock.'];
    return ['Stock und Kelle gehören zusammen.','Kombiniere Spazierstock und Bowlenkelle im Inventar.'];
   }
   return ['Jetzt erreichst du die Kurbel.','Benutze den Stock mit Kelle unter dem Flügel.'];
  }
  if(!f.kurbel) return ['Wohin gehört die Kurbel?','Benutze die Kurbel an der Registrierkasse an der Bar.'];
  if(!f.offen) return ['Lies den Zettel an der Bar. Welche Rechnung brauchst du?','Die Preise stehen auf der Speisekarte am Eingang. Was gegessen wurde, siehst du an den vier Plätzen am Kapitänstisch – vergiss die Bowle nicht.','Suppe 3×3, Fisch 2×14, Braten 2×18, Torte 3×5, eine Bowle 21: zusammen 109. Tippe 1 – 0 – 9 und dreh die Kurbel.'];
  return ['Du hast den Dienstschlüssel.','Benutze ihn an der Dienstür beim Eingang.']; },
 endVideo:{pan:{layers:[{src:A('ende2.jpg'),depth:1}],from:[50,60,1.05],to:[50,45,1.4],dur:7},subs:[[.5,6.5,'Der Mannschaftsgang. Ganz am Ende: die Funkstation.']]},
 endImg:A('ende2.jpg'),
 end:['Kapitel 2 geschafft','Du schleichst den schmalen Gang entlang. Hinter einer Tür schnarcht jemand – die Mannschaft schläft tief und fest.<br><br>Am Ende des Gangs steht eine Tür halb offen: die <b>Funkstation</b>. Über dem Funkgerät brennt eine kleine Lampe. Der Funker liegt schlafend auf seiner Pritsche.<br><br>Und das dicke Antennenkabel, das aus dem Gerät führt … ist <b>durchgeschnitten</b>.'],
 soon:''
};

/* ================= KAPITEL 3: FUNKSTATION UND KARTENKAMMER ================= */
// Wände: Panorama A = funk|instrumente, Panorama B = kartentisch|pritsche (Ring funk → instrumente → kartentisch → pritsche)
const MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.',0:'-----'};
const mz=c=>c.replace(/\./g,'•').replace(/-/g,'—');
function merkblatt(){
 openPaperHTML('Merkblatt am Funkgerät','<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px 8px;font:600 14px Georgia,serif;letter-spacing:1px">'+
  [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'].map(k=>`<div style="white-space:nowrap"><b style="display:inline-block;width:18px">${k}</b>${mz(MORSE[k])}</div>`).join('')+'</div>');
}
// Karte: Gitter A–H × 1–8, Kreuz „22:00“ in C3, Gewitterwolke in G7, Windrose (nur N)
function karteSVG(){
 const x0=150,y0=330,c=98; let g='';
 for(let i=0;i<=8;i++) g+=`<path d="M${x0+i*c} ${y0}V${y0+8*c}M${x0} ${y0+i*c}H${x0+8*c}"/>`;
 const L='ABCDEFGH'.split('').map((l,i)=>`<text x="${x0+i*c+c/2}" y="${y0-16}">${l}</text>`).join('')+[...Array(8)].map((_,i)=>`<text x="${x0-26}" y="${y0+i*c+c/2+9}">${i+1}</text>`).join('');
 const cx=x0+2*c+c/2, cy=y0+2*c+c/2;
 const cross=`<g stroke="#2a2a3a" stroke-width="4"><path d="M${cx-16} ${cy-16}l32 32M${cx+16} ${cy-16}l-32 32"/></g><text x="${cx+30}" y="${cy-20}" font-size="34" font-style="italic" font-weight="700" fill="#2a2a3a" stroke="none" text-anchor="start">22:00</text>`;
 const sx=x0+6*c+c/2, sy=y0+6*c+c/2;
 const storm=`<g stroke="#3a3a55" stroke-width="3" fill="none"><path d="M${sx-30} ${sy}a14 14 0 0 1 8-24a18 18 0 0 1 34-4a14 14 0 0 1 18 28z"/><path d="M${sx} ${sy+4}l-8 16h10l-6 16" stroke-width="3.5"/></g>`;
 const rx=x0+8*c-60, ry=y0+8*c+70;
 const rose=`<g transform="translate(${rx} ${ry})" stroke="#2a2a3a" stroke-width="2.5"><path d="M0-40L9 0 0 40-9 0z" fill="#2a2a3a"/><path d="M-40 0L0 9 40 0 0-9z" fill="none"/><text y="-50" font-size="26" stroke="none" fill="#2a2a3a">N</text></g>`;
 const coast=`<path d="M${x0+8} ${y0+40}c40 60 10 110 50 160s-10 120 30 170 0 100 20 150" stroke="#6a5a3a" stroke-width="3" opacity=".6"/>`;
 return `<g fill="none" stroke="#5a4a3a" stroke-width="2" opacity=".85">${g}</g><g font-family="Georgia,serif" font-size="30" font-weight="700" fill="#2a2a3a" text-anchor="middle">${L}</g>${coast}${cross}${storm}${rose}`;
}
// Windkompass (Nadel nach Südost, zittert) und Chronometer (01:00, Sekundenzeiger läuft)
function instrSVG(kx,ky,kr,ux,uy,ur,plate=true){
 return `<g transform="translate(${kx} ${ky})"><text y="${-kr*.72}" font-family="Georgia,serif" font-size="${kr*.2}" font-weight="700" fill="#2a1d10" text-anchor="middle">N</text>
  <g><animateTransform attributeName="transform" type="rotate" values="131;138;133;136;131" dur="2.6s" repeatCount="indefinite"/>
  <path d="M0 ${-kr*.62}L${kr*.07} 0 0 ${kr*.18}${-kr*.07} 0z" fill="#9a2a1a" stroke="#2a1d10" stroke-width="2"/><path d="M0 ${kr*.18}L${kr*.05} 0H${-kr*.05}z" fill="#2a1d10"/></g><circle r="${kr*.06}" fill="#c9a24a" stroke="#2a1d10" stroke-width="2"/></g>
  ${plate?'':'<!--'}<g transform="translate(${kx} ${ky+kr*1.45})"><rect x="${-kr*.42}" y="${-kr*.16}" width="${kr*.84}" height="${kr*.32}" rx="8" fill="#c9a24a" stroke="#6a4a1a" stroke-width="3"/>
   <g fill="none" stroke="#2a1d10" stroke-width="4" stroke-linecap="round"><path d="M${-kr*.34} ${-kr*.06}q${kr*.06} ${-kr*.06} ${kr*.12} 0t${kr*.12} 0M${-kr*.34} ${kr*.06}q${kr*.06} ${-kr*.06} ${kr*.12} 0t${kr*.12} 0"/><path d="M${kr*.0} 0H${kr*.3}M${kr*.22} ${-kr*.07}L${kr*.3} 0 ${kr*.22} ${kr*.07}"/></g></g>${plate?'':'-->'}
  <g transform="translate(${ux} ${uy})" stroke="#1a1410" stroke-linecap="round"><path d="M0 0L${ur*.42*Math.sin(Math.PI/6)} ${-ur*.42*Math.cos(Math.PI/6)}" stroke-width="${ur*.06}"/><path d="M0 0V${-ur*.66}" stroke-width="${ur*.04}"/>
  <g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="60s" repeatCount="indefinite"/><path d="M0 ${ur*.12}V${-ur*.72}" stroke="#9a2a1a" stroke-width="${ur*.015}"/></g><circle r="${ur*.05}" fill="#c9a24a"/></g>`;
}
// Morsetaste: Signale eingeben, Lücke zwischen Buchstaben, dann senden. Rückmeldung erst beim Senden.
function morsetaste(){
 if(!S.f.funk) return say('Du drückst die Morsetaste. Sie klickt – aber das Gerät bleibt stumm. Ohne Antenne geht kein Funkspruch hinaus.');
 if(S.f.sent) return say('Der Notruf ist hinaus. Jetzt heißt es: handeln.');
 let seq=[];
 const body=dialog('Die Morsetaste','<div class="mdisp" id="mDisp">&nbsp;</div><div class="mkeys"><button class="btn mk" data-k=".">• '+tr('kurz')+'</button><button class="btn mk" data-k="-">— '+tr('lang')+'</button><button class="btn mk" data-k="/">'+tr('Lücke')+'</button><button class="btn mk" data-k="<">⌫</button></div><button class="btn pri msend">'+tr('Senden')+'</button>','Zurück');
 const disp=body.querySelector('#mDisp'), show=()=>{ disp.textContent=seq.length?seq.map(k=>k==='/'?'  /  ':mz(k)).join(''):' '; };
 body.querySelectorAll('.mk').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; if(k==='<') seq.pop(); else { seq.push(k); if(k!=='/') tone(k==='.'?700:700,k==='.'?.09:.27,'square',.05); } show(); });
 body.querySelector('.msend').onclick=()=>{
  const str=seq.join(''), want=['S','O','S','F','6'].map(l=>MORSE[l]);
  const words=str.split('/').filter(Boolean), ok=words.join('|')===want.join('|')||str.replace(/\//g,'')===want.join('');
  closeDialog();
  if(!ok){ sfx('slide'); return say('Funken knistern, dein Funkspruch geht hinaus … aber niemand antwortet. Nur Rauschen. Stimmt deine Nachricht?'); }
  S.f.sent=1; render();
  say('Du funkst: <b>SOS – F6</b>. Stille. Dann piept es zurück – kurz, lang, kurz … Du schreibst mit:');
  [0,1,2,3,4,5].forEach(i=>tone(i%2?700:700,i%3?.09:.27,'square',.04,.4+i*.35));
  setTimeout(()=>{ give('funkspruch'); flash(); say('<b>„Verstanden. Gewitterfront reicht bis 900 m. Landeplatz liegt auf Kurs 70.“</b> Du hast den Funkspruch notiert.'); setTimeout(win,3500); },2800);
 };
}
const R3={
 title:'Funkstation und Kartenkammer', chapter:'Kapitel 3', introImg:A('ende2.jpg'),
 intro:['Leise schiebst du die Tür der Funkstation auf. Über dem Funkgerät brennt eine kleine Lampe, hinter einem Vorhang schnarcht jemand.','Daneben liegt die Kartenkammer – hier wird der Kurs der Aurora berechnet. Auf dem Kartentisch ist alles stehen und liegen geblieben.','Du weißt, was zu tun ist: Hilfe rufen. Und dafür musst du wissen, wo ihr gerade seid.'],
 keep:['notizbuch','stablampe','englaender','schlafpulver'],
 firstMsg:'Die Funkstation. Das Funkgerät ist die einzige Verbindung zur Welt da unten.',
 view:'funk', viewLoop:true,
 combos:[{a:'kabel',b:'zange',t:()=>{ take('kabel'); give('kabelAb'); return 'Du ziehst mit der Zange an beiden Enden die Isolierung ab. Blankes Kupfer glänzt: ein <b>abisoliertes Kabel</b>.'; }}],
 comboNo:{'englaender+zange':'Zwei Werkzeuge – aber keins davon ist kaputt.','stablampe+zange':'Die Stablampe funktioniert bestens.','kabel+stablampe':'Im Licht siehst du: Das Kabel ist mit dicker Gummi-Isolierung ummantelt.','englaender+kabel':'Mit dem Engländer bekommst du die Isolierung nicht ab. Du brauchst etwas, das zwickt.'},
 noUse:(i,id)=>i==='telegramm'||i==='schlafpulver'?'Das ist ein Beweis gegen den Baron. Das hebst du gut auf.':i==='notizbuch'?'Dein Notizbuch hilft dir beim Nachdenken – nicht beim Anfassen.':i==='funkspruch'?'Den Funkspruch brauchst du später.':'',
 views:[
  {id:'funk', name:'Das Funkgerät', img:A('funk.jpg'), fx:f=>f.funk?FX3_FUNK:null,
   hot:[
    {id:'geraet',r:[190,500,800,400],zoom:'geraet',act:()=>''},
    {id:'merkblatt',r:[140,240,265,265],act(){ S.f.merk=1; merkblatt(); return ''; }},
    {id:'schublade',r:[520,905,390,150],zoom:'schublade',act:()=>''}
   ]},
  {id:'instrumente', name:'Die Instrumentenwand', img:A('instrumente.jpg'), ov:f=>[instrSVG(639,444,85,864,444,90,false),''], fx:[{type:'rain',clip:{c:[256,340,155]},n:30,angle:30},{type:'lightning',clip:{c:[256,340,155]},every:[7,13],room:.1},{type:'drops',clip:{c:[256,340,155]},n:12}],
   hot:[
    {id:'fenster3',r:[60,120,400,440],act:()=>'Ein rundes Fenster. Draußen tobt das Gewitter – und das Schiff treibt mitten hinein.'},
    {id:'instr',r:[500,290,490,320],zoom:'instr',act:()=>''},
    {id:'kartenschrank',r:[100,700,870,640],no:{englaender:'Da ist nichts zu schrauben. Du brauchst etwas, das Kabel durchkneift.'},
     act:()=>S.f.kabel?'Seekarten, Ersatzteile – und die Kabelrolle, von der du ein Stück abgekniffen hast.':'Flache Schubladen voller Seekarten. Ganz unten: Ersatzteile und eine Rolle <b>Kupferkabel</b>, fest auf einer Spule. Mit bloßen Händen bekommst du kein Stück ab.',
     use:{zange(){ if(S.f.kabel) return 'Du hast schon genug Kabel.'; S.f.kabel=1; give('kabel'); sfx('click'); return 'Knips! Du kneifst ein gutes Stück <b>Kabel</b> von der Rolle.'; }}}
   ]},
  {id:'kartentisch', name:'Der Kartentisch', img:A('kartentisch.jpg'), fx:[{type:'dust',clip:[200,200,700,600],n:22}],
   hot:[{id:'ktisch',r:[100,560,980,500],zoom:'ktisch',act:()=>'Der Kartentisch des Navigators.'}]},
  {id:'pritsche', name:'Die Pritsche', img:A('pritsche.jpg'),
   hot:[
    {id:'vorhang',r:[70,200,610,1060],act:()=>'Hinter dem Vorhang schnarcht <b>Funker Lenz</b>. Du rüttelst ihn sanft an der Schulter. Er murmelt nur „… noch ein Glas Bowle …“ und schläft weiter.'},
    {id:'jacke',r:[720,280,280,560],act(){ if(S.f.schl) return 'Die Uniformjacke des Funkers. Die Taschen sind leer.'; S.f.schl=1; give('schluesselchen'); return 'Die Uniformjacke des Funkers. In der Brusttasche klimpert etwas: ein <b>kleiner Schlüssel</b>.'; }}
   ]}
 ],
 scenes:{
  geraet:{imgFor:f=>A(f.funk?'geraet_heil.jpg':'geraet_kaputt.jpg'), fx:f=>f.funk?FX3_GERAET:null,
   hot:[
    {id:'kabelende',r:[770,160,300,580],
     no:{kabel:'Die Enden sind noch isoliert – so fließt kein Strom. Das Kupfer muss blank sein.',zange:'Die Enden sind zu kurz, um sie zusammenzudrehen. Es fehlt ein Stück Kabel dazwischen.'},
     act:()=>S.f.funk?'Das neue Kabelstück hält. Das Gerät summt.':'Das Antennenkabel ist <b>glatt durchgeschnitten</b>! Zwischen den beiden Enden fehlt ein Stück. Das war kein Unfall.',
     use:{kabelAb(){ take('kabelAb'); S.f.funk=1; sfx('unlock'); flash(); return 'Du verdrillst die blanken Enden mit dem neuen Kabelstück. Ein Knistern – das Funkgerät <b>summt</b>! Zwischen den Messingkugeln der Funkenstrecke springt ein blauer Funke.'; }}},
    {id:'taste',r:[140,960,780,350],act(){ morsetaste(); return ''; }}
   ]},
  schublade:{imgFor:f=>A(f.lade?'schublade_offen.jpg':'schublade_zu.jpg'),
   hot:[{id:'lade',r:[80,600,920,520],no:{englaender:'Aufbrechen würde krachen. Und der Baron ist irgendwo an Bord.'},
    act:()=>S.f.lade?'Die Schublade ist leer bis auf ein paar Papierschnipsel.':'Eine verschlossene Werkzeugschublade mit einem kleinen Schloss.',
    use:{schluesselchen(){ take('schluesselchen'); S.f.lade=1; give('zange'); give('telegramm'); sfx('unlock'); return 'Der kleine Schlüssel passt! In der Schublade: eine <b>Zange</b> – und darunter ein <b>Telegramm-Durchschlag</b>. Du liest ihn und erstarrst.'; }}}]},
  ktisch:{img:A('kartentisch_nah.jpg'),
   hot:[
    {id:'karte',r:[60,370,750,560],zoom:'karte',act:()=>''},
    {id:'logbuch',r:[800,440,286,360],act(){ S.f.log=1; openPaperHTML('Das Logbuch','<i>Eintrag des Navigators:</i><br><br><b>22:00</b> – Position auf der Karte markiert. Beide Motorgondeln melden Ausfall! Wir treiben mit dem Wind – nach meiner Schätzung <b>ein Feld pro Stunde</b>. Windrichtung: siehe Windkompass.<br><br>Mir ist so seltsam müde … Falls jemand Hilfe rufen muss: <b>SOS</b> funken, dann <b>das Feld</b>, in dem wir sind.'); return ''; }},
    {id:'besteck',r:[100,910,980,200],act:()=>'Zirkel, Kursdreieck, ein angespitzter Bleistift. Der Navigator ist mitten in der Arbeit eingeschlafen.'}
   ]},
  karte:{img:A('karte_nah.jpg'), ov:f=>[karteSVG(),''],
   hot:[{id:'karte2',r:[100,250,900,950],act(){ S.f.karte3=1; return 'Die Seekarte mit Planquadraten. Mit Bleistift hat der Navigator ein <b>Kreuz</b> gemacht und die Uhrzeit danebengeschrieben. Und jemand hat eine Gewitterwolke eingezeichnet.'; }}]},
  instr:{img:A('instrumente_nah.jpg'), ov:f=>[instrSVG(324,687,172,762,687,176),''],
   hot:[
    {id:'kompass',r:[140,500,370,370],act:()=>'Der <b>Windkompass</b>. Das Schild darunter zeigt: Der Pfeil geht vom Wind weg. Die Nadel zeigt also, <b>wohin</b> der Wind das Schiff treibt. Sie zittert, bleibt aber in derselben Richtung.'},
    {id:'chrono',r:[575,500,370,370],act:()=>'Der Bordchronometer. Er tickt unbeirrt – die genaueste Uhr an Bord.'}
   ]}
 },
 hint(){ const f=S.f;
  if(!f.funk){
   if(!f.lade&&!has('schluesselchen')) return ['Das Gerät braucht eine Reparatur. Dafür fehlt dir Werkzeug.','Unter dem Funkgerät ist eine verschlossene Schublade. Der Schlüssel gehört bestimmt dem Funker.','Durchsuche die Jacke an der Pritsche und öffne mit dem kleinen Schlüssel die Schublade unter dem Funkgerät.'];
   if(!f.lade) return ['Du hast einen kleinen Schlüssel.','Benutze ihn an der Schublade unter dem Funkgerät.'];
   if(!f.kabel) return ['Zwischen den Kabelenden fehlt ein Stück.','Im Kartenschrank an der Instrumentenwand liegt eine Kabelrolle.','Benutze die Zange am Kartenschrank.'];
   if(has('kabel')) return ['Das Kabel ist noch isoliert.','Kombiniere das Kabel mit der Zange.'];
   return ['Jetzt kannst du die Antenne flicken.','Benutze das abisolierte Kabel an den Kabelenden im Funkgerät.'];
  }
  if(!(f.log&&f.karte3)) return ['Wo seid ihr gerade? Der Navigator hat Notizen hinterlassen.','Auf dem Kartentisch liegen das Logbuch und die Seekarte. Sieh dir beide an.','Lies das Logbuch und sieh dir die Karte aus der Nähe an.'];
  return ['Von der Position um 22:00 aus: In welche Richtung, wie lange, wie weit?','Die Richtung zeigt der Windkompass, die Uhrzeit der Chronometer. Ein Feld pro Stunde. Dann morsen: SOS und das Feld (Merkblatt), mit Lücken zwischen den Buchstaben.','C3 um 22:00, jetzt ist es 01:00: drei Felder nach Südost → F6. Morse: ••• / ——— / ••• / ••—• / —••••, dann Senden.']; },
 endVideo:{pan:{layers:[{src:A('ende3.jpg'),depth:1}],from:[50,50,1.05],to:[50,45,1.35],dur:7},subs:[[.5,6.5,'Vor euch: die Gewitterfront. Und die Aurora treibt direkt hinein.']]},
 endImg:A('ende3.jpg'),
 end:['Kapitel 3 geschafft','Hilfe weiß jetzt, wo ihr seid. Aber Hilfe kommt nicht vor dem Morgen.<br><br>Durch das Fenster siehst du, was der Funkspruch meinte: eine schwarze Wand aus Wolken, von Blitzen zerrissen. Ohne Motoren treibt die Aurora genau darauf zu.<br><br>Mama hat dir einmal gezeigt, wie man einen Motor weckt. Die hintere Motorgondel – über den Außensteg ist sie erreichbar.'],
 soon:''
};
const FX3_FUNK=[{type:'glint',x:500,y:555,r:9,phase:1}];
const FX3_GERAET=[{type:'glint',x:414,y:351,r:14},{type:'glint',x:440,y:340,r:9,phase:2}];

/* ================= KAPITEL 4: DER MASCHINENGONDEL-STEG ================= */
// Wände: ein Panorama = luke|steg (2 Ansichten, kein Rundblick). Gondel-Innenraum, Netz und Tankhahn sind Nahszenen.
PICTO.druck='<circle cx="20" cy="21" r="14"/><path d="M20 21l7-7"/><path d="M11 30h18"/><circle cx="20" cy="21" r="2"/>';
PICTO.propeller='<circle cx="20" cy="20" r="3"/><path d="M20 17C16 9 18 4 22 5s2 8-2 12zM23 22c8 2 11 7 8 10s-8-2-8-10zM17 22c-6 6-11 6-12 2s5-6 12-2z"/>';
const SEQ=['tropfen','funke','hebel','druck','propeller'];          // richtige Reihenfolge
const LEVERS=['funke','propeller','tropfen','druck','hebel'];        // Anordnung der Hebel in der Gondel
const pico=(k,sz=40,col='#2a1d10')=>`<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${PICTO[k]}</svg>`;
// Anleitungsschild: fünf Felder, die ersten zwei zerkratzt (Baron)
function schildSVG(x0,y0,w,h){
 const cw=w/5; let g='';
 SEQ.forEach((k,i)=>{ const cx=x0+i*cw+cw/2;
  g+=`<g transform="translate(${cx-cw*.32} ${y0+h*.18}) scale(${cw*.64/40})" fill="none" stroke="#2a1d10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity=".85">${PICTO[k]}</g>`;
  g+=`<text x="${cx}" y="${y0+h*.92}" font-family="Georgia,serif" font-size="${h*.17}" font-weight="700" fill="#2a1d10" text-anchor="middle" opacity=".85">${i+1}</text>`;
  if(i<2){ // Feld blank gekratzt: helle Fläche deckt das Bildzeichen ganz, darüber wilde Kratzer
   const fx=x0+i*cw+cw*.06, fy=y0+h*.1, fw=cw*.88, fh=h*.66;
   g+=`<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="8" fill="#e8c878" opacity=".97"/>`;
   let sc=''; for(let j=0;j<30;j++){ const a=fx+((j*37)%100)/100*fw*.3, b=fy+((j*53)%100)/100*fh; sc+=`M${a} ${b}l${fw*(.5+((j*29)%50)/100)} ${((j*41)%60-30)/100*fh}`; }
   g+=`<path d="${sc}" stroke="#7a5418" stroke-width="2.2" opacity=".75"/><path d="${sc}" stroke="#fff3c8" stroke-width="1.4" opacity=".8" transform="translate(-1.5 -1.5)"/>`; }
  if(i) g+=`<path d="M${x0+i*cw} ${y0+h*.1}V${y0+h*.9}" stroke="#5a3e12" stroke-width="2" opacity=".5"/>`;
 });
 return g;
}
// Hebelreihe: der Reihe nach ziehen, dann Anlasser. Rückmeldung erst beim Anlassen.
function hebelreihe(){
 if(S.f.motor) return say('Der Motor läuft. Er brüllt so laut, dass du dein eigenes Herz nicht mehr hörst.');
 let ord=[];
 const body=dialog('Die Hebelreihe','<div class="hrow">'+LEVERS.map((k,i)=>`<button class="hlev" data-i="${i}"><span class="hnum"></span><span class="hstick"></span>${pico(k,34,'#f2d58b')}</button>`).join('')+
  '</div><div class="hbtns"><button class="btn hreset">'+tr('Alle zurück')+'</button><button class="btn pri hstart">'+tr('Anlasser ziehen')+'</button></div>','Zurück');
 const draw=()=>body.querySelectorAll('.hlev').forEach(b=>{ const n=ord.indexOf(+b.dataset.i); b.classList.toggle('on',n>=0); b.querySelector('.hnum').textContent=n>=0?n+1:''; });
 body.querySelectorAll('.hlev').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if(ord.includes(i)) return; ord.push(i); sfx('click'); draw(); });
 body.querySelector('.hreset').onclick=()=>{ ord=[]; sfx('slide'); draw(); };
 body.querySelector('.hstart').onclick=()=>{
  closeDialog();
  const ok=ord.length===5&&ord.every((i,n)=>LEVERS[i]===SEQ[n])&&S.f.kappe&&S.f.tank;
  if(!ok){ sfx('slide'); setTimeout(()=>tone(90,.6,'sawtooth',.06),100); return say('Der Anlasser rattert. Der Motor hustet einmal, zweimal … und erstirbt. Irgendetwas stimmt noch nicht. Die Hebel schnappen zurück.'); }
  S.f.motor=1; render(); tone(70,1.6,'sawtooth',.07); tone(110,1.4,'sawtooth',.05,.3);
  say('Der Anlasser rattert – der Motor hustet – und dann <b>brüllt er los!</b>'); setTimeout(win,1600);
 };
}
const STORM=[{type:'clouds',clip:[0,0,1086,1448],speed:90,color:'90,105,135',alpha:.22},{type:'rain',n:90,angle:28,speed:1700},{type:'lightning',clip:[0,0,1086,700],every:[5,10],room:.18},{type:'gust',every:[9,16],sound:'wind'}];
const R4={
 title:'Der Maschinengondel-Steg', chapter:'Kapitel 4', introImg:A('luke.jpg'),
 intro:['Durch eine Luke im Kiel kletterst du hinaus – unter den Bauch der Aurora. Sofort reißt der Sturm an deinen Haaren.','Ein schmaler Steg mit Seilgeländer führt durch Regen und Dunkelheit zur hinteren Motorgondel. Unter dem Steg: ein Netz. Darunter: nichts als Wolken und das Meer.','Mama hat dir einmal erklärt, wie man einen Motor weckt. Du hast es sogar aufgezeichnet.'],
 keep:['notizbuch','stablampe','englaender','schlafpulver','telegramm','funkspruch','zange'],
 firstMsg:'Draußen unter dem Schiff. Halt dich gut fest!',
 view:'luke',
 combos:[{a:'englaender',b:'rohr',t:()=>{ take('rohr'); take('englaender'); give('langerHebel'); return 'Du schiebst das Rohr über den Griff des Engländers. Jetzt hast du einen <b>langen Hebel</b> – Mama sagt immer: Mit einem langen Hebel bewegst du die Welt.'; }}],
 comboNo:{'gurt+landehaken':'Den Gurt brauchst du für dich, nicht für den Haken.','landehaken+rohr':'Zwei lange Stangen – aber keine hilft dir beim Drehen.','englaender+landehaken':'Der Landehaken ist zu dünn für einen Hebel.'},
 noUse:(i,id)=>['telegramm','schlafpulver','funkspruch'].includes(i)?'Das brauchst du später. Hier draußen hältst du es lieber gut fest.':i==='notizbuch'?'Dein Notizbuch hilft dir beim Nachdenken – nicht beim Anfassen.':'',
 views:[
  {id:'luke', name:'Die Luke', img:A('luke.jpg'), fx:STORM,
   ov:f=>[(f.gurt?'':`<image href="${A('gurt_fx.png')}" x="157" y="700" width="136" height="320"/>`)+(f.lhaken?'':`<image href="${A('landehaken_fx.png')}" x="608" y="380" width="75" height="760"/>`),''],
   hot:[
    {id:'gurthaken',r:[110,470,240,580],act(){ if(S.f.gurt) return 'Ein leerer Haken an der Strebe.'; S.f.gurt=1; give('gurt'); return 'An einem Haken hängt ein <b>Sicherheitsgurt</b> mit Karabiner. Mamas Regel: Draußen immer angeleint! Du nimmst ihn.'; }},
    {id:'lhaken',r:[540,370,210,800],act(){ if(S.f.lhaken) return 'Die Halterung ist leer.'; S.f.lhaken=1; give('landehaken'); return 'In einer Halterung steckt ein langer <b>Landehaken</b> – eine Stange mit Haken, mit der man beim Landen die Leinen greift. Du nimmst ihn mit.'; }},
    {id:'tank',r:[760,740,300,380],zoom:'tank',act:()=>''},
    {id:'lukeoben',r:[170,10,640,300],act:()=>'Die Luke, durch die du gekommen bist. Drinnen ist es trocken und still. Aber dort drinnen hilft dir niemand.'}
   ]},
  {id:'steg', name:'Der Steg', img:A('steg.jpg'), fx:STORM,
   hot:[
    {id:'leine',r:[0,610,620,140],act:()=>S.f.gesichert?'Dein Karabiner gleitet an der Sicherungsleine entlang.':'Am Geländer entlang läuft eine straffe <b>Sicherungsleine</b> aus Stahl.',
     use:{gurt(){ take('gurt'); S.f.gesichert=1; sfx('unlock'); return 'Du legst den Gurt an und klinkst den Karabiner in die Sicherungsleine. Klick. Jetzt kann dich der Sturm nicht mehr fortreißen.'; }}},
    {id:'gondeltuer',r:[420,480,320,290],zoom:()=>S.f.gesichert?'gondel':null,act:()=>S.f.gesichert?'':'Ohne Sicherung auf den schmalen Steg? Mamas Regel: <b>Draußen immer angeleint.</b> Der nächste Windstoß würde dich fortwehen.'},
    {id:'netz',r:[500,900,586,548],zoom:()=>S.f.gesichert?'unten':null,act:()=>S.f.gesichert?'':'Unter dem Steg hängt ein Netz. Um hinunterzuschauen, müsstest du dich weit übers Geländer beugen – nicht ohne Sicherung!'}
   ]}
 ],
 scenes:{
  unten:{imgFor:f=>A(f.kappeRaus?'unten_leer.jpg':'unten.jpg'),
   fx:f=>f.kappeRaus?FX4_UNTEN_LEER:FX4_UNTEN,
   hot:[{id:'netzgrund',r:[80,200,926,1100],
    no:{stablampe:'Der Lichtstrahl verliert sich im Regen. Viel zu weit weg. Aber vielleicht hilft dir das Gewitter …'},
    act(){ if(S.f.kappeRaus) return 'Nur das Netz, die Wolken – und tief unten das Meer.'; if(api.fxNow().flash>.25){ S.f.kappeSeen=1; return '<b>Da!</b> Im Licht des Blitzes glitzert etwas im Netz: eine kleine Kappe aus Messing und Gummi. Die hat jemand hier hinuntergeworfen!'; } return S.f.kappeSeen?'Es ist wieder dunkel, aber du weißt jetzt, wo die Kappe liegt. Mit dem Arm reichst du nicht hin.':'Stockdunkel. Du siehst nur das Netz und darunter Wolkenfetzen. Wenn es doch nur einmal hell würde …'; },
    use:{landehaken(){ if(!S.f.kappeSeen) return 'Du stocherst blind im Netz herum. Erst einmal sehen, ob dort überhaupt etwas liegt!'; S.f.kappeRaus=1; give('zuendkappe'); return 'Du lehnst dich in den Gurt, angelst mit dem Landehaken … erwischt! Du ziehst eine <b>Zündkappe</b> herauf.'; }}}]},
  tank:{imgFor:f=>A(f.tank?'tank_offen.jpg':'tank_zu.jpg'),
   hot:[{id:'tankrad',r:[200,280,760,700],
    no:{englaender:'Du setzt den Engländer an und ziehst mit aller Kraft. Nichts. Jemand hat das Rad mit einem Hammer festgeschlagen. Du bräuchtest einen viel längeren Hebel.',rohr:'Das Rohr allein greift nicht am Rad.'},
    act:()=>S.f.tank?'Der Hahn ist offen. Im Schauglas fließt Benzin zur Gondel.':'Der <b>Tankhahn</b> der Kraftstoffleitung zur hinteren Gondel. Zugedreht – und das Rad ist ganz verbeult, als hätte jemand mit dem Hammer draufgeschlagen.',
    use:{langerHebel(){ S.f.tank=1; take('langerHebel'); give('englaender'); sfx('slide'); return 'Du setzt den langen Hebel an und stemmst dich dagegen … <b>knirsch!</b> Das Rad dreht sich. Im Schauglas gluckert Benzin. Du nimmst den Engländer wieder vom Rohr.'; }}}]},
  gondel:{img:A('gondel.jpg'), fx:[{type:'dust',clip:[100,200,900,900],n:26},{type:'lamp',x:540,y:-200,len:330,throw:100,drop:520,r:700,period:3.4,amp:7,dark:.35}],
   ov:f=>[f.rohr?'':'',''],
   hot:[
    {id:'motor',r:[240,390,660,640],act:()=>'Der Motor: sechs Zylinder, Kupferrohre, Öl. Er ist kalt und stumm. Mama hat ihn mit konstruiert.'},
    {id:'hebel',r:[110,1060,880,300],act(){ hebelreihe(); return ''; }},
    {id:'schild',r:[640,120,410,240],zoom:'schild',act:()=>''},
    {id:'magnet',r:[50,410,270,240],zoom:'magnet',act:()=>''},
    {id:'ersatzrohr',r:[930,300,140,620],vis:()=>!S.f.rohrWeg,act(){ S.f.rohrWeg=1; give('rohr'); return 'An der Wand ist ein <b>Ersatzrohr</b> festgeklemmt. Du nimmst es mit.'; }}
   ]},
  schild:{img:A('schild_nah.jpg'), ov:f=>[schildSVG(130,520,826,340),''],
   hot:[{id:'schild2',r:[70,440,940,490],act(){ S.f.schild=1; return 'Ein Messingschild: <b>So wird der Motor angelassen.</b> Fünf Schritte in Bildzeichen. Die ersten beiden hat jemand mit einem Messer zerkratzt – frische Kratzer.'; }}]},
  magnet:{imgFor:f=>A(f.kappe?'magnet_mit.jpg':'magnet_ohne.jpg'),
   hot:[{id:'magnet2',r:[100,160,880,900],act:()=>S.f.kappe?'Die Zündkappe sitzt fest. Jetzt kann der Funke springen.':'Der <b>Zündmagnet</b>. Die Kappe darauf fehlt – nur die blanken Kontakte gucken heraus. Ohne Kappe kein Funke, ohne Funke kein Motor.',
    use:{zuendkappe(){ take('zuendkappe'); S.f.kappe=1; sfx('unlock'); return 'Du drückst die Zündkappe auf den Magneten. Klick – sie sitzt.'; }}}]}
 },
 hint(){ const f=S.f;
  if(!f.gesichert){ if(!f.gurt) return ['Bevor du auf den Steg gehst: Mamas Regel!','An der Luke hängt ein Sicherheitsgurt.','Nimm den Gurt vom Haken an der Luke und benutze ihn an der Sicherungsleine am Steg.']; return ['Du hast den Gurt.','Benutze ihn an der Sicherungsleine am Geländer des Stegs.']; }
  if(!f.schild) return ['In der Gondel hängt eine Anleitung.','Sieh dir das Schild in der Motorgondel aus der Nähe an.'];
  if(!f.kappe){
   if(!has('zuendkappe')){
    if(!f.kappeSeen) return ['Am Zündmagneten fehlt die Kappe. Hat der Baron sie weggeworfen?','Schau vom Steg hinunter ins Netz. Es ist dunkel – warte auf einen Blitz.','Tippe ins Netz, während es blitzt.'];
    if(!f.lhaken) return ['Die Kappe liegt zu weit weg für deinen Arm.','An der Luke steckt ein langer Landehaken.','Nimm den Landehaken und benutze ihn im Netz.'];
    return ['Du weißt, wo die Kappe liegt.','Benutze den Landehaken im Netz.'];
   }
   return ['Wohin gehört die Kappe?','Benutze die Zündkappe am Zündmagneten in der Gondel.'];
  }
  if(!f.tank){
   if(!has('langerHebel')){ if(!f.rohrWeg) return ['Ohne Benzin läuft kein Motor. Der Tankhahn an der Luke klemmt.','Der Engländer allein ist zu kurz. In der Gondel hängt ein Ersatzrohr.','Nimm das Ersatzrohr und kombiniere es mit dem Engländer.']; return ['Engländer und Rohr gehören zusammen.','Kombiniere den Engländer mit dem Rohr.']; }
   return ['Jetzt hast du genug Kraft.','Benutze den langen Hebel am Tankhahn an der Luke.'];
  }
  return ['Das Schild zeigt die Schritte 3 bis 5. Woher kennst du den Anfang?','Dein Notizbuch: Du hast gezeichnet, wie Mama einen Motor weckt – Schritte 1 bis 3.','Hebel in dieser Reihenfolge: Tropfen, Funke, Hebel, Druckanzeige, Propeller – dann den Anlasser ziehen.']; },
 endVideo:{src:V('propeller4.mp4'),fit:'cover',subs:[[0,2.6,'Der Propeller zuckt … dreht sich … immer schneller!'],[2.6,5.1,'Langsam stemmt sich die Aurora gegen den Sturm.']]},
 endImg:A('prop_end.jpg'),
 end:['Kapitel 4 geschafft','Der Propeller verschwimmt zu einer brüllenden Scheibe. Langsam, ganz langsam wendet die Aurora ihre Nase in den Wind.<br><br>Doch als du zurück zur Luke kletterst, siehst du es: Oben am Rumpf flattert die Hülle. Ein <b>Riss</b>! Und weit oben im Gasraum blinkt eine Lampe – kurz, kurz, lang, kurz, kurz …<br><br>Das kennst du. So hat Mama dir früher abends „Gute Nacht“ geblinkt. <b>Mama!</b>'],
 soon:''
};
const FX4_UNTEN=[{type:'clouds',clip:[0,0,1086,1448],speed:120,color:'80,95,125',alpha:.3},{type:'rain',n:70,angle:15,speed:1900},{type:'lightning',clip:[0,0,1086,1448],every:[4,7],room:.22,bolt:false},{type:'glint',x:648,y:740,r:16,sync:'lightning',vis:()=>!S.f.kappeRaus}];
const FX4_UNTEN_LEER=[{type:'clouds',clip:[0,0,1086,1448],speed:120,color:'80,95,125',alpha:.3},{type:'rain',n:70,angle:15,speed:1900},{type:'lightning',clip:[0,0,1086,1448],every:[4,7],room:.22,bolt:false}];

/* ================= KAPITEL 5: DER GASRAUM ================= */
// Senkrechte Ansichten (viewAxis 'y'): oben (Gaszellen, Riss) – mitte (Laufgang, Tür, Tafel, Anzeige) – kiel (Schrank, Plan)
const SYM={
 kreis:'<circle cx="20" cy="20" r="12"/>', quadrat:'<rect x="9" y="9" width="22" height="22"/>', dreieck:'<path d="M20 7L33 31H7z"/>',
 stern:'<path d="M20 5l4.4 9.6 10.4 1.2-7.7 7.1 2.1 10.3L20 28l-9.2 5.2 2.1-10.3-7.7-7.1 10.4-1.2z"/>', raute:'<path d="M20 5l13 15-13 15L7 20z"/>',
 kreuz:'<path d="M20 7v26M7 20h26" stroke-width="5"/>', mond:'<path d="M26 7a13 13 0 1 0 0 26a10 10 0 1 1 0-26z"/>',
 welle:'<path d="M5 16c5-6 10 6 15 0s10 6 15 0M5 26c5-6 10 6 15 0s10 6 15 0"/>', pfeil:'<path d="M20 5v30M9 16l11-11 11 11"/>',
 ring:'<circle cx="20" cy="20" r="13"/><circle cx="20" cy="20" r="6"/>', sechseck:'<path d="M13 8h14l7 12-7 12H13L6 20z"/>', blitz:'<path d="M23 4L10 22h9l-3 14 14-19h-9z"/>'
};
const ZELLE=['kreis','dreieck','stern','quadrat','welle','mond','raute','kreuz','sechseck','pfeil','ring','blitz']; // Zelle 1–12 → Symbol
const LECK=[3,8,11];
const TAFEL=['mond','kreuz','kreis','blitz','stern','welle','quadrat','ring','pfeil','dreieck','sechseck','raute'];
const sym=(k,sz=30,col='#2a1d10')=>`<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${SYM[k]}</svg>`;
// Gasanzeige: 12 Glassäulen; die Lecks sinken live, bis die Ventile zu sind
function anzeigeSVG(x0,y0,w,h){
 const cw=w/12; let g='';
 for(let i=0;i<12;i++){ const cx=x0+i*cw+cw/2, tw=cw*.42, leck=LECK.includes(i+1);
  const lo=h*.22, full=leck?(S.f.ventile?h*.3:null):h*(.74+((i*7)%5)/50);
  // sinkt über 90 s vom Kapitelstart an; bei jedem Neuzeichnen geht es dort weiter, wo die Säule gerade steht
  if(!S.f.t5) S.f.t5=Date.now();
  const left=Math.max(1,90-(Date.now()-S.f.t5)/1000), cur=lo+(h*.62-lo)*left/90;
  const lvl=full===null?`<rect x="${cx-tw/2}" width="${tw}" fill="#c9d9e8" opacity=".85"><animate attributeName="height" values="${cur};${lo}" dur="${left}s" fill="freeze"/><animate attributeName="y" values="${y0+h-cur};${y0+h-lo}" dur="${left}s" fill="freeze"/></rect>`
   :`<rect x="${cx-tw/2}" y="${y0+h-full}" width="${tw}" height="${full}" fill="#c9d9e8" opacity=".85"/>`;
  g+=lvl+`<rect x="${cx-tw/2}" y="${y0}" width="${tw}" height="${h}" rx="${tw/2}" fill="none" stroke="#e9f0f6" stroke-width="2" opacity=".5"/>`;
  g+=`<text x="${cx}" y="${y0+h+cw*.55}" font-family="Georgia,serif" font-size="${cw*.42}" font-weight="700" fill="#f2d58b" text-anchor="middle">${i+1}</text>`;
 }
 return g;
}
// Wartungsplan: Längsschnitt mit 12 Zellen, in jeder Zelle Nummer und Symbol des Ventilzugs
function planSVG(x0,y0,w,h){
 // zwei Reihen: Bug (1–6) oben, Heck (7–12) unten – jeweils als halber Schiffsrumpf
 const cw=w/6, rh=h/2; let g='';
 for(let r=0;r<2;r++){ const y=y0+r*rh+10, hh=rh-30;
  g+=r===0?`<path d="M${x0+w} ${y}H${x0+60}C${x0} ${y} ${x0-30} ${y+hh/2} ${x0-30} ${y+hh/2}S${x0} ${y+hh} ${x0+60} ${y+hh}H${x0+w}" fill="none" stroke="#2a3a5a" stroke-width="3"/>`
   :`<path d="M${x0} ${y}H${x0+w-60}C${x0+w} ${y} ${x0+w+30} ${y+hh/2} ${x0+w+30} ${y+hh/2}S${x0+w} ${y+hh} ${x0+w-60} ${y+hh}H${x0}" fill="none" stroke="#2a3a5a" stroke-width="3"/>`;
  for(let c=0;c<6;c++){ const i=r*6+c, x=x0+c*cw;
   g+=`<rect x="${x+5}" y="${y+6}" width="${cw-10}" height="${hh-12}" rx="12" fill="none" stroke="#2a3a5a" stroke-width="2" stroke-dasharray="7 5"/>`;
   g+=`<text x="${x+cw/2}" y="${y+hh*.32}" font-family="Georgia,serif" font-size="${cw*.34}" font-weight="700" fill="#2a3a5a" text-anchor="middle">${i+1}</text>`;
   g+=`<g transform="translate(${x+cw*.2} ${y+hh*.42}) scale(${cw*.6/40})" fill="none" stroke="#2a3a5a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${SYM[ZELLE[i]]}</g>`;
  }
 }
 return g;
}
// Zeichen auf den 12 runden Plaketten der Tafel (4 Spalten × 3 Reihen)
function tafelSVG(){
 const xs=[202,430,655,885], ys=[150,352,552]; let g='';
 TAFEL.forEach((k,i)=>{ const x=xs[i%4], y=ys[Math.floor(i/4)];
  g+=`<g transform="translate(${x-30} ${y-30}) scale(1.5)" fill="none" stroke="#3a2608" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity=".85">${SYM[k]}</g>`; });
 return g;
}
function ventiltafel(){
 if(S.f.ventile) return say('Die drei Ventile sind zu. Die Säulen der Gasanzeige stehen still.');
 const on=new Set();
 const body=dialog('Die Ventilzug-Tafel','<div class="vgrid">'+TAFEL.map(k=>`<button class="vgrip" data-k="${k}">${sym(k,30,'#f2d58b')}<span class="vring"></span></button>`).join('')+'</div><button class="btn pri vmain">'+tr('Hauptzug ziehen')+'</button>','Zurück');
 body.querySelectorAll('.vgrip').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; on.has(k)?on.delete(k):on.add(k); b.classList.toggle('on',on.has(k)); sfx('click'); });
 body.querySelector('.vmain').onclick=()=>{
  closeDialog(); sfx('slide');
  const want=LECK.map(n=>ZELLE[n-1]);
  if(on.size!==3||!want.every(k=>on.has(k))) return say('Es zischt und rumpelt in den Leitungen – dann springen alle Griffe zurück. Auf der Gasanzeige sinken die Säulen weiter. Das waren nicht die richtigen Ventile.');
  S.f.ventile=1; render(); flash();
  say('Ein tiefes Klonk geht durch das Gerüst. Auf der Gasanzeige bleiben die drei Säulen stehen. <b>Die Ventile sind zu!</b>'+(S.f.frei?'':' Hinter der Tür ruft Mama: „Gut gemacht, Ada!“')); fertig5();
 };
}
function fertig5(){ if(S.f.ventile&&S.f.frei&&S.f.flick) setTimeout(win,2200); }
const R5={
 title:'Der Gasraum', chapter:'Kapitel 5', introImg:A('mitte.jpg'),
 intro:['Durch eine Luke im Kiel steigst du hinauf in den Gasraum. Riesige Zellen aus Stoff füllen den Rumpf, gehalten von Netzen und Ringen aus Aluminium.','Bei jedem Blitz leuchtet die Hülle auf, und die Zellen werden zu dunklen Riesen. Es riecht seltsam. Irgendwo zischt es leise.','Und irgendwo hier ist das Blinklicht gewesen. Mamas Gute-Nacht-Zeichen.'],
 keep:['stablampe','englaender','schlafpulver','telegramm','funkspruch','zange'],
 firstMsg:'Der Gasraum. <b>Wische nach oben oder unten</b>, um dich umzusehen.',
 view:'mitte', viewAxis:'y',
 combos:[{a:'lack',b:'segeltuch',t:()=>{ take('lack'); take('segeltuch'); give('flicken'); return 'Du bestreichst das Segeltuch dick mit Spannlack. Mama nickt: „Genau so. Jetzt schnell, bevor er trocknet.“ Ein <b>Flicken</b>, klebrig und bereit.'; }}],
 comboNo:{'oel+zange':'Die Zange ist nicht das Problem – der Bolzen ist es.','englaender+zange':'Zwei Werkzeuge – aber erst einmal musst du wissen, wofür.','lack+oel':'Öl und Lack zusammen? Das gibt nur eine Schmiererei.'},
 noUse:(i,id)=>['telegramm','schlafpulver','police'].includes(i)?'Das ist ein Beweis gegen den Baron. Den brauchst du später.':i==='funkspruch'?'Den Funkspruch brauchst du später auf der Brücke.':'',
 views:[
  {id:'oben', name:'Oben: die Gaszellen', imgFor:f=>A(f.flick?'oben_geflickt.jpg':'oben.jpg'),
   fx:f=>f.flick?FX5_OBEN_ZU:FX5_OBEN,
   hot:[
    {id:'zellen',r:[0,150,600,900],act:()=>'Die Gaszellen – riesige Säcke aus dünner Haut. Manche hängen schlaff herunter. Bei jedem Blitz siehst du ihre Umrisse durch die Hülle.'},
    {id:'riss',r:[600,50,486,420],no:{segeltuch:'Nur Stoff hält nicht – der Wind reißt ihn sofort wieder weg. Er muss kleben.',lack:'Lack allein klebt nichts zusammen. Du brauchst etwas zum Draufkleben.'},
     act:()=>S.f.flick?'Der Flicken hält. Die Hülle ist wieder dicht.':'Oben in der Außenhülle klafft ein <b>Riss</b>. Wind und Regen peitschen herein. Wenn der Sturm ihn weiter aufreißt …',
     use:{flicken(){ if(!S.f.frei) return 'Allein kommst du nicht an den Riss heran – die Leiter schwankt zu sehr. Du brauchst jemanden, der sie hält.'; take('flicken'); S.f.flick=1; sfx('slide'); render(); setTimeout(fertig5,100); return 'Mama hält die Leiter, du kletterst hinauf und drückst den Flicken auf den Riss. Fest, fester … er hält! <b>Die Hülle ist dicht.</b>'; }}}
   ]},
  {id:'mitte', name:'Der Laufgang', imgFor:f=>A(f.frei?'mitte_offen.jpg':'mitte.jpg'), fx:[{type:'lightning',clip:[0,0,1086,500],every:[6,11],room:.12,bolt:false},{type:'dust',clip:[100,200,900,900],n:24}],
   hot:[
    {id:'tuer5b',r:[35,350,370,900],vis:()=>S.f.frei,zoom:'tuer',act:()=>''},
    {id:'tuer5',r:[30,290,260,980],vis:()=>!S.f.frei,zoom:'tuer',act(){ if(S.f.mama||S.f.frei) return ''; S.f.mama=1; return 'Du klopfst. Stille. Dann, gedämpft durch das Holz: <b>„Wer ist da?“</b> – „Mama! Ich bin es, Ada!“ – <b>„ADA?!</b> Was machst du … egal. Hör zu, Schatz. Der Baron hat mich hier eingesperrt. Vorher hat er an der <b>Ventiltafel</b> gezogen – Gaszellen verlieren Gas! Schau auf die <b>Gasanzeige</b>: Welche Säulen sinken? Der <b>Wartungsplan</b> unten im Kiel zeigt dir, welcher Griff zu welcher Zelle gehört. Und die Tür: Die <b>Angeln</b> sind auf deiner Seite!“'; }},
    {id:'tafel',r:[660,290,340,460],zoom:'tafel',act:()=>''},
    {id:'anzeige',r:[660,830,380,250],zoom:'tafel',act:()=>''}
   ]},
  {id:'kiel', name:'Unten: der Kiel', imgFor:f=>A(f.schrank?'kiel5_offen.jpg':'kiel5.jpg'), fx:[{type:'dust',clip:[100,300,900,900],n:20}],
   hot:[
    {id:'schrank5',r:[90,500,330,620],zoom:'schrank',act:()=>''},
    {id:'plan5',r:[700,470,300,410],zoom:'plan',act:()=>''}
   ]}
 ],
 scenes:{
  tafel:{img:A('tafel_nah.jpg'), ov:f=>[tafelSVG()+anzeigeSVG(130,885,826,165),''],
   hot:[
    {id:'griffe',r:[100,70,890,640],act(){ ventiltafel(); return ''; }},
    {id:'fenster5',r:[100,860,890,230],act(){ S.f.anz=1; return S.f.ventile?'Alle Säulen stehen still. Drei sind niedrig – aber sie sinken nicht mehr.':'Die Gasanzeige: zwölf Glassäulen, eine für jede Gaszelle. Die meisten stehen hoch. Aber <b>drei Säulen sinken</b>, ganz langsam, während du zusiehst.'; }}
   ]},
  plan:{img:A('plan_nah.jpg'), ov:f=>[planSVG(260,420,566,680),''],
   hot:[{id:'plan2',r:[200,310,680,890],act(){ S.f.plan5=1; return 'Der Wartungsplan: alle zwölf Gaszellen der Aurora, jede mit ihrer Nummer – und dem Zeichen, das auf ihrem Griff an der Ventiltafel steht.'; }}]},
  schrank:{imgFor:f=>A(f.schrankLeer?'schrank_leer.jpg':f.schrank?'schrank_offen.jpg':'schrank_zu.jpg'),
   hot:[{id:'schrank2',r:[230,100,680,1120],
    act(){ if(!S.f.schrank) return 'Ein Wartungsschrank aus Blech. Statt eines Schlosses hält eine dicke <b>Sechskantmutter</b> die Tür zu – mit bloßen Händen bewegt sie sich nicht.'; if(!S.f.schrankLeer){ S.f.schrankLeer=1; give('oel'); give('lack'); return 'Im Schrank: eine <b>Ölkanne</b> und eine Dose <b>Spannlack</b> mit Pinsel. Damit wird die Hülle repariert. Du nimmst beides.'; } return 'Der Schrank ist leer.'; },
    use:{englaender(){ if(S.f.schrank) return 'Der Schrank ist schon offen.'; S.f.schrank=1; sfx('slide'); return 'Mamas Engländer passt genau. Die Mutter quietscht – und die Schranktür schwingt auf.'; }}}]},
  tuer:{imgFor:f=>A(f.frei?'tuer_offen.jpg':'tuer_nah.jpg'),
   hot:[
    {id:'klopfen',r:[470,250,340,1000],vis:()=>!S.f.frei,act:()=>S.f.mama?'„Ich bin hier, Ada“, sagt Mama durch die Tür. „Die Angeln! Und die Ventile!“':'Du klopfst. Stille. Dann eine gedämpfte Stimme: „Wer ist da?“ Das ist <b>Mama</b>! Geh einen Schritt zurück und klopf noch einmal richtig.'},
    {id:'angel_o',r:[170,300,290,250],vis:()=>!S.f.frei,no:{englaender:'Der Bolzen hat keinen Kopf zum Schrauben. Du musst ihn herausziehen.'},
     act:()=>S.f.oelO?'Der obere Bolzen glänzt vom Öl.':'Die <b>obere Angel</b>. Der Bolzen ist völlig festgerostet.',
     use:{zange(){ if(!S.f.oelO) return 'Du ziehst mit aller Kraft – der Bolzen ist festgerostet und rührt sich nicht.'; S.f.bolzenO=1; sfx('click'); return angelnFertig('Mit einem Quietschen gleitet der obere Bolzen heraus.'); },
          oel(){ S.f.oelO=1; return 'Du träufelst Öl auf die rostige Angel. Es zischt leise und zieht in die Ritzen.'; }}},
    {id:'angel_u',r:[170,990,290,250],vis:()=>!S.f.frei,no:{englaender:'Der Bolzen hat keinen Kopf zum Schrauben. Du musst ihn herausziehen.'},
     act:()=>'Die <b>untere Angel</b>. Ein langer Bolzen hält sie zusammen.',
     use:{zange(){ S.f.bolzenU=1; sfx('click'); return angelnFertig('Du packst den unteren Bolzen mit der Zange und ziehst. Er gleitet heraus!'); },
          oel(){ return 'Die untere Angel ist gar nicht verrostet.'; }}},
    {id:'kammer',r:[235,240,525,1100],vis:()=>S.f.frei,act:()=>'Die Segelmacherkammer: Rollen von Segeltuch, Nadeln, Garn. Hier hat der Baron Mama eingesperrt.'}
   ]}
 },
 hint(){ const f=S.f;
  if(!f.mama) return ['Hinter einer Tür im Laufgang ist jemand.','Klopf an die Tür im Laufgang.'];
  if(!f.ventile){
   if(!f.anz) return ['Mama hat dir gesagt, worauf du schauen sollst.','Sieh dir die Gasanzeige im Laufgang aus der Nähe an.','Welche Säulen sinken? Merk dir ihre Nummern.'];
   if(!f.plan5) return ['Welcher Griff gehört zu welcher Zelle?','Der Wartungsplan hängt unten im Kiel.','Sieh dir den Wartungsplan an: Jede Zelle hat ihr Zeichen.'];
   return ['Du kennst die Zellen und ihre Zeichen.','Säulen 3, 8 und 11 sinken. Such ihre Zeichen auf dem Wartungsplan.','Zieh an der Ventiltafel die Griffe mit Stern, Kreuz und Ring – dann den Hauptzug.'];
  }
  if(!f.frei){
   if(!has('zange')&&!f.bolzenU) return ['Du hast eine Zange aus der Funkstation.'];
   if(!f.bolzenU) return ['Die Angeln sind auf deiner Seite.','Geh nah an die Tür und benutze die Zange an der unteren Angel.'];
   if(!f.oelO){ if(!f.schrank) return ['Der obere Bolzen ist festgerostet. Du brauchst Öl.','Unten im Kiel steht ein Wartungsschrank. Seine Tür hält eine dicke Mutter.','Öffne den Wartungsschrank mit dem Engländer.']; if(!f.schrankLeer) return ['Der Schrank ist offen.','Nimm heraus, was darin steht.']; return ['Rost löst man mit Öl.','Benutze die Ölkanne an der oberen Angel.']; }
   return ['Das Öl wirkt.','Jetzt die Zange an der oberen Angel.'];
  }
  if(!f.flick){ if(!has('flicken')) return ['Mama hat dir Segeltuch gegeben. Damit flickt man die Hülle – aber es muss kleben.','Im Wartungsschrank war Spannlack.','Kombiniere Segeltuch und Spannlack.']; return ['Der Riss ist oben.','Schau nach oben und benutze den Flicken am Riss.']; }
  return ['Fast geschafft.']; },
 endVideo:{pan:{layers:[{src:A('oben_geflickt.jpg'),depth:1}],from:[60,30,1.4],to:[50,55,1.05],dur:7},subs:[[.5,6.5,'Die Hülle ist dicht. Die Gaszellen halten.']]},
 endImg:A('oben_geflickt.jpg'),
 end:['Kapitel 5 geschafft','Mama drückt dich so fest, dass du kaum Luft bekommst. „Du solltest gar nicht hier sein“, flüstert sie. „Zum Glück bist du es.“<br><br>Dann wird sie ernst. „Der Baron will die Aurora abstürzen lassen. Für die Versicherung – und mir will er die Schuld geben. Aber wir haben Beweise.“<br><br>Sie nimmt deine Hand. „Komm. Zur <b>Brücke</b>. Wir müssen durch die Gewitterfront.“'],
 soon:''
};
function angelnFertig(t){
 if(!(S.f.bolzenO&&S.f.bolzenU)) return t;
 S.f.frei=1; give('police'); give('segeltuch'); render(); setTimeout(fertig5,100);
 return t+' Ohne Bolzen gibt die Tür nach, Mama stemmt sie von innen auf – und stolpert heraus! <b>Mama!</b> Sie drückt dich an sich, dann hält sie dir ein Papier hin: „Das ist dem Baron aus der Tasche gefallen, als er mich eingesperrt hat.“ Eine <b>Versicherungspolice</b>. Dazu reicht sie dir ein Stück <b>Segeltuch</b>: „Für den Riss oben in der Hülle.“';
}
const FX5_OBEN=[{type:'lightning',clip:[0,0,1086,1448],every:[5,9],room:.25,bolt:false},{type:'rain',clip:[620,60,466,380],n:40,angle:35,speed:1500},{type:'gust',every:[8,14],sound:'wind'}];
const FX5_OBEN_ZU=[{type:'lightning',clip:[0,0,1086,1448],every:[5,9],room:.25,bolt:false}];

/* ================= KAPITEL 6: DIE BRÜCKE ================= */
// Ballast-Tanks: kg und gefüllt? A und D sind leer (Falle: A + D + F ergibt auch 1000)
const TANKS=[['A',300,0],['B',400,1],['C',200,1],['D',600,0],['E',500,1],['F',100,1]];
// Maschinentelegraf: Bildzeichen statt Wörter (Kreis, gefüllt nach Kraft)
const TELE=['stopp','langsam','halb','voll'];
const teleSym=(k,r,col)=>{ const f={stopp:0,langsam:.25,halb:.5,voll:1}[k];
 const fill=f===1?`<circle r="${r}" fill="${col}"/>`:f===0?'':`<path d="M0 0L0 ${-r}A${r} ${r} 0 ${f>.5?1:0} 1 ${r*Math.sin(f*2*Math.PI)} ${-r*Math.cos(f*2*Math.PI)}Z" fill="${col}"/>`;
 return fill+`<circle r="${r}" fill="none" stroke="${col}" stroke-width="${r*.18}"/>`+(f===0?`<path d="M${-r*.45} ${-r*.45}L${r*.45} ${r*.45}M${r*.45} ${-r*.45}L${-r*.45} ${r*.45}" stroke="${col}" stroke-width="${r*.18}" stroke-linecap="round"/>`:''); };
const teleIcon=(k,sz=40,col='#f2d58b')=>`<svg viewBox="-24 -24 48 48" width="${sz}" height="${sz}">${teleSym(k,19,col)}</svg>`;
const G6=(t,x,y,fs,col='#2a1d10',a='middle')=>`<text x="${x}" y="${y}" font-family="Georgia,serif" font-size="${fs}" font-weight="700" fill="${col}" text-anchor="${a}" dominant-baseline="middle">${t}</text>`;
const KURS0=210; // so treibt die Aurora gerade

// Kompassrose: Gradzahlen, Steuerstrich oben zeigt den Kurs; ohne Licht fast schwarz
function kompassSVG(cx,cy,r){
 const kurs=S.f.durch?70:KURS0; let g=`<g transform="rotate(${-kurs} ${cx} ${cy})">`;
 for(let d=0;d<360;d+=10){ const a=d*Math.PI/180, l=d%30?r*.06:r*.12, s=Math.sin(a), c=-Math.cos(a);
  g+=`<line x1="${cx+s*r}" y1="${cy+c*r}" x2="${cx+s*(r-l)}" y2="${cy+c*(r-l)}" stroke="#2a1d10" stroke-width="${d%30?2:4}"/>`;
  if(d%30===0) g+=`<g transform="rotate(${d} ${cx} ${cy})">${G6(d,cx,cy-r*.75,r*.12)}</g>`; }
 g+=`<path d="M${cx} ${cy-r*.55}L${cx+r*.08} ${cy}L${cx} ${cy+r*.55}L${cx-r*.08} ${cy}Z" fill="#7a2418" opacity=".85"/></g>`;
 g+=`<path d="M${cx} ${cy-r-14}l-16 -26h32z" fill="#c43a22"/>`;
 if(!S.f.licht) g+=`<circle cx="${cx}" cy="${cy}" r="${r+20}" fill="#05070a" opacity=".93"/>`;
 return g;
}
// Höhenmesser: 0–1500 m, Zeiger auf 500 (nach dem Durchbruch auf 1000)
function hoeheSVG(cx,cy,r){
 const ang=m=>(-135+m/1500*270)*Math.PI/180; let g='', lab='';
 for(let m=0;m<=1500;m+=100){ const a=ang(m), s=Math.sin(a), c=-Math.cos(a), l=m%500?r*.08:r*.16;
  g+=`<line x1="${cx+s*r}" y1="${cy+c*r}" x2="${cx+s*(r-l)}" y2="${cy+c*(r-l)}" stroke="#2a1d10" stroke-width="${m%500?3:6}"/>`;
  if(m%500===0) lab+=G6(m,cx+s*r*.66,cy+c*r*.66,r*.15).replace('<text ','<text stroke="#f1e3c6" stroke-width="10" paint-order="stroke" '); }
 g+=G6('m',cx,cy+r*.45,r*.16);
 const a=ang(S.f.durch?1000:500);
 g+=`<line x1="${cx-Math.sin(a)*r*.15}" y1="${cy+Math.cos(a)*r*.15}" x2="${cx+Math.sin(a)*r*.82}" y2="${cy-Math.cos(a)*r*.82}" stroke="#1a1208" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r*.07}" fill="#b8893c" stroke="#1a1208" stroke-width="4"/>`;
 return g+lab;
}
// Ballast-Tafel: 6 Glasröhren (Mitten x0 + i*dx), Buchstabe aufs obere Schild, kg aufs untere, Wasser in die Röhre
function ballastSVG(x0,dx,top,bot,yl,yk){
 let g='';
 TANKS.forEach(([k,kg,voll],i)=>{ const cx=x0+i*dx, ab=S.f.durch&&['B','E','F'].includes(k), h=bot-top;
  const lv=voll&&!ab?h*.88:h*.04;
  g+=`<rect x="${cx-40}" y="${bot-lv}" width="80" height="${lv}" rx="6" fill="#8fc3d8" opacity=".55"/><rect x="${cx-40}" y="${bot-lv}" width="80" height="5" fill="#e6f6ff" opacity=".7"/>`;
  g+=G6(k,cx,yl,46)+G6(kg,cx,yk,44); });
 return g;
}
// Maschinentelegraf: vier Felder im oberen Halbkreis, Zeiger auf dem gewählten Feld
function teleSVG(cx,cy,r){
 let g=''; const pos=S.f.durch?2:0;
 TELE.forEach((k,i)=>{ const a=(-67.5+i*45)*Math.PI/180, x=cx+Math.sin(a)*r*.7, y=cy-Math.cos(a)*r*.7;
  g+=`<g transform="translate(${x} ${y})">${teleSym(k,r*.14,'#2a1d10')}</g>`; });
 const a=(-67.5+pos*45)*Math.PI/180;
 g+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.sin(a)*r*.5}" y2="${cy-Math.cos(a)*r*.5}" stroke="#7a2418" stroke-width="12" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r*.08}" fill="#b8893c" stroke="#1a1208" stroke-width="4"/>`;
 return g;
}
// Der Steuerstand: Kurs, Ballast und Telegraf einstellen – geprüft wird erst bei „Los!“
function steuerstand(){
 if(S.f.durch) return say('Die Aurora fliegt ruhig über den Wolken. Mama hält das Steuerrad, als hätte sie nie etwas anderes getan.');
 const st=S.f.st||(S.f.st={kurs:KURS0,b:[],t:'stopp'});
 const kursHTML=()=>S.f.licht?`<span class="stNum">${st.kurs}°</span>`:`<span class="stNum dim">– – –</span>`;
 const body=dialog('Der Steuerstand',
  `<div class="stSec"><div class="stLbl">${sym6('kompass')}</div><div class="stKurs"><button class="btn stM">−10</button>${kursHTML()}<button class="btn stP">+10</button></div>${S.f.licht?'':'<p class="stNote">'+tr('Der Kompass ist zu dunkel – du kannst den Kurs nicht ablesen.')+'</p>'}</div>`+
  `<div class="stSec"><div class="stLbl">${sym6('ballast')}</div><div class="stBal">${TANKS.map(([k])=>`<button class="stB${st.b.includes(k)?' on':''}" data-k="${k}">${k}</button>`).join('')}</div></div>`+
  `<div class="stSec"><div class="stLbl">${sym6('tele')}</div><div class="stTel">${TELE.map(k=>`<button class="stT${st.t===k?' on':''}" data-k="${k}">${teleIcon(k,34)}</button>`).join('')}</div></div>`+
  `<button class="btn pri stGo">${tr('Los!')}</button>`,'Zurück');
 const turn=d=>{ if(!S.f.licht) return; st.kurs=(st.kurs+d+360)%360; body.querySelector('.stNum').textContent=st.kurs+'°'; sfx('click'); };
 body.querySelector('.stM').onclick=()=>turn(-10); body.querySelector('.stP').onclick=()=>turn(10);
 body.querySelectorAll('.stB').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; st.b=st.b.includes(k)?st.b.filter(x=>x!==k):[...st.b,k]; b.classList.toggle('on'); sfx('click'); });
 body.querySelectorAll('.stT').forEach(b=>b.onclick=()=>{ st.t=b.dataset.k; body.querySelectorAll('.stT').forEach(x=>x.classList.toggle('on',x===b)); sfx('click'); });
 body.querySelector('.stGo').onclick=()=>{
  closeDialog();
  const ok=S.f.licht&&st.kurs===70&&st.b.length===3&&['B','E','F'].every(k=>st.b.includes(k))&&st.t==='halb';
  if(!ok){ sfx('gust'); return say('Die Aurora ruckt, schlingert – Mama reißt alles zurück. „Halt! So fliegen wir mitten ins Gewitter.“ Irgendetwas stimmt noch nicht. Prüf Kurs, Ballast und Telegraf noch einmal.'); }
  S.f.durch=1; sfx('thunder');
  playFilm(FILM_DURCH,()=>{ render(); say('Die Aurora steigt über die Front. Unter euch tobt das Gewitter – über euch wird der Himmel golden. Und hinten aus der Kapitänskajüte hört man plötzlich ein <b>Poltern</b>.'); });
 };
}
// kleine Bildzeichen für die Abschnitte des Steuerstands (statt Überschriften)
function sym6(k){
 const p={kompass:'<circle cx="20" cy="20" r="15"/><path d="M20 7l4 13-4 13-4-13z" fill="#f2d58b"/>',
  ballast:'<path d="M10 9h20v22a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z"/><path d="M10 20h20" /><path d="M16 38v-3M24 38v-3"/>',
  tele:'<path d="M5 28a15 15 0 0 1 30 0"/><path d="M20 28L28 15"/><circle cx="20" cy="28" r="3" fill="#f2d58b"/>'}[k];
 return `<svg viewBox="0 0 40 40" width="34" height="34" fill="none" stroke="#f2d58b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
}
const FILM_DURCH={src:V('durchbruch6.mp4'),fit:'cover',subs:[[0,2.6,'Die Motoren dröhnen. Die Aurora steigt – mitten hinein in die Wolken.'],[2.6,7,'Und dann, ganz plötzlich: Stille. Und Sonnenlicht.']]};
const FX6_STURM=[{type:'lightning',clip:[0,200,1086,500],every:[4,8],room:.18},{type:'rain',clip:[0,200,1086,500],n:60,angle:20,speed:1600},{type:'clouds',clip:[0,200,1086,500],speed:60,color:'90,100,130',alpha:.3},{type:'gust',every:[8,14],sound:'wind'}];
const FX6_INNEN=[{type:'lightning',clip:[0,0,1086,1448],every:[6,11],room:.12,bolt:false}];
const FX6_MORGEN=[{type:'clouds',clip:[0,200,1086,500],speed:25,color:'255,225,180',alpha:.22},{type:'dust',clip:[100,200,900,900],n:24}];
const R6={
 title:'Die Brücke', chapter:'Kapitel 6', introImg:A('nord6.jpg'),
 intro:['Hand in Hand rennt ihr durch den Kiel nach vorn, die Treppe hinunter in die Führergondel: die Brücke der Aurora.','Vorn nur Fenster – und dahinter eine schwarze Wand aus Wolken, in der es unaufhörlich blitzt. Die Gewitterfront. Die Aurora treibt direkt hinein.','Die Mannschaft schläft. Der Kapitän ist in seiner Kajüte eingeschlossen. Mama sieht dich an: „Wir zwei, Ada. Wir fliegen sie da durch.“'],
 keep:['stablampe','englaender','schlafpulver','telegramm','funkspruch','police'],
 firstMsg:'Die Brücke. <b>Wische nach links oder rechts</b>, um dich umzusehen.',
 view:'nord', viewLoop:true, films:[FILM_DURCH],
 combos:[
  {a:'police',b:'telegramm',t:()=>{ take('police'); take('telegramm'); give('mappe'); return 'Mama reicht dir eine Mappe aus Wachstuch. Du legst das Telegramm und die Police hinein. „Das zeigt, warum er es getan hat“, sagt sie. „Aber noch nicht, wie.“ – Eine <b>Beweismappe</b>.'; }},
  {a:'mappe',b:'schlafpulver',t:()=>{ take('mappe'); take('schlafpulver'); give('mappeVoll'); return 'Du legst das Briefchen mit dem Schlafpulver dazu. Jetzt ist alles beisammen: das Motiv, der Plan, das Pulver aus der Bowle. Die <b>vollständige Beweismappe</b>.'; }}
 ],
 comboNo:{'police+schlafpulver':'Leg zuerst die beiden Papiere zusammen – das Telegramm und die Police.','schlafpulver+telegramm':'Leg zuerst die beiden Papiere zusammen – das Telegramm und die Police.'},
 noUse:(i,id)=>['telegramm','schlafpulver','police','mappe','mappeVoll'].includes(i)?'Die Beweise sind für den Kapitän. Er ist in seiner Kajüte eingeschlossen.':i==='funkspruch'?'Lies den Funkspruch noch einmal genau – er sagt dir, wohin und wie hoch.':'',
 views:[
  {id:'west', name:'Das Höhenruder', imgFor:f=>A(f.durch?'west6_morgen.jpg':'west6.jpg'), fx:f=>f.durch?null:FX6_INNEN,
   hot:[
    {id:'hoehenrad',r:[230,480,480,620],act:()=>S.f.durch?'Das Höhenruderrad steht ruhig. Ihr seid hoch genug.':'Das Höhenruderrad. Mama dreht kurz daran und schüttelt den Kopf: „Das Schiff ist zu schwer, das Ruder allein hebt uns nicht über die Front. Wir müssen <b>Ballast</b> abwerfen.“'},
    {id:'hoehe',r:[570,180,280,390],zoom:'hoehe',act:()=>''}
   ]},
  {id:'nord', name:'Die Fensterfront', imgFor:f=>A(f.durch?'nord6_morgen.jpg':f.kette?'nord6_frei.jpg':'nord6.jpg'), fx:f=>f.durch?FX6_MORGEN:FX6_STURM,
   hot:[
    {id:'front',r:[90,190,900,260],act:()=>S.f.durch?'Über den Wolken geht die Sonne auf. Unter euch liegt die Gewitterfront wie ein graues Meer.':'Hinter den Fenstern: die <b>Gewitterfront</b>. Eine schwarze Wolkenwand, so hoch, dass du ihr Ende nicht siehst. Blitze zucken darin, Regen peitscht gegen das Glas.'},
    {id:'rad',r:[470,450,430,880],no:{stablampe:'Am Steuerrad gibt es nichts abzulesen. Ablesen musst du am Kompass.'},
     act(){ if(!S.f.kette) return 'Das Steuerrad – mit einer schweren <b>Kette</b> am Boden festgemacht! Ein <b>Schäkel</b> hält sie zusammen, festgedreht. So kann niemand steuern. Das war der Baron.'; steuerstand(); return ''; },
     use:{englaender(){ if(S.f.kette) return 'Die Kette ist schon ab.'; S.f.kette=1; sfx('slide'); render(); return 'Du setzt Mamas Engländer am Schäkel an. Er sitzt fest … dann gibt er nach. Klirrend fällt die Kette zu Boden. <b>Das Steuerrad ist frei!</b>'; }}},
    {id:'kompass',r:[810,610,260,600],zoom:'kompass',act:()=>''}
   ]},
  {id:'ost', name:'Ballast und Telegraf', imgFor:f=>A(f.durch?'ost6_morgen.jpg':'ost6.jpg'), fx:f=>f.durch?null:FX6_INNEN,
   hot:[
    {id:'ballast',r:[30,120,640,760],zoom:'ballast',act:()=>''},
    {id:'tele',r:[690,520,290,820],zoom:'tele',act:()=>''}
   ]},
  {id:'sued', name:'Die Kapitänskajüte', imgFor:f=>A(f.durch?'sued6_morgen.jpg':'sued6.jpg'), fx:f=>f.durch?null:FX6_INNEN,
   hot:[
    {id:'kajuete',r:[620,190,290,1090],no:{mappe:'Der Kapitän liest. „Eine Police und ein Telegramm. Das zeigt, dass der Baron Geld braucht – nicht, dass er uns betäubt hat.“ Es fehlt noch etwas.',telegramm:'Ein einzelnes Papier überzeugt ihn nicht. Leg alle Beweise zusammen.',police:'Ein einzelnes Papier überzeugt ihn nicht. Leg alle Beweise zusammen.',schlafpulver:'Ein Briefchen mit Pulver – allein beweist das nichts. Leg alle Beweise zusammen.'},
     act:()=>S.f.durch?'Von innen hämmert jemand gegen die Tür. <b>„Wer ist da draußen?!“</b>, brüllt der Kapitän. „Der Baron hat mich gewarnt – Johanna Falk will mein Schiff zerstören! Ich mache nicht auf!“':'Die Tür der Kapitänskajüte ist verschlossen. Von drinnen hörst du lautes <b>Schnarchen</b>. Der Kapitän schläft tief – das Schlafpulver wirkt noch.',
     use:{mappeVoll(){ if(!S.f.durch) return 'Hinter der Tür schnarcht es nur. Der Kapitän schläft tief.'; take('mappeVoll'); S.f.kapitaen=1; sfx('slide'); render(); setTimeout(win,2600); return 'Du schiebst die Mappe unter der Tür durch. Stille. Papier raschelt. Dann ein langes, tiefes Brummen. Ein Schlüssel dreht sich im Schloss – und der Kapitän steht in der Tür, die Mappe in der Hand. „Frau Falk. Ada.“ Er schluckt. „Ich glaube, ich muss mich entschuldigen.“'; }}}
   ]}
 ],
 scenes:{
  kompass:{img:A('kompass_nah.jpg'), ov:f=>[kompassSVG(535,642,330),''],
   hot:[{id:'kompass2',r:[185,290,700,700],no:{englaender:'Am Kompass gibt es nichts zu schrauben.'},
    act:()=>S.f.licht?(S.f.durch?'Der Kompass zeigt <b>70</b>. Genau auf Kurs.':'Im Lichtkegel siehst du die Kompassrose. Der rote Strich zeigt, wohin die Aurora gerade fliegt: <b>210</b>. Sie treibt mit dem Sturm.'):'Der Kompass ist <b>dunkel</b>. Die Lampe darin ist ausgefallen. Du erkennst keine einzige Zahl.',
    use:{stablampe(){ if(S.f.licht) return 'Der Kompass ist schon hell.'; S.f.licht=1; sfx('click'); render(); return 'Du klemmst Mamas Stablampe an das Kompassgehäuse. Jetzt ist die Rose hell erleuchtet. Der rote Strich zeigt, wohin die Aurora gerade fliegt: <b>210</b>.'; }}}]},
  hoehe:{img:A('hoehe_nah.jpg'), ov:f=>[hoeheSVG(537,642,330),''],
   hot:[{id:'hoehe2',r:[172,277,730,730],act(){ S.f.hoehe=1; return S.f.durch?'Der Höhenmesser zeigt <b>1000 m</b>.':'Der Höhenmesser zeigt <b>500 m</b>. Mama tippt aufs Glas: „Über eine Gewitterfront fliegt man nur mit <b>100 m Abstand</b>. Und merk dir: <b>100 kg</b> Ballast weniger – <b>50 m</b> höher.“'; }}]},
  ballast:{img:A('ballast_nah.jpg'), ov:f=>[ballastSVG(183,144.5,445,800,323,935),''],
   hot:[{id:'ballast2',r:[90,270,900,720],act(){ S.f.bal=1; return 'Die Ballast-Tafel: sechs Wassertanks. Oben steht der Buchstabe, unten das Gewicht in kg, dazwischen die Füllanzeige. Am Steuerstand legt man fest, welche Tanks sich öffnen.'; }}]},
  tele:{img:A('tele_nah.jpg'), ov:f=>[teleSVG(537,666,330),''],
   hot:[{id:'tele2',r:[190,310,700,700],act(){ S.f.tele=1; return 'Der Maschinentelegraf: Mit ihm bekommen die Motorgondeln ihre Befehle. Vier Felder, vier Kräfte. Mama legt die Hand darauf: „Durch die Front nur mit <b>halber Kraft</b>. Sonst reißt uns der Sturm die Hülle wieder auf.“'; }}]}
 },
 hint(){ const f=S.f;
  if(!f.durch){
   if(!f.kette) return ['Das Steuerrad lässt sich nicht drehen.','Eine Kette blockiert das Steuerrad. Ein festgedrehter Schäkel hält sie.','Benutze den Engländer am Steuerrad.'];
   if(!f.licht) return ['Wohin muss die Aurora fliegen? Dafür brauchst du den Kompass.','Der Kompass neben dem Steuerrad ist dunkel.','Leuchte mit der Stablampe in den Kompass.'];
   if(!f.hoehe) return ['Ihr müsst über die Front steigen. Wie hoch seid ihr gerade?','An der Wand beim Höhenruder hängt der Höhenmesser.','Sieh dir den Höhenmesser aus der Nähe an. Mama sagt dir dort, was du wissen musst.'];
   if(!f.bal) return ['Um zu steigen, wirft man Ballast ab. Aber aus welchen Tanks?','Sieh dir die Ballast-Tafel genau an.'];
   if(!f.tele) return ['Wie schnell dürft ihr durch die Front fliegen?','Sieh dir den Maschinentelegrafen an.'];
   return ['Du weißt jetzt alles. Stell es am Steuerrad ein und drück auf Los.','Kurs: Was stand im Funkspruch? Höhe: Front 900 m, dazu 100 m Abstand. Ihr seid auf 500 m. 100 kg Ballast = 50 m.','Kurs 70. 500 m steigen = 1000 kg: die Tanks B, E und F (A und D sind leer). Telegraf auf den halb gefüllten Kreis. Dann Los!'];
  }
  if(!has('mappeVoll')&&!f.kapitaen) return ['Der Kapitän glaubt dem Baron. Du brauchst Beweise.','Leg deine Beweise zusammen.','Kombiniere Telegramm und Police, dann das Schlafpulver dazu.'];
  return ['Der Kapitän ist wach.','Schieb die vollständige Beweismappe unter der Kajütentür durch.']; },
 endVideo:{src:V('landung6.mp4'),fit:'cover',subs:[[0,4.8,'Am Morgen landet die Aurora sicher auf dem Landefeld. Tausende Menschen jubeln.'],[4.8,10,'Und ganz vorn auf der Gangway: Johanna und Ada.']]},
 endImg:A('landung_end.jpg'),
 end:['Geschafft!','Den Baron findet die Mannschaft im Postraum, versteckt zwischen den Postsäcken. Er hatte die Hutschachtel schon ausgeleert – er wollte sich darin davonschleichen. Der Kapitän übergibt ihn der Polizei.<br><br>Am nächsten Morgen steht es in allen Zeitungen: <b>„Johanna Falk landet die Aurora“</b>. Und ganz klein darunter, wenn man genau hinschaut: <i>„… mit ihrer Tochter Ada.“</i>'],
 soon:'Ende. Danke fürs Spielen!', last:true
};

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
 rooms:[R1,R2,R3,R4,R5,R6],
 firstMsg:'Tippe auf Dinge, um sie zu untersuchen.'
};
}
