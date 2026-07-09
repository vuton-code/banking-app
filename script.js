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

function bankPay() {
  const playerId = Number(document.getElementById("bankPlayerSelect").value);
  const amount = Number(document.getElementById("bankAmountInput").value);

  if (!playerId || amount <= 0) {
    alert("Choose a player and enter a valid amount.");
    return;
  }

  changeMoney(playerId, amount);
  document.getElementById("bankAmountInput").value = "";
}

function bankCharge() {
  const playerId = Number(document.getElementById("bankPlayerSelect").value);
  const amount = Number(document.getElementById("bankAmountInput").value);

  if (!playerId || amount <= 0) {
    alert("Choose a player and enter a valid amount.");
    return;
  }

  changeMoney(playerId, -amount);
  document.getElementById("bankAmountInput").value = "";
}

function transferMoney() {
  const fromId = Number(document.getElementById("fromPlayerSelect").value);
  const toId = Number(document.getElementById("toPlayerSelect").value);
  const amount = Number(document.getElementById("transferAmountInput").value);

  if (!fromId || !toId || amount <= 0) {
    alert("Choose players and enter a valid amount.");
    return;
  }

  if (fromId === toId) {
    alert("A player cannot pay themselves.");
    return;
  }

  changeMoney(fromId, -amount);
  changeMoney(toId, amount);

  document.getElementById("transferAmountInput").value = "";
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
          <div class="money">$${player.money}</div>
        </div>
        <button class="remove" onclick="removePlayer(${player.id})">Remove</button>
      </div>

      <div class="actions">
        <button onclick="changeMoney(${player.id}, 200)">+$200</button>
        <button onclick="changeMoney(${player.id}, 100)">+$100</button>
        <button onclick="changeMoney(${player.id}, 50)">+$50</button>
        <button class="orange" onclick="changeMoney(${player.id}, -50)">-$50</button>
        <button class="orange" onclick="changeMoney(${player.id}, -100)">-$100</button>
      </div>
    </div>
  `).join("");
}

function renderSelects() {
  const bankSelect = document.getElementById("bankPlayerSelect");
  const fromSelect = document.getElementById("fromPlayerSelect");
  const toSelect = document.getElementById("toPlayerSelect");

  const options = players.map(player => `
    <option value="${player.id}">${player.name}</option>
  `).join("");

  bankSelect.innerHTML = `<option value="">Choose player</option>` + options;
  fromSelect.innerHTML = `<option value="">From player</option>` + options;
  toSelect.innerHTML = `<option value="">To player</option>` + options;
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