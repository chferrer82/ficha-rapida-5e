// Recursos de classe ganhos do nível 2 ao 5. O nível 4 também concede um aumento de atributo.
export const classProgression={
 artificer:{
  2:['Infundir Item: conhece quatro infusões e mantém até dois itens infundidos.'],
  3:['A Ferramenta Certa para o Trabalho: fabrica um conjunto temporário de ferramentas de artesão.'],
  5:['Acesso a magias de 2º círculo.']
 },
 barbarian:{
  2:['Ataque Imprudente: pode obter vantagem com ataques corpo a corpo de Força, expondo-se até seu próximo turno.','Sentido de Perigo: vantagem em certas salvaguardas de Destreza contra efeitos visíveis.'],
  3:['Fúria: 3 usos por descanso longo.'],
  5:['Ataque Extra: dois ataques na ação Atacar.','Movimento Rápido: +10 pés sem armadura pesada.']
 },
 bard:{
  2:['Versatilidade: soma metade da proficiência em testes de atributo que ainda não a incluam.','Canção de Descanso d6: ajuda na recuperação durante descanso curto.'],
  3:['Especialização: dobra a proficiência em duas perícias escolhidas.','Acesso a magias de 2º círculo.'],
  5:['Inspiração de Bardo d8.','Fonte de Inspiração: recupera os usos também em descanso curto.','Acesso a magias de 3º círculo.']
 },
 cleric:{
  2:['Canalizar Divindade: um uso por descanso curto ou longo. Expulsar Mortos-Vivos é uma opção de canalização.'],
  3:['Acesso a magias de 2º círculo.'],
  5:['Destruir Mortos-Vivos: criaturas elegíveis de ND 1/2 ou inferior que falhem contra Expulsar Mortos-Vivos são destruídas.','Acesso a magias de 3º círculo.']
 },
 druid:{
  2:['Forma Selvagem: dois usos por descanso curto ou longo. Forma básica de ND até 1/4, sem voar ou nadar.'],
  3:['Acesso a magias de 2º círculo.'],
  4:['Forma Selvagem básica: ND até 1/2, com natação, ainda sem voo.'],
  5:['Acesso a magias de 3º círculo.']
 },
 fighter:{
  2:['Surto de Ação: uma ação adicional, uma vez por descanso curto ou longo.'],
  5:['Ataque Extra: dois ataques na ação Atacar.']
 },
 monk:{
  2:['Ki: reserva igual ao nível. Rajada de Golpes, Defesa Paciente e Passo do Vento.','Movimento sem Armadura: +10 pés sem armadura nem escudo.'],
  3:['Defletir Projéteis: reduz dano de um ataque com arma à distância e pode devolver o projétil.'],
  4:['Queda Lenta: reduz dano de queda em até cinco vezes o nível de monge.'],
  5:['Ataque Extra: dois ataques na ação Atacar.','Golpe Atordoante: gasta ki para tentar atordoar após um acerto corpo a corpo.','Artes Marciais: dado d6.']
 },
 paladin:{
  2:['Estilo de Luta, Conjuração e Punição Divina, que converte espaços de magia em dano radiante no acerto corpo a corpo.'],
  3:['Saúde Divina: imunidade a doenças.','Canalizar Divindade: um uso por descanso curto ou longo, com opções do juramento.'],
  5:['Ataque Extra: dois ataques na ação Atacar.','Acesso a magias de 2º círculo.']
 },
 ranger:{
  2:['Estilo de Luta e Conjuração pela lista de patrulheiro.'],
  3:['Consciência Primitiva: gasta espaço para perceber se certos tipos de criatura estão nas redondezas.'],
  5:['Ataque Extra: dois ataques na ação Atacar.','Acesso a magias de 2º círculo.']
 },
 rogue:{
  2:['Ação Ardilosa: pode Disparar, Desengajar ou Esconder-se como ação bônus.'],
  5:['Esquiva Sobrenatural: pode usar reação para reduzir à metade o dano de um ataque visível que acertou.']
 },
 sorcerer:{
  2:['Fonte de Magia: pontos de feitiçaria podem criar espaços, e espaços podem ser convertidos em pontos.'],
  3:['Metamagia: aprende duas formas de alterar suas magias.','Acesso a magias de 2º círculo.'],
  5:['Acesso a magias de 3º círculo.']
 },
 warlock:{
  2:['Invocações Místicas: conhece duas invocações.'],
  3:['Dádiva do Pacto: escolhe um vínculo adicional, como Corrente, Lâmina, Tomo ou Talismã.','Os espaços de pacto passam ao 2º círculo.'],
  5:['Conhece três Invocações Místicas.','Os espaços de pacto passam ao 3º círculo.']
 },
 wizard:{
  3:['Acesso a magias de 2º círculo.'],
  5:['Acesso a magias de 3º círculo.']
 }
};

