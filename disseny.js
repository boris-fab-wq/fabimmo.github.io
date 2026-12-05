/* FAB Serveis Immobiliaris · «Dissenyi el seu espai»: editor de distribució sobre el plànol de l'immoble.
   El client hi afegeix mobles, parets noves i portes, els mou, gira i canvia de mida, i envia la proposta a FAB.
   Cada immoble necessita planol:{img:'ruta del plànol', ample: metres reals que ocupa l'amplada de la imatge}. */
(function(){
var WEB3FORMS_KEY='ba2afb10-fc47-41fe-a4f3-07c6c401b167';
var NAVY='#13285B',ORANGE='#E8832F';
// Peces: [codi, nom, amplada m, fondària m, grup]
var PECES=[
 ['paret','Paret nova',1.5,0.12,'Parets i portes'],['treure','Treure paret',1.0,0.3,'Esborrar'],['porta','Porta',0.8,0.8,'Parets i portes'],['corredissa','Porta corredissa',0.9,0.12,'Parets i portes'],
 ['sofa','Sofà',2.0,0.9,'Sala i menjador'],['butaca','Butaca',0.8,0.8,'Sala i menjador'],['moble','Moble TV',1.6,0.45,'Sala i menjador'],['taula','Taula',1.6,0.9,'Sala i menjador'],['taulaR','Taula rodona',1.1,1.1,'Sala i menjador'],['cadira','Cadira',0.45,0.45,'Sala i menjador'],['planta','Planta',0.5,0.5,'Sala i menjador'],
 ['llitD','Llit doble',1.5,2.0,'Dormitori'],['llitI','Llit individual',0.9,1.9,'Dormitori'],['armari','Armari',1.2,0.6,'Dormitori'],['escriptori','Escriptori',1.2,0.6,'Dormitori'],
 ['cuina','Moble de cuina',2.4,0.6,'Cuina'],['illa','Illa de cuina',1.8,0.9,'Cuina'],['nevera','Nevera',0.6,0.65,'Cuina'],
 ['dutxa','Dutxa',0.9,0.9,'Bany'],['banyera','Banyera',1.7,0.75,'Bany'],['wc','WC',0.4,0.65,'Bany'],['lavabo','Lavabo',0.6,0.45,'Bany'],
 ['tapar','Esborrar objecte',1.2,1.0,'Esborrar'],
 ['goma','Zona pintada amb la goma',0,0,'_']
];
// Ordre dels grups a la paleta (les peces noves s'afegeixen al final de PECES perquè els enllaços antics continuïn funcionant)
var GRUPS=['Esborrar','Parets i portes','Sala i menjador','Dormitori','Cuina','Bany'];
// Colors per als mobles afegits
var COLORS=[['#FFFFFF','Blanc'],['#E8D9C0','Beix'],['#C8A27A','Fusta clara'],['#8B5E3C','Fusta fosca'],['#B8BEC9','Gris clar'],['#4A4F5C','Antracita'],['#8FB3D9','Blau'],['#A9C8A0','Verd'],['#D98C6A','Terracota'],['#E3B85C','Mostassa']];
var NOCOLOR={paret:1,treure:1,tapar:1,porta:1};
var P={};PECES.forEach(function(p,i){P[p[0]]={i:i,nom:p[1],w:p[2],h:p[3],g:p[4]}});

// Dibuix de cada peça (centrada a 0,0; unitats en metres)
function r(x,y,w,h,ex){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(ex||'')+'/>'}
function shape(t,w,h,o){
  var a=-w/2,b=-h/2,s='',m=Math.min(w,h);
  switch(t){
  case 'tapar':return r(a,b,w,h,' fill="rgba(255,255,255,0.01)" stroke="'+ORANGE+'" stroke-dasharray="5 4"');
  case 'paret':return r(a,b,w,h,' fill="'+NAVY+'" stroke="none"');
  case 'treure':return r(a,b,w,h,' fill="#FFFFFF" stroke="#B42318" stroke-dasharray="4 3"')+'<path d="M'+(-m*.25)+' '+(-m*.25)+'L'+(m*.25)+' '+(m*.25)+'M'+(m*.25)+' '+(-m*.25)+'L'+(-m*.25)+' '+(m*.25)+'" stroke="#B42318"/>';
  case 'porta':return r(a,b,w,h,' fill="rgba(255,255,255,.01)" stroke="none"')+'<path d="M'+a+' '+(h/2)+'L'+a+' '+b+'" stroke-width="2.5"/><path d="M'+a+' '+b+'A'+w+' '+h+' 0 0 1 '+(w/2)+' '+(h/2)+'" fill="none" stroke-dasharray="4 3"/><path d="M'+a+' '+(h/2)+'L'+(w/2)+' '+(h/2)+'" stroke="'+ORANGE+'" stroke-width="3"/>';
  case 'corredissa':return r(a,b,w,h,' fill="#FFFFFF"')+'<path d="M'+a+' 0L'+(w*.1)+' 0M'+(-w*.1)+' '+(h*.3)+'L'+(w/2)+' '+(h*.3)+'" stroke-width="2.5"/>';
  case 'sofa':return r(a,b,w,h,' rx="0.08"')+r(a,b,w,h*.25)+r(a,b,w*.12,h)+r(w/2-w*.12,b,w*.12,h)+'<path d="M0 '+(b+h*.25)+'L0 '+(h/2)+'"/>';
  case 'butaca':return r(a,b,w,h,' rx="0.08"')+r(a,b,w,h*.25)+r(a,b,w*.18,h)+r(w/2-w*.18,b,w*.18,h);
  case 'moble':return r(a,b,w,h)+'<path d="M'+(a+w*.15)+' '+(h/2-h*.25)+'L'+(w/2-w*.15)+' '+(h/2-h*.25)+'" stroke-width="3"/>';
  case 'taula':return r(a,b,w,h,' rx="0.03"');
  case 'taulaR':return '<ellipse cx="0" cy="0" rx="'+(w/2)+'" ry="'+(h/2)+'"/>';
  case 'cadira':return r(a,b,w,h,' rx="0.05"')+r(a,b,w,h*.18);
  case 'planta':return '<circle r="'+(m/2)+'" fill="#E7F0DE"/><circle r="'+(m/4)+'" fill="#B9D3A1"/>';
  case 'llitD':return r(a,b,w,h,' rx="0.04"')+r(a+w*.08,b+h*.04,w*.38,h*.14,' rx="0.05"')+r(w*.04,b+h*.04,w*.38,h*.14,' rx="0.05"')+'<path d="M'+a+' '+(b+h*.3)+'L'+(w/2)+' '+(b+h*.3)+'"/>';
  case 'llitI':return r(a,b,w,h,' rx="0.04"')+r(a+w*.15,b+h*.04,w*.7,h*.14,' rx="0.05"')+'<path d="M'+a+' '+(b+h*.3)+'L'+(w/2)+' '+(b+h*.3)+'"/>';
  case 'armari':return r(a,b,w,h)+'<path d="M'+a+' '+b+'L'+(w/2)+' '+(h/2)+'M'+(w/2)+' '+b+'L'+a+' '+(h/2)+'" stroke-dasharray="3 3"/>';
  case 'escriptori':return r(a,b,w,h)+r(w/2-w*.3,b+h*.1,w*.25,h*.8,' fill="#F3F5FA"');
  case 'cuina':
    s=r(a,b,w,h);
    if(w>=1.2){var cx=a+Math.min(0.45,w*.2);s+='<circle cx="'+(cx-0.12)+'" cy="'+(-h*.15)+'" r="'+(m*.13)+'" fill="none"/><circle cx="'+(cx+0.12)+'" cy="'+(-h*.15)+'" r="'+(m*.13)+'" fill="none"/><circle cx="'+(cx-0.12)+'" cy="'+(h*.2)+'" r="'+(m*.1)+'" fill="none"/><circle cx="'+(cx+0.12)+'" cy="'+(h*.2)+'" r="'+(m*.1)+'" fill="none"/>';
      s+=r(w/2-Math.min(0.75,w*.35),b+h*.15,Math.min(0.5,w*.25),h*.7,' rx="0.05" fill="#FFFFFF"')}
    return s;
  case 'illa':return r(a,b,w,h)+r(a+w*.05,b+h*.1,w*.9,h*.8,' fill="none" stroke-dasharray="3 3"');
  case 'nevera':return r(a,b,w,h)+'<text x="0" y="0.06" font-size="'+(m*.3)+'" text-anchor="middle" fill="'+NAVY+'" stroke="none" font-family="Inter,sans-serif">N</text>';
  case 'dutxa':return r(a,b,w,h)+'<path d="M'+a+' '+b+'L'+(w/2)+' '+(h/2)+'M'+(w/2)+' '+b+'L'+a+' '+(h/2)+'"/><circle r="'+(m*.06)+'" fill="#FFFFFF"/>';
  case 'banyera':return r(a,b,w,h,' rx="0.05"')+r(a+w*.05,b+h*.1,w*.9,h*.8,' rx="'+(h*.3)+'" fill="#EAF2FB"');
  case 'wc':return r(a,b,w,h*.28,' rx="0.03"')+'<ellipse cx="0" cy="'+(h*.12)+'" rx="'+(w*.42)+'" ry="'+(h*.34)+'"/>';
  case 'lavabo':return r(a,b,w,h,' rx="0.03"')+'<ellipse cx="0" cy="'+(h*.05)+'" rx="'+(w*.32)+'" ry="'+(h*.3)+'" fill="#EAF2FB"/>';
  }
  return r(a,b,w,h);
}

var CSS='#dz{position:fixed;inset:0;z-index:1100;background:#FFFFFF;display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif;color:'+NAVY+'}'+
'#dz *{box-sizing:border-box}'+
'#dzHead{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #E3E8F2}'+
'#dzHead h2{font:700 18px Montserrat,sans-serif;margin:0;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#dzHead p{margin:2px 0 0;font-size:13px;color:#5A6788;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.dzX{border:0;background:#F3F5FA;color:'+NAVY+';width:40px;height:40px;border-radius:50%;font-size:22px;line-height:1;cursor:pointer;flex:none}'+
'#dzMain{flex:1;display:flex;min-height:0}'+
'#dzPal{width:230px;flex:none;overflow-y:auto;border-right:1px solid #E3E8F2;padding:12px}'+
'#dzPal h3{font:600 11px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#A8500C;margin:14px 0 6px}'+
'#dzPal h3:first-child{margin-top:0}'+
'.dzP{display:flex;align-items:center;gap:10px;width:100%;border:1px solid #E3E8F2;background:#FFFFFF;border-radius:6px;padding:6px 8px;margin-bottom:6px;cursor:pointer;font:500 14px Inter,sans-serif;color:'+NAVY+';text-align:left}'+
'.dzP:hover{border-color:'+ORANGE+'}'+
'.dzP svg{width:34px;height:26px;flex:none}'+
'#dzWrap{flex:1;min-width:0;min-height:0;position:relative;display:flex}'+
'#dzStage{flex:1;min-width:0;overflow:auto;background:#EEF1F7}'+
'#dzSvg{display:block;margin:16px;background:#FFFFFF;box-shadow:0 1px 4px rgba(19,40,91,.2);touch-action:pan-x pan-y}'+
'#dzSvg [data-i]{cursor:move;touch-action:none}'+
'#dzSvg .dzH{cursor:nwse-resize;touch-action:none}'+
'#dzBar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 16px;border-top:1px solid #E3E8F2}'+
'.dzB{font:600 14px Inter,sans-serif;border:1px solid #C9D1E3;background:#FFFFFF;color:'+NAVY+';padding:9px 14px;border-radius:6px;cursor:pointer}'+
'.dzB:disabled{opacity:.4;cursor:default}'+
'.dzB.dzOk{background:'+ORANGE+';border-color:'+ORANGE+';font-family:Montserrat,sans-serif;font-weight:700}'+
'#dzSel{display:flex;flex-wrap:wrap;gap:8px;align-items:center}'+
'#dzSel span,#dzGomaOpts>span:first-child{font-size:14px;font-weight:600;margin-right:4px}'+
'#dzCols{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:0 4px}#dzCols[hidden]{display:none}'+
'.dzC{width:26px;height:26px;border-radius:50%;border:1px solid #C9D1E3;padding:0;cursor:pointer;position:relative;display:inline-block}'+
'.dzC[aria-pressed="true"]{box-shadow:0 0 0 2px #FFFFFF,0 0 0 4px '+ORANGE+'}'+
'.dzCIn{background:conic-gradient(#E85A5A,#E3B85C,#A9C8A0,#8FB3D9,#B08FD9,#E85A5A);overflow:hidden}'+
'.dzCIn input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;border:0;padding:0}'+
'#dzGomaOpts{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#dzGomaOpts[hidden]{display:none}'+
'.dzB[aria-pressed="true"]{background:'+NAVY+';border-color:'+NAVY+';color:#FFFFFF}'+
'#dzSvg.dzPaint,#dzSvg.dzPaint *{touch-action:none;cursor:crosshair}'+
'.dzSp{flex:1}'+
'#dzZoom{position:absolute;right:16px;bottom:16px;display:flex;flex-direction:column;gap:6px;z-index:2}'+
'#dzZoom button{width:38px;height:38px;border-radius:50%;border:0;background:#FFFFFF;color:'+NAVY+';font-size:20px;font-weight:700;box-shadow:0 1px 4px rgba(19,40,91,.3);cursor:pointer}'+
'#dzSend{position:absolute;inset:0;background:rgba(10,20,46,.6);display:flex;align-items:center;justify-content:center;padding:16px;z-index:3}'+
'#dzSend form{background:#FFFFFF;border-radius:12px;padding:24px;width:100%;max-width:440px;max-height:100%;overflow:auto;display:flex;flex-direction:column;gap:14px}'+
'#dzSend h3{font:700 20px Montserrat,sans-serif;margin:0}'+
'#dzSend label{font-size:14px;font-weight:600;display:flex;flex-direction:column;gap:6px}'+
'#dzSend input,#dzSend textarea{font:16px Inter,sans-serif;padding:11px 12px;border:1px solid #7B88A8;border-radius:6px;color:'+NAVY+'}'+
'#dzSend .dzOpc{font-weight:400;color:#5A6788}'+
'#dzMsg{font-size:14px;margin:0}'+
'@media (max-width:760px){#dzMain{flex-direction:column}#dzPal{width:auto;border-right:0;border-bottom:1px solid #E3E8F2;display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;padding:8px;flex:none}'+
'#dzPal h3{display:none}.dzP{flex:none;width:auto;margin:0;flex-direction:column;gap:2px;font-size:11px;padding:4px 6px;max-width:84px;text-align:center}#dzHead p{display:none}#dzSvg{margin:8px}.dzB{padding:8px 10px;font-size:13px}}';

var $=function(i){return document.getElementById(i)};
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function slug(it){return (it.titol+' '+(it.municipi||'')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function gc(acc,it){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:acc+': '+it.titol+(it.municipi?' ('+it.municipi+')':''),title:acc,event:true})}catch(e){}}
// Codifica el disseny per a l'enllaç: [[peça, x, y, w, h, gir]] en centímetres
function encode(items){var a=items.map(function(o){
    if(o.t==='goma')return [P.goma.i,parseInt(o.c.slice(1),16),Math.round(o.w*100),[].concat.apply([],o.p.map(function(q){return [Math.round(q[0]*100),Math.round(q[1]*100)]}))];
    return [P[o.t].i,Math.round(o.x*100),Math.round(o.y*100),Math.round(o.w*100),Math.round(o.h*100),Math.round(o.r)].concat(o.f?[parseInt(o.f.slice(1),16)]:[])});
  return btoa(JSON.stringify(a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function decode(s){try{var a=JSON.parse(atob(s.replace(/-/g,'+').replace(/_/g,'/')));return a.filter(function(v){return PECES[v[0]]}).map(function(v){
    if(PECES[v[0]][0]==='goma'){var q=[],j;for(j=0;j+1<v[3].length;j+=2)q.push([v[3][j]/100,v[3][j+1]/100]);return {t:'goma',c:'#'+('00000'+v[1].toString(16)).slice(-6),w:v[2]/100,p:q}}
    return {t:PECES[v[0]][0],x:v[1]/100,y:v[2]/100,w:v[3]/100,h:v[4]/100,r:v[5]||0,f:v[6]!=null?'#'+('00000'+v[6].toString(16)).slice(-6):undefined}})}catch(e){return null}}

var goma=false,gomaW=0.35;
var it=null,items=[],sel=-1,W=10,H=10,img=null,zoom=1,fit=1,hist=[],built=false,drag=null;
// Esborrar (goma i «Esborrar objecte»): les zones marcades es reconstrueixen a partir del plànol que les envolta
// (interpolació piràmide «push-pull»), de manera que es conserven els degradats i les ombres del terra.
var pix=null,base=null,baseSig='';
function loadPix(){try{var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;var x=c.getContext('2d');x.drawImage(img,0,0);pix=x.getImageData(0,0,c.width,c.height)}catch(e){pix=null}}
function maskItems(){return items.filter(function(o){return o.t==='goma'||o.t==='tapar'})}
function inpaint(src,m){
  var w=src.width,h=src.height,n=w*h,i,lv=[],d=src.data;
  var L={w:w,h:h,r:new Float32Array(n),g:new Float32Array(n),b:new Float32Array(n),k:new Float32Array(n)};
  for(i=0;i<n;i++){L.r[i]=d[i*4];L.g[i]=d[i*4+1];L.b[i]=d[i*4+2];L.k[i]=m[i]>8?0:1}
  lv.push(L);
  while(L.w>1||L.h>1){
    var nw=Math.ceil(L.w/2),nh=Math.ceil(L.h/2),N={w:nw,h:nh,r:new Float32Array(nw*nh),g:new Float32Array(nw*nh),b:new Float32Array(nw*nh),k:new Float32Array(nw*nh)};
    for(var y=0;y<nh;y++)for(var x=0;x<nw;x++){var sk=0,sr=0,sg=0,sb=0;
      for(var dy=0;dy<2;dy++)for(var dx=0;dx<2;dx++){var X=2*x+dx,Y=2*y+dy;if(X>=L.w||Y>=L.h)continue;var j=Y*L.w+X,kk=L.k[j];sk+=kk;sr+=L.r[j]*kk;sg+=L.g[j]*kk;sb+=L.b[j]*kk}
      var o=y*nw+x;if(sk>0){N.r[o]=sr/sk;N.g[o]=sg/sk;N.b[o]=sb/sk}N.k[o]=Math.min(1,sk)}
    lv.push(N);L=N;
  }
  for(var l=lv.length-2;l>=0;l--){var F=lv[l],C=lv[l+1];
    for(var y2=0;y2<F.h;y2++){var cy=Math.max(0,Math.min(C.h-1,(y2+0.5)/2-0.5)),y0=Math.floor(cy),y1=Math.min(C.h-1,y0+1),fy=cy-y0;
      for(var x2=0;x2<F.w;x2++){var j2=y2*F.w+x2,kf=F.k[j2];if(kf>=1)continue;
        var cx=Math.max(0,Math.min(C.w-1,(x2+0.5)/2-0.5)),x0=Math.floor(cx),x1=Math.min(C.w-1,x0+1),fx=cx-x0;
        var a00=y0*C.w+x0,a01=y0*C.w+x1,a10=y1*C.w+x0,a11=y1*C.w+x1;
        function bl(A){return (A[a00]*(1-fx)+A[a01]*fx)*(1-fy)+(A[a10]*(1-fx)+A[a11]*fx)*fy}
        F.r[j2]=F.r[j2]*kf+bl(C.r)*(1-kf);F.g[j2]=F.g[j2]*kf+bl(C.g)*(1-kf);F.b[j2]=F.b[j2]*kf+bl(C.b)*(1-kf);F.k[j2]=1}}
  }
  var out=new ImageData(new Uint8ClampedArray(d),w,h),o2=out.data,R0=lv[0];
  for(i=0;i<n;i++){if(!m[i])continue;var t=m[i]/255,gr=(Math.random()-0.5)*5;
    o2[i*4]=d[i*4]*(1-t)+(R0.r[i]+gr)*t;o2[i*4+1]=d[i*4+1]*(1-t)+(R0.g[i]+gr)*t;o2[i*4+2]=d[i*4+2]*(1-t)+(R0.b[i]+gr)*t}
  return out;
}
// Torna a calcular el plànol esborrat només quan han canviat les zones marcades
function updateBase(){
  var mi=maskItems(),sig=JSON.stringify(mi);if(sig===baseSig&&base)return;baseSig=sig;
  var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;var x=c.getContext('2d');
  if(!mi.length||!pix){x.drawImage(img,0,0);base=c;setBase();return}
  var sc=c.width/W;x.setTransform(sc,0,0,sc,0,0);x.fillStyle=x.strokeStyle='#FFFFFF';x.lineCap='round';x.lineJoin='round';
  mi.forEach(function(o){
    if(o.t==='goma'){x.lineWidth=o.w;x.beginPath();x.moveTo(o.p[0][0],o.p[0][1]);if(o.p.length===1)x.lineTo(o.p[0][0]+0.001,o.p[0][1]);o.p.forEach(function(q){x.lineTo(q[0],q[1])});x.stroke()}
    else{x.save();x.translate(o.x,o.y);x.rotate(o.r*Math.PI/180);x.fillRect(-o.w/2,-o.h/2,o.w,o.h);x.restore()}
  });
  x.setTransform(1,0,0,1,0,0);
  var md=x.getImageData(0,0,c.width,c.height).data,m=new Uint8Array(c.width*c.height);for(var i=0;i<m.length;i++)m[i]=md[i*4+3];
  x.putImageData(inpaint(pix,m),0,0);base=c;setBase();
}
function setBase(){var el=$('dzImg');if(el)el.setAttribute('href',base.toDataURL('image/jpeg',0.92))}
function pxm(){return fit*zoom}// píxels per metre
function snap(){hist.push(JSON.stringify(items));if(hist.length>60)hist.shift();$('dzUndo').disabled=false}
function save(){store('fabDisseny:'+slug(it),JSON.stringify(items))}

function build(){
  if(built)return;built=true;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var pal='',g='';
  GRUPS.forEach(function(gr){pal+='<h3>'+esc(gr)+'</h3>';PECES.filter(function(p){return p[4]===gr}).forEach(function(p){
    var k=Math.max(p[2],p[3])*1.15;
    pal+='<button type="button" class="dzP" data-add="'+p[0]+'"><svg viewBox="'+(-k/2)+' '+(-k/2)+' '+k+' '+k+'" aria-hidden="true"><g fill="#FFFFFF" stroke="'+NAVY+'" stroke-width="1.2" vector-effect="non-scaling-stroke">'+shape(p[0],p[2],p[3]).replace(/<(rect|path|circle|ellipse)/g,'<$1 vector-effect="non-scaling-stroke"')+'</g></svg>'+esc(p[1])+'</button>';
  })});
  document.body.insertAdjacentHTML('beforeend','<div id="dz" hidden role="dialog" aria-modal="true" aria-labelledby="dzTitol">'+
   '<div id="dzHead"><div style="flex:1;min-width:0"><h2 id="dzTitol">Dissenyi el seu espai</h2><p>Afegeixi mobles o parets i arrossegui\'ls sobre el plànol. Amb la goma, pinti a sobre dels mobles del plànol per esborrar-los.</p></div>'+
   '<button type="button" class="dzX" id="dzClose" aria-label="Tancar">×</button></div>'+
   '<div id="dzMain"><div id="dzPal">'+pal+'</div>'+
   '<div id="dzWrap"><div id="dzStage"><svg id="dzSvg" xmlns="http://www.w3.org/2000/svg"></svg></div>'+
   '<div id="dzZoom"><button type="button" id="dzIn" aria-label="Ampliar">+</button><button type="button" id="dzOut" aria-label="Reduir">−</button></div></div></div>'+
   '<div id="dzBar"><div id="dzSel" hidden><span id="dzSelNom"></span>'+
   '<button type="button" class="dzB" id="dzRot">Girar 90°</button><button type="button" class="dzB" id="dzRot15">Girar 15°</button>'+
   '<span id="dzCols" role="group" aria-label="Color">'+COLORS.map(function(c){return '<button type="button" class="dzC" data-col="'+c[0]+'" title="'+c[1]+'" aria-label="'+c[1]+'" style="background:'+c[0]+'"></button>'}).join('')+
   '<label class="dzC dzCIn" title="Un altre color"><input type="color" id="dzColIn" aria-label="Un altre color"></label></span>'+
   '<button type="button" class="dzB" id="dzDup">Duplicar</button><button type="button" class="dzB" id="dzDel">Eliminar</button></div>'+
   '<div id="dzGomaOpts" hidden><span>Goma</span>'+
   '<button type="button" class="dzB" data-gw="0.15">Petita</button><button type="button" class="dzB" data-gw="0.35" aria-pressed="true">Mitjana</button><button type="button" class="dzB" data-gw="0.7">Gran</button>'+
   '</div>'+
   '<div class="dzSp"></div><button type="button" class="dzB" id="dzGoma" aria-pressed="false">Goma</button><button type="button" class="dzB" id="dzUndo" disabled>Desfer</button><button type="button" class="dzB" id="dzClear">Començar de nou</button>'+
   '<button type="button" class="dzB" id="dzPng">Descarregar imatge</button><button type="button" class="dzB dzOk" id="dzEnv">Enviar la proposta a FAB</button></div></div>');
  $('dzPal').addEventListener('click',function(e){var b=e.target.closest('[data-add]');if(b){setGoma(false);add(b.getAttribute('data-add'))}});
  $('dzGoma').addEventListener('click',function(){setGoma(!goma)});
  $('dzGomaOpts').addEventListener('click',function(e){var b=e.target.closest('[data-gw]');if(!b)return;gomaW=+b.getAttribute('data-gw');
    $('dzGomaOpts').querySelectorAll('[data-gw]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});cursor()});
  $('dzClose').addEventListener('click',close);
  $('dzIn').addEventListener('click',function(){setZoom(zoom*1.3)});
  $('dzOut').addEventListener('click',function(){setZoom(zoom/1.3)});
  $('dzRot').addEventListener('click',function(){rot(90)});
  $('dzRot15').addEventListener('click',function(){rot(15)});
  $('dzDup').addEventListener('click',function(){if(sel<0)return;snap();var o=JSON.parse(JSON.stringify(items[sel]));o.x+=0.3;o.y+=0.3;items.push(o);sel=items.length-1;render();save()});
  $('dzDel').addEventListener('click',del);
  $('dzCols').addEventListener('click',function(e){var b=e.target.closest('[data-col]');if(b)setColor(b.getAttribute('data-col'))});
  $('dzColIn').addEventListener('input',function(){setColor(this.value,true)});
  $('dzColIn').addEventListener('change',function(){colSnap=false;save()});
  $('dzUndo').addEventListener('click',function(){if(!hist.length)return;items=JSON.parse(hist.pop());sel=-1;render();save();$('dzUndo').disabled=!hist.length});
  $('dzClear').addEventListener('click',function(){if(!items.length)return;snap();items=[];sel=-1;render();save()});
  $('dzPng').addEventListener('click',png);
  $('dzEnv').addEventListener('click',sendForm);
  document.addEventListener('keydown',function(e){
    if($('dz').hidden)return;
    if(e.key==='Escape'){if($('dzSend'))$('dzSend').remove();else close();e.stopImmediatePropagation()}
    if((e.key==='Delete'||e.key==='Backspace')&&sel>=0&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();del()}
  },true);
  var svg=$('dzSvg');
  svg.addEventListener('pointerdown',down);
  svg.addEventListener('pointermove',move);
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  window.addEventListener('resize',function(){if(!$('dz').hidden){calcFit();render()}});
}
function setGoma(on){goma=on;$('dzGoma').setAttribute('aria-pressed',on);$('dzGomaOpts').hidden=!on;
  $('dzSvg').classList.toggle('dzPaint',on);if(on)sel=-1;render()}
function cursor(p){var c=$('dzCur');if(!c)return;if(p){c.setAttribute('cx',p.x);c.setAttribute('cy',p.y)}c.setAttribute('r',gomaW/2)}
function calcFit(){var s=$('dzStage');var m=window.innerWidth<=760?16:32;fit=Math.max(10,Math.min((s.clientWidth-m)/W,(s.clientHeight-m)/H))}
function setZoom(z){zoom=Math.max(0.6,Math.min(5,z));render()}
function pt(e){var s=$('dzSvg'),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse())}
function tr(o){return 'translate('+o.x+' '+o.y+') rotate('+o.r+')'}
function inner(o,i){
  var k=14/pxm();
  return '<g class="dzShape" fill="'+(o.f||'#FFFFFF')+'" fill-opacity=".95" stroke="'+NAVY+'" stroke-width="1.4">'+shape(o.t,o.w,o.h,o).replace(/<(rect|path|circle|ellipse)/g,'<$1 vector-effect="non-scaling-stroke"')+'</g>'+
   (i===sel?'<rect x="'+(-o.w/2-k*.3)+'" y="'+(-o.h/2-k*.3)+'" width="'+(o.w+k*.6)+'" height="'+(o.h+k*.6)+'" fill="none" stroke="'+ORANGE+'" stroke-width="2" stroke-dasharray="6 4" vector-effect="non-scaling-stroke"/>'+
   '<circle class="dzH" data-h="'+i+'" cx="'+(o.w/2+k*.3)+'" cy="'+(o.h/2+k*.3)+'" r="'+(k*.75)+'" fill="'+ORANGE+'" stroke="#FFFFFF" stroke-width="2" vector-effect="non-scaling-stroke"/>':'');
}
function pts(o){var q=o.p.map(function(v){return v[0].toFixed(3)+','+v[1].toFixed(3)});if(q.length===1)q.push((o.p[0][0]+0.001).toFixed(3)+','+o.p[0][1].toFixed(3));return q.join(' ')}
function markup(withSel,href){
  var s=href?'<image href="'+esc(href)+'" x="0" y="0" width="'+W+'" height="'+H+'" preserveAspectRatio="none"/>':'';
  var keep=sel;if(!withSel)sel=-1;
  items.forEach(function(o,i){if(o.t!=='goma'&&(withSel||o.t!=='tapar'))s+='<g data-i="'+i+'" transform="'+tr(o)+'">'+inner(o,i)+'</g>'});
  if(withSel&&goma)s+='<circle id="dzCur" cx="-10" cy="-10" r="'+(gomaW/2)+'" fill="none" stroke="'+NAVY+'" stroke-width="1.5" stroke-dasharray="4 3" vector-effect="non-scaling-stroke" pointer-events="none"/>';
  sel=keep;return s;
}
function render(){
  var svg=$('dzSvg');
  svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('width',Math.round(W*pxm()));svg.setAttribute('height',Math.round(H*pxm()));
  if(!$('dzImg'))svg.innerHTML='<image id="dzImg" x="0" y="0" preserveAspectRatio="none"/><g id="dzItems"></g>';
  $('dzImg').setAttribute('width',W);$('dzImg').setAttribute('height',H);
  updateBase();
  $('dzItems').innerHTML=markup(true,'');
  var o=goma?null:items[sel];$('dzSel').hidden=!o;if(o){$('dzSelNom').textContent=P[o.t].nom;$('dzCols').hidden=!!NOCOLOR[o.t];var cur=(o.f||'#FFFFFF').toUpperCase();
    $('dzCols').querySelectorAll('[data-col]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-col')===cur)});$('dzColIn').value=cur.toLowerCase()}
}
function redraw(i){var g=$('dzSvg').querySelector('[data-i="'+i+'"]');if(!g)return render();g.setAttribute('transform',tr(items[i]));
  var o=items[i],k=14/pxm(),sh=g.querySelector('.dzShape'),h=g.querySelector('.dzH'),fr=h&&h.previousSibling;
  if(drag&&drag.mode==='size'){sh.innerHTML=shape(o.t,o.w,o.h,o).replace(/<(rect|path|circle|ellipse)/g,'<$1 vector-effect="non-scaling-stroke"');
    if(h){h.setAttribute('cx',o.w/2+k*.3);h.setAttribute('cy',o.h/2+k*.3)}
    if(fr){fr.setAttribute('x',-o.w/2-k*.3);fr.setAttribute('y',-o.h/2-k*.3);fr.setAttribute('width',o.w+k*.6);fr.setAttribute('height',o.h+k*.6)}}
}
function down(e){
  if(goma){
    var q=pt(e);e.preventDefault();
    snap();items.push({t:'goma',w:gomaW,c:'#000000',p:[[q.x,q.y]]});
    // Mentre es pinta es veu la traça en taronja; en deixar anar, la zona s'esborra
    $('dzItems').insertAdjacentHTML('afterbegin','<polyline id="dzLive" points="'+pts(items[items.length-1])+'" fill="none" stroke="'+ORANGE+'" stroke-opacity=".45" stroke-width="'+gomaW+'" stroke-linecap="round" stroke-linejoin="round"/>');
    drag={mode:'paint',i:items.length-1,el:$('dzLive'),moved:true};
    try{$('dzSvg').setPointerCapture(e.pointerId)}catch(_){}
    return;
  }
  var h=e.target.closest('.dzH'),g=e.target.closest('[data-i]');
  if(!g){if(sel>=0){sel=-1;render()}return}
  var i=+g.getAttribute('data-i'),p=pt(e);
  e.preventDefault();
  if(i!==sel){sel=i;render()}
  snap();
  var o=items[i],a=o.r*Math.PI/180,c=Math.cos(a),sn=Math.sin(a);
  // En canviar la mida, la cantonada oposada queda fixa
  drag=h?{mode:'size',i:i,ax:o.x-(o.w/2*c-o.h/2*sn),ay:o.y-(o.w/2*sn+o.h/2*c)}:{mode:'move',i:i,dx:p.x-items[i].x,dy:p.y-items[i].y,moved:false};
  try{$('dzSvg').setPointerCapture(e.pointerId)}catch(_){}
}
function move(e){
  if(goma){var q=pt(e);cursor(q);
    if(drag&&drag.mode==='paint'){e.preventDefault();var o=items[drag.i],l=o.p[o.p.length-1];
      if(Math.hypot(q.x-l[0],q.y-l[1])>o.w*0.15){o.p.push([q.x,q.y]);drag.el.setAttribute('points',pts(o))}}
    return}
  if(!drag)return;e.preventDefault();
  var o=items[drag.i],p=pt(e);
  if(drag.mode==='move'){o.x=Math.max(0,Math.min(W,p.x-drag.dx));o.y=Math.max(0,Math.min(H,p.y-drag.dy));drag.moved=true}
  else{var a=o.r*Math.PI/180,c=Math.cos(a),sn=Math.sin(a),lx=p.x-drag.ax,ly=p.y-drag.ay,k=14/pxm()*.3;
    o.w=Math.max(0.1,lx*c+ly*sn-k);o.h=Math.max(0.08,-lx*sn+ly*c-k);
    o.x=drag.ax+(o.w/2*c-o.h/2*sn);o.y=drag.ay+(o.w/2*sn+o.h/2*c);drag.moved=true}
  redraw(drag.i);
}
function up(){if(!drag)return;if(drag.mode==='paint'){drag=null;render();save();return}if(!drag.moved){hist.pop();$('dzUndo').disabled=!hist.length}else{save();render()}drag=null}
function add(t){
  snap();var s=$('dzStage'),sv=$('dzSvg').getBoundingClientRect(),sr=s.getBoundingClientRect();
  var cx=(Math.max(sr.left,sv.left)+Math.min(sr.right,sv.right))/2,cy=(Math.max(sr.top,sv.top)+Math.min(sr.bottom,sv.bottom))/2;
  var p=pt({clientX:cx,clientY:cy}),n=items.length%5*0.15;
  items.push({t:t,x:Math.max(0,Math.min(W,p.x+n)),y:Math.max(0,Math.min(H,p.y+n)),w:P[t].w,h:P[t].h,r:0});
  sel=items.length-1;render();save();
}
// Color de l'element seleccionat (amb el selector lliure, tot l'arrossegament de color compta com un sol pas de «Desfer»)
var colSnap=false;
function setColor(c,live){if(sel<0)return;if(live){if(!colSnap){snap();colSnap=true}}else{snap();colSnap=false}
  items[sel].f=c.toUpperCase()==='#FFFFFF'?undefined:c.toUpperCase();render();if(!live)save()}
function rot(d){if(sel<0)return;snap();items[sel].r=(items[sel].r+d)%360;render();save()}
function del(){if(sel<0)return;snap();items.splice(sel,1);sel=-1;render();save()}

function open(item,shared){
  if(!item||!item.planol)return;
  build();it=item;hist=[];goma=false;base=null;baseSig='';if($('dzImg'))$('dzImg').removeAttribute('href');$('dzGoma').setAttribute('aria-pressed',false);$('dzGomaOpts').hidden=true;$('dzSvg').classList.remove('dzPaint');$('dzUndo').disabled=true;sel=-1;zoom=1;
  var saved=null;try{saved=JSON.parse(store('fabDisseny:'+slug(it))||'null')}catch(e){}
  items=shared||saved||[];
  $('dzTitol').textContent='Dissenyi el seu espai · '+it.titol;
  $('dz').hidden=false;document.body.style.overflow='hidden';
  gc('Disseny obert',it);
  img=new Image();img.onload=function(){loadPix();W=it.planol.ample;H=W*img.naturalHeight/img.naturalWidth;calcFit();
    // Al mòbil, el plànol s'amplia perquè ompli l'alçada i es recorre de costat
    if(window.innerWidth<=760){var sh=$('dzStage').clientHeight-16;zoom=Math.max(1,Math.min(3,sh*0.8/(H*fit)))}
    render();$('dzStage').scrollLeft=0};img.src=it.planol.img;
}
function close(){if($('dz').hidden)return;$('dz').hidden=true;var s=$('dzSend');if(s)s.remove();if(!document.getElementById('imModal')||document.getElementById('imModal').hidden)document.body.style.overflow=''}

function link(){return location.origin+'/immobles.html?disseny='+slug(it)+'.'+encode(items)}
function resum(){var c={};items.forEach(function(o){c[P[o.t].nom]=(c[P[o.t].nom]||0)+1});return Object.keys(c).map(function(k){return c[k]+' × '+k}).join(', ')||'(cap element)'}
function sendForm(){
  if(!items.length){alertMsg();return}
  sel=-1;render();
  $('dzWrap').insertAdjacentHTML('beforeend','<div id="dzSend"><form id="dzForm"><div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start"><h3>Enviar la proposta</h3><button type="button" class="dzX" id="dzSendX" aria-label="Tancar">×</button></div>'+
   '<p style="margin:0;font-size:15px;line-height:1.5;color:#3E4C70">Rebrem el seu disseny i el revisarem per dir-li si és viable i què costaria.</p>'+
   '<label>Nom i cognoms<input id="dzNom" required autocomplete="name"></label>'+
   '<label>Telèfon<input id="dzTel" type="tel" required autocomplete="tel" inputmode="tel"></label>'+
   '<label>Correu electrònic <span class="dzOpc">(opcional)</span><input id="dzMail" type="email" autocomplete="email"></label>'+
   '<label>Comentaris <span class="dzOpc">(opcional)</span><textarea id="dzCom" rows="3" style="resize:vertical"></textarea></label>'+
   '<input type="checkbox" id="dzBot" tabindex="-1" autocomplete="off" style="display:none">'+
   '<button type="submit" class="dzB dzOk" id="dzGo" style="padding:14px 20px;font-size:16px">Enviar</button><p id="dzMsg" role="status" aria-live="polite"></p></form></div>');
  $('dzSendX').addEventListener('click',function(){$('dzSend').remove()});
  $('dzNom').focus();
  $('dzForm').addEventListener('submit',function(e){
    e.preventDefault();if($('dzBot').checked)return;
    var b=$('dzGo'),m=$('dzMsg');b.disabled=true;m.style.color='#3E4C70';m.textContent='Enviant…';
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({access_key:WEB3FORMS_KEY,subject:'Proposta de distribució: '+it.titol+(it.municipi?' ('+it.municipi+')':''),from_name:'Web FAB · Dissenyi el seu espai',
        name:$('dzNom').value,phone:$('dzTel').value,email:$('dzMail').value||'(no indicat)',immoble:it.titol+(it.municipi?' ('+it.municipi+')':'')+' · '+it.preu,
        elements:resum(),veure_el_disseny:link(),message:$('dzCom').value||'(sense comentaris)'})
    }).then(function(r){return r.json()}).then(function(d){
      if(!d.success)throw new Error(d.message||'error');
      gc('Disseny enviat',it);
      $('dzForm').innerHTML='<h3>Proposta enviada</h3><p style="margin:0;font-size:15px;line-height:1.5;color:#3E4C70">Gràcies. Hem rebut el seu disseny i el trucarem aviat per comentar-lo.</p><button type="button" class="dzB dzOk" id="dzFi" style="padding:12px 20px">D\'acord</button>';
      $('dzFi').addEventListener('click',function(){$('dzSend').remove()});
    }).catch(function(){b.disabled=false;m.style.color='#B42318';
      m.innerHTML='No s\'ha pogut enviar. Truqui\'ns al <a href="tel:+34650369778">650 369 778</a> o escrigui\'ns a <a href="mailto:boris-fab@fabimmo.com">boris-fab@fabimmo.com</a>.'});
  });
}
function alertMsg(){var b=$('dzEnv'),t=b.textContent;b.textContent='Afegeixi primer algun element';b.disabled=true;setTimeout(function(){b.textContent=t;b.disabled=false},1800)}
function png(){
  var nw=img.naturalWidth,nh=img.naturalHeight,c=document.createElement('canvas');c.width=nw;c.height=nh;
  var x=c.getContext('2d');updateBase();x.drawImage(base,0,0);
  var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+nw+'" height="'+nh+'">'+markup(false,'')+'</svg>';
  var u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})),im=new Image();
  im.onload=function(){x.drawImage(im,0,0);URL.revokeObjectURL(u);c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='disseny-'+slug(it)+'.png';document.body.appendChild(a);a.click();a.remove();gc('Disseny descarregat',it)},'image/png')};
  im.src=u;
}
window.FABDisseny={open:open,slug:slug,decode:decode};
})();
