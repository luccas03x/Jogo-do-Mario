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

Esse é um jogo feito só com HTML, CSS e JavaScript, sem nenhuma biblioteca. Fiz ele seguindo o tutorial do canal [Manual do Dev](https://www.youtube.com/@ManualdoDev) no YouTube, [Como criar um jogo SIMPLES usando JavaScript e HTML](https://www.youtube.com/watch?v=r9buAwVBDhA), e depois fui acrescentando coisas: tela inicial, sons, placar e botão de reiniciar.

Como jogar:

- ▶️ Clique em **Iniciar** (ou aperte `Enter`)
- ⬆️ Pule com `Espaço`, `↑` ou tocando na tela
- 💥 Se o Mario bater no cano, é Game Over

## ✨ Funcionalidades

- **Tela inicial** com o logo do Mario e as instruções de como jogar.
- **Placar:** você ganha 1 ponto a cada cano que passa.
- **Recorde salvo** no navegador com `localStorage`, então ele continua lá quando você volta.
- **Tela de Game Over** com a pontuação da partida e botão de **Reiniciar**.
- **Sons:** música tema durante o jogo e som de Game Over.
- **Funciona no celular:** dá para pular tocando na tela.
- **Nuvens animadas** passando no fundo.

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

## 📫 Contato

Feito por **Luccas Andrade**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/luccas-alberto-geraldes-andrade-983828230/)
[![Portfólio](https://img.shields.io/badge/Portfólio-8257E5?style=for-the-badge&logo=githubpages&logoColor=white)](https://luccas03x.github.io/Portfolio/)
[![E-mail](https://img.shields.io/badge/E--mail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](https://mail.google.com/mail/?view=cm&fs=1&to=luccas0303@gmail.com)