const fullSlots=[[2],[3],[4,2],[4,3],[4,3,2]];
const artificerSlots=[[2],[2],[3],[3],[4,2]];
const halfSlots=[[],[2],[3],[3],[4,2]];
const thirdSlots=[[],[],[2],[3],[3]];
const knownByLevel={
 bard:[4,5,6,7,8],sorcerer:[2,3,4,5,6],warlock:[2,3,4,5,6],
 ranger:[0,2,3,3,4],wizard:[6,8,10,12,14],fighter:[0,0,3,4,4],rogue:[0,0,3,4,4]
};
const cantripsByLevel={
 artificer:[2,2,2,2,2],bard:[2,2,2,3,3],cleric:[3,3,3,4,4],druid:[2,2,2,3,3],
 sorcerer:[4,4,4,5,5],warlock:[2,2,2,3,3],wizard:[3,3,3,4,4],
 fighter:[0,0,2,2,2],rogue:[0,0,3,3,3]
};

export const fightingStyles={
 fighter:['Duelismo','Arquearia','Defesa','Combate com Armas Grandes','Proteção','Combate com Duas Armas'],
 paladin:['Defesa','Duelismo','Combate com Armas Grandes','Proteção'],
 ranger:['Arquearia','Defesa','Duelismo','Combate com Duas Armas']
};
export const pactBoons=['Corrente','Lâmina','Tomo','Talismã'];
const pactBenefits=[
 'Aprende Encontrar Familiar como ritual e pode escolher formas especiais para o familiar.',
 'Pode criar uma arma de pacto ou unir uma arma mágica elegível ao pacto.',
 'O Livro das Sombras concede três truques escolhidos de quaisquer listas de classe.',
 'Quem usa o talismã pode somar d4 a um teste de atributo falho, com usos limitados pela proficiência.'
];

export function pactBenefit(boon){
 return pactBenefits[pactBoons.indexOf(boon)];
}

const landSpells={
 Ártico:{3:['Imobilizar Pessoa','Crescer Espinhos'],5:['Tempestade de Granizo','Lentidão']},
 Costa:{3:['Imagem Espelhada','Passo Nebuloso'],5:['Respirar na Água','Andar na Água']},
 Deserto:{3:['Nublar','Silêncio'],5:['Criar Comida e Água','Proteção contra Energia']},
 Floresta:{3:['Pele de Árvore','Patas de Aranha'],5:['Convocar Relâmpagos','Ampliar Plantas']},
 Pradaria:{3:['Invisibilidade','Passos sem Pegadas'],5:['Luz do Dia','Velocidade']},
 Montanha:{3:['Patas de Aranha','Crescer Espinhos'],5:['Relâmpago','Mesclar-se às Rochas']},
 Pântano:{3:['Escuridão','Flecha Ácida de Melf'],5:['Andar na Água','Névoa Fétida']},
 Subterrâneo:{3:['Patas de Aranha','Teia'],5:['Forma Gasosa','Névoa Fétida']}
};
const genieSpells={
 Dao:['Santuário','Crescer Espinhos','Mesclar-se às Rochas'],
 Djinni:['Onda Trovejante','Lufada de Vento','Muralha de Vento'],
 Efreeti:['Mãos Flamejantes','Raio Ardente','Bola de Fogo'],
 Marid:['Névoa Obscurecente','Nublar','Tempestade de Granizo']
};
const divineAffinitySpells={Bem:'Curar Ferimentos',Mal:'Infligir Ferimentos',Ordem:'Bênção',Caos:'Perdição',Neutralidade:'Proteção contra o Bem e o Mal'};
const lunarPhases={
 'Lua Cheia':'Escudo Arcano','Lua Nova':'Raio Nauseante','Lua Crescente':'Leque Cromático'
};
const specialtyChoices={
 druid:{land:{level:3,label:'Terreno do Círculo da Terra',values:Object.keys(landSpells)}},
 warlock:{genie:{level:1,label:'Tipo de gênio',values:Object.keys(genieSpells)}},
 sorcerer:{
  'divine-soul':{level:1,label:'Afinidade divina',values:Object.keys(divineAffinitySpells)},
  lunar:{level:1,label:'Fase lunar inicial',values:Object.keys(lunarPhases)}
 }
};

