const flagImg = document.getElementById("flag");
const optionsBox = document.getElementById("options");
const message = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progress");
const scoreText = document.getElementById("score");
const streakText = document.getElementById("streak");
const endScreen = document.getElementById("endScreen");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

const modeButtons = document.querySelectorAll(".mode");
const pools = { countries, subdivisions };

let pool = countries;
let order = [];
let current = 0;
let score = 0;
let streak = 0;

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGame() {
  order = shuffle(pool);
  current = 0;
  score = 0;
  streak = 0;
  endScreen.hidden = true;
  flagImg.parentElement.hidden = false;
  optionsBox.hidden = false;
  showQuestion();
}

function showQuestion() {
  const [code, name] = order[current];
  flagImg.src = `https://flagcdn.com/w320/${code}.png`;
  message.textContent = "";
  nextBtn.hidden = true;

  const wrong = shuffle(pool.filter(c => c[1] !== name)).slice(0, 3);
  const choices = shuffle([name, ...wrong.map(c => c[1])]);

  optionsBox.innerHTML = "";
  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.addEventListener("click", () => checkAnswer(btn, name));
    optionsBox.appendChild(btn);
  });

  updateStats();
}

function checkAnswer(clicked, answer) {
  const buttons = optionsBox.querySelectorAll("button");
  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === answer) btn.classList.add("correct");
  });

  if (clicked.textContent === answer) {
    score++;
    streak++;
    message.textContent = "Correct! 🎉";
  } else {
    clicked.classList.add("wrong");
    streak = 0;
    message.textContent = `Wrong – it was ${answer}.`;
  }

  updateStats();
  nextBtn.hidden = false;
}

function updateStats() {
  progressText.textContent = `${current + 1} / ${order.length}`;
  scoreText.textContent = `Score: ${score}`;
  streakText.textContent = `Streak: ${streak}`;
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current < order.length) {
    showQuestion();
  } else {
    flagImg.parentElement.hidden = true;
    optionsBox.hidden = true;
    nextBtn.hidden = true;
    message.textContent = "";
    finalScore.textContent = `You got ${score} out of ${order.length} flags right.`;
    endScreen.hidden = false;
  }
});

restartBtn.addEventListener("click", startGame);

modeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    modeButtons.forEach(b => b.classList.toggle("active", b === btn));
    pool = pools[btn.dataset.mode];
    startGame();
  });
});

startGame();
