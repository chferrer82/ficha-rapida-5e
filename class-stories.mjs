// Ficção original. Nenhuma ideia de cena restringe raça, classe, gênero ou regras da ficha.
// Ordem editorial das colunas, independente da ordenação visual dos botões.
const storyClassOrder='barbarian bard cleric druid fighter monk paladin ranger rogue sorcerer warlock wizard'.split(' ');

// Cada célula é um conflito ou ato próprio daquela combinação. O narrador é o
// grupo de personagens da classe; cenário racial indica procedência, não destino.
const classStoryRows={
 human:["a praça do sino rachado","franqueza calorosa",
  "Já seguramos a trave de um celeiro enquanto o vizinho discutia de quem era a carroça|Cantamos os nomes de padeiros, vigias e parteiras nas canções em que antes só cabiam reis|Curamos uma feirante que nos devia dinheiro e riscamos a dívida com a mesma mão|Tiramos os paralelepípedos de uma rua para devolver à cidade a nascente que ela tinha esquecido|Trocamos o desfile da guarda por um treino aberto com quem varre a praça|Meditamos ouvindo pregões: se a paz só existe no silêncio, ela não serve para a nossa rua|Guardamos a porta de um júri que julgava alguém da nossa própria família|Lemos as marcas das rodas para trazer de volta um filho que a patrulha já tinha dado por perdido|Devolvemos o sinete que roubamos; o problema foi convencer o dono de que não queríamos recompensa|Estouramos as lamparinas no primeiro dia de trabalho; no segundo voltamos com vidro novo|Assinamos pelo amanhecer de uma pessoa querida e passamos a exigir que o contrato seja lido em voz alta|Medimos o tempo com o forno do padeiro porque o relógio da torre só atrasa nos dias importantes"],
 humanVariant:["o pátio das oficinas itinerantes","irreverência inventiva",
  "Montamos o ringue com as portas que a guilda fechou para nós|Trocamos a última rima por um truque de mãos; a plateia ainda não percebeu de quem era o anel|Aprendemos primeiros socorros com quem amarra andaimes, não esperando cadeira numa academia|Enxertamos uma árvore no cabo de uma ferramenta que ninguém quis aprender a usar|Transformamos a competição de ofícios num exercício em que ninguém ganha sozinho|Treinamos equilíbrio sobre uma viga que a carpinteira jurava estar perfeitamente nivelada|Defendemos o direito de um aprendiz contestar o mestre em plena formatura|Rastreamos uma remessa desviada pelo verso dos recados que o correio jogou fora|Trouxemos a ferramenta certa para a porta errada e descobrimos o roubo antes do guarda|Refazemos nosso primeiro feitiço em cada ofício que aprendemos: nem toda oficina tem as mesmas saídas|Negociamos prazo para aprender um talento, não para receber um pronto|Mostramos nossa hipótese a uma criança que desmontou o modelo e explicou o erro"],
 dwarf:["as casas de pedra nas colinas","teimosia afetuosa",
  "Carregamos o barril mais pesado para a mesa de quem perdeu a colheita; agradecimento em público é que não|Transformamos uma briga por herança em duas quadras que toda a vizinhança sabe de cor|Contamos as batidas do pilão para não perder o ritmo enquanto revezamos à cabeceira da pessoa mais velha da vila|Seguramos um pomar no morro com raízes onde o conselho jurava que só uma muralha resolveria|Fazemos o exercício do escudo na subida da lavoura, porque uma boa parede precisa saber andar|Treinamos a respiração no compasso do moinho e não admitimos que é saudade|Escoltamos até o alto da colina o cobrador que todos queriam jogar ladeira abaixo|Encontramos pelo pó de calcário a ovelha que a criança jurava ter fugido para o céu|Refizemos as soleiras de ardósia de quem perdeu a casa, deixando que pensem que o dinheiro veio do conselho|Pedimos desculpas ao avô esculpido quando a chama de nossa mão acendeu o lampião dele sozinho|Penhoramos uma canção de ninar para pagar a cura da plantação e agora tentamos lembrar a melodia|Copiamos os nomes dos mortos em pedra antes de testar qualquer feitiço para ouvir os ecos"],
 mountainDwarf:["o portão suspenso entre fortalezas nevadas","orgulho lacônico",
  "Batemos os punhos na comporta travada para anunciar que ainda havia gente pelo lado de fora|Escrevemos a última estrofe do hino no verso de uma ordem de retirada|Levamos a maca pela passagem mais íngreme para poupar ao ferido a humilhação de ser carregado pela porta principal|Deixamos a avalanche passar em vez de mandar o gelo obedecer ao mapa|Posicionamos dois estilos de luta no mesmo portão e mandamos o árbitro voltar para dentro|Contamos as gotas do degelo até ouvir uma rachadura que os martelos escondiam|Assumimos a culpa pela ponte aberta para refugiados, mas não entregamos o nome de quem girou a chave|Guardamos no bolso uma pedra de cada trilha que fechamos antes da tempestade|Trocamos a fechadura do arsenal por uma em que até a sentinela desatenta percebe a violação|Testamos o brilho das nossas mãos contra a neve para saber se a guarnição consegue nos ver|Mandamos o patrono esperar à porta até terminar a cerimônia de despedida|Erguemos uma proteção improvisada na biblioteca da fortaleza enquanto o degelo ameaçava os registros ancestrais; o tomo mais valioso era o que ninguém lembrava de ter escrito"],
 elf:["um palácio-jardim entre árvores antigas","cortesia afiada",
  "Abandonamos a varanda imperial para erguer o portão com quem dorme do lado de fora|Erramos deliberadamente a reverência no terceiro verso para a criadagem poder rir primeiro|Tratamos o jardineiro com as toalhas reservadas à visita importante|Podamos o brasão vivo em plena reunião para a árvore voltar a receber luz|Desafiamos a esgrima da corte a estudar o jeito como a guarda da cozinha defende um corredor estreito|Trocamos o luxo do salão pelo pátio onde a chuva denuncia cada passo ruim|Levamos para testemunhar a única voz que a corte não admitia ouvir|Marcamos os rastros de um veado nos azulejos que nossos tutores juravam nunca ter saído do lugar|Roubamos uma assinatura do escrivão; deixamos a joia que a plateia esperava ver sumir|Nossa magia fez florir o pátio na estação errada, então fomos nós que carregamos as mantas quando esfriou|Arriscamos a reputação da casa para cobrar da entidade o que ela prometera às famílias, não ao brasão|Comparamos um manuscrito venerado com a cópia corrigida pelo jardineiro e guardamos as duas"],
 woodElf:["uma passarela viva na mata fechada","humor seco e atenção ao redor",
  "Seguramos uma árvore inclinada até a última pessoa sair da ponte de cipó|Cantamos o aviso de cheia numa melodia que não assusta os bichos|Montamos uma enfermaria no alto enquanto o rio tomava os caminhos de baixo|Seguimos as formigas para encontrar água antes de discutir com os mapas|Ensinamos os guardas da copa a alternar arco e lâmina sem derrubar o solado na cabeça de quem passa embaixo|Ensaiamos a queda no musgo antes de treinar a subida nos galhos|Estendemos nosso compromisso de guarda à aldeia que continuava a cortar árvores contra nossos conselhos|Descobrimos um rastro falso porque pegadas limpas demais não atravessam chuva|Desviamos a patrulha de um ninho recolocando no galho as fibras que ela jurou não ter deixado|Apagamos nossa luz de reflexo para não tirar de um bicho noturno a chance de atravessar|Cumprimos o acordo com a voz do poço, mas fizemos questão de saber quem fechava a tampa|Testamos a teoria da luz lunar sob três copas até admitir que o fungo tinha razão"],
 drow:["uma galeria de fungos sob a rocha","ironia de conspiração",
  "Chamamos a atenção para o próprio medo no instante em que alguém de nós precisava atravessar sem ser visto|Compusemos o refrão em duas intensidades: uma para a festa, outra para os guardas lá em cima não ouvirem|Reservamos a última faixa limpa à pessoa da casa rival, pensando no escândalo que isso daria|Abrimos clareiras na crosta de sal para o fungo reencontrar chão fértil|Revezamos a defesa na boca do túnel onde a luz da superfície confunde até a boa pontaria|Treinamos em degraus que a vista percebe tarde, até o pé aprender a perguntar primeiro|Reconstituímos os nomes apagados do caderno da guarda antes de o levar a julgamento|Seguimos as zonas sem brilho da caverna para descobrir quem estava retirando os fungos luminosos|Substituímos o mapa oficial por um que mostra também o caminho de volta|Aprendemos a confessar que nosso primeiro clarão assustou mais os amigos do que os perseguidores|Tomamos emprestado o nome da entidade para abrir uma porta e agora fazemos questão de nunca usá-lo diante de uma criança|Estudamos por que as luzes de treino somem no mesmo trecho de galeria, sem culpar as lâmpadas"],
 halfling:["uma estalagem à beira da estrada","astúcia bem-humorada",
  "Derrubamos a mesa reservada aos cobradores, depois pedimos que ajudassem a erguê-la para servir a ceia|Cantamos a balada do ladrão que devolveu a travessa porque o assado ainda não estava pronto|Mudamos as mesas de lugar para que o viajante ferido pudesse ver a porta e respirar melhor|Abrimos uma passagem no jardim para que os ouriços não precisassem mais atravessar a cozinha|Treinamos a defesa do salão com uma regra da casa: não desperdiçar a sopa|Aprendemos a descer a escada que range sem acordar a avó que fingia dormir|Ficamos com a chave do quarto mais seguro para a primeira pessoa a quem negassem pouso|Achamos o mensageiro pela trilha de sementes que seu casaco soltava, não pelas pegadas|Escondemos a carta dentro do saleiro e fomos repreendidos por escrever em papel grande demais|Conjuramos um brilho no átrio e os hóspedes esperaram que a conta dobrasse; pedimos só um banco do lado de fora|Perguntamos ao patrono se o pacto incluía hospedagem e acabamos devendo a mobília|Copiamos nossas notas de magia em cartões do tamanho certo para caber debaixo de uma caneca"],
 stoutHalfling:["o pátio de um moinho fortificado","bravura sem alarde",
  "Aguentamos a engrenagem parada no ombro enquanto alguém soltava a manga de quem ficou preso|Entoamos uma canção de moagem para que os vizinhos soubessem que a aldeia ainda não se rendeu|Separamos água, pano e farinha no escuro para tratar a mão ferida de quem se recusava a parar de trabalhar|Testamos o leito do regato antes de mexer no dique que alimentava o moinho|Bloqueamos a roda principal e treinamos ao som dos pés, sem o moído habitual encobrindo erros|Pisamos nos sacos pela manhã para aprender a não desperdiçar movimento à tarde|Abrimos a reserva de inverno antes que o conselho concordasse sobre quem tinha direito a comer|Seguimos o cheiro de cevada até o depósito onde armazenaram a farinha desviada|Marcamos a tranca com farinha para saber de qual lado alguém tentaria forçá-la|Ganhamos um cansaço danado apagando com magia a primeira fornalha que acendemos por susto|Aceitamos cobrar um favor da coisa que mexia com o moinho e escrevemos no contrato que criança não paga dívida|Provamos que o ruído noturno vinha dos pesos do moinho e deixamos a história do fantasma para as crianças"],
 gnome:["uma oficina de pedra cheia de molas","entusiasmo meticuloso",
  "Partimos a estrutura do teste, depois catalogamos com gosto todos os pontos em que ela devia ter aguentado|Afinamos a música pelo clique dos autômatos e demos aos dois desafinados os melhores solos|Fizemos uma tala com o resto de um relógio e proibimos a oficina de perguntar para onde foi a engrenagem boa|Desmontamos um regador automático quando vimos que ele molhava todo dia o fungo que só precisava de sombra|Usamos sinetes de cera para comparar marcas de acerto sem transformar o treino em feira de humilhação|Inventamos um metrônomo que nos venceu na paciência, coisa de que ainda não gostamos de falar|Delimitamos a segurança da demonstração antes do discurso e paramos tudo quando a plateia se aproximou demais|Seguimos uma peça que cai a cada curva para encontrar o ajudante perdido sob o piso|Fizemos a caixa de música tocar quando alguém mexesse no fundo falso; a pista quase virou bis|Anotamos todas as vezes em que uma faísca involuntária pareceu coincidência e guardamos a lista no cofre|Oferecemos uma máquina de medir o tempo a quem nos prometia eternidade, só para ver se aceitava|Rasgamos a tese antiga para poder escrever na margem do protótipo que finalmente funcionou"],
 forestGnome:["um refúgio entre raízes fechadas","curiosidade cúmplice",
  "Paramos para tirar um esquilo da clareira antes de admitir que o rugido que ouvimos vinha de nós|Improvisamos uma toada com o piado de dois passarinhos e aprendemos a repetir só o que eles queriam|Devolvemos uma doninha ao ninho e aproveitamos para tratar a mão humana que ela tinha mordido|Consultamos a coruja sobre o tronco antes de culpar o madeireiro pelo oco|Armamos um treino de vigia em folhas secas para aprender o que a floresta escuta quando andamos|Em vez de espantar a aranha, desviamos dela durante todo o exercício até decorar onde passava seu fio|Escoltamos de volta ao povoado a criança que chamavam de ladra por devolver um filhote cativo|Descobrimos pelo esquilo de orelha rasgada em que árvore a trilha falsa terminava|Espalhamos risadas ilusórias pelo mato para encobrir o caminho da família que não podia ser encontrada|Juramos que o brilho saiu do vagalume, até vermos que o bicho estava olhando para nós também|Aceitamos falar com uma presença que nega sombras e deixamos os camundongos decidir se ela podia pisar ali|Perguntamos a um sapo quando cai a primeira gota, não para obter a hora exata, mas para saber o que medir"],
 halfElf:["uma alfândega com dois relógios","afeto diplomático",
  "Interrompemos a briga na alfândega arregaçando as mangas junto de quem descarregava os barcos|Compusemos uma canção que muda de sentido quando a plateia decide em que língua a canta|Escrevemos os nomes dos doentes como eles próprios pediram, apesar dos formulários das duas margens|Estudamos os juncos que serviam de fronteira no papel mas espalhavam sementes dos dois lados|Organizamos um treino com os sentinelas das duas torres para que ninguém precisasse marchar ao toque do sino alheio|Fizemos o exercício inteiro entre o primeiro relógio adiantado e o segundo atrasado, sem confiar em nenhum|Guardamos a testemunha de cujo sotaque as duas autoridades riram|Achamos um barco pelo padrão das cordas nos dois portos, sem perguntar a quem ele devia imposto|Entregamos dois salvo-condutos sem brasão à primeira família que não tinha parente com sobrenome útil|Apagamos metade dos castiçais de cada mesa na primeira negociação em que nos chamaram de neutros|Assinamos um acordo numa terceira língua para poder escolher pessoalmente cada palavra de nossa obrigação|Emendamos as duas versões de uma carta perfeitamente legal que deixava a mesma pessoa sem casa"],
 halfOrc:["um pátio comunitário na fronteira","ternura de poucas palavras",
  "Erguemos a trave do alojamento, e só gritamos com quem tentou ajudar do lado de baixo|Guardamos silêncio no meio da canção para ouvir a voz baixa de quem sempre a jogava fora|Ajoelhamos devagar junto de quem temia nossas presas e deixamos que pedisse ajuda primeiro|Enxertamos uma flor no toco usado para afiar machados, apesar das apostas sobre sua sobrevivência|Deixamos a porta do treino aberta a quem duvida que força possa ser ensinada com cuidado|Passamos semanas aprendendo a amparar uma queda sem esmagar um único botão|Emprestamos nosso nome a uma queixa que ninguém ousava assinar, sem falar por quem fez o relato|Seguimos as marcas de uma caixa que alguém arrastava já sem forças, antes que o vento as apagasse|Desmontamos a tranca de um armazém sem que o vigia ouvisse um só grunhido|Aprendemos a segurar a primeira chama na ponta dos dedos em vez de fechar o punho|Tomamos nota da voz que prometeu nos fazer temidos; foi a palavra 'necessário' que exigimos no contrato|Calibramos a pena com um peso mínimo até escrever sem rasgar a página que todos disseram que não leríamos"],
 tiefling:["um teatro de tijolos no fim da rua","provocação sem crueldade",
  "Carregamos as caixas do palco até a saída enquanto a rua apostava que seríamos a causa do tumulto|Tiramos da abertura a piada pronta com nossos chifres e o público acabou rindo do juiz|Guardamos o banco junto à janela para a pessoa que desconfiava mais de nós do que da própria febre|Salvamos as raízes de uma figueira do calor das lareiras, porque gostar das brasas não nos autoriza a queimar tudo|Ajustamos as correias da armadura diante do espelho rachado sem tapar os chifres para o retrato da guarda|Usamos a cauda para perceber a luz da vela atrás de nós sem deixar que a postura se desmanche|Ficamos ao lado de quem testemunhou contra nós quando foi a vez de aquela pessoa precisar de escolta|Seguimos as pegadas de cinza depois de explicar que não tínhamos acabado de sair de um inferno|Riscamos da senha da guilda a palavra infernal que alguém escolhera só porque estava na moda|Corrigimos o cartaz que chamava toda nossa magia de fogo; não contamos como apagamos a palavra|Lemos cada cláusula do pacto antes de nos sentar; herdar um estigma não é herdar uma dívida|Reproduzimos um efeito três vezes para provar que mãos treinadas também conseguem o que lançam nossas vozes"],
};

