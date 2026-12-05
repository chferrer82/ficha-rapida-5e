import test from 'node:test';
import assert from 'node:assert/strict';
import {generateCharacterName,genderLabels,raceFamily,raceProfile} from './rules.mjs';
import {races,classes,buildSheet as buildNew,subclasses,subclassOptions,racialIncreases,suggestRacialAssignments,assignRacialIncreases,initial,mod,suggested,skillOptions,dragons} from './rules.mjs';
test('9 raças por 13 classes: 117 fichas válidas e exportáveis',()=>{
 assert.equal(Object.keys(races).length,9); assert.equal(Object.keys(classes).length,13);
 for(const raceId of Object.keys(races)) for(const classId of Object.keys(classes)){
  const s=buildSheet({raceId,classId});
  assert.equal(s.edition,2014);assert.equal(s.level,1);assert.ok(s.hp>=1);assert.ok(s.armorClass>=8);
  assert.equal(new Set(s.proficient).size,s.proficient.length);assert.equal(new Set(s.languages).size,s.languages.length);
  assert.equal(JSON.parse(JSON.stringify(s)).class,classes[classId].name);
 }
});
test('artífice funciona nas 24 origens e só planeja a especialidade no nível 1',()=>{
 const origins=[...Object.keys(races).filter(id=>id!=='dragonborn'), 'humanVariant','woodElf','drow','mountainDwarf','stoutHalfling','forestGnome'].map(raceId=>({raceId}));
 origins.push(...Object.keys(dragons).map(dragon=>({raceId:'dragonborn',dragon})));
 assert.equal(origins.length,24);
 for(const origin of origins){
  for(const specialty of subclassOptions('artificer')){
   const sheet=buildNew({...origin,classId:'artificer',subclassId:specialty.id});
   assert.equal(sheet.spellcasting.prepared,2);
   assert.equal(sheet.spellcasting.slots,2);
   assert.equal(sheet.spellcasting.cantrips,2);
   assert.equal(sheet.spellcasting.ability,'Inteligência');
   assert.deepEqual(sheet.saveProficiencies,['Constituição','Inteligência']);
   assert.equal(sheet.subclass,'');
   assert.deepEqual(sheet.plannedSubclass,{name:specialty.name,level:3});
   assert.ok(sheet.equipment.includes('Ferramentas de ladrão'));
  }
 }
 assert.equal(buildNew({classId:'artificer',base:[15,14,13,8,12,10]}).spellcasting.prepared,1);
 assert.throws(()=>buildNew({classId:'artificer',subclassId:'champion'}),/não pertence/);
});
test('os nove patronos do Warlock entram em vigor no nível 1',()=>{
 const patrons=subclassOptions('warlock');
 assert.equal(patrons.length,9);
 assert.equal(new Set(patrons.map(p=>p.id)).size,9);
 for(const patron of patrons){
  const sheet=buildNew({classId:'warlock',subclassId:patron.id});
  assert.equal(sheet.subclass,patron.name);
  assert.equal(sheet.plannedSubclass,null);
  assert.ok(sheet.traits.includes(patron.trait));
  assert.equal(sheet.traits.some(t=>t.startsWith('Bênção do Obscuro')),patron.id==='fiend');
  assert.deepEqual(sheet.spellcasting.bonusCantrips,patron.bonusCantrips);
 }
 assert.throws(()=>buildNew({classId:'warlock'}),/Escolha a subclasse/);
});
test('nomes completos têm 64 combinações por gênero para cada raça',()=>{
 for(const raceId of Object.keys(races)){
  const genders=Object.keys(genderLabels).map(gender=>Array.from({length:64},(_,i)=>generateCharacterName(raceId,gender,'',()=>(i+.5)/64)));
  for(const names of genders){
   assert.equal(new Set(names).size,64);
   assert.ok(names.every(name=>/^\S+ .+$/.test(name)&&name.length<=80&&!name.includes('|')));
  }
  assert.equal(new Set(genders.flat()).size,128);
 }
 const first=generateCharacterName('human','feminino','',()=>0);
 assert.equal(generateCharacterName('humanVariant','feminino','',()=>0),first);
 assert.notEqual(generateCharacterName('human','feminino',first,()=>0),first);
 assert.throws(()=>generateCharacterName('elf','inválido'));
 assert.throws(()=>generateCharacterName('inválida','feminino'));
});
test('as cinco sub-raças adicionais são jogáveis e mantêm os aumentos de Tasha flexíveis',()=>{
 const cases=[
  ['woodElf','elf',[2,1],35,null],
  ['drow','elf',[2,1],30,'Luzes Dançantes'],
  ['mountainDwarf','dwarf',[2,2],25,null],
  ['stoutHalfling','halfling',[2,1],25,null],
  ['forestGnome','gnome',[2,1],25,'Ilusão Menor']
 ];
 for(const [raceId,family,amounts,speed,cantrip] of cases){
  const base=[15,14,13,12,10,8];
  const sheet=buildNew({raceId,base});
  assert.equal(raceFamily(raceId),family);
  assert.equal(sheet.subrace,raceProfile(raceId).branch);
  assert.equal(sheet.speedFeet,speed);
  assert.deepEqual(sheet.attributes,base);
  assert.deepEqual(racialIncreases(raceId),amounts);
  assert.equal(sheet.racialCantrip?.name??null,cantrip);
  assert.deepEqual(buildNew({raceId,base,racialAssignments:[4,5]}).attributes,[15,14,13,12,12,8+amounts[1]]);
  assert.equal(generateCharacterName(raceId,'feminino','',()=>0),generateCharacterName(family,'feminino','',()=>0));
  for(const classId of Object.keys(classes))assert.doesNotThrow(()=>buildNew({raceId,classId,subclassId:subclasses[classId].level===1?subclasses[classId].id:null}));
 }
 assert.equal(buildNew({raceId:'mountainDwarf',base:[8,10,15,14,13,12]}).speedFeet,25);
 assert.equal(buildNew({raceId:'dwarf'}).hp,buildNew({raceId:'mountainDwarf'}).hp+1);
 assert.ok(buildNew({raceId:'drow'}).proficient.includes('Percepção'));
 assert.ok(buildNew({raceId:'drow'}).traits.some(trait=>trait.includes('120 pés')));
 assert.ok(buildNew({raceId:'stoutHalfling'}).traits.some(trait=>trait.includes('resistência a dano de veneno')));
});
test('guerreiro humano inicial mantém números do protótipo',()=>{
 const s=buildSheet({base:initial});
 assert.deepEqual(s.attributes,[16,14,15,11,13,9]);
 assert.deepEqual([s.hp,s.armorClass,s.initiative,s.attackBonus,s.damageBonus],[12,18,2,5,5]);
});
test('armadura pesada exige Força 13, menos para anão',()=>{
 assert.equal(buildSheet({base:[10,15,14,13,12,8]}).speedFeet,20);
 assert.equal(buildSheet({base:[12,15,14,13,10,8]}).speedFeet,30);
 assert.equal(buildSheet({raceId:'dwarf',base:[10,15,14,13,12,8]}).speedFeet,25);
});
test('meio-elfo recebe dois bônus distintos e duas perícias extras',()=>{
 const s=buildSheet({raceId:'halfElf',halfBonus:[1,3],base:initial});
 assert.deepEqual(s.attributes,[15,14,14,11,12,10]);assert.equal(s.proficient.length,6);
 assert.throws(()=>buildSheet({raceId:'halfElf',halfBonus:[0,0]}));
 assert.throws(()=>buildSheet({raceId:'halfElf',halfBonus:[0,5]}));
});
test('anão das colinas e feiticeiro dracônico somam PV; CA dracônica inclui Destreza',()=>{
 const s=buildSheet({raceId:'dwarf',classId:'sorcerer',base:initial});
 assert.equal(s.hp,11);assert.equal(s.armorClass,14);
 assert.equal(s.spellcasting.slots,2);assert.ok(s.languages.includes('Dracônico'));
});
test('as dez ancestralidades de draconato têm sopro validado',()=>{
 for(const [dragon,[damage,area,save]] of Object.entries(dragons)){
  const ancestry=buildSheet({raceId:'dragonborn',dragon}).ancestry;
  assert.deepEqual([ancestry.dragon,ancestry.damage,ancestry.resistance,ancestry.area,ancestry.save],[dragon,damage,damage,area,save]);
 }
 const s=buildSheet({raceId:'dragonborn',dragon:'Azul'});
 assert.equal(s.ancestry.damage,'Elétrico');assert.equal(s.ancestry.dc,12);
 assert.throws(()=>buildSheet({raceId:'dragonborn',dragon:'inválido'}));
});
test('perícias já concedidas não entram duas vezes; especialização dobra só a proficiência',()=>{
 assert.ok(!skillOptions('elf','fighter').includes('Percepção'));
 assert.ok(!skillOptions('human','fighter').includes('Intuição'));
 const s=buildSheet({raceId:'elf',classId:'rogue'});
 assert.equal(s.skills['Furtividade'],s.modifiers[1]+4);
 assert.ok(s.proficient.includes('Percepção'));assert.equal(s.passivePerception,10+s.skills['Percepção']);
 assert.throws(()=>buildSheet({classSkills:['Atletismo','Atletismo']}));
});
test('conjuração por classe e traços de nível 1',()=>{
 assert.equal(buildSheet({classId:'ranger'}).spellcasting,null);
 assert.equal(buildSheet({classId:'paladin'}).spellcasting,null);
 const cleric=buildSheet({classId:'cleric'}).spellcasting;
 assert.equal(cleric.prepared,4);assert.equal(cleric.domainSpells.length,2);
 assert.equal(buildSheet({classId:'warlock'}).spellcasting.slots,1);
 assert.equal(buildSheet({classId:'wizard'}).spellcasting.suggestedSpells.length,6);
 assert.equal(buildSheet({raceId:'elf',highCantrip:'Luz'}).racialCantrip.name,'Luz');
});
test('distribuição padrão e CA sem armadura',()=>{
 assert.equal(mod(9),-1);assert.throws(()=>buildSheet({base:[15,15,14,13,12,10]}));
 const s=buildSheet({raceId:'elf',classId:'monk',base:suggested('monk')});
 assert.equal(s.armorClass,10+s.modifiers[1]+s.modifiers[4]);
 assert.equal(s.attackBonus,2+Math.max(s.modifiers[0],s.modifiers[1]));
});

