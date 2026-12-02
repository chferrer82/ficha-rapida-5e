import {names,standard,races,raceFamily,raceProfile,extraLanguageSlots,classes,subclasses,racialIncreases,suggestRacialAssignments,skills,languages,dragons,highCantrips,suggested,skillOptions,buildSheet,generateCharacterName,genderLabels} from './rules.mjs';
const get=id=>document.getElementById(id);
const form=get('builder');
let pendingRace=null,selectedRace=null,selectedGender=null,selectedClass=null,selectedSubclass=null,subclassDone=false,bonusControls=[],racialAssignments=[];
let lastGeneratedName=null;
const setOptions=(select,entries,picked)=>{select.replaceChildren();for(const [value,title] of entries)select.add(new Option(title,value,false,String(value)===String(picked)));};
const pairs=list=>list.map(v=>[v,v]);
function choice(where,title,items,picked){const l=document.createElement('label');l.append(title);const s=document.createElement('select');setOptions(s,items,picked);l.append(s);where.append(l);return s;}
const attributes=names.map((n,i)=>choice(get('attributes'),n,pairs(standard),suggested('fighter')[i]));
const attributeTotals=attributes.map(select=>{
 const o=document.createElement('small');o.className='score-detail';o.textContent='Base '+select.value+' · bônus +0';select.parentElement.append(o);return o;
});
let previousAttributes=attributes.map(x=>x.value);
let extras={},classSkills=[],racialSkills=[],expertise=[],extraLanguages=[],sheet;
function options(reset=true){
 const race=selectedRace, cls=selectedClass, c=classes[cls];
 const box=get('choices');
 const old=extras;const oldClass=classSkills.map(x=>x.value),oldRace=racialSkills.map(x=>x.value),oldExpertise=expertise.map(x=>x.value),oldLang=extraLanguages.map(x=>x.value);
 box.replaceChildren();extras={};classSkills=[];racialSkills=[];expertise=[];extraLanguages=[];
 const keep=(items,oldValue,index)=>!reset&&items.includes(oldValue)?oldValue:items[index];
 const dest=skillOptions(race,cls);
 for(let i=0;i<c.skillCount;i++)classSkills.push(choice(box,'Perícia de classe '+(i+1),pairs(dest),keep(dest,oldClass[i],i)));
 const fixed=['Intuição','Religião',...classSkills.map(x=>x.value),...(raceFamily(race)==='elf'?['Percepção']:race==='halfOrc'?['Intimidação']:[])];
 if(race==='halfElf'||race==='humanVariant'){
  const options=skills.filter(s=>!fixed.includes(s));
  for(let i=0;i<(race==='halfElf'?2:1);i++)racialSkills.push(choice(box,'Perícia racial '+(i+1),pairs(options),keep(options,oldRace[i],i)));
 }
 if(race==='dragonborn')extras.dragon=choice(box,'Ancestralidade dracônica',pairs(Object.keys(dragons)),reset?'Vermelho':old.dragon?.value);
 if(race==='elf')extras.cantrip=choice(box,'Truque de alto elfo',pairs(highCantrips),reset?'Mãos Mágicas':old.cantrip?.value);
 if(cls==='sorcerer')extras.sorceryDragon=choice(box,'Linhagem do feiticeiro',pairs(Object.keys(dragons)),reset?'Vermelho':old.sorceryDragon?.value);
 if(cls==='rogue'){
  const base=Array.from(new Set([...fixed,...racialSkills.map(s=>s.value),'Ferramentas de ladrão']));
  for(let i=0;i<2;i++)expertise.push(choice(box,'Especialização '+(i+1),pairs(base),keep(base,oldExpertise[i],i+2)));
 }
 const lang=languages.filter(x=>!raceProfile(race).languages.includes(x)&&!(cls==='sorcerer'&&x==='Dracônico'));
 const n=extraLanguageSlots(race);
 for(let i=0;i<n;i++)extraLanguages.push(choice(box,'Idioma adicional '+(i+1),pairs(lang),keep(lang,oldLang[i],i)));
}
const signed=n=>n>=0?'+'+n:String(n);
function put(where,label,value){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=label+': ';p.append(b,value);where.append(p);}
const ready=s=>Boolean(s?.racial.complete&&(!s.feat||s.feat.ready));
function show(){
 showSuggestion();
 get('variant-human').hidden=selectedRace!=='humanVariant';
 get('feat-manual-wrap').hidden=get('feat-choice').value!=='manual';
 const pane=get('sheet');pane.replaceChildren();get('error').textContent='';
 try{
  sheet=buildSheet({name:get('name').value,raceId:selectedRace,classId:selectedClass,base:attributes.map(x=>Number(x.value)),classSkills:classSkills.map(x=>x.value),extraSkills:racialSkills.map(x=>x.value),expertise:expertise.map(x=>x.value),extraLanguages:extraLanguages.map(x=>x.value),
  subclassId:selectedSubclass,racialAssignments,variantFeat:get('feat-choice').value,variantFeatName:get('feat-name').value,dragon:extras.dragon?.value,highCantrip:extras.cantrip?.value,sorceryDragon:extras.sorceryDragon?.value});
  const s=sheet;
  if(selectedGender)s.gender=selectedGender;
  get('generate-name').disabled=!selectedRace||!selectedGender;
  attributeTotals.forEach((o,i)=>o.textContent='Base '+s.base[i]+' + '+s.racial.bonus[i]+' = '+s.attributes[i]);
  put(pane,s.name||'Personagem',[s.race,s.subrace,s.class,s.subclass,s.background,'Nível 1'].filter(Boolean).join(' · '));
  if(s.gender)put(pane,'Gênero',genderLabels[s.gender]);
  if(s.plannedSubclass)put(pane,'Subclasse planejada',s.plannedSubclass.name+' · nível '+s.plannedSubclass.level+' (sem benefícios no nível 1)');
  if(s.feat?.name)put(pane,'Talento',s.feat.name+(s.feat.mode==='manual'?' (registro manual; efeitos não calculados)':''));
  put(pane,'Combate',s.hp+' PV · CA '+s.armorClass+' · Iniciativa '+signed(s.initiative)+' · '+s.speedFeet+' pés');
  put(pane,'Atributos',names.map((n,i)=>n+' '+s.attributes[i]+' ('+signed(s.modifiers[i])+')').join(' · '));
  put(pane,'Ataque',s.weapon+' '+signed(s.attackBonus)+' · '+s.damageDie+' '+signed(s.damageBonus));
  put(pane,'Salvaguardas',Object.entries(s.saves).map(([n,v])=>n+' '+signed(v)+(s.saveProficiencies.includes(n)?' *':'')).join(' · '));
  put(pane,'Perícias treinadas',s.proficient.map(p=>p+' '+signed(s.skills[p])).join(' · '));
  put(pane,'Percepção passiva',String(s.passivePerception));
  if(s.expertise.length)put(pane,'Especializações',s.expertise.join(' · '));
  put(pane,'Idiomas',s.languages.join(' · '));
  put(pane,'Kit de combate',s.equipment.join(' · '));
  put(pane,'Traços',s.traits.join(' · '));
  if(s.ancestry)put(pane,'Sopro',s.ancestry.dragon+' · '+s.ancestry.dice+' '+s.ancestry.damage+' · '+s.ancestry.area+' · '+s.ancestry.save+' CD '+s.ancestry.dc);
  if(s.racialCantrip)put(pane,'Truque racial',s.racialCantrip.name+' ('+s.racialCantrip.ability+')');
  if(s.spellcasting){
   const m=s.spellcasting;
   put(pane,'Conjuração',m.ability+' · CD '+m.saveDC+' · Ataque '+signed(m.attack)+' · '+m.slots+' espaços de 1º círculo');
   put(pane,'Truques sugeridos',m.suggestedCantrips.join(' · '));
   put(pane,'Magias sugeridas ('+m.mode+')',m.suggestedSpells.join(' · '));
   if(m.suggestedPrepared.length)put(pane,'Preparo inicial sugerido',m.suggestedPrepared.join(' · '));
   if(m.domainSpells.length)put(pane,'Sempre preparadas (domínio)',m.domainSpells.join(' · '));
  }
 }catch(e){sheet=null;get('error').textContent=e.message;}
 if(sheet&&!sheet.racial.complete)get('error').textContent='Distribua todos os aumentos raciais antes de exportar.';
 if(sheet?.racial.complete&&sheet.feat&&!sheet.feat.ready)get('error').textContent=sheet.feat.mode==='srd'?'Agarrador exige Força 13.':'Informe um talento para o Humano variante.';
 for(const id of ['export','print'])get(id).disabled=!ready(sheet);
}
function showSuggestion(){
 const box=get('racial-suggestion');box.replaceChildren();
 if(!selectedRace||!selectedClass||selectedRace==='human')return;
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
 if(selectedRace==='human'){
  const text=document.createElement('p');text.className='note';
  text.textContent=racialAssignments.length?'Aplicados: +1 nos seis atributos.':'O humano padrão tem seis aumentos de +1. Como não podem se acumular, cada atributo recebe um.';
  const b=document.createElement('button');b.type='button';b.className='secondary';
  b.textContent=racialAssignments.length?'Limpar aumentos':'Aplicar +1 aos seis atributos';
  b.addEventListener('click',()=>{racialAssignments=racialAssignments.length?[]:[0,1,2,3,4,5];showBonuses();box.querySelector('button').focus();show();});
  box.append(text,b);return;
 }
 amounts.forEach((n,i)=>bonusControls.push(choice(box,'Aumento '+(i+1)+': +'+n,[['','Escolher atributo'],...names.map((v,i)=>[i,v])],racialAssignments[i]??'')));
 disableUsedDestinations();
}
function disableUsedDestinations(){
 for(const select of bonusControls)for(const option of select.options)option.disabled=option.value!==''&&bonusControls.some(other=>other!==select&&other.value===option.value);
}
function recommend(){suggested(selectedClass).forEach((n,i)=>attributes[i].value=n);previousAttributes=attributes.map(x=>x.value);}
form.addEventListener('submit',e=>e.preventDefault());
form.addEventListener('input',e=>{if(e.target===get('name')||e.target===get('feat-name'))show()});
form.addEventListener('change',e=>{
 if(bonusControls.includes(e.target)){
  racialAssignments=bonusControls.map(x=>x.value===''?null:Number(x.value));disableUsedDestinations();
 }
 const idx=attributes.indexOf(e.target);
 if(idx>=0){const swapped=previousAttributes.indexOf(e.target.value);if(swapped>=0&&swapped!==idx)attributes[swapped].value=previousAttributes[idx];previousAttributes=attributes.map(x=>x.value);}
 if(classSkills.includes(e.target)||racialSkills.includes(e.target)){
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
get('export').addEventListener('click',()=>{
 if(!ready(sheet))return;
 const u=URL.createObjectURL(new Blob([JSON.stringify(sheet,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=u;a.download='ficha-rapida-5e.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(u),1000);
});
get('print').addEventListener('click',()=>{if(ready(sheet))window.print()});
function go(step,moveFocus=true){
 document.body.dataset.screen=step===1?'race':step===2?'subrace':'builder';
 for(let i=1;i<=5;i++)get('step-'+i).hidden=i!==step;
 for(const tab of document.querySelectorAll('[data-step]')){
  const i=Number(tab.dataset.step);
  const raceReady=Boolean(selectedRace&&raceFamily(selectedRace)===pendingRace);
  tab.disabled=i===2?!pendingRace:i===3?!raceReady:i===4?!raceReady||!selectedClass:i===5?!raceReady||!subclassDone:false;
  if(i===step)tab.setAttribute('aria-current','step');else tab.removeAttribute('aria-current');
 }
 const confirmed=selectedRace&&raceFamily(selectedRace)===pendingRace;
 const race=pendingRace?raceProfile(confirmed?selectedRace:pendingRace):null;
 get('selection').textContent=[race?[race.name,confirmed?race.branch:null].filter(Boolean).join(' · '):null,confirmed&&selectedClass?classes[selectedClass].name:null,confirmed&&selectedSubclass?subclasses[selectedClass].name:null].filter(Boolean).join(' / ');
 for(const b of document.querySelectorAll('[data-race]'))b.setAttribute('aria-pressed',String(b.dataset.race===pendingRace));
 for(const b of document.querySelectorAll('.origin-tile'))b.setAttribute('aria-pressed',String(b.dataset.subrace===selectedRace));
 for(const b of document.querySelectorAll('[data-class]'))b.setAttribute('aria-pressed',String(b.dataset.class===selectedClass));
 if(moveFocus)get('step-'+step).querySelector('h2').focus();
}
function tile(grid,group,id,title,subtitle,select){
 const b=document.createElement('button'), text=document.createElement('span'), hint=document.createElement('small');
 b.type='button';b.className='tile';b.dataset[group]=id;text.textContent=title;hint.textContent=subtitle;
 b.append(text);if(subtitle)b.append(hint);b.addEventListener('click',()=>select(id));get(grid).append(b);return b;
}

function finalizeRace(id){
 if(selectedRace!==id){selectedRace=id;racialAssignments=[];get('feat-choice').value='';get('feat-name').value='';if(subclassDone){options(true);showBonuses();show();}}
 go(3);
}
const originCards={
 elf:[
  ['elf','Alto Elfo','alto-elfo','Salões nobres entre árvores antigas; queixo alto e um sorriso de superioridade.'],
  ['woodElf','Elfo da Floresta','elfo-da-floresta','Sentado nos galhos da mata fechada, com o olhar atento de quem conhece cada trilha.'],
  ['drow','Drow','drow','Cabelos brancos, olhar incisivo e luz violeta entre cidades de pedra do Subterrâneo.']
 ],
 dwarf:[
  ['dwarf','Anão das Colinas','anao-das-colinas','Vilas nas colinas, mantos de clã e um olhar ranzinza que não esconde o orgulho.'],
  ['mountainDwarf','Anão da Montanha','anao-da-montanha','Salões talhados na rocha e mantos grossos; a sobrancelha pesa tanto quanto a montanha.']
 ],
 halfling:[
  ['halfling','Halfling Pés Leves','halfling-pes-leves','Vilas à beira do rio, caminhos abertos e um sorriso de quem já quer partir.'],
  ['stoutHalfling','Halfling Robusto','halfling-robusto','Feições robustas, portas redondas e a alegria descontraída de estar em casa.']
 ],
 gnome:[
  ['gnome','Gnomo das Rochas','gnomo-das-rochas','Pátios de pedra com detalhes engenhosos e uma curiosidade estampada no rosto.'],
  ['forestGnome','Gnomo da Floresta','gnomo-da-floresta','Casas entre raízes, pequenos vizinhos da mata e um olhar cúmplice.']
 ],
 human:[
  ['human','Humano padrão','humano-padrao','Bairros de muitas tradições e um sorriso de canto. Seis +1. Um talento? Aí já seria ousadia.'],
  ['humanVariant','Humano variante','humano-variante','A mesma diversidade humana, com outra cara de deboche. Perícia e talento com permissão do mestre.']
 ],
 dragonborn:[
  ['dragonborn','Draconato','draconato','Escamas e feições dracônicas junto às insígnias comunitárias: a honra do clã ganha destaque.']
 ],
 halfElf:[
  ['halfElf','Meio-elfo','meio-elfo','Orelhas levemente pontudas, costumes de várias comunidades e uma sobrancelha que já entendeu a piada.']
 ],
 halfOrc:[
  ['halfOrc','Meio-orc','meio-orc','Presas visíveis, porte forte e um humor seco num pátio comunitário.']
 ],
 tiefling:[
  ['tiefling','Tiefling','tiefling','Chifres marcantes e um sorriso sarcástico sob as lanternas de uma cidade diversa.']
 ]
};
function originPortrait(art){
 const portrait=document.createElement('span');
 portrait.className='origin-portrait';
 portrait.dataset.gender=selectedGender;
 portrait.setAttribute('aria-hidden','true');
 const img=document.createElement('img');
 img.width=art==='draconato'?1536:1024;img.height=art==='draconato'?1024:768;
 img.alt='';img.decoding='sync';
 img.onerror=()=>{portrait.hidden=true;};
 img.src='./assets/portraits/subraces/'+art+'.webp';
 portrait.append(img);
 return portrait;
}
const originPreview=get('origin-preview');
let previewOrigin=null;
function openOriginPreview(id,title,art,caption){
 previewOrigin=id;
 get('origin-preview-heading').textContent=title;
 get('origin-preview-caption').textContent=caption;
 get('origin-preview-art').replaceChildren(originPortrait(art));
 originPreview.showModal();
}
get('origin-preview-back').addEventListener('click',()=>originPreview.close());
get('origin-preview-confirm').addEventListener('click',()=>{
 if(!originPreview.open||!previewOrigin)return;
 const id=previewOrigin;
 originPreview.close();
 finalizeRace(id);
});
function originCard(id,title,art,caption){
 const button=tile('subrace-buttons','subrace',id,title,caption,()=>openOriginPreview(id,title,art,caption));
 button.classList.add('origin-tile');
 button.setAttribute('aria-pressed',String(selectedRace===id));
 button.setAttribute('aria-haspopup','dialog');
 button.prepend(originPortrait(art));
}
function showSubraceScreen(id){
 pendingRace=id;
 const box=get('subrace-buttons'), cards=Object.hasOwn(originCards,id)?originCards[id]:null;
 box.replaceChildren();
 box.classList.toggle('origin-gallery',Boolean(cards));
 if(cards){
  get('subrace-note').textContent=id==='human'?'Padrão e variante mudam as regras, não a cultura.':cards.length===1?'Esta raça não tem sub-raça neste catálogo. Confira o retrato e siga para a classe.':'Escolha uma origem para ver o retrato de perto. Sua classe vem depois.';
  for(const card of cards)originCard(...card);
 }else{
  get('subrace-note').textContent='Continue para escolher a classe.';
  tile('subrace-buttons','subrace','none','Continuar para Classe','',()=>finalizeRace(id));
 }
 go(2);
}
const racePortraits={human:'humano',dwarf:'anao',elf:'elfo',halfling:'halfling',gnome:'gnomo',dragonborn:'draconato',halfElf:'meio-elfo',halfOrc:'meio-orc',tiefling:'tiefling'};
const portraitUrl=(id,gender,hd=false)=>'./assets/portraits/'+(hd?'races-hd/':'races/')+racePortraits[id]+'-'+gender+(hd?'.webp':'.png');
function addRacePortraits(button,id){
 const art=document.createElement('span');art.className='race-art';art.setAttribute('aria-hidden','true');
 for(const suffix of ['masculino','feminino']){
  const img=document.createElement('img');img.width=512;img.height=512;img.alt='';img.decoding='async';
  img.src=portraitUrl(id,suffix);art.append(img);
 }
 button.prepend(art);
}
const racePreview=get('race-preview');
const genderOptions=[...racePreview.querySelectorAll('input[name="preview-gender"]')];
const chosenGender=()=>genderOptions.find(input=>input.checked)?.value;
let previewRace=null;
function openRacePreview(id){
 previewRace=id;
 get('race-preview-heading').textContent=races[id].name;
 for(const input of genderOptions){
  const img=input.closest('label').querySelector('img');
  input.checked=selectedGender===input.value;
  img.onerror=()=>{img.onerror=null;img.src=portraitUrl(id,input.value);};
  img.src=portraitUrl(id,input.value,true);
 }
 get('preview-confirm').disabled=!chosenGender();
 racePreview.showModal();
}
racePreview.addEventListener('change',()=>{get('preview-confirm').disabled=!chosenGender();});
get('preview-back').addEventListener('click',()=>racePreview.close());
get('preview-confirm').addEventListener('click',()=>{
 const gender=chosenGender(), id=previewRace;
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
 addRacePortraits(button,id);
}
for(const [id,c] of Object.entries(classes).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR'))){
 tile('class-buttons','class',id,c.name,c.priority.slice(0,2).map(i=>names[i]).join(' + '),id=>{
  if(!selectedRace||raceFamily(selectedRace)!==pendingRace)return;
  if(selectedClass!==id){selectedClass=id;selectedSubclass=null;subclassDone=false;recommend();options(true);}
  showSubclassButtons();go(4);
 });
}
function showSubclassButtons(){
 if(!selectedClass)return;
 const box=get('subclass-buttons');box.replaceChildren();
 const sub=subclasses[selectedClass];
 const pick=id=>{selectedSubclass=id;subclassDone=true;showBonuses();show();go(5);};
 tile('subclass-buttons','subclass',sub.id,sub.name,sub.level===1?'Ativa no nível 1':'Planejada · entra no nível '+sub.level,()=>pick(sub.id));
 if(sub.level>1)tile('subclass-buttons','subclass','later','Decidir depois','Continuar sem subclasse planejada',()=>pick(null));
}
for(const tab of document.querySelectorAll('[data-step]'))tab.addEventListener('click',()=>go(Number(tab.dataset.step)));
go(1,false);
