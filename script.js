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

// History toggle elements
const toggleHistoryBtn = document.getElementById("toggleHistoryBtn");
const historyContent = document.getElementById("historyContent");

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

// Toggle history visibility
function toggleHistory() {
  historyContent.classList.toggle("hidden");

  if (historyContent.classList.contains("hidden")) {
    toggleHistoryBtn.textContent = "Show History";
  } else {
    toggleHistoryBtn.textContent = "Hide History";
  }
}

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

  const fromName = from === "bank" ? "Bank" : players[from].name;
  const toName = to === "bank" ? "Bank" : players[to].name;
  let endingBalance = "";

  if (from !== "bank") {
    players[from].balance -= amount;
  }

  if (to !== "bank") {
    players[to].balance += amount;
  }

  // If receiver is a player, show receiver balance.
  // If receiver is Bank, show sender player's balance.
  if (to !== "bank") {
    endingBalance = "$" + players[to].balance;
  } else if (from !== "bank") {
    endingBalance = "$" + players[from].balance;
  } else {
    endingBalance = "Bank";
  }

  addHistory("Bank Action", fromName, toName, amount, endingBalance);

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
    Math.abs(amount),
    "$" + player.balance
  );

  renderPlayers();
  updatePlayerDropdowns();
}

// Add history row
function addHistory(type, from, to, amount, endingBalance) {
  const row = document.createElement("tr");
  const timeStamp = new Date().toLocaleString();

  row.innerHTML = `
    <td>${timeStamp}</td>
    <td>${type}</td>
    <td>${from}</td>
    <td>${to}</td>
    <td>${amount}</td>
    <td>${endingBalance}</td>
  `;

  historyTableBody.prepend(row);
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

  // Make sure input boxes are still usable
  playerNameInput.disabled = false;
  transactionAmount.disabled = false;
  playerNameInput.readOnly = false;
  transactionAmount.readOnly = false;

  historyTableBody.innerHTML = "";

  dice1Value.textContent = "-";
  dice2Value.textContent = "-";
  diceTotal.textContent = "-";
  dice1Face.textContent = "🎲";
  dice2Face.textContent = "🎲";

  // Hide history again after reset
  historyContent.classList.add("hidden");
  toggleHistoryBtn.textContent = "Show History";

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

transactionAmount.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    transferMoney();
  }
});

rollDiceBtn.addEventListener("click", rollDice);

resetBtn.addEventListener("click", resetGame);

toggleHistoryBtn.addEventListener("click", toggleHistory);
