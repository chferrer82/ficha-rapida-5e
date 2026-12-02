import {names,standard,initial,fighter} from './rules.mjs';
const fields=document.querySelector('#fields');
const button=document.querySelector('#export');
const result=document.querySelector('#result');
const inputs=names.map((name,i)=>{
 const label=document.createElement('label'),select=document.createElement('select');
 label.textContent=name;
 for(const n of standard) select.add(new Option(n,n,n===initial[i],n===initial[i]));
 label.append(select);fields.append(label);return select;
});
let sheet;
function refresh(){
 try{sheet=fighter(inputs.map(s=>Number(s.value)));
 result.textContent=sheet.hp+' PV · CA '+sheet.armorClass+' · Iniciativa '+sheet.initiative+' · Ataque '+sheet.attackBonus+' · Dano 1d8 + '+sheet.damageBonus;
 }catch(e){sheet=null;result.textContent=e.message}
 button.disabled=!sheet;
}
fields.addEventListener('change',refresh);
button.addEventListener('click',()=>{
 if(!sheet)return;
 const u=URL.createObjectURL(new Blob([JSON.stringify(sheet,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=u;a.download='ficha-rapida-5e.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(u),1000);
});
refresh();