// Draconatos: dez cidades fictícias. O elemento colore o acontecimento, nunca a moral.
const dragonStoryRows={
 'dragonborn-negro':["um aqueduto de pedra corroída","desconfiança cortês","Carregamos o corrimão limado pela água antes que alguém o usasse para cruzar|Cantamos baixinho os nomes de quem cuida dos canos e ninguém vê|Isolamos e lavamos a pele de um aprendiz ferido antes que o chefe viesse procurar culpados|Cultivamos musgo em tanques separados para descobrir de onde vinha a acidez|Mantemos um escudo de reserva perto da comporta que estraga as dobradiças|Praticamos firmeza sobre as pedras que o ácido deixou lisas|Reabrimos o registro de manutenção que o conselho mandou raspar|Seguimos uma faixa de pedra esbranquiçada até a saída de uma tubulação irregular|Recolhemos um livro de contas através de uma fresta que não devia existir|Lançamos o clarão de teste para longe das vigas corroídas, onde ninguém precisava se esconder|Pedi à voz que vinha da água que me deixasse atravessar. Ela disse que muita gente já tinha passado por ali. Quando perguntei se alguém tinha voltado, ficou em silêncio|Guardamos amostras da argamassa corroída com as etiquetas dos responsáveis por cada reparo"],
 'dragonborn-azul':["um mercado de telhados na rota das tempestades","pressa precisa","Erguemos as tendas encharcadas antes que acumulassem o peso de outra chuva|Mudamos o refrão para marcar o intervalo entre relâmpagos no mercado|Fizemos quem estava encharcado aceitar nossa manta antes de perguntar quanto custava o atendimento|Plantamos capins altos no ponto que a enxurrada sempre arrancava da rua|Treinamos o sinal de recuo em três posições, para ninguém depender do grito durante o trovão|Aprendemos a descer de um telhado sem pular quando o flash da tempestade nos cega|Assinamos a ordem para abrir as lojas como abrigo sem cobrar pela entrada|Achamos a tenda desaparecida pelo rastro de ilhoses arrancados à força|Usamos a pausa entre dois trovões para ouvir onde alguém batia sem que o beco todo percebesse|Fizemos a centelha saltar para longe dos comerciantes e então acordamos os que dormiam na rota da tempestade|Exigimos que o pacto respeitasse o minuto de silêncio depois de cada raio|Medimos a sombra do para-raios durante uma semana antes de corrigir o esquema da escola"],
 'dragonborn-latao':["uma arcada de arenito com pátios frescos","generosidade tagarela","Arrastamos um toldo caído sem interromper a conversa que impedia o pânico|Fizemos uma pausa na história para que a hóspede pudesse contar melhor a parte em que nós estávamos errados|Montamos uma mesa de água e panos frescos no ponto em que as colunas fazem mais sombra|Dividimos a água com as plantas do pátio e perguntamos às cozinhas quais folhas já sabiam aproveitar|Ensinamos a guarda a proteger uma roda de conversa sem tratá-la como tumulto|Ouvimos a história mais comprida do pátio tentando manter a mesma postura até o final|Levamos quem não tinha pouso à melhor mesa da arcada, sabendo que iriam reclamar de nossa falta de protocolo|Encontramos um visitante pelo rastro de barro seco no piso que alguém havia lavado na véspera|Fizemos três vendedores esquecerem a briga enquanto entregávamos a chave ao único que devia tê-la|Estudamos a chama que assava o primeiro pão que pudemos oferecer sem queimar a beirada|Incluímos uma cláusula de hospitalidade no contrato com quem nunca tinha sentado à mesa|Usamos os arcos como marcador de sombra até saber quando explicar a experiência aos vizinhos"],
 'dragonborn-bronze':["um farol ao fim do cais","franqueza solidária","Firmamos os pés contra a ressaca e sustentamos a travessa do cais no ombro enquanto a última família subia para o farol|Inventamos um refrão que atravessa o vento sem obrigar a tripulação a gritar|Tratamos a ferida que parecia menor enquanto ainda dava para soltar o cabo da doca|Replantamos as gramíneas que firmam a duna em vez de subir a muralha de proteção|Revezamos praticantes de guarda do cais, vigia alto e escudo móvel num resgate simulado|Aprendemos com as cordas molhadas o que a gente não aprende em piso seco|Mantivemos acesa a luz para o barco de quem tinha votado por fechar nosso cais|Seguimos o lodo deixado pelos remos para achar a tripulação que remou na contramão da maré|Pusemos de volta no prego o sino que alguém queria fazer tocar antes da hora|Mantivemos a descarga longe da corda na prática em que a condução do raio falhou|Pactuamos passagem com uma voz de neblina e marcamos no papel quem não devia nada a ela|Lemos séculos de anotações do farol até descobrir quais tempestades ninguém se dava ao trabalho de catalogar"],
 'dragonborn-cobre':["um canal de pontes baixas e azulejos","ironia prestativa","Destravamos na força a roda de uma barcaça e chamamos de coreografia para salvar o orgulho da tripulação|Cantamos a notícia verdadeira no verso em que todo mundo esperava a mentira|Tratamos uma queimadura química sem fazer a piada que o aprendiz já vinha contando sobre si mesmo|Mudamos os vasos da ponte para ver onde as plantas cresciam sem pingar sobre o perfumeiro|Comparamos o alcance do arco e da lança sem deixar que a competição interrompesse a passagem das barcas|Treinamos em cima da linha de azulejos onde as marolas mostram quem transfere o peso cedo demais|Fizemos questão de ler as letras miúdas da ponte antes de cobrar pedágio de quem a construiu|Lemos a espuma do canal para separar a trilha dos fugitivos da água que vinha da tinturaria|Fizemos o fiscal procurar uma porta escancarada e guardamos a chave só até o dono aparecer|Jogamos fora o enfeite que brilhava quando nossa magia tocava a água; o barqueiro precisava ver onde pisava|Corrigimos a caligrafia do contrato até o patrono ter tempo de descobrir por que não íamos assinar|Testamos três réplicas de um mesmo azulejo na água do canal para descobrir por que só ele perdia a cor"],
 'dragonborn-verde':["uma estufa pública de plantas medicinais","cautela curiosa","Carregamos as bandejas para longe da fuligem antes de mostrar a alguém onde começou a irritação|Contamos a história de uma planta amarga sem revelar quem nos convenceu a prová-la|Colamos etiquetas que se leem sem levantar o frasco e fizemos o responsável pela estufa conferir duas vezes|Removemos a trepadeira do único canteiro onde ela crescia bem para salvar o resto da coleção|Defendemos a estufa durante o exercício com um acordo claro: nada de atropelar quem cuida das plantas|Usamos o cheiro de hortelã para perceber que estávamos prendendo a respiração durante a guarda|Recusamos esconder a pesquisa que dava lucro e adoecia os vizinhos|Localizamos o caminho percorrido por um frasco sem tampa pelas folhas que murcharam|Devolvemos três recipientes trocados antes que alguém notasse como era fácil alcançar a prateleira de cima|Testamos o efeito do feitiço na ventilação antes de montá-lo para a visita dos aprendizes|Escrevemos à mão quais sementes uma promessa nunca autorizava a colher|Escondemos os resultados mais bonitos até confirmar que o pólen não vinha de um vaso vizinho"],
 'dragonborn-vermelho':["uma praça de forjas e fogueiras cívicas","convicção franca","Arrastamos a fornalha que ameaçava o caminho de saída sem pedir de quem era a festa|Mudamos a ordem das músicas quando a fumaça impediu a última fileira de enxergar o palco|Abrimos uma enfermaria fora do calor e insistimos em examinar também quem veio trazer os outros|Separamos os brotos que voltam depois do fogo daqueles que não voltam, para contestar a queima da colina inteira|Ensaiamos evacuação no mesmo piso usado para o torneio, porque marcar ponto nunca abriu uma saída|Praticamos controle perto da brasa o bastante para sentir calor sem zombar de quem precisou recuar|Impusemos a pausa na festa quando a entrada ficou lotada e assumimos o prejuízo diante dos mercadores|Achamos a origem das fagulhas por cima dos telhados, antes que alguém culpasse a forja rival|Extraímos a lista de ingressos falsos antes de devolver ao festeiro o próprio bolso|Fizemos luz para guiar pessoas para longe da fogueira mesmo quando nos pediram mais espetáculo|Incluímos o dever de não trocar aplauso por risco no acordo com quem queria que a chama nunca baixasse|Comparamos a cor da chama com o metal aquecido para corrigir uma velha receita da praça"],
 'dragonborn-branco':["uma rua sobre o gelo de um canal","economia de palavras","Mantivemos um trenó imóvel até saírem os pequenos sem contar que o gelo já falava por baixo|Cantamos pouco e baixo para a pessoa perdida ouvir de onde vinha a margem|Trocamos o tecido molhado de um mensageiro antes de ler a ordem que ele trazia|Notamos primeiro o sumiço dos juncos onde a água começava a descongelar|Treinamos quem avança de cada lado do trenó sem obrigar todos a usar o mesmo passo|Aprendemos a cair devagar o suficiente para ainda escolher onde pôr o peso|Recusamos o atalho pelo canal enquanto não desse para passar também uma carroça leve|Seguimos um risco raso demais para trenó e descobrimos onde a corda de resgate tinha arrebentado|Escutamos através do gelo a passagem de um bote que apagou as próprias luzes e fechou cedo demais a porta|Desfizemos o primeiro desenho que parecia geada bonita antes que alguém confundisse a parte segura da ponte|Ouvimos a voz sob a camada branca, mas só respondemos quando também conseguimos ouvir o companheiro do outro lado|Trouxemos a primeira amostra derretida ao conselho para mostrar que o nosso termômetro podia mentir"],
 'dragonborn-prata':["uma ponte alta coberta de geada","gravidade acolhedora","Fizemos contrapeso do nosso corpo na corda até atravessar quem paralisou no meio da ponte|Entoamos uma melodia reconhecível de olhos fechados para marcar com calma o passo no nevoeiro|Envelopamos a mão gelada de quem ainda segurava o corrimão e esperamos que soltasse por conta própria|Plantamos flores na parte baixa da ponte para entender onde os ventos tiravam terra das juntas|Posicionamos quem cobre de longe atrás de quem pode receber o primeiro impacto de uma tábua solta|Contamos o intervalo entre rangidos até separar a madeira firme da peça que precisava de reparo|Pedimos perdão por manter a ponte aberta mais tempo do que devíamos e fomos nós que a fechamos|Encontramos uma marca fresca de luva no corrimão que todos juravam nunca ter sido tocado naquela manhã|Voltamos para devolver atrás do marco o bilhete que alguém esconderia de qualquer guarda afobado|Acendemos um fio de luz a poucos passos da saída sem fazer quem tem medo de altura olhar para baixo|Pedimos que a presença da névoa dissesse nossos nomes sem abreviar nenhum, antes de falar de preço|Aprendemos a medir o vento pela curva dos pingentes de gelo que a régua do mestre não alcançava"],
 'dragonborn-ouro':["os degraus de um salão de juramentos","solenidade com senso de humor","Fizemos o primeiro discurso em voz baixa para todos perceberem quem estava procurando passagem pela escada|Mudamos a homenagem pública para que a pessoa homenageada ainda pudesse interromper a própria história|Sentamos no degrau mais baixo com quem não conseguia atravessar a multidão até o salão|Cultivamos mudas entre as pedras de um pátio onde nunca deixavam entrar quem cuidava da horta|Ensinamos três maneiras de defender o mesmo degrau sem obrigar ninguém a se curvar à nossa|Refizemos o último passo da cerimônia até que ele não parecesse uma licença para empurrar o vizinho|Renovamos o compromisso diante de quem tinha sido excluído do primeiro acordo|Seguimos as marcas de barro sob a passadeira de gala até o quarto de quem chegou cedo demais|Entramos pela porta principal e saímos antes de alguém perceber que tínhamos tirado uma cláusula falsa da ata|Mantivemos a luz ao alcance de quem precisava ler sua declaração, mesmo que a sombra apagasse o brasão|Exigimos que o patrono ficasse na mesma altura que nós durante as negociações|Preservamos a versão rascunhada de um antigo juramento para que as pessoas lessem quem apagaram dele"],
};

// Cada papel é inspiração visual/narrativa, não preset de equipamento ou poder.
const classBuilds={
 barbarian:[['vanguarda','Vanguarda','Corpo a corpo','Corpo robusto e pesado, mãos calejadas, postura de quem firma os dois pés, proteção leve ou sem armadura.','Lealdade feroz; às vezes confunde pedir ajuda com desistir.']],
 bard:[['duelo','Duelista teatral','Corpo a corpo','Corpo esguio, pulso firme, rapieira equilibrada e roupa leve de movimento.','Adora chamar atenção; precisa aprender a dividi-la.'],['inspiracao','Voz da retaguarda','Suporte a distância','Corpo de porte moderado, respiração ampla, roupa flexível e instrumento de viagem.','Conhece o peso de um silêncio; às vezes deixa para falar o que importa tarde demais.']],
 cleric:[['escudo','Guardião da linha','Corpo a corpo e suporte','Porte firme, malha de serviço, escudo gasto e símbolo sagrado à mão.','Protege sem exigir reverência; quer salvar todo mundo, mesmo a custo do descanso.'],['socorro','Socorro no campo','Suporte a distância','Porte mais ágil, bolsa de ataduras ao alcance, símbolo erguido e armadura ajustada.','Mantém o tom sereno em crise; detesta pedir que cuidem de si.']],
 druid:[['terreno','Tecelão do terreno','Controle a distância','Constituição enxuta, mãos marcadas de terra, manto de fibra e foco vegetal, sem armadura de metal.','Trata pressa como último recurso; pode parecer indiferente quando só está observando.'],['cajado','Guardião do caminho','Corpo a corpo','Porte compacto, antebraços fortes, bastão e escudo de madeira.','Prefere ficar perto de quem pode tropeçar; não delega com facilidade.']],
 fighter:[['duas-maos','Impacto a duas mãos','Corpo a corpo','Ombros largos e pernas sólidas, arma pesada funcional, guarda baixa.','Honra a franqueza; decide cedo demais.'],['escudo','Linha de escudo','Defesa corpo a corpo','Porte robusto, treinamento de equilíbrio, escudo largo, arma de uma mão.','Gosta de uma posição segura; hesita em abandoná-la.'],['arqueiro','Arqueiro de cobertura','Combate a distância','Silhueta atlética e seca, costas treinadas para a puxada, antebraço protegido. Arco curto para ancestrais Pequenos.','Espera a hora certa; tem dificuldade de aceitar que nem tudo dá para esperar.']],
 monk:[['proximidade','Disciplina de proximidade','Corpo a corpo','Musculatura seca, mãos livres, nenhum escudo ou armadura, tecido leve de treino.','Mantém a compostura, mas transforma quase tudo em exercício.']],
 paladin:[['escudo','Amparo do escudo','Defesa corpo a corpo','Porte sólido, armadura de serviço, escudo e espada à mão.','Leva promessas a sério e corre o risco de prometer mais do que dá para entregar.'],['vanguarda','Vanguarda do compromisso','Corpo a corpo','Presença marcial, passada ampla e arma a duas mãos apropriada ao seu tamanho.','Assume a frente depressa; nem sempre percebe quando alguém quer caminhar ao lado.']],
 ranger:[['arqueiro','Observador de distância','Combate a distância','Porte esguio e resistente, arco curto para tamanho Pequeno, capa leve e mobilidade nos ombros.','Conta passos muito bem e subestima o valor de pegar o caminho bonito.'],['laminas','Batedor de lâminas','Corpo a corpo','Porte compacto, pernas fortes, duas lâminas leves e roupa que não prende na vegetação.','Chega antes da ameaça; às vezes também chega antes do aviso.']],
 rogue:[['duelo','Lâmina discreta','Corpo a corpo','Atlético e leve, rapieira ou espada curta, botas flexíveis, sem armadura pesada.','Resolve conflitos rapidamente e demora a contar o que fez.'],['disparo','Atirador oculto','Combate a distância','Corpo leve, capa curta e arco curto mantido perto do eixo.','Observa as rotas de saída até nas casas de amigos; chama isso de educação.']],
 sorcerer:[['rajada','Centelha instintiva','Magia ofensiva a distância','Estrutura ágil e leve; postura que reage antes de mirar; escamas discretas da Linhagem Dracônica, se explorada, sem trocar ancestralidade.','Confia na intuição; aceita com relutância que precisa praticar.'],['controle','Pulso contido','Controle mágico','Porte leve, mãos precisas, expressão contida e traje sem armadura.','Mede o efeito em quem está à volta; às vezes segura demais uma resposta necessária.']],
 warlock:[['raio','Portador da rajada','Magia ofensiva a distância','Porte esguio, couro leve e gesto de conjuração decidido, sem iconografia de pacto da lâmina.','Gosta de uma resposta clara, mesmo quando a pergunta foi inconveniente.'],['oponente','Leitor de pactos','Controle mágico','Porte ágil, livro comum de notas (não dom de pacto), símbolo pessoal e roupa discreta.','Nunca aceita a primeira definição de uma palavra; tenta negociar até com quem só quer companhia.']],
 wizard:[['evocacao','Evocação estudada','Magia ofensiva a distância','Porte leve, postura alinhada, dedos marcados de tinta, grimório e roupa de viagem; nada de físico de guerreiro pesado.','Quer entender precisamente o que fez; anota inclusive quando não dá certo.']],
};