// Ordens de referência do otimizador, adaptadas ao SRD aberto de nível 1.
test('prioridades de classe e atributos sugeridos',()=>{
 const p={barbarian:[0,2,1,4,5,3],bard:[5,1,2,4,3,0],cleric:[4,2,0,1,5,3],druid:[4,2,1,3,5,0],fighter:[0,2,1,4,3,5],monk:[1,4,2,0,3,5],paladin:[0,5,2,4,1,3],ranger:[1,4,2,0,3,5],rogue:[1,2,4,3,5,0],sorcerer:[5,2,1,4,3,0],warlock:[5,2,1,4,3,0],wizard:[3,2,1,4,5,0]};
 for(const [id,order] of Object.entries(p))assert.deepEqual(order.map(i=>suggested(id)[i]),[15,14,13,12,10,8],id);
});

// Regressões antigas usam a alocação original explicitamente, nunca como padrão do aplicativo.
function buildSheet(options={}){
 const id=options.raceId??'human',cid=options.classId??'fighter',r=races[id];
 const bonuses=id==='halfElf'?[5,...(options.halfBonus??[0,1])]:
  r.bonus.map((n,i)=>[n,i]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
 return buildNew({...options,racialAssignments:bonuses,subclassId:subclasses[cid].level===1?subclasses[cid].id:null});
}
test('Tasha: não há alocação automática; cada aumento tem um destino diferente',()=>{
 for(const id of Object.keys(races)){
  const s=buildNew({raceId:id,base:initial});
  assert.deepEqual(s.attributes,initial);
  assert.equal(s.racial.complete,false);
 }
 assert.deepEqual(racialIncreases('halfElf'),[2,1,1]);
 assert.deepEqual(racialIncreases('human'),[1,1,1,1,1,1]);
 assert.equal(buildNew({racialAssignments:[0,1,2,3,4,5]}).racial.complete,true);
 assert.deepEqual(buildNew({raceId:'dwarf',base:initial,racialAssignments:[3,5]}).attributes,[15,13,14,12,12,9]);
 assert.deepEqual(buildNew({raceId:'halfElf',base:initial,racialAssignments:[3,5,1]}).attributes,[15,14,14,12,12,9]);
 assert.equal(buildNew({raceId:'tiefling',racialAssignments:[2]}).racial.complete,false);
 assert.throws(()=>buildNew({raceId:'elf',racialAssignments:[3,3]}),/diferente/);
 assert.throws(()=>assignRacialIncreases('elf',[20,10,10,10,10,10],[0,1]),/20/);
});
test('subclasses do catálogo: escolha atual e planejamento futuro separados',()=>{
 assert.equal(Object.keys(subclasses).length,13);
 for(const [id,sub] of Object.entries(subclasses)){
  const s=buildNew({classId:id,subclassId:sub.id});
  assert.equal(s.subclass,sub.level===1?sub.name:'');
  assert.deepEqual(s.plannedSubclass,sub.level>1?{name:sub.name,level:sub.level}:null);
  if(sub.level>1)assert.deepEqual(s.traits,buildNew({classId:id}).traits);
  else assert.throws(()=>buildNew({classId:id}),/subclasse/);
 }
 assert.throws(()=>buildNew({classId:'wizard',subclassId:'champion'}),/não pertence/);
 assert.equal(buildNew({classId:'cleric',subclassId:'life'}).spellcasting.domainSpells.length,2);
});

test('as 118 subclasses estão vinculadas à classe e ao nível de entrada entre 1 e 5',()=>{
 let total=0;
 for(const id of Object.keys(classes)){
  const choices=subclassOptions(id);
  total+=choices.length;
  assert.equal(new Set(choices.map(s=>s.id)).size,choices.length);
  for(const sub of choices){
   assert.ok(sub.trait);
   for(let level=1;level<=5;level++){
    const sheet=buildNew({classId:id,subclassId:sub.id,level,abilityIncreases:level>=4?[classes[id].priority[0],classes[id].priority[0]]:[]});
    assert.equal(sheet.level,level);
    assert.equal(sheet.proficiency,level===5?3:2);
    assert.equal(sheet.subclass,level>=sub.level?sub.name:'');
    assert.equal(sheet.plannedSubclass?.name,level<sub.level?sub.name:undefined);
    assert.equal(sheet.subclassFeatures.length>0,level>=sub.level);
    assert.ok(sheet.advancementComplete);
   }
  }
 }
 assert.equal(total,118);
 assert.throws(()=>buildNew({classId:'fighter',level:3}),/subclasse/);
 assert.throws(()=>buildNew({classId:'fighter',subclassId:'champion',level:6}),/1 a 5/);
});

test('progressão calcula PV fixos, proficiência, ganhos de nível e tipos de conjuração',()=>{
 const fighter=buildNew({classId:'fighter',subclassId:'eldritch-knight',level:5,abilityIncreases:[2,2]});
 assert.equal(fighter.hp,49);
 assert.equal(fighter.hitDice,'5d10');
 assert.equal(fighter.xp,6500);
 assert.equal(fighter.saves.Constituição,6);
 assert.deepEqual(fighter.spellcasting.slotsByCircle,[3]);
 assert.ok(fighter.progress[3].features.some(text=>text.includes('Ataque Extra')));
 const warlock=buildNew({classId:'warlock',subclassId:'genie',level:5,pactBoon:'Tomo',specialtyValue:'Efreeti'});
 assert.deepEqual(warlock.spellcasting.slotsByCircle,[0,0,2]);
 assert.equal(warlock.spellcasting.pactCircle,3);
 assert.ok(warlock.spellcasting.expandedSpells.includes('Bola de Fogo'));
 assert.equal(warlock.pactBoon,'Tomo');
 assert.equal(warlock.advancementComplete,false);
 const cleric=buildNew({classId:'cleric',subclassId:'light',level:5,abilityIncreases:[4,4]});
 assert.deepEqual(cleric.spellcasting.slotsByCircle,[4,3,2]);
 assert.ok(cleric.spellcasting.domainSpells.includes('Bola de Fogo'));
 assert.ok(cleric.equipment.includes('Brunea'));
 assert.equal(cleric.subclassFeatures[1].level,2);
 const druid=buildNew({classId:'druid',subclassId:'land',level:5,specialtyValue:'Costa'});
 assert.ok(druid.spellcasting.specialtySpells.includes('Respirar na Água'));
 const paladin=buildNew({classId:'paladin',subclassId:'glory',level:5});
 assert.deepEqual(paladin.spellcasting.slotsByCircle,[4,2]);
 assert.ok(paladin.spellcasting.specialtySpells.includes('Arma Mágica'));
});

test('melhora modificadores da classe, sem aplicar a sugestão por conta própria',()=>{
 assert.deepEqual(suggestRacialAssignments('elf','wizard'),[2,3]);
 assert.deepEqual(suggestRacialAssignments('human','wizard'),[0,1,2,3,4,5]);
 for(const raceId of Object.keys(races))for(const classId of Object.keys(classes)){
  const result=assignRacialIncreases(raceId,suggested(classId),suggestRacialAssignments(raceId,classId));
  assert.equal(result.complete,true);
 }
});

test('Humano variante recebe dois +1 distintos, perícia e talento, sem afetar humano padrão',()=>{
 const draft=buildNew({raceId:'humanVariant',base:initial});
 assert.deepEqual(draft.attributes,initial);assert.deepEqual(draft.racial.increases,[1,1]);assert.equal(draft.feat.ready,false);
 const v=buildNew({raceId:'humanVariant',base:initial,racialAssignments:[3,5],extraSkills:['Arcanismo'],variantFeat:'grappler'});
 assert.deepEqual(v.attributes,[15,13,14,11,12,9]);assert.equal(v.proficient.length,5);assert.ok(v.proficient.includes('Arcanismo'));
 assert.equal(v.feat.ready,true);assert.equal(v.languages.length,4);assert.equal(v.subrace,'');
 assert.equal(buildNew({raceId:'humanVariant',classId:'wizard',variantFeat:'grappler'}).feat.ready,false);
 assert.equal(buildNew({raceId:'humanVariant',variantFeat:'manual',variantFeatName:'Aprovado pela mesa'}).feat.mode,'manual');
 assert.throws(()=>buildNew({raceId:'humanVariant',racialAssignments:[3,3]}),/diferente/);
 assert.equal(buildNew().feat,null);assert.equal(buildNew().racial.increases.length,6);
});
