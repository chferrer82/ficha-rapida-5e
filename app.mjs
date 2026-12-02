import {names,standard,races,raceFamily,raceProfile,extraLanguageSlots,classes,subclasses,racialIncreases,suggestRacialAssignments,skills,languages,dragons,highCantrips,suggested,skillOptions,buildSheet,generateCharacterName,genderLabels} from './rules.mjs';
import {getClassStory,classStoryOriginId} from './class-stories.mjs';
import {classArtKeys} from './class-art.mjs';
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
 showClassCards();go(3);
}
const dragonScenes=[
 ["Negro","negro","O Portão das Águas não abre mais cedo para quem usa um brasão. Nós o mantemos aberto pelo tempo que prometemos, e só depois baixamos a comporta. Quando a água sobe, contamos barcaças, não sobrenomes. Por isso às vezes nos veem de cabeça inclinada, avaliando a corrente e a pressa de quem chega.\\n\\nJá nos chamaram de desconfiados. Preferimos dizer que uma palavra dada merece ser conferida dos dois lados. O ácido que reluz no canal de pedra escura é parte da nossa herança, não um aviso para visitantes. Se passarem por aqui com a maré baixa, talvez descubram que os mais calados são os que se lembraram de guardar lugar para vocês."],
 ["Azul","azul","Nas noites de tempestade subimos aos terraços. Firmamos as coberturas do mercado, soltamos o pano que poderia derrubar um poste e ouvimos pelo trovão quanto tempo ainda temos. No retrato, franzimos a testa porque uma ponta da lona escapou. Não é má cara: é que partiríamos o pulso de tanto puxar antes de deixá-la cair sobre os vizinhos.\\n\\nGanhamos confiança trabalhando lado a lado. Se combinamos que o mercado abre amanhã, não prometemos céu limpo. Prometemos aparecer. Nossa eletricidade tem o mesmo clarão azul das noites que nos ensinaram a prestar atenção."],
 ["Latão","latao","Ao cair da tarde, tiramos bancos de dentro das casas e abrimos espaço sob os pórticos. O primeiro copo é de quem chegou de longe. Rimos com gosto quando alguém tenta fingir que não está cansado: já fizemos a mesma viagem e sabemos o peso do passo no fim dela.\\n\\nEntre nós, receber alguém é um compromisso, não uma cerimônia para impressionar. Podemos discordar no dia seguinte e ainda assim dividimos a sombra hoje. O fogo é parte do nosso sopro, mas nesta praça nós o mostramos num braseiro pequeno, onde cabe uma conversa grande."],
 ["Bronze","bronze","No cais, conhecemos o som de uma corda prestes a ceder. Quando o céu fecha sobre o farol, chamamos quem está do outro lado do píer antes de cuidar da nossa própria carga. No retrato, estamos no meio desse chamado. Quem espera uma reverência vai ouvir primeiro um aviso para sair da beirada.\\n\\nJustiça, para nós, é o barco menor receber ajuda tanto quanto o navio do conselho. Quando a tempestade passa, conferimos quem voltou e quem ainda falta. Nossas escamas lembram metal antigo e pátina de maresia; o raio faz parte da nossa herança, não é ele que nos ensina a cuidar do porto."],
 ["Cobre","cobre","Nas passarelas do bairro, levantamos uma sobrancelha antes de aceitar a terceira desculpa para o mesmo vazamento. Não faltam histórias por aqui. Faltam pedras que não se soltem no próximo inverno. Gostamos da piada, mas gostamos ainda mais de conferir se todo mundo pode atravessar depois dela.\\n\\nAprendemos a fazer graça sem humilhar quem errou. Se uma solução é boa, não importa se veio de alguém jovem ou de um clã que mal conhecemos. Entre o barro vermelho e a luz no canal, o ácido do nosso sopro deixa claro de onde viemos, mas não tem nada a dizer sobre o que fazemos desse dom."],
 ["Ouro","dourado","Na escadaria, baixamos o olhar ao ouvir um juramento. Não sorrimos para o público porque não estamos sendo aplaudidos; estamos prestando atenção a quem terá de viver com aquela promessa. As chamas do braseiro fazem nossas escamas brilhar. Isso é mais fácil do que merecer confiança.\\n\\nEntre nós, uma testemunha também tem deveres. Se alguém poderoso mudar a história mais tarde, lembramos em voz alta o que foi dito, mesmo quando seria mais confortável ficar em silêncio. Nem todos escolhemos servir a um conselho: o ponto é honrar o acordo quando não há ninguém olhando."],
 ["Verde","verde","Na galeria de vidro, conversamos mais baixo. Uma vizinha indica uma folha que mudou de cor, e nos inclinamos para escutar sua explicação antes de oferecer a nossa. De perto, o olhar curioso parece um julgamento. É só o rosto que fazemos quando ainda não entendemos alguma coisa.\\n\\nNa nossa cidade, quem sabe mais plantou a obrigação de ensinar, não o direito de mandar. O vapor esmeralda atrás do vidro dá forma à ideia de veneno, mas não serve para julgar nosso caráter. Podemos proteger um jardim ou andar o mundo: só não gostamos de decidir sem ouvir quem viu de perto."],
 ["Vermelho","vermelho","Na festa do bairro, endireitamos a crista quando a passagem começa a apertar. O fogo dos braseiros espelha o vermelho das nossas escamas e a primeira reação de muita gente é procurar uma briga. Nós estamos procurando quem precisa atravessar. Falamos firme, às vezes alto, e abrimos um caminho até a outra ponta da praça.\\n\\nAprendemos que coragem também é pôr o próprio orgulho de lado em público. Nem todo fogo precisa crescer e nem todo desacordo precisa de plateia. Quando a festa acaba, preferimos que se lembrem de quem voltou para casa em segurança."],
 ["Prata","prateado","Na ponte alta, esperamos quem vem devagar. O vento bate nas torres e a geada cresce no parapeito, mas uma pausa de conversa vale mais do que uma chegada pontual. Nossos olhos baixam quando percebemos que alguém tem vergonha de pedir ajuda. Não é pena: é o cuidado de não fazer espetáculo da dificuldade alheia.\\n\\nAprendemos a oferecer companhia em vez de fazer um discurso sobre gentileza. Quando atravessamos juntos, o frio não some. Só deixa de ser a única coisa que se sente. As nossas escamas refletem essa luz quase prateada, como se guardassem um pedaço da manhã."],
 ["Branco","branco","Nos canais gelados, tentamos não desperdiçar palavras no vento. O viajante pergunta pelo caminho mais curto e nós apontamos para o mais seguro. De rosto fechado, ficamos ao lado da paliçada até vê-lo virar a última esquina. Depois voltamos para casa antes de alguém inventar que fizemos algo extraordinário.\\n\\nSabemos que nem todo silêncio é frieza. Quando uma nevasca apaga os marcos, vale mais escolher bem a direção do que prometer que tudo vai ficar bem. Nossas escamas claras somem contra a neve; o que queremos que fique visível é que ninguém precisa adivinhar sozinho onde pisar."]
];
const dragonDamage={Ácido:'ácido',Elétrico:'dano elétrico',Fogo:'fogo',Frio:'frio',Veneno:'veneno'};
const dragonLore='Nós somos draconatos. Nossas histórias de origem não concordam em tudo: alguns clãs falam de deuses e outros dão o crédito aos próprios dragões. Carregamos focinhos, escamas e garras, mas não somos dragões em miniatura. Caminhamos eretos, sem asas nem cauda na descrição de 2014. Crescemos depressa: chegamos à vida adulta por volta dos quinze anos e podemos viver cerca de oitenta.\n\nEm muitas de nossas famílias, dizemos o nome do clã antes do nosso. Quebrar uma promessa fere mais que a reputação de quem a fez: a vergonha chega à casa inteira. Em alguns clãs, uma desonra pode até custar o direito de voltar para casa. Valorizamos a palavra dada, o empenho no que fazemos e a ajuda entre parentes e clãs; a justiça que buscamos nem sempre coincide com a de outro povo.\n\nNão temos um caráter ditado pela cor das escamas. Há quem guarde as tradições e quem escolha outro caminho. Nas nossas cenas, levamos esses valores a mercados, cais e praças: ambientes urbanos imaginados, não cidades exclusivas de cada ancestralidade.';
const dragonCards=dragonScenes.map(([dragon,slug,scene])=>{
 const [damage,area,save]=dragons[dragon];
 return ['dragonborn','Draconato '+dragon,'draconato-'+slug,scene.replaceAll('\\n','\n'),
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
// Aprofundamento autoral para o close. A primeira frase continua no cartão.
const originVignettes={
 elf:'Quando recebemos visitas, começamos pela varanda, não pela biblioteca. Queremos que vejam quanto tempo uma comunidade pode levar para crescer sem arrancar a árvore que já estava ali. Algum anfitrião faz brilhar um fio do próprio manto só para mostrar que sabe. Outro prefere segurar a porta. É nessas escolhas pequenas, e não no sobrenome, que dá para conhecer cada um de nós.',
 woodElf:'As nossas passarelas mudam com as estações. Um caminho que servia para todos no verão pode ficar reservado aos pássaros depois da primeira cheia. Quem cresce entre nós aprende a esperar a floresta responder antes de impor uma solução. Há quem leve esse hábito à escrita, à magia ou ao estudo, longe de qualquer patrulha. Quando estendemos uma mão de cima do galho, é um convite, não uma prova de que todo elfo da mata pensa igual.',
 drow:'Debaixo da pedra, reconhecemos nossa rua mais pelo eco dos passos que pela claridade. Uma festa em uma casa pode ser um assunto delicado para a casa vizinha. Não somos todos devotos das mesmas divindades, nem a superfície nos conhece tão bem quanto às vezes imagina. As luzes que flutuam no retrato servem para marcar esse contraste: não precisamos do dia para notar cor, cuidado ou beleza nas coisas ao nosso redor.',
 dwarf:'Num domingo de feira, algumas de nós atravessam a ladeira com o manto mais bonito e a mesma determinação com que o avô cruzava o vale. Uma trança cuidada, um brinco polido ou um vestido bordado podem contar de que casa viemos; nada disso diz quem será mais teimoso no conselho. Dividimos a memória do clã, não o jeito de senti-la. Entre nós há anãs reservadas, animadas, exigentes e generosas, como há anões de todos esses jeitos.',
 mountainDwarf:'Nos salões de pedra, a roupa de receber visitas não é necessariamente a de atravessar o desfiladeiro. Algumas de nós gostam de tranças elaboradas, lã escura e joias de metal batido; outras entram no salão com o que já estavam usando. A etiqueta é nosso terreno comum, não um temperamento separado para homens e mulheres. A anã no retrato parece severa porque considera antes de responder, não porque precise se parecer com um homem para ocupar espaço.',
 halfling:'Quando paramos numa vila ribeirinha, perguntamos primeiro quem conhece a margem que fica seca no inverno. Depois de meia hora, a pergunta já virou convite para conhecer parentes que nunca vimos. Ser discreto não é ser antipático. Às vezes ouvimos mais justamente porque ninguém presta muita atenção a quem colocou mais um banco perto da mesa. Também há quem nunca tenha saído do bairro: ainda assim sempre sobra um caminho novo entre duas pessoas.',
 stoutHalfling:'Nas casas junto aos pomares, cuidamos do que demora a amadurecer: árvores, amizades e aquele comentário que vale guardar para a hora exata. Quando saímos de viagem, não tentamos transformar a estrada inteira em sala de jantar. Levamos alguns costumes e deixamos que o resto mude. Se nos confundem com gente acomodada, é provável que ainda não tenham visto como defendemos quem aceitou sentar conosco.',
 gnome:'Quando uma engenhoca funciona de primeira, desconfiamos de que ela ainda não entendeu o combinado. Preferimos testar num pátio onde os vizinhos possam opinar e rir, sobretudo se a culpa for nossa. Na palma de uma mão, o passarinho de corda vale tanto pela surpresa que causa quanto pelo mecanismo. Temos quem colecione perguntas sem fabricar nada e quem passe o dia montando coisas sem explicar como chegou à ideia.',
 forestGnome:'Encontrar nossa porta exige mais paciência do que passo leve. Entre raízes, deixamos que os vizinhos pequenos nos avisem do que mudou no caminho. Um gesto serve para compartilhar uma ideia simples; outro talvez só convença um camundongo a não levar aquele botão. Gostamos de truques que passam por acontecimentos comuns, como um ruído no oco de uma árvore. É diferente de mandar na floresta: preferimos conversar com quem já mora nela.',
 human:'Nossas cidades mudam depressa. A rua que ontem era só passagem para o moinho hoje tem quem venda livros ou quem chegue com uma receita de outra costa. Alguns de nós se prendem aos velhos hábitos; outros vivem trocando de ideia. A versão padrão, na ficha, não representa uma cultura mais simples. É apenas o jeito de começar com alguma margem em todo tipo de desafio.',
 humanVariant:'Na mesma praça onde uns estendem um mapa, outros passam pela mureta como se fosse calçada. Não é uma linhagem diferente nem um talento obrigatório. A cena fala daquele momento em que alguém percebe que vale a pena investir numa coisa em vez de espalhar o esforço por todas. Podemos conhecer melhor uma tradição, ganhar uma habilidade prática ou não ter nada em comum com a pessoa do retrato.',
 halfElf:'Às vezes aprendemos a explicar um costume sem reduzi-lo a uma curiosidade. Em outras famílias, ninguém nos pede para servir de ponte e crescemos com um jeito de falar perfeitamente comum para a nossa rua. Não há uma resposta única para pertencer. Podemos guardar uma saudação de cada casa ou inventar a nossa. O sorriso do retrato é de quem sabe que quase toda pergunta sobre origem tem uma história maior por trás.',
 halfOrc:'Às vezes entram numa conversa conosco esperando que o porte conte a história toda. Nossas presas dizem menos sobre a infância, os amigos e os sonhos do que uma tarde no pátio ouvindo a nossa família. Alguns fazem da imponência uma ferramenta; outros acham graça quando alguém se espanta ao ouvi-los falar baixo. A resistência que levamos para a ficha não obriga ninguém a se comportar como se a vida fosse uma briga.',
 tiefling:'Na rua das lanternas, a aparência é a parte da apresentação que não podemos adiar. O resto fica a nosso critério. Alguns de nós aprendemos cedo a ler a reação de quem chega; outros preferimos não gastar a noite explicando parentesco. Se o sorriso parece irônico, pode ser porque já nos perguntaram pela terceira vez se carregar chifres significa dever alguma coisa a alguém. Não confundimos uma herança com um contrato.'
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
 get('origin-preview-caption').textContent=caption+(originVignettes[id]?'\n\n'+originVignettes[id]:'');
 get('origin-preview-aptitudes').textContent=aptitudes;
 get('origin-preview-shared').hidden=!dragon;
 get('origin-preview-common').textContent=dragon?dragonLore:'';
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
const classPreview=get('class-preview');
let previewClass=null;
const classOrder=Object.entries(classes).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR'));
function classArt(id,format,detail=false){
 const key=classStoryOriginId(selectedRace,selectedDragon)+'/'+id+'-'+selectedGender;
 if(!classArtKeys.includes(key))return null;
 const img=document.createElement('img');img.className='class-scene';img.dataset.format=format;
 img.alt=detail?'Cena de '+classes[id].name+' para a origem escolhida.':'';
 if(!detail)img.loading='lazy';img.decoding=detail?'sync':'async';
 img.addEventListener('error',()=>{img.hidden=true;if(detail)get('class-preview-art-status').hidden=false;},{once:true});
 img.src='./assets/portraits/classes/'+key+'.webp';return img;
}
function classOriginLabel(){
 const card=originCards[pendingRace]?.find(([race,,,,,dragon])=>race===selectedRace&&(!dragon||dragon===selectedDragon));
 return card?.[1]??raceProfile(selectedRace).name;
}
function showClassCards(){
 get('class-buttons').replaceChildren();
 get('class-origin-label').textContent=classOriginLabel()+' · '+(genderLabels[selectedGender]??'');
 for(const [id,c] of classOrder){
  const story=getClassStory(selectedRace,id,selectedDragon);
  const hint=story?story.title:c.priority.slice(0,2).map(i=>names[i]).join(' + ');
  const b=tile('class-buttons','class',id,c.name,hint,()=>openClassPreview(id));
  b.classList.add('class-tile');b.setAttribute('aria-haspopup','dialog');
  const img=story&&classArt(id,story.format);
  if(img)b.prepend(img);
 }
}
function openClassPreview(id){
 if(!selectedRace||raceFamily(selectedRace)!==pendingRace)return;
 const story=getClassStory(selectedRace,id,selectedDragon);
 if(!story)return;
 previewClass=id;
 get('class-preview-heading').textContent=classes[id].name+' · '+classOriginLabel();
 get('class-preview-title').textContent=story.title;
 get('class-preview-voice').textContent=story.voice;
 get('class-preview-description').textContent=story.description;
 get('class-preview-personality').textContent=story.personality;
 get('class-preview-scene').textContent=story.scene;
 const art=classArt(id,story.format,true), artBox=get('class-preview-art');
 artBox.replaceChildren();if(art)artBox.append(art);
 get('class-preview-art-status').hidden=Boolean(art);
 get('class-preview-body').dataset.format=story.format;
 const list=get('class-preview-builds'); list.replaceChildren();
 for(const build of story.builds){
  const entry=document.createElement('li'), name=document.createElement('strong');
  name.textContent=build.name+' · '+build.role;
  const look=document.createElement('p'), character=document.createElement('p');
  look.textContent=build.look;character.textContent=build.personality;
  entry.append(name,look,character);list.append(entry);
 }
 classPreview.showModal();get('class-preview-body').scrollTop=0;
}
get('class-preview-back').addEventListener('click',()=>classPreview.close());
get('class-preview-confirm').addEventListener('click',()=>{
 if(!classPreview.open||!previewClass)return;
 const id=previewClass;classPreview.close();
 if(selectedClass!==id){selectedClass=id;selectedSubclass=null;subclassDone=false;recommend();options(true);}
 showSubclassButtons();go(4);
});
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
