# Ficha Rápida 5e
Protótipo de aprendizado para fichas D&D 5e de 2014, sem conta. A ficha cobre os níveis 1 a 5, nove raças-base, 13 classes e 118 subclasses. Atributos, perícias e idiomas são ajustáveis. A ficha pode ser visualizada e salva em PDF. O antecedente é Acólito, e os kits e magias são sugestões.

[Blueprint e mapa do projeto](Blueprint%20Ficha%20R%C3%A1pida%205e.md)

## Executar
- Rode `python -m http.server 8000 --bind 127.0.0.1` na pasta e abra http://127.0.0.1:8000.
- Rode `node --test` para testar os cálculos. Sem dependências npm.
- Leia primeiro `rules.mjs` e seu teste. A interface fica separada da regra.

## Prévia e nome do personagem
- A galeria usa miniaturas. Ao abrir uma raça, a prévia ocupa a janela e carrega dois retratos WebP de 1536 × 1536, ampliados a partir das artes originais de 512 × 512. As miniaturas originais também servem de reserva.
- Escolha o gênero e clique em **Confirmar** para seguir à sub-raça. **Voltar** ou **Esc** fecha a prévia sem alterar a ficha.
- Em **Atributos**, **Gerar nome completo** sugere nome e sobrenome conforme raça e gênero. O nome continua opcional e editável.

## Galeria local de sub-raças
- A primeira tela mostra retratos de raça. A segunda tem cenas culturais para todas as origens disponíveis. Cada cartão mostra apenas o retrato do gênero confirmado. Clique para ver de perto, voltar ou confirmar antes de escolher a classe.
- [Direção de arte e referências de cultura e fisionomia](DIRECAO-DE-ARTE-ORIGENS.md).
- Os cartões mostram o nome e, quando pertinente, uma distinção de regras. A prévia apresenta o retrato e as aptidões de 2014. Em **Cultura e mundo**, a 3ª edição, a 3.5 e a 5e inspiram habitats, relações e crenças para interpretação.
- Ao confirmar Draconato, escolha uma das dez ancestralidades de 2014. A escolha define sopro e resistência e fica no resumo; para mudar, volte à mesma etapa. As cidades e a ligação de cada cena com o elemento são direção de arte, não locais ou costumes exclusivos de uma cor.
- As prévias usam Cinzel Decorative nos títulos e IM Fell English no texto do pergaminho. As duas fontes funcionam offline. Os termos da SIL Open Font License estão em `assets/fonts/`.
- Referências de 2014: [Regras Básicas](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/races), [Livro do Jogador](https://www.dndbeyond.com/sources/dnd/phb-2014) e [drow como personagem](https://www.dndbeyond.com/posts/323-a-light-in-the-darkness-playing-a-drow-character). O catálogo local inclui opções além do SRD 5.1; não presume que sejam redistribuíveis sob a mesma licença.

## Próximos marcos
1. Completar a ficha: antecedentes, inventário integral, mais escolhas de classe, edição de magias e detalhes de traços.
2. Ampliar as opções configuráveis de progressão e preservar o fluxo rápido.
3. Lançar e medir iniciações, conclusões e exportações de forma agregada; nenhum conteúdo de ficha na telemetria.
4. Avaliar anúncios laterais no desktop após validar o uso. Crônica e catálogo privado com login são trabalhos posteriores. Não incluir cache, fichas, bancos e credenciais em nenhum remoto.

## Atribuição
This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at https://creativecommons.org/licenses/by/4.0/legalcode.
Rótulos traduzidos e regras adaptadas para o protótipo. Projeto independente, sem vínculo com AideDD.

Guia de referência: [PDF do SRD 5.1](https://media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1.pdf). No Windows com o atalho existente, basta abri-lo novamente para gerar a página local atualizada.
### Classe e origem

A etapa de classe oferece 13 classes para cada uma das 23 origens, incluindo as dez ancestralidades dracônicas. Os textos e perfis das 299 combinações são exemplos autorais para interpretação.

Os cartões mostram a ilustração e o nome da classe. Na prévia, uma fala da combinação de classe e origem abre a descrição do papel no grupo. O painel resume as proficiências e os recursos iniciais da ficha de 2014. Quando a subclasse começa depois do nível 1, o nível de entrada aparece ao lado do nome.

Na etapa de subclasse, defina o nível do personagem e navegue pela prévia com os botões laterais ou as teclas esquerda e direita. Antes do nível de entrada, uma subclasse pode ser planejada. A partir do nível de entrada, é preciso confirmar a escolha. No nível 4, a opção de talento é um registro manual. A ficha calcula os valores principais e descreve recursos situacionais para uso à mesa.

O catálogo segue as publicações oficiais da linha de 2014, com versões republicadas consolidadas. Plane Shift, Unearthed Arcana, a revisão de 2024 e material de terceiros ficam fora da seleção. Referências de conferência [catálogo de 2014 do 5etools](https://2014.5e.tools/) e [regras de progressão de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/step-by-step-characters).

As imagens ficam em `assets/portraits/classes/<origem>/<classe>-<gênero>.webp`. Para atualizar o índice após incluir imagens, rode `python tools/index_class_art.py`. Para consultar o catálogo de 598 ilustrações (duas por combinação), rode `node tools/class-art-queue.mjs`. Para gerar o HTML que o atalho abre, rode `python build_offline.py caminho-da-ficha.html`. O HTML referencia as artes na pasta do projeto.

O PDF inclui um identificador no nome do arquivo e um registro cifrado nos metadados. A chave privada fica fora do repositório. No computador que guarda a chave, `node tools/read-sheet-code.mjs caminho-da-ficha.pdf` lê o registro. Se a chave estiver em outro local, passe o caminho dela como segundo argumento.

### Rotina de ilustração no Codex

1. `node tools/class-art-prompts.mjs` lista os prompts pendentes, um registro JSON por linha. Adicione `--next` para ler só o primeiro. Saída vazia significa que a fila terminou.
2. Envie esse prompt ao gerador de imagens. Confira as figuras e o cenário antes de salvar com `node tools/class-art-save-next.mjs <file-da-linha> <imagem-original>`. O script usa FFmpeg e FFprobe, recusa pular linhas ou sobrescrever arquivos e atualiza o índice depois da gravação.
3. Repita sem esperar entre imagens. Se interromper, volte ao passo 1: o índice distingue as concluídas das pendentes. Rode `node --test` e publique os resultados verificados. Os scripts não chamam um serviço pago: a execução da geração usa o gerador disponível ao assistente.
