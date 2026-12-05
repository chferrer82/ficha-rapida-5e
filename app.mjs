import {names,standard,races,raceFamily,raceProfile,extraLanguageSlots,classes,subclassOptions,racialIncreases,suggestRacialAssignments,skills,languages,dragons,highCantrips,suggested,skillOptions,subclassSkillOptions,buildSheet,generateCharacterName,genderLabels} from './rules.mjs';
import {getClassStory,classStoryOriginId} from './class-stories.mjs';
import {getWarlockPatronStory} from './warlock-patron-stories.mjs';
import {classArtKeys} from './class-art.mjs';
import {originLore} from './origin-lore.mjs';
import {classProgression,fightingStyles,pactBoons,specialtyChoice,specialtyMagic} from './class-progression.mjs';
import {faceCrop,loadPdfPortrait,framePdfPortrait,writeCharacterPdf} from './character-pdf.mjs';
import {previewPdfDocument} from './pdf-preview.mjs';
import {identifySheet} from './sheet-code.mjs';
const get=id=>document.getElementById(id);
const optimizedGallery=Boolean(document.querySelector('meta[name="gallery-variants"]'));
const warmedPreviews=new Map();
function galleryArtUrl(original,variant){
 return optimizedGallery?original.replace('./assets/portraits/','./assets/gallery/'+variant+'/').replace(/\.[^.]+$/,'.webp'):original;
}
function loadGalleryArt(img,original,variant,failed){
 img.dataset.original=original;
 img.onerror=()=>{
  if(img.getAttribute('src')!==original)img.src=original;
  else{img.onerror=null;failed?.();}
 };
 img.src=galleryArtUrl(original,variant);
}
function warmGalleryNeighbors(dialog,art,ordered,index,urlFor){
 if(!optimizedGallery||!art||ordered.length<2||navigator.connection?.saveData)return;
 const original=art.dataset.original;
 const neighbors=[-1,1].map(step=>ordered[(index+step+ordered.length)%ordered.length]);
 const warm=()=>{
  if(!dialog.open||!art.isConnected||art.dataset.original!==original)return;
  for(const neighbor of neighbors){
   const source=urlFor(neighbor);
   if(!source)continue;
   const url=galleryArtUrl(source,'previews');
   if(warmedPreviews.has(url))continue;
   if(warmedPreviews.size>=32)warmedPreviews.delete(warmedPreviews.keys().next().value);
   const preload=new Image();
   warmedPreviews.set(url,preload);
   preload.fetchPriority='low';
   preload.onload=()=>{if(warmedPreviews.get(url)===preload)warmedPreviews.set(url,null);};
   preload.onerror=()=>{if(warmedPreviews.get(url)===preload)warmedPreviews.delete(url);};
   preload.src=url;
  }
 };
 const schedule=()=>{
  if(typeof requestIdleCallback==='function')requestIdleCallback(warm,{timeout:600});
  else setTimeout(warm,80);
 };
 if(art.complete&&art.naturalWidth)schedule();
 else art.addEventListener('load',schedule,{once:true});
}
const form=get('builder');
const levelControl=get('character-level');
const characterLevel=()=>Number(levelControl.value);
let pendingRace=null,selectedRace=null,selectedGender=null,selectedClass=null,selectedSubclass=null,subclassDone=false,bonusControls=[],racialAssignments=[];
let selectedDragon=null;
let lastGeneratedName=null;
const setOptions=(select,entries,picked)=>{select.replaceChildren();for(const [value,title] of entries)select.add(new Option(title,value,false,String(value)===String(picked)));};
const pairs=list=>list.map(v=>[v,v]);
function choice(where,title,items,picked){const l=document.createElement('label');l.append(title);const s=document.createElement('select');setOptions(s,items,picked);l.append(s);where.append(l);return s;}
const attributes=names.map((n,i)=>choice(get('attributes'),n,pairs(standard),suggested('fighter')[i]));
const advancementControls=[1,2].map(i=>choice(get('advancement-attributes'),'Ponto '+i,[['','Escolher atributo'],...names.map((n,j)=>[j,n])],''));
const attributeTotals=attributes.map(select=>{
 const o=document.createElement('small');o.className='score-detail';o.textContent='Base '+select.value+' · bônus +0';select.parentElement.append(o);return o;
});
let previousAttributes=attributes.map(x=>x.value);
let extras={},classSkills=[],racialSkills=[],subclassSkills=[],expertise=[],extraLanguages=[],sheet;
function options(reset=true){
 const race=selectedRace, cls=selectedClass, c=classes[cls];
 const box=get('choices');
 const old=extras;const oldClass=classSkills.map(x=>x.value),oldRace=racialSkills.map(x=>x.value),oldSubclass=subclassSkills.map(x=>x.value),oldExpertise=expertise.map(x=>x.value),oldLang=extraLanguages.map(x=>x.value);
 box.replaceChildren();extras={};classSkills=[];racialSkills=[];subclassSkills=[];expertise=[];extraLanguages=[];
 const keep=(items,oldValue,index)=>!reset&&items.includes(oldValue)?oldValue:items[index];
 const dest=skillOptions(race,cls);
 for(let i=0;i<c.skillCount;i++)classSkills.push(choice(box,'Perícia de classe '+(i+1),pairs(dest),keep(dest,oldClass[i],i)));
 const fixed=['Intuição','Religião',...classSkills.map(x=>x.value),...(raceFamily(race)==='elf'?['Percepção']:race==='halfOrc'?['Intimidação']:[])];
 if(race==='halfElf'||race==='humanVariant'){
  const options=skills.filter(s=>!fixed.includes(s));
  for(let i=0;i<(race==='halfElf'?2:1);i++)racialSkills.push(choice(box,'Perícia racial '+(i+1),pairs(options),keep(options,oldRace[i],i)));
 }
 if(race==='elf')extras.cantrip=choice(box,'Truque de alto elfo',pairs(highCantrips),reset?'Mãos Mágicas':old.cantrip?.value);
 const level=characterLevel();
 const styles=cls==='fighter'||level>=2?fightingStyles[cls]:null;
 if(styles)extras.fightingStyle=choice(box,'Estilo de luta',pairs(styles),keep(styles,old.fightingStyle?.value,0));
 if(cls==='warlock'&&level>=3)extras.pactBoon=choice(box,'Dádiva do pacto',pairs(pactBoons),keep(pactBoons,old.pactBoon?.value,0));
 const specialty=specialtyChoice(cls,selectedSubclass,level);
 if(specialty)extras.specialty=choice(box,specialty.label,pairs(specialty.values),keep(specialty.values,old.specialty?.value,0));
 const trained=[...fixed,...racialSkills.map(s=>s.value)];
 const subclassTraining=subclassSkillOptions(cls,selectedSubclass,level,trained);
 if(subclassTraining){
  const preserved=reset?[]:oldSubclass.filter(value=>subclassTraining.pool.includes(value));
  const picks=[...new Set([...preserved,...subclassTraining.pool])];
  for(let i=0;i<subclassTraining.count;i++)subclassSkills.push(choice(box,'Perícia da subclasse '+(i+1),pairs(subclassTraining.pool),picks[i]));
 }
 const isDraconic=cls==='sorcerer'&&selectedSubclass==='draconic';
 if(isDraconic)extras.sorceryDragon=choice(box,'Linhagem do feiticeiro',pairs(Object.keys(dragons)),!reset&&old.sorceryDragon?old.sorceryDragon.value:'Vermelho');
 if(cls==='rogue'||(cls==='bard'&&characterLevel()>=3)){
  const base=Array.from(new Set([...trained,...subclassSkills.map(s=>s.value),...(cls==='rogue'?['Ferramentas de ladrão']:[])]));
  for(let i=0;i<2;i++)expertise.push(choice(box,'Especialização '+(i+1),pairs(base),keep(base,oldExpertise[i],i+2)));
 }
 const classLanguage=isDraconic||selectedSubclass==='drakewarden'&&characterLevel()>=3?'Dracônico':cls==='sorcerer'&&selectedSubclass==='storm'?'Primordial':'';
 const lang=languages.filter(x=>!raceProfile(race).languages.includes(x)&&x!==classLanguage);
 const n=extraLanguageSlots(race);
 const kept=reset?[]:oldLang.filter(value=>lang.includes(value));
 const picks=[...new Set([...kept,...lang])];
 for(let i=0;i<n;i++)extraLanguages.push(choice(box,'Idioma adicional '+(i+1),pairs(lang),picks[i]));
}
const signed=n=>n>=0?'+'+n:String(n);
function put(where,label,value){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=label+': ';p.append(b,value);where.append(p);}
const ready=s=>Boolean(s?.racial.complete&&s.advancementComplete&&(!s.feat||s.feat.ready));
const portraitInput=get('pdf-portrait');
const portraitPicker=get('pdf-portrait-options');
const portraitCards=get('pdf-portrait-cards');
const portraitStatus=get('pdf-portrait-status');
const portraitPreview=get('pdf-portrait-preview');
const portraitControls=['pdf-crop-x','pdf-crop-y','pdf-crop-size'].map(get);
const cropSettings=()=>portraitControls.map(control=>Number(control.value)/100);
const pdfPreview=get('pdf-preview');
const pdfDownload=get('download-pdf');
let pdfPortraitKey='',portraitChoices=[],portraitImage=null,portraitRevision=0;
let portraitPending=false,creatingPdf=false,previewUrl=null,portraitFrameRequest;

