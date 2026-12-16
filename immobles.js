/* FAB Serveis Immobiliaris · dades i fitxes dels immobles (compartit per index.html i immobles.html) */
(function(){
// tipus: un o més de TIPUS (Obra nova, Cases, Pisos, Pàrquings, Locals) per al filtre de tipus
// planol:{img, ample}: activa «Dissenyi el seu espai» sobre aquest plànol (ample = metres reals que ocupa l'amplada de la imatge)
// Immobles: { etiqueta, municipi (per al filtre de població), titol, poblacio, preu, detalls, descripcio, fitxa:[[nom,valor]], fotos:[[fitxer,peu]] }
// La primera foto és la portada (diferent a cada anunci); la segona, el plànol del pis.
// carac: 3 característiques per a la targeta nova (m² · habitacions · banys)
// portada: 1 a 8 = ordre a la pàgina d'inici (files de 4, els més rellevants). Sense «portada», l'immoble no surt a l'inici.
var D='immobles/salt-iii/';
var ADR='Salt (Girona)';
var EDIF=' Es ven sobre plànol. Edifici de reforma integral amb ascensor, a 9 minuts en cotxe del centre de Girona i a 3 minuts de l\'AP-7 i l\'A-2.';
var F={
 facDia:[D+'facana-dia.jpg','Façana de l\'edifici'],facNit:[D+'facana-nit.jpg','Façana al vespre'],
 salo:[D+'salo-menjador.jpg','Saló-menjador'],cuina:[D+'cuina.jpg','Cuina'],dorm:[D+'dormitori.jpg','Dormitori'],
 atic:[D+'atic-terrassa.jpg','Terrassa de l\'àtic'],seccio:[D+'seccio-edifici.jpg','Secció de l\'edifici'],
 tipus:[D+'planta-tipus.jpg','Planta tipus (plantes 1a a 3a)'],zenital:[D+'vista-zenital.jpg','Vista zenital d\'una planta tipus']
};
function pis(o){
  var g=[o.portada,o.planol].concat(o.extra||[]);
  [F.salo,F.cuina,F.dorm,F.facDia].forEach(function(f){if(g.indexOf(f)<0)g.push(f)});
  return {etiqueta:'RESIDENCIAL SALT III',estat:'En rehabilitació',tipus:['Pisos'],promocio:'Residencial Salt III',municipi:'Salt',titol:o.titol,poblacio:ADR,preu:o.preu,detalls:o.detalls,descripcio:o.desc+EDIF,fitxa:o.fitxa,fotos:g};
}
var tA=[D+'tipus-a-planol.jpg','Plànol de l\'habitatge A (plantes 1a a 3a)'],t3A=[D+'tipus-a-3d.jpg','Vista 3D de l\'habitatge A'];
var tB=[D+'tipus-b-planol.jpg','Plànol de l\'habitatge B (plantes 1a a 3a)'],t3B=[D+'tipus-b-3d.jpg','Vista 3D de l\'habitatge B'];
function fA(p){return [['Planta',p],['Superfície construïda','79,36 m²'],['Superfície útil','64,96 m²'],['Saló-menjador','20,83 m²'],['Cuina','6,53 m²'],['Dormitoris','3'],['Banys','2'],['Terrassa','7,70 m²']]}
function fB(p){return [['Planta',p],['Superfície construïda','79,30 m²'],['Superfície útil','63,84 m²'],['Saló-menjador','19,97 m²'],['Cuina','6,34 m²'],['Dormitoris','3'],['Banys','2'],['Terrassa','7,71 m²']]}
function dA(n){return 'Es comercialitza el pis '+n+' de Residencial Salt III: 64,96 m² útils amb saló-menjador de 20,83 m² amb sortida a terrassa, cuina independent, 3 dormitoris i 2 banys.'}
function dB(n){return 'Es comercialitza el pis '+n+' de Residencial Salt III: 63,84 m² útils amb saló-menjador de 19,97 m² amb sortida a terrassa, cuina independent, 3 dormitoris i 2 banys.'}
var L='immobles/loft-santa-coloma/';
var P='immobles/planta-baixa-prat/';
var A='immobles/casa-angles/';
var V='immobles/pis-devesa/';
var IMMOBLES={venda:[
 {portada:1,carac:['91 m²','2 hab.','1 bany'],tipus:['Pisos'],fotosReals:true,municipi:'Girona',titol:'Pis amb pati de 70 m² a la Devesa, al costat del centre de Girona',poblacio:'Girona',preu:'425.000 €',
  detalls:'2 hab. · 1 bany · 91 m² construïts · Pati de 70 m²',
  descripcio:'Pis situat just a la Devesa, a pocs minuts a peu del centre de Girona. Està en un carrer tranquil i amb poc trànsit, i té el que més costa de trobar a la ciutat: un pati privat de 70 m².\n\nLa sala-menjador és el cor de la casa. Té bigues de fusta, una paret de pedra vista i llar de foc, i surt directament al pati. És perfecte per aprofitar l\'exterior tot l\'any.\n\nDistribució:\n- 2 habitacions dobles i àmplies\n- Cuina totalment equipada, amb molt espai d\'emmagatzematge\n- Bany complet amb dutxa\n- Espai de rentador independent amb accés des del pati\n\nAltres característiques:\n- Calefacció amb radiadors i llar de foc a la sala\n- Edifici amb pocs veïns i sense despeses de comunitat\n- Subministrament d\'aigua de pou directe\n\nUna oportunitat única per viure amb la tranquil·litat d\'una casa i tenir tots els serveis del centre a tocar.',
  fitxa:[['Tipus','Pis'],['Superfície construïda','91 m²'],['Pati privat','70 m²'],['Dormitoris','2 dobles'],['Banys','1'],['Calefacció','Radiadors i llar de foc'],['Rentador','Sí, independent'],['Despeses de comunitat','No'],['Certificat energètic','E (187 kWh/m² any) · E (39 kg CO₂/m² any)']],
  legal:'Honoraris de l\'agència a càrrec de la part compradora. El preu no inclou els impostos ni les despeses de la compravenda (notaria, registre i gestoria). Informació a disposició del consumidor d\'acord amb el Reial decret 515/1989, la Llei 18/2007 del dret a l\'habitatge i la Llei 22/2010 del Codi de consum de Catalunya.',
  fotos:[[V+'menjador.jpg','Sala d\'estar'],[V+'sala.jpg','Sala amb llar de foc'],[V+'cuina.jpg','Cuina equipada'],[V+'menjador-2.jpg','Menjador i entrada'],[V+'habitacio.jpg','Habitació doble'],[V+'habitacio-2.jpg','Habitació doble'],[V+'bany.jpg','Bany complet amb dutxa'],[V+'pati.jpg','Pati de 70 m²'],[V+'pati-3.jpg','Pati'],[V+'rentador.jpg','Rentador'],[V+'pati-2.jpg','Traster i rentador al pati']]},
 {portada:2,carac:['41 m²','Estudi','1 bany'],etiqueta:'OBRA NOVA · INVERSIÓ',tipus:['Pisos'],municipi:'Santa Coloma de Farners',titol:'Loft amb acabats d\'obra nova i balcó',poblacio:'Santa Coloma de Farners (Girona)',preu:'87.000 €',
  detalls:'Estudi · 41 m² · 1 bany · 1a planta · Balcó',
  fotosReals:true,
  descripcio:'Loft en venda amb acabats d\'obra nova, al costat de l\'estació d\'autobusos i dels centres escolars.\n\n- Bany complet\n- Cuina totalment reformada amb sortida al balcó\n- Molta llum natural\n- Primera planta sense ascensor\n\nIdeal per a inversió o per a una parella.',
  fitxa:[['Tipus','Loft / estudi'],['Superfície','41 m²'],['Planta','1a (sense ascensor)'],['Estat','Totalment reformat'],['Banys','1'],['Cuina','Equipada (inducció, forn i microones)'],['Climatització','Aire condicionat'],['Aigua calenta','Termo elèctric'],['Exterior','Balcó'],['Instal·lació elèctrica comunitat','Nova'],['Certificat energètic','G (354 kWh/m² any) · G (68 kg CO₂/m² any)']],
  fotos:[[L+'cuina.jpg','Cuina equipada'],[L+'sala-balco.jpg','Espai principal amb sortida al balcó'],[L+'sala-cuina.jpg','Espai obert amb cuina'],[L+'sala-passadis.jpg','Vista general del loft'],[L+'cuina-2.jpg','Cuina i sortida al balcó'],[L+'cuina-armari.jpg','Cuina i armari encastat'],[L+'bany.jpg','Bany'],[L+'balco.jpg','Balcó'],[L+'balco-2.jpg','Balcó'],[L+'safareig.jpg','Safareig amb termo elèctric']]},
 {portada:3,carac:['81,50 m²','3 hab.','1 bany'],etiqueta:'PLANTA BAIXA AMB PATI',tipus:['Cases'],estat:'En rehabilitació',fotosReals:true,municipi:'Santa Coloma de Farners',titol:'Planta baixa amb pati, al costat de la plaça Farners',poblacio:'Santa Coloma de Farners (Girona)',preu:'295.000 €',
  detalls:'3 hab. · 1 bany · 81,50 m² útils · Porxo i pati',
  descripcio:'Habitatge en procés de rehabilitació integral a tocar de la plaça Farners. Ho tindràs tot a peu: comerços, escoles i serveis.\n\nA la part superior hi ha unes golfes de 110 m² que es transformaran en una gran sala diàfana, que podràs adaptar com a sala d\'oci, de descans o d\'estudi.\n\nQuè ofereix:\n- Planta baixa amb pati\n- Sala-menjador-cuina oberta amb sortida directa al pati\n- 3 habitacions\n- Bany complet\n- Galeria\n- Golfes de 110 m² a la part superior, transformades en una sala diàfana\n\nUna distribució pensada per al dia a dia, amb acabats d\'obra nova.',
  fitxa:[['Planta','Baixa'],['Estat','En rehabilitació integral'],['Superfície construïda','101,25 m²'],['Superfície útil','81,50 m²'],['Dormitoris','3'],['Banys','1'],['Exterior','Pati'],['Galeria','Sí'],['Golfes','110 m² · sala diàfana'],['Certificat energètic','F (80 kWh/m² any) · F (15 kg CO₂/m² any)']],
  cee:P+'cee.png',
  planol:{img:P+'planol.jpg?v=2',ample:17.5},
  fotos:[[P+'dormitori.jpg','Dormitori'],[P+'facana.jpg','Façana de l\'edifici'],[P+'sala-cuina.jpg','Sala amb la cuina al fons'],[P+'planol.jpg?v=2','Plànol de l\'habitatge']]}
],lloguer:[]};

// Casa d'Anglès: tornada a publicar el 14-12-2026 (rehabilitació integral prevista per al 2027).
var CASA_ANGLES=
 {etiqueta:'CASA AMB PATI',tipus:['Cases'],estat:'En rehabilitació',portada:4,carac:['256 m²','4 hab.','2 banys'],municipi:'Anglès',titol:'Casa de dues plantes amb pati a Anglès',poblacio:'Anglès (Girona)',preu:'350.000 €',
  detalls:'4 hab. · 2 banys · 256 m² construïts aprox. · Parcel·la de 284 m²',
  descripcio:'Casa de dues plantes amb pati a Anglès. Durant el 2027 s\'hi iniciarà una rehabilitació integral i s\'entregarà totalment reformada, amb acabats d\'obra nova i a punt per entrar a viure.\n\nLa sala-menjador és el cor de la casa: oberta, lluminosa i amb sortida directa al pati, perfecta per aprofitar l\'exterior tot l\'any.\n\nDistribució:\n\nPlanta baixa\n- Sala-menjador amb sortida directa al pati\n- Cuina oberta\n- 1 habitació\n- Bany complet\n\nPlanta primera\n- 3 habitacions\n- Despatx\n- Bany complet\n- Sortida a balcó\n\nAltres característiques:\n- Aproximadament 256 m² construïts\n- Parcel·la de 284 m²\n- Rehabilitació integral amb inici previst durant el 2027\n- S\'entrega totalment reformada, amb acabats d\'obra nova\n- Espai exterior a les dues plantes: pati i balcó\n\nUna casa àmplia i pensada per al dia a dia, en un poble tranquil i ben comunicat.',
  fitxa:[['Tipus','Casa'],['Plantes','2 (baixa + primera)'],['Superfície construïda','256 m² aprox.'],['Parcel·la','284 m²'],['Estat','Rehabilitació integral prevista per al 2027 · s\'entrega reformada'],['Dormitoris','4'],['Banys','2'],['Despatx','Sí'],['Exterior','Pati i balcó'],['Certificat energètic','C (87 kWh/m² any) · C (14 kg CO₂/m² any)']],
  cee:A+'cee.png?v=2',
  fotos:[[A+'facana-pati.jpg','Pati i façana posterior'],[A+'planol.jpg','Plànol de la casa (planta baixa i planta primera)'],[A+'cuina.jpg','Cuina'],[A+'bany.jpg','Bany complet'],[A+'facana-carrer.jpg','Façana principal']]}
;
IMMOBLES.venda.push(CASA_ANGLES);
// Pis de 125 m² a la plaça de la Coma (Cassà de la Selva) · afegit 16-12-2026
var PC='immobles/pis-placa-coma/';
IMMOBLES.venda.unshift(
 {id:'pis-placa-coma',portada:1,carac:['125 m²','Ascensor','2 banys'],etiqueta:'PIS A LA PLAÇA',tipus:['Pisos'],fotosReals:true,municipi:'Cassà de la Selva',titol:'Pis de 125 m² a la plaça de la Coma, amb vistes a la plaça',poblacio:'Cassà de la Selva (Girona)',preu:'240.000 €',
  detalls:'125 m² · Ascensor · 2 banys · Balcó interior',
  descripcio:'Pis de 125 m² situat just a la plaça de la Coma, en una ubicació espectacular: grans finestrals amb vistes a la plaça i molta llum natural durant tot el dia.\n\nHo té tot a peu: just al costat del notari, de comerços, restaurants i escoles.\n\nEstà registrat com a habitatge i és un espai ampli i diàfan, a punt perquè cadascú el faci a la seva mida aprofitant tota la superfície.\n\nDistribució:\n- 125 m² per distribuir al seu gust\n- 2 banys\n- Petit balcó a la part interior\n\nAltres característiques:\n- Registrat com a habitatge\n- Edifici amb ascensor\n- Adaptat per a persones amb mobilitat reduïda\n- 2 splits d\'aire condicionat de fred i calor\n- Grans finestrals a la plaça, amb molta llum natural\n\nUn espai amb moltes possibilitats en un dels punts més emblemàtics del poble. Demani informació i vingui a veure\'l.',
  fitxa:[['Tipus','Pis'],['Superfície','125 m²'],['Ascensor','Sí'],['Estat','Per reformar al seu gust'],['Ús registrat','Habitatge'],['Banys','2'],['Exterior','Petit balcó interior'],['Accessibilitat','Adaptat per a mobilitat reduïda'],['Climatització','2 splits fred/calor'],['Certificat energètic','E (161 kWh/m² any) · E (27 kg CO₂/m² any)']],
  cee:PC+'cee.jpg',
  fotos:[[PC+'placa.jpg','Vistes a la plaça de la Coma'],[PC+'sala-principal.jpg','Espai principal amb grans finestres'],[PC+'entrada.jpg','Entrada i espai obert'],[PC+'sala-finestres.jpg','Zona amb finestres a la plaça'],[PC+'zona-posterior.jpg','Zona posterior'],[PC+'zona-posterior-2.jpg','Zona posterior']]}
);
IMMOBLES.venda.forEach(function(x,i){if(i&&x.portada)x.portada+=1});


// Residencial Salt III (pisos i local): retirats de la web de moment (30-11-2026).
// Per tornar-los a publicar, afegir ...SALT_III a la llista de venda.
var SALT_III=[
 pis({titol:'Planta baixa A amb pati de 112 m²',preu:'220.500 €',detalls:'3 hab. · 2 banys · 62,73 m² útils · Pati 112,84 m²',
  desc:'Es comercialitza l\'habitatge de planta baixa A de Residencial Salt III: 62,73 m² útils amb 3 dormitoris, 2 banys i un pati privat de 112,84 m².',
  fitxa:[['Planta','Baixa'],['Superfície construïda','79,30 m²'],['Superfície útil','62,73 m²'],['Dormitoris','3'],['Banys','2'],['Pati privat','112,84 m²']],
  portada:F.facDia,planol:[D+'pb-a-planol.jpg','Plànol de l\'habitatge de planta baixa A'],extra:[[D+'pb-a-3d.jpg','Vista 3D de l\'habitatge de planta baixa A'],F.facNit]}),
 pis({titol:'Pis 1r A amb terrassa',preu:'199.500 €',detalls:'3 hab. · 2 banys · 64,96 m² útils · Terrassa 7,70 m²',desc:dA('1r A'),fitxa:fA('1a'),portada:F.salo,planol:tA,extra:[t3A]}),
 pis({titol:'Pis 1r B amb terrassa',preu:'199.500 €',detalls:'3 hab. · 2 banys · 63,84 m² útils · Terrassa 7,71 m²',desc:dB('1r B'),fitxa:fB('1a'),portada:F.cuina,planol:tB,extra:[t3B]}),
 pis({titol:'Pis 2n A amb terrassa',preu:'199.500 €',detalls:'3 hab. · 2 banys · 64,96 m² útils · Terrassa 7,70 m²',desc:dA('2n A'),fitxa:fA('2a'),portada:F.dorm,planol:tA,extra:[t3A]}),
 pis({titol:'Pis 2n B amb terrassa',preu:'199.500 €',detalls:'3 hab. · 2 banys · 63,84 m² útils · Terrassa 7,71 m²',desc:dB('2n B'),fitxa:fB('2a'),portada:t3B,planol:tB}),
 pis({titol:'Pis 3r A amb terrassa',preu:'199.500 €',detalls:'3 hab. · 2 banys · 64,96 m² útils · Terrassa 7,70 m²',desc:dA('3r A'),fitxa:fA('3a'),portada:F.tipus,planol:tA,extra:[t3A]}),
 pis({titol:'Pis 3r B amb terrassa',preu:'199.500 €',detalls:'3 hab. · 2 banys · 63,84 m² útils · Terrassa 7,71 m²',desc:dB('3r B'),fitxa:fB('3a'),portada:F.zenital,planol:tB,extra:[t3B]}),
 pis({titol:'Dúplex àtic 4t A amb terrassa de 39 m²',preu:'220.500 €',detalls:'2 hab. · 2 banys · 86,65 m² útils · Terrassa 39,16 m²',
  desc:'Es comercialitza el dúplex àtic 4t A de Residencial Salt III: 86,65 m² útils en dues plantes (altell de 21,77 m² útils inclòs), 2 dormitoris, 2 banys i una terrassa de 39,16 m².',
  fitxa:[['Planta','4a + altell'],['Superfície útil total','86,65 m²'],['Altell (útil)','21,77 m²'],['Altell (construït)','32,39 m²'],['Dormitoris','2'],['Banys','2'],['Terrassa','39,16 m²']],
  portada:F.atic,planol:[D+'4a-planol.jpg','Plànol de la planta 4a (dúplex 4t A)'],extra:[[D+'4a-altell.jpg','Plànol de l\'altell (dúplex 4t A)'],[D+'4a-3d.jpg','Vista 3D del dúplex 4t A'],F.seccio]}),
 pis({titol:'Dúplex àtic 4t B amb terrassa de 39 m²',preu:'220.500 €',detalls:'2 hab. · 2 banys · 85,68 m² útils · Terrassa 39,24 m²',
  desc:'Es comercialitza el dúplex àtic 4t B de Residencial Salt III: 85,68 m² útils en dues plantes (altell de 22,01 m² útils inclòs), 2 dormitoris, 2 banys i una terrassa de 39,24 m².',
  fitxa:[['Planta','4a + altell'],['Superfície útil total','85,68 m²'],['Altell (útil)','22,01 m²'],['Altell (construït)','32,36 m²'],['Dormitoris','2'],['Banys','2'],['Terrassa','39,24 m²']],
  portada:F.seccio,planol:[D+'4b-planol.jpg','Plànol de la planta 4a (dúplex 4t B)'],extra:[[D+'4b-altell.jpg','Plànol de l\'altell (dúplex 4t B)'],[D+'4b-3d.jpg','Vista 3D del dúplex 4t B'],F.atic]}),
 {etiqueta:'RESIDENCIAL SALT III',estat:'En rehabilitació',tipus:['Locals'],promocio:'Residencial Salt III',municipi:'Salt',titol:'Local comercial a peu de carrer',poblacio:ADR,preu:'63.000 €',detalls:'Planta baixa · 20 m² construïts',
  descripcio:'Es comercialitza el local comercial de planta baixa de Residencial Salt III: 20 m² construïts a peu de carrer.'+EDIF,
  fitxa:[['Planta','Baixa'],['Superfície construïda','20 m²']],fotos:[F.facNit,F.facDia]}
];

var $=function(i){return document.getElementById(i)};
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var SING={'Pisos':'Pis','Cases':'Casa','Locals':'Local','Pàrquings':'Pàrquing','Obra nova':'Obra nova'};
// Tipus de l'immoble en singular: primer el tipus principal i després «Obra nova» si escau (p. ex. «Pis · Obra nova»)
// Tipus i poble, p. ex. «Pis · Santa Coloma de Farners» (en majúscules per CSS)
function tipusPoble(it){return [tipusTxt(it),it.municipi].filter(Boolean).join(' · ')}
function tipusTxt(it){var t=(it.tipus||[]).slice().sort(function(a,b){return (a==='Obra nova')-(b==='Obra nova')});return t.map(function(x){return SING[x]||x}).join(' · ')}
function fotos(it){return it.fotos||(it.imatge?[[it.imatge,it.titol]]:[])}
function missatge(it){return 'Hola, voldria rebre més informació sobre: '+it.titol+(it.promocio?' · '+it.promocio:'')+(it.municipi?' ('+it.municipi+')':'')+', '+it.preu+'.'}
// Compta a GoatCounter quins anuncis s'obren i quantes peticions d'informació es fan
function gc(acc,it){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:acc+': '+it.titol+(it.municipi?' ('+it.municipi+')':''),title:acc,event:true})}catch(e){}}
function askInfo(it){
  gc('Demani informació',it);
  closeIm();
  var m=$('missatge');
  if(m&&$('contactForm')){if(!m.value)m.value=missatge(it);var s=$('servei');if(s)s.selectedIndex=0;var c=$('contacte');if(c)c.scrollIntoView({behavior:'smooth'});return}
  location.href='index.html?interes='+encodeURIComponent(missatge(it))+'#contacte';
}
function card(it){
  var f=fotos(it),a=document.createElement('article');
  a.className='im-card';
  a.innerHTML='<button type="button" data-open class="im-photo" aria-label="Veure fotos: '+esc(it.titol)+'">'+
    '<img src="'+esc(f[0]?f[0][0]:'')+'" alt="'+esc(it.titol)+'" loading="lazy">'+
    (it.etiqueta?'<span class="im-tag">'+esc(it.etiqueta)+'</span>':'')+(it.estat?'<span class="im-estat">'+esc(it.estat)+'</span>':'')+
    (f.length>1?'<span class="im-n">'+f.length+' fotos</span>':'')+'</button>'+
    '<div class="im-body">'+(it.tipus?'<span class="im-tipus">'+esc(tipusPoble(it))+'</span>':'')+'<span class="im-preu">'+esc(it.preu)+'</span><h3>'+esc(it.titol)+'</h3>'+
    '<div class="im-acc"><button type="button" data-open class="im-link">Veure fotos i detalls</button></div></div>';
  if(window.FAB_TARGETA==='nova'){var cs=it.carac||[];a.querySelector('.im-body').innerHTML='<span class="c-poble">'+esc([(it.municipi||'').replace(/^Santa /,'Sta. '),(it.tipus?tipusTxt(it):'')].filter(Boolean).join(' · '))+'</span>'+(cs.length?'<span class="c-carac">'+esc(cs.join(' · '))+'</span>':'')+'<span class="c-preu">'+esc(it.preu)+'</span><div class="im-acc"><button type="button" data-open class="im-link">Veure fotos i detalls</button></div>';a.classList.add('c-nova')}
  a.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(){openIm(it)})});
  return a;
}
var MODAL='<div id="imModal" hidden role="dialog" aria-modal="true" aria-labelledby="imTitol"><div id="imBox"><div id="imGal">'+
 '<img id="imMain" alt=""><button type="button" class="imNav" id="imPrev" aria-label="Foto anterior" style="left:12px">‹</button>'+
 '<button type="button" class="imNav" id="imNext" aria-label="Foto següent" style="right:12px">›</button>'+
 '<span id="imCount"></span><p id="imCaption"></p><div id="imThumbs"></div></div>'+
 '<div id="imInfo"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><span id="imEtiqueta"></span>'+
 '<button type="button" id="imClose" aria-label="Tancar">×</button></div>'+
 '<span id="imTipus" class="im-tipus"></span><span id="imPreu"></span><h3 id="imTitol"></h3><p id="imPoblacio"></p><p id="imDesc"></p><ul id="imFitxa"></ul><img id="imCee" alt="Etiqueta de qualificació energètica" style="display:block;width:100%;max-width:340px;height:auto;margin:14px 0 18px;border-radius:6px" hidden>'+
 '<p id="imAvis" style="font-size:13px;color:#7B88A8">Imatges orientatives, no contractuals.</p>'+
 '<p id="imLegal" style="font-size:11px;line-height:1.45;color:#9AA3B8;margin:4px 0 14px"></p>'+
 '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center"><a href="index.html#contacte" id="imInfoBtn" class="im-btn">Demani informació</a>'+
 '<a href="tel:+34650369778" class="im-tel">Truqui al 650 369 778</a></div>'+
 '<div id="imDz" class="im-dz"><div><strong>Dissenyi el seu espai</strong><span>Canviï la distribució sobre el plànol, hi col·loqui els mobles i enviï\'ns la proposta.</span></div>'+
 '<button type="button" id="imDzBtn" class="im-dz-btn">Obrir l\'editor</button></div></div></div></div>';
