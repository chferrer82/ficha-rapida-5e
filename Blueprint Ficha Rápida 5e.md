# Blueprint — Ficha Rápida 5e

**Estado em 3 de dezembro de 2026.** Criador offline de personagens de nível 1 para D&D 5e de 2014. A ficha pode ser impressa, salva em PDF pelo navegador ou exportada em JSON.

[Fluxo da ficha](#fluxo-da-ficha) · [Raças e origens](#raças-e-origens) · [Classes e subclasses](#classes-e-subclasses) · [Atributos e saída](#atributos-e-saída) · [Arte e textos](#arte-e-textos) · [Arquitetura e entrega](#arquitetura-e-entrega) · [Auditoria de textos](#auditoria-de-textos) · [Próximos marcos](#próximos-marcos)

## Mapa mental

```mermaid
flowchart LR
  P["Ficha Rápida 5e<br/>D&D 2014 · Nível 1"]
  P --> R["Raça e gênero<br/>9 raças-base"]
  R --> O["Origem<br/>24 opções"]
  O --> W["Cultura e mundo<br/>Habitat · relações · crenças"]
  O --> C["Classe<br/>12 classes"]
  C --> V["Prévia em pergaminho<br/>Fala · função · regras"]
  C --> S["Subclasse<br/>Ativa ou planejada"]
  S --> A["Atributos e escolhas<br/>Nome · perícias · idiomas"]
  A --> F["Resumo<br/>Combate · traços · magia"]
  F --> E["JSON · Impressão · PDF"]
  P --> I["Arte e roteiro<br/>288 falas · 576 cenas"]
  I --> V
  P --> T["Arquitetura local<br/>Motor · interface · catálogo"]
  T --> Q["Verificação<br/>Testes · fluxo offline"]
  Q --> G["GitHub<br/>Versão publicada e evolução local"]
  click R "#raças-e-origens"
  click O "#raças-e-origens"
  click W "#raças-e-origens"
  click C "#classes-e-subclasses"
  click V "#arte-e-textos"
  click S "#classes-e-subclasses"
  click A "#atributos-e-saída"
  click F "#atributos-e-saída"
  click E "#atributos-e-saída"
  click I "#arte-e-textos"
  click T "#arquitetura-e-entrega"
  click Q "#auditoria-de-textos"
  click G "#arquitetura-e-entrega"
```

## Fluxo da ficha

1. **Raça e gênero** — escolher uma raça, abrir a prévia com os retratos e confirmar a versão masculina ou feminina.
2. **Origem** — escolher sub-raça, variante humana, ancestralidade dracônica ou confirmar a origem sem sub-raça. O detalhe mostra aptidões e a seção expansível “Cultura e mundo”.
3. **Classe** — escolher pelo nome e pela imagem. Na confirmação, a arte fica ao lado da fala da combinação, do papel da classe no grupo e das regras iniciais.
4. **Subclasse** — confirmar a opção disponível. Para uma subclasse de nível 2 ou 3, escolher se ela será planejada ou se ficará para depois.
5. **Atributos** — rever a distribuição sugerida, atribuir os aumentos raciais, personalizar as escolhas e exportar a ficha.

## Raças e origens

| Raça-base | Opções no programa |
| --- | --- |
| Humano | Padrão ou variante |
| Anão | Colinas ou montanha |
| Elfo | Alto elfo, elfo da floresta ou drow |
| Halfling | Pés Leves ou Robusto |
| Gnomo | Rochas ou floresta |
| Draconato | Azul, branco, bronze, cobre, latão, negro, ouro, prata, verde ou vermelho |
| Meio-elfo | Origem única |
| Meio-orc | Origem única |
| Tiefling | Origem única |

As dez ancestralidades dracônicas determinam o tipo de dano da arma de sopro e da resistência. As opções humana padrão e variante compartilham a mesma base cultural. As três seções de interpretação tratam de lugares onde esses povos podem viver, relações de vizinhança e crenças. O material da 3ª edição e da 3.5 serve de referência cultural, com os efeitos da ficha calculados pelas regras de 2014.

## Classes e subclasses

| Classe | Subclasse disponível | Entrada | Papel apresentado |
| --- | --- | --- | --- |
| Bárbaro | Caminho do Berserker | 3 | Vanguarda, resistência e força física |
| Bardo | Colégio do Conhecimento | 3 | Inspiração, negociação e versatilidade |
| Clérigo | Domínio da Vida | 1 | Cura, proteção e defesa |
| Druida | Círculo da Terra | 2 | Magia da natureza, controle e exploração |
| Feiticeiro | Linhagem Dracônica | 1 | Magia inata, presença e controle |
| Guerreiro | Campeão | 3 | Defesa e combate com armas |
| Ladino | Ladrão | 3 | Perícias, infiltração e golpes precisos |
| Mago | Escola de Evocação | 2 | Grimório, investigação e controle |
| Monge | Caminho da Mão Aberta | 3 | Disciplina, mobilidade e golpes desarmados |
| Paladino | Juramento de Devoção | 3 | Defesa da linha de frente e socorro |
| Patrulheiro | Caçador | 3 | Rastreamento, exploração e apoio a distância |
| Bruxo | O Corruptor | 1 | Pacto, magia ofensiva e controle |

As 12 classes estão disponíveis para as 24 origens. Só Domínio da Vida, Linhagem Dracônica e O Corruptor entram no nível 1 desta ficha. A seleção de uma subclasse futura aparece no resumo como planejamento.

## Atributos e saída

- **Atributos** — matriz padrão 15, 14, 13, 12, 10 e 8. A classe sugere as posições iniciais. Os aumentos raciais seguem a personalização de Tasha disponível neste projeto, com aplicação explícita e sem acumular dois aumentos no mesmo atributo.
- **Escolhas** — nome opcional com gerador por raça e gênero, perícias e idiomas. Opções adicionais incluem o talento do humano variante, o truque de alto elfo, as especializações do ladino e a linhagem do feiticeiro.
- **Resumo** — PV, CA, iniciativa, deslocamento, atributos, ataque, salvaguardas, perícias, percepção passiva, idiomas, equipamento sugerido, traços e conjuração quando aplicável.
- **Saída** — JSON e impressão com opção de salvar em PDF. Os controles ficam indisponíveis até completar as escolhas exigidas. Antecedente atual fixo em Acólito. O talento manual aparece como anotação.

## Arte e textos

- **576 cenas de classe** — 24 origens × 12 classes × 2 gêneros. A entrada da classe mostra só nome e arte. A prévia usa uma composição quadrada ou horizontal, conforme a cena.
- **288 falas** — uma por combinação. Em português brasileiro, como diálogo em primeira pessoa. Bardos, feiticeiros e bruxos têm sarcasmo em registros diferentes. Paladinos têm diálogo sério, muitas vezes com alguém questionando as consequências de um juramento.
- **Clérigos** — 48 cenas conferidas. Houve 40 substituições na revisão geral, além da revisão anterior da clériga humana variante. A arte distingue a cura divina e a defesa com escudo e armadura pesada.
- **Paladinos** — 48 cenas conferidas. Houve nove substituições, com refinamento posterior da empunhadura do escudo do elfo da floresta masculino. A arte distingue a guarda com escudo e a vanguarda empunhando uma arma com as duas mãos.
- **Bardos, feiticeiros e bruxos** — 144 cenas conferidas na revisão de carisma, com 21 retoques instalados. As seis cenas sociais dos draconatos azuis receberam expressões ajustadas à anatomia reptiliana.
- **Retoques** — a arte em uso conserva o nome e o caminho referenciados pelo programa. As versões substituídas ficam em `obsoletos/`.

## Arquitetura e entrega

| Parte | Arquivo ou pasta | Responsabilidade |
| --- | --- | --- |
| Interface | `index.html` e `app.mjs` | Galerias, prévias, seleção, editor e exportação |
| Regras | `rules.mjs` | Catálogo e cálculos do nível 1 |
| Texto de classe | `class-stories.mjs` | Falas, descrições de classe e direção de arte |
| Cultura e mundo | `origin-lore.mjs` | Habitats, relações e cosmologia das origens |
| Imagens | `assets/portraits/` e `class-art.mjs` | Artes e índice lido pelo programa |
| Atalho offline | `build_offline.py` | Geração da página local |
| Produção | `tools/` | Índice, fila de arte, prompts e entrada de imagens |
| Histórico de arte | `obsoletos/` | Versões substituídas e registros locais |

O repositório principal está no GitHub. A revisão anatômica inicial foi publicada no commit `ae60926`. Este blueprint documenta a evolução posterior da interface, dos textos e das cenas de classe. [Repositório](https://github.com/chferrer82/ficha-rapida-5e) · [Revisão anatômica inicial](https://github.com/chferrer82/ficha-rapida-5e/commit/ae60926)

## Auditoria de textos

A revisão abrangeu a navegação, as aptidões raciais, os perfis culturais, as falas e descrições de classe, os rótulos mecânicos e as instruções de exportação. Foram ajustadas piadas cujo desfecho era difícil de entender, duas passagens culturais e o singular de “1 espaço de 1º círculo” no resumo. Também foi atualizado o trecho da documentação sobre a tipografia.

As falas são texto de interpretação. As ilustrações podem mostrar especializações que o kit inicial calculado pela ficha ainda não deixa escolher. Os rótulos e os resultados do nível 1 vêm do motor de regras.

## Próximos marcos

1. Escolher antecedentes e ampliar o inventário.
2. Permitir mais escolhas de classe, de equipamento e de magia.
3. Implementar progressão além do nível 1.
4. O README registra como etapas posteriores a avaliação de métricas agregadas e anúncios, além de uma crônica e um catálogo privado.