const storyClassVoices={
 barbarian:['Fôlego na frente','vigor sem ostentação','Quando chega a hora, temos o hábito de entrar primeiro. Nem sempre sabemos admitir que outra pessoa também aguenta o peso.','agir diante de um obstáculo com o corpo inteiro'],bard:['Uma voz entre outras','brincadeira que escuta','Buscamos quem ainda não teve vez. Nosso risco é gostar tanto de uma boa história que o enfeite toma o lugar de quem a viveu.','tocar ou falar em contraponto a quem ocupa a dianteira'],cleric:['O que podemos carregar','acolhimento exigente','Gostamos de oferecer ajuda concreta antes da homilia. Precisamos aprender a não confundir quem mais chama com quem mais precisa.','assistir uma pessoa em dificuldade enquanto outra protege o acesso'],druid:['O lugar também responde','paciência desconfiada','Damos atenção ao que cresce sem pedir licença. Extraímos pouco de uma paisagem até entender o que ela faz para continuar de pé.','proteger o lugar por meio de gesto preciso e posição escolhida'],fighter:['A prática vale mais','disciplina aberta a correção','Confiamos no treino que acaba com alguém nos corrigindo. Respeitamos quem muda de plano sem transformar isso em derrota.','cooperar de três posições: impacto próximo, escudo entre o perigo e o grupo, arco em linha separada'],monk:['Antes do próximo passo','autocontrole com limites','Temos apreço por saber onde pôr os pés. Quando a situação foge do treino, nossa primeira tarefa é não fingir que o corpo já sabe.','demonstrar equilíbrio e economia de esforço numa dificuldade concreta'],paladin:['Quem pode cobrar de nós','responsabilidade assumida','Tratamos a palavra dada como algo que as outras pessoas podem cobrar de nós. O difícil é reconhecer qual dever vem primeiro quando dois entram em conflito.','defender a passagem em dupla: uma figura ampara e a outra mantém a vanguarda'],ranger:['Por onde ainda dá','observação sem alarde','Fazemos perguntas a coisas que não respondem com palavras. Às vezes guardamos as conclusões demais e quem está conosco demora a entender a mudança de rumo.','comparar sinais do lugar: uma pessoa faz cobertura à distância, a outra reconhece o terreno perto'],rogue:['A pista fora de vista','atenção à margem','Aprendemos a reparar no que ninguém acha importante. Ainda estamos decidindo quando guardar uma informação é cuidado e quando é só medo.','trocar um sinal silencioso entre cobertura distante e intervenção próxima'],sorcerer:['A mão que acende','espanto disciplinado','Descobrimos partes de nós em horas impróprias. Estamos aprendendo a separar coragem de improvisação e a pedir espaço antes de acender as coisas.','entrelaçar uma manifestação espontânea com outra controlada'],warlock:['O preço na margem','ceticismo contratual','Sabemos que nem todo favor cabe na conta que nos mostram. Preferimos uma pergunta incômoda às respostas que exigem nosso silêncio.','dividir a atenção entre a força do pacto e a leitura cuidadosa de suas consequências'],wizard:['A prova a lápis','curiosidade argumentativa','Guardamos o primeiro erro junto da solução, se o orgulho deixar. Um mistério que outra pessoa resolveu vale mais do que uma resposta que ninguém consegue conferir.','colocar o estudo em prática com o grimório aberto e uma conjuração precisa'],
};

