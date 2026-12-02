// Salva a imagem da primeira linha; não aceita pular nem sobrescrever outra cena.
import {copyFileSync,constants,existsSync,mkdirSync,mkdtempSync,rmSync,rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {rows} from './class-art-queue.mjs';
import {pendingPrompts} from './class-art-prompts.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const next=pendingPrompts(rows)[0];
const args=process.argv.slice(2);
if(next){
 if(args.length!==2||args[0]!==next.file)throw Error('Uso: node tools/class-art-save-next.mjs '+next.file+' <imagem-original>');
 const source=resolve(args[1]);
 const destination=join(root,next.file);
 if(existsSync(destination))throw Error('O destino já existe: revise-o e reindexe antes de prosseguir.');
 const probe=execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','json',source],{encoding:'utf8'});
 const size=JSON.parse(probe).streams[0];
 if(!size||Math.min(size.width,size.height)<640||
    (next.format==='square'?size.width!==size.height:size.width/size.height<1.25)){
  throw Error('Resolução ou enquadramento incorreto. A linha continua pendente.');
 }
 const temp=mkdtempSync(join(tmpdir(),'ficha-arte-'));
 try{
  const webp=join(temp,'verificada.webp');
  execFileSync('ffmpeg',['-v','error','-i',source,'-frames:v','1','-c:v','libwebp','-quality','88',webp],{stdio:'inherit'});
  mkdirSync(dirname(destination),{recursive:true});
  copyFileSync(webp,destination,constants.COPYFILE_EXCL);
  execFileSync('python',['tools/index_class_art.py'],{cwd:root,stdio:'inherit'});
  console.log('Salva: '+next.file);
 }finally{
  rmSync(join(temp,'verificada.webp'),{force:true});
  rmdirSync(temp);
 }
}
