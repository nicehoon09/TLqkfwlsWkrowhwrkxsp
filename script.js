const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const tapArea = document.getElementById('tapArea');
const countdownEl = document.getElementById('countdown');
const statusEl = document.getElementById('status');
const tapCountEl = document.getElementById('tapCount');
const resultEl = document.getElementById('result');

let taps = 0;
let countdownTimer;
let gameTimer;
let gameRunning = false;

function startGame() {
  taps = 0;
  tapCountEl.textContent = taps;
  resultEl.textContent = '';
  statusEl.textContent = '카운트다운 시작!';
  let countdown = 3;
  countdownEl.textContent = countdown;

  // 3초 카운트다운
  countdownTimer = setInterval(() => {
    countdown -= 1;
    if (countdown > 0) {
      countdownEl.textContent = countdown;
    } else {
      clearInterval(countdownTimer);
      beginTapping();
    }
  }, 1000);
}

function beginTapping() {
  gameRunning = true;
  statusEl.textContent = '지금 눌러보세요!';
  let timeLeft = 5;
  countdownEl.textContent = timeLeft.toFixed(1);

  gameTimer = setInterval(() => {
    timeLeft -= 0.1;
    countdownEl.textContent = timeLeft.toFixed(1);
    if (timeLeft <= 0) {
      endGame();
    }
  }, 100);
}

function endGame() {
  gameRunning = false;
  clearInterval(gameTimer);
  countdownEl.textContent = '0';
  statusEl.textContent = '게임 종료!';
  resultEl.textContent = `총 탭 수: ${taps}`;
}

function registerTap() {
  if (!gameRunning) return;
  taps += 1;
  tapCountEl.textContent = taps;
}

// 이벤트 연결
startBtn.addEventListener('click', startGame);
resetBtn.addEventListener('click', () => {
  clearInterval(countdownTimer);
  clearInterval(gameTimer);
  taps = 0;
  gameRunning = false;
  tapCountEl.textContent = taps;
  countdownEl.textContent = '3';
  statusEl.textContent = '준비하세요';
  resultEl.textContent = '';
});
tapArea.addEventListener('click', registerTap);