// Falas dirigidas ao grupo ou a outro personagem, na ordem de storyClassOrder.
const classDialogue={
 human:`Eu seguro a porta. Tirem todo mundo daqui!
Me pediram uma canção discreta. Dei o nome do prefeito só no último verso.
Cuido do ferimento. Me diz onde dói mais.
Consigo fazer a nascente correr de novo. Me ajuda a tirar essas pedras?
Eu fico na frente. Se me ouvirem chamar, troquem de posição.
Consigo me concentrar com todo esse barulho. Quer tentar comigo?
Ajudei o bandido a encontrar Deus. — Que bom. Onde ele está? — Com Deus. — Você o matou? Ele pediu perdão! — O perdão é com Deus. Eu só arranjei o encontro.
Conheço essas marcas de roda. A carroça passou por aqui hoje.
Devolvo o sinete. Só preciso que você me diga quem mandou roubá-lo.
Consigo acender a sala com um gesto. Se quiser que eu apague o incêndio, aí já é outro especialista.
Meu patrono disse que o acordo era simples. Também disse que eu podia pular a última página.
O viajante disse que veio pelo Astral. Reconheci o desenho que ele trouxe. Você me acompanha até o arquivo pra conferir o resto?`,
 humanVariant:`Eu levanto a viga. Você consegue soltar a dobradiça por baixo?
Queriam pagar metade porque eu toquei sentado. Perguntei se o dinheiro deles também precisava descansar.
Já cuidei de ferida pior numa oficina. Fica comigo.
Planto a muda aqui. Você me ajuda a proteger as raízes?
Treino com quem estiver disposto. Quer experimentar o escudo?
Atravesso primeiro. Essa tábua cede bem no meio.
Prometi proteger a guilda. — Então por que abriu a oficina aos aprendizes? — Protegi a guilda. Os mestres é que preferiam proteger a fechadura.
Achei o selo da remessa. Quem conhece essa marca?
Trouxe a gazua. Qual das portas você quer que eu abra?
Disseram que a oficina precisava de mais luz. Na próxima vez, especifiquem de que lado da janela.
Consegui um prazo maior com meu patrono. Agora só falta descobrir em que calendário.
Errei o cálculo. Me mostra onde você viu a falha?`,
 dwarf:`Eu levo o barril. Você abre espaço na mesa?
Me pediram pra afinar o alaúde em silêncio. Pedi que o ferreiro afinasse a bigorna primeiro.
Aprendi a prece de Moradin com a mulher que me ensinou a usar o martelo. Venha comigo. Vou pedir que ela abra a enfermaria.
Posso fazer as raízes segurarem a terra. Me ajuda a tirar a carroça da encosta?
Aguento a subida com o escudo. Cheguem mais perto de mim.
Eu solto o ar a cada volta da roda. Tenta acompanhar meu ritmo.
Dei minha palavra de que o cobrador chegaria inteiro. — E as famílias que ele deixou sem comida? — A elas, prometi que ele ficaria para ouvir cada nome.
Achei pó de calcário nessas marcas. A ovelha subiu por aqui.
O vigia ouviu minhas botas e esperou que eu fosse pela escada. Eu já estava do outro lado quando ele acendeu a luz.
Meu tio diz que a chama é bênção de Moradin. Quando eu queimei o avental dele, virou falta de concentração.
Meu patrono aceitou uma canção em pagamento. Devia ter desconfiado quando pediu a que minha mãe me ensinou em segredo.
Gravei os nomes na pedra. Quando conjurei, ouvi alguém repeti-los lá de dentro. Quer escutar?`,
 mountainDwarf:`Eu seguro a comporta. Chamem quem ainda está do lado de fora.
Me pediram uma música pra levantar o moral. Cantei sobre a ponte. Agora querem saber se ela aguenta mesmo.
Vou levar a maca pela passagem de cima. Você abre o caminho?
Espero a neve parar de descer. Ninguém cruza comigo antes disso.
Posso segurar o portão com vocês. Quem fica com o arco?
O ferreiro guardou uma cota de malha pra mim. Agradeci e pedi que me emprestasse um bordão. Quer ver como eu uso?
Eu abri o portão para os refugiados. — E se a fortaleza cair? — A muralha foi feita para proteger gente. Diga de novo quem eu devia deixar do lado de fora.
O capitão soube que eu era da montanha e me mandou pros túneis. Pedi pra ver o mapa da superfície. Conheço cada trilha dali.
Mexo nessa fechadura. Me avise antes que o guarda vire a esquina.
Já me ensinaram a não medir magia pelo clarão. A guarnição lá embaixo, aparentemente, não teve essa aula.
Meu patrono disse que me esperaria até o degelo. Só depois lembrei que ele mora no fundo de um vulcão.
Meu clã guardou nomes e medidas nessas pedras. Deixa eu copiar a última runa antes que a água chegue nela.`,
 elf:`Na corte ainda guardam um lugar pra mim na aula de esgrima. Deixei o florete lá. Se precisarem, meu machado está aqui.
Posso cantar em élfico primeiro. Assim o conselho tem uma estrofe inteira pra decidir se vai se ofender.
Eu trouxe as melhores toalhas para o ferimento. Você me ajuda?
Preciso podar esse galho para a luz chegar à árvore.
Quero ver como vocês defendem um corredor estreito. Quem começa?
Me perguntaram por que larguei o mestre de espada. Eu queria aprender a me defender de mãos vazias. Vem treinar comigo.
Prometi defender o direito de ela falar. — Mas a testemunha acusou sua família. — Ouvi a acusação. Qual parte do juramento você esperava que eu esquecesse?
Vi as pegadas no azulejo. Alguém trouxe o veado por aqui.
Vim pegar o papel com a assinatura do escrivão. Deixa a joia no cofre.
Fiz o jardim florescer no inverno. A corte gostou tanto que me pediu para resolver o inverno também.
A entidade jurou pela eternidade. Pedi uma data. Ela ficou mais ofendida do que quando pedi uma testemunha.
Trouxe as duas cópias. A anotação do jardineiro muda tudo.`,
 woodElf:`Eu seguro esse tronco. Atravessem a ponte enquanto dá.
Me pediram uma canção que não assustasse os bichos. Pelos latidos, julgo que o cachorro queria outra.
Cuido dos feridos lá em cima. Tragam os outros antes que o rio suba.
Os gnomos me mostraram essa trilha. Me ajuda a falar com os lenhadores antes que marquem mais uma árvore?
Eu cubro vocês daqui. Quem prefere descer com a lâmina?
Vou mostrar como cair sem machucar o ombro. Primeiro, vou praticar aqui no musgo.
Eu dei minha palavra de que defenderia a aldeia. — Eles voltaram a derrubar a mata. — Eu sei. Vou salvar quem está em perigo. Depois, quero o nome de quem mandou cortar.
Vi a marca falsa. Pegada nenhuma sai tão limpa depois dessa chuva.
Consigo trançar o cipó de volta antes que a patrulha note a passagem.
Consigo apagar a luz para o bicho passar. Pra você parar de pisar em galho, conheço outro tipo de milagre.
Na vila acharam que meu patrono era um espírito da mata. Eu o conheci no mar. Até hoje a única coisa que ele pediu foi terra.
Quando pedi um lugar na academia, me ofereceram trabalho de guia. Trouxe meu caderno de feitiços dessa vez. Quer dar uma olhada?`,
 drow:`Eu chamo a atenção da guarda. Atravessem sem olhar para trás.
Queriam que eu tocasse mais alegre. Disse que a música era alegre. A letra é que falava do aluguel.
O sacristão chamou a guarda quando me viu. Diga a ele que aprendi a cuidar de febre com uma sacerdotisa de Eilistraee. Se preferir, ele pode ficar e ver como eu faço.
Consigo abrir espaço para os fungos crescerem de novo. Traga água.
Eu cubro a saída do túnel. Demoro um pouco a enxergar lá fora.
Vou sentir a borda antes de descer. Se eu parar, parem também.
Defendi a ponte do capitão. — E ele ainda pergunta a quem você serve? — Pergunta. Na próxima vez, quero saber por que ele fez a mesma pergunta só a mim.
Conheço esse corredor. Se está escuro assim, alguém retirou os fungos.
Marquei outra saída no mapa. Se a guarda fechar a entrada, eu te levo por aqui.
Consigo iluminar a galeria. Por favor, guardem o susto pra quando descobrirem o que está nela.
Meu patrono me chamou de criatura das trevas. Fiquei esperando ele dizer algo que a guarda da superfície ainda não tivesse dito.
Refiz as contas. A luz sempre se apaga no mesmo trecho.`,
 halfling:`O cocheiro me levantou pra eu subir na carroça. Agora a roda dele atolou. Vem me ajudar a tirar antes que ele tente me carregar de novo.
Canto a última estrofe se vocês dividirem o assado. Se tiver sobremesa, prometo rimar o nome de vocês com alguma coisa gentil.
Vou trazer a cadeira para perto da porta. Você consegue respirar melhor aí?
Abro espaço no jardim. Os ouriços passam e a cozinha fica sossegada.
Fico com a entrada. Quem puder, leva a panela para fora do caminho.
Conheço o degrau que range. Pise onde eu pisar.
Jurei proteger quem a caravana acolhesse. — Ele roubou sua bolsa! — Eu sei. Se eu o expulsar para a estrada sem ouvir ninguém, a próxima pessoa vai saber que meu juramento custa uma bolsa.
Achei as sementes que caíram do casaco dele. O rastro segue por aqui. Vem comigo.
Escondi a carta no saleiro. Ainda bem que ninguém pediu mais sal.
Fiz a luz flutuar sobre a mesa. O estalajadeiro quer descontar o óleo que deixou de gastar do meu pagamento.
Perguntei se o pacto incluía hospedagem. Incluía café da manhã. Agora o patrono insiste que fui eu quem comeu a parte dele.
Anotei o feitiço num cartão. Está debaixo da minha caneca.`,
 stoutHalfling:`Eu seguro a engrenagem. Tire a mão daí antes que ela volte a girar.
Pediram uma música curta pro fim do turno. Cantei a do patrão que pagava em atraso. Foi a primeira vez que o turno terminou na hora.
Fico com o ferido. Você fecha a comporta?
Posso salvar as raízes se a água baixar. Preciso que me ajudem na vala.
Treinei com um vizinho anão no pátio do moinho. O armeiro me viu e trouxe uma espada de treino. Quer vir comigo pedir uma de verdade?
Cruzo a passarela pelo meio. Tentem manter a mesma distância entre vocês.
Prometi que ninguém perderia a casa. — E o homem que abriu a comporta? — Ele também tem uma casa. Depois que eu tirar a família dele de lá, quero ouvi-lo na frente das outras.
Vi onde o rastro sai da água. Me empresta a lanterna?
Eu consigo passar por trás da roda. Cubram meu lado enquanto eu abro o trinco.
A roda moveu com um feitiço e a farinha subiu até o telhado. Quero que você me diga que ainda dá pra vender como pão.
Compraram pão de mim a semana toda. Agora que ouviram falar do meu patrono, querem saber se o fermento veio dos Infernos. Cobro mais por esse.
Medi o giro três vezes. A falha está no eixo.`,
 gnome:`Me chamaram pra consertar a trava. A viga toda vinha abaixo. Eu segurei a viga. Agora você me ajuda com a trava?
Afinei o sino e me cobraram por perturbar a ordem. Pelo menos desta vez a cidade toda ouviu o ensaio.
Cuido da queimadura. Esquece a oficina por um minuto.
Já vi raiz entortar grade de ferro. Me mostra onde essa começou a rachar o muro.
Seguro o corredor enquanto você trava a mola. Me avisa quando eu puder largar a alavanca.
Posso atravessar essas plataformas. Esperem eu testar a primeira.
Eu subi na caixa e fiz meu juramento. — Eles deram a caixa de propósito pra rir de você. — Eu sei. E ainda assim prometi defendê-los. O que eles prometeram a mim?
Vi limalha no chão. Quero descobrir pra onde levaram a peça.
Consigo abrir a caixa. Dá para parar de girar a engrenagem?
Posso tocar a campainha daqui. Não sabia que o prefeito saía correndo tão depressa quando era a dele.
Meu patrono pediu uma pequena demonstração de lealdade. Eu levei uma régua. Ele se ofendeu com os dois primeiros centímetros.
Aprendi essa ilusão com minha avó. Acenda a lamparina e me diga se ainda consegue ver a entrada.`,
 forestGnome:`Eu tiro esse galho da trilha. Procurem os ninhos antes de puxar.
Aprendi o refrão com os pássaros. O tordo tem a pior voz do bosque e, mesmo assim, faz questão de cantar mais alto.
Consegui ervas para o curativo. Pode me ajudar a lavar a ferida?
Perguntei ao esquilo por onde ele passou. Vou conferir ali.
Os elfos me mostraram por onde entrar sem assustar ninguém. Quero falar com o lenhador antes de ter de pegar o escudo. Vem comigo?
Eu vou passar entre as raízes. Vocês conseguem ver onde eu piso?
Prometi devolver o animal. — E vai entregá-lo a quem pôs a armadilha? — Prometi devolvê-lo à mata. Quem pôs a armadilha foi que decidiu se incluir na conversa.
Ouvi os pássaros darem o alarme. Vou olhar o que tem depois da curva.
Posso imitar o barulho de uma noz caindo. Você passa quando ele olhar.
Fiz a faísca parecer um vaga-lume. Os outros acharam que era cortejo. Você pode afastar os pretendentes antes que eu perca a concentração?
Parei de conjurar e a voz continuou falando. Pela primeira vez alguém me culpou por uma ilusão que eu teria orgulho de ter feito.
Já vi essa ilusão antes. Me empreste uma lanterna para testar.`,
 halfElf:`Quando viram minhas orelhas, pediram que eu fosse negociar. Amanhã eu posso falar com eles. Agora me ajude a levantar essa trave.
Minha mãe me ensinou o refrão em élfico. Na feira humana me ensinaram a passar o chapéu antes da última estrofe. A segunda lição paga a primeira.
Consigo conversar com os dois feridos. Quem precisa de mim primeiro?
Já plantei essa muda em terra parecida. Me ajuda a abrir uma cova ao lado da pedra?
Eu cubro você mesmo que a guarda lá de dentro não queira ajuda.
Aprendi esse passo com dois mestres. Quer ver a diferença?
Prometi ouvir os dois lados. — E quando vai decidir quem tem razão? — Assim que eu ouvir quem os dois lados mandaram esperar lá fora.
Conheço o nome élfico dessa passagem. Eu pergunto por ela quando chegar à aldeia.
Ouvi as duas versões. Se vocês me derem um minuto, eu procuro a carta.
Posso mudar a cor da luz. Se ninguém no conselho concordar nem sobre o azul, eu desisto e acendo uma vela.
Li o pacto nas duas línguas. Numa eu devia um favor. Na outra, o favor já estava atrasado.
Li as duas traduções. Me ajuda a decidir o que o autor quis dizer?`,
 halfOrc:`Eu seguro o peso. Diga logo o que ainda precisa sair daqui.
O dono da taverna anã me ofereceu trabalho de guarda. Pedi que me ouvisse tocar primeiro. Agora ele diz que eu assusto mais os concorrentes com o alaúde.
A guarda me entregou uma lança quando cheguei. Deixei a lança com eles. Onde estão os feridos?
Sei tirar a armadilha sem machucar o animal. Segure a corda para mim.
Cubro sua esquerda. Depois você me mostra como fez aquele bloqueio.
Meu tio contava histórias de Gruumsh quando queria me ensinar coragem. No mosteiro, aprendi a respirar até conseguir escolher quando dar o primeiro passo. Quer tentar comigo?
O porteiro me mandou pela entrada dos mercenários. Eu prestei meu juramento na porta principal. — E ele pediu desculpas? — Pediu que eu o defendesse. A desculpa ainda está pendente.
Sei onde o rastro sumiu. Vou dar a volta para pegar vocês do outro lado.
O guarda ficou olhando pras minhas presas. Enquanto isso, tirei a chave do cinto dele.
Devia ter avisado antes da faísca. Por outro lado, ninguém nunca tinha aberto espaço pra mim tão rápido.
Olharam pras minhas presas e chamaram meu patrono de demônio. Eu levei três reuniões pra descobrir isso. Deviam cobrar consulta.
Quando pedi um livro, me deram um machado. Abre o meu grimório na página marcada. Quero te mostrar o que aprendi.`,
 tiefling:`Eu seguro a passagem. Depois você pode perguntar o que quiser sobre os chifres.
Pediram que eu escondesse os chifres pra cantar. Pedi outro camarim. Era o espelho que precisava de mais espaço, não eu.
O sacristão trancou a porta quando me viu. Bata lá por mim e diga que fui eu quem trouxe o remédio.
Quando viram meus chifres, acharam que eu tinha matado o pomar. Me ajude a cavar aqui. Quero mostrar onde começou a doença.
Cuido da porta. Se me olharem torto, ainda assim vão ter que passar por mim.
Passei de lado por essa fresta e ainda prendi a cauda. Vira os ombros antes de tentar.
Perguntaram se eu podia jurar diante do altar. Agora me pedem proteção. — E você vai dar? — Vou. Só quero saber se a próxima pessoa com chifres vai poder fazer o mesmo juramento.
Conheço o caminho pelas lanternas. Se uma apagar, me segue pela voz.
Já revistaram minha bolsa duas vezes. Fique comigo quando eu devolver o anel. Quero que alguém veja.
Consigo fazer a chama subir sem queimar a cortina. Você pode avisar ao sacristão que ele não precisa me exorcizar por isso?
Você perguntou se os chifres vieram com o pacto. Já estavam aqui quando eu assinei. Se o patrono disser que deu de brinde, peça o recibo.
O examinador viu meus chifres e atribuiu o feitiço aos Nove Infernos. Quer ver as três versões que descartei antes de conseguir fazer a luz durar?`,
 'dragonborn-negro':`Eu seguro a comporta. Ainda tem gente no canal!
O dono da casa me ofereceu trabalho na porta. Toquei uma música. Agora ele diz que a entrada tem couvert.
Eu limpo o corte. Me traz água do poço. A desse canal vai piorar a ferida.
Cresci cuidando desse canal. Me empresta a pá que eu mostro por onde a água pode voltar a correr.
Eu aguento a passagem estreita. Recuem pelo outro lado.
Posso ir pelo parapeito. Esperem meu sinal antes de pôr o pé na pedra.
Prometi deixar a passagem livre até a última barcaça. — Ela carrega contrabandistas. — Eu ouvi. Também ouvi uma criança a bordo. Pode me dizer qual dos dois você quer que eu afogue?
Conheço a maré. Consigo seguir aquele barco se você soltar a amarra agora.
Espero a próxima onda bater. Quando ela encobrir o ruído, eu abro a trava.
Posso iluminar o canal. Se a água comer a lanterna, agradeça por ela ser emprestada e não sua.
Pedi à voz que vinha da água que me deixasse atravessar. Ela disse que muita gente já tinha passado por ali. Quando perguntei se alguém tinha voltado, ficou em silêncio. Eu devia ter perguntado o preço da volta primeiro.
Medi a corrosão. Me diga se essa mancha mudou desde ontem.`,
 'dragonborn-azul':`Eu seguro a cobertura. Tirem os feirantes de baixo dela.
Disseram que meu sopro ia assustar a plateia. Dei a primeira nota baixinho. A senhora da primeira fila reclamou que o trovão estava atrapalhando.
Cuido da mão. Você me conta se ainda sente os dedos?
Vejo por onde a água vai correr. Me ajuda a desviar antes que chegue às raízes?
Fico junto ao poste. Se a lona ceder, vocês recuam.
Espero o vento baixar antes de pisar na tábua. Quando eu estender a mão, passa.
Prometi reabrir o mercado. — Mesmo depois de saber quem cortou as lonas? — Prometi aos feirantes. O homem que cortou tem outro compromisso comigo.
Vi um clarão no terraço. Posso levar vocês por uma escada coberta.
Abro a fechadura no próximo trovão. Me avise quando a guarda passar.
O músico pediu uma faísca no quarto tempo. Acertei a banca no segundo. Ela entrou melhor no compasso do que eu.
Vou pedir que a entidade repita a oferta. Curioso como o trovão só atrapalha quando ela diz o preço.
O professor viu as escamas azuis e já esperava um raio. Eu queria aprender a fazer luz. Chega mais perto que eu te mostro.`,
 'dragonborn-latao':`Eu tiro o banco do caminho. Traga os viajantes para a sombra.
Pedem sempre uma canção de dragão quando me veem. Sei uma ótima sobre quem pede música sem oferecer bebida.
Posso cuidar dessas bolhas. Sente aqui e me dê o pé.
O lavrador achou que eu vinha queimar a palha. Vim salvar as mudas. Você consegue afastar a brasa?
Treino com vocês depois que o calor baixar. Agora me mostrem o que já sabem.
Me concentro na respiração quando o calor aperta. Tente no meu ritmo.
Prometi acolher quem batesse à porta. — Inclusive quem te expulsou da cidade dele? — Inclusive. Quero que ele saiba por experiência própria o que devia ter feito.
Conheço a estrada. Se vocês estiverem de pé ao amanhecer, eu guio todo mundo pela sombra.
Posso achar o hóspede que sumiu. Quem viu a hora em que ele chegou?
Consigo manter a chama pequena. O mercador viu e perguntou se eu acendia lampiões por fora. Por dentro do contrato, nem pensar.
Meu patrono apareceu depois da ceia e se queixou de que eu não o convidei. Eu não sabia que ele também comia às minhas custas.
Trouxe duas versões do feitiço. Leia a sua em voz alta enquanto eu confiro a minha.`,
 'dragonborn-bronze':`Eu aguento a travessa. Levem a última família para o farol.
O capitão me queria na proa pra intimidar piratas. Levei o alaúde. Eles pediram bis. O capitão ainda está decidindo se isso conta como vitória.
Enfaixo seu braço. Você me diz quem ainda está no píer?
Posso firmar a margem onde a ressaca arrancou a terra. Me passa a pá.
Seguro a linha no cais. Façam a troca assim que eu chamar.
Eu vou cruzar pela parte seca da viga. Esperem que eu prenda a corda.
Jurei socorrer os dois barcos. — Um deles atirou contra o seu navio. — Eu sei. Se eu deixar a tripulação afundar agora, quero que você me diga como vai chamar isso depois.
Reconheço o sino do farol. Consigo guiar vocês pelo som até a neblina abrir.
Solto a amarra pelo lado de baixo. Me avise se o barco mudar de rumo.
Posso avisar o barco menor com um clarão. Se responderem com outro, espero que também estejam tentando ajudar.
Meu patrono ofereceu uma hora de mar calmo. Eu devia ter perguntado se valia pro navio inteiro.
O capitão acha que eu acalmo o mar com o sopro. Segura meu grimório aberto. Quero testar o feitiço antes que ele mande o barco de volta pra tormenta.`,
 'dragonborn-cobre':`Eu levanto essa laje. Você vê de onde vem o vazamento?
Prometi cantar sobre o conserto da ponte. Ainda estou ensaiando. O empreiteiro também.
Vi você esconder a mão. Posso olhar o corte?
O jardineiro viu minhas garras e escondeu as mudas. Dá pra pedir que ele traga de volta a menor? Quero começar por ela.
Eu seguro a passagem na curva. Você fica com o lado aberto?
Atravesso essa tábua se vocês pararem de balançá-la.
Dei minha palavra sobre o conserto. — Vai entregar o nome de quem roubou as pedras? — Vou perguntar se prefere confessar antes ou depois de ajudar a pôr cada uma de volta.
Lembro quais marcas a água deixa. O rastro de barro veio do outro lado.
Abro a velha tranca. Se ouvirem a guarda, me avisem.
Consigo separar as duas faíscas. O pedreiro acha que é uma só porque toda vez ele fecha os olhos.
Perguntei quanto custava. Meu patrono respondeu que certas coisas não têm preço. Pedi que começasse por essas.
O livreiro perguntou se minhas garras iam estragar as páginas. Pode trazer o meu caderno? Quero que ele veja como eu escrevo.`,
 'dragonborn-ouro':`Eu seguro o peso. Alguém leve os feridos pela escadaria.
Dei o nome do clã primeiro e me tomaram por testemunha. Eu vim cantar no casamento. Posso depor sobre a afinação, se insistirem.
Posso cuidar dos feridos antes da cerimônia. Onde estão as ataduras?
Eu cuido da árvore enquanto vocês terminam a reunião. Depois eu explico as raízes.
Posso treinar na escada com vocês. Começo com quem acabou de chegar.
Subo no meu ritmo. Quer acompanhar sem olhar para o degrau de cima?
Ouvi o juramento do conselheiro. — Mas foi há muitos anos. — A viúva lembra de cada palavra. Se o conselheiro esqueceu, eu posso repetir.
Achei o rastro atrás do estandarte. Vou ver se continua fora do pátio.
Posso recuperar o documento. Se alguém perguntar, eu vim buscar uma testemunha.
Consigo deixar a chama acesa até o fim da discussão. Depois da reunião passada, aprendi a trazer uma reserva.
Meu patrono pediu uma testemunha. Trouxe duas. Ele devia ter dito que queria alguém que ficasse calado.
Quiseram saber de que dragão eu herdei o feitiço. Quando eu estava aprendendo, a professora me mandou copiar essa página doze vezes.`,
 'dragonborn-verde':`Eu seguro o vidro quebrado. Tire os vasos de perto da borda.
Pedi uma moeda pra cantar a história dela. Ela ofereceu divulgação. Pedi que divulgasse também o preço.
Sei estancar o sangue. Me digam primeiro se alguém respirou aquele vapor.
A vizinha achou que eu tinha envenenado as plantas. Peça que venha ver as raízes comigo. Ela conhece esse jardim melhor do que eu.
Fico na entrada da galeria. Quando o último sair, fechem a porta.
Preciso sentir a pedra com o pé antes de passar. Esperem só um pouco.
Levei a dúvida ao conselho. — Você prefere a palavra de um forasteiro à nossa? — Prefiro ouvir quem viu. Você estava lá?
Eu reconheci o rastro pelas folhas viradas. Vou seguir até a próxima porta.
Abro o armário e tiro o frasco. Você pode ler o rótulo para mim?
Faço uma luz por cima. Se o vapor ficar verde, recuem. Se eu ficar verde, olhem de novo. Já cheguei assim.
Meu patrono disse que a oferta era como uma semente. Perguntei o que crescia. Ele me perguntou de quem era o jardim.
O boticário me vendeu um livro de venenos porque olhou minhas escamas antes de me ouvir. Eu pedi um tratado de ilusões.`,
 'dragonborn-vermelho':`Eu abro caminho na praça. Venham comigo e deixem a saída livre.
Deixaram um balde d’água ao lado do palco quando me viram. Cantei uma canção de amor. No fim, usei o balde pra recolher as moedas.
Cuido de quem caiu. Você pode pedir que o pessoal abra espaço?
O povo viu minhas escamas e me perguntou se eu tinha começado a queimada. Vi de onde veio o fogo. Posso levar vocês até lá.
Fico de frente para a multidão. Traga os outros por trás de mim.
Conto até três e atravesso. Se eu parar, não me empurre.
Prometi acompanhar a família até em casa. — Foi o filho deles que começou a queimada. — Eu sei. Quero que chegue vivo para ouvir quem perdeu a casa.
Vi um rastro de cinza no beco. Quero seguir antes que o vento apague as marcas.
Posso atravessar quando os tambores voltarem. Me avise se o ritmo mudar.
Consigo manter a chama dentro do braseiro. Quem disse que eu não tinha controle pode largar o balde agora.
Meu patrono mandou um sinal no fogo. Finalmente uma mensagem dele que dá pra ler sem assinar nada.
Contei quantas chamas se apagaram. Você viu quem estava perto?`,
 'dragonborn-prata':`Eu seguro o parapeito até vocês atravessarem. Um de cada vez.
Me pediram pra tocar algo que aquecesse a praça. Escolhi uma valsa. Quem criticou foi justamente quem ficou parado.
Consigo aquecer suas mãos. Sente aqui fora do vento.
Me chamaram pra tirar o gelo do caminho com o sopro. Antes, quero mostrar as sementes que estão brotando debaixo dele.
Cubro a ponte enquanto vocês recuam. Avisem quando chegarem à torre.
Passo devagar pelo gelo. Pise onde meu calcanhar deixar marca.
Prometi acompanhar quem ficou para trás. — E se os outros precisarem de você na torre? — Já têm abrigo. Se eu escolher quem chegou primeiro, pra que servi na ponte?
Conheço as marcas que a neve ainda não cobriu. Venham por aqui.
Vou soltar o trinco do lado de dentro. Segure a porta contra o vento.
Consigo levantar uma luz entre os flocos. Se você enxergar duas, me avise antes de seguir a mais bonita.
Pedi ao patrono que segurasse a nevasca. Ele disse que confiava no meu bom senso. Deve ter se enganado de pessoa.
Minha mestra falava de Bahamut no templo. Aprendi esse feitiço com ela copiando o mesmo desenho até acertar. Quer ver se ele aquece suas mãos?`,
 'dragonborn-branco':`Eu tiro essa trave. Passe antes que o gelo volte a prender.
O marinheiro falou por mim a noite inteira. Pedi que ele aprendesse a letra, já que fazia tanta questão do solo.
Consigo estancar o corte. Me deixe ver a mão antes que ela esfrie mais.
Eu vou ver onde a água ainda corre debaixo do gelo. Me passe a vara.
Fico na paliçada até todo mundo dobrar a esquina.
Vou pisar perto da margem. O meio do canal ainda não aguenta.
Prometi ficar até o último viajante passar. — Ele poderia ter saído mais cedo. — Podia. Eu também podia ter escolhido um juramento que só vale quando é conveniente.
Reconheço a trilha pela inclinação da neve. Sigam perto de mim.
Alcanço a janela pelo lado do canal. Preciso que você vigie a rua.
Consigo iluminar a margem. Se alguém me pedir pra derreter o canal, eu vou cobrar por peixe.
Perguntei ao patrono se o gelo aguentava. Ouvi meu nome no vento. É a primeira vez que ele me responde sem dizer absolutamente nada.
Na escola me deram um casaco da guarda antes de me perguntar o nome. Tenho aqui a carta da arquivista do meu clã. Você me mostra onde fica a biblioteca?`,
};

