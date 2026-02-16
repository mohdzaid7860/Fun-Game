const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const timeEl = document.getElementById("time");

const symbols = ["🍎","🍌","🍇","🍓","🍒","🥝","🍍","🍉"];
let cards = [...symbols, ...symbols];

let firstCard = null;
let secondCard = null;
let moves = 0;
let time = 0;
let timer;

function startTimer() {
  timer = setInterval(() => {
    time++;
    timeEl.textContent = time;
  }, 1000);
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  board.innerHTML = "";
  shuffle(cards);
  moves = 0;
  time = 0;
  movesEl.textContent = 0;
  timeEl.textContent = 0;
  clearInterval(timer);
  startTimer();

  cards.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.textContent = symbol;
    card.style.color = "transparent";

    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (card.classList.contains("open") || card.classList.contains("matched")) return;

  card.classList.add("open");
  card.style.color = "#000";

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves++;
  movesEl.textContent = moves;

  checkMatch();
}

function checkMatch() {
  if (firstCard.textContent === secondCard.textContent) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    resetCards();

    if (document.querySelectorAll(".matched").length === cards.length) {
      clearInterval(timer);
      setTimeout(() => alert(`🎉 You won in ${moves} moves & ${time} seconds!`), 300);
    }
  } else {
    setTimeout(() => {
      firstCard.classList.remove("open");
      secondCard.classList.remove("open");
      firstCard.style.color = "transparent";
      secondCard.style.color = "transparent";
      resetCards();
    }, 800);
  }
}

function resetCards() {
  firstCard = null;
  secondCard = null;
}

function restartGame() {
  createBoard();
}

createBoard();