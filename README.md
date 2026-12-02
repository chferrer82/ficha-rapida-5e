# Ficha Rápida 5e
Protótipo de aprendizado para fichas D&D 5e de 2014, sem conta. Primeira fatia: guerreiro humano, acólito, nível 1, com atributos ajustáveis, cálculos de combate e exportação JSON. Ainda não é uma ficha completa.

## Executar
- Rode `python -m http.server 8000 --bind 127.0.0.1` na pasta e abra http://127.0.0.1:8000.
- Rode `node --test` para testar os cálculos. Sem dependências npm.
- Leia primeiro `rules.mjs` e seu teste. A interface fica separada da regra.

## Próximos marcos
1. Completar a ficha de nível 1: proficiências, escolhas válidas e impressão.
2. Expandir o catálogo público com SRD 5.1, preservando o fluxo rápido.
3. Lançar e medir iniciações, conclusões e exportações de forma agregada; nenhum conteúdo de ficha na telemetria.
4. Avaliar anúncios laterais no desktop após validar o uso. Crônica e catálogo privado com login são trabalhos posteriores. Não incluir cache, fichas, bancos e credenciais em nenhum remoto.

## Atribuição
This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at https://creativecommons.org/licenses/by/4.0/legalcode.
Rótulos traduzidos e regras adaptadas para o protótipo. Projeto independente, sem vínculo com AideDD.