const classOverviews={
 barbarian:'O bárbaro é um combatente de vanguarda que usa força e fúria para enfrentar as maiores ameaças. Aguenta pressão no corpo a corpo, abre caminho para o grupo e se destaca quando a situação exige força física.',
 bard:'O bardo transforma música, palavra e presença em magia. Inspira aliados, muda o rumo de negociações e cobre lacunas do grupo com suas perícias e feitiços. Sua versatilidade brilha quando o plano precisa mudar.',
 cleric:'O clérigo canaliza poder divino para proteger, curar e enfrentar ameaças sobrenaturais. Pode sustentar a linha de frente ou amparar aliados à distância. Nesta ficha, o Domínio da Vida reforça seu papel de cura.',
 druid:'O druida é um guardião da natureza que usa magia para moldar o terreno, curar e lidar com perigos do mundo selvagem. No grupo, abre rotas, dificulta o avanço inimigo e se adapta preparando magias para a próxima jornada.',
 fighter:'O guerreiro é um especialista em armas que confia no treino e na escolha da posição. Pode defender aliados na linha de frente ou combater à distância. Nesta ficha, começa com espada longa, escudo e o estilo Duelismo.',
 monk:'O monge disciplina corpo e mente para lutar com golpes precisos e pouca dependência de equipamento. Ajuda o grupo a alcançar alvos expostos e se defende sem armadura. Seu ponto forte é escolher bem a hora de se aproximar.',
 paladin:'O paladino é um campeão que assume a linha de frente e ampara quem luta ao seu lado. Usa armas e armadura para manter a pressão longe dos aliados e pode socorrer feridos com a Cura pelas Mãos.',
 ranger:'O patrulheiro é um explorador que reconhece trilhas, rastreia ameaças e orienta o grupo em terreno hostil. Em combate, costuma apoiar de longe. Nesta ficha, começa com arco longo e se especializa em um tipo de inimigo e de terreno.',
 rogue:'O ladino é um especialista em infiltração, investigação e golpes de oportunidade. Resolve obstáculos com perícias e ferramentas, consegue informações e aproveita a abertura criada por um aliado para aplicar seu Ataque Furtivo.',
 sorcerer:'O feiticeiro manifesta uma magia que vem de dentro. Usa presença e instinto para influenciar pessoas e escolhe um repertório compacto de feitiços para pressionar inimigos ou controlar o combate. A Linhagem Dracônica dá mais resistência nesta ficha.',
 warlock:'O bruxo tira poder de um pacto com um patrono sobrenatural. Combina Carisma, magia ofensiva e efeitos de controle. Seus espaços de magia são poucos, mas voltam após um descanso curto ou longo, o que favorece quem escolhe bem quando lançar cada feitiço.',
 wizard:'O mago é um estudioso do arcano que leva soluções diferentes no grimório. Usa magia para investigar, proteger o grupo e controlar o combate. Seu ponto forte é antecipar o problema e preparar os feitiços adequados.',
};

