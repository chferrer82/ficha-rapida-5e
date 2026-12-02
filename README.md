# Ficha Rápida 5e
Protótipo de aprendizado para fichas D&D 5e de 2014, sem conta. Nível 1: nove raças-base e doze classes do SRD 5.1, com opções adicionais de sub-raça no catálogo local e subclasses apresentadas de acordo com seu nível inicial. Atributos, perícias e idiomas são ajustáveis; o resumo pode ser impresso ou exportado em JSON. Antecedente fixo Acólito, kits e magias sugeridos: não é ainda um criador completo como o AideDD.

## Executar
- Rode `python -m http.server 8000 --bind 127.0.0.1` na pasta e abra http://127.0.0.1:8000.
- Rode `node --test` para testar os cálculos. Sem dependências npm.
- Leia primeiro `rules.mjs` e seu teste. A interface fica separada da regra.

## Prévia e nome do personagem
- A galeria usa miniaturas. Ao abrir uma raça, a prévia ocupa a janela e carrega dois retratos WebP de 1536 × 1536, ampliados a partir das artes originais de 512 × 512. As miniaturas originais também servem de reserva.
- Escolha o gênero e clique em **Confirmar** para seguir à sub-raça. **Voltar** ou **Esc** fecha a prévia sem alterar a ficha.
- Em **Atributos**, **Gerar nome completo** sugere nome e sobrenome conforme raça e gênero. O nome continua opcional e editável.

## Galeria local de sub-raças
- A primeira tela continua com retratos neutros. A segunda tem cenas culturais para todas as opções disponíveis, incluindo as raças sem sub-raça e as duas opções humanas. Cada cartão mostra apenas o retrato do gênero confirmado. Clique para ver de perto, voltar ou confirmar antes de escolher a classe.
- [Direção de arte e referências de cultura e fisionomia](DIRECAO-DE-ARTE-ORIGENS.md).
- Os cartões mostram só o começo da descrição, com reticências. No close, o povo narra em primeira pessoa do plural; o texto separa cultura de aptidões. Algumas regras situacionais são informativas; a ficha não simula encontros ou todos os testes.
- Ao confirmar Draconato, escolha uma das dez ancestralidades de 2014. A escolha define sopro e resistência e fica no resumo; para mudar, volte à mesma etapa. As cidades e a ligação de cada cena com o elemento são direção de arte, não locais ou costumes exclusivos de uma cor.
- O close das origens usa Cinzel Decorative nos títulos e iniciais, e IM Fell English no texto do pergaminho. As duas fontes são locais e funcionam offline; os termos da SIL Open Font License estão em `assets/fonts/`. Botões e campos de ficha mantêm uma fonte simples.
- Referências de 2014: [Regras Básicas](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/races), [Livro do Jogador](https://www.dndbeyond.com/sources/dnd/phb-2014) e [drow como personagem](https://www.dndbeyond.com/posts/323-a-light-in-the-darkness-playing-a-drow-character). O catálogo local inclui opções além do SRD 5.1; não presume que sejam redistribuíveis sob a mesma licença.

## Próximos marcos
1. Completar a ficha: antecedentes, inventário integral, mais escolhas de classe, edição de magias e detalhes de traços.
2. Implementar progressão de nível e preservar o fluxo rápido.
3. Lançar e medir iniciações, conclusões e exportações de forma agregada; nenhum conteúdo de ficha na telemetria.
4. Avaliar anúncios laterais no desktop após validar o uso. Crônica e catálogo privado com login são trabalhos posteriores. Não incluir cache, fichas, bancos e credenciais em nenhum remoto.

## Atribuição
This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at https://creativecommons.org/licenses/by/4.0/legalcode.
Rótulos traduzidos e regras adaptadas para o protótipo. Projeto independente, sem vínculo com AideDD.

Guia de referência: [PDF do SRD 5.1](https://media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1.pdf). No Windows com o atalho existente, basta abri-lo novamente para gerar a página local atualizada.
### Classe e origem

A etapa de classe combina 24 origens (incluindo as dez ancestralidades dracônicas) com 12 classes: 288 combinações narrativas. Todas as classes continuam disponíveis. Os textos e perfis são exemplos autorais de interpretação, não novos requisitos, personalidades raciais obrigatórias ou alterações às regras da ficha.

O detalhe separa voz, personalidade e estilos de jogo. Uma figura recebe composição quadrada; estilos diferentes aparecem juntos em uma cena horizontal, com personagens distintos. Os estilos são propostas: o construtor continua fornecendo o kit padrão da classe. Estilos e recursos posteriores do D&D 5e 2014 não entram automaticamente na ficha de nível 1.

As imagens ficam em `assets/portraits/classes/<origem>/<classe>-<gênero>.webp`. As cenas sem ilustração mostram apenas seu roteiro, identificado como tal. Para atualizar o índice após incluir imagens, rode `python tools/index_class_art.py`. Para ver a fila completa de 576 ilustrações (duas por combinação), rode `node tools/class-art-queue.mjs`. Para gerar o HTML que o atalho abre, rode `python build_offline.py caminho-da-ficha.html`. As artes continuam referenciadas na pasta do projeto.

### Rotina de ilustração no Codex

1. `node tools/class-art-prompts.mjs` lista os prompts pendentes, um registro JSON por linha. Adicione `--next` para ler só o primeiro. Saída vazia significa que a fila terminou.
2. Envie esse prompt ao gerador de imagens. Confira as figuras e o cenário antes de salvar com `node tools/class-art-save-next.mjs <file-da-linha> <imagem-original>`. O script usa FFmpeg e FFprobe, recusa pular linhas ou sobrescrever arquivos e atualiza o índice depois da gravação.
3. Repita sem esperar entre imagens. Se interromper, volte ao passo 1: o índice distingue as concluídas das pendentes. Rode `node --test` e publique os resultados verificados. Os scripts não chamam um serviço pago: a execução da geração usa o gerador disponível ao assistente.
