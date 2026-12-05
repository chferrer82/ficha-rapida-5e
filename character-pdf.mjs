const paper='#F7EEDB';
const panel='#FBF5E9';
const olive='#424A2C';
const ink='#2E2A21';
const muted='#655840';
const rule='#A38C65';
const edge='#D0BE9A';
const pdfAttributes=['FOR','DES','CON','INT','SAB','CAR'];
const pdfSign=value=>(value>=0?'+':'')+value;

// Left and right bounds of the full figure, with room for outstretched limbs.
const originPortraitBounds={
 'dragonborn-azul':[[.07,.86],[.025,.98]],
 'dragonborn-branco':[[.09,.94],[.08,.91]],
 'dragonborn-bronze':[[.10,.84],[.015,.99]],
 'dragonborn-cobre':[[.11,.92],[.03,.94]],
 'dragonborn-latao':[[.08,.95],[.09,.99]],
 'dragonborn-negro':[[.035,.97],[.025,.97]],
 'dragonborn-ouro':[[.09,.91],[.09,.90]],
 'dragonborn-prata':[[.03,.92],[.06,.94]],
 'dragonborn-verde':[[.01,.99],[.01,.99]],
 'dragonborn-vermelho':[[.01,.99],[.025,.98]],
 drow:[[.05,.95],[.04,.97]]
};
const ancestryPortraitBounds={
 dwarf:[[.18,.81],[.13,.87]],
 dragonborn:[[.20,.78],[.17,.83]],
 elf:[[.23,.75],[.22,.77]],
 gnome:[[.18,.83],[.18,.82]],
 halfling:[[.20,.80],[.20,.79]],
 human:[[.18,.82],[.20,.82]],
 halfElf:[[.20,.78],[.21,.78]],
 halfOrc:[[.19,.79],[.13,.89]],
 tiefling:[[.06,.80],[.07,.81]]
};

export function fullFigurePortrait(origin,family,gender){
 const index=gender==='feminino'?0:1;
 const bounds=originPortraitBounds[origin]?.[index];
 if(bounds)return {source:'./assets/portraits/classes/'+origin+'/monk-'+gender+'.webp',bounds};
 if(origin==='woodElf')return {source:'./assets/portraits/subraces/elfo-da-floresta.webp',bounds:index===0?[.50,1]:[0,.50]};
 return {bounds:ancestryPortraitBounds[family]?.[index]};
}

// Local HTML can display file:// art, but browsers forbid reading its pixels.
// The Windows bundle supplies the same art in a local script for PDF rendering.
function cachedPdfPortrait(source){
 const directory=document.querySelector('meta[name="pdf-portrait-cache"]')?.content;
 if(!directory)return Promise.reject(new Error('Retrato indisponível.'));
 const key=source.replace(/^\.\//,'');
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src=new URL(key+'.js',directory);
  script.onload=()=>{
   const data=globalThis.fichaPdfPortraits?.[key];
   if(data)delete globalThis.fichaPdfPortraits[key];
   script.remove();
   if(data)resolve(data);
   else reject(new Error('Retrato indisponível.'));
  };
  script.onerror=()=>{script.remove();reject(new Error('Retrato indisponível.'));};
  document.head.append(script);
 });
}