export function classStoryOriginId(raceId,dragon){
 if(raceId!=='dragonborn')return raceId;
 return dragon?'dragonborn-'+dragon.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu,''):null;
}

export function getClassStory(raceId,classId,dragon){
 const originId=classStoryOriginId(raceId,dragon);
 if(!Object.hasOwn(classStoryRows,originId)&&!Object.hasOwn(dragonStoryRows,originId))return null;
 if(!Object.hasOwn(storyClassVoices,classId))return null;
 const [place,tone,lines]=Object.hasOwn(classStoryRows,originId)?classStoryRows[originId]:dragonStoryRows[originId];
 const index=storyClassOrder.indexOf(classId);
 const hook=lines.split('|')[index];
 const [title,voice,reflection,direction]=storyClassVoices[classId];
 const [habit,face]=classStoryProfiles[originId];
 const distinctive=featuredClassStories[originId+'-'+classId];
 const builds=classBuilds[classId].map(([id,name,role,look,personality])=>({id,name,role,look,personality}));
 return {originId,artDirection:face,title:`${title}: ${place}`,voice:`${tone}, ${voice}`,
  quote:classDialogue[originId].split('\n')[index],overview:classOverviews[classId],
  description:distinctive?.[0]??`${hook}. ${habit}`,
  personality:distinctive?.[1]??`${habit} ${reflection}`,
  scene:distinctive?.[2]??`Cenário: ${place}. A ação é ${direction}.`,format:builds.length===1?'square':'landscape',builds};
}

