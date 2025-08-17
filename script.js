const playerSelection = document.getElementById('playerPick');
const computerChoiceLabel = document.getElementById('computerChoice');
const playerPickEmoji = document.getElementById('playerPickEmoji');
const computerPickEmoji = document.getElementById('computerPickEmoji');
const displayWinner = document.getElementById('displayWinner');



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

function determineWinner(player, computer) {
  if (player === computer) return "Draw";
  return rules[player] === computer ? "Player wins!" : "Computer wins!";
}

playerSelection.addEventListener('change', function() {
  const playerChoice = playerSelection.value.charAt(0).toUpperCase() + playerSelection.value.slice(1); // normalize

  const choices = ['Rock', 'Paper', 'Scissors'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  const result = determineWinner(playerChoice, computerChoice);

  computerChoiceLabel.textContent = `${emojiMap[computerChoice]} ${computerChoice}`;
  playerPickEmoji.textContent = emojiMap[playerChoice];
  computerPickEmoji.textContent = emojiMap[computerChoice];
  displayWinner.textContent = result; 

});