function updatePdfButton(){
 get('generate-sheet').disabled=!ready(sheet)||portraitPending||!portraitImage||creatingPdf;
 get('pdf-download-status').textContent=creatingPdf?'Gerando a ficha…':'';
}
function chosenPortrait(){
 const id=portraitPicker.querySelector('input:checked')?.value;
 return portraitChoices.find(choice=>choice.id===id);
}
function originalPortrait(choice){
 choice.original??=loadPdfPortrait(choice.source).catch(error=>{choice.original=null;throw error;});
 return choice.original;
}
function showPortraitThumbnail(choice,data){
 choice.thumbnail=data;
 choice.thumbImage.src=data;
 choice.thumbImage.hidden=false;
 choice.thumbStatus.hidden=true;
}
async function loadPortraitThumbnail(choice){
 try{
  const variant=typeof choice.source==='string'&&galleryArtUrl(choice.source,choice.kind==='origin'?'tiles':'previews');
  const img=variant&&variant!==choice.source
   ?await loadPdfPortrait(variant).catch(()=>originalPortrait(choice))
   :await originalPortrait(choice);
  if(!choice.thumbnail)showPortraitThumbnail(choice,framePdfPortrait(img,choice.crop,270).data);
 }catch{
  if(!choice.thumbnail)choice.thumbStatus.textContent='Retrato indisponível';
  choice.thumbnailTask=null;
 }
}
function renderPortraitOptions(selected){
 const origin=classStoryOriginId(selectedRace,selectedDragon),family=raceFamily(selectedRace);
 portraitCards.replaceChildren(...portraitChoices.map(choice=>{
  choice.crop??=faceCrop(choice.kind,origin,family,selectedGender);
  const card=document.createElement('label');
  card.className='pdf-portrait-card';
  const radio=document.createElement('input');
  radio.type='radio';radio.name='pdf-portrait-choice';radio.value=choice.id;radio.checked=choice.id===selected;
  const frame=document.createElement('span'),caption=document.createElement('span');
  frame.className='pdf-portrait-frame';caption.className='pdf-portrait-label';caption.textContent=choice.label;
  const img=document.createElement('img'),status=document.createElement('small');
  img.alt='';img.hidden=true;status.setAttribute('aria-hidden','true');status.textContent='Carregando…';
  choice.thumbImage=img;choice.thumbStatus=status;
  frame.append(img,status);card.append(radio,frame,caption);
  if(choice.thumbnail)showPortraitThumbnail(choice,choice.thumbnail);
  else choice.thumbnailTask??=loadPortraitThumbnail(choice);
  return card;
 }));
}
function renderPortraitChoice(){
 if(!portraitImage)return;
 const choice=chosenPortrait();
 if(!choice)return;
 choice.crop=cropSettings();
 const data=framePdfPortrait(portraitImage,choice.crop,270).data;
 portraitPreview.src=data;
 portraitPreview.hidden=false;
 showPortraitThumbnail(choice,data);
}
async function showPortraitChoice(){
 const choice=chosenPortrait();
 if(!choice)return;
 const revision=++portraitRevision;
 portraitControls.forEach((control,i)=>{control.value=Math.round(choice.crop[i]*100);});
 portraitImage=null;portraitPending=true;
 portraitPreview.hidden=true;portraitPreview.removeAttribute('src');
 get('pdf-crop-controls').hidden=true;
 portraitStatus.textContent='Preparando o retrato…';
 updatePdfButton();
 try{
  const img=await originalPortrait(choice);
  if(revision!==portraitRevision)return;
  portraitImage=img;
  renderPortraitChoice();
  get('pdf-crop-controls').hidden=false;
  portraitStatus.textContent='';
 }catch{
  if(revision!==portraitRevision)return;
  if(choice.id==='upload'){
   portraitInput.value='';
   portraitChoices=portraitChoices.filter(entry=>entry.id!=='upload');
   renderPortraitOptions(portraitChoices[0]?.id);
   showPortraitChoice();
   return;
  }
  portraitStatus.textContent='Não foi possível abrir esse retrato. Escolha outra imagem.';
 }
 portraitPending=false;
 updatePdfButton();
}
function refreshPdfPortraits(){
 if(!selectedRace||!selectedClass||!selectedGender||!subclassDone)return;
 const key=[selectedRace,selectedDragon,selectedGender,selectedClass,selectedSubclass].join('/');
 if(key===pdfPortraitKey)return;
 pdfPortraitKey=key;
 const family=raceFamily(selectedRace);
 const card=originCards[family]?.find(([id,,,,dragon])=>id===selectedRace&&(!dragon||dragon===selectedDragon));
 const classStory=getClassStory(selectedRace,selectedClass,selectedDragon);
 const classSource=classPortraitUrl(selectedClass);
 const subclass=subclassOptions(selectedClass).find(option=>option.id===selectedSubclass);
 const subclassSource=subclass&&subclassArtUrl(subclass);
 const choices=[
  card&&{id:'origin',kind:'origin',label:'Retrato da origem',source:'./assets/portraits/subraces/'+card[2]+'.webp'},
  {id:'race',kind:'race',label:'Retrato da raça',source:portraitUrl(family,selectedGender,true)},
  classSource&&{id:'class',kind:classStory?.format==='square'?'class-square':'class',label:'Ilustração da classe',source:classSource},
  subclassSource&&{id:'subclass',kind:'patron',label:selectedClass==='warlock'?'Ilustração do patrono':'Ilustração da subclasse',source:subclassSource},
  portraitInput.files[0]&&{id:'upload',kind:'upload',label:'Imagem do meu aparelho',source:portraitInput.files[0]}
 ];
 portraitChoices=choices.filter(Boolean);
 renderPortraitOptions(portraitInput.files[0]?'upload':portraitChoices[0].id);
 showPortraitChoice();
}
portraitPicker.addEventListener('change',showPortraitChoice);
portraitInput.addEventListener('change',()=>{
 const file=portraitInput.files[0];
 if(!file)return;
 portraitChoices=portraitChoices.filter(entry=>entry.id!=='upload');
 portraitChoices.push({id:'upload',kind:'upload',label:'Imagem do meu aparelho',source:file});
 renderPortraitOptions('upload');
 showPortraitChoice();
});
for(const control of portraitControls)control.addEventListener('input',()=>{
 const choice=chosenPortrait();
 if(choice&&portraitImage)choice.crop=cropSettings();
 if(portraitFrameRequest)cancelAnimationFrame(portraitFrameRequest);
 portraitFrameRequest=requestAnimationFrame(renderPortraitChoice);
});

