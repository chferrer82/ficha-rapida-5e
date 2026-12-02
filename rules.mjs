export const names=['Força','Destreza','Constituição','Inteligência','Sabedoria','Carisma'];
export const standard=[15,14,13,12,10,8];
export const initial=[15,13,14,10,12,8];
export const mod=n=>Math.floor((n-10)/2);
export function fighter(base){
 if (!Array.isArray(base) || base.length!==6 || base.some(n=>!standard.includes(n)) || new Set(base).size!==6) throw Error('Use cada valor da distribuição padrão uma vez.');
 const attributes=base.map(n=>n+1);
 const modifiers=attributes.map(mod);
 const [str,dex,con]=modifiers;
 return {edition:2014,level:1,race:'Humano',class:'Guerreiro',background:'Acólito',base:[...base],attributes,modifiers,
 proficiency:2,hp:10+con,initiative:dex,armorClass:18,speedFeet:30,attackBonus:2+str,damageBonus:2+str,
 saves:{strength:2+str,constitution:2+con},equipment:['Cota de malha','Escudo','Espada longa'],style:'Duelismo'};
}
