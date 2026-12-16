<h1 align="center">🍄 Jogo do Mario</h1>

<p align="center">
  Um jogo simples no estilo "pule os obstáculos": o Mario corre, os canos vêm e você tem que pular no tempo certo.
</p>

<p align="center">
  <a href="https://luccas03x.github.io/Jogo-do-Mario/"><strong>Jogar online »</strong></a>
</p>

<p align="center">
  <img alt="Prévia do Jogo do Mario: tela inicial e tela de Game Over" src="./assets/preview.png" width="80%">
</p>

## 📌 Sobre

Esse é um jogo feito só com HTML, CSS e JavaScript, sem nenhuma biblioteca. Fiz ele seguindo o tutorial do canal [Manual do Dev](https://www.youtube.com/@ManualdoDev) no YouTube, [Como criar um jogo SIMPLES usando JavaScript e HTML](https://www.youtube.com/watch?v=r9buAwVBDhA), e depois fui acrescentando coisas que não tinham no vídeo.

Como jogar:

- ▶️ Clique em **Iniciar** (ou aperte `Enter`)
- ⬆️ Pule com `Espaço`, `↑` ou tocando na tela
- 💥 Se o Mario bater no cano, é Game Over

## ✨ Funcionalidades

- **Pulo do Mario** com animação feita em CSS.
- **Canos** vindo sem parar na direção do Mario.
- **Colisão:** se o Mario bater no cano, o jogo para na hora.
- **Nuvens animadas** passando no fundo.

## ➕ O que eu acrescentei

O tutorial termina quando o Mario bate no cano. A partir daí, eu acrescentei:

- **Tela inicial** com o logo do Mario, o botão **Iniciar** e as instruções de como jogar.
- **Tela de Game Over** mostrando a pontuação da partida.
- **Botão de Reiniciar**, que também funciona com a tecla `Enter`.
- **Pontuação:** 1 ponto a cada cano que o Mario passa.
- **Recorde** salvo no navegador com `localStorage`, que continua lá quando você volta.
- **Sons:** música tema em loop durante o jogo e som de Game Over.
- **Controles no celular:** dá para pular tocando na tela.
- **Pulo com `↑`** além do `Espaço`, sem deixar a página rolar.
- **Correções:** o Mario não pula mais antes do jogo começar nem dá pulo duplo no ar.

## 🛠️ Tecnologias

- HTML
- CSS
- JavaScript
- Git e GitHub
- GitHub Pages (hospedagem)

## 🧠 O que eu aprendi

- Criar **animações** com `@keyframes` (o pulo do Mario, o cano e as nuvens)
- Adicionar e remover classes com JavaScript (`classList.add` e `classList.remove`) para disparar uma animação
- Detectar **colisão** comparando a posição do cano (`offsetLeft`) com a altura do Mario (`getComputedStyle`)
- Usar `setInterval` e `clearInterval` para criar o loop do jogo e parar ele no Game Over
- Usar **template strings** (crase) para montar valores como `` `${posicao}px` ``
- Ouvir eventos de **teclado** e de **toque** (`keydown` e `pointerdown`)
- Tocar e pausar **áudios** com a classe `Audio`
- Guardar o recorde no navegador com `localStorage`
- Publicar um site com o GitHub Pages

## 🙏 Créditos

Projeto base criado pelo canal [**Manual do Dev**](https://www.youtube.com/@ManualdoDev), no vídeo [Como criar um jogo SIMPLES usando JavaScript e HTML | JavaScript para iniciantes](https://www.youtube.com/watch?v=r9buAwVBDhA). Valeu pelo tutorial! 💚

Mario, o logo e as músicas pertencem à **Nintendo**. Esse é um projeto de estudo, sem fins comerciais.
