let players = JSON.parse(localStorage.getItem("bankingAppPlayers")) || [];

function saveGame() {
  localStorage.setItem("bankingAppPlayers", JSON.stringify(players));
}

function addPlayer() {
  const input = document.getElementById("playerNameInput");
  const name = input.value.trim();

  if (name === "") {
    alert("Please enter a player name.");
    return;
  }

  const newPlayer = {
    id: Date.now(),
    name: name,
    money: 1500
  };

  players.push(newPlayer);
  input.value = "";
  saveGame();
  renderApp();
}

function changeMoney(playerId, amount) {
  players = players.map(player => {
    if (player.id === playerId) {
      return {
        ...player,
        money: player.money + amount
      };
    }

    return player;
  });

  saveGame();
  renderApp();
}

function makeTransfer() {
  const fromValue = document.getElementById("fromPlayerSelect").value;
  const toValue = document.getElementById("toPlayerSelect").value;
  const amount = Number(document.getElementById("transferAmountInput").value);

  if (amount <= 0 || isNaN(amount)) {
    alert("Please enter a valid amount.");
    return;
  }

  if (fromValue === toValue) {
    alert("From and To cannot be the same.");
    return;
  }

  if (fromValue === "bank" && toValue === "bank") {
    alert("Bank cannot transfer to itself.");
    return;
  }

  players = players.map(player => {
    let newMoney = player.money;

    if (String(player.id) === fromValue) {
      newMoney -= amount;
    }

    if (String(player.id) === toValue) {
      newMoney += amount;
    }

    return {
      ...player,
      money: newMoney
    };
  });

  document.getElementById("transferAmountInput").value = "";

  saveGame();
  renderApp();
}

function removePlayer(playerId) {
  const confirmRemove = confirm("Remove this player?");

  if (!confirmRemove) {
    return;
  }

  players = players.filter(player => player.id !== playerId);
  saveGame();
  renderApp();
}

function resetGame() {
  const confirmReset = confirm("Are you sure you want to reset the game?");

  if (!confirmReset) {
    return;
  }

  players = [];
  saveGame();
  renderApp();
}

function renderPlayers() {
  const playersList = document.getElementById("playersList");

  if (players.length === 0) {
    playersList.innerHTML = "<p>No players yet. Add a player to start.</p>";
    return;
  }

  playersList.innerHTML = players.map(player => `
    <div class="player">
      <div class="player-header">
        <div>
          <h3>${player.name}</h3>
          <div class="money">$${player.money.toLocaleString()}</div>
        </div>
        <button class="remove" onclick="removePlayer(${player.id})">Remove</button>
      </div>

      <div class="actions">
        <button onclick="changeMoney(${player.id}, 200)">+$200</button>
        <button onclick="changeMoney(${player.id}, 100)">+$100</button>
        <button class="negative" onclick="changeMoney(${player.id}, -100)">-$100</button>
        <button class="negative" onclick="changeMoney(${player.id}, -200)">-$200</button>
      </div>
    </div>
  `).join("");
}

function renderSelects() {
  const fromSelect = document.getElementById("fromPlayerSelect");
  const toSelect = document.getElementById("toPlayerSelect");

  const bankOption = `<option value="bank">Bank</option>`;

  const playerOptions = players.map(player => `
    <option value="${player.id}">${player.name}</option>
  `).join("");

  fromSelect.innerHTML = bankOption + playerOptions;
  toSelect.innerHTML = bankOption + playerOptions;
}

function renderApp() {
  renderPlayers();
  renderSelects();
}

renderApp();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => {
      console.log("Service Worker registered");
    })
    .catch(error => {
      console.log("Service Worker registration failed:", error);
    });
}