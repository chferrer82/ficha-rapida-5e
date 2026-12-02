// Inventário da produção: node tools/class-art-queue.mjs > fila.json
import {races,classes,dragons,genderLabels} from '../rules.mjs';
import {getClassStory,classStoryOriginId} from '../class-stories.mjs';
import {classArtKeys} from '../class-art.mjs';
import {pathToFileURL} from 'node:url';

const originArt={
 human:'humano-padrao',humanVariant:'humano-variante',elf:'alto-elfo',woodElf:'elfo-da-floresta',drow:'drow',
 dwarf:'anao-das-colinas',mountainDwarf:'anao-da-montanha',halfling:'halfling-pes-leves',stoutHalfling:'halfling-robusto',
 gnome:'gnomo-das-rochas',forestGnome:'gnomo-da-floresta',halfElf:'meio-elfo',halfOrc:'meio-orc',tiefling:'tiefling',
};
const dragonArt={'Ouro':'dourado','Prata':'prateado'};
const normalized=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const options=[
 ...Object.keys(races).filter(s=>s!=='dragonborn').map(s=>[s,null]),
 ...['humanVariant','woodElf','drow','mountainDwarf','stoutHalfling','forestGnome'].map(s=>[s,null]),
 ...Object.keys(dragons).map(d=>['dragonborn',d])
];
export const rows=[];
for(const [race,dragon] of options){
 const origin=classStoryOriginId(race,dragon);
 const reference='assets/portraits/subraces/'+(dragon?'draconato-'+(dragonArt[dragon]??normalized(dragon)):originArt[race])+'.webp';
 for(const cls of Object.keys(classes)){
  const story=getClassStory(race,cls,dragon);
  if(!story)throw Error('Sem roteiro: '+origin+'/'+cls);
  for(const gender of Object.keys(genderLabels)){
   const key=origin+'/'+cls+'-'+gender;
   rows.push({
    origin,cls,gender,file:'assets/portraits/classes/'+key+'.webp',
    status:classArtKeys.includes(key)?'ilustrada':'pendente',
    reference,referenceHalf:gender==='masculino'?'esquerda':'direita',
    format:story.format,scene:story.scene,title:story.title,artDirection:story.artDirection,builds:story.builds
   });
  }
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 process.stdout.write(JSON.stringify(rows,null,2)+'\n');
}