function show(){
 showSuggestion();
 const level=characterLevel();
 const useFeat=level>=4&&get('advancement-mode').value==='feat';
 const advancementFeat=useFeat?get('advancement-feat').value:'';
 get('advancement-choices').hidden=level<4;
 get('advancement-attributes').hidden=useFeat;
 get('advancement-feat-wrap').hidden=!useFeat;
 const abilityIncreases=level<4||useFeat?[]:advancementControls.filter(x=>x.value!=='').map(x=>Number(x.value));
 get('variant-human').hidden=selectedRace!=='humanVariant';
 get('feat-manual-wrap').hidden=get('feat-choice').value!=='manual';
 const pane=get('sheet');pane.replaceChildren();get('error').textContent='';
 try{
  sheet=buildSheet({name:get('name').value,raceId:selectedRace,classId:selectedClass,base:attributes.map(x=>Number(x.value)),classSkills:classSkills.map(x=>x.value),extraSkills:racialSkills.map(x=>x.value),bonusSkills:subclassSkills.map(x=>x.value),expertise:expertise.map(x=>x.value),extraLanguages:extraLanguages.map(x=>x.value),
  subclassId:selectedSubclass,level,abilityIncreases,advancementFeat,racialAssignments,variantFeat:get('feat-choice').value,variantFeatName:get('feat-name').value,dragon:selectedDragon??undefined,highCantrip:extras.cantrip?.value,sorceryDragon:extras.sorceryDragon?.value,
  fightingStyle:extras.fightingStyle?.value,pactBoon:extras.pactBoon?.value,specialtyValue:extras.specialty?.value});
  const s=sheet;
  if(selectedGender)s.gender=selectedGender;
  get('generate-name').disabled=!selectedRace||!selectedGender;
  attributeTotals.forEach((o,i)=>{
   const progression=s.abilityIncreases.filter(value=>value===i).length;
   o.textContent='Base '+s.base[i]+' + '+s.racial.bonus[i]+(progression?' + '+progression+' do nível':'')+' = '+s.attributes[i];
  });
  put(pane,s.name||'Personagem',[s.race,s.subrace,s.class,s.subclass,s.background,'Nível '+s.level].filter(Boolean).join(' · '));
  if(s.gender)put(pane,'Gênero',genderLabels[s.gender]);
  if(s.plannedSubclass)put(pane,'Subclasse planejada',s.plannedSubclass.name+' · ativa a partir do nível '+s.plannedSubclass.level);
  if(s.specialty)put(pane,s.specialty.label,s.specialty.value);
  if(s.feat?.name)put(pane,'Talento',s.feat.name+(s.feat.mode==='manual'?' (registro manual; efeitos não calculados)':''));
  if(s.advancementFeat)put(pane,'Talento do nível 4',s.advancementFeat+' (efeitos registrados à mesa)');
  put(pane,'Combate',s.hp+' PV · CA '+s.armorClass+' · Iniciativa '+signed(s.initiative)+' · '+s.speedFeet+' pés');
  put(pane,'Progressão',s.hitDice+' dados de vida · Proficiência '+signed(s.proficiency)+' · '+s.xp.toLocaleString('pt-BR')+' XP para o nível');
  put(pane,'Atributos',names.map((n,i)=>n+' '+s.attributes[i]+' ('+signed(s.modifiers[i])+')').join(' · '));
  put(pane,'Ataque',s.weapon+' '+signed(s.attackBonus)+' · '+s.damageDie+' '+signed(s.damageBonus)+(s.attacksPerAction>1?' · '+s.attacksPerAction+' ataques por ação Atacar':'')+(s.criticalRange===19?' · crítico em 19–20':''));
  put(pane,'Salvaguardas',Object.entries(s.saves).map(([n,v])=>n+' '+signed(v)+(s.saveProficiencies.includes(n)?' *':'')).join(' · '));
  put(pane,'Perícias treinadas',s.proficient.map(p=>p+' '+signed(s.skills[p])).join(' · '));
  put(pane,'Percepção passiva',String(s.passivePerception));
  if(s.expertise.length)put(pane,'Especializações',s.expertise.join(' · '));
  put(pane,'Idiomas',s.languages.join(' · '));
  put(pane,'Kit de combate',s.equipment.join(' · '));
  put(pane,'Traços',s.traits.join(' · '));
  for(const step of s.progress){
   const features=[...step.features,...s.subclassFeatures.filter(feature=>feature.level===step.level).map(feature=>feature.text)];
   if(features.length)put(pane,'Nível '+step.level,features.join(' · '));
  }
  if(s.ancestry){
   put(pane,'Sopro',s.ancestry.dragon+' · '+s.ancestry.dice+' '+s.ancestry.damage+' · '+s.ancestry.area+' · '+s.ancestry.save+' CD '+s.ancestry.dc);
   put(pane,'Resistência dracônica',s.ancestry.resistance);
  }
  if(s.racialCantrip)put(pane,'Truque racial',s.racialCantrip.name+' ('+s.racialCantrip.ability+')');
  if(s.spellcasting){
   const m=s.spellcasting;
   const slots=m.slotsByCircle.flatMap((count,i)=>count?[count+' × '+(i+1)+'º círculo']:[]).join(' · ');
   put(pane,m.pactCircle?'Magia de Pacto':'Conjuração',m.ability+' · CD '+m.saveDC+' · Ataque '+signed(m.attack)+' · '+slots);
   if(m.cantrips)put(pane,'Truques ('+m.cantrips+' disponíveis)',m.suggestedCantrips.join(' · '));
   if(m.bonusCantrips?.length)put(pane,'Truques da subclasse',m.bonusCantrips.join(' · '));
   put(pane,'Magias sugeridas ('+m.mode+')',m.suggestedSpells.join(' · '));
   if(m.suggestedPrepared.length)put(pane,'Preparo inicial sugerido',m.suggestedPrepared.join(' · '));
   if(m.domainSpells.length)put(pane,'Sempre preparadas (domínio)',m.domainSpells.join(' · '));
   if(m.specialtySpells.length)put(pane,'Sempre preparadas (subclasse)',m.specialtySpells.join(' · '));
   if(m.bonusSpells.length)put(pane,'Magias adicionais da subclasse',m.bonusSpells.join(' · '));
   if(m.expandedSpells.length)put(pane,'Opções adicionais ao aprender magias',m.expandedSpells.join(' · '));
  }
 }catch(e){sheet=null;get('error').textContent=e.message;}
 if(sheet&&!sheet.racial.complete)get('error').textContent='Distribua todos os aumentos raciais antes de gerar a ficha.';
 if(sheet?.racial.complete&&sheet.feat&&!sheet.feat.ready)get('error').textContent=sheet.feat.mode==='srd'?'Agarrador exige Força 13.':'Informe um talento para o personagem.';
 if(sheet?.racial.complete&&(!sheet.feat||sheet.feat.ready)&&!sheet.advancementComplete)get('error').textContent=useFeat?'Informe o talento do nível 4 antes de gerar a ficha.':'Distribua os dois pontos de atributo do nível 4 antes de gerar a ficha.';
 refreshPdfPortraits();
 updatePdfButton();
}
function showSuggestion(){
 const box=get('racial-suggestion');box.replaceChildren();
 if(!selectedRace||!selectedClass)return;
 const base=attributes.map(x=>Number(x.value));
 const suggestion=suggestRacialAssignments(selectedRace,selectedClass,base);
 const line=document.createElement('span');line.textContent='Sugestão para '+classes[selectedClass].name+': '+suggestion.map((v,i)=>'+'+racialIncreases(selectedRace)[i]+' '+names[v]).join(' · ');
 const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='Aplicar sugestão da classe';
 b.addEventListener('click',()=>{racialAssignments=suggestion;showBonuses();show();bonusControls[0]?.focus();});
 box.append(line,b);
}
function showBonuses(){
 const box=get('racial-destinations');box.replaceChildren();bonusControls=[];
 if(!selectedRace)return;
 const amounts=racialIncreases(selectedRace);
 amounts.forEach((n,i)=>bonusControls.push(choice(box,'Aumento '+(i+1)+': +'+n,[['','Escolher atributo'],...names.map((v,i)=>[i,v])],racialAssignments[i]??'')));
 disableUsedDestinations();
}
function disableUsedDestinations(){
 for(const select of bonusControls)for(const option of select.options)option.disabled=option.value!==''&&bonusControls.some(other=>other!==select&&other.value===option.value);
}
function recommend(){suggested(selectedClass).forEach((n,i)=>attributes[i].value=n);previousAttributes=attributes.map(x=>x.value);}
form.addEventListener('submit',e=>e.preventDefault());
form.addEventListener('input',e=>{if(['name','feat-name','advancement-feat'].includes(e.target.id))show()});
form.addEventListener('change',e=>{
 if(bonusControls.includes(e.target)){
  racialAssignments=bonusControls.map(x=>x.value===''?null:Number(x.value));disableUsedDestinations();
 }
 const idx=attributes.indexOf(e.target);
 if(idx>=0){const swapped=previousAttributes.indexOf(e.target.value);if(swapped>=0&&swapped!==idx)attributes[swapped].value=previousAttributes[idx];previousAttributes=attributes.map(x=>x.value);}
 if(classSkills.includes(e.target)||racialSkills.includes(e.target)||subclassSkills.includes(e.target)&&selectedClass==='bard'){
  const where=Array.from(get('choices').querySelectorAll('select')).indexOf(e.target);
  options(false);get('choices').querySelectorAll('select')[where]?.focus();
 }
 show();
});
get('suggest').addEventListener('click',()=>{recommend();show()});
get('generate-name').addEventListener('click',()=>{
 const input=get('name');
 if(!selectedRace||!selectedGender)return;
 input.value=generateCharacterName(selectedRace,selectedGender,input.value);
 lastGeneratedName=input.value;
 show();
});
get('generate-sheet').addEventListener('click',async()=>{
 if(get('generate-sheet').disabled)return;
 const current=sheet,classId=selectedClass,subclassId=selectedSubclass,origin=classOriginLabel();
 const story=getClassStory(selectedRace,classId,selectedDragon);
 const portrait=framePdfPortrait(portraitImage,cropSettings());
 const [, ...rows]=get('sheet').children;
 const sections=rows.map(row=>[row.firstElementChild.textContent.replace(/: $/,''),row.lastChild.textContent]);
 creatingPdf=true;
 updatePdfButton();
 try{
  const {metadata,code,filename}=await identifySheet({name:current.name,race:current.race,origin,className:current.class,level:current.level});
  const pdf=new globalThis.jspdf.jsPDF({format:'a4',compress:true});
  const preview=previewPdfDocument(pdf,portrait);
  writeCharacterPdf(preview.document,{sheet:current,classId,subclassId,origin,story,portrait,sections,metadata,code});
  previewUrl=URL.createObjectURL(pdf.output('blob'));
  pdfDownload.href=previewUrl;
  pdfDownload.download=filename;
  get('pdf-preview-pages').replaceChildren(...preview.pages);
  pdfPreview.showModal();
  get('pdf-preview-pages').scrollTop=0;
  get('error').textContent='';
 }catch{
  if(previewUrl)URL.revokeObjectURL(previewUrl);
  previewUrl=null;
  pdfDownload.removeAttribute('href');
  get('error').textContent='Não foi possível gerar a ficha. Tente novamente.';
 }finally{
  creatingPdf=false;
  updatePdfButton();
 }
});
get('pdf-preview-back').addEventListener('click',()=>pdfPreview.close());
pdfPreview.addEventListener('close',()=>{
 if(previewUrl)URL.revokeObjectURL(previewUrl);
 previewUrl=null;
 pdfDownload.removeAttribute('href');
 get('pdf-preview-pages').replaceChildren();
});

