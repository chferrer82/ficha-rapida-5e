import {sheetPublicKey} from './sheet-public-key.mjs';

const sheetCodePrefix='FR5E1';
const sheetUtf8=new TextEncoder();

function fileSegment(text,limit){
 return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,limit).replace(/-+$/,'')||'personagem';
}

function sheetBase64(data){
 return btoa(String.fromCharCode(...new Uint8Array(data))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}

export async function identifySheet({name,race,origin,className,level},date=new Date()){
 const suite=globalThis.crypto;
 const key=await suite.subtle.importKey('spki',Uint8Array.from(atob(sheetPublicKey),char=>char.charCodeAt(0)),
  {name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
 const secret=suite.getRandomValues(new Uint8Array(32));
 const iv=suite.getRandomValues(new Uint8Array(12));
 const aes=await suite.subtle.importKey('raw',secret,'AES-GCM',false,['encrypt']);
 const identity={nome:name||'Personagem',raca:race,origem:origin,classe:className,nivel:level,dataHora:date.toISOString()};
 const [wrapped,encrypted]=await Promise.all([
  suite.subtle.encrypt('RSA-OAEP',key,secret),
  suite.subtle.encrypt({name:'AES-GCM',iv,additionalData:sheetUtf8.encode(sheetCodePrefix)},aes,sheetUtf8.encode(JSON.stringify(identity)))
 ]);
 const metadata=[sheetCodePrefix,sheetBase64(wrapped),sheetBase64(iv),sheetBase64(encrypted)].join('.');
 const fingerprint=new Uint8Array(await suite.subtle.digest('SHA-256',sheetUtf8.encode(metadata)));
 const code=Array.from(fingerprint.slice(0,8),byte=>byte.toString(16).padStart(2,'0')).join('');
 const pad=part=>String(part).padStart(2,'0');
 const day=[date.getFullYear(),pad(date.getMonth()+1),pad(date.getDate())].join('-');
 const time=[pad(date.getHours()),pad(date.getMinutes()),pad(date.getSeconds())].join('-');
 const filename=[fileSegment(identity.nome,64),fileSegment(race,28),fileSegment(className,24),'nivel-'+level,day,time,code].join('_')+'.pdf';
 return {metadata,code,filename};
}
