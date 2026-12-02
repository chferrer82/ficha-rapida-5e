import {names,standard,races,raceFamily,raceProfile,extraLanguageSlots,classes,subclasses,racialIncreases,suggestRacialAssignments,skills,languages,dragons,highCantrips,suggested,skillOptions,buildSheet,generateCharacterName,genderLabels} from './rules.mjs';
const get=id=>document.getElementById(id);
const form=get('builder');
let pendingRace=null,selectedRace=null,selectedGender=null,selectedClass=null,selectedSubclass=null,subclassDone=false,bonusControls=[],racialAssignments=[];
let selectedDragon=null;
let lastGeneratedName=null;
const setOptions=(select,entries,picked)=>{select.replaceChildren();for(const [value,title] of entries)select.add(new Option(title,value,false,String(value)===String(picked)));};
const pairs=list=>list.map(v=>[v,v]);
function choice(where,title,items,picked){const l=document.createElement('label');l.append(title);const s=document.createElement('select');setOptions(s,items,picked);l.append(s);where.append(l);return s;}
const attributes=names.map((n,i)=>choice(get('attributes'),n,pairs(standard),suggested('fighter')[i]));
const attributeTotals=attributes.map(select=>{
 const o=document.createElement('small');o.className='score-detail';o.textContent='Base '+select.value+' · bônus +0';select.parentElement.append(o);return o;
});
let previousAttributes=attributes.map(x=>x.value);
let extras={},classSkills=[],racialSkills=[],expertise=[],extraLanguages=[],sheet;
function options(reset=true){
 const race=selectedRace, cls=selectedClass, c=classes[cls];
 const box=get('choices');
 const old=extras;const oldClass=classSkills.map(x=>x.value),oldRace=racialSkills.map(x=>x.value),oldExpertise=expertise.map(x=>x.value),oldLang=extraLanguages.map(x=>x.value);
 box.replaceChildren();extras={};classSkills=[];racialSkills=[];expertise=[];extraLanguages=[];
 const keep=(items,oldValue,index)=>!reset&&items.includes(oldValue)?oldValue:items[index];
 const dest=skillOptions(race,cls);
 for(let i=0;i<c.skillCount;i++)classSkills.push(choice(box,'Perícia de classe '+(i+1),pairs(dest),keep(dest,oldClass[i],i)));
 const fixed=['Intuição','Religião',...classSkills.map(x=>x.value),...(raceFamily(race)==='elf'?['Percepção']:race==='halfOrc'?['Intimidação']:[])];
 if(race==='halfElf'||race==='humanVariant'){
  const options=skills.filter(s=>!fixed.includes(s));
  for(let i=0;i<(race==='halfElf'?2:1);i++)racialSkills.push(choice(box,'Perícia racial '+(i+1),pairs(options),keep(options,oldRace[i],i)));
 }
 if(race==='elf')extras.cantrip=choice(box,'Truque de alto elfo',pairs(highCantrips),reset?'Mãos Mágicas':old.cantrip?.value);
 if(cls==='sorcerer')extras.sorceryDragon=choice(box,'Linhagem do feiticeiro',pairs(Object.keys(dragons)),reset?'Vermelho':old.sorceryDragon?.value);
 if(cls==='rogue'){
  const base=Array.from(new Set([...fixed,...racialSkills.map(s=>s.value),'Ferramentas de ladrão']));
  for(let i=0;i<2;i++)expertise.push(choice(box,'Especialização '+(i+1),pairs(base),keep(base,oldExpertise[i],i+2)));
 }
 const lang=languages.filter(x=>!raceProfile(race).languages.includes(x)&&!(cls==='sorcerer'&&x==='Dracônico'));
 const n=extraLanguageSlots(race);
 for(let i=0;i<n;i++)extraLanguages.push(choice(box,'Idioma adicional '+(i+1),pairs(lang),keep(lang,oldLang[i],i)));
}
const signed=n=>n>=0?'+'+n:String(n);
function put(where,label,value){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=label+': ';p.append(b,value);where.append(p);}
const ready=s=>Boolean(s?.racial.complete&&(!s.feat||s.feat.ready));
function show(){
 showSuggestion();
 get('variant-human').hidden=selectedRace!=='humanVariant';
 get('feat-manual-wrap').hidden=get('feat-choice').value!=='manual';
 const pane=get('sheet');pane.replaceChildren();get('error').textContent='';
 try{
  sheet=buildSheet({name:get('name').value,raceId:selectedRace,classId:selectedClass,base:attributes.map(x=>Number(x.value)),classSkills:classSkills.map(x=>x.value),extraSkills:racialSkills.map(x=>x.value),expertise:expertise.map(x=>x.value),extraLanguages:extraLanguages.map(x=>x.value),
  subclassId:selectedSubclass,racialAssignments,variantFeat:get('feat-choice').value,variantFeatName:get('feat-name').value,dragon:selectedDragon??undefined,highCantrip:extras.cantrip?.value,sorceryDragon:extras.sorceryDragon?.value});
  const s=sheet;
  if(selectedGender)s.gender=selectedGender;
  get('generate-name').disabled=!selectedRace||!selectedGender;
  attributeTotals.forEach((o,i)=>o.textContent='Base '+s.base[i]+' + '+s.racial.bonus[i]+' = '+s.attributes[i]);
  put(pane,s.name||'Personagem',[s.race,s.subrace,s.class,s.subclass,s.background,'Nível 1'].filter(Boolean).join(' · '));
  if(s.gender)put(pane,'Gênero',genderLabels[s.gender]);
  if(s.plannedSubclass)put(pane,'Subclasse planejada',s.plannedSubclass.name+' · nível '+s.plannedSubclass.level+' (sem benefícios no nível 1)');
  if(s.feat?.name)put(pane,'Talento',s.feat.name+(s.feat.mode==='manual'?' (registro manual; efeitos não calculados)':''));
  put(pane,'Combate',s.hp+' PV · CA '+s.armorClass+' · Iniciativa '+signed(s.initiative)+' · '+s.speedFeet+' pés');
  put(pane,'Atributos',names.map((n,i)=>n+' '+s.attributes[i]+' ('+signed(s.modifiers[i])+')').join(' · '));
  put(pane,'Ataque',s.weapon+' '+signed(s.attackBonus)+' · '+s.damageDie+' '+signed(s.damageBonus));
  put(pane,'Salvaguardas',Object.entries(s.saves).map(([n,v])=>n+' '+signed(v)+(s.saveProficiencies.includes(n)?' *':'')).join(' · '));
  put(pane,'Perícias treinadas',s.proficient.map(p=>p+' '+signed(s.skills[p])).join(' · '));
  put(pane,'Percepção passiva',String(s.passivePerception));
  if(s.expertise.length)put(pane,'Especializações',s.expertise.join(' · '));
  put(pane,'Idiomas',s.languages.join(' · '));
  put(pane,'Kit de combate',s.equipment.join(' · '));
  put(pane,'Traços',s.traits.join(' · '));
  if(s.ancestry){
   put(pane,'Sopro',s.ancestry.dragon+' · '+s.ancestry.dice+' '+s.ancestry.damage+' · '+s.ancestry.area+' · '+s.ancestry.save+' CD '+s.ancestry.dc);
   put(pane,'Resistência dracônica',s.ancestry.resistance);
  }
  if(s.racialCantrip)put(pane,'Truque racial',s.racialCantrip.name+' ('+s.racialCantrip.ability+')');
  if(s.spellcasting){
   const m=s.spellcasting;
   put(pane,'Conjuração',m.ability+' · CD '+m.saveDC+' · Ataque '+signed(m.attack)+' · '+m.slots+' espaços de 1º círculo');
   put(pane,'Truques sugeridos',m.suggestedCantrips.join(' · '));
   put(pane,'Magias sugeridas ('+m.mode+')',m.suggestedSpells.join(' · '));
   if(m.suggestedPrepared.length)put(pane,'Preparo inicial sugerido',m.suggestedPrepared.join(' · '));
   if(m.domainSpells.length)put(pane,'Sempre preparadas (domínio)',m.domainSpells.join(' · '));
  }
 }catch(e){sheet=null;get('error').textContent=e.message;}
 if(sheet&&!sheet.racial.complete)get('error').textContent='Distribua todos os aumentos raciais antes de exportar.';
 if(sheet?.racial.complete&&sheet.feat&&!sheet.feat.ready)get('error').textContent=sheet.feat.mode==='srd'?'Agarrador exige Força 13.':'Informe um talento para o Humano variante.';
 for(const id of ['export','print'])get(id).disabled=!ready(sheet);
}
function showSuggestion(){
 const box=get('racial-suggestion');box.replaceChildren();
 if(!selectedRace||!selectedClass||selectedRace==='human')return;
 const base=attributes.map(x=>Number(x.value));
 const suggestion=suggestRacialAssignments(selectedRace,selectedClass,base);
 const line=document.createElement('span');line.textContent='Sugestão para '+classes[selectedClass].name+': '+suggestion.map((v,i)=>'+'+racialIncreases(selectedRace)[i]+' '+names[v]).join(' · ');
 const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='Aplicar sugestão da classe';
 b.addEventListener('click',()=>{racialAssignments=suggestion;showBonuses();show();bonusControls[0]?.focus();});
 box.append(line,b);
}
function showBonuses(){
 const box=get('racial-destinations');box.replaceChildren();bonusControls=[];
 if(!selectedRace)return;
 const amounts=racialIncreases(selectedRace);
 if(selectedRace==='human'){
  const text=document.createElement('p');text.className='note';
  text.textContent=racialAssignments.length?'Aplicados: +1 nos seis atributos.':'O humano padrão tem seis aumentos de +1. Como não podem se acumular, cada atributo recebe um.';
  const b=document.createElement('button');b.type='button';b.className='secondary';
  b.textContent=racialAssignments.length?'Limpar aumentos':'Aplicar +1 aos seis atributos';
  b.addEventListener('click',()=>{racialAssignments=racialAssignments.length?[]:[0,1,2,3,4,5];showBonuses();box.querySelector('button').focus();show();});
  box.append(text,b);return;
 }
 amounts.forEach((n,i)=>bonusControls.push(choice(box,'Aumento '+(i+1)+': +'+n,[['','Escolher atributo'],...names.map((v,i)=>[i,v])],racialAssignments[i]??'')));
 disableUsedDestinations();
}
function disableUsedDestinations(){
 for(const select of bonusControls)for(const option of select.options)option.disabled=option.value!==''&&bonusControls.some(other=>other!==select&&other.value===option.value);
}
function recommend(){suggested(selectedClass).forEach((n,i)=>attributes[i].value=n);previousAttributes=attributes.map(x=>x.value);}
form.addEventListener('submit',e=>e.preventDefault());
form.addEventListener('input',e=>{if(e.target===get('name')||e.target===get('feat-name'))show()});
form.addEventListener('change',e=>{
 if(bonusControls.includes(e.target)){
  racialAssignments=bonusControls.map(x=>x.value===''?null:Number(x.value));disableUsedDestinations();
 }
 const idx=attributes.indexOf(e.target);
 if(idx>=0){const swapped=previousAttributes.indexOf(e.target.value);if(swapped>=0&&swapped!==idx)attributes[swapped].value=previousAttributes[idx];previousAttributes=attributes.map(x=>x.value);}
 if(classSkills.includes(e.target)||racialSkills.includes(e.target)){
  const where=Array.from(get('choices').querySelectorAll('select')).indexOf(e.target);
  options(false);get('choices').querySelectorAll('select')[where]?.focus();
 }
 show();
});
get('suggest').addEventListener('click',()=>{recommend();show()});
get('generate-name').addEventListener('click',()=>{
 const input=get('name');
 if(!selectedRace||!selectedGender)return;
 input.value=generateCharacterName(selectedRace,selectedGender,input.value);
 lastGeneratedName=input.value;
 show();
});
get('export').addEventListener('click',()=>{
 if(!ready(sheet))return;
 const u=URL.createObjectURL(new Blob([JSON.stringify(sheet,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=u;a.download='ficha-rapida-5e.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(u),1000);
});
get('print').addEventListener('click',()=>{if(ready(sheet))window.print()});
function go(step,moveFocus=true){
 document.body.dataset.screen=step===1?'race':step===2?'subrace':'builder';
 for(let i=1;i<=5;i++)get('step-'+i).hidden=i!==step;
 for(const tab of document.querySelectorAll('[data-step]')){
  const i=Number(tab.dataset.step);
  const raceReady=Boolean(selectedRace&&raceFamily(selectedRace)===pendingRace&&(selectedRace!=='dragonborn'||selectedDragon));
  tab.disabled=i===2?!pendingRace:i===3?!raceReady:i===4?!raceReady||!selectedClass:i===5?!raceReady||!subclassDone:false;
  if(i===step)tab.setAttribute('aria-current','step');else tab.removeAttribute('aria-current');
 }
 const confirmed=selectedRace&&raceFamily(selectedRace)===pendingRace;
 const race=pendingRace?raceProfile(confirmed?selectedRace:pendingRace):null;
 get('selection').textContent=[race?[race.name,confirmed?(selectedRace==='dragonborn'?selectedDragon:race.branch):null].filter(Boolean).join(' · '):null,confirmed&&selectedClass?classes[selectedClass].name:null,confirmed&&selectedSubclass?subclasses[selectedClass].name:null].filter(Boolean).join(' / ');
 for(const b of document.querySelectorAll('[data-race]'))b.setAttribute('aria-pressed',String(b.dataset.race===pendingRace));
 for(const b of document.querySelectorAll('.origin-tile'))b.setAttribute('aria-pressed',String(b.dataset.subrace===selectedRace&&(!b.dataset.dragon||b.dataset.dragon===selectedDragon)));
 for(const b of document.querySelectorAll('[data-class]'))b.setAttribute('aria-pressed',String(b.dataset.class===selectedClass));
 if(moveFocus)get('step-'+step).querySelector('h2').focus();
}
function tile(grid,group,id,title,subtitle,select){
 const b=document.createElement('button'), text=document.createElement('span'), hint=document.createElement('small');
 b.type='button';b.className='tile';b.dataset[group]=id;text.textContent=title;hint.textContent=subtitle;
 b.append(text);if(subtitle)b.append(hint);b.addEventListener('click',()=>select(id));get(grid).append(b);return b;
}

function finalizeRace(id,dragon=null){
 if(id==='dragonborn'&&!Object.hasOwn(dragons,dragon))return;
 const ancestryChanged=selectedDragon!==dragon;
 selectedDragon=dragon;
 if(selectedRace!==id){selectedRace=id;racialAssignments=[];get('feat-choice').value='';get('feat-name').value='';if(subclassDone){options(true);showBonuses();show();}}
 else if(ancestryChanged&&subclassDone)show();
 go(3);
}
const dragonScenes=[
 ['Negro','negro','Nos aquedutos da nossa cidade, abrimos as comportas para quem precisa passar. A água corre por baixo e, num canal separado, o ácido do nosso sopro cintila contra a pedra escura.'],
 ['Azul','azul','No alto dos terraços, firmamos as coberturas da praça antes que a tempestade alcance o mercado. O raio recorta o céu ocre e acende o azul das nossas escamas.'],
 ['Latão','latao','Recebemos viajantes sob os arcos de arenito quando a luz do deserto começa a cair. A chama do braseiro nos lembra que hospitalidade é cumprir o que prometemos até a porta de casa.'],
 ['Bronze','bronze','Ajudamos a firmar as amarras no cais enquanto o temporal desce sobre o farol. O clarão branco encontra as manchas de pátina das nossas escamas.'],
 ['Cobre','cobre','Cuidamos dos canais da nossa cidade de barro e pedra. Ao lado das passarelas, o reflexo ácido destaca o cobre das nossas escamas; nossa fama, porém, vale pelo cuidado com a vizinhança.'],
 ['Ouro','dourado','Na escadaria do conselho, testemunhamos um juramento à luz do braseiro. Não é o brilho dourado que nos dá autoridade. É o peso da palavra quando chega a hora de cumpri-la.'],
 ['Verde','verde','Dividimos o caminho de uma estufa pública com quem veio conhecer as plantas. O vapor esmeralda fica atrás do vidro; do lado de cá, são as nossas escolhas que dizem quem somos.'],
 ['Vermelho','vermelho','Na festa do bairro, abrimos espaço entre os braseiros para todo mundo passar. O fogo colore nossas escamas, mas não decide se somos pacientes ou de pavio curto.'],
 ['Prata','prateado','Recebemos as visitas na ponte de uma cidade alta, enquanto a névoa endurece em cristais nos parapeitos. A geada não esfriou nosso jeito de dar boas-vindas.'],
 ['Branco','branco','Nos canais gelados, mostramos a quem chega o caminho menos castigado pelo vento. Nossas escamas quase somem na neve, mas ninguém passa despercebido quando precisa de ajuda.']
];
const dragonDamage={Ácido:'ácido',Elétrico:'dano elétrico',Fogo:'fogo',Frio:'frio',Veneno:'veneno'};
const dragonLore='Nós somos draconatos. Nossas histórias de origem não concordam em tudo: alguns clãs falam de deuses e outros dão o crédito aos próprios dragões. Carregamos focinhos, escamas e garras, mas não somos dragões em miniatura. Caminhamos eretos, sem asas nem cauda na descrição de 2014. Crescemos depressa: chegamos à vida adulta por volta dos quinze anos e podemos viver cerca de oitenta.\n\nEm muitas de nossas famílias, dizemos o nome do clã antes do nosso. Quebrar uma promessa fere mais que a reputação de quem a fez: a vergonha chega à casa inteira. Em alguns clãs, uma desonra pode até custar o direito de voltar para casa. Valorizamos a palavra dada, o empenho no que fazemos e a ajuda entre parentes e clãs; a justiça que buscamos nem sempre coincide com a de outro povo.\n\nNão temos um caráter ditado pela cor das escamas. Há quem guarde as tradições e quem escolha outro caminho. Nas nossas cenas, levamos esses valores a mercados, cais e praças: ambientes urbanos imaginados, não cidades exclusivas de cada ancestralidade.';
const dragonCards=dragonScenes.map(([dragon,slug,scene])=>{
 const [damage,area,save]=dragons[dragon];
 return ['dragonborn','Draconato '+dragon,'draconato-'+slug,scene+'\n\n'+dragonLore,
  'Nós resistimos a '+dragonDamage[damage]+'. No nível 1, gastamos uma ação para soltar um sopro de '+(damage==='Elétrico'?'eletricidade':damage.toLowerCase())+' em '+area+'. Cada criatura na área faz uma salvaguarda de '+save+': sofre 2d6 se falhar e metade se passar. A CD é 8 + nosso bônus de proficiência + nosso modificador de Constituição. Recuperamos o sopro após um descanso curto ou longo.\n\nFalamos Comum e Dracônico, temos deslocamento de 30 pés e seguimos sendo draconatos, qualquer que seja nossa ancestralidade. Na ficha com Tasha, continuamos escolhendo onde aplicar os aumentos de +2 e +1.',dragon];
});
const originCards={
 elf:[
  ["elf","Alto Elfo","alto-elfo","Crescemos entre salões que parecem brotar das árvores. Ouvimos histórias antigas à mesa e aprendemos cedo que uma palavra bem escolhida pode sobreviver a quem a disse. Com tanta cerimônia, não surpreende que às vezes nos confundam com arrogantes. Alguns de nós até se empenham em merecer a fama.","Escolhemos um truque da lista de mago, lançado com Inteligência, e um idioma adicional. Aprendemos a usar espadas longas e curtas e arcos longos e curtos. A magia é parte da nossa origem: não precisamos escolher Mago para saber um truque, e nada nos obriga a viver de feitiços."],
  ["woodElf","Elfo da Floresta","elfo-da-floresta","Na mata, aprendemos a ler uma trilha antes de perguntar por onde ela vai. Sabemos onde pousar o pé, quais galhos cedem e como reconhecer alguém pela pausa no canto dos pássaros. Preferimos observar primeiro; nosso silêncio nem sempre é desconfiança. Às vezes só queremos ver quanto tempo levam para nos notar.","Andamos 35 pés e podemos tentar nos esconder mesmo com cobertura leve de folhagem, chuva forte, neve, névoa ou outros fenômenos naturais. Temos proficiência com espadas longas e curtas e arcos longos e curtos. Nosso jeito de nos mover pela mata vem da origem, não da classe: podemos muito bem nos tornar magos."],
  ["drow","Drow","drow","Em muitas de nossas cidades, a noite não termina: ela muda de cor conforme as lanternas e os caminhos de pedra. Nossos cabelos costumam ser brancos e nossas peles variam em tons acinzentados. Aprendemos a reparar no que não se diz, mas nossas cidades, crenças e famílias nunca foram todas iguais.","Enxergamos no escuro a até 120 pés, lançamos Luzes Dançantes com Carisma e sabemos usar rapieiras, espadas curtas e bestas de mão. Sob as condições da Sensibilidade à Luz Solar, temos desvantagem em ataques e em testes de Percepção visual. No nível 3 aprendemos Fogo das Fadas e, no 5, Escuridão. A ficha atual começa no nível 1."]
 ],
 dwarf:[
  ["dwarf","Anão das Colinas","anao-das-colinas","Nas colinas, carregamos o nome do clã tão longe quanto nossas pernas aguentam. Temos fama de lembrar de um favor por décadas e de uma ofensa por um pouco mais. Gostamos de dizer que nosso jeito ranzinza é só prudência; a sobrancelha franzida talvez conte outra história.","Ganhamos 1 ponto de vida máximo extra no nível 1 e mais 1 ao ganhar cada nível. Como os outros anões, temos vantagem em salvaguardas contra veneno e resistência ao dano de veneno. É essa tenacidade que nos distingue na ficha, mesmo quando não escolhemos uma classe de linha de frente."],
  ["mountainDwarf","Anão da Montanha","anao-da-montanha","Fazemos nossas casas onde a pedra parece não dar espaço para ninguém. Valorizamos quem mantém a palavra quando o inverno aperta e não entregamos confiança só porque alguém bateu à porta. Nossos salões são feitos para durar e, pelo jeito, nossa cara de poucos amigos também.","Temos proficiência com armaduras leves e médias, mesmo que nossa classe não ofereça esse treinamento. Também contamos com vantagem em salvaguardas contra veneno e resistência ao dano de veneno. A proficiência não acrescenta uma armadura ao inventário por si só, nem nos obriga a vestir uma."]
 ],
 halfling:[
  ["halfling","Halfling Pés Leves","halfling-pes-leves","Fazemos amizade depressa e gostamos de descobrir onde vai dar a próxima estrada. Em vilas ribeirinhas ou cidades cheias de gente grande, aprendemos a passar sem alarde. Quando alguém jura que estávamos aqui há um minuto, geralmente ainda estamos. Só mudamos de lugar.","Podemos tentar nos esconder atrás de uma criatura pelo menos um tamanho maior, mesmo que ela seja a única coisa que nos encobre. Nossa sorte também nos deixa repetir um 1 natural em ataques, testes de atributo ou salvaguardas; usamos o novo resultado."],
  ["stoutHalfling","Halfling Robusto","halfling-robusto","Somos pequenos e difíceis de abalar. Gostamos de uma casa que tenha lugar para mais uma cadeira e de uma conversa que dure um pouco além da sobremesa. Isso não quer dizer que todos queiramos ficar no mesmo lugar: às vezes levamos o sentimento de casa conosco.","Temos vantagem em salvaguardas contra veneno e resistência ao dano de veneno. Mantemos a sorte dos halflings: repetimos um 1 natural em ataques, testes de atributo ou salvaguardas e usamos o novo resultado. Nossa resistência não significa que sejamos imunes."]
 ],
 gnome:[
  ["gnome","Gnomo das Rochas","gnomo-das-rochas","Queremos saber como as coisas funcionam. Uma dobradiça que range pode nos distrair por uma tarde inteira, e é bem possível que no dia seguinte ela já esteja tocando uma música. Gostamos das boas ideias e das que deram tão errado que renderam uma história melhor.","Temos proficiência com ferramentas de engenho e podemos montar pequenas engenhocas, como o passarinho de corda do retrato. Ao investigar a história de um item mágico, objeto alquímico ou aparelho tecnológico, aplicamos o dobro do bônus de proficiência ao teste de História. Nosso engenho vem da origem, não de uma profissão."],
  ["forestGnome","Gnomo da Floresta","gnomo-da-floresta","Chamamos as raízes da mata de casa e não costumamos anunciar onde moramos. Preferimos que um visitante escute o canto do riacho antes de encontrar nossa porta. Um esquilo recebe mais confiança que um estranho; depende, claro, do esquilo.","Conhecemos Ilusão Menor, lançada com Inteligência. Por sons e gestos, conseguimos transmitir ideias simples a bestas Pequenas ou menores. Não estamos lançando Falar com Animais, nem garantindo que elas nos entendam como entenderiam uma conversa entre pessoas."]
 ],
 human:[
  ["human","Humano padrão","humano-padrao","Crescemos entre costumes diferentes e gostamos de ter mais de um caminho aberto. Mudamos de ideia, aprendemos um costume novo e seguimos viagem. No retrato, ficamos com o mapa, a sobrancelha erguida e a impressão de que alguém está prestes a sugerir um atalho ruim.","Recebemos +1 em cada um dos seis atributos. É uma largada equilibrada: não ganhamos a perícia nem o talento racial extras da variante. Seis +1 e nenhum talento? Pois é. Pelo menos não passamos meia hora escolhendo qual."],
  ["humanVariant","Humano variante","humano-variante","Viemos das mesmas culturas humanas. Podemos passar a vida testando caminhos diferentes ou descobrir cedo algo que fazemos melhor que a média. Na cena, mostramos isso no equilíbrio, mas a nossa especialidade pode ser bem outra: a ilustração não escolhe por nós.","Com a permissão do mestre, escolhemos dois atributos diferentes para receber +1, uma perícia e um talento. Não recebemos o +1 nos seis atributos do humano padrão. Podemos escolher aptidões bem diferentes do equilíbrio mostrado na cena."]
 ],
 halfElf:[
  ["halfElf","Meio-elfo","meio-elfo","Entre duas heranças, aprendemos que entrar numa sala e pertencer a ela nem sempre são a mesma coisa. Muitos de nós circulamos entre comunidades; outros chamamos um único lugar de casa. Com orelhas discretamente pontudas e um sorriso de canto, não precisamos explicar toda a nossa história de uma vez.","Escolhemos duas perícias e enxergamos no escuro até 60 pés. Temos vantagem nas salvaguardas contra ficar enfeitiçados, e a magia não consegue nos adormecer. Nossa versatilidade não determina a classe que escolhemos."]
 ],
 halfOrc:[
  ["halfOrc","Meio-orc","meio-orc","Temos porte forte e presas que aparecem no sorriso, mas isso não diz onde crescemos nem como recebemos uma visita. Podemos vir de comunidades muito diferentes. O humor seco do retrato é o nosso jeito, nessa cena, de mostrar que já ouvimos a mesma pergunta antes.","Temos proficiência em Intimidação. Uma vez por descanso longo, podemos ficar com 1 PV quando cairíamos a 0 sem morrer na hora. Num crítico com uma arma corpo a corpo, rolamos mais um dado de dano da arma."]
 ],
 tiefling:[
  ["tiefling","Tiefling","tiefling","Nossos chifres, caudas e olhos chamam atenção antes que cheguemos à mesa. Em algumas cidades, aprendemos a distinguir curiosidade de desconfiança e a responder a ambas com um sorriso de canto. Nossa herança se vê no rosto, mas não dá a ninguém o direito de adivinhar o que acreditamos.","Temos resistência ao fogo e conhecemos Taumaturgia, usando Carisma. Depois do nível 1, ganhamos Repreensão Infernal no nível 3 e Escuridão no 5. A herança infernal não é um pacto, nem nos obriga a ser Bruxos."]
 ],
 dragonborn:dragonCards
};
function originPortrait(art){
 const portrait=document.createElement('span');
 portrait.className='origin-portrait';
 portrait.dataset.gender=selectedGender;
 portrait.setAttribute('aria-hidden','true');
 const img=document.createElement('img');
 const wide=art==='humano-variante';
 img.width=wide?1536:1024;img.height=wide?1024:768;
 img.alt='';img.decoding='sync';
 img.onerror=()=>{portrait.hidden=true;};
 img.src='./assets/portraits/subraces/'+art+'.webp';
 portrait.append(img);
 return portrait;
}
const originPreview=get('origin-preview');
let previewOrigin=null;
function openOriginPreview(id,title,art,caption,aptitudes,dragon=null){
 previewOrigin={id,dragon};
 get('origin-preview-heading').textContent=title;
 get('origin-preview-caption').textContent=caption;
 get('origin-preview-aptitudes').textContent=aptitudes;
 get('origin-preview-art').replaceChildren(originPortrait(art));
 originPreview.showModal();
 get('origin-preview-body').scrollTop=0;
}
get('origin-preview-back').addEventListener('click',()=>originPreview.close());
get('origin-preview-confirm').addEventListener('click',()=>{
 if(!originPreview.open||!previewOrigin)return;
 const {id,dragon}=previewOrigin;
 originPreview.close();
 finalizeRace(id,dragon);
});
function originCard(id,title,art,caption,aptitudes,dragon=null){
 const intro=caption.split(/\s+/).slice(0,12).join(' ').replace(/[.,;:!?]+$/,'')+'…';
 const button=tile('subrace-buttons','subrace',id,title,intro,()=>openOriginPreview(id,title,art,caption,aptitudes,dragon));
 button.classList.add('origin-tile');
 if(dragon)button.dataset.dragon=dragon;
 button.setAttribute('aria-pressed',String(selectedRace===id&&(!dragon||dragon===selectedDragon)));
 button.setAttribute('aria-haspopup','dialog');
 button.prepend(originPortrait(art));
 const distinction=dragon?'Resistência: '+dragons[dragon][0]:id==='human'?'+1 nos seis atributos':id==='humanVariant'?'Dois +1, uma perícia e um talento':'';
 if(distinction){
  const badge=document.createElement('span');badge.className='origin-distinction';badge.textContent=distinction;
  button.insertBefore(badge,button.querySelector('small'));
 }
}
function showSubraceScreen(id){
 pendingRace=id;
 const box=get('subrace-buttons'), cards=Object.hasOwn(originCards,id)?originCards[id]:null;
 get('step-2').querySelector('h2').textContent=id==='dragonborn'?'Escolha a ancestralidade dracônica':'Escolha a sub-raça';
 box.replaceChildren();
 box.classList.toggle('origin-gallery',Boolean(cards));
 box.classList.toggle('dragon-gallery',id==='dragonborn');
 if(cards){
  get('subrace-note').textContent=id==='dragonborn'?'As dez ancestralidades de 2014. Cada uma determina o tipo de dano do sopro e da resistência, não a personalidade.':id==='human'?'Padrão e variante mudam as regras, não a cultura.':cards.length===1?'Esta raça não tem sub-raça neste catálogo. Confira o retrato e siga para a classe.':'Escolha uma origem para ver o retrato de perto. Sua classe vem depois.';
  for(const card of cards)originCard(...card);
 }else{
  get('subrace-note').textContent='Continue para escolher a classe.';
  tile('subrace-buttons','subrace','none','Continuar para Classe','',()=>finalizeRace(id));
 }
 go(2);
}
const racePortraits={human:'humano',dwarf:'anao',elf:'elfo',halfling:'halfling',gnome:'gnomo',dragonborn:'draconato',halfElf:'meio-elfo',halfOrc:'meio-orc',tiefling:'tiefling'};
const portraitUrl=(id,gender,hd=false)=>'./assets/portraits/'+(hd?'races-hd/':'races/')+racePortraits[id]+'-'+gender+(hd?'.webp':'.png');
function addRacePortraits(button,id){
 const art=document.createElement('span');art.className='race-art';art.setAttribute('aria-hidden','true');
 for(const suffix of ['masculino','feminino']){
  const img=document.createElement('img');img.width=512;img.height=512;img.alt='';img.decoding='async';
  img.src=portraitUrl(id,suffix);art.append(img);
 }
 button.prepend(art);
}
const racePreview=get('race-preview');
const genderOptions=[...racePreview.querySelectorAll('input[name="preview-gender"]')];
const chosenGender=()=>genderOptions.find(input=>input.checked)?.value;
let previewRace=null;
function openRacePreview(id){
 previewRace=id;
 get('race-preview-heading').textContent=races[id].name;
 for(const input of genderOptions){
  const img=input.closest('label').querySelector('img');
  input.checked=selectedGender===input.value;
  img.onerror=()=>{img.onerror=null;img.src=portraitUrl(id,input.value);};
  img.src=portraitUrl(id,input.value,true);
 }
 get('preview-confirm').disabled=!chosenGender();
 racePreview.showModal();
}
racePreview.addEventListener('change',()=>{get('preview-confirm').disabled=!chosenGender();});
get('preview-back').addEventListener('click',()=>racePreview.close());
get('preview-confirm').addEventListener('click',()=>{
 const gender=chosenGender(), id=previewRace;
 if(!racePreview.open||!id||!gender)return;
 const name=get('name');
 if((pendingRace!==id||selectedGender!==gender)&&lastGeneratedName&&name.value===lastGeneratedName){
  name.value='';lastGeneratedName=null;
 }
 selectedGender=gender;
 racePreview.close();
 showSubraceScreen(id);
 if(selectedRace&&raceFamily(selectedRace)===id&&subclassDone)show();
});
for(const [id,r] of Object.entries(races).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR'))){
 const button=tile('race-buttons','race',id,r.name,'',()=>openRacePreview(id));
 button.setAttribute('aria-haspopup','dialog');
 addRacePortraits(button,id);
}
for(const [id,c] of Object.entries(classes).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR'))){
 tile('class-buttons','class',id,c.name,c.priority.slice(0,2).map(i=>names[i]).join(' + '),id=>{
  if(!selectedRace||raceFamily(selectedRace)!==pendingRace)return;
  if(selectedClass!==id){selectedClass=id;selectedSubclass=null;subclassDone=false;recommend();options(true);}
  showSubclassButtons();go(4);
 });
}
function showSubclassButtons(){
 if(!selectedClass)return;
 const box=get('subclass-buttons');box.replaceChildren();
 const sub=subclasses[selectedClass];
 const pick=id=>{selectedSubclass=id;subclassDone=true;showBonuses();show();go(5);};
 tile('subclass-buttons','subclass',sub.id,sub.name,sub.level===1?'Ativa no nível 1':'Planejada · entra no nível '+sub.level,()=>pick(sub.id));
 if(sub.level>1)tile('subclass-buttons','subclass','later','Decidir depois','Continuar sem subclasse planejada',()=>pick(null));
}
for(const tab of document.querySelectorAll('[data-step]'))tab.addEventListener('click',()=>go(Number(tab.dataset.step)));
go(1,false);