function go(step,moveFocus=true){
 if(step===4)showSubclassButtons();
 document.body.dataset.screen=step===1?'race':step===2?'subrace':'builder';
 for(let i=1;i<=5;i++)get('step-'+i).hidden=i!==step;
 for(const tab of document.querySelectorAll('[data-step]')){
  const i=Number(tab.dataset.step);
  const raceReady=Boolean(selectedRace&&raceFamily(selectedRace)===pendingRace&&(selectedRace!=='dragonborn'||selectedDragon));
  tab.disabled=i===2?!pendingRace:i===3?!raceReady:i===4?!raceReady||!selectedClass:i===5?!raceReady||!subclassDone:false;
  if(i===step)tab.setAttribute('aria-current','step');else tab.removeAttribute('aria-current');
 }
 const confirmed=selectedRace&&raceFamily(selectedRace)===pendingRace;
 const race=pendingRace?raceProfile(confirmed?selectedRace:pendingRace):null;
 const subclass=selectedSubclass?subclassOptions(selectedClass).find(option=>option.id===selectedSubclass):null;
 get('selection').textContent=[race?[race.name,confirmed?(selectedRace==='dragonborn'?selectedDragon:race.branch):null].filter(Boolean).join(' · '):null,confirmed&&selectedClass?classes[selectedClass].name:null,confirmed?subclass?.name:null].filter(Boolean).join(' / ');
 for(const b of document.querySelectorAll('[data-race]'))b.setAttribute('aria-pressed',String(b.dataset.race===pendingRace));
 for(const b of document.querySelectorAll('.origin-tile'))b.setAttribute('aria-pressed',String(b.dataset.subrace===selectedRace&&(!b.dataset.dragon||b.dataset.dragon===selectedDragon)));
 for(const b of document.querySelectorAll('[data-class]'))b.setAttribute('aria-pressed',String(b.dataset.class===selectedClass));
 if(moveFocus)get('step-'+step).querySelector('h2').focus();
}
function tile(grid,group,id,title,subtitle,select){
 const b=document.createElement('button'), text=document.createElement('span'), hint=document.createElement('small');
 b.type='button';b.className='tile';b.dataset[group]=id;text.textContent=title;hint.textContent=subtitle;
 b.append(text);if(subtitle)b.append(hint);b.addEventListener('click',()=>select(id));get(grid).append(b);return b;
}

