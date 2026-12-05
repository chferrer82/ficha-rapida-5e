import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {races,classes,dragons,genderLabels} from './rules.mjs';
import {getClassStory,classStoryOriginId} from './class-stories.mjs';
import {classArtKeys} from './class-art.mjs';

const options=new Map();
for(const race of [...Object.keys(races).filter(id=>id!=='dragonborn'&&id!=='human'),'woodElf','drow','mountainDwarf','stoutHalfling','forestGnome','humanVariant']){
 options.set(classStoryOriginId(race),[race,undefined]);
}
for(const dragon of Object.keys(dragons)){
 options.set(classStoryOriginId('dragonborn',dragon),['dragonborn',dragon]);
}
const dir=new URL('./assets/portraits/classes/',import.meta.url);
function dimensions(b){
 assert.equal(b.subarray(0,4).toString(),'RIFF');
 assert.equal(b.subarray(8,12).toString(),'WEBP');
 const variant=b.subarray(12,16).toString();
 if(variant==='VP8X')return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
 if(variant==='VP8L')return [1+(b.readUInt32LE(21)&0x3fff),1+((b.readUInt32LE(21)>>>14)&0x3fff)];
 assert.equal(variant,'VP8 ');
 return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];
}
test('o índice lista exatamente as cenas WebP e cada cena atende ao seu formato',()=>{
 const files=readdirSync(dir,{withFileTypes:true}).filter(e=>e.isDirectory()).flatMap(e=>
  readdirSync(new URL(e.name+'/',dir)).filter(n=>n.endsWith('.webp')).map(n=>e.name+'/'+n.slice(0,-5))
 ).sort();
 assert.deepEqual(classArtKeys,files);
 for(const key of files){
  const match=key.match(/^([^/]+)\/([^/]+)-(masculino|feminino)$/);
  assert.ok(match,key);
  const [,origin,id,gender]=match;
  assert.ok(options.has(origin)&&Object.hasOwn(classes,id)&&Object.hasOwn(genderLabels,gender),key);
  const [race,dragon]=options.get(origin);
  const story=getClassStory(race,id,dragon);
  assert.ok(story,key);
  const [w,h]=dimensions(readFileSync(new URL(key+'.webp',dir)));
  assert.ok(Math.min(w,h)>=640,key+' tem resolução pequena');
  if(story.format==='square')assert.equal(w,h,key+' deveria ser quadrada');
  else assert.ok(w/h>=1.25,key+' deveria ser paisagem');
 }
});
