/* Standalone PDF generator: selectable vector text and embedded JPEGs. */
'use strict';
async function makeReportLegacy(r){
const enc=new TextEncoder(), chunks=[],offsets=[0],objects=[null];let pos=0;const ascii=s=>enc.encode(s),add=b=>{if(typeof b==='string')b=ascii(b);chunks.push(b);pos+=b.length},obj=x=>{objects.push(x);return objects.length-1},stream=(dict,bytes)=>({dict,bytes}),b64=d=>Uint8Array.from(atob(d.split(',')[1]),c=>c.charCodeAt(0));
const font=obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),bold=obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'),pages=obj(null),catalog=obj(`<< /Type /Catalog /Pages ${pages} 0 R >>`),pageIds=[];
const W=595.28,H=841.89,M=43,C=W-2*M,ink='0.12 0.18 0.24',muted='0.33 0.39 0.45',line='0.80 0.84 0.87',pale='0.95 0.96 0.97',teal='0.12 0.35 0.36';
function pdfText(s){return '('+String(s??'').replace(/[\r\n]/g,' ').split('').map(c=>{const specials={'’':146,'‘':145,'“':147,'”':148,'–':150,'—':151,'…':133,'€':128,'·':183};let v=specials[c]??c.charCodeAt(0);if(v>255)v=63;if(v===40||v===41||v===92)return '\\'+String.fromCharCode(v);return v<32||v>126?'\\'+v.toString(8).padStart(3,'0'):String.fromCharCode(v)}).join('')+')'}
const measure=document.createElement('canvas').getContext('2d');function wrap(s,size,width,weight=false){measure.font=`${weight?'bold ':''}${size}px Arial`;let out=[];for(let part of String(s??'').split(/\r?\n/)){let cur='';for(const word of part.split(/\s+/)){let candidate=cur?cur+' '+word:word;if(measure.measureText(candidate).width<=width){cur=candidate;continue}if(cur)out.push(cur);cur='';for(const ch of word){if(measure.measureText(cur+ch).width>width&&cur){out.push(cur);cur=''}cur+=ch}}out.push(cur)}return out}
let p=null;function start(){p={ops:[],imgs:[]}}function text(x,y,s,size=10,weight=false,color=ink){p.ops.push(`${color} rg BT /${weight?'F2':'F1'} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${(H-y).toFixed(2)} Tm ${pdfText(s)} Tj ET`)}function rect(x,y,w,h,fill,stroke){p.ops.push(`${fill?fill+' rg ':''}${stroke?stroke+' RG 0.65 w ':''}${x} ${H-y-h} ${w} ${h} re ${fill&&stroke?'B':fill?'f':'S'}`)}function rule(x,y,w=C){p.ops.push(`${line} RG 0.6 w ${x} ${H-y} m ${x+w} ${H-y} l S`)}function multiline(x,y,s,size,width,leading=13,weight=false,color=ink){let a=wrap(s,size,width,weight);a.forEach((v,i)=>text(x,y+i*leading,v,size,weight,color));return a.length*leading}
function picture(photo,x,y,w,h){const id=obj(stream(`/Type /XObject /Subtype /Image /Width ${photo.width} /Height ${photo.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,b64(photo.data)));const n='Im'+(p.imgs.length+1);p.imgs.push([n,id]);let scale=Math.min(w/photo.width,h/photo.height),iw=photo.width*scale,ih=photo.height*scale;p.ops.push(`q ${iw.toFixed(3)} 0 0 ${ih.toFixed(3)} ${(x+(w-iw)/2).toFixed(3)} ${(H-y-(h+ih)/2).toFixed(3)} cm /${n} Do Q`)}
const locale=x=>x?new Date(x).toLocaleString('ca-ES',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',timeZone:'Europe/Madrid'}):'No consta',val=x=>x===undefined||x===null||x===''?'No consta':String(x),vehicle=r.vehicle==='Vehículo eléctrico'?'Vehicle elèctric':r.vehicle;
const stateMap={'No comprobado':'No comprovat','Correcto':'Correcte','Incidencia':'Incidència','No aplicable':'No aplicable'},caChecks=['Carrosseria','Llums i intermitents','Pneumàtics (visual)','Retrovisors i vidres','Testimonis del quadre','Funcionament aparent','Interior i neteja'],photoNames=['Vista frontal','Vista posterior','Lateral esquerre','Lateral dret'],pre=r.prePhotos.map((v,i)=>v?{...v,label:photoNames[i]}:null).filter(Boolean);let pageNo=0;
function header(k,title,sub){start();pageNo++;rect(M,38,5,50,teal);text(M+15,49,k,9,true,teal);text(M+15,73,title,21,true);text(M+15,90,sub,9,false,muted);rule(M,105)}
function footer(){rule(M,797);text(M,812,`${r.id}  |  Registre d’ús del vehicle`,8,false,muted);text(W-100,812,`Pàg. ${pageNo}`,8,false,muted);const content=obj(stream('',ascii(p.ops.join('\n'))));const res=`<< /Font << /F1 ${font} 0 R /F2 ${bold} 0 R >> /XObject << ${p.imgs.map(([n,id])=>`/${n} ${id} 0 R`).join(' ')} >> >>`;pageIds.push(obj(`<< /Type /Page /Parent ${pages} 0 R /MediaBox [0 0 ${W} ${H}] /Resources ${res} /Contents ${content} 0 R >>`))}
function label(x,y,l,v,width){text(x,y,l,8,true,muted);return multiline(x,y+14,val(v),10,width,12,false,ink)}
header('INFORME DE CONTROL I TRAÇABILITAT','Registre d’ús de vehicle','Recollida, devolució i constatació de l’estat aparent');
let y=123;rect(M,y,C,76,pale);label(M+10,y+13,'REFERÈNCIA',r.id,200);label(M+260,y+13,'VEHICLE',vehicle,240);label(M+10,y+44,'MATRÍCULA',r.plate,190);label(M+260,y+44,'AGENT / IDENTIFICACIÓ',r.agent,240);y+=92;
text(M,y,'01  DADES DEL SERVEI',11,true,teal);y+=18;let h=label(M,y,'MOTIU / SERVEI',r.purpose,C);y+=Math.max(33,h+19);let col=(C-16)/2;
label(M,y,'DATA I HORA DE RECOLLIDA',locale(r.start),col);label(M+col+16,y,'DATA I HORA DE DEVOLUCIÓ',locale(r.end),col);y+=36;
const locH=Math.max(label(M,y,'LLOC DE RECOLLIDA',r.from,col),label(M+col+16,y,'LLOC DE DEVOLUCIÓ',r.to,col));y+=Math.max(34,locH+19);
const odoH=Math.max(label(M,y,'QUILOMETRATGE INICIAL / FINAL',`${val(r.odoStart)} / ${val(r.odoEnd)} km`,col),label(M+col+16,y,'COMBUSTIBLE O BATERIA (INICI / FINAL)',`${val(r.energyStart)} / ${val(r.energyEnd)}`,col));y+=Math.max(40,odoH+19);
text(M,y,'02  COMPROVACIONS VISUALS',11,true,teal);y+=11;rect(M,y,C,22,pale);text(M+8,y+15,'ELEMENT',9,true);text(M+240,y+15,'RECOLLIDA',9,true);text(M+380,y+15,'DEVOLUCIÓ',9,true);y+=22;
caChecks.forEach((c,i)=>{text(M+8,y+12,c,9);text(M+240,y+12,stateMap[r.preChecks[i]]||'No consta',9);text(M+380,y+12,stateMap[r.postChecks[i]]||'No consta',9);y+=18;rule(M,y)});y+=17;
text(M,y,'03  DANYS I OBSERVACIONS',11,true,teal);y+=15;let preText=wrap(val(r.preNotes),9,C),postText=wrap(val(r.postNotes),9,C),notesExtra=y+(preText.length+postText.length)*11+46>778;
if(notesExtra){text(M,y+10,'Les observacions completes consten a les pàgines següents.',10,false,muted)}else{text(M,y+9,'RECOLLIDA',8,true,muted);y+=22;y+=multiline(M,y,val(r.preNotes),9,C,11);y+=8;text(M,y,'DEVOLUCIÓ',8,true,muted);y+=13;multiline(M,y,val(r.postNotes),9,C,11)}footer();
if(notesExtra){let lines=[{label:'RECOLLIDA',lines:wrap(val(r.preNotes),10,C)},{label:'DEVOLUCIÓ',lines:wrap(val(r.postNotes),10,C)}];for(const group of lines){for(let i=0;i<group.lines.length;i+=43){header('CONTINUACIÓ DE L’INFORME','Danys i observacions',`${group.label}  |  ${r.id}`);group.lines.slice(i,i+43).forEach((v,j)=>text(M,133+j*15,v,10));footer()}}}
function photoBlock(photo,label,top,height){text(M,top,label,11,true);text(M,top+14,'Incorporació al registre: '+locale(photo.added),8,false,muted);rect(M,top+22,C,height,pale,line);picture(photo,M+4,top+26,C-8,height-8)}
for(let i=0;i<pre.length;i+=2){header('ANNEX FOTOGRÀFIC · RECOLLIDA','Estat en la recollida',`${vehicle}  |  ${r.id}`);photoBlock(pre[i],pre[i].label,130,282);if(pre[i+1])photoBlock(pre[i+1],pre[i+1].label,465,282);footer()}
header('ANNEX FOTOGRÀFIC · DEVOLUCIÓ','Estat en la devolució',`${vehicle}  |  ${r.id}`);photoBlock(r.postPhotos[0],photoNames[0],130,282);photoBlock(r.postPhotos[1],photoNames[1],465,282);footer();
header('ANNEX FOTOGRÀFIC · DEVOLUCIÓ','Estat en la devolució',`${vehicle}  |  ${r.id}`);photoBlock(r.postPhotos[2],photoNames[2],124,219);photoBlock(r.postPhotos[3],photoNames[3],382,219);
text(M,644,'04  DECLARACIÓ I SIGNATURA',11,true,teal);multiline(M,660,'La persona sotasignada manifesta que les dades i les fotografies reflecteixen les seves observacions de l’estat aparent del vehicle. No constitueix una inspecció tècnica.',9,C,11);multiline(M,692,'SIGNANT: '+val(r.signName),9,C,10,true);text(M,711,'Tancament: '+locale(r.closed)+' (hora del dispositiu, mostrada en hora peninsular)',8,false,muted);rect(M,721,220,58,'1 1 1',line);picture({data:r.signature,width:900,height:300},M+4,725,212,50);text(M+235,744,'Signatura manuscrita digitalitzada.',8,false,muted);text(M+235,757,'Sense segell de temps certificat.',8,false,muted);footer();
objects[pages]=`<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map(id=>`${id} 0 R`).join(' ')}] >>`;add('%PDF-1.4\n');add(new Uint8Array([37,226,227,207,211,10]));for(let i=1;i<objects.length;i++){offsets[i]=pos;add(`${i} 0 obj\n`);const o=objects[i];if(typeof o==='string')add(o);else{add(`<< ${o.dict} /Length ${o.bytes.length} >>\nstream\n`);add(o.bytes);add('\nendstream')}add('\nendobj\n')}let xref=pos;add(`xref\n0 ${objects.length}\n0000000000 65535 f \n`);for(let i=1;i<objects.length;i++)add(`${String(offsets[i]).padStart(10,'0')} 00000 n \n`);add(`trailer\n<< /Size ${objects.length} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);return new Blob(chunks,{type:'application/pdf'});
}


