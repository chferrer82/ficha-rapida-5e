import test from 'node:test';
import assert from 'node:assert/strict';
import {races,classes,buildSheet,initial,mod,suggested,skillOptions,dragons} from './rules.mjs';
test('9 raças por 12 classes: 108 fichas válidas e exportáveis',()=>{
 assert.equal(Object.keys(races).length,9); assert.equal(Object.keys(classes).length,12);
 for(const raceId of Object.keys(races)) for(const classId of Object.keys(classes)){
  const s=buildSheet({raceId,classId});
  assert.equal(s.edition,2014);assert.equal(s.level,1);assert.ok(s.hp>=1);assert.ok(s.armorClass>=8);
  assert.equal(new Set(s.proficient).size,s.proficient.length);assert.equal(new Set(s.languages).size,s.languages.length);
  assert.equal(JSON.parse(JSON.stringify(s)).class,classes[classId].name);
 }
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
 for(const dragon of Object.keys(dragons))assert.equal(buildSheet({raceId:'dragonborn',dragon}).ancestry.dragon,dragon);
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