export async function preparePdfPortrait(source, bounds=[0,1]){
 const uploaded=source instanceof Blob;
 let url=uploaded?URL.createObjectURL(source):source;
 try{
  if(!uploaded&&location.protocol==='file:')url=await cachedPdfPortrait(source);
  const img=new Image();
  if(!uploaded)img.fetchPriority='low';
  img.src=url;
  const timer=setTimeout(()=>img.removeAttribute('src'),15000);
  try{await img.decode();}finally{clearTimeout(timer);}
  const sourceX=Math.floor(img.naturalWidth*bounds[0]);
  const sourceWidth=Math.ceil(img.naturalWidth*bounds[1])-sourceX;
  const sourceHeight=img.naturalHeight;
  const canvas=document.createElement('canvas');
  canvas.width=660;
  canvas.height=1200;
  const context=canvas.getContext('2d');
  context.fillStyle=paper;
  context.fillRect(0,0,canvas.width,canvas.height);
  const contain=Math.min(canvas.width/sourceWidth,canvas.height/sourceHeight);
  const w=sourceWidth*contain,h=sourceHeight*contain;
  const x=(canvas.width-w)/2,y=(canvas.height-h)/2;
  // Extend only the outer edges to fill the vertical frame. The figure keeps its original proportions.
  function extend(sx,sy,sw,sh,dx,dy,dw,dh,side){
   const horizontal=side==='left'||side==='right';
   context.save();
   context.translate(dx+(horizontal?dw:0),dy+(horizontal?0:dh));
   context.scale(horizontal?-1:1,horizontal?1:-1);
   context.drawImage(img,sx,sy,sw,sh,0,0,dw,dh);
   context.restore();
   const gradient=horizontal
    ?context.createLinearGradient(dx+(side==='right'?dw:0),dy,dx+(side==='right'?0:dw),dy)
    :context.createLinearGradient(dx,dy+(side==='bottom'?dh:0),dx,dy+(side==='bottom'?0:dh));
   gradient.addColorStop(0,'rgba(247,238,219,0.72)');
   gradient.addColorStop(1,'rgba(247,238,219,0)');
   context.fillStyle=gradient;
   context.fillRect(dx,dy,dw,dh);
  }
  if(y>=1){
   const strip=Math.max(1,Math.round(sourceHeight*.035));
   extend(sourceX,0,sourceWidth,strip,0,0,canvas.width,y,'top');
   extend(sourceX,sourceHeight-strip,sourceWidth,strip,0,y+h,canvas.width,y,'bottom');
  }else if(x>=1){
   const strip=Math.max(1,Math.round(sourceWidth*.035));
   extend(sourceX,0,strip,sourceHeight,0,0,x,canvas.height,'left');
   extend(sourceX+sourceWidth-strip,0,strip,sourceHeight,x+w,0,x,canvas.height,'right');
  }
  context.drawImage(img,sourceX,0,sourceWidth,sourceHeight,x,y,w,h);
  return {data:canvas.toDataURL('image/jpeg',.86),ratio:canvas.width/canvas.height};
 }finally{
  if(uploaded)URL.revokeObjectURL(url);
 }
}

function combatPanels(sheet,classId,subclassId){
 const {level}=sheet;
 const action=[
  [sheet.weapon,'Ataque '+pdfSign(sheet.attackBonus)+' · Dano '+sheet.damageDie+' '+pdfSign(sheet.damageBonus)
   +(sheet.criticalRange===19?' · Crítico em 19–20':'')],
 ];
 const bonus=[],reaction=[];
 if(sheet.attacksPerAction>1)action.push(['Ataque Extra','Faça '+sheet.attacksPerAction+' ataques ao usar a ação Atacar.']);
 if(sheet.ancestry){
  const a=sheet.ancestry;
  action.push(['Sopro dracônico',a.dice+' · '+a.damage+' · '+a.area+' · '+a.save+' CD '+a.dc]);
 }
 if(classId==='paladin')action.push(['Cura pelas Mãos','Toque uma criatura para restaurar PV da reserva de '+level*5+'.']);
 if(classId==='druid'&&level>=2&&subclassId!=='moon')action.push(['Forma Selvagem','Assuma a forma de uma fera que já viu, respeitando os limites do seu nível.']);
 if(classId==='barbarian')bonus.push(['Fúria','Entre em Fúria. '+(level>=3?3:2)+' usos por descanso longo.']);
 if(classId==='bard')bonus.push(['Inspiração de Bardo','Conceda um d'+(level>=5?8:6)+' a um aliado que possa ouvir você.']);
 if(classId==='druid'&&subclassId==='moon'&&level>=2)bonus.push(['Forma Selvagem de Combate','Assuma a forma de uma fera. Enquanto transformado, pode gastar espaço de magia para recuperar PV em outra ação bônus.']);
 if(classId==='fighter')bonus.push(['Retomar o Fôlego','Recupere 1d10 + '+level+' PV. Um uso por descanso curto ou longo.']);
 if(classId==='monk'){
  bonus.push(['Artes Marciais','Após atacar com arma de monge ou golpe desarmado, faça um golpe desarmado se cumprir as condições da classe.']);
  if(level>=2)bonus.push(['Rajada de Golpes','Após a ação Atacar, gaste 1 ponto de ki para desferir dois golpes desarmados.']);
  if(level>=3)reaction.push(['Defletir Projéteis','Reduza o dano de um ataque com arma à distância em 1d10 + '+(level+sheet.modifiers[1])+'.']);
  if(level>=4)reaction.push(['Queda Lenta','Reduza o dano de uma queda em até '+level*5+'.']);
 }
 if(classId==='rogue'&&level>=2)bonus.push(['Ação Ardilosa','Dispare, desengaje ou esconda-se.']);
 if(classId==='rogue'&&level>=5)reaction.push(['Esquiva Sobrenatural','Reduza à metade o dano de um ataque que acertou você, se puder ver o atacante.']);
 if(classId==='warlock'&&subclassId==='celestial')bonus.push(['Luz Curativa','Use a reserva de '+(level+1)+'d6 para curar uma criatura visível.']);
 if(classId==='cleric'&&subclassId==='light')reaction.push(['Clarão Protetor','Imponha desvantagem a um ataque de uma criatura visível que possa ser cegada pelo clarão.']);
 if(classId==='wizard'&&subclassId==='war-magic'&&level>=2)reaction.push(['Deflexão Arcana','Ganhe +2 de CA contra o ataque que acertou ou +4 na salvaguarda que falhou.']);
 if(sheet.fightingStyle==='Proteção'&&sheet.equipment.includes('Escudo'))reaction.push(['Proteção','Use o escudo para impor desvantagem ao ataque de uma criatura visível contra outro alvo adjacente a você.']);
 return [['Ações',action],['Ações bônus',bonus],['Reações',reaction]].filter(([,items])=>items.length);
}

