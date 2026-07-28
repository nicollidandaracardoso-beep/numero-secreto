# Número Secreto

Jogo de adivinhação onde o objetivo é descobrir um número secreto dentro de um intervalo, recebendo dicas de "maior" ou "menor" a cada tentativa.

![preview](img/ia.png)

## Sobre o projeto

Este projeto começou como um exercício de lógica de programação e foi evoluído para uma aplicação mais completa, com níveis de dificuldade, sistema de pontuação, histórico de partidas e persistência de dados no navegador.

A ideia central é simples — chutar um número e receber uma dica — mas o foco aqui foi trabalhar em cima dela: tratar bem os estados da aplicação, validar entradas, dar feedback claro ao jogador e cuidar da experiência tanto no desktop quanto no celular.

## Funcionalidades

- Três níveis de dificuldade (fácil, médio e difícil), cada um com intervalo e pontuação base diferentes
- Dicas de "maior" ou "menor", com indicação de proximidade (perto, esquentando, longe)
- Contagem de tentativas e pontuação decrescente conforme os erros
- Sequência de vitórias e recorde salvos entre sessões
- Histórico das últimas partidas
- Confirmação antes de apagar o histórico
- Validação de entrada (só aceita números dentro do intervalo da dificuldade atual)
- Suporte à tecla Enter para chutar
- Layout responsivo, com estados de foco e hover tratados
- Respeita a preferência do sistema por redução de movimento

## Tecnologias

- HTML5
- CSS3
- JavaScript
- LocalStorage

Sem frameworks ou bibliotecas externas — apenas fontes do Google Fonts para tipografia.

## Como executar

Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/seu-usuario/numero-secreto.git
cd numero-secreto
```

Não há build nem dependências para instalar. Basta abrir o arquivo `index.html` diretamente ou usar uma extensão como o Live Server.

## Como jogar

1. Escolha um nível de dificuldade
2. Digite um número dentro do intervalo mostrado
3. Clique em "Chutar" ou pressione Enter
4. Siga as dicas de maior/menor até acertar
5. Ao acertar, veja sua pontuação e inicie um novo jogo

## Aprendizados

Esse projeto trabalhou principalmente:

- Manipulação do DOM e atualização de interface em tempo real
- Eventos de teclado e clique
- Organização de funções por responsabilidade
- Validação de dados de entrada
- Geração de números aleatórios dentro de intervalos
- Manipulação de arrays (histórico de partidas)
- Persistência de dados com LocalStorage
- HTML semântico e atributos de acessibilidade (`aria-live`, `role`)
- CSS responsivo e organização de estados visuais (hover, focus, disabled)

## Melhorias futuras

- Modo multiplayer local (dois jogadores alternando tentativas)
- Ranking com nome do jogador
- Tema claro/escuro
- Efeitos sonoros opcionais
- Testes automatizados para a lógica do jogo
