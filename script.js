const playerSelection = document.getElementById('playerPick');
const computerChoiceLabel = document.getElementById('computerChoice');
const playerPickEmoji = document.getElementById('playerPickEmoji');
const computerPickEmoji = document.getElementById('computerPickEmoji');
const displayWinner = document.getElementById('displayWinner');
const playerScore = document.querySelector("#playerScore");
const computerScore = document.querySelector("#computerScore")

const modal = document.getElementById("resultModal");
const modalTitle = document.getElementById("modalTitle");
const closeBtn = document.querySelector(".close");
const playAgainBtn = document.getElementById("playAgainBtn");

const WINNING_SCORE = 3;

const rules = {
  Rock: 'Scissors',
  Paper: 'Rock',
  Scissors: 'Paper'
};

const emojiMap = {
  Rock: '🪨',
  Paper: '📜',
  Scissors: '✂️'
};

let playerTotalScore = 0;
let computerTotalScore = 0;

function resetAll() {
  playerTotalScore = 0;
  computerTotalScore = 0;
  playerScore.textContent = 0;
  computerScore.textContent = 0;

  modal.classList.toggle("active");
  playerPickEmoji.textContent = "";
  computerPickEmoji.textContent = "";
  playerSelection.value = "";
  computerChoiceLabel.textContent = "...Choosing...";
};



closeBtn.addEventListener("click", () => {
  modal.classList.toggle("active");
})
playAgainBtn.addEventListener("click", resetAll);

function displayModal(winner) {
  if (winner === "player") {
    modalTitle.textContent = "You Win!";
  } else {
    modalTitle.textContent = "You Lost!";
  }

  modal.classList.toggle("active");
}


function determineFinalWinner(playerTotalScore, computerTotalScore) {
  if (playerTotalScore === WINNING_SCORE) {
    displayModal("player")
  } else if (computerTotalScore === WINNING_SCORE) {
    displayModal("computer")
  };
}

function countTotalScore(roundResult) {
  if (roundResult === "Player wins!") {
    playerTotalScore += 1
    playerScore.textContent = playerTotalScore;
  } else if (roundResult === "Computer wins!") {
    computerTotalScore += 1
    computerScore.textContent = computerTotalScore;
  }
  determineFinalWinner(playerTotalScore, computerTotalScore)
}

function determineRoundWinner(player, computer) {
  if (player === computer) return "Draw";
  return rules[player] === computer ? "Player wins!" : "Computer wins!";
};

playerSelection.addEventListener('change', function() {
  const choices = ['Rock', 'Paper', 'Scissors'];
  const playerChoice = playerSelection.value.charAt(0).toUpperCase() + playerSelection.value.slice(1); // normalize 
  if (!choices.includes(playerChoice)) return

  const computerChoice = choices[Math.floor(Math.random() * 3)];
  const result = determineRoundWinner(playerChoice, computerChoice);
  countTotalScore(result);

  computerChoiceLabel.textContent = `${emojiMap[computerChoice]} ${computerChoice}`;
  playerPickEmoji.textContent = emojiMap[playerChoice];
  computerPickEmoji.textContent = emojiMap[computerChoice];
  displayWinner.textContent = result; 

});