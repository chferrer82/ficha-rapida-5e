import {classStoryOriginId} from './class-stories.mjs';

// Cada origem fornece um lugar, algo a proteger e uma fala original.
const pactOrigins={
 humanVariant:['num pátio de oficinas itinerantes','o futuro de uma aprendiz da guilda','Uma promessa vale tanto quanto o trabalho que fazemos para cumpri-la.'],
 elf:['sob os arcos de um jardim de memória élfico','um testemunho preservado por gerações','Aprendi a guardar nomes. Hoje preciso decidir a quem confiar o meu.'],
 woodElf:['numa trilha entre árvores antigas','a passagem segura de quem atravessa a mata','A floresta ensina a deixar caminho aberto para a volta.'],
 drow:['numa travessia iluminada por fungos nas profundezas','uma rota de fuga para pessoas ameaçadas por uma casa rival','Aprendi a escutar quando todos à mesa escolhem o silêncio.'],
 dwarf:['junto às casas de pedra de uma comunidade das colinas','um compromisso firmado entre vizinhos','Uma palavra dada na soleira continua valendo do outro lado da montanha.'],
 mountainDwarf:['na entrada de um salão escavado na montanha','a reabertura de uma passagem que liga dois salões','Aprendi na forja a medir o peso antes de aceitar o metal.'],
 gnome:['numa oficina de mecanismos entre canais e pedras','uma invenção que a comunidade precisa terminar','Minha oficina está cheia de coisas em que só eu acreditava.'],
 forestGnome:['entre as portas abrigadas pelas raízes de um bosque','um refúgio cuja entrada precisa continuar secreta','Devo muito a quem me ensinou a ouvir antes de abrir uma porta.'],
 halfling:['na varanda de uma estalagem à beira de uma estrada','a volta segura de uma caravana de amigos','Já deixei lugar à mesa para quem ainda está a caminho.'],
 stoutHalfling:['num moinho de um povoado de portas baixas','a colheita que sustenta várias famílias','Da minha porta até a última casa, cada saco de farinha tem destino.'],
 halfElf:['junto a uma ponte onde se encontram duas comunidades','um acordo que permita a convivência dos dois lados da ponte','Cresci ouvindo duas versões da mesma história. Agora vão ouvir a minha.'],
 halfOrc:['num pátio comunitário na fronteira','a segurança de quem depende de um abrigo comum','Fui criado entre pessoas que dividiam o peso antes de fazer perguntas.'],
 tiefling:['numa praça onde as famílias se reúnem ao cair da noite','o direito de sua família contar a própria história','Meu sobrenome já abriu discussões demais. Minha palavra é minha.'],
 'dragonborn-azul':['num cais sob o céu carregado de tempestade','um aviso que precisa chegar antes do próximo temporal','No meu cais, o trovão sempre chega depois do aviso.'],
 'dragonborn-branco':['num posto de passagem tomado pela geada','o regresso de viajantes perdidos no frio','No gelo, a primeira obrigação é voltar com todas as pessoas que saíram.'],
 'dragonborn-bronze':['num porto de bronze e pedra voltado para o mar','a segurança das embarcações que entram no porto','Quem mantém o farol aceso assume um compromisso com quem navega.'],
 'dragonborn-cobre':['à margem de um canal sob pontes de pedra rosada','a liberdade de uma comunidade às margens do canal','Uma boa história atravessa o canal mais depressa que qualquer barca.'],
 'dragonborn-latao':['entre os pátios floridos de um bairro de viajantes','uma trégua entre comerciantes que só se encontram nessa rota','Já vi um copo de água e uma conversa salvarem um acordo.'],
 'dragonborn-negro':['sob uma arcada num bairro de águas escuras','a passagem de um mensageiro procurado por duas facções','Em águas turvas, aprendi a esperar até poder ver o fundo.'],
 'dragonborn-ouro':['nos degraus de um salão público ladeado por estandartes','uma palavra dada diante de toda a comunidade','Quando um juramento é público, até quem discorda tem direito de ouvi-lo.'],
 'dragonborn-prata':['numa ponte alta entre torres cobertas de neve','o abrigo de pessoas retidas do lado de fora da cidade','Uma ponte vale por quem consegue atravessá-la em segurança.'],
 'dragonborn-verde':['num pátio de vidro tomado por plantas e trepadeiras','um lugar de cultivo que vários vizinhos administram juntos','Cuidei de raízes que levaram anos para encontrar espaço.'],
 'dragonborn-vermelho':['entre as forjas de um bairro iluminado por braseiros','a continuidade de um ofício que mantém o bairro de pé','Na forja aprendi a reconhecer a hora de tirar a peça do calor.']
};

