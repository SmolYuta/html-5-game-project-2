let score = 0;
let timeLeft = 60;

let totalPairs = 0;
let foundPairs = 0;

let timerId = null;

const scoreCountSpan = document.getElementById('score-count');
const timeLeftSpan = document.getElementById('time-left');

function generateCards() {
    // your code here
}

function flipCard() {
    // your code here
}


const emojiSets = {
    animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'],
    fruits: ['🍎', '🍌', '🍇', '🍓', '🍒', '🍑', '🍍', '🥝'],
    food: ['🍕', '🍔', '🍟', '🌭', '🍿', '🧇', '🍩', '🍪'],
    plants: ['🌵', '🎄', '🍁', '🌴', '🌱', '🌷', '🌼', '🍀'],
    smileys: ['😀', '😂', '😍', '😎', '😢', '😡', '😱', '🥳']
};

function generateCards(cardValues) {
    gameBoard.innerHTML = ''; // Clear previous board

    cardValues.forEach(emoji => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.dataset.emoji = emoji; // Use data-* attribute to store emoji

        card.innerHTML = `
            <div class="card-face front">${emoji}</div>
            <div class="card-face back"></div>
        `;

        gameBoard.appendChild(card);
    });
}

generateCards(emojiSets["animals"]);

// Fisher-Yates Shuffle Algorithm
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Main game start/reset function
const startModal = document.getElementById("start-modal");
const endModal = document.getElementById("end-modal");
const startGameBtn = document.getElementById("start-game-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const highScoreStartSpan = document.getElementById("high-score-start");
const finalScoreSpan = document.getElementById("final-score");
const highScoreEndSpan = document.getElementById("high-score-end");

startGameBtn.addEventListener("click", () => {
    startModal.classList.remove("show");
    startGame();
});

function init() {
    generateCards(Array(16).fill(""));
    lockBoard = true;
}

init();


function newBoard() {

    totalPairs = emojis.length;
    foundPairs = 0;

    generateCards();
}
function keepCards() {

    // your existing code...

    foundPairs++;

    if (foundPairs === totalPairs) {
        setTimeout(() => {
            newBoard();
        }, 500);
    }
}

generateCards(cardValues);
    // Create new board
    newBoard();
    // Initial reveal of all cards
const cards = document.querySelectorAll('.card');
setTimeout(() => {
    cards.forEach(card => card.classList.remove('is-hidden'));
});
// Hide the card after some time
setTimeout(() => {
    cards.forEach(card => card.classList.add('is-hidden'));
}, 2000);
// start timer
if (!timerId) {
    timerId = setInterval(updateTimer, 1000);
}


// sample cards (you can change later)
const cardsArray = ["🍎","🍌","🍇","🍉","🍎","🍌","🍇","🍉"];

// generate cards
function generateCards() {
    gameBoard.innerHTML = ""; // clear board

    cardsArray.forEach(item => {
        const card = document.createElement("div");

        card.classList.add("card", "is-hidden");
        card.textContent = item;

        // 👇 make card clickable
        card.addEventListener("click", flipCard);

        // add to board
        gameBoard.appendChild(card);
    });
}

function flipCard() {
    this.classList.remove("is-hidden");
}
generateCards();

if (!hasFlippedCard) {
    // First card flipped
    hasFlippedCard = true;
    firstCard = this;
} else {
    // Second card flipped
    secondCard = this;
    unflipCards(); // Unflip the two cards
}

function unflipCards() {
    lockBoard = true; // Prevent other cards from being flipped
    setTimeout(() => {
        firstCard.classList.add('is-hidden');
        secondCard.classList.add('is-hidden');
        turnEnd();
    }, 500); // Wait 0.5s before flipping back
}

// Reset variables after a turn
function turnEnd() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

if (lockBoard) return;
if (this === firstCard) return; // Prevent double-clicking the same card

// Check if the two flipped cards match
function checkForMatch() {
    const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;
    isMatch ? keepCards() : unflipCards();
}

// Handle matching cards
function keepCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    turnEnd();
}

function updateTimer() {
    timeLeft--;
    timeLeftSpan.textContent = timeLeft;
}

// Game over function
function endGame() {
    clearInterval(timerId);
    timerId = null;
    lockBoard = true;

    // Display result
    alert(`Time's up! You have discovered ${score} pairs.`);
}

let highScore = localStorage.getItem('memoryMatchHighScore') || 0;

highScoreStartSpan.textContent = highScore;

// when game ends
if (score > highScore) {
    highScore = score;
    localStorage.setItem('memoryMatchHighScore', highScore);
}

finalScoreSpan.textContent = score;
highScoreEndSpan.textContent = highScore;

function unflipCards() {

    // add shake at start
    firstCard.classList.add("shake");
    secondCard.classList.add("shake");

    setTimeout(() => {
        firstCard.classList.add("is-hidden");
        secondCard.classList.add("is-hidden");

        // remove shake after hiding
        firstCard.classList.remove("shake");
        secondCard.classList.remove("shake");

        resetBoard();
    }, 800);

}

function keepCards() {

    // 👇 add animation for correct match
    firstCard.classList.add("leap");
    secondCard.classList.add("leap");

    firstCard.classList.add("match");
    secondCard.classList.add("match");

    resetBoard();
}