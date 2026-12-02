import {names,standard,races,classes,skills,languages,dragons,highCantrips,suggested,skillOptions,buildSheet} from './rules.mjs';
const get=id=>document.getElementById(id);
const form=get('builder');
let selectedRace=null,selectedClass=null;
const setOptions=(select,entries,picked)=>{select.replaceChildren();for(const [value,title] of entries)select.add(new Option(title,value,false,String(value)===String(picked)));};
const pairs=list=>list.map(v=>[v,v]);
function choice(where,title,items,picked){const l=document.createElement('label');l.append(title);const s=document.createElement('select');setOptions(s,items,picked);l.append(s);where.append(l);return s;}
const attributes=names.map((n,i)=>choice(get('attributes'),n,pairs(standard),suggested('fighter')[i]));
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
 const fixed=['Intuição','Religião',...classSkills.map(x=>x.value),...(race==='elf'?['Percepção']:race==='halfOrc'?['Intimidação']:[])];
 if(race==='halfElf'){
  const choices=names.slice(0,5).map((n,i)=>[i,n]);
  extras.b1=choice(box,'Meio-elfo: +1 em',choices,reset?halfDefaults(cls)[0]:old.b1?.value);
  extras.b2=choice(box,'Meio-elfo: outro +1 em',choices,reset?halfDefaults(cls)[1]:old.b2?.value);
  const options=skills.filter(s=>!fixed.includes(s));
  for(let i=0;i<2;i++)racialSkills.push(choice(box,'Perícia racial '+(i+1),pairs(options),keep(options,oldRace[i],i)));
 }
 if(race==='dragonborn')extras.dragon=choice(box,'Ancestralidade dracônica',pairs(Object.keys(dragons)),reset?'Vermelho':old.dragon?.value);
 if(race==='elf')extras.cantrip=choice(box,'Truque de alto elfo',pairs(highCantrips),reset?'Mãos Mágicas':old.cantrip?.value);
 if(cls==='sorcerer')extras.sorceryDragon=choice(box,'Linhagem do feiticeiro',pairs(Object.keys(dragons)),reset?'Vermelho':old.sorceryDragon?.value);
 if(cls==='rogue'){
  const base=Array.from(new Set([...fixed,...racialSkills.map(s=>s.value),'Ferramentas de ladrão']));
  for(let i=0;i<2;i++)expertise.push(choice(box,'Especialização '+(i+1),pairs(base),keep(base,oldExpertise[i],i+2)));
 }
 const lang=languages.filter(x=>!races[race].languages.includes(x)&&!(cls==='sorcerer'&&x==='Dracônico'));
 const n=['human','halfElf','elf'].includes(race)?3:2;
 for(let i=0;i<n;i++)extraLanguages.push(choice(box,'Idioma adicional '+(i+1),pairs(lang),keep(lang,oldLang[i],i)));
}
const signed=n=>n>=0?'+'+n:String(n);
function put(where,label,value){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=label+': ';p.append(b,value);where.append(p);}
function show(){
 const pane=get('sheet');pane.replaceChildren();get('error').textContent='';
 try{
  sheet=buildSheet({name:get('name').value,raceId:selectedRace,classId:selectedClass,base:attributes.map(x=>Number(x.value)),classSkills:classSkills.map(x=>x.value),extraSkills:racialSkills.map(x=>x.value),expertise:expertise.map(x=>x.value),extraLanguages:extraLanguages.map(x=>x.value),
  halfBonus:[Number(extras.b1?.value),Number(extras.b2?.value)],dragon:extras.dragon?.value,highCantrip:extras.cantrip?.value,sorceryDragon:extras.sorceryDragon?.value});
  const s=sheet;
  put(pane,s.name||'Personagem',[s.race,s.subrace,s.class,s.subclass,s.background,'Nível 1'].filter(Boolean).join(' · '));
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
 for(const id of ['export','print'])get(id).disabled=!sheet;
}
function recommend(){suggested(selectedClass).forEach((n,i)=>attributes[i].value=n);previousAttributes=attributes.map(x=>x.value);}
form.addEventListener('submit',e=>e.preventDefault());
form.addEventListener('input',e=>{if(e.target===get('name'))show()});
form.addEventListener('change',e=>{
 const idx=attributes.indexOf(e.target);
 if(idx>=0){const swapped=previousAttributes.indexOf(e.target.value);if(swapped>=0&&swapped!==idx)attributes[swapped].value=previousAttributes[idx];previousAttributes=attributes.map(x=>x.value);}
 if(classSkills.includes(e.target)||racialSkills.includes(e.target)){
  const where=Array.from(get('choices').querySelectorAll('select')).indexOf(e.target);
  options(false);get('choices').querySelectorAll('select')[where]?.focus();
 }
 show();
});
get('suggest').addEventListener('click',()=>{recommend();show()});
get('export').addEventListener('click',()=>{
 if(!sheet)return;
 const u=URL.createObjectURL(new Blob([JSON.stringify(sheet,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=u;a.download='ficha-rapida-5e.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(u),1000);
});
get('print').addEventListener('click',()=>{if(sheet)window.print()});
function go(step,moveFocus=true){
 for(let i=1;i<=3;i++)get('step-'+i).hidden=i!==step;
 for(const tab of document.querySelectorAll('[data-step]')){
  const i=Number(tab.dataset.step);
  tab.disabled=i===2?!selectedRace:i===3?!selectedClass:false;
  if(i===step)tab.setAttribute('aria-current','step');else tab.removeAttribute('aria-current');
 }
 const race=selectedRace?races[selectedRace]:null;
 get('selection').textContent=[race?[race.name,race.branch].filter(Boolean).join(' · '):null,selectedClass?classes[selectedClass].name:null].filter(Boolean).join(' / ');
 for(const b of document.querySelectorAll('[data-race]'))b.setAttribute('aria-pressed',String(b.dataset.race===selectedRace));
 for(const b of document.querySelectorAll('[data-class]'))b.setAttribute('aria-pressed',String(b.dataset.class===selectedClass));
 if(moveFocus)get('step-'+step).querySelector('h2').focus();
}
function tile(grid,group,id,title,subtitle,select){
 const b=document.createElement('button'), text=document.createElement('span'), hint=document.createElement('small');
 b.type='button';b.className='tile';b.dataset[group]=id;text.textContent=title;hint.textContent=subtitle;
 b.append(text,hint);b.addEventListener('click',()=>select(id));get(grid).append(b);
}
function halfDefaults(cls){
 const base=suggested(cls), top=classes[cls].priority;
 return top.filter(i=>i!==5&&base[i]%2===1).concat(top.filter(i=>i!==5&&base[i]%2===0)).slice(0,2);
}
for(const [id,r] of Object.entries(races).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR'))){
 const hint=r.bonus.flatMap((n,i)=>n?['+'+n+' '+names[i]]:[]).join(' · ');
 tile('race-buttons','race',id,[r.name,r.branch].filter(Boolean).join(' · '),id==='halfElf'?' +2 Carisma e +1 em dois atributos':hint,id=>{
  if(selectedRace!==id){selectedRace=id;if(selectedClass){options(true);show();}}
  go(2);
 });
}
for(const [id,c] of Object.entries(classes).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR'))){
 tile('class-buttons','class',id,c.name,c.priority.slice(0,2).map(i=>names[i]).join(' + '),id=>{
  if(!selectedRace)return;
  if(selectedClass!==id){selectedClass=id;recommend();options(true);show();}
  go(3);
 });
}
for(const tab of document.querySelectorAll('[data-step]'))tab.addEventListener('click',()=>go(Number(tab.dataset.step)));
go(1,false);
