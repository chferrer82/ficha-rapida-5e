import assert from 'node:assert/strict';
import {test} from 'node:test';
import {classes, dragons, races, raceProfile} from './rules.mjs';
import {getClassStory,classStoryOriginId} from './class-stories.mjs';

const origins=[
 ...Object.keys(races).filter(id=>id!=='dragonborn').map(id=>[id]),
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
 assert.equal(origins.length,24);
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
 for(const params of [['unknown','fighter'],['human','unknown'],['dragonborn','warlock'],['dragonborn','bard','Inválido'],['__proto__','wizard'],['human','constructor']])assert.equal(getClassStory(...params),null);
});
