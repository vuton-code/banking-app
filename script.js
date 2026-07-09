let players = [];

const startingBalance = 1500;

const playerNameInput = document.getElementById("playerNameInput");
const addPlayerBtn = document.getElementById("addPlayerBtn");
const playersContainer = document.getElementById("playersContainer");

const fromPlayer = document.getElementById("fromPlayer");
const toPlayer = document.getElementById("toPlayer");
const transactionAmount = document.getElementById("transactionAmount");
const transferBtn = document.getElementById("transferBtn");

const historyTableBody = document.getElementById("historyTableBody");

// Dice elements
const rollDiceBtn = document.getElementById("rollDiceBtn");
const dice1Value = document.getElementById("dice1Value");
const dice2Value = document.getElementById("dice2Value");
const diceTotal = document.getElementById("diceTotal");
const dice1Face = document.getElementById("dice1Face");
const dice2Face = document.getElementById("dice2Face");

// Reset button
const resetBtn = document.getElementById("resetBtn");

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

// Add player
function addPlayer() {
  const name = playerNameInput.value.trim();

  if (name === "") {
    alert("Please enter a player name.");
    return;
  }

  players.push({
    name: name,
    balance: startingBalance,
  });

  playerNameInput.value = "";

  renderPlayers();
  updatePlayerDropdowns();
}

// Show all players
function renderPlayers() {
  playersContainer.innerHTML = "";

  players.forEach((player, index) => {
    const playerCard = document.createElement("div");
    playerCard.classList.add("player-card");

    playerCard.innerHTML = `
      <h3>${player.name}</h3>
      <p>$${player.balance}</p>

      <div class="player-actions">
        <button class="quick-btn positive" onclick="quickTransaction(${index}, 200)">+$200</button>
        <button class="quick-btn positive" onclick="quickTransaction(${index}, 100)">+$100</button>
        <button class="quick-btn negative" onclick="quickTransaction(${index}, -100)">-$100</button>
        <button class="quick-btn negative" onclick="quickTransaction(${index}, -200)">-$200</button>
      </div>
    `;

    playersContainer.appendChild(playerCard);
  });
}

// Update dropdown list for bank action
function updatePlayerDropdowns() {
  fromPlayer.innerHTML = `<option value="bank">Bank</option>`;
  toPlayer.innerHTML = `<option value="bank">Bank</option>`;

  players.forEach((player, index) => {
    const fromOption = document.createElement("option");
    fromOption.value = index;
    fromOption.textContent = player.name;
    fromPlayer.appendChild(fromOption);

    const toOption = document.createElement("option");
    toOption.value = index;
    toOption.textContent = player.name;
    toPlayer.appendChild(toOption);
  });
}

// Transfer money
function transferMoney() {
  const from = fromPlayer.value;
  const to = toPlayer.value;
  const amount = Number(transactionAmount.value);

  if (amount <= 0 || isNaN(amount)) {
    alert("Please enter a valid amount.");
    return;
  }

  if (from === to) {
    alert("Please choose different From and To options.");
    return;
  }

  let fromName = from === "bank" ? "Bank" : players[from].name;
  let toName = to === "bank" ? "Bank" : players[to].name;
  let endingBalance = "";

  // Subtract money from sender if sender is a player
  if (from !== "bank") {
    players[from].balance -= amount;
  }

  // Add money to receiver if receiver is a player
  if (to !== "bank") {
    players[to].balance += amount;
  }

  // Show the player's ending balance
  // If money goes to a player, show receiver's ending balance
  // If money goes to the bank, show sender player's ending balance
  if (to !== "bank") {
    endingBalance = "$" + players[to].balance;
  } else if (from !== "bank") {
    endingBalance = "$" + players[from].balance;
  } else {
    endingBalance = "Bank";
  }

  addHistory("Bank Action", fromName, toName, endingBalance);

  transactionAmount.value = "";

  renderPlayers();
  updatePlayerDropdowns();
}

// Quick transaction buttons on player card
function quickTransaction(playerIndex, amount) {
  players[playerIndex].balance += amount;

  const player = players[playerIndex];

  let fromName;
  let toName;

  if (amount > 0) {
    fromName = "Bank";
    toName = player.name;
  } else {
    fromName = player.name;
    toName = "Bank";
  }

  addHistory(
    "Quick Transaction",
    fromName,
    toName,
    "$" + player.balance
  );

  renderPlayers();
  updatePlayerDropdowns();
}

// Add history row
function addHistory(type, from, to, endingBalance) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${type}</td>
    <td>${from}</td>
    <td>${to}</td>
    <td>${endingBalance}</td>
  `;

  historyTableBody.appendChild(row);
}

// Roll two dice
function rollDice() {
  const dice1 = Math.floor(Math.random() * 6) + 1;
  const dice2 = Math.floor(Math.random() * 6) + 1;

  dice1Value.textContent = dice1;
  dice2Value.textContent = dice2;
  diceTotal.textContent = dice1 + dice2;

  dice1Face.textContent = diceFaces[dice1 - 1];
  dice2Face.textContent = diceFaces[dice2 - 1];
}

// Reset game
function resetGame() {
  const confirmReset = confirm("Are you sure you want to reset the game?");

  if (!confirmReset) {
    return;
  }

  players = [];

  playerNameInput.value = "";
  transactionAmount.value = "";

  historyTableBody.innerHTML = "";

  dice1Value.textContent = "-";
  dice2Value.textContent = "-";
  diceTotal.textContent = "-";
  dice1Face.textContent = "🎲";
  dice2Face.textContent = "🎲";

  renderPlayers();
  updatePlayerDropdowns();
}

// Event listeners
addPlayerBtn.addEventListener("click", addPlayer);

playerNameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addPlayer();
  }
});

transferBtn.addEventListener("click", transferMoney);

rollDiceBtn.addEventListener("click", rollDice);

resetBtn.addEventListener("click", resetGame);