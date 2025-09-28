const rockBtn = document.querySelector('#rockBtn');
const paperBtn = document.querySelector('#paperBtn');
const scissorBtn = document.querySelector('#scissorBtn');
const playerScoreDisplay = document.querySelector('#playerScoreDisplay');
const computerScoreDisplay = document.querySelector('#computerScoreDisplay');
const playerDisplay = document.querySelector('#playerDisplay');
const computerDisplay = document.querySelector('#computerDisplay');

let pScore = 0
let cScore = 0

function reset() {
    playerScoreDisplay.innerHTML = 0
    computerScoreDisplay.innerHTML = 0
    pScore = 0
    cScore = 0
    playerDisplay.innerHTML = ''
    computerDisplay.innerHTML = ''
}

function scoreUpdate() {
    playerScoreDisplay.innerHTML = pScore
    computerScoreDisplay.innerHTML = cScore

    if (pScore === 5) {
        setTimeout(() => {
            alert('You Won!!!');
            reset();
        }, 10);
    }
    if (cScore === 5) {
        setTimeout(() => {
            alert('Computer Won!!! Better Luck Next Time');
            reset();
        }, 10);
    }
}


function game(Choice) {
    const playerChoice = Number(Choice);
    const computerChoice = Math.floor(Math.random() * 3)

    if (playerChoice === 0) {
        playerDisplay.innerHTML = `<img src='images/rock.svg' style='transform: rotate(90deg)'>`
    }
    else if (playerChoice === 1) {
        playerDisplay.innerHTML = `<img src='images/paper.svg' style='transform: rotate(90deg)'>`
    }
    else if (playerChoice === 2) {
        playerDisplay.innerHTML = `<img src='images/scissor.svg' style='transform: rotate(180deg)'>`
    }

    if (computerChoice === 0) {
        computerDisplay.innerHTML = `<img src='images/rock.svg' style='transform: rotate(-90deg)'>`
    }
    else if (computerChoice === 1) {
        computerDisplay.innerHTML = `<img src='images/paper.svg' style='transform: rotate(-90deg)'>`
    }
    else if (computerChoice === 2) {
        computerDisplay.innerHTML = `<img src='images/scissor.svg'>`
    }

    if (playerChoice === 0 && computerChoice === 2 || playerChoice === 1 && computerChoice === 0 || playerChoice === 2 && computerChoice === 1) {
        pScore++
        scoreUpdate()
    }
    else if (playerChoice === 2 && computerChoice === 0 || playerChoice === 0 && computerChoice === 1 || playerChoice === 1 && computerChoice === 2) {
        cScore++
        scoreUpdate()
    }
}

//rock:0 paper:1 scissor:2
rockBtn.addEventListener('click', () => {
    playerDisplay.textContent = 'Wait...'
    computerDisplay.textContent = 'Wait...'
    setTimeout(()=>{
        game(0)
    },1500)
})
paperBtn.addEventListener('click', () => {
    playerDisplay.textContent = 'Wait...'
    computerDisplay.textContent = 'Wait...'
    setTimeout(()=>{
        game(1)
    },1500)
})
scissorBtn.addEventListener('click', () => {
    playerDisplay.textContent = 'Wait...'
    computerDisplay.textContent = 'Wait...'
    setTimeout(()=>{
        game(2)
    },1500)
})