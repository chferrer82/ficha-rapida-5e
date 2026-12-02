// A fila só avança quando o WebP validado entra no índice do projeto.
import {pathToFileURL} from 'node:url';
import {rows} from './class-art-queue.mjs';

const priority=['halfOrc','woodElf','mountainDwarf','dragonborn-bronze'];
const rank=origin=>{const i=priority.indexOf(origin);return i<0?priority.length:i;};

export function pendingPrompts(inventory){
 return inventory
  .filter(row=>row.status==='pendente')
  .sort((a,b)=>rank(a.origin)-rank(b.origin))
  .map(({origin,cls,gender,file,reference,referenceHalf,format,scene,title,artDirection,builds})=>{
   if((builds.length===1)!==(format==='square')||builds.length<1||builds.length>3){
    throw new Error('Formato ou número de estilos inválido: '+file);
   }
   const formatLabel=format==='square'?'quadrada 1:1':'horizontal 3:2';
   const cast=gender==='masculino'?'masculino':'feminino';
   const roles=builds.map((build,index)=>'Figura '+(index+1)+': '+build.name+' ('+build.role+'). '+build.look+' Atitude: '+build.personality).join(' ');
   const prompt=[
    'Gere uma única cena '+formatLabel+' de fantasia medieval realista para '+title+' ('+origin+', '+cls+').',
    'Mostre exatamente '+builds.length+' personagem(ns) principal(is) adulto(s) no elenco '+cast+'.',
    builds.length>1?'Use faces, silhuetas e equipamentos diferentes; as figuras interagem numa cena única, sem painéis.':'Um só protagonista, sem outros personagens.',
    'Use a metade '+referenceHalf+' de '+reference+' como referência do rosto da primeira figura. '+artDirection,
    'Ação: '+scene,
    roles,
    'Pintura a óleo digital cinematográfica, figurino medieval funcional e anatomia natural. Sem texto, moldura, logotipo ou violência gráfica.'
   ].join(' ');
   return {origin,cls,gender,file,reference,referenceHalf,format,figures:builds.length,prompt};
  });
}

export function promptLines(inventory,nextOnly=false){
 const pending=pendingPrompts(inventory);
 return (nextOnly?pending.slice(0,1):pending).map(row=>JSON.stringify(row)+'\n').join('');
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const args=process.argv.slice(2);
 if(args.length>1||(args.length===1&&args[0]!=='--next')){
  console.error('Uso: node tools/class-art-prompts.mjs [--next]');
  process.exitCode=2;
 }else{
  process.stdout.write(promptLines(rows,args[0]==='--next'));
 }
}