export function writeCharacterPdf(pdf, {sheet,classId,subclassId,origin,story,portrait,sections}){
 const width=pdf.internal.pageSize.getWidth();
 const height=pdf.internal.pageSize.getHeight();
 const left=8,gap=4,bottom=height-13;
 const inner=width-2*left;
 const title=sheet.name||'Personagem';
 const subtitle=[origin,sheet.class,sheet.subclass,'Nível '+sheet.level].filter(Boolean).join(' · ');

 function style(size, font='normal', color=ink){
  pdf.setFont('times',font);
  pdf.setFontSize(size);
  pdf.setTextColor(color);
 }
 function wrap(value,width,size,font='normal'){
  style(size,font);
  return pdf.splitTextToSize(value.normalize('NFC'),width);
 }
 function rectangle(x,y,w,h,fill=panel){
  pdf.setFillColor(fill);
  pdf.setDrawColor(edge);
  pdf.setLineWidth(.25);
  pdf.rect(x,y,w,h,'FD');
 }
 function backdrop(){
  pdf.setFillColor(paper);
  pdf.rect(0,0,width,height,'F');
  pdf.setDrawColor(rule);
  pdf.setLineWidth(.35);
  pdf.rect(4,4,width-8,height-8);
  pdf.setDrawColor(edge);
  pdf.setLineWidth(.18);
  pdf.rect(5,5,width-10,height-10);
 }
 function header(){
  backdrop();
  style(8,'bold',muted);
  pdf.text('FICHA DE PERSONAGEM  /  D&D 5e (2014)',width/2,12,{align:'center'});
  const titleLines=wrap(title,inner-12,27,'bold');
  style(27,'bold',olive);
  titleLines.forEach((line,i)=>pdf.text(line,width/2,23+i*9,{align:'center'}));
  let y=23+9*(titleLines.length-1);
  const subtitleLines=wrap(subtitle,inner-8,11,'bold');
  style(11,'bold',muted);
  subtitleLines.forEach(line=>{y+=4.5;pdf.text(line,width/2,y+3,{align:'center'});});
  y+=8;
  pdf.setDrawColor(rule);
  pdf.line(left,y,width-left,y);
  pdf.setFillColor(olive);
  pdf.triangle(width/2-1.4,y,width/2,y-1.4,width/2+1.4,y,'F');
  pdf.triangle(width/2-1.4,y,width/2,y+1.4,width/2+1.4,y,'F');
  return y+5;
 }
 function continuation(){
  backdrop();
  style(13,'bold',olive);
  const [label]=wrap(title,inner-6,13,'bold');
  style(13,'bold',olive);
  pdf.text(label,left,14);
  style(8.5,'normal',muted);
  pdf.text('Nível '+sheet.level+' · '+sheet.class,width-left,20,{align:'right'});
  pdf.setDrawColor(rule);
  pdf.line(left,23,width-left,23);
  return 28;
 }

 function drawColumn(panels,x,y,w){
  for(const [i,[heading,rows]] of panels.entries()){
   if(!rows.length)continue;
   const measured=rows.map(([label,value])=>({
    label:label?wrap(label,w-6,9.3,'bold'):[],
    body:wrap(value,w-6,9.4)
   }));
   let count=0,used=0;
   for(const row of measured){
    const h=row.label.length*3.6+row.body.length*3.6+2;
    if(y+12+used+h>bottom)break;
    used+=h;
    count++;
   }
   if(!count)return panels.slice(i);
   rectangle(x,y,w,11+used);
   pdf.setFillColor(olive);
   pdf.rect(x+2,y+2,w-4,5,'F');
   style(8.6,'bold','#FFFAED');
   pdf.text(heading.toUpperCase(),x+w/2,y+5.5,{align:'center'});
   let baseline=y+11.2;
   measured.slice(0,count).forEach((row,index)=>{
    style(9.3,'bold',olive);
    for(const line of row.label){pdf.text(line,x+3,baseline);baseline+=3.6;}
    style(9.4);
    for(const line of row.body){pdf.text(line,x+3,baseline);baseline+=3.6;}
    baseline+=2;
    if(index<count-1){
     pdf.setDrawColor(edge);
     pdf.line(x+3,baseline-3.5,x+w-3,baseline-3.5);
    }
   });
   if(count<rows.length)return [[heading,rows.slice(count)],...panels.slice(i+1)];
   y+=14+used;
  }
  return [];
 }
 function coreStats(x,y,w){
  const stats=[['CA',sheet.armorClass],['PONTOS DE VIDA',sheet.hp],['DESLOCAMENTO',sheet.speedFeet+' pés']];
  rectangle(x,y,w,19);
  stats.forEach(([label,value],i)=>{
   const center=x+w*(i+.5)/3;
   style(7.2,'bold',muted);
   pdf.text(label,center,y+5,{align:'center'});
   style(15,'bold',olive);
   pdf.text(String(value),center,y+13,{align:'center'});
   if(i){pdf.setDrawColor(edge);pdf.line(x+w*i/3,y+3,x+w*i/3,y+16);}
  });
  y+=23;
  rectangle(x,y,w,21);
  pdfAttributes.forEach((label,i)=>{
   const center=x+w*(i+.5)/6;
   style(7.4,'bold',muted);
   pdf.text(label,center,y+5,{align:'center'});
   style(13,'bold',olive);
   pdf.text(String(sheet.attributes[i]),center,y+12,{align:'center'});
   style(8.5);
   pdf.text(pdfSign(sheet.modifiers[i]),center,y+17.5,{align:'center'});
   if(i){pdf.setDrawColor(edge);pdf.line(x+w*i/6,y+3,x+w*i/6,y+18);}
  });
  return y+25;
 }
 function portraitPanel(x,y,w){
  if(!portrait)return y;
  const iw=w-4;
  const ih=iw/portrait.ratio;
  rectangle(x,y,w,ih+4);
  pdf.addImage(portrait.data,'JPEG',x+(w-iw)/2,y+2,iw,ih);
  return y+ih+8;
 }

 pdf.setProperties({title:'Ficha Rápida 5e',subject:'Ficha de personagem de D&D 5e'});
 const top=header();
 const leftWidth=65,centerWidth=69,rightWidth=inner-leftWidth-centerWidth-2*gap;
 const center=left+leftWidth+gap,right=center+centerWidth+gap;
 const about=[
  ['Antecedente',sheet.background],
  ...(story?.quote?[['','“'+story.quote.replaceAll(' — ',' · ')+'”']]:[]),
  ...(story?.overview?[['',story.overview]]:[])
 ];
 const levels=sections.filter(([label])=>/^Nível \d$/.test(label));
 const leftPanels=[
  ['Sobre o personagem',about],
  ['Equipamento',sheet.equipment.map(value=>['',value])]
 ];
 const infoNames=new Set(['Gênero','Subclasse planejada','Talento','Talento do nível 4','Salvaguardas','Perícias treinadas','Percepção passiva','Especializações','Idiomas','Resistência dracônica','Truque racial']);
 const represented=new Set(['Combate','Progressão','Atributos','Ataque','Kit de combate','Traços','Sopro']);
 const other=sections.filter(([label])=>!infoNames.has(label)&&!represented.has(label)&&!/^Nível \d$/.test(label));
 const centerPanels=[
  ['Informações',[
   ['Iniciativa',pdfSign(sheet.initiative)],
   ['Proficiência e experiência',pdfSign(sheet.proficiency)+' · '+sheet.hitDice+' dados de vida · '+sheet.xp.toLocaleString('pt-BR')+' XP'],
   ...sections.filter(([label])=>infoNames.has(label))
  ]],
  ['Traços',sheet.traits.map(value=>['',value])]
 ];
 const rightPanels=[...combatPanels(sheet,classId,subclassId),['Magias e outros recursos',other],['Recursos por nível',levels]];
 let overflow=[
  ...drawColumn(leftPanels,left,portraitPanel(left,top,leftWidth),leftWidth),
  ...drawColumn(centerPanels,center,coreStats(center,top,centerWidth),centerWidth),
  ...drawColumn(rightPanels,right,top,rightWidth)
 ];
 while(overflow.length){
  pdf.addPage();
  const continuationTop=continuation();
  const col=(inner-gap)/2;
  const remaining=drawColumn(overflow,left,continuationTop,col);
  overflow=drawColumn(remaining,left+col+gap,continuationTop,col);
 }
 const pageCount=pdf.getNumberOfPages();
 for(let page=1;page<=pageCount;page++){
  pdf.setPage(page);
  style(8,'normal',muted);
  pdf.text(page+' / '+pageCount,width/2,height-8,{align:'center'});
 }
 return pdf;
}