const patronStories={
 archfey:{
  patron:'Uma grande figura das cortes feéricas, como uma rainha crepuscular ou um senhor das caçadas. Seu poder nasce do encanto e do medo. Uma hospitalidade antiga, um nome verdadeiro ou uma promessa testemunhada podem ter mais valor para ela do que ouro.',
  bond:'Pode tratar seus campeões como convidados, emissários ou peças numa disputa de corte. Uma missão pode envolver devolver uma lembrança, proteger um lugar encantado ou honrar uma regra de hospitalidade combinada no pacto.',
  sign:'uma figura feérica aparece num reflexo que se move fora de compasso',
  bargain:'oferece ajuda em troca de uma promessa de hospitalidade a quem pedir abrigo em seu nome, até a próxima lua nova',
  answer:'Diga quem terá direito à minha porta. Quero ouvir a promessa inteira.',
  later:['Escape Nebuloso: pode desaparecer e se teleportar quando sofre dano.','Defesas Sedutoras: imunidade a encantamento e chance de devolver uma tentativa de encanto.','Delírio Sombrio: pode isolar a percepção de um alvo numa ilusão.']
 },
 fiend:{
  patron:'Um diabo, demônio ou outro corruptor poderoso dos Planos Inferiores. Um diabo pode oferecer termos precisos e cobrar cada palavra. Um demônio pode preferir uma demonstração pública de ousadia ou destruição.',
  bond:'O patrono pode oferecer proteção, influência ou vingança e exigir um favor, um rival derrotado ou uma dívida cobrada. Campeões cautelosos tentam delimitar o que devem e quem fica fora da cobrança.',
  sign:'uma brasa toma a forma de um selo que responde em voz baixa',
  bargain:'oferece ajuda imediata em troca de um favor futuro, com prazo e limites acertados diante de uma testemunha',
  answer:'Escreva o preço antes de me entregar a chama.',
  later:['Sorte do Próprio Corruptor: pode somar 1d10 a um teste de atributo ou salvaguarda.','Resiliência Infernal: escolhe um tipo de dano para resistir, com exceções.','Arremessar pelo Inferno: pode banir brevemente um alvo atingido e causar dano psíquico a quem não for corruptor.']
 },
 'great-old-one':{
  patron:'Uma inteligência cósmica de natureza incompreensível, ligada a espaços remotos ou ao Reino Distante. Seu contato costuma chegar por sonhos, padrões ou pensamentos. A entidade pode sequer perceber quem começou a usar seu poder.',
  bond:'A relação pode funcionar como devoção, investigação ou contágio mental. Uma campeã ou campeão pode escolher investigar um sinal recorrente sem saber se a ordem veio do patrono ou de sua própria interpretação.',
  sign:'um padrão impossível se repete em reflexos e termina como uma frase dentro da mente',
  bargain:'uma inteligência responde uma pergunta; em troca, o personagem aceita investigar a origem do sinal e registrar o que encontrar',
  answer:'Se ouvi sua voz, diga de onde veio o primeiro sinal.',
  later:['Proteção Entrópica: impõe desvantagem a um ataque e pode ganhar vantagem para responder.','Escudo Mental: protege pensamentos e devolve parte do dano psíquico por meio da resistência e do reflexo do dano sofrido.','Criar Servo: estabelece um vínculo telepático e enfeitiça um humanoide incapacitado.']
 },
 undying:{
  patron:'Uma criatura que descobriu como persistir além da vida normal, como um lich erudito, um soberano morto-vivo ou um sábio que venceu a passagem dos séculos. O centro do pacto é a sobrevivência prolongada e a transmissão desse segredo.',
  bond:'Pode ver seus campeões como herdeiros de um arquivo, guardiões de uma tumba ou ajudantes em pesquisas de séculos. A confiança cresce quando cumprem uma tarefa que só dará frutos depois de uma geração.',
  sign:'um sábio de outra época fala ao lado de uma vela cujo pavio permanece intacto',
  bargain:'partilha um primeiro segredo de sobrevivência em troca da preservação de um registro que atravessará gerações',
  answer:'Deixe comigo o que precisa sobreviver à nossa geração.',
  later:['Desafiar a Morte: recupera PV ao ter sucesso numa salvaguarda contra a morte ou ao estabilizar alguém com seu truque.','Natureza Imortal: envelhece mais devagar e deixa de depender de comida, água, ar ou sono.','Vida Indestrutível: recupera PV e pode recolocar um membro decepado.']
 },
 celestial:{
  patron:'Um ser dos Planos Superiores, como um solar, unicórnio ou ki-rin. Concede luz e capacidade de cura. A relação é um pacto pessoal entre duas partes e pode existir fora de um templo ou de uma ordem religiosa.',
  bond:'Costuma chamar seus campeões para socorrer pessoas, enfrentar mortos-vivos ou proteger lugares onde a ajuda não chega. Pode exigir discernimento para decidir quem precisa de cuidado primeiro.',
  sign:'uma presença luminosa surge ao lado de uma pessoa ferida que ninguém conseguiu socorrer',
  bargain:'oferece sua luz se o personagem assumir a tarefa de levar socorro a quem ficou fora da proteção da comunidade',
  answer:'Aceito sua luz. Deixe que eu comece por quem ainda está esperando.',
  later:['Alma Radiante: ganha resistência a radiante e pode reforçar dano de fogo ou radiante de uma magia.','Resiliência Celestial: concede PV temporários ao Warlock e a aliados após descanso.','Vingança Abrasadora: pode se reerguer em vez de fazer uma salvaguarda contra a morte e liberar luz danosa ao redor.']
 },
 hexblade:{
  patron:'Uma força do Shadowfell que se manifesta por meio de armas conscientes ou inspira sua criação. Uma lâmina pode mediar o contato com a entidade. O pacto vincula poder marcial e maldição, sem exigir o Dom do Pacto da Lâmina.',
  bond:'Pode escolher campeões como portadores, defensores de um legado ou adversários de outra arma pactuada. O personagem decide se a arma é uma ferramenta, uma voz a consultar ou uma herança perigosa.',
  sign:'uma lâmina escura reflete um lugar que não existe atrás de quem a segura',
  bargain:'a força por trás da arma oferece uma maldição para defender o que está em jogo, em troca de levar a lâmina a seu antigo posto de vigia',
  answer:'Eu seguro a lâmina. Quero saber quem ela espera encontrar.',
  later:['Espectro Amaldiçoado: pode erguer o espírito de um humanoide derrotado como aliado temporário.','Armadura de Maldições: um ataque do alvo amaldiçoado pode falhar mesmo depois de acertar.','Mestre das Maldições: pode transferir a maldição quando o alvo morre.']
 },
 fathomless:{
  patron:'Uma entidade das águas profundas, como um leviatã, um kraken ou um espírito antigo das marés. Pode manifestar vontade por correntes, ecos submersos ou criaturas vindas de um fundo inalcançável.',
  bond:'Pode enviar campeões à superfície para recuperar algo afundado, anunciar um perigo ou cumprir uma obrigação com o mar. Uma relação amistosa pode começar com um resgate. Uma relação tensa pode começar com uma dívida de salvamento.',
  sign:'a água flui contra a corrente e uma voz vem de uma profundeza que não deveria caber ali',
  bargain:'oferece passagem e socorro, desde que o personagem devolva às águas um objeto retirado sem permissão',
  answer:'Devolvo o que foi tirado. Quem estiver sob minha guarda volta comigo.',
  later:['Alma Oceânica: resistência a frio e comunicação facilitada debaixo d’água. Tentáculo Guardião: o tentáculo pode reduzir dano.','Tentáculos Agarradores: aprende Tentáculos Negros de Evard e ganha benefícios ao conjurá-la.','Mergulho nas Profundezas: transporta o Warlock e companheiros para um corpo d’água conhecido.']
 },
 genie:{
  patron:'Um gênio nobre de um Plano Elemental. Seu tipo pode ser dao, djinni, efreeti ou marid. O receptáculo do pacto pode ser uma lâmpada, um anel, um frasco ou outro objeto pequeno.',
  bond:'Pode tratar seus campeões como agentes, colecionadores ou hóspedes. Favores envolvem recuperar raridades, negociar acesso a um lugar ou resolver uma disputa elemental. Um acordo claro ajuda quando o gênio muda o tom da negociação.',
  sign:'um pequeno receptáculo se abre e uma corrente elemental assume forma diante do personagem',
  bargain:'concede o receptáculo e sua proteção em troca de recuperar algo raro que desapareceu durante uma negociação',
  answer:'Mostre o que você perdeu. Depois decidimos o que será meu por trás dessa porta.',
  later:['Dádiva Elemental: resistência ligada ao tipo de gênio e capacidade temporária de voo.','Receptáculo Protetor: permite levar aliados ao refúgio e abreviar um descanso curto em seu interior.','Desejo Limitado: pode pedir o efeito de uma magia elegível de até 6º círculo.']
 },
 undead:{
  patron:'Um morto-vivo poderoso, como uma soberana vampira, um lich ou uma múmia ancestral. O pacto permite ao Warlock manifestar a presença aterradora do patrono no próprio corpo.',
  bond:'Pode nomear seus campeões como arautos, guardiões de um território ou agentes de uma causa que sobreviveu à sua morte. A aparência da Forma do Pavor pode carregar um símbolo reconhecível para quem já ouviu falar do patrono.',
  sign:'uma sombra coroada se separa de uma lápide e se sobrepõe por um instante ao corpo do personagem',
  bargain:'empresta sua Forma do Pavor em troca de levar a um lugar esquecido os nomes que o patrono quer ver lembrados',
  answer:'Carrego os nomes. A forma que tomar quando me pedirem contas será minha.',
  later:['Toque da Sepultura: reduz necessidades do corpo e pode transformar o dano de um ataque em necrótico.','Casca Necrótica: protege contra dano necrótico e pode evitar cair a 0 PV, liberando uma explosão.','Projeção Espiritual: separa o espírito do corpo e concede capacidades espectrais temporárias.']
 }
};

export function getWarlockPatronStory(raceId,dragon,subclassId){
 const origin=pactOrigins[classStoryOriginId(raceId,dragon)];
 const story=Object.hasOwn(patronStories,subclassId)?patronStories[subclassId]:null;
 if(!origin||!story)return null;
 const [place,stake,voice]=origin;
 return {
  patron:story.patron,bond:story.bond,later:story.later,
  quote:`“${voice} ${story.answer}”`,
  example:`Seu Warlock está ${place} e quer garantir ${stake}. Então ${story.sign}. O pacto poderia começar assim: ${story.bargain}.`
 };
}