const bonusSkillSets={
 bard:{lore:{count:3}},
 cleric:{
  knowledge:{count:2,skills:['Arcanismo','História','Natureza','Religião'],expertise:true},
  nature:{count:1,skills:['Adestrar Animais','Natureza','Sobrevivência']},
  order:{count:1,skills:['Intimidação','Persuasão']},
  peace:{count:1,skills:['Intuição','Atuação','Persuasão']}
 },
 fighter:{
  'arcane-archer':{count:1,skills:['Arcanismo','Natureza']},
  cavalier:{count:1,skills:['Adestrar Animais','História','Intuição','Atuação','Persuasão']},
  samurai:{count:1,skills:['História','Intuição','Atuação','Persuasão']}
 },
 ranger:{'fey-wanderer':{count:1,skills:['Enganação','Atuação','Persuasão']}}
};

export function bonusSkillChoice(classId,subclassId){
 return bonusSkillSets[classId]?.[subclassId]??null;
}

export function specialtyChoice(classId,subclassId,level){
 const choice=specialtyChoices[classId]?.[subclassId];
 return choice&&level>=choice.level?choice:null;
}

export function specialtyFeature(classId,subclassId,value){
 if(classId==='warlock'&&subclassId==='genie'){
  const damage={Dao:'contundente',Djinni:'trovejante',Efreeti:'fogo',Marid:'frio'}[value];
  return 'Ira do Gênio: uma vez por turno, um ataque que acerta pode causar dano '+damage+' adicional igual à proficiência.';
 }
 if(classId==='sorcerer'&&subclassId==='lunar')return value+' permite conjurar '+lunarPhases[value]+' uma vez sem gastar espaço por descanso longo, enquanto estiver nessa fase.';
 return '';
}

export function castingProgression(classId,subclassId,level){
 const index=level-1;
 let byCircle=fullSlots[index];
 let pactCircle=0;
 if(classId==='warlock'){
  pactCircle=[1,1,2,2,3][index];
  byCircle=Array.from({length:pactCircle},(_,i)=>i===pactCircle-1?(level===1?1:2):0);
 }
 if(classId==='artificer')byCircle=artificerSlots[index];
 if(classId==='paladin'||classId==='ranger')byCircle=halfSlots[index];
 if(classId==='fighter'||classId==='rogue'){
  if(subclassId!==(classId==='fighter'?'eldritch-knight':'arcane-trickster'))return null;
  byCircle=thirdSlots[index];
 }
 if(!byCircle.length)return null;
 return {slotsByCircle:[...byCircle],pactCircle,known:knownByLevel[classId]?.[index]??0,cantrips:cantripsByLevel[classId]?.[index]??0};
}