// Editor de distribució (disseny.js): es carrega només quan cal
function withDz(fn){if(window.FABDisseny)return fn();var s=document.createElement('script');s.src='disseny.js?v=202612051930';s.onload=fn;document.body.appendChild(s)}
var cur=null,idx=0,lastFocus=null,ready=false;
function setup(){
  if(ready)return;ready=true;
  document.body.insertAdjacentHTML('beforeend',MODAL);
  $('imPrev').addEventListener('click',function(){show(idx-1)});
  $('imNext').addEventListener('click',function(){show(idx+1)});
  $('imClose').addEventListener('click',closeIm);
  $('imInfoBtn').addEventListener('click',function(e){e.preventDefault();askInfo(cur)});
  $('imDzBtn').addEventListener('click',function(){var it=cur;withDz(function(){window.FABDisseny.open(it)})});
  $('imModal').addEventListener('click',function(e){if(e.target===this)closeIm()});
  document.addEventListener('keydown',function(e){if($('imModal').hidden||(document.getElementById('dz')&&!document.getElementById('dz').hidden))return;if(e.key==='Escape')closeIm();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
  var tx=null;$('imMain').addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  $('imMain').addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)show(idx+(d<0?1:-1));tx=null});
}
function show(i){
  var f=fotos(cur);idx=(i+f.length)%f.length;
  $('imMain').src=f[idx][0];$('imMain').alt=f[idx][1];$('imCaption').textContent=f[idx][1];
  $('imCount').textContent=(idx+1)+' / '+f.length;
  $('imThumbs').querySelectorAll('button').forEach(function(b,j){b.setAttribute('aria-current',j===idx)});
  var tb=$('imThumbs').children[idx];if(tb)tb.scrollIntoView({block:'nearest',inline:'nearest'});
  var nx=new Image();nx.src=f[(idx+1)%f.length][0];
}
function openIm(it){
  gc('Anunci obert',it);
  setup();cur=it;lastFocus=document.activeElement;var f=fotos(it);
  $('imEtiqueta').textContent=[it.etiqueta,it.estat&&it.estat.toUpperCase()].filter(Boolean).join(' · ');$('imTipus').textContent=tipusPoble(it);$('imTipus').hidden=!it.tipus;$('imPreu').textContent=it.preu||'';$('imTitol').textContent=it.titol||'';
  $('imPoblacio').textContent=it.poblacio||'';$('imDesc').textContent=it.descripcio||it.detalls||'';
  var ce=$('imCee');if(it.cee){ce.src=it.cee;ce.hidden=false}else{ce.removeAttribute('src');ce.hidden=true}
  var ul=$('imFitxa');ul.innerHTML='';
  (it.fitxa||[]).slice().sort(function(a,b){return (/^Certificat energ/.test(a[0])?1:0)-(/^Certificat energ/.test(b[0])?1:0)}).forEach(function(r){var li=document.createElement('li');li.innerHTML='<span>'+esc(r[0])+'</span><span>'+esc(r[1])+'</span>';ul.appendChild(li)});
  var th=$('imThumbs');th.innerHTML='';
  f.forEach(function(p,j){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Foto '+(j+1)+': '+p[1]);b.innerHTML='<img alt="" loading="lazy" src="'+esc(p[0])+'">';b.addEventListener('click',function(){show(j)});th.appendChild(b)});
  $('imPrev').hidden=$('imNext').hidden=f.length<2;
  $('imAvis').hidden=!!it.fotosReals;
  $('imDz').hidden=!it.planol;
  $('imLegal').textContent=it.legal||'';$('imLegal').hidden=!it.legal;
  $('imModal').hidden=false;document.body.style.overflow='hidden';show(0);$('imClose').focus();
}
function closeIm(){if(!ready||$('imModal').hidden)return;$('imModal').hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
// Enllaç d'un disseny enviat (immobles.html?disseny=<immoble>.<dades>): obre l'anunci i l'editor amb el disseny
(function(){var q=new URLSearchParams(location.search).get('disseny');if(!q)return;var k=q.indexOf('.'),id=q.slice(0,k),dades=q.slice(k+1);
  setTimeout(function(){withDz(function(){var D=window.FABDisseny,all=IMMOBLES.venda.concat(IMMOBLES.lloguer||[]);
    var it=all.filter(function(x){return x.planol&&D.slug(x)===id})[0];if(!it)return;openIm(it);D.open(it,D.decode(dades))})},300)})();
(function(){var q=new URLSearchParams(location.search).get('immoble');if(!q)return;var all=IMMOBLES.venda.concat(IMMOBLES.lloguer||[]);var it=all.filter(function(x){return x.id===q})[0];if(it)setTimeout(function(){openIm(it)},200)})();
window.FAB={TIPUS:['Obra nova','Cases','Pisos','Pàrquings','Locals'],IMMOBLES:IMMOBLES,card:card,open:openIm};
})();
