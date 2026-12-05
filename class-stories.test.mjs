import assert from 'node:assert/strict';
import {test} from 'node:test';
import {classes, dragons, races, raceProfile, subclassOptions} from './rules.mjs';
import {getClassStory,classStoryOriginId} from './class-stories.mjs';
import {getWarlockPatronStory} from './warlock-patron-stories.mjs';

const origins=[
 ...Object.keys(races).filter(id=>id!=='dragonborn'&&id!=='human').map(id=>[id]),
 ...['humanVariant','mountainDwarf','woodElf','drow','stoutHalfling','forestGnome'].map(id=>[id]),
 ...Object.keys(dragons).map(dragon=>['dragonborn',dragon]),
];

test('todas as origens jogáveis oferecem todas as classes, sem textos duplicados',()=>{
 const descriptions=new Set(), personalities=new Set(), scenes=new Set(), quotes=new Set();
 for(const [race,dragon] of origins){
  assert.ok(raceProfile(race),race);
  for(const id of Object.keys(classes)){
   const story=getClassStory(race,id,dragon);
   const key=classStoryOriginId(race,dragon)+'/'+id;
   assert.ok(story,key);
   for(const field of ['originId','title','voice','description','personality','scene','quote']){
    assert.equal(typeof story[field],'string',key+'/'+field);
    assert.ok(story[field].trim(),key+'/'+field);
    assert.doesNotMatch(story[field],/undefined|�/,key+'/'+field);
   }
   assert.notEqual(story.description,story.personality,key);
   descriptions.add(story.description);
   personalities.add(story.personality);
   scenes.add(story.scene);
   assert.match(story.quote,/[.!?]$/,key);
   quotes.add(story.quote);
   assert.ok(story.builds.length>=1&&story.builds.length<=3,key);
   assert.equal(story.format,story.builds.length===1?'square':'landscape',key);
   assert.equal(new Set(story.builds.map(build=>build.id)).size,story.builds.length,key);
   for(const build of story.builds)for(const field of ['id','name','role','look','personality'])assert.ok(build[field].trim(),key+'/'+field);
  }
 }
 for(const field of [descriptions,personalities,scenes,quotes])assert.equal(field.size,origins.length*Object.keys(classes).length);
 assert.equal(origins.length,23);
});

test('cada origem tem uma fala e um pacto próprios para cada patrono de Warlock',()=>{
 const quotes=new Set(),pacts=new Set();
 for(const [race,dragon] of origins)for(const patron of subclassOptions('warlock')){
  const story=getWarlockPatronStory(race,dragon,patron.id);
  assert.ok(story?.patron&&story.bond);
  assert.equal(story.later.length,3);
  quotes.add(story.quote);pacts.add(story.example);
 }
 assert.equal(quotes.size,207);
 assert.equal(pacts.size,207);
 assert.equal(getWarlockPatronStory('human',null,'fiend'),null);
 assert.equal(getWarlockPatronStory('dragonborn','Ouro','constructor'),null);
});
test('roteiros de estreia pedem as formações e silhuetas planejadas',()=>{
 const mage=getClassStory('halfOrc','wizard'), fighter=getClassStory('halfOrc','fighter');
 assert.equal(mage.format,'square');
 assert.match(mage.builds[0].look,/porte leve/i);
 assert.equal(fighter.format,'landscape');
 assert.deepEqual(fighter.builds.map(build=>build.id),['duas-maos','escudo','arqueiro']);
 assert.equal(getClassStory('woodElf','ranger').builds.length,2);
 assert.equal(getClassStory('mountainDwarf','wizard').format,'square');
 assert.equal(getClassStory('dragonborn','barbarian','Bronze').format,'square');
 assert.equal(classStoryOriginId('dragonborn','Latão'),'dragonborn-latao');
});

test('não reaproveita outra ancestralidade para ids inválidos',()=>{
 for(const params of [['unknown','fighter'],['human','fighter'],['humanVariant','unknown'],['dragonborn','warlock'],['dragonborn','bard','Inválido'],['__proto__','wizard'],['humanVariant','constructor']])assert.equal(getClassStory(...params),null);
});