// Magias concedidas pela especialidade, agrupadas pelo nível de entrada ou ganho.
const subclassSpells={
 artificer:{
  alchemist:{3:['Palavra Curativa','Raio Nauseante'],5:['Flecha Ácida de Melf','Esfera Flamejante']},
  armorer:{3:['Mísseis Mágicos','Onda Trovejante'],5:['Imagem Espelhada','Despedaçar']},
  artillerist:{3:['Escudo Arcano','Onda Trovejante'],5:['Raio Ardente','Despedaçar']},
  'battle-smith':{3:['Heroísmo','Escudo Arcano'],5:['Marca da Punição','Vínculo Protetor']}
 },
 cleric:{
  life:{1:['Bênção','Curar Ferimentos'],3:['Restauração Menor','Arma Espiritual'],5:['Farol de Esperança','Revivificar']},
  knowledge:{1:['Comando','Identificação'],3:['Augúrio','Sugestão'],5:['Dificultar Detecção','Falar com os Mortos']},
  light:{1:['Mãos Flamejantes','Fogo das Fadas'],3:['Esfera Flamejante','Raio Ardente'],5:['Luz do Dia','Bola de Fogo']},
  nature:{1:['Amizade Animal','Falar com Animais'],3:['Pele de Árvore','Crescer Espinhos'],5:['Ampliar Plantas','Muralha de Vento']},
  tempest:{1:['Névoa Obscurecente','Onda Trovejante'],3:['Lufada de Vento','Despedaçar'],5:['Convocar Relâmpagos','Tempestade de Granizo']},
  trickery:{1:['Enfeitiçar Pessoa','Disfarçar-se'],3:['Imagem Espelhada','Passos sem Pegadas'],5:['Piscar','Dissipar Magia']},
  war:{1:['Favor Divino','Escudo da Fé'],3:['Arma Mágica','Arma Espiritual'],5:['Manto do Cruzado','Guardiões Espirituais']},
  death:{1:['Vitalidade Falsa','Raio Nauseante'],3:['Cegueira/Surdez','Raio do Enfraquecimento'],5:['Animar Mortos','Toque Vampírico']},
  arcana:{1:['Detectar Magia','Mísseis Mágicos'],3:['Arma Mágica','Aura Mágica de Nystul'],5:['Dissipar Magia','Círculo Mágico']},
  forge:{1:['Identificação','Punição Cauterizante'],3:['Aquecer Metal','Arma Mágica'],5:['Arma Elemental','Proteção contra Energia']},
  grave:{1:['Perdição','Vitalidade Falsa'],3:['Repouso Tranquilo','Raio do Enfraquecimento'],5:['Revivificar','Toque Vampírico']},
  order:{1:['Comando','Heroísmo'],3:['Imobilizar Pessoa','Zona da Verdade'],5:['Palavra Curativa em Massa','Lentidão']},
  peace:{1:['Heroísmo','Santuário'],3:['Auxílio','Vínculo Protetor'],5:['Farol de Esperança','Enviar Mensagem']},
  twilight:{1:['Fogo das Fadas','Sono'],3:['Raio Lunar','Ver Invisibilidade'],5:['Aura de Vitalidade','Cabana Minúscula de Leomund']}
 },
 druid:{
  spores:{2:['Toque Necrótico (truque)'],3:['Cegueira/Surdez','Repouso Tranquilo'],5:['Animar Mortos','Forma Gasosa']},
  wildfire:{2:['Curar Ferimentos','Mãos Flamejantes'],3:['Esfera Flamejante','Raio Ardente'],5:['Crescimento de Plantas','Revivificar']}
 },
 paladin:{
  devotion:{3:['Proteção contra o Bem e o Mal','Santuário'],5:['Restauração Menor','Zona da Verdade']},
  ancients:{3:['Golpe Aprisionador','Falar com Animais'],5:['Passo Nebuloso','Raio Lunar']},
  vengeance:{3:['Perdição','Marca do Caçador'],5:['Imobilizar Pessoa','Passo Nebuloso']},
  oathbreaker:{3:['Infligir Ferimentos','Repreensão Infernal'],5:['Coroa da Loucura','Escuridão']},
  crown:{3:['Comando','Duelo Compelido'],5:['Vínculo Protetor','Zona da Verdade']},
  conquest:{3:['Armadura de Agathys','Comando'],5:['Imobilizar Pessoa','Arma Espiritual']},
  redemption:{3:['Santuário','Sono'],5:['Acalmar Emoções','Imobilizar Pessoa']},
  glory:{3:['Raio Guiador','Heroísmo'],5:['Aprimorar Atributo','Arma Mágica']},
  watchers:{3:['Alarme','Detectar Magia'],5:['Raio Lunar','Ver Invisibilidade']}
 },
 ranger:{
  'gloom-stalker':{3:['Disfarçar-se'],5:['Truque de Corda']},
  'horizon-walker':{3:['Proteção contra o Bem e o Mal'],5:['Passo Nebuloso']},
  'monster-slayer':{3:['Proteção contra o Bem e o Mal'],5:['Zona da Verdade']},
  'fey-wanderer':{3:['Enfeitiçar Pessoa'],5:['Passo Nebuloso']},
  swarmkeeper:{3:['Fogo das Fadas'],5:['Teia']}
 },
 sorcerer:{
  shadow:{3:['Escuridão']},
  'aberrant-mind':{1:['Armas de Hadar','Sussurros Dissonantes','Lasca Mental (truque)'],3:['Acalmar Emoções','Detectar Pensamentos'],5:['Fome de Hadar','Enviar Mensagem']},
  'clockwork-soul':{1:['Alarme','Proteção contra o Bem e o Mal'],3:['Auxílio','Restauração Menor'],5:['Dissipar Magia','Proteção contra Energia']},
  lunar:{1:Object.values(lunarPhases),3:['Restauração Menor','Cegueira/Surdez','Alterar-se'],5:['Dissipar Magia','Toque Vampírico','Montaria Fantasmagórica']}
 }
};

