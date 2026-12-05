const paper='#F7E7C8';
const panel='#FCF0D8';
const olive='#204740';
const ink='#2E2A21';
const muted='#65523B';
const rule='#B58C47';
const edge='#CCAE74';
const pdfAttributes=['FOR','DES','CON','INT','SAB','CAR'];
const pdfSign=value=>(value>=0?'+':'')+value;

const portraitFaceHeights={
 dwarf:.24,dragonborn:.15,elf:.14,gnome:.24,halfling:.24,
 human:.16,halfElf:.17,halfOrc:.16,tiefling:.16
};

export function faceCrop(kind,origin,family,gender){
 if(kind==='race')return [.50,portraitFaceHeights[family]??.19,.30];
 if(kind==='origin'){
  if(origin==='woodElf')return gender==='feminino'?[.79,.13,.28]:[.21,.14,.29];
  const x=gender==='feminino'?.76:.24;
  const height=({humanVariant:.15,forestGnome:.46,gnome:.41,halfling:.34,stoutHalfling:.44,
   halfElf:.25,halfOrc:.25,tiefling:.23,drow:.22})[origin]??.23;
  return [x,height,.32];
 }
 if(kind==='patron')return [.29,.29,.45];
 if(kind==='class-square')return [.49,.27,.38];
 if(kind==='class')return [.26,.31,.40];
 return [.50,.46,.76];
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

export async function loadPdfPortrait(source){
 const uploaded=source instanceof Blob;
 let url=uploaded?URL.createObjectURL(source):source;
 try{
  if(!uploaded&&location.protocol==='file:')url=await cachedPdfPortrait(source);
  const img=new Image();
  if(!uploaded)img.fetchPriority='low';
  img.src=url;
  const timer=setTimeout(()=>img.removeAttribute('src'),15000);
  try{await img.decode();}finally{clearTimeout(timer);}
  return img;
 }finally{
  if(uploaded)URL.revokeObjectURL(url);
 }
}

export function framePdfPortrait(img,[centerX,centerY,range],resolution=1140){
 const canvas=document.createElement('canvas');
 canvas.width=resolution;
 canvas.height=Math.round(resolution/1.14);
 const ratio=canvas.width/canvas.height;
 const height=Math.min(img.naturalHeight,img.naturalWidth/ratio)*range;
 const width=height*ratio;
 const x=Math.max(0,Math.min(img.naturalWidth-width,img.naturalWidth*centerX-width/2));
 const y=Math.max(0,Math.min(img.naturalHeight-height,img.naturalHeight*centerY-height/2));
 const context=canvas.getContext('2d');
 context.fillStyle=paper;
 context.fillRect(0,0,canvas.width,canvas.height);
 context.drawImage(img,x,y,width,height,0,0,canvas.width,canvas.height);
 return {canvas,data:canvas.toDataURL('image/jpeg',.9),ratio};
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

export function writeCharacterPdf(pdf, {sheet,classId,subclassId,origin,story,portrait,sections,metadata,code}){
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
  pdf.setFillColor('#132D2B');
  pdf.rect(0,0,width,height,'F');
  pdf.setDrawColor(rule);
  pdf.setLineWidth(.65);
  pdf.rect(4,4,width-8,height-8);
  pdf.setDrawColor(edge);
  pdf.setLineWidth(.18);
  pdf.rect(5.3,5.3,width-10.6,height-10.6);
 }
 function header(){
  backdrop();
  const titleLines=wrap(title,inner-15,27,'bold');
  const subtitleLines=wrap(subtitle,inner-8,11,'bold');
  const plaqueHeight=29+9*(titleLines.length-1)+4.5*(subtitleLines.length-1);
  rectangle(left,8,inner,plaqueHeight);
  style(8,'bold',muted);
  pdf.text('FICHA DE PERSONAGEM  /  D&D 5e (2014)',width/2,14,{align:'center'});
  style(27,'bold',olive);
  titleLines.forEach((line,i)=>pdf.text(line,width/2,24+i*9,{align:'center'}));
  let y=24+9*(titleLines.length-1);
  style(11,'bold',muted);
  subtitleLines.forEach(line=>{y+=4.5;pdf.text(line,width/2,y+3,{align:'center'});});
  return 12+plaqueHeight;
 }
 function continuation(){
  backdrop();
  rectangle(left,8,inner,15);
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
  const stats=[['CA',sheet.armorClass],['PV',sheet.hp],['INICIATIVA',pdfSign(sheet.initiative)]];
  rectangle(x,y,w,19);
  stats.forEach(([label,value],i)=>{
   const center=x+w*(i+.5)/3;
   style(7.2,'bold',muted);
   pdf.text(label,center,y+5,{align:'center'});
   style(15,'bold',olive);
   pdf.text(String(value),center,y+13,{align:'center'});
   if(i){pdf.setDrawColor(edge);pdf.line(x+w*i/3,y+3,x+w*i/3,y+16);}
  });
  return y+23;
 }
 function abilityBadges(x,y,w){
  pdfAttributes.forEach((label,i)=>{
   const center=x+w*(i+.5)/6;
   pdf.setDrawColor(rule);pdf.setLineWidth(.55);pdf.setFillColor(paper);
   pdf.circle(center,y,7.8,'FD');
   pdf.setDrawColor(edge);pdf.setLineWidth(.18);pdf.circle(center,y,6.8);
   style(13,'bold',olive);
   pdf.text(String(sheet.attributes[i]),center,y+.4,{align:'center'});
   style(8);
   pdf.text(pdfSign(sheet.modifiers[i]),center,y+4,{align:'center'});
   pdf.setFillColor(olive);
   pdf.rect(center-6.5,y+6.2,13,4.1,'F');
   style(7,'bold',paper);
   pdf.text(label,center,y+9.2,{align:'center'});
  });
 }
 function heroPanel(x,y,w){
  const iw=w-4;
  const ih=iw/1.14;
  rectangle(x,y,w,ih+12,olive);
  if(portrait)pdf.addImage(portrait.data,'JPEG',x+2,y+10,iw,ih);
  abilityBadges(x+3,y+10,w-6);
  return y+ih+16;
 }
 function skillsPanel(x,y,w){
  const skills=Object.entries(sheet.skills);
  const h=21+skills.length*4.3;
  rectangle(x,y,w,h);
  pdf.setFillColor(olive);
  pdf.rect(x+2,y+2,w-4,5,'F');
  style(8.6,'bold',paper);
  pdf.text('PERÍCIAS',x+w/2,y+5.5,{align:'center'});
  skills.forEach(([name,value],index)=>{
   const baseline=y+11+index*4.3;
   pdf.setDrawColor(edge);pdf.setLineWidth(.15);
   pdf.line(x+3,baseline+1.1,x+w-3,baseline+1.1);
   style(8.3,sheet.proficient.includes(name)?'bold':'normal');
   pdf.text(name,x+3,baseline);
   style(8.3,'bold',olive);
   pdf.text(pdfSign(value),x+w-3,baseline,{align:'right'});
  });
  style(8,'bold',muted);
  pdf.text('Percepção passiva '+sheet.passivePerception+' · '+sheet.speedFeet+' pés',x+3,y+h-4);
  return y+h+4;
 }

 pdf.setProperties({title:'Ficha Rápida 5e',subject:'Ficha de personagem de D&D 5e',...(metadata?{keywords:metadata}:{})});
 const top=header();
 const leftWidth=62,centerWidth=64,rightWidth=inner-leftWidth-centerWidth-2*gap;
 const center=left+leftWidth+gap,right=center+centerWidth+gap;
 const heroBottom=heroPanel(center,top,inner-leftWidth-gap);
 const skillsBottom=skillsPanel(left,coreStats(left,top,leftWidth),leftWidth);
 const infoTop=Math.max(heroBottom,skillsBottom);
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
 const infoNames=new Set(['Gênero','Subclasse planejada','Talento','Talento do nível 4','Salvaguardas','Especializações','Idiomas','Resistência dracônica','Truque racial']);
 const represented=new Set(['Combate','Progressão','Atributos','Ataque','Kit de combate','Traços','Sopro','Perícias treinadas','Percepção passiva']);
 const other=sections.filter(([label])=>!infoNames.has(label)&&!represented.has(label)&&!/^Nível \d$/.test(label));
 const centerPanels=[
  ['Informações',[
   ['Proficiência e experiência',pdfSign(sheet.proficiency)+' · '+sheet.hitDice+' dados de vida · '+sheet.xp.toLocaleString('pt-BR')+' XP'],
   ...sections.filter(([label])=>infoNames.has(label))
  ]],
  ['Traços',sheet.traits.map(value=>['',value])]
 ];
 const rightPanels=[...combatPanels(sheet,classId,subclassId),['Magias e outros recursos',other],['Recursos por nível',levels]];
 let overflow=[
  ...drawColumn(leftPanels,left,infoTop,leftWidth),
  ...drawColumn(centerPanels,center,infoTop,centerWidth),
  ...drawColumn(rightPanels,right,infoTop,rightWidth)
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
  style(8,'normal',paper);
  pdf.text(page+' / '+pageCount,width/2,height-8,{align:'center'});
  if(code)pdf.text(code,left,height-8);
 }
 return pdf;
}
