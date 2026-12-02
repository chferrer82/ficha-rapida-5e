// Motor do nível 1: dados públicos SRD 5.1, sem consulta a bases locais.
export const names=['Força','Destreza','Constituição','Inteligência','Sabedoria','Carisma'];
export const standard=[15,14,13,12,10,8];
export const initial=[15,13,14,10,12,8];
export const mod=n=>Math.floor((n-10)/2);
const race=(name,branch,bonus,speed,size,traits,languages)=>({name,branch,bonus,speed,size,traits:traits.split('|'),languages:languages.split('|')});
export const races={
 human:race('Humano','',[1,1,1,1,1,1],30,'Médio','Aumentos raciais: seis +1 em atributos distintos','Comum'),
 dwarf:race('Anão','Colinas',[0,0,2,0,1,0],25,'Médio','Visão no escuro 60 pés|Resiliência anã|Treinamento de combate anão|Conhecimento de pedras|Tenacidade anã: +1 PV por nível','Comum|Anão'),
 elf:race('Elfo','Alto Elfo',[0,2,0,1,0,0],30,'Médio','Visão no escuro 60 pés|Sentidos aguçados: Percepção|Ancestralidade feérica|Transe|Treinamento com armas élficas','Comum|Élfico'),
 halfling:race('Halfling','Pés Leves',[0,2,0,0,0,1],25,'Pequeno','Sortudo|Bravo|Agilidade halfling|Furtividade natural','Comum|Halfling'),
 dragonborn:race('Draconato','',[2,0,0,0,0,1],30,'Médio','Ancestralidade dracônica|Arma de sopro|Resistência ao tipo de dano da ascendência','Comum|Dracônico'),
 gnome:race('Gnomo','Rochas',[0,0,1,2,0,0],25,'Pequeno','Visão no escuro 60 pés|Astúcia gnômica|Conhecimento de artífice|Engenhocas','Comum|Gnômico'),
 halfElf:race('Meio-elfo','',[0,0,0,0,0,2],30,'Médio','Visão no escuro 60 pés|Ancestralidade feérica|Versatilidade em perícias','Comum|Élfico'),
 halfOrc:race('Meio-orc','',[2,0,1,0,0,0],30,'Médio','Visão no escuro 60 pés|Ameaçador: Intimidação|Resistência implacável|Ataques selvagens','Comum|Orc'),
 tiefling:race('Tiefling','',[0,0,0,1,0,2],30,'Médio','Visão no escuro 60 pés|Resistência a fogo|Legado infernal: Taumaturgia (Carisma)','Comum|Infernal')
};
// Variante opcional das Regras Básicas de 2014, separada das 9 raças do SRD.
const variantHumanProfile=race('Humano variante','',[1,1,0,0,0,0],30,'Médio','Variante humana: perícia e talento, com permissão do mestre','Comum');
const alternateOrigins={
 woodElf:{family:'elf',profile:race('Elfo','Elfo da Floresta',[0,2,0,0,1,0],35,'Médio','Visão no escuro 60 pés|Sentidos aguçados: Percepção|Ancestralidade feérica|Transe|Treino com espadas longa e curta e arcos longo e curto|Máscara da Natureza: pode tentar se esconder com obscurecimento leve causado por fenômenos naturais','Comum|Élfico')},
 drow:{family:'elf',profile:race('Elfo','Drow',[0,2,0,0,0,1],30,'Médio','Visão no escuro 120 pés|Sentidos aguçados: Percepção|Ancestralidade feérica|Transe|Treino com rapieira, espada curta e besta de mão|Sensibilidade à luz solar direta: desvantagem em ataques e em Percepção visual sob as condições do traço|Magia drow: Luzes Dançantes no nível 1; Fogo das Fadas no 3 e Escuridão no 5 (essa ficha é só nível 1)','Comum|Élfico')},
 mountainDwarf:{family:'dwarf',profile:race('Anão','Anão da Montanha',[2,0,2,0,0,0],25,'Médio','Visão no escuro 60 pés|Resiliência anã|Treinamento de combate anão|Conhecimento de pedras|Treinamento com armaduras leves e médias','Comum|Anão')},
 stoutHalfling:{family:'halfling',profile:race('Halfling','Robusto',[0,2,1,0,0,0],25,'Pequeno','Sortudo|Bravo|Agilidade halfling|Resiliência robusta: vantagem contra veneno em salvaguardas e resistência a dano de veneno','Comum|Halfling')},
 forestGnome:{family:'gnome',profile:race('Gnomo','Gnomo da Floresta',[0,1,0,2,0,0],25,'Pequeno','Visão no escuro 60 pés|Astúcia gnômica|Ilusão natural: Ilusão Menor|Pode comunicar ideias simples a bestas Pequenas ou menores por sons e gestos','Comum|Gnômico')}
};
export function raceFamily(id){return id==='humanVariant'?'human':Object.hasOwn(alternateOrigins,id)?alternateOrigins[id].family:id;}
export function raceProfile(id){return id==='humanVariant'?variantHumanProfile:Object.hasOwn(alternateOrigins,id)?alternateOrigins[id].profile:Object.hasOwn(races,id)?races[id]:null;}
export function extraLanguageSlots(id){return ['human','humanVariant','elf','halfElf'].includes(id)?3:2;}
export const genderLabels=Object.freeze({masculino:'Masculino',feminino:'Feminino'});
// Vocabulário autoral: casas, clãs e epítetos em vez de nomes de personagens publicados.
const namePools={
 human:['Ademar Alaric Breno Dário Estevan Leandro Martim Tomás','Amália Celina Elara Estela Helena Isadora Leonor Olívia','Alvarenga Campoverde do|Vale Ferrabrava Monteclaro Pedralta Ribeiral Valevento'],
 dwarf:['Baldrek Barund Brottin Durnak Grunnar Keldrim Torbek Vondur','Baldria Brunhild Dagmara Dorna Grunda Helgri Keldra Thordis','Barbaforte Bigornaferro Braçopedra Braseiro Escudorrocha Martelobre Pedraâmbar Punhodebronze'],
 elf:['Aeloran Aevran Caelir Eloth Faelren Ithiren Naevor Thalvar','Aelith Aeryna Caelys Elariel Faelwen Ithilva Naevira Thalíria','Alvorecer Brumalunar Canto|das|Folhas Estrela-d’Água Folha|de|Prata Lumeverde Silvamansa Ventolume'],
 halfling:['Balin Berto Dito Fino Jori Milo Nilo Timo','Amora Beli Cora Dália Lila Mira Rosa Tessa','Amendoim BolodeMel Campodetrigo da|Colina Flor-de-Nabo PédeAmora Pãoquente Vinharosa'],
 gnome:['Bimbit Crelpin Fizzel Gnimor Nackrin Pimbor Tinket Zobbin','Bimbea Crella Fizzia Gnimette Nackreli Pippa Tinka Zobina','Botão-de-Lata Chavepipa Engrenel Faíscafina Molatorta Pênduluz Rebiteiro Tique-Roda'],
 dragonborn:['Arzhan Balazyr Darrhun Gheskar Krivar Rhogash Saryx Varkesh','Akrysa Daaria Heshira Kavra Nysara Rhasha Savyra Thavira','Ashvar Braseon Drakhazar Ignivar Kharax Saryndar Vareshyr Zarkath'],
 halfElf:['Aevan Caelan Corin Darian Edrin Faelen Lorian Tavren','Aelina Caella Coriel Daria Elaris Liora Miriel Tavina','Bosqueclaro Brancavale das|Faias Estelamar Halvern Montalva Orvalheira Silva-luar'],
 halfOrc:['Aruk Brann Durg Ghar Karg Murog Rovan Thok','Arka Brakka Dura Ghara Korga Mura Rova Thoka','Braçoforte da|Franja Dentepedra Ferropardo Garra-de-Ferro Punhoforte Rochedo Valeescuro'],
 tiefling:['Azael Azren Caldris Damar Kael Malver Nerez Veyran','Azara Caldria Damira Kaelis Malvira Nerissa Nyxara Veyra','Brasa Vespera Chamaescura do|Crepúsculo Noitefria Rubrassombra Sombrafina Veludo']
};
export function generateCharacterName(raceId,gender,previous='',random=Math.random){
 const family=raceFamily(raceId);
 if(!Object.hasOwn(namePools,family)||!Object.hasOwn(genderLabels,gender))throw Error('Escolha raça e gênero para gerar o nome.');
 const pool=namePools[family];
 const first=pool[gender==='masculino'?0:1].split(' '), last=pool[2].split(' ');
 const pick=Math.floor(random()*first.length*last.length);
 const full=i=>first[Math.floor(i/last.length)]+' '+last[i%last.length].replaceAll('|',' ');
 const name=full(pick);
 return name===previous.trim()?full((pick+1)%(first.length*last.length)):name;
}
const skillMap={
 'Acrobacia':1,'Adestrar Animais':4,'Arcanismo':3,'Atletismo':0,'Atuação':5,'Enganação':5,'Furtividade':1,'História':3,'Intimidação':5,'Intuição':4,'Investigação':3,'Medicina':4,'Natureza':3,'Percepção':4,'Persuasão':5,'Prestidigitação':1,'Religião':3,'Sobrevivência':4
};
export const skills=Object.keys(skillMap);
export const languages=['Anão','Élfico','Gigante','Gnômico','Goblin','Halfling','Orc','Abissal','Celestial','Dracônico','Infernal','Primordial','Silvestre','Subcomum','Dialeto Subterrâneo'];
export const dragons={
 'Azul':['Elétrico','linha de 5 × 30 pés','Destreza'],'Branco':['Frio','cone de 15 pés','Constituição'],
 'Negro':['Ácido','linha de 5 × 30 pés','Destreza'],'Verde':['Veneno','cone de 15 pés','Constituição'],
 'Vermelho':['Fogo','cone de 15 pés','Destreza'],'Bronze':['Elétrico','linha de 5 × 30 pés','Destreza'],
 'Cobre':['Ácido','linha de 5 × 30 pés','Destreza'],'Latão':['Fogo','linha de 5 × 30 pés','Destreza'],
 'Ouro':['Fogo','cone de 15 pés','Destreza'],'Prata':['Frio','cone de 15 pés','Constituição']
};
export const highCantrips=['Mãos Mágicas','Raio de Fogo','Luz','Ilusão Menor','Prestidigitação Arcana','Raio de Gelo','Toque Chocante','Toque Necrótico','Proteção contra Lâminas','Consertar','Mensagem','Rajada de Veneno','Ataque Certeiro','Globos de Luz','Salpico Ácido'];
// Equipamento abaixo é uma seleção inicial de combate, não o inventário integral.
const cls=(name,hp,saves,priority,armor,shield,weapon,die,skillList,skillCount,traits,subclass='',spell=null)=>({name,hp,saves,priority,armor,shield,weapon,die,skills:skillList==='*'?skills:skillList.split('|'),skillCount,traits:traits.split('|'),subclass,spell});
export const classes={
 barbarian:cls('Bárbaro',12,[0,2],[0,2,1,4,5,3],'unarmored',false,'Machado grande','1d12','Atletismo|Sobrevivência|Adestrar Animais|Intimidação|Natureza|Percepção',2,'Fúria: 2 usos por descanso longo; +2 dano corpo a corpo com Força enquanto em fúria|Defesa sem armadura'),
 bard:cls('Bardo',8,[1,5],[5,1,2,4,3,0],'leather',false,'Rapieira','1d8','*',3,'Inspiração de bardo d6|Conjuração','',[5,2,2,4,'conhecidas']),
 cleric:cls('Clérigo',8,[4,5],[4,2,0,1,5,3],'chain',true,'Maça','1d6','Medicina|Persuasão|História|Intuição|Religião',2,'Conjuração|Proficiência com armadura pesada|Discípulo da Vida','Domínio da Vida',[4,2,3,0,'preparadas']),
 druid:cls('Druida',8,[3,4],[4,2,1,3,5,0],'leather',true,'Cimitarra','1d6','Natureza|Sobrevivência|Arcanismo|Adestrar Animais|Intuição|Medicina|Percepção|Religião',2,'Conjuração|Idioma druídico|Escudo de madeira','',[4,2,2,0,'preparadas']),
 fighter:cls('Guerreiro',10,[0,2],[0,2,1,4,3,5],'chain',true,'Espada longa','1d8','Atletismo|Percepção|Acrobacia|Adestrar Animais|História|Intuição|Intimidação|Sobrevivência',2,'Estilo de luta: Duelismo|Retomar o Fôlego'),
 monk:cls('Monge',8,[0,1],[1,4,2,0,3,5],'unarmored',false,'Bordão','1d8','Acrobacia|Furtividade|Atletismo|História|Intuição|Religião',2,'Defesa sem armadura|Artes marciais: ataque desarmado d4'),
 paladin:cls('Paladino',10,[4,5],[0,5,2,4,1,3],'chain',true,'Espada longa','1d8','Atletismo|Persuasão|Intuição|Intimidação|Medicina|Religião',2,'Sentido Divino|Cura pelas Mãos: reserva de 5 PV'),
 ranger:cls('Patrulheiro',10,[0,1],[1,4,2,0,3,5],'scale',false,'Arco longo','1d8','Percepção|Sobrevivência|Furtividade|Adestrar Animais|Atletismo|Intuição|Investigação|Natureza',3,'Inimigo Favorito|Explorador Natural'),
 rogue:cls('Ladino',8,[1,3],[1,2,4,3,5,0],'leather',false,'Rapieira','1d8','Furtividade|Percepção|Acrobacia|Prestidigitação|Atletismo|Enganação|Intimidação|Intuição|Investigação|Atuação|Persuasão',4,'Especialização (Expertise)|Ataque Furtivo 1d6|Gíria de ladrão'),
 sorcerer:cls('Feiticeiro',6,[2,5],[5,2,1,4,3,0],'unarmored',false,'Besta leve','1d8','Arcanismo|Persuasão|Enganação|Intuição|Intimidação|Religião',2,'Conjuração|Resiliência Dracônica: +1 PV e CA base 13 sem armadura','Linhagem Dracônica',[5,2,4,2,'conhecidas']),
 warlock:cls('Bruxo',8,[4,5],[5,2,1,4,3,0],'leather',false,'Besta leve','1d8','Arcanismo|Intimidação|Enganação|História|Investigação|Natureza|Religião',2,'Magia de Pacto: recupera espaço em descanso curto ou longo|Bênção do Obscuro','O Corruptor',[5,1,2,2,'conhecidas']),
 wizard:cls('Mago',6,[3,4],[3,2,1,4,5,0],'unarmored',false,'Adaga','1d4','Arcanismo|Investigação|História|Intuição|Medicina|Religião',2,'Conjuração|Grimório|Recuperação Arcana','',[3,2,3,6,'grimório'])
};
// Catálogo aberto do SRD 5.1. O nível inicial da subclasse não altera o nível da ficha.
export const subclasses={
 barbarian:{id:'berserker',name:'Caminho do Berserker',level:3},
 bard:{id:'lore',name:'Colégio do Conhecimento',level:3},
 cleric:{id:'life',name:'Domínio da Vida',level:1},
 druid:{id:'land',name:'Círculo da Terra',level:2},
 fighter:{id:'champion',name:'Campeão',level:3},
 monk:{id:'open-hand',name:'Caminho da Mão Aberta',level:3},
 paladin:{id:'devotion',name:'Juramento de Devoção',level:3},
 ranger:{id:'hunter',name:'Caçador',level:3},
 rogue:{id:'thief',name:'Ladrão',level:3},
 sorcerer:{id:'draconic',name:'Linhagem Dracônica',level:1},
 warlock:{id:'fiend',name:'O Corruptor',level:1},
 wizard:{id:'evocation',name:'Escola de Evocação',level:2}
};
// Preserve cada aumento como uma unidade: o +2 não pode virar dois +1.
export function racialIncreases(raceId){
 const profile=raceProfile(raceId);
 if(!profile)throw Error('Selecione uma raça válida.');
 return raceId==='halfElf'?[2,1,1]:profile.bonus.filter(n=>n>0).sort((a,b)=>b-a);
}
export function assignRacialIncreases(raceId,base,destinations=[]){
 const increases=racialIncreases(raceId);
 if(!Array.isArray(destinations)||destinations.length>increases.length)throw Error('Quantidade de aumentos raciais inválida.');
 const assignments=Array.from({length:increases.length},(_,i)=>destinations[i]??null);
 const selected=assignments.filter(n=>n!==null);
 if(selected.some(n=>!Number.isInteger(n)||n<0||n>5))throw Error('Destino de aumento racial inválido.');
 if(new Set(selected).size!==selected.length)throw Error('Use um atributo diferente para cada aumento racial.');
 const bonus=Array(6).fill(0);
 assignments.forEach((target,i)=>{if(target!==null){if(base[target]+increases[i]>20)throw Error('O atributo não pode passar de 20.');bonus[target]=increases[i];}});
 return {increases,assignments,bonus,complete:selected.length===increases.length};
}
// Maximiza os modificadores na ordem da classe; valores totais só desempatam.
export function suggestRacialAssignments(raceId,classId,base=suggested(classId)){
 const amounts=racialIncreases(raceId),order=classes[classId].priority;
 if(amounts.length===6)return [0,1,2,3,4,5];
 let best=null,rank=null;
 const visit=(picked)=>{
  if(picked.length===amounts.length){
   const b=assignRacialIncreases(raceId,base,picked).bonus;
   const values=order.map(i=>base[i]+b[i]);
   const candidate=[...values.map(mod),...values];
   const index=rank?candidate.findIndex((x,i)=>x!==rank[i]):-1;
   if(!rank||(index>=0&&candidate[index]>rank[index])){best=picked;rank=candidate;}
   return;
  }
  for(const i of order)if(!picked.includes(i)&&base[i]+amounts[picked.length]<=20)visit([...picked,i]);
 };
 visit([]);
 return best??[];
}
const agileWeapons=new Set(['Rapieira','Cimitarra','Adaga']);
const rangedWeapons=new Set(['Arco longo','Besta leve']);
const bgSkills=['Intuição','Religião'];
export function suggested(classId){
 const c=classes[classId];
 if(!c) throw Error('Escolha uma classe válida.');
 const scores=[];
 c.priority.forEach((index,i)=>{scores[index]=standard[i]});
 return scores;
}
export function skillOptions(raceId,classId){
 const blocked=[...bgSkills,...(raceFamily(raceId)==='elf'?['Percepção']:raceId==='halfOrc'?['Intimidação']:[])];
 if(!classes[classId]) return [];
 return classes[classId].skills.filter(s=>!blocked.includes(s));
}
const uniqueList=(items,allowed,count)=>Array.isArray(items)&&items.length===count&&new Set(items).size===count&&items.every(x=>allowed.includes(x));
const baseSorcererTrait=(traits,dragon)=>traits.push('Ancestral dracônico: '+dragon+'; aprende Dracônico');
const spellPresets={
 bard:[['Mãos Mágicas','Ilusão Menor'],['Palavra Curativa','Curar Ferimentos','Onda Trovejante','Enfeitiçar Pessoa']],
 cleric:[['Orientação','Luz','Chama Sagrada'],['Palavra Curativa','Escudo da Fé','Raio Guiador','Santuário']],
 druid:[['Bordão Místico','Orientação'],['Constrição','Palavra Curativa','Curar Ferimentos','Névoa Obscurecente']],
 sorcerer:[['Raio de Fogo','Mãos Mágicas','Ilusão Menor','Prestidigitação Arcana'],['Escudo Arcano','Mísseis Mágicos']],
 warlock:[['Rajada Mística','Ilusão Menor'],['Armadura de Agathys','Repreensão Infernal']],
 wizard:[['Raio de Fogo','Mãos Mágicas','Ilusão Menor'],['Armadura Arcana','Mísseis Mágicos','Escudo Arcano','Detectar Magia','Sono','Encontrar Familiar']]
};
const armorNames={chain:'Cota de malha',scale:'Brunea',leather:'Armadura de couro'};
export function buildSheet(options={}){
 const {raceId='human',classId='fighter',base=suggested(classId),name='',racialAssignments=[],subclassId=null,dragon='Vermelho',highCantrip='Mãos Mágicas',sorceryDragon='Vermelho'}=options;
 const r=raceProfile(raceId);
 const c=Object.hasOwn(classes,classId)?classes[classId]:null;
 if(!r||!c) throw Error('Selecione raça e classe válidas.');
 if(!uniqueList(base,standard,6)) throw Error('Use cada valor da distribuição padrão uma vez.');
 const subclass=subclasses[classId];
 if(subclassId!==null&&subclass.id!==subclassId)throw Error('A subclasse não pertence à classe escolhida.');
 if(subclass.level===1&&subclassId===null)throw Error('Escolha a subclasse para esta classe de nível 1.');
 const activeSubclass=subclass.level===1?subclass.name:'';
 const plannedSubclass=subclassId&&subclass.level>1?{name:subclass.name,level:subclass.level}:null;
 const racial=assignRacialIncreases(raceId,base,racialAssignments);
 const bonus=racial.bonus;
 const attributes=base.map((n,i)=>n+bonus[i]);
 const modifiers=attributes.map(mod);
 const [str,dex,con,,wis]=modifiers;
 const optionsSkills=skillOptions(raceId,classId);
 const classSkills=options.classSkills??optionsSkills.slice(0,c.skillCount);
 if(!uniqueList(classSkills,optionsSkills,c.skillCount)) throw Error('Escolha as perícias da classe sem repetir.');
 const fixedSkills=[...bgSkills,...classSkills,...(raceFamily(raceId)==='elf'?['Percepção']:raceId==='halfOrc'?['Intimidação']:[])];
 const extraOptions=skills.filter(s=>!fixedSkills.includes(s));
 const extraCount=raceId==='halfElf'?2:raceId==='humanVariant'?1:0;
 const extraSkills=extraCount?(options.extraSkills??extraOptions.slice(0,extraCount)):[];
 if(extraCount&&!uniqueList(extraSkills,extraOptions,extraCount)) throw Error('Escolha perícias raciais ainda não treinadas, sem repetir.');
 const proficient=[...fixedSkills,...extraSkills];
 const expertise=classId==='rogue'?(options.expertise??classSkills.slice(0,2)):[];
 if(classId==='rogue'&&!uniqueList(expertise,[...proficient,'Ferramentas de ladrão'],2)) throw Error('Selecione duas especializações diferentes.');
 const skillValues=Object.fromEntries(skills.map(s=>[s,modifiers[skillMap[s]]+(expertise.includes(s)?4:proficient.includes(s)?2:0)]));
 let ac=10+dex;
 if(c.armor==='chain') ac=16;
 if(c.armor==='scale') ac=14+Math.min(dex,2);
 if(c.armor==='leather') ac=11+dex;
 if(classId==='barbarian') ac+=con;
 if(classId==='monk') ac+=wis;
 if(classId==='sorcerer') ac+=3;
 if(c.shield) ac+=2;
 const featChoice=options.variantFeat??'';
 const manualName=String(options.variantFeatName??'').trim().slice(0,80);
 const feat=raceId!=='humanVariant'?null:featChoice==='grappler'?{name:'Agarrador (Grappler)',mode:'srd',ready:attributes[0]>=13}:featChoice==='manual'&&manualName?{name:manualName,mode:'manual',ready:true}:{name:'',mode:'pending',ready:false};
 const attackMod=rangedWeapons.has(c.weapon)?dex:agileWeapons.has(c.weapon)||classId==='monk'?Math.max(str,dex):str;
 const damageBonus=attackMod+(classId==='fighter'?2:0);
 const traits=[...r.traits,...c.traits];
 if(r.size==='Pequeno'&&['Arco longo','Machado grande'].includes(c.weapon)) traits.push('A arma pesada deste kit tem desvantagem no ataque para personagens Pequenos.');
 if(classId==='sorcerer') baseSorcererTrait(traits,sorceryDragon);
 const equipment=[armorNames[c.armor],c.shield?(classId==='druid'?'Escudo de madeira':'Escudo'):null,c.weapon].filter(Boolean);
 const baseLang=[...r.languages,...(classId==='druid'?['Druídico']:[]),...(classId==='sorcerer'&&!r.languages.includes('Dracônico')?['Dracônico']:[])];
 const extraLanguageCount=extraLanguageSlots(raceId); // inclui os 2 idiomas do Acólito
 const languageOptions=languages.filter(l=>!baseLang.includes(l));
 const extraLanguages=options.extraLanguages??languageOptions.slice(0,extraLanguageCount);
 if(!uniqueList(extraLanguages,languageOptions,extraLanguageCount)) throw Error('Selecione idiomas adicionais distintos.');
 const ancestry=raceId==='dragonborn'?dragons[dragon]:null;
 if(raceId==='dragonborn'&&!Object.hasOwn(dragons,dragon)) throw Error('Selecione uma ancestralidade dracônica.');
 if(classId==='sorcerer'&&!Object.hasOwn(dragons,sorceryDragon)) throw Error('Selecione um ancestral da linhagem dracônica.');
 if(raceId==='elf'&&!highCantrips.includes(highCantrip)) throw Error('Selecione um truque válido de alto elfo.');
 const speedFeet=c.armor==='chain'&&attributes[0]<13&&raceFamily(raceId)!=='dwarf'?r.speed-10:r.speed;
 const spellcasting=c.spell?(()=>{const [ability,slots,cantrips,known,mode]=c.spell,m=modifiers[ability],preset=spellPresets[classId],prepared=['cleric','druid','wizard'].includes(classId)?Math.max(1,1+m):0;return {suggestedCantrips:preset[0],suggestedSpells:mode==='preparadas'?preset[1].slice(0,prepared):preset[1],suggestedPrepared:classId==='wizard'?preset[1].slice(0,prepared):[],ability:names[ability],slots,cantrips,mode,known,prepared:['cleric','druid','wizard'].includes(classId)?Math.max(1,1+m):0,saveDC:10+m,attack:2+m,domainSpells:classId==='cleric'?['Bênção','Curar Ferimentos']:[]};})():null;
 return {edition:2014,level:1,name:String(name).trim().slice(0,80),race:r.name,subrace:r.branch,class:c.name,subclass:activeSubclass,plannedSubclass,background:'Acólito',
 base:[...base],attributes,modifiers,racial,feat,proficiency:2,hp:Math.max(1,c.hp+con+(raceId==='dwarf'?1:0)+(classId==='sorcerer'?1:0)),
 initiative:dex,armorClass:ac,speedFeet,size:r.size,passivePerception:10+skillValues['Percepção'],
 saves:Object.fromEntries(names.map((n,i)=>[n,modifiers[i]+(c.saves.includes(i)?2:0)])),saveProficiencies:c.saves.map(i=>names[i]),
 skills:skillValues,proficient,expertise,languages:[...baseLang,...extraLanguages],traits,equipment,weapon:c.weapon,damageDie:c.die,attackBonus:2+attackMod,damageBonus,spellcasting,
 ancestry:ancestry?{dragon,damage:ancestry[0],resistance:ancestry[0],area:ancestry[1],save:ancestry[2],dc:10+con,dice:'2d6'}:null,
 sorceryDragon:classId==='sorcerer'?sorceryDragon:null,racialCantrip:raceId==='elf'?{name:highCantrip,ability:'Inteligência'}:raceId==='drow'?{name:'Luzes Dançantes',ability:'Carisma'}:raceId==='forestGnome'?{name:'Ilusão Menor',ability:'Inteligência'}:raceId==='tiefling'?{name:'Taumaturgia',ability:'Carisma'}:null};
}
