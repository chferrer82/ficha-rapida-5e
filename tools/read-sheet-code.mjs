import {constants,createDecipheriv,createHash,privateDecrypt} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

const [file,customKey]=process.argv.slice(2);
try{
 if(!file)throw Error('Uso: node tools/read-sheet-code.mjs ficha.pdf [caminho-da-chave.pem]');
 const key=customKey??join(process.env.LOCALAPPDATA,'FichaRapida5e','Segredos','ficha-pdf-private.pem');
 const text=readFileSync(file).toString('latin1');
 const token=text.match(/\/Keywords \((FR5E1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)\)/)?.[1];
 if(!token)throw Error('Esta ficha não contém um identificador compatível.');
 const [version,wrapped,iv,payload]=token.split('.');
 const secret=privateDecrypt({key:readFileSync(key),padding:constants.RSA_PKCS1_OAEP_PADDING,oaepHash:'sha256'},Buffer.from(wrapped,'base64url'));
 const ciphertext=Buffer.from(payload,'base64url');
 const decrypt=createDecipheriv('aes-256-gcm',secret,Buffer.from(iv,'base64url'),{authTagLength:16});
 decrypt.setAAD(Buffer.from(version));
 decrypt.setAuthTag(ciphertext.subarray(-16));
 const data=JSON.parse(Buffer.concat([decrypt.update(ciphertext.subarray(0,-16)),decrypt.final()]).toString('utf8'));
 const code=createHash('sha256').update(token).digest('hex').slice(0,16);
 console.log(JSON.stringify({codigo:code,...data},null,2));
}catch(error){
 console.error(error.message);
 process.exitCode=1;
}