function finalizeRace(id,dragon=null){
 if(id==='dragonborn'&&!Object.hasOwn(dragons,dragon))return;
 const ancestryChanged=selectedDragon!==dragon;
 selectedDragon=dragon;
 if(selectedRace!==id){selectedRace=id;racialAssignments=[];get('feat-choice').value='';get('feat-name').value='';if(subclassDone){options(true);showBonuses();show();}}
 else if(ancestryChanged&&subclassDone)show();
 showClassCards();go(3);
}
const dragonOrigins=[
 ["Negro","negro"],
 ["Azul","azul"],
 ["Latão","latao"],
 ["Bronze","bronze"],
 ["Cobre","cobre"],
 ["Ouro","dourado"],
 ["Verde","verde"],
 ["Vermelho","vermelho"],
 ["Prata","prateado"],
 ["Branco","branco"]
];
const dragonDamage={Ácido:'ácido',Elétrico:'dano elétrico',Fogo:'fogo',Frio:'frio',Veneno:'veneno'};
const dragonCards=dragonOrigins.map(([dragon,slug])=>{
 const [damage,area,save]=dragons[dragon];
 return ['dragonborn','Draconato '+dragon,'draconato-'+slug,
  'Nós resistimos a '+dragonDamage[damage]+'. No nível 1, gastamos uma ação para soltar um sopro de '+(damage==='Elétrico'?'eletricidade':damage.toLowerCase())+' em '+area+'. Cada criatura na área faz uma salvaguarda de '+save+': sofre 2d6 se falhar e metade se passar. A CD é 8 + nosso bônus de proficiência + nosso modificador de Constituição. Recuperamos o sopro após um descanso curto ou longo.\n\nFalamos Comum e Dracônico e temos deslocamento de 30 pés. Ao montar a ficha, escolha um atributo para receber +2 e outro para receber +1.',dragon];
});
const originCards={
 elf:[
  ["elf","Alto Elfo","alto-elfo","Escolhemos um truque da lista de mago, lançado com Inteligência, e um idioma adicional. Aprendemos a usar espadas longas e curtas e arcos longos e curtos. A magia é parte da nossa origem: não precisamos escolher Mago para saber um truque, e nada nos obriga a viver de feitiços."],
  ["woodElf","Elfo da Floresta","elfo-da-floresta","Andamos 35 pés e podemos tentar nos esconder mesmo com cobertura leve de folhagem, chuva forte, neve, névoa ou outros fenômenos naturais. Temos proficiência com espadas longas e curtas e arcos longos e curtos. Nosso jeito de nos mover pela mata vem da origem, não da classe: podemos muito bem nos tornar magos."],
  ["drow","Drow","drow","Enxergamos no escuro a até 120 pés, lançamos Luzes Dançantes com Carisma e sabemos usar rapieiras, espadas curtas e bestas de mão. Sob as condições da Sensibilidade à Luz Solar, temos desvantagem em ataques e em testes de Percepção visual. No nível 3 aprendemos Fogo das Fadas e, no 5, Escuridão. A ficha atual começa no nível 1."]
 ],
 dwarf:[
  ["dwarf","Anão das Colinas","anao-das-colinas","Ganhamos 1 ponto de vida máximo extra no nível 1 e mais 1 ao ganhar cada nível. Como os outros anões, temos vantagem em salvaguardas contra veneno e resistência ao dano de veneno. É essa tenacidade que nos distingue na ficha, mesmo quando não escolhemos uma classe de linha de frente."],
  ["mountainDwarf","Anão da Montanha","anao-da-montanha","Temos proficiência com armaduras leves e médias, mesmo que nossa classe não ofereça esse treinamento. Também contamos com vantagem em salvaguardas contra veneno e resistência ao dano de veneno. A proficiência não acrescenta uma armadura ao inventário por si só, nem nos obriga a vestir uma."]
 ],
 halfling:[
  ["halfling","Halfling Pés Leves","halfling-pes-leves","Podemos tentar nos esconder atrás de uma criatura pelo menos um tamanho maior, mesmo que ela seja a única coisa que nos encobre. Nossa sorte também nos deixa repetir um 1 natural em ataques, testes de atributo ou salvaguardas; usamos o novo resultado."],
  ["stoutHalfling","Halfling Robusto","halfling-robusto","Temos vantagem em salvaguardas contra veneno e resistência ao dano de veneno. Mantemos a sorte dos halflings: repetimos um 1 natural em ataques, testes de atributo ou salvaguardas e usamos o novo resultado. Nossa resistência não significa que sejamos imunes."]
 ],
 gnome:[
  ["gnome","Gnomo das Rochas","gnomo-das-rochas","Temos proficiência com ferramentas de engenho e podemos montar pequenas engenhocas, como um passarinho de corda. Ao investigar a história de um item mágico, objeto alquímico ou aparelho tecnológico, aplicamos o dobro do bônus de proficiência ao teste de História. Nosso engenho vem da origem, não de uma profissão."],
  ["forestGnome","Gnomo da Floresta","gnomo-da-floresta","Conhecemos Ilusão Menor, lançada com Inteligência. Por sons e gestos, conseguimos transmitir ideias simples a bestas Pequenas ou menores. Não estamos lançando Falar com Animais, nem garantindo que elas nos entendam como entenderiam uma conversa entre pessoas."]
 ],
 human:[
  ["humanVariant","Humano","humano-variante","Nas praças e oficinas, aprendemos com gente de muitos lugares e levamos esses ofícios conosco quando partimos em viagem."]
 ],
 halfElf:[
  ["halfElf","Meio-elfo","meio-elfo","Escolhemos duas perícias e enxergamos no escuro até 60 pés. Temos vantagem nas salvaguardas contra ficar enfeitiçados, e a magia não consegue nos adormecer. Nossa versatilidade não determina a classe que escolhemos."]
 ],
 halfOrc:[
  ["halfOrc","Meio-orc","meio-orc","Temos proficiência em Intimidação. Uma vez por descanso longo, podemos ficar com 1 PV quando cairíamos a 0 sem morrer na hora. Num crítico com uma arma corpo a corpo, rolamos mais um dado de dano da arma."]
 ],
 tiefling:[
  ["tiefling","Tiefling","tiefling","Temos resistência ao fogo e conhecemos Taumaturgia, usando Carisma. Depois do nível 1, ganhamos Repreensão Infernal no nível 3 e Escuridão no 5. A herança infernal não é um pacto, nem nos obriga a seguir o caminho de um Warlock."]
 ],
 dragonborn:dragonCards
};
function originPortrait(art,detail=false,onError){
 const portrait=document.createElement('span');
 portrait.className='origin-portrait';
 portrait.dataset.gender=selectedGender;
 portrait.setAttribute('aria-hidden','true');
 const img=document.createElement('img');
 const wide=art==='humano-variante';
 img.width=wide?1536:1024;img.height=wide?1024:768;
 img.alt='';img.decoding='async';
 img.loading=detail?'eager':'lazy';
 if(detail)img.fetchPriority='high';
 loadGalleryArt(img,'./assets/portraits/subraces/'+art+'.webp',detail?'previews':'tiles',()=>{
  portrait.hidden=true;onError?.();
 });
 portrait.append(img);
 return portrait;
}
const originPreview=get('origin-preview');
let previewOrigin=null;
function openOriginPreview(id,title,art,aptitudes,dragon=null){
 previewOrigin={id,dragon};
 get('origin-preview-heading').textContent=title;
 get('origin-preview-aptitudes').textContent=aptitudes;
 const [habitat,relations,cosmology]=originLore[id];
 get('origin-preview-habitat').textContent=habitat;
 get('origin-preview-relations').textContent=relations;
 get('origin-preview-cosmology').textContent=cosmology;
 const select=get('origin-preview-select'),fallback=get('origin-preview-art-fallback');
 fallback.hidden=true;
 const portrait=originPortrait(art,true,()=>{if(portrait.isConnected)fallback.hidden=false;});
 select.setAttribute('aria-label','Escolher '+title+' e ir para Classe');
 select.replaceChildren(portrait,fallback);
 originPreview.showModal();
 get('origin-preview-body').scrollTop=0;
}
get('origin-preview-back').addEventListener('click',()=>originPreview.close());
get('origin-preview-select').addEventListener('click',()=>{
 if(!originPreview.open||!previewOrigin)return;
 const {id,dragon}=previewOrigin;
 originPreview.close();
 finalizeRace(id,dragon);
});
function originCard(id,title,art,aptitudes,dragon=null){
 const button=tile('subrace-buttons','subrace',id,title,'',()=>openOriginPreview(id,title,art,aptitudes,dragon));
 button.classList.add('origin-tile');
 if(dragon)button.dataset.dragon=dragon;
 button.setAttribute('aria-pressed',String(selectedRace===id&&(!dragon||dragon===selectedDragon)));
 button.setAttribute('aria-haspopup','dialog');
 button.prepend(originPortrait(art));
 const distinction=dragon?'Resistência: '+dragons[dragon][0]:'';
 if(distinction){
  const badge=document.createElement('span');badge.className='origin-distinction';badge.textContent=distinction;
  button.append(badge);
 }
}
function showSubraceScreen(id){
 pendingRace=id;
 const box=get('subrace-buttons'), cards=Object.hasOwn(originCards,id)?originCards[id]:null;
 get('step-2').querySelector('h2').textContent=id==='dragonborn'?'Escolha a ancestralidade dracônica':id==='human'?'Confirme a origem':'Escolha a sub-raça';
 box.replaceChildren();
 box.classList.toggle('origin-gallery',Boolean(cards));
 box.classList.toggle('dragon-gallery',id==='dragonborn');
 if(cards){
  get('subrace-note').textContent=id==='dragonborn'?'A ancestralidade determina o tipo de dano do sopro e a resistência.':id==='human'?'Confira o retrato e siga para a classe.':cards.length===1?'Esta raça não tem sub-raça neste catálogo. Confira o retrato e siga para a classe.':'Escolha uma origem para ver o retrato de perto. Sua classe vem depois.';
  for(const card of cards)originCard(...card);
 }else{
  get('subrace-note').textContent='Continue para escolher a classe.';
  tile('subrace-buttons','subrace','none','Continuar para Classe','',()=>finalizeRace(id));
 }
 go(2);
}
const racePortraits={human:'humano',dwarf:'anao',elf:'elfo',halfling:'halfling',gnome:'gnomo',dragonborn:'draconato',halfElf:'meio-elfo',halfOrc:'meio-orc',tiefling:'tiefling'};
const portraitUrl=(id,gender,hd=false)=>'./assets/portraits/'+(hd?'races-hd/':'races/')+racePortraits[id]+'-'+gender+(hd?'.webp':'.png');
function addRacePortraits(button,id,first){
 const art=document.createElement('span');art.className='race-art';art.setAttribute('aria-hidden','true');
 for(const suffix of ['masculino','feminino']){
  const img=document.createElement('img');img.width=512;img.height=512;img.alt='';img.decoding='async';
  img.loading=first?'eager':'lazy';
  if(first&&suffix==='masculino')img.fetchPriority='high';
  loadGalleryArt(img,portraitUrl(id,suffix),'tiles');
  art.append(img);
 }
 button.prepend(art);
}
const racePreview=get('race-preview');
const genderOptions=[...racePreview.querySelectorAll('button[data-gender]')];
let previewRace=null;
function openRacePreview(id){
 previewRace=id;
 get('race-preview-heading').textContent=races[id].name;
 for(const option of genderOptions){
  const img=option.querySelector('img'),gender=option.dataset.gender;
  img.decoding='async';
  loadGalleryArt(img,portraitUrl(id,gender,true),'previews',()=>{img.src=portraitUrl(id,gender);});
 }
 racePreview.showModal();
}
get('preview-back').addEventListener('click',()=>racePreview.close());
for(const option of genderOptions)option.addEventListener('click',()=>{
 const gender=option.dataset.gender, id=previewRace;
 if(!racePreview.open||!id||!gender)return;
 const name=get('name');
 if((pendingRace!==id||selectedGender!==gender)&&lastGeneratedName&&name.value===lastGeneratedName){
  name.value='';lastGeneratedName=null;
 }
 selectedGender=gender;
 racePreview.close();
 showSubraceScreen(id);
 if(selectedRace&&raceFamily(selectedRace)===id&&subclassDone)show();
});
for(const [id,r] of Object.entries(races).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR'))){
 const button=tile('race-buttons','race',id,r.name,'',()=>openRacePreview(id));
 button.setAttribute('aria-haspopup','dialog');
 addRacePortraits(button,id,button===button.parentElement.firstElementChild);
}
const classPreview=get('class-preview');
const classArtPreview=get('class-art-preview');
const classArtTrigger=get('class-preview-art');
const enlargedClassArt=get('class-art-preview-image');
let previewClass=null;
const classOrder=Object.entries(classes).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR'));
function firstCircleSlots(count){
 return count+(count===1?' espaço':' espaços')+' de 1º círculo';
}
function classPortraitUrl(id){
 const key=classStoryOriginId(selectedRace,selectedDragon)+'/'+id+'-'+selectedGender;
 return classArtKeys.includes(key)?'./assets/portraits/classes/'+key+'.webp':null;
}
function classArt(id,format,detail=false){
 const url=classPortraitUrl(id);
 if(!url)return null;
 const img=document.createElement('img');img.className='class-scene';img.dataset.format=format;
 img.alt=detail?'Cena de '+classes[id].name+' para a origem escolhida.':'';
 img.loading=detail?'eager':'lazy';img.decoding='async';
 if(detail)img.fetchPriority='high';
 loadGalleryArt(img,url,detail?'previews':'tiles',()=>{
  img.hidden=true;
  if(detail&&img.isConnected){
   classArtTrigger.hidden=true;
   get('class-preview-art-status').hidden=false;
  }
 });
 return img;
}
function classOriginLabel(){
 const card=originCards[pendingRace]?.find(([race,,,,dragon])=>race===selectedRace&&(!dragon||dragon===selectedDragon));
 return card?.[1]??raceProfile(selectedRace).name;
}
function showClassCards(){
 get('class-buttons').replaceChildren();
 get('class-origin-label').textContent=classOriginLabel()+' · '+(genderLabels[selectedGender]??'');
 for(const [id,c] of classOrder){
  const story=getClassStory(selectedRace,id,selectedDragon);
  const b=tile('class-buttons','class',id,c.name,'',()=>openClassPreview(id));
  b.classList.add('class-tile');b.setAttribute('aria-haspopup','dialog');
  const img=story&&classArt(id,story.format);
  if(img)b.prepend(img);
 }
}
function openClassPreview(id){
 if(!selectedRace||raceFamily(selectedRace)!==pendingRace)return;
 const story=getClassStory(selectedRace,id,selectedDragon);
 if(!story)return;
 previewClass=id;
 const c=classes[id], choices=subclassOptions(id);
 get('class-preview-heading').textContent=c.name+' · '+classOriginLabel();
 get('class-preview-confirm').textContent=id==='warlock'?'Escolher patrono':'Confirmar e ir para Subclasse';
 const art=classArt(id,story.format,true);
 classArtTrigger.replaceChildren();
 classArtTrigger.hidden=!art;
 if(art)classArtTrigger.append(art);
 get('class-preview-art-status').hidden=Boolean(art);
 get('class-preview-body').dataset.format=story.format;
 get('class-preview-quote').textContent='“'+story.quote.replaceAll(' — ','\n— ')+'”';
 get('class-preview-overview').textContent=story.overview;
 get('class-preview-hp').textContent=c.hp+' + modificador de Constituição';
 get('class-preview-saves').textContent=c.saves.map(i=>names[i]).join(' e ');
 get('class-preview-skills').textContent=c.skillCount+' à escolha na ficha';
 const subclassLabel=id==='warlock'?' patronos':' especialidades';
 get('class-preview-subclass').textContent=choices.length===1?choices[0].name+' · nível '+choices[0].level:choices.length+subclassLabel+' · nível '+choices[0].level;
 const features=get('class-preview-features');
 features.replaceChildren();
 for(const trait of c.traits){
  const entry=document.createElement('li');
  entry.textContent=trait;features.append(entry);
 }
 const progress=get('class-preview-progression');
 progress.replaceChildren();
 for(let level=2;level<=5;level++){
  const gained=subclassOptions(id)[0].level===level?['Escolha da subclasse.']:[];
  const summary=[...gained,...(classProgression[id][level]??[]),...(level===4?['Aumento de Atributo.']:[])];
  if(!summary.length)continue;
  const entry=document.createElement('li');
  entry.textContent='Nível '+level+' · '+summary.join(' ');
  progress.append(entry);
 }
 const magic=get('class-preview-magic'), spell=get('class-preview-spell');
 magic.hidden=!c.spell;
 if(c.spell){
  const [ability,slots,cantrips]=c.spell;
  spell.textContent=names[ability]+' · '+cantrips+' truques · '+firstCircleSlots(slots);
 }
 if(!classPreview.open)classPreview.showModal();
 get('class-preview-body').scrollTop=0;
 warmGalleryNeighbors(classPreview,art,classOrder,classOrder.findIndex(([classId])=>classId===id),([classId])=>classPortraitUrl(classId));
}
function browseClasses(direction){
 const current=classOrder.findIndex(([id])=>id===previewClass);
 const next=(current+direction+classOrder.length)%classOrder.length;
 openClassPreview(classOrder[next][0]);
}
get('class-preview-previous').addEventListener('click',()=>browseClasses(-1));
get('class-preview-next').addEventListener('click',()=>browseClasses(1));
function openEnlargedArt(art){
 if(!art||art.hidden||classArtPreview.open)return;
 const ratio=art.naturalHeight?art.naturalWidth/art.naturalHeight:art.dataset.format==='square'?1:1.5;
 enlargedClassArt.style.setProperty('--art-ratio',ratio);
 enlargedClassArt.alt=art.alt;
 enlargedClassArt.src=art.dataset.original??art.src;
 classArtPreview.showModal();
}
classArtTrigger.addEventListener('click',()=>{
 if(classPreview.open)openEnlargedArt(classArtTrigger.querySelector('img'));
});
classArtPreview.addEventListener('click',event=>{
 if(event.target===classArtPreview)classArtPreview.close();
});
get('class-art-preview-close').addEventListener('click',()=>classArtPreview.close());
classPreview.addEventListener('keydown',event=>{
 if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
 event.preventDefault();
 browseClasses(event.key==='ArrowLeft'?-1:1);
});
get('class-preview-back').addEventListener('click',()=>classPreview.close());
get('class-preview-confirm').addEventListener('click',()=>{
 if(!classPreview.open||!previewClass)return;
 const id=previewClass;classPreview.close();
 if(selectedClass!==id){selectedClass=id;selectedSubclass=null;subclassDone=false;recommend();options(true);}
 go(4);
});
function pickSubclass(id){
 selectedSubclass=id;subclassDone=true;options(false);showBonuses();show();go(5);
}
const patronPreview=get('patron-preview');
const patronArtTrigger=get('patron-preview-art-trigger');
const patronArt=get('patron-preview-art');
let previewSubclass=null;
const subclassQuestions={
 artificer:'Que problema de sua comunidade deu origem ao primeiro protótipo dessa especialidade?',
 barbarian:'Quem testemunhou sua Fúria tomar essa forma pela primeira vez?',
 bard:'Qual história de sua terra valeu o convite para aprender com esse colégio?',
 cleric:'Que pedido de sua comunidade levou você a buscar esse domínio?',
 druid:'Qual mudança na natureza de sua terra aproximou você desse círculo?',
 fighter:'Que revés obrigou você a aprender essa maneira de lutar?',
 monk:'Quem ensinou essa técnica, e que prova marcou o fim do aprendizado?',
 paladin:'Qual promessa feita a alguém de sua terra levou você a trilhar esse caminho?',
 ranger:'Que perigo da sua terra ensinou você a desenvolver essa técnica?',
 rogue:'Qual oportunidade de sua terra revelou que você tinha talento para esse ofício?',
 sorcerer:'Quem reconheceu primeiro o que havia de incomum na sua magia?',
 wizard:'Qual fenômeno de sua terra convenceu você a seguir essa tradição?'
};
function subclassArtUrl(sub){
 // As novas prévias podem receber cenas por origem e gênero assim que o catálogo marcar a arte disponível.
 if(selectedClass!=='warlock'&&!sub.art)return null;
 const origin=classStoryOriginId(selectedRace,selectedDragon);
 return './assets/portraits/subclasses/'+selectedClass+'/'+origin+'/'+sub.id+'-'+selectedGender+'.webp';
}
function openSubclassPreview(sub){
 const isWarlock=selectedClass==='warlock';
 const story=isWarlock?getWarlockPatronStory(selectedRace,selectedDragon,sub.id):null;
 const classStory=story?null:getClassStory(selectedRace,selectedClass,selectedDragon);
 previewSubclass=sub.id;
 const origin=classOriginLabel();
 get('patron-preview-heading').textContent=sub.name+' · '+origin;
 const body=get('patron-preview-body');
 const visual=get('subclass-preview-visual');
 const url=subclassArtUrl(sub);
 visual.hidden=!url;
 body.dataset.format=url?'landscape':'text';
 const status=get('patron-preview-art-status');
 patronArtTrigger.hidden=false;status.hidden=true;
 if(url){
  patronArt.decoding='async';
  patronArt.fetchPriority='high';
  patronArt.alt=sub.name+' · '+origin;
  loadGalleryArt(patronArt,url,'previews',()=>{patronArtTrigger.hidden=true;status.hidden=false;});
 }else{
  patronArt.onerror=null;
  delete patronArt.dataset.original;
  patronArt.removeAttribute('src');
 }
 get('patron-preview-quote').hidden=!(story||classStory);
 get('patron-preview-quote').textContent=story?.quote??classStory?.quote??'';
 get('subclass-preview-intro').textContent=story?'Quem é o patrono':'Sobre a subclasse';
 get('patron-preview-description').textContent=story?.patron??sub.description;
 const context=get('subclass-preview-context');
 context.hidden=!classStory;
 context.textContent=classStory?'Cenário sugerido: '+classStory.place+'. '+subclassQuestions[selectedClass]:'';
 get('patron-preview-story').hidden=!story;
 get('patron-preview-bond').textContent=story?.bond??'';
 get('patron-preview-pact').textContent=story?.example??'';
 get('subclass-preview-entry').textContent='Recursos no nível '+sub.level;
 get('patron-preview-feature').textContent=(sub.traitForLevel?.(characterLevel())??sub.trait)+(sub.bonusCantrips?' Truques adicionais: '+sub.bonusCantrips.join(' e ')+'.':'');
 const level=Math.max(sub.level,characterLevel());
 const specialty=specialtyChoice(selectedClass,sub.id,level);
 const {granted,expanded,cantrips}=specialtyMagic(selectedClass,sub.id,level,specialty?.values[0]);
 const magic=get('subclass-preview-magic');
 magic.replaceChildren();
 if(specialty)put(magic,specialty.label,specialty.values.join(' · '));
 if(granted.length&&!specialty)put(magic,'Magias da subclasse',granted.join(' · '));
 if(expanded.length&&!specialty)put(magic,'Opções adicionais ao aprender magias',expanded.join(' · '));
 if(cantrips.length)put(magic,'Truques concedidos',cantrips.join(' · '));
 const later=get('patron-preview-later');
 later.replaceChildren();
 const upcoming=story?story.later.map((text,index)=>({level:[6,10,14][index],text})):(sub.features??[]).slice(1);
 get('subclass-preview-later-block').hidden=!upcoming.length;
 get('subclass-preview-later-title').textContent=isWarlock?'Recursos em níveis futuros':'Progressão da subclasse';
 for(const feature of upcoming){
  const entry=document.createElement('li');
  entry.textContent='Nível '+feature.level+' · '+feature.text;later.append(entry);
 }
 get('patron-preview-previous').setAttribute('aria-label',isWarlock?'Patrono anterior':'Subclasse anterior');
 get('patron-preview-next').setAttribute('aria-label',isWarlock?'Próximo patrono':'Próxima subclasse');
 get('patron-preview-back').textContent=isWarlock?'Voltar aos patronos':'Voltar às subclasses';
 get('patron-preview-confirm').textContent=isWarlock?'Firmar pacto e ir para Atributos':characterLevel()<sub.level?'Planejar subclasse e ir para Atributos':'Escolher subclasse e ir para Atributos';
 if(!patronPreview.open)patronPreview.showModal();
 body.scrollTop=0;
 if(url){
  const choices=subclassOptions(selectedClass);
  warmGalleryNeighbors(patronPreview,patronArt,choices,choices.findIndex(option=>option.id===sub.id),subclassArtUrl);
 }
}
function browseSubclasses(direction){
 const choices=subclassOptions(selectedClass);
 const current=choices.findIndex(sub=>sub.id===previewSubclass);
 const next=(current+direction+choices.length)%choices.length;
 openSubclassPreview(choices[next]);
}
get('patron-preview-previous').addEventListener('click',()=>browseSubclasses(-1));
get('patron-preview-next').addEventListener('click',()=>browseSubclasses(1));
patronPreview.addEventListener('keydown',event=>{
 if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
 event.preventDefault();
 browseSubclasses(event.key==='ArrowLeft'?-1:1);
});
get('patron-preview-back').addEventListener('click',()=>patronPreview.close());
patronArtTrigger.addEventListener('click',()=>{
 if(patronPreview.open)openEnlargedArt(patronArt);
});
get('patron-preview-confirm').addEventListener('click',()=>{
 if(!patronPreview.open||!previewSubclass)return;
 const id=previewSubclass;
 patronPreview.close();
 pickSubclass(id);
});
function showSubclassButtons(){
 if(!selectedClass)return;
 const box=get('subclass-buttons');box.replaceChildren();
 const choices=subclassOptions(selectedClass);
 const isWarlock=selectedClass==='warlock';
 const level=characterLevel(), entry=choices[0].level;
 get('subclass-note').textContent=isWarlock?'Escolha o patrono do seu Warlock. O pacto começa no nível 1.':level<entry?'A subclasse entra no nível '+entry+'. Você pode planejá-la ou decidir mais tarde.':'Abra uma subclasse para conhecer seus recursos e confirmar a escolha.';
 for(const sub of choices){
  const subtitle=isWarlock?sub.trait:sub.description;
  const button=tile('subclass-buttons','subclass',sub.id,sub.name,subtitle,()=>openSubclassPreview(sub));
  button.setAttribute('aria-pressed',String(sub.id===selectedSubclass));
  button.setAttribute('aria-haspopup','dialog');
  const url=subclassArtUrl(sub);
  if(url){
   button.classList.add('class-tile','patron-tile');
   const img=document.createElement('img');
   img.className='class-scene';img.alt='';img.loading='lazy';img.decoding='async';
   loadGalleryArt(img,url,'tiles',()=>img.remove());
   button.prepend(img);
  }
 }
 if(entry>level)tile('subclass-buttons','subclass','later','Decidir depois','Continuar sem subclasse planejada',()=>pickSubclass(null));
}
levelControl.addEventListener('change',()=>{
 if(!selectedSubclass&&characterLevel()>=subclassOptions(selectedClass)[0].level)subclassDone=false;
 if(subclassDone){options(false);show();}
 go(4,false);
});
for(const tab of document.querySelectorAll('[data-step]'))tab.addEventListener('click',()=>go(Number(tab.dataset.step)));
go(1,false);
