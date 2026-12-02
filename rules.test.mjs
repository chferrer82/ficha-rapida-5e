import test from 'node:test';
import assert from 'node:assert/strict';
import {fighter,initial,mod} from './rules.mjs';
test('calcula guerreiro humano de nível 1',()=>{
 const s=fighter(initial);
 assert.deepEqual(s.attributes,[16,14,15,11,13,9]);
 assert.deepEqual([s.hp,s.armorClass,s.initiative,s.attackBonus,s.damageBonus],[12,18,2,5,5]);
});
test('arredonda modificador negativo para baixo',()=>assert.equal(mod(9),-1));
test('rejeita repetição e valores fora da distribuição',()=>{
 assert.throws(()=>fighter([15,15,14,13,12,10]));
 assert.throws(()=>fighter([16,14,13,12,10,8]));
});
