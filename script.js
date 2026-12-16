const game = document.getElementById('game')
const mario = document.querySelector('.mario')
const pipe = document.querySelector('.pipe')

const startScreen = document.getElementById('start-screen')
const gameOverScreen = document.getElementById('game-over-screen')
const startButton = document.getElementById('start-button')
const restartButton = document.getElementById('restart-button')

const scoreText = document.getElementById('score')
const recordText = document.getElementById('record')
const finalScoreText = document.getElementById('final-score')

// sons
const audioTheme = new Audio('./assets/sounds/audio_theme.mp3')
const audioGameOver = new Audio('./assets/sounds/audio_gameover.mp3')
audioTheme.loop = true
audioTheme.volume = 0.5

// estado do jogo: 'inicio', 'jogando' ou 'fim'
let estado = 'inicio'
let loopId = null
let pontos = 0
let recorde = lerRecorde()

recordText.textContent = recorde
startScreen.classList.add('visible')

// ---------- Recorde salvo no navegador ----------
function lerRecorde() {
    try {
        return Number(localStorage.getItem('mario-recorde')) || 0
    } catch {
        return 0
    }
}

function salvarRecorde(valor) {
    try {
        localStorage.setItem('mario-recorde', valor)
    } catch {
        // sem acesso ao localStorage: o recorde vale só para esta partida
    }
}

// ---------- Início e reinício ----------
function startGame() {
    estado = 'jogando'
    pontos = 0
    scoreText.textContent = pontos

    startScreen.classList.remove('visible')
    gameOverScreen.classList.remove('visible')
    game.classList.remove('over')

    // volta o Mario e o cano para o lugar de origem
    mario.src = './assets/img/mario.gif'
    mario.style.width = ''
    mario.style.bottom = ''
    mario.style.marginLeft = ''
    mario.classList.remove('jump')

    pipe.style.left = ''
    pipe.classList.remove('pipe-animation')
    void pipe.offsetWidth // força o navegador a reiniciar a animação
    pipe.classList.add('pipe-animation')

    audioGameOver.pause()
    audioGameOver.currentTime = 0
    audioTheme.currentTime = 0
    audioTheme.play()

    clearInterval(loopId)
    loopId = setInterval(loop, 10)
}

// ---------- Pulo ----------
function jump() {
    if (estado !== 'jogando' || mario.classList.contains('jump')) return

    mario.classList.add('jump')

    setTimeout(() => {
        mario.classList.remove('jump')
    }, 800)
}

// ---------- Colisão ----------
function loop() {
    const pipePosition = pipe.offsetLeft
    const marioPosition = Number(
        window.getComputedStyle(mario).bottom.replace('px', '')
    )

    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
        gameOver(pipePosition, marioPosition)
    }
}

function gameOver(pipePosition, marioPosition) {
    estado = 'fim'
    clearInterval(loopId)

    // congela o cano e o Mario onde eles bateram
    pipe.classList.remove('pipe-animation')
    pipe.style.left = `${pipePosition}px`

    mario.classList.remove('jump')
    mario.style.bottom = `${marioPosition}px`
    mario.src = './assets/img/game-over.png'
    mario.style.width = '75px'
    mario.style.marginLeft = '50px'

    game.classList.add('over')

    audioTheme.pause()
    audioGameOver.play()

    if (pontos > recorde) {
        recorde = pontos
        recordText.textContent = recorde
        salvarRecorde(recorde)
    }

    finalScoreText.textContent = pontos
    gameOverScreen.classList.add('visible')
    restartButton.focus()
}

// ---------- Pontuação: +1 a cada cano pulado ----------
pipe.addEventListener('animationiteration', () => {
    if (estado !== 'jogando') return
    pontos++
    scoreText.textContent = pontos
})

// ---------- Controles ----------
startButton.addEventListener('click', startGame)
restartButton.addEventListener('click', startGame)

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault() // evita rolar a página
        jump()
    }

    if (e.key === 'Enter' && estado !== 'jogando') {
        e.preventDefault()
        startGame()
    }
})

// toque na tela (celular) ou clique (computador)
game.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return
    jump()
})
