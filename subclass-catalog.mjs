// Resumos autorais das opções oficiais da linha 5e de 2014.
// [id, nome, conceito, recursos na entrada, recursos até o nível 5, tem arte]
const entries={
 artificer:[
  ['alchemist','Alquimista','Transmuta reagentes em remédios e misturas impossíveis. Seu laboratório acompanha o grupo mesmo em viagem.','Elixir Experimental produz uma mistura de efeito variável.','Sábio Alquímico melhora certas curas e danos quando conjura com suprimentos de alquimista.'],
  ['armorer','Armeiro','Constrói uma armadura arcana para proteger aliados no confronto direto ou se infiltrar com discrição.','Armadura Arcana funciona como foco e assume o modelo Guardião ou Infiltrador.','Ataque Extra permite dois ataques na ação Atacar.'],
  ['artillerist','Artilheiro','Usa engenharia arcana para tomar posição e controlar o campo com um canhão portátil.','Canhão Místico pode lançar chamas, disparar força ou proteger aliados com PV temporários.','Arma de Fogo Arcana melhora uma rolagem de dano das magias de Artífice conjuradas com ela.'],
  ['battle-smith','Ferreiro de Batalha','Une metalurgia, armas mágicas e um companheiro mecânico treinado para amparar o grupo.','Pronto para a Batalha permite usar Inteligência com armas mágicas. O Defensor de Aço luta e protege aliados.','Ataque Extra permite dois ataques na ação Atacar.']
 ],
 barbarian:[
  ['berserker','Caminho do Berserker','Empurra a Fúria até o limite físico para pressionar inimigos.','Frenesi habilita um ataque corpo a corpo como ação bônus nos turnos seguintes da Fúria e causa exaustão ao terminar.'],
  ['totem-warrior','Caminho do Guerreiro Totêmico','Assume um vínculo espiritual com um animal-guia e traduz seu comportamento em tática.','Totem Espiritual concede um benefício durante a Fúria. Buscador de Espíritos permite rituais para interagir com animais.'],
  ['battlerager','Caminho da Fúria de Batalha','Técnica anã de combate agarrado, com armadura espinhosa usada como arma.','A armadura espinhosa permite atacar com os espinhos durante a Fúria e ferir quem você agarra. Opção anã por padrão.'],
  ['ancestral-guardian','Caminho do Guardião Ancestral','Invoca a memória e a proteção de antepassados para manter companheiros a salvo.','Protetores Ancestrais dificultam que o primeiro alvo que você atingir em turno de Fúria machuque aliados.'],
  ['storm-herald','Caminho do Arauto da Tempestade','Carrega na Fúria o clima extremo de um deserto, um oceano ou uma tundra.','Aura da Tempestade produz um efeito de dano ou proteção conforme o ambiente escolhido.'],
  ['zealot','Caminho do Zelote','Vê a Fúria como devoção e continua lutando por uma causa mesmo diante da morte.','Fúria Divina acrescenta dano necrótico ou radiante. Guerreiro dos Deuses dispensa componentes materiais de certas ressurreições.'],
  ['beast','Caminho da Fera','Manifesta dentes, garras ou cauda quando a Fúria revela seu lado sobrenatural.','Forma da Fera dá uma arma natural temporária. Cada opção favorece sustento, volume de ataques ou defesa.'],
  ['wild-magic','Caminho da Magia Selvagem','Deixa que a magia imprevisível que percorre seu corpo transborde no combate.','Surto Selvagem dispara um efeito ao entrar em Fúria. Consciência Mágica identifica magia nas proximidades.'],
  ['giant','Caminho do Gigante','Converte o poder dos gigantes em alcance e arremessos, tornando-se uma presença enorme no campo.','Devastação Gigante amplia tamanho e alcance durante a Fúria e permite somar o bônus de Fúria a arremessos elegíveis.']
 ],
 bard:[
  ['lore','Colégio do Conhecimento','Recolhe histórias, técnicas e segredos para sempre ter uma resposta à altura.','Três perícias adicionais e Palavras de Corte, que enfraquece certas rolagens de outra criatura.'],
  ['valor','Colégio do Valor','Mantém os feitos dos heróis vivos lutando lado a lado com quem contará a próxima história.','Inspiração em Combate pode reforçar dano ou CA. Recebe treinamento marcial, armadura média e escudos.'],
  ['glamour','Colégio do Glamour','Aprendeu com as fadas a conduzir um público e a deslocar aliados como numa dança.','Manto de Inspiração concede PV temporários e movimento. Performance Encantadora conquista a audiência.'],
  ['swords','Colégio das Espadas','Transforma técnica de duelo e coreografia em uma atuação capaz de ferir e defender.','Estilo de Luta e Floreios de Lâmina. Os floreios gastam Inspiração para acrescentar efeitos ao ataque.'],
  ['whispers','Colégio dos Sussurros','Trabalha nos bastidores, onde medo, reputação e segredos valem mais que aplausos.','Lâminas Psíquicas acrescenta dano. Palavras de Terror semeia medo por meio de uma conversa.'],
  ['creation','Colégio da Criação','Ouve na arte o eco que deu origem às coisas e usa esse poder para inventar e amparar.','Partícula de Potencial reforça Inspiração. Performance da Criação produz um objeto temporário.'],
  ['eloquence','Colégio da Eloquência','Ganha espaço com argumentos precisos e desestabiliza inimigos com uma frase bem escolhida.','Língua de Prata dá um piso a Persuasão e Enganação. Palavras Inquietantes enfraquece a próxima salvaguarda do alvo.'],
  ['spirits','Colégio dos Espíritos','Cede a palavra aos mortos e leva suas histórias de volta aos vivos.','Sussurros Guiadores concede Orientação. Foco Espiritual auxilia rituais, e Contos do Além gasta Inspiração para sortear efeitos.']
 ],
 cleric:[
  ['life','Domínio da Vida','Preserva e restaura vidas, colocando cura e proteção no centro da devoção.','Discípulo da Vida melhora magias de cura. Recebe proficiência com armadura pesada.','Preservar a Vida distribui cura entre criaturas feridas por meio de Canalizar Divindade.'],
  ['knowledge','Domínio do Conhecimento','Protege saberes ou os busca onde ninguém se atreve a perguntar.','Bênçãos do Conhecimento concede idiomas e proficiência dobrada em duas perícias de estudo.','Conhecimento das Eras concede temporariamente proficiência numa perícia ou ferramenta.'],
  ['light','Domínio da Luz','Faz da iluminação um ato de revelação e usa fogo sagrado contra ameaças.','Truque Luz e Clarão Protetor, que pode impor desvantagem a um ataque.','Radiância do Amanhecer dispersa escuridão mágica e causa dano radiante.'],
  ['nature','Domínio da Natureza','Serve uma divindade das terras selvagens e aproxima sua comunidade de animais e plantas.','Acólito da Natureza ensina um truque de druida e uma perícia. Recebe armadura pesada.','Canalizar Divindade pode enfeitiçar animais e plantas.'],
  ['tempest','Domínio da Tempestade','Interpreta trovões, ventos e mares revoltos como poder divino.','Armas marciais e armadura pesada. Ira da Tempestade reage a um ataque próximo com dano.','Ira Destrutiva maximiza uma rolagem de dano elétrico ou trovejante.'],
  ['trickery','Domínio da Enganação','Recorre à dissimulação e ao humor para contestar autoridade e proteger os seus.','Bênção do Trapaceiro dá vantagem em Furtividade a outra criatura.','Invocar Duplicidade cria uma ilusão que pode servir de origem para magias.'],
  ['war','Domínio da Guerra','Acompanha quem precisa lutar e inspira golpes decisivos nos momentos de maior risco.','Armas marciais e armadura pesada. Sacerdote da Guerra concede alguns ataques como ação bônus.','Golpe Guiado acrescenta +10 a uma rolagem de ataque.'],
  ['death','Domínio da Morte','Estuda forças que encerram ou corrompem a vida. A escolha depende da mesa.','Armas marciais. Ceifador ensina um truque necrótico de necromancia e pode atingir um segundo alvo adjacente com um truque elegível.','Toque da Morte acrescenta dano necrótico a um ataque corpo a corpo.'],
  ['arcana','Domínio da Arcana','Trata a magia como responsabilidade divina e investiga fenômenos que escapam ao comum.','Iniciado Arcano concede Arcanismo e dois truques da lista de mago.','Abjuração Arcana repele certos extraplanares.'],
  ['forge','Domínio da Forja','Vê a criação de ferramentas e armas como oração e transforma metal em proteção.','Armadura pesada e ferramentas de ferreiro. Bênção da Forja melhora temporariamente uma arma ou armadura não mágica.','Bênção do Artesão transforma metal em um objeto elegível de valor equivalente.'],
  ['grave','Domínio do Túmulo','Protege a fronteira entre vida e morte, preservando quem ainda pode ser salvo.','Círculo da Mortalidade melhora cura de alvos a 0 PV. Também percebe mortos-vivos próximos.','Caminho para o Túmulo deixa o alvo vulnerável ao dano do próximo ataque que o acertar.'],
  ['order','Domínio da Ordem','Faz da lei, da disciplina e dos compromissos coletivos uma força coordenadora.','Armadura pesada e uma perícia social. Voz da Autoridade permite que um aliado alvejado por sua magia ataque com reação.','Demanda da Ordem pode enfeitiçar criaturas próximas e fazê-las soltar objetos.'],
  ['peace','Domínio da Paz','Fortalece vínculos entre aliados para que proteção e coragem circulem pelo grupo.','Instrumento da Paz dá uma perícia e Vínculo Encorajador permite que aliados ligados acrescentem d4 a certas rolagens.','Bálsamo da Paz combina deslocamento seguro e cura das criaturas por quem você passar.'],
  ['twilight','Domínio do Crepúsculo','Guarda quem viaja ou repousa quando a luz dá lugar à escuridão.','Armas marciais e armadura pesada. Compartilha visão no escuro e pode dar vantagem na iniciativa.','Santuário do Crepúsculo concede PV temporários ou encerra certos efeitos de medo ou encanto.']
 ],
 druid:[
  ['land','Círculo da Terra','Aprende os ritmos de um território e transforma esse conhecimento em versatilidade mágica.','Truque adicional e Recuperação Natural de espaços.','Magias do Círculo permanecem preparadas. O terreno escolhido determina a lista.'],
  ['moon','Círculo da Lua','Aprende a assumir formas animais poderosas e muda de forma no calor do combate.','Forma Selvagem de Combate usa ação bônus e pode trocar espaços por cura. Formas do Círculo ampliam o ND elegível.'],
  ['dreams','Círculo dos Sonhos','Traz da Agrestia das Fadas um poder de descanso e consolo que ampara o grupo.','Bálsamo da Corte de Verão usa uma reserva de d6 para curar à distância e conceder PV temporários.'],
  ['shepherd','Círculo do Pastor','Cuida de criaturas selvagens e pede ajuda a espíritos convocados em favor do grupo.','Fala da Floresta facilita comunicação. Totem Espiritual projeta uma aura com benefícios de urso, falcão ou unicórnio.'],
  ['spores','Círculo dos Esporos','Protege o ciclo de decomposição, em que a morte sustenta novas formas de vida.','Halo de Esporos causa dano necrótico. Entidade Simbiótica gasta Forma Selvagem para reforçar corpo e ataques.','Recebe novas magias do círculo nos níveis 3 e 5.'],
  ['stars','Círculo das Estrelas','Usa um mapa celeste para interpretar presságios e assumir figuras de constelações.','Mapa Estelar concede Orientação e acesso a Raio Guiador. Forma Estrelada oferece Arqueiro, Cálice ou Dragão.'],
  ['wildfire','Círculo do Fogo Selvagem','Vê no incêndio uma etapa de renovação e forma vínculo com um espírito de fogo.','Invoca um Espírito do Fogo Selvagem com Forma Selvagem. Ele pode deslocar aliados por teleporte.','Recebe novas magias do círculo nos níveis 3 e 5.']
 ],
 fighter:[
  ['champion','Campeão','Aprimora a técnica atlética a ponto de transformar uma brecha comum em golpe decisivo.','Crítico Aprimorado faz ataques com armas acertarem criticamente em 19 ou 20.'],
  ['battle-master','Mestre de Batalha','Estuda o combate como ofício e gasta recursos táticos para alterar o curso de cada troca.','Superioridade em Combate concede manobras e dados d8. Estudante da Guerra concede uma ferramenta de artesão.'],
  ['eldritch-knight','Cavaleiro Arcano','Alterna aço e feitiços estudados, mantendo armas favoritas ligadas por magia.','Conjuração pela lista de mago e Vínculo com Arma.'],
  ['banneret','Cavaleiro do Dragão Púrpura (Porta-Estandarte)','Lidera pelo exemplo e devolve fôlego ao grupo quando a linha de frente vacila.','Grito Reanimador permite que Retomar o Fôlego também cure alguns aliados.'],
  ['arcane-archer','Arqueiro Arcano','Inscreve tradições élficas nas flechas e escolhe a trajetória que resolve a situação.','Disparo Arcano acrescenta efeitos a certas flechas. Recebe uma perícia temática e um truque.'],
  ['cavalier','Cavaleiro','Mantém inimigos ocupados e protege quem precisa de espaço para agir.','Marca Inabalável pressiona inimigos a atacarem você. Nascido para a Sela melhora o combate montado.'],
  ['samurai','Samurai','Combina etiqueta e disciplina com explosões de determinação em combate.','Espírito Guerreiro dá vantagem em ataques com armas no turno e concede PV temporários.'],
  ['echo-knight','Cavaleiro do Eco','Manifesta uma possibilidade de si mesmo para disputar dois pontos do campo ao mesmo tempo.','Manifestar Eco permite atacar a partir do eco e trocar de posição com ele. Desencadear Encarnação oferece ataques extras limitados.'],
  ['psi-warrior','Guerreiro Psiônico','Concentra força mental em defesa, impactos e pequenos deslocamentos telecinéticos.','Dados de Energia Psiônica alimentam Campo Protetor, Golpe Psiônico e Movimento Telecinético.'],
  ['rune-knight','Cavaleiro Rúnico','Grava runas dos gigantes no equipamento e traz parte de sua estatura para a luta.','Entalhador de Runas aprende duas inscrições. Poder do Gigante aumenta tamanho e acrescenta dano.']
 ],
 monk:[
  ['open-hand','Caminho da Mão Aberta','Usa precisão para deslocar o oponente ou interromper sua resposta.','Técnica da Mão Aberta dá efeitos de controle quando os golpes da Rajada de Golpes acertam.'],
  ['shadow','Caminho da Sombra','Treina para atravessar terrenos vigiados e agir quando a luz se apaga.','Artes da Sombra gasta ki em magias de infiltração e concede Ilusão Menor.'],
  ['four-elements','Caminho dos Quatro Elementos','Converte a disciplina do corpo em técnicas de terra, ar, fogo e água.','Disciplinas Elementais usam ki. Aprende Sintonia Elemental e outra disciplina elegível.'],
  ['long-death','Caminho da Morte Longa','Estuda a passagem da vida para a morte e encontra força quando o adversário cai.','Toque da Morte concede PV temporários após reduzir a 0 PV uma criatura próxima.'],
  ['drunken-master','Caminho do Mestre Bêbado','Usa uma movimentação irregular para induzir erros e escapar de aglomerações.','Técnica do Bêbado acrescenta Desengajar e velocidade ao usar Rajada de Golpes.'],
  ['kensei','Caminho do Kensei','Trata a arma escolhida como extensão do corpo e como instrumento de uma arte refinada.','Armas Kensei, Aparar Ágil para defesa e Disparo do Kensei para dano à distância.'],
  ['sun-soul','Caminho da Alma Solar','Projeta o ki como luz e luta à distância sem abandonar as artes marciais.','Raio Solar Radiante é um ataque mágico à distância com dano ligado ao dado de Artes Marciais.'],
  ['mercy','Caminho da Misericórdia','Usa o conhecimento do corpo tanto para aliviar a dor quanto para incapacitar.','Mão da Cura restaura PV. Mão do Ferimento acrescenta dano necrótico. Recebe Medicina, Intuição e kit de herbalismo.'],
  ['astral-self','Caminho do Eu Astral','Manifesta uma figura astral que reflete o poder mental por trás de sua técnica.','Braços do Eu Astral ampliam o alcance dos golpes feitos com eles e permitem usar Sabedoria em certas rolagens.'],
  ['ascendant-dragon','Caminho do Dragão Ascendente','Estuda o movimento e a energia elemental dos dragões para incorporá-los ao próprio ki.','Discípulo Dracônico modifica os danos dos golpes desarmados. Sopro do Dragão substitui um ataque por um efeito em área.']
 ],
 paladin:[
  ['devotion','Juramento de Devoção','Promete defender a verdade, a coragem e quem precisa de proteção.','Arma Sagrada reforça os ataques. Expulsar Profanos afasta a presença de ínferos e mortos-vivos.'],
  ['ancients','Juramento dos Anciões','Mantém viva a alegria e a beleza onde forças hostis tentam sufocá-las.','Ira da Natureza restringe um alvo. Expulsar os Infiéis repele fadas e ínferos.'],
  ['vengeance','Juramento de Vingança','Concentra seu dever em deter um mal específico, mesmo que a perseguição tenha um preço.','Abjurar Inimigo dificulta a fuga; Voto de Inimizade dá vantagem nos ataques contra um alvo.'],
  ['oathbreaker','Quebrador de Juramento','Abandonou um juramento em favor de uma ambição sombria. A opção depende da aprovação da mesa.','Controlar Mortos-Vivos permite comandar um alvo elegível. Aspecto Terrível espalha medo.'],
  ['crown','Juramento da Coroa','Jura lealdade à comunidade e ordena a defesa coletiva quando o grupo se dispersa.','Desafio do Campeão limita a retirada dos inimigos. Virar a Maré cura aliados com poucos PV.'],
  ['conquest','Juramento de Conquista','Exige rendição e usa medo e disciplina para controlar o conflito.','Presença Conquistadora amedronta. Golpe Guiado soma +10 a um ataque.'],
  ['redemption','Juramento de Redenção','Procura interromper a violência antes de recorrer à força e aceita consequências para salvar os outros.','Emissário da Paz melhora Persuasão. Repreender os Violentos devolve dano como energia radiante.'],
  ['glory','Juramento da Glória','Vê feitos heroicos como disciplina e inspira o grupo por meio da ação.','Atleta Inigualável melhora esforço físico. Golpe Inspirador distribui PV temporários ao aplicar Punição Divina.'],
  ['watchers','Juramento dos Vigilantes','Guarda fronteiras planares e treina a mente do grupo contra influências extraplanares.','Vontade do Vigilante protege salvaguardas mentais. Abjurar em Extraplanar repele certas criaturas.']
 ],
 ranger:[
  ['hunter','Caçador','Estuda os hábitos da presa e escolhe uma técnica ofensiva adequada às ameaças locais.','Presa do Caçador oferece três técnicas. Escolha dano contra alvos feridos, reação contra gigantes ou ataques contra alvos próximos.'],
  ['beast-master','Mestre das Feras','Aprende a caçar e viajar em equipe com um companheiro animal.','Companheiro do Patrulheiro traz uma fera treinada. As ordens e ataques do aliado seguem a economia de ações da opção escolhida.'],
  ['gloom-stalker','Espreitador Sombrio','Conhece túneis e áreas de penumbra, onde vence pela surpresa e pela ocultação.','Emboscador Temível melhora iniciativa e o primeiro turno. Visão Umbral ajuda a escapar de criaturas que dependem de visão no escuro.'],
  ['horizon-walker','Caminhante do Horizonte','Patrulha passagens entre planos e fere com energia que atravessa defesas comuns.','Detectar Portal localiza passagens planares. Guerreiro Planar converte o dano de um ataque e acrescenta dano de força.'],
  ['monster-slayer','Matador de Monstros','Investiga criaturas perigosas para descobrir como feri-las antes de marcar uma como presa.','Sentido do Caçador identifica resistências, imunidades e vulnerabilidades. Presa do Matador acrescenta dano.'],
  ['fey-wanderer','Andarilho Feérico','Volta de fronteiras feéricas com um encanto que afeta tanto o diálogo quanto o combate.','Golpes Medonhos causam dano psíquico. Glamour Sobrenatural soma Sabedoria a testes de Carisma.'],
  ['swarmkeeper','Guardião do Enxame','Faz de um enxame espiritual um companheiro que ajuda a controlar posições.','Enxame Reunido acrescenta dano, move o alvo ou desloca você. Também aprende Mãos Mágicas.'],
  ['drakewarden','Guardião Dracônico','Cria uma parceria com um espírito dracônico que aprende a lutar a seu lado.','Companheiro Draco invoca o aliado. Dom Dracônico concede Dracônico ou outro idioma e Taumaturgia.']
 ],
 rogue:[
  ['thief','Ladrão','Trata fechaduras, telhados e objetos à mão como oportunidades de agir antes dos demais.','Mãos Rápidas amplia a Ação Ardilosa. Trabalho no Segundo Andar melhora escaladas e saltos.'],
  ['arcane-trickster','Trapaceiro Arcano','Combina furtividade e distração mágica para agir sem se denunciar.','Conjuração pela lista de mago. Mãos Mágicas Aprimoradas manipula objetos e ferramentas à distância.'],
  ['assassin','Assassino','Prepara disfarces e golpes de abertura para encerrar o confronto antes que o alvo reaja.','Assassinar dá vantagem contra quem ainda não agiu e torna críticos os acertos contra alvos surpresos.'],
  ['inquisitive','Inquisitivo','Observa detalhes e contradições até encontrar a fraqueza que o oponente tentou esconder.','Detecta mentiras, procura pistas com agilidade e usa Combate Perspicaz para habilitar Ataque Furtivo em certas condições.'],
  ['mastermind','Mestre da Intriga','Lê redes de influência e coordena aliados à distância com sinais discretos.','Mestre da Intriga concede ferramentas e idiomas. Mestre da Tática melhora o alcance da ação Ajudar e permite usá-la com ação bônus.'],
  ['scout','Batedor','Avança à frente da equipe e evita ficar preso quando a patrulha encontra perigo.','Escaramuçador permite recuar com reação. Sobrevivencialista concede proficiência dobrada em Natureza e Sobrevivência.'],
  ['swashbuckler','Espadachim','Dita a distância do duelo e encontra aberturas sem ter de se esconder na multidão.','Jogo de Pernas evita ataques de oportunidade de alvos atacados. Audácia soma Carisma à iniciativa e amplia o Ataque Furtivo.'],
  ['phantom','Fantasma','Carrega ecos dos mortos e recolhe deles talentos emprestados e poder sombrio.','Sussurros dos Mortos concede proficiência variável. Lamentos do Túmulo estende parte do Ataque Furtivo a outro alvo.'],
  ['soulknife','Lâmina Psíquica','Usa a mente para improvisar armas discretas e conversar sem revelar sua posição.','Dados psiônicos reforçam testes e permitem comunicação telepática. Lâminas Psíquicas manifestam armas de dano psíquico.']
 ],
 sorcerer:[
  ['draconic','Linhagem Dracônica','Uma herança de dragão muda o corpo e dá origem ao seu talento arcano.','Ancestral Dracônico define afinidade e idioma. Resiliência Dracônica concede 1 PV por nível e CA base 13 sem armadura.'],
  ['wild','Magia Selvagem','Seu dom surgiu de magia instável e às vezes responde de maneiras inesperadas.','Surto de Magia Selvagem pode produzir um efeito aleatório. Marés do Caos concede vantagem em uma rolagem.'],
  ['divine-soul','Alma Divina','Um elo divino abre possibilidades de bênção, cura e proteção dentro da magia inata.','Magia Divina dá acesso à lista de clérigo. Favorecido pelos Deuses pode somar 2d4 a um ataque ou salvaguarda falha.'],
  ['shadow','Magia das Sombras','O poder do Pendor das Sombras afeta sua visão e o modo como seu corpo resiste à morte.','Olhos da Escuridão concede visão no escuro e Força do Túmulo pode evitar cair a 0 PV.','No nível 3, Olhos da Escuridão acrescenta Escuridão e oferece uma maneira de enxergar na escuridão conjurada com pontos de feitiçaria.'],
  ['storm','Feitiçaria da Tempestade','O vento responde aos seus feitiços e a tempestade moldou sua linguagem e seus reflexos.','Falante do Vento ensina Primordial. Magia Tempestuosa concede voo breve ao conjurar magia de círculo.'],
  ['aberrant-mind','Mente Aberrante','Pensamentos de origem estranha se manifestam como telepatia e feitiços mentais.','Magias Psiônicas acrescenta magias conhecidas. Fala Telepática cria uma ligação mental.','A lista de Magias Psiônicas ganha novas opções nos níveis 3 e 5.'],
  ['clockwork-soul','Alma Mecânica','Sua magia evoca a ordem de Mecanus e reduz oscilações do acaso.','Magia Mecânica acrescenta magias conhecidas. Restaurar Equilíbrio cancela vantagem ou desvantagem numa rolagem elegível.','A lista de Magia Mecânica ganha novas opções nos níveis 3 e 5.'],
  ['lunar','Feitiçaria Lunar','Sua magia muda com as fases da lua e alterna proteção, sutileza e revelação.','Encarnação Lunar concede Chama Sagrada. Fenômeno Lunar associa magias e uma conjuração gratuita à fase escolhida.','A lista lunar ganha novas opções nos níveis 3 e 5.']
 ],
 wizard:[
  ['evocation','Escola de Evocação','Estuda como moldar energia para atingir ameaças sem colocar todos ao redor em risco.','Erudito de Evocação facilita copiar magias da escola. Esculpir Magias protege criaturas escolhidas de certas evocações.'],
  ['abjuration','Escola de Abjuração','Dedica o grimório à proteção, à neutralização de feitiços e ao banimento.','Erudito de Abjuração. Proteção Arcana absorve dano e pode ser recarregada por magias de abjuração.'],
  ['conjuration','Escola de Conjuração','Estuda como trazer objetos ao mundo e deslocar matéria entre lugares.','Erudito de Conjuração. Conjuração Menor materializa temporariamente um objeto inanimado que você conhece.'],
  ['divination','Escola de Adivinhação','Procura entender o futuro por visões que podem alterar os resultados do presente.','Erudito de Adivinhação. Portento permite trocar certas rolagens por resultados registrados após descanso longo.'],
  ['enchantment','Escola de Encantamento','Investiga como palavras e presença podem deter, influenciar ou distrair a mente.','Erudito de Encantamento. Olhar Hipnótico pode deixar uma criatura próxima incapacitada enquanto você sustenta o efeito.'],
  ['illusion','Escola de Ilusão','Transforma percepção em ferramenta, alterando o que os outros pensam ter visto ou ouvido.','Erudito de Ilusão. Ilusão Menor Aprimorada combina som e imagem numa mesma conjuração.'],
  ['necromancy','Escola de Necromancia','Investiga a relação entre morte e energia vital, inclusive o que pode ser recuperado quando uma vida se apaga.','Erudito de Necromancia. Colheita Sombria recupera PV quando certas magias derrubam criaturas.'],
  ['transmutation','Escola de Transmutação','Aprende a alterar matéria e desafia a ideia de que cada substância tem uma forma definitiva.','Erudito de Transmutação. Alquimia Menor muda temporariamente um material comum em outro.'],
  ['war-magic','Magia de Guerra','Treina proteção e iniciativa para continuar lançando feitiços sob pressão.','Deflexão Arcana melhora CA ou uma salvaguarda. Sagacidade Tática soma Inteligência à iniciativa.'],
  ['chronurgy','Magia de Cronurgia','Estuda momentos decisivos e aprende a devolver um resultado à incerteza.','Mudança Cronal força uma nova rolagem de d20. Consciência Temporal soma Inteligência à iniciativa.'],
  ['graviturgy','Magia Gravitacional','Estuda peso e movimento para mudar o comportamento de objetos e criaturas.','Ajustar Densidade dobra ou reduz à metade o peso do alvo e altera seu movimento e interação com a força.'],
  ['bladesinging','Canto da Lâmina','Combina movimentos de duelo e técnica arcana numa tradição de defesa móvel.','Treinamento em Guerra e Música. Canto da Lâmina melhora CA, deslocamento e concentração em condições específicas.'],
  ['scribes','Ordem dos Escribas','Trata o grimório como parceiro de estudo e dá flexibilidade incomum à escrita arcana.','Pena do Mago acelera a cópia. Grimório Desperto pode trocar o tipo de dano de magias sob condições e agilizar um ritual.']
 ]
};

const starts={cleric:1,druid:2,sorcerer:1,wizard:2};
export const subclassCatalog=Object.fromEntries(Object.entries(entries).map(([classId,rows])=>{
 const level=starts[classId]??3;
 return [classId,rows.map(([id,name,description,trait,additional,art=false])=>({
  id,name,level,description,trait,art,features:[
   {level,text:trait},
   ...(additional?[{level:classId==='cleric'?2:classId==='artificer'?5:3,text:additional}]:[])
  ]
 }))];
}));