// A lista expandida oferece opções ao aprender magias. Ela não concede magias conhecidas.
const patronSpells={
 archfey:[['Fogo das Fadas','Sono'],['Acalmar Emoções','Força Fantasmagórica'],['Piscar','Ampliar Plantas']],
 fiend:[['Mãos Flamejantes','Comando'],['Cegueira/Surdez','Raio Ardente'],['Bola de Fogo','Névoa Fétida']],
 'great-old-one':[['Sussurros Dissonantes','Riso Histérico de Tasha'],['Detectar Pensamentos','Força Fantasmagórica'],['Clarividência','Enviar Mensagem']],
 undying:[['Vitalidade Falsa','Raio Nauseante'],['Cegueira/Surdez','Silêncio'],['Forjar Morte','Falar com os Mortos']],
 celestial:[['Curar Ferimentos','Raio Guiador'],['Esfera Flamejante','Restauração Menor'],['Luz do Dia','Revivificar']],
 hexblade:[['Escudo Arcano','Punição Colérica'],['Nublar','Marca da Punição'],['Piscar','Arma Elemental']],
 fathomless:[['Criar ou Destruir Água','Onda Trovejante'],['Lufada de Vento','Silêncio'],['Relâmpago','Tempestade de Granizo']],
 undead:[['Perdição','Vitalidade Falsa'],['Cegueira/Surdez','Força Fantasmagórica'],['Montaria Fantasmagórica','Falar com os Mortos']]
};

export function specialtyMagic(classId,subclassId,level,value){
 const empty={granted:[],expanded:[],cantrips:[]};
 if(!subclassId)return empty;
 if(classId==='warlock'){
  const circles=subclassId==='genie'?['Detectar o Bem e o Mal','Força Fantasmagórica','Criar Comida e Água'].map((common,i)=>[common,genieSpells[value??'Dao'][i]]):patronSpells[subclassId];
  return {...empty,expanded:(circles??[]).slice(0,Math.ceil(level/2)).flat()};
 }
 const entries=classId==='druid'&&subclassId==='land'?landSpells[value]:
  classId==='sorcerer'&&subclassId==='divine-soul'?{1:[divineAffinitySpells[value??'Bem']]}:subclassSpells[classId]?.[subclassId];
 const cantrips={
  cleric:{light:['Luz'],grave:['Poupar os Moribundos']},
  druid:{spores:['Toque Necrótico'],stars:['Orientação']},
  ranger:{swarmkeeper:['Mãos Mágicas'],drakewarden:['Taumaturgia']},
  sorcerer:{lunar:['Chama Sagrada'],'aberrant-mind':['Lasca Mental']}
 };
 const granted=Object.entries(entries??{}).filter(([gain])=>Number(gain)<=level).flatMap(([,spells])=>spells).filter(spell=>!spell.endsWith(' (truque)'));
 return {granted,expanded:[],cantrips:cantrips[classId]?.[subclassId]??[]};
}