/* 1.2: preserve originals in the record; optimize only the PDF image copies. */
async function reportPhoto(photo){
  if(!photo) return null;
  const im=await new Promise((resolve,reject)=>{const a=new Image();a.onload=()=>resolve(a);a.onerror=()=>reject(Error('No se pudo leer una fotografía del informe.'));a.src=photo.data;});
  const c=document.createElement('canvas'), original=b=>Math.ceil(b.length*3/4);
  let best=photo;
  for(const [max,q] of [[1600,.82],[1600,.72],[1440,.68],[1280,.62],[1100,.57]]){
    const scale=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));
    c.width=Math.max(1,Math.round(im.naturalWidth*scale)); c.height=Math.max(1,Math.round(im.naturalHeight*scale));
    const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);
    const data=c.toDataURL('image/jpeg',q);
    if(data.startsWith('data:image/jpeg;base64,')&&data.length<best.data.length)best={...photo,data,width:c.width,height:c.height};
    if(original(best.data)<=550*1024)break;
  }
  c.width=c.height=1;
  return best;
}
async function makeReport(r){return r.reportVersion===2?makeReportElegant(r):makeReportLegacy(r);}
async function makeReportElegant(r){
const enc=new TextEncoder(), chunks=[],offsets=[0],objects=[null];let pos=0;const ascii=s=>enc.encode(s),add=b=>{if(typeof b==='string')b=ascii(b);chunks.push(b);pos+=b.length},obj=x=>{objects.push(x);return objects.length-1},stream=(dict,bytes)=>({dict,bytes}),b64=d=>Uint8Array.from(atob(d.split(',')[1]),c=>c.charCodeAt(0));
const font=obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),bold=obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'),pages=obj(null),catalog=obj(`<< /Type /Catalog /Pages ${pages} 0 R >>`),pageIds=[];
const W=595.28,H=841.89,M=46,C=W-2*M,ink='0.10 0.17 0.22',muted='0.32 0.40 0.43',line='0.83 0.87 0.88',pale='0.95 0.97 0.97',teal='0.10 0.32 0.34';
function pdfText(s){return '('+String(s??'').replace(/[\r\n]/g,' ').split('').map(c=>{const specials={'’':146,'‘':145,'“':147,'”':148,'–':150,'—':151,'…':133,'€':128,'·':183};let v=specials[c]??c.charCodeAt(0);if(v>255)v=63;if(v===40||v===41||v===92)return '\\'+String.fromCharCode(v);return v<32||v>126?'\\'+v.toString(8).padStart(3,'0'):String.fromCharCode(v)}).join('')+')'}
const measure=document.createElement('canvas').getContext('2d');function wrap(s,size,width,weight=false){measure.font=`${weight?'bold ':''}${size}px Arial`;let out=[];for(let part of String(s??'').split(/\r?\n/)){let cur='';for(const word of part.split(/\s+/)){let candidate=cur?cur+' '+word:word;if(measure.measureText(candidate).width<=width){cur=candidate;continue}if(cur)out.push(cur);cur='';for(const ch of word){if(measure.measureText(cur+ch).width>width&&cur){out.push(cur);cur=''}cur+=ch}}out.push(cur)}return out}
let p=null;function start(){p={ops:[],imgs:[]}}function text(x,y,s,size=10,weight=false,color=ink){p.ops.push(`${color} rg BT /${weight?'F2':'F1'} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${(H-y).toFixed(2)} Tm ${pdfText(s)} Tj ET`)}function rect(x,y,w,h,fill,stroke){p.ops.push(`${fill?fill+' rg ':''}${stroke?stroke+' RG 0.65 w ':''}${x} ${H-y-h} ${w} ${h} re ${fill&&stroke?'B':fill?'f':'S'}`)}function rule(x,y,w=C){p.ops.push(`${line} RG 0.6 w ${x} ${H-y} m ${x+w} ${H-y} l S`)}function multiline(x,y,s,size,width,leading=13,weight=false,color=ink){let a=wrap(s,size,width,weight);a.forEach((v,i)=>text(x,y+i*leading,v,size,weight,color));return a.length*leading}
function picture(photo,x,y,w,h){const id=obj(stream(`/Type /XObject /Subtype /Image /Width ${photo.width} /Height ${photo.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,b64(photo.data)));const n='Im'+(p.imgs.length+1);p.imgs.push([n,id]);let scale=Math.min(w/photo.width,h/photo.height),iw=photo.width*scale,ih=photo.height*scale;p.ops.push(`q ${iw.toFixed(3)} 0 0 ${ih.toFixed(3)} ${(x+(w-iw)/2).toFixed(3)} ${(H-y-(h+ih)/2).toFixed(3)} cm /${n} Do Q`)}

const locale=x=>x&&Number.isFinite(new Date(x).getTime())?new Date(x).toLocaleString('ca-ES',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',timeZone:'Europe/Madrid'}):'No consta';
const val=x=>x===undefined||x===null||String(x).trim()===''?'No consta':String(x).normalize('NFC');
const vehicle=r.vehicle==='Vehículo eléctrico'?'Vehicle elèctric':val(r.vehicle);
const states={'No comprobado':'No comprovat','Correcto':'Correcte','Incidencia':'Incidència','No aplicable':'No aplicable'};
const names=['Carrosseria','Llums i intermitents','Pneumàtics (visual)','Retrovisors i vidres','Testimonis del quadre','Funcionament aparent','Interior i neteja'];
const angles=['Vista frontal','Vista posterior','Lateral esquerre','Lateral dret'];
const savedPages=[];
const right=(x,y,s,size=9,b=false,color=muted)=>{measure.font=`${b?'bold ':''}${size}px Arial`;text(x-measure.measureText(String(s)).width,y,s,size,b,color)};
function header(k,title,sub){start();rect(M,36,C,3,teal);text(M,62,k,9,true,teal);text(M,100,title,27,true);text(M,120,sub,9,false,muted);rule(M,135);}
function finishPage(){savedPages.push(p);p=null;}
function section(y,n,t){text(M,y,n,10,true,teal);text(M+(n?29:0),y,t,13,true,ink);rule(M,y+9);return y+28;}
function field(x,y,l,v,w){text(x,y,l,8,true,muted);return y+16+multiline(x,y+15,val(v),11,w,14);}
function pair(y,l1,v1,l2,v2){let w=(C-24)/2;return Math.max(field(M,y,l1,v1,w),field(M+w+24,y,l2,v2,w))+12;}
function summaryCard(x,y,w,label,value){rect(x,y,w,68,pale,line);rect(x,y,3,68,teal);text(x+12,y+18,label,8,true,muted);text(x+12,y+45,value,19,true,teal);}
const delta=(r.odoStart!==''&&r.odoEnd!==''&&r.odoStart!=null&&r.odoEnd!=null&&Number.isFinite(+r.odoStart)&&Number.isFinite(+r.odoEnd)&&+r.odoEnd>=+r.odoStart)?`${(+r.odoEnd- +r.odoStart).toLocaleString('ca-ES')} km`:'No consta';
const secs=(new Date(r.end)-new Date(r.start))/1000;
const duration=r.start&&r.end&&Number.isFinite(secs)&&secs>=0?(secs<60?`${Math.floor(secs)} s`:`${Math.floor(secs/3600)} h ${String(Math.floor(secs%3600/60)).padStart(2,'0')} min`):'No consta';
header('INFORME DE CONTROL I TRAÇABILITAT','Registre d’ús de vehicle','Recollida, devolució i constatació de l’estat aparent');
text(M,159,'REFERÈNCIA DEL REGISTRE',8,true,muted);text(M,179,val(r.id),13,true);right(W-M,179,'REGISTRE FINALITZAT',9,true,teal);
let cw=(C-12)/2;summaryCard(M,197,cw,'DURADA DEL SERVEI',duration);summaryCard(M+cw+12,197,cw,'DISTÀNCIA REGISTRADA',delta);
let y=section(298,'01','Identificació del registre');
y=pair(y,'VEHICLE',vehicle,'MATRÍCULA',r.plate);
y=pair(y,'AGENT / IDENTIFICACIÓ',r.agent,'PERSONA SIGNANT',r.signName);
y=section(y+6,'02','Dades del servei');
y=field(M,y,'MOTIU / SERVEI',r.purpose,C)+12;
y=pair(y,'DATA I HORA DE RECOLLIDA',locale(r.start),'DATA I HORA DE DEVOLUCIÓ',locale(r.end));
y=pair(y,'LLOC DE RECOLLIDA',r.from,'LLOC DE DEVOLUCIÓ',r.to);
y=pair(y,'QUILOMETRATGE INICIAL',r.odoStart===''?'No consta':`${val(r.odoStart)} km`,'QUILOMETRATGE FINAL',r.odoEnd===''?'No consta':`${val(r.odoEnd)} km`);
y=pair(y,'COMBUSTIBLE / BATERIA INICIAL',r.energyStart,'COMBUSTIBLE / BATERIA FINAL',r.energyEnd);
if(y<754){rule(M,y+1);text(M,y+17,'Hores del dispositiu, expressades en hora peninsular.',8,false,muted);}
finishPage();
function status(x,y,v){let label=states[v]||'No consta',fill=pale,col=muted;if(v==='Correcto'){fill='0.90 0.96 0.93';col='0.10 0.36 0.24'}else if(v==='Incidencia'){fill='0.99 0.94 0.85';col='0.52 0.28 0.05'}rect(x,y,115,19,fill);text(x+7,y+13,label,9,true,col);}
header('CONTROL VISUAL I OBSERVACIONS','Estat del vehicle',`${vehicle}  |  ${val(r.id)}`);
y=section(160,'03','Comprovacions visuals');
rect(M,y-7,C,27,teal);text(M+10,y+10,'ELEMENT COMPROVAT',9,true,'1 1 1');text(M+247,y+10,'RECOLLIDA',9,true,'1 1 1');text(M+378,y+10,'DEVOLUCIÓ',9,true,'1 1 1');y+=20;
let newly=0;names.forEach((name,i)=>{if(i%2===0)rect(M,y,C,32,pale);text(M+10,y+20,name,10);status(M+243,y+6,r.preChecks?.[i]);status(M+374,y+6,r.postChecks?.[i]);if(r.preChecks?.[i]==='Correcto'&&r.postChecks?.[i]==='Incidencia')newly++;y+=32;rule(M,y);});
y+=19;const initial=(r.preChecks||[]).filter(v=>v==='Incidencia').length,final=(r.postChecks||[]).filter(v=>v==='Incidencia').length;
text(M,y,`Incidències marcades: ${initial} en recollida / ${final} en devolució.`,10,true,teal);y+=15;
text(M,y,`Canvis de «Correcte» a «Incidència»: ${newly}.`,9,false,muted);y+=23;
y=section(y,'04','Danys i observacions');
function noteGroup(label,content){let lines=wrap(val(content),10,C-24),part=0;while(lines.length){let available=Math.floor((773-y-42)/14);if(available<1){finishPage();header('CONTINUACIÓ · OBSERVACIONS','Danys i observacions',`${vehicle}  |  ${val(r.id)}`);y=160;available=Math.floor((773-y-42)/14);}const slice=lines.splice(0,available),h=40+slice.length*14;rect(M,y,C,h,pale,line);text(M+12,y+18,label+(part?' (continuació)':''),9,true,teal);slice.forEach((s,i)=>text(M+12,y+34+i*14,s,10));y+=h+12;part++;}}
noteGroup('RECOLLIDA',r.preNotes);noteGroup('DEVOLUCIÓ',r.postNotes);finishPage();
async function photoPage(stage,title,list){header((stage==='RECOLLIDA'?'05':'06')+' · ANNEX FOTOGRÀFIC · '+stage,title,`${vehicle}  |  ${val(r.id)}`);const count=(list||[]).filter(Boolean).length;text(M,158,`${count} de 4 fotografies incorporades al registre.`,10,false,muted);const gap=14,w=(C-gap)/2,h=285;
for(let i=0;i<4;i++){const x=M+(i%2)*(w+gap),top=176+Math.floor(i/2)*(h+14),photo=list?.[i];rect(x,top,w,h,'1 1 1',line);text(x+10,top+19,`0${i+1}  ${angles[i]}`,11,true,ink);rect(x+8,top+31,w-16,218,pale);if(photo){const optimized=await reportPhoto(photo);picture(optimized,x+8,top+31,w-16,218);text(x+10,top+263,'Incorporació al registre',8,true,muted);text(x+10,top+276,locale(photo.added),9,false,ink);}else{text(x+16,top+143,'Fotografia no incorporada',10,false,muted);}}
finishPage();}
await photoPage('RECOLLIDA','Estat en la recollida',r.prePhotos);await photoPage('DEVOLUCIÓ','Estat en la devolució',r.postPhotos);
header('TANCAMENT DEL REGISTRE','Validació i signatura',`${vehicle}  |  ${val(r.id)}`);
y=section(166,'07','Declaració');
const declaration='La persona sotasignada manifesta que les dades consignades i les imatges incorporades en aquest document reflecteixen les seves observacions de l’estat aparent del vehicle en la recollida i la devolució. Aquest document no substitueix una inspecció tècnica del vehicle.';
y+=multiline(M,y,declaration,11,C,16)+26;
y=section(y,'','Identificació i signatura');y=pair(y,'PERSONA SIGNANT',r.signName,'AGENT / IDENTIFICACIÓ',r.agent);y=field(M,y,'DATA I HORA DE TANCAMENT',locale(r.closed),C)+12;
rect(M,y,C,150,'1 1 1',line);text(M+12,y+18,'SIGNATURA MANUSCRITA DIGITALITZADA',8,true,muted);if(r.signature)picture({data:r.signature,width:900,height:300},M+15,y+25,C-30,108);else text(M+12,y+80,'No consta',10,false,muted);y+=174;
y=section(y,'','Informació documental');y=field(M,y,'REFERÈNCIA',r.id,C)+5;text(M,y,'Format de l’informe: 1.2',9,false,muted);y+=15;text(M,y,'Sense segell de temps certificat ni signatura electrònica qualificada.',9,false,muted);finishPage();
for(let i=0;i<savedPages.length;i++){p=savedPages[i];rule(M,795);text(M,812,val(r.id),8,false,muted);const center='Registre d’ús de vehicle';measure.font='8px Arial';text((W-measure.measureText(center).width)/2,812,center,8,false,muted);right(W-M,812,`Pàg. ${i+1} de ${savedPages.length}`,8,false,muted);const content=obj(stream('',ascii(p.ops.join('\n'))));const res=`<< /Font << /F1 ${font} 0 R /F2 ${bold} 0 R >> /XObject << ${p.imgs.map(([n,id])=>`/${n} ${id} 0 R`).join(' ')} >> >>`;pageIds.push(obj(`<< /Type /Page /Parent ${pages} 0 R /MediaBox [0 0 ${W} ${H}] /Resources ${res} /Contents ${content} 0 R >>`));}
objects[pages]=`<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map(id=>`${id} 0 R`).join(' ')}] >>`;add('%PDF-1.4\n');add(new Uint8Array([37,226,227,207,211,10]));for(let i=1;i<objects.length;i++){offsets[i]=pos;add(`${i} 0 obj\n`);const o=objects[i];if(typeof o==='string')add(o);else{add(`<< ${o.dict} /Length ${o.bytes.length} >>\nstream\n`);add(o.bytes);add('\nendstream')}add('\nendobj\n')}let xref=pos;add(`xref\n0 ${objects.length}\n0000000000 65535 f \n`);for(let i=1;i<objects.length;i++)add(`${String(offsets[i]).padStart(10,'0')} 00000 n \n`);add(`trailer\n<< /Size ${objects.length} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);return new Blob(chunks,{type:'application/pdf'});
}