// Hábito dramatizável e continuidade do ator, não regra de comportamento racial.
const classStoryProfiles={
 human:['Dizemos o que pensamos enquanto puxamos outra cadeira para a mesa.','Preservar cabelo, traços faciais e tom de pele do retrato humano escolhido.'],
 humanVariant:['Quando nos dizem que a tarefa não é da nossa alçada, costumamos voltar com um protótipo.','Preservar cabelo, traços faciais e tom de pele do retrato da oficina.'],
 dwarf:['Arranjamos tenra desculpa para deixar mantimentos à porta de alguém sem assinar o embrulho.','Estatura baixa, estrutura compacta e ossos largos; intensidade do treino muda a musculatura, não a altura ou o rosto.'],
 mountainDwarf:['Medimos o valor de uma promessa no primeiro inverno, não no dia em que ela é feita.','Estrutura anã curta e compacta; preservar traços, penteado e identidade do retrato da fortaleza.'],
 elf:['Nunca quebramos o protocolo sem antes saber exatamente quem escreveu a regra.','Preservar orelhas élficas, maçãs do rosto e olhar de corte; não confundir físico atlético com corpo pesado por padrão.'],
 woodElf:['Escutamos antes de explicar e zombamos, com carinho, de quem acha que silêncio é falta de opinião.','Preservar orelhas, rosto e cabelo do elfo da floresta; diferenciar treino físico da classe sem diluir esses traços.'],
 drow:['Confiamos mais em quem sabe quando não pronunciar um nome do que em quem promete guardar todo segredo.','Preservar tom de pele, cabelo e orelhas do retrato drow; usar luz subterrânea legível.'],
 halfling:['Ajustamos uma cadeira e deixamos a outra pessoa decidir se a conversa vai ser curta.','Preservar rosto adulto e proporções Pequenas, nunca anatomia infantil.'],
 stoutHalfling:['Fazemos o primeiro conserto antes de contar que alguma coisa quebrou.','Porte Pequeno adulto e centro de gravidade baixo; a classe distingue firmeza de leveza.'],
 gnome:['Quando a explicação não cabe numa folha, fazemos um modelo para que alguém possa desmontá-la.','Adulto Pequeno com orelhas, nariz e sobrancelhas expressivas do ator gnomo das rochas.'],
 forestGnome:['Temos o hábito de deixar um intervalo na conversa, como se um bicho pudesse querer responder.','Adulto Pequeno com a fisionomia orgânica reconhecível do gnomo da floresta.'],
 halfElf:['Damos tempo para alguém dizer seu nome antes de escolher em que idioma continuar.','Preservar fisionomia do meio-elfo, especialmente as orelhas discretamente pontudas e o contorno do rosto.'],
 halfOrc:['Preferimos demonstrar cuidado em gesto pequeno e deixamos a fama ficar do lado de fora.','Presas discretas, rosto e pigmentação do mesmo ator; conjurador leve e proporcional, combatente mais treinado e volumoso.'],
 tiefling:['Se alguém já preparou a piada a nosso respeito, procuramos uma que devolva a graça sem ferir.','Preservar chifres, olhos, pigmentação e rosto; cauda não é mão extra.'],
 'dragonborn-negro':['Desconfiamos de todo corrimão que parece novo demais para uma escada velha.','Preservar focinho e escamas escuras; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-azul':['Respondemos rápido, mas só depois de ver quem ficou debaixo do toldo.','Preservar focinho e escamas azuis; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-latao':['Começamos a conversa oferecendo água e quase nunca somos nós que encerramos primeiro.','Preservar focinho e escamas de latão; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-bronze':['Chamamos a pessoa mais inexperiente pelo nome antes de perguntar quem está no comando.','Preservar focinho e escamas bronze; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-cobre':['Testamos o humor de uma sala com uma só piada e mudamos de tom se ela cair mal.','Preservar focinho e escamas de cobre; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-verde':['Somos da turma que cheira os rótulos depois de ler o que está escrito, nunca antes.','Preservar focinho e escamas verdes; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-vermelho':['Dizemos quando o espetáculo precisa parar antes que pedir a pausa vire vergonha.','Preservar focinho e escamas vermelhas; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-branco':['Fazemos de conta que não percebemos o esforço de uma pessoa até ela pedir que vejamos.','Preservar focinho e escamas brancas; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-prata':['Deixamos que a pessoa ao nosso lado escolha o passo, mesmo que a travessia demore mais.','Preservar focinho e escamas prateadas; anatomia reptiliana, sem asas ou cauda.'],
 'dragonborn-ouro':['Preferimos fazer promessas perto o bastante para que alguém possa interrompê-las.','Preservar focinho e escamas douradas; anatomia reptiliana, sem asas ou cauda.'],
};

const featuredClassStories={
 'halfOrc-wizard':['Calibramos a pena com um peso mínimo até escrever sem rasgar a página que todos disseram que não leríamos. Mais tarde, no arquivo da fronteira, foi a mesma paciência que nos serviu para levantar papéis encharcados ou redesenhar por onde a água chegaria. Temos letra pequena. É provável que seja a última coisa que alguém espere de nós.',
  'Preferimos conversar mostrando o que descobrimos, não contando as horas que levamos. Quando nos subestimam, guardamos a irritação e afinamos ainda mais o trabalho; isso ajuda na concentração, mas também nos deixa com a péssima mania de sofrer calados.',
  'Arquivo da fronteira. Um único mago de estrutura leve, grimório aberto, controla papéis frágeis com magia precisa.'],
 'halfOrc-fighter':['Deixamos a porta do treino aberta a quem duvida que força possa ser ensinada com cuidado. Há quem aprenda com uma arma de duas mãos, quem prefira escudo e quem treine o arco. Entre um exercício e outro, quem deu um passo ruim conta primeiro o que faria diferente. A gente não chama isso de perder.',
  'Se alguém disser que acertou sozinho, apontamos quem fez cobertura. Toleramos melhor um erro assumido que uma vitória alardeada. O problema é que, quando somos nós a errar, demora mais do que devia para abrir a boca.',
  'Treino aberto no pátio: três pessoas diferentes de origem meio-orc cooperam, uma de duas mãos, uma de escudo e uma que cobre à distância.'],
 'woodElf-wizard':['Testamos a teoria da luz lunar sob três copas até admitir que o fungo tinha razão. Sob a primeira árvore, anotamos o que prevíamos. Sob a segunda, o que vimos; na terceira, apenas ouvimos. Nosso trabalho começa quando ninguém mais tem certeza de onde está a iluminação da página.',
  'Não gostamos de aplicar em campo uma explicação que só funciona debaixo de um teto de pedra. Adoramos mudar de ideia quando a floresta nos dá motivo, mas nem sempre temos a paciência de ensinar a diferença entre atenção e silêncio.',
  'Uma única figura de porte leve concentra um pequeno efeito violeta e consulta uma inscrição ou o grimório numa floresta funda.'],
 'woodElf-ranger':['Descobrimos um rastro falso porque pegadas limpas demais não atravessam chuva. De cima, uma de nós tinha ângulo para ver a passagem; lá embaixo, outra percebeu o musgo revirado. Nossa regra é simples: se as duas leituras não batem, o terreno ganha a discussão.',
  'Não prometemos a rota mais bonita, mas lembramos quem vem atrás e que joelho dói na descida. Confiamos em sinal curto quando o mato aperta; às vezes esquecemos que uma pessoa nova ainda não conhece nossos sinais.',
  'Duas pessoas diferentes cooperam numa trilha entre galhos: arqueiro em cobertura e patrulheiro avançado com lâminas leves.'],
 'mountainDwarf-wizard':['Erguemos uma proteção improvisada na biblioteca da fortaleza enquanto o degelo ameaçava os registros ancestrais. Em meio às lombadas douradas, o tomo que mais nos preocupava era o livro de contas: só ele trazia os nomes de quem cortou a pedra para tudo aquilo ficar de pé.',
  'Confiamos no que deu para anotar e desconfiamos um pouco dos que nunca deixaram rascunho. Temos uma longa memória para trabalhos esquecidos e uma curta paciência para cerimônias que tiram tempo do conserto.',
  'Um mago ou maga anã protege de forma improvisada livros e registros de família no arquivo nevado de uma fortaleza.'],
 'dragonborn-bronze-barbarian':['Firmamos os pés contra a ressaca e sustentamos a travessa do cais no ombro enquanto a última família subia para o farol. Desta vez, o grito que saiu de nós era só a contagem do tempo entre ondas. Depois que todos chegaram, tivemos de aceitar que alguém viesse nos buscar também.',
  'Corremos para a tarefa que exige força, mas queremos ouvir quantos ainda faltam. Quando o barulho cresce, ficamos práticos a ponto de esquecer que até a pessoa que consegue segurar a travessa pode estar com medo.',
  'Um único draconato robusto de bronze segura a estrutura do cais contra a ressaca; figuras distantes evacuam em direção ao farol.'],
};
