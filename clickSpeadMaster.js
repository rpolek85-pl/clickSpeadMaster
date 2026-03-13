let numberRounds;
let roundNumber;
let scoreboard;
let numbersWrongClick;
let startTime;
let squares = document.querySelectorAll(".square");
let bestTimeCorrectClick = Infinity;

function start() {
    const button = document.getElementById("mainButton");
    button.textContent = "STOP";
    button.onclick = stop;

    numberRounds = document.getElementById("numberRounds").value;
    roundNumber = 0;

    scoreboard = [];
    clearBoard();

        document.getElementById("scoreboard").innerHTML = "";
        document.getElementById("statisticsTable").innerHTML = "";
        document.getElementById("scoreboardTitle").style.display = "none";
        document.getElementById("statisticsTableTitle").style.display = "none";

    play();
}

function stop() {
    const button = document.getElementById("mainButton");
    button.textContent = "START";
    button.onclick = start;

    clearTimeout(timeoutId);
    clearBoard();

    renderScoreboard();
    renderStatisticsTable();
    printBestTimeCorrectClick();
}

function play() {
    roundNumber++;
    if (roundNumber <= numberRounds) {
        numbersWrongClick = 0;
        randomTimeOut(activateRandomSquare, 1000, 5000);
    } else {
        stop();
    }
}

function randomTimeOut(callback, min, max) {
    const randomTimeOut = Math.random() * (max - min) + min;
    timeoutId = setTimeout(callback, randomTimeOut);
}

function activateRandomSquare() {
    squares.forEach(s => {
        s.classList.remove("correct", "wrong");
        s.onclick = wrongClick;
    });

    const index = Math.floor(Math.random() * squares.length);
    const correctSquare = squares[index];

    correctSquare.classList.add("correct");
    correctSquare.onclick = correctClick;

    startTime = performance.now();
}

function correctClick() {
    this.classList.remove("correct");

    const clickTime = performance.now();
    const timeCorrectClick = ((performance.now() - startTime) / 1000).toFixed(4);

    scoreboard.push({ timeCorrectClick: timeCorrectClick, numbersWrongClick: numbersWrongClick });

    if(numbersWrongClick == 0){
        periodBestTimeCorrectClick(timeCorrectClick);
    }

    play();
}

function wrongClick() {
    numbersWrongClick++;

    const el = this;
    el.classList.add("wrong");

    setTimeout(() => {
        el.classList.remove("wrong");
    }, 1000);


}

function clearBoard() {
    const squares = document.querySelectorAll(".square");

    squares.forEach(s => {
        s.classList.remove("correct", "wrong");
        s.style.backgroundColor = "";
        s.onclick = wrongClick;
    });
}

function renderScoreboard() {
  if (scoreboard.length === 0) {return;}

  document.getElementById("scoreboardTitle").style.display = "block";

  const scoreboardDiv = document.getElementById("scoreboard");
  scoreboardDiv.innerHTML = "";

  const scoreboardTable = document.createElement("table");
  const scoreboardHeader = document.createElement("tr");
  scoreboardHeader.innerHTML = "<th>Czas</th><th>Błędy</th>";
  scoreboardTable.appendChild(scoreboardHeader);

  scoreboard.forEach(row => {
    const tr = document.createElement("tr");

    const tdTime = document.createElement("td");
    tdTime.textContent = row.timeCorrectClick.toString() + "s";

    const tdWrong = document.createElement("td");
    tdWrong.textContent = row.numbersWrongClick;

    tr.appendChild(tdTime);
    tr.appendChild(tdWrong);

    scoreboardTable.appendChild(tr);
  });

  scoreboardDiv.appendChild(scoreboardTable);
}


function renderStatisticsTable() {
  if (scoreboard.length === 0) {return;}

  document.getElementById("statisticsTableTitle").style.display = "block";

  const times = scoreboard.map(row => Number(row.timeCorrectClick));

  const min = Math.min(...times);
  const max = Math.max(...times);
  const avg = times.reduce((time1, time2) => time1 + time2, 0) / scoreboard.length;

  const stats = [
    { label: "Min reakcja", value: min.toFixed(4) },
    { label: "Max reakcja", value: max.toFixed(4) },
    { label: "Śr. reakcja", value: avg.toFixed(4) }
  ];

  const statisticsTableDiv = document.getElementById("statisticsTable");
  statisticsTableDiv.innerHTML = "";

  const statisticsTable = document.createElement("table");
  const statisticsTableHeader = document.createElement("tr");
  statisticsTableHeader.innerHTML = "<th>Stats</th><th>Wartość</th>";
  statisticsTable.appendChild(statisticsTableHeader);

  stats.forEach(s => {
    const tr = document.createElement("tr");

    const tdLabel = document.createElement("td");
    tdLabel.textContent = s.label;

    const tdValue = document.createElement("td");
    tdValue.textContent = s.value;

    tr.appendChild(tdLabel);
    tr.appendChild(tdValue);

    statisticsTable.appendChild(tr);
  });

  statisticsTableDiv.appendChild(statisticsTable);
}

function periodBestTimeCorrectClick(timeCorrectClick) {
    if (timeCorrectClick < bestTimeCorrectClick) {
        bestTimeCorrectClick = timeCorrectClick;
    }
}

function printBestTimeCorrectClick() {
    if(bestTimeCorrectClick != Infinity){
        const bestTimeSpan = document.querySelector("#bestTime");
        bestTimeSpan.textContent = bestTimeCorrectClick + "s";
    }

}