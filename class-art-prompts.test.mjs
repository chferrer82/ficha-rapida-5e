import test from 'node:test';
import assert from 'node:assert/strict';
import {rows} from './tools/class-art-queue.mjs';
import {pendingPrompts,promptLines} from './tools/class-art-prompts.mjs';

test('catálogo de arte é uma fila de 576 prompts distintos, um por arquivo e linha',()=>{
 const catalog=rows.map(r=>({...r,status:'pendente'}));
 const jobs=promptLines(catalog).trimEnd().split('\n').map(line=>JSON.parse(line));
 assert.equal(jobs.length,576);
 assert.equal(new Set(jobs.map(j=>j.file)).size,576);
 assert.equal(new Set(jobs.map(j=>j.prompt)).size,576);
 assert.equal(jobs[0].origin,'halfOrc');
 for(const job of jobs){
  assert.equal(job.figures===1,job.format==='square');
  assert.ok(job.referenceHalf==='esquerda'||job.referenceHalf==='direita');
 }
});

test('um arquivo ilustrado avança a fila; sem arquivo novo a linha é mantida; fila vazia termina',()=>{
 const fresh=rows.map(r=>({...r,status:'pendente'}));
 const first=JSON.parse(promptLines(fresh,true));
 assert.deepEqual(JSON.parse(promptLines(fresh,true)),first);
 const advanced=fresh.map(r=>r.file===first.file?{...r,status:'ilustrada'}:r);
 assert.equal(pendingPrompts(advanced).length,pendingPrompts(fresh).length-1);
 assert.notEqual(JSON.parse(promptLines(advanced,true)).file,first.file);
 assert.equal(promptLines(rows.map(r=>({...r,status:'ilustrada'})),true),'');
});
