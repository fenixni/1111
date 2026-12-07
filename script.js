// ---------- Плавающие сердечки ----------
const heartsContainer = document.getElementById('hearts');
const heartSymbols = ['❤️', '💕', '💖', '💗', '💓'];

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart-float';
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (16 + Math.random() * 24) + 'px';
  heart.style.animationDuration = (6 + Math.random() * 6) + 's';
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}
setInterval(createHeart, 450);

// ---------- Логика экранов ----------
const screenQuestion = document.getElementById('screen-question');
const screenResult = document.getElementById('screen-result');
const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');
const hint = document.getElementById('hint');
const music = document.getElementById('music');
const replayBtn = document.getElementById('replayBtn');

const EXPECTED_ANSWER = 'романтика';

window.addEventListener('load', () => {
  music.play().catch(() => {});
});

let musicStarted = false;
document.addEventListener('click', () => {
  if (!musicStarted) {
    music.play().catch(() => {});
    musicStarted = true;
  }
}, { once: true });

function showResult() {
  screenQuestion.classList.remove('active');
  screenResult.classList.add('active');
  music.play().catch(() => {});
  for (let i = 0; i < 20; i++) {
    setTimeout(createHeart, i * 60);
  }
}

submitBtn.addEventListener('click', () => {
  const answer = answerInput.value.trim().toLowerCase();

  if (!answer) {
    hint.textContent = 'Напиши хоть что-нибудь 🙈';
    return;
  }

  if (answer !== EXPECTED_ANSWER.toLowerCase()) {
    hint.textContent = 'Неа 😏 Подсказка: это слово начинается на "Р"...';
    return;
  }

  hint.textContent = '';
  showResult();
});

answerInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') submitBtn.click();
});

replayBtn.addEventListener('click', () => {
  screenResult.classList.remove('active');
  screenQuestion.classList.add('active');
  answerInput.value = '';
  hint.textContent = '';
});

// ---------- Счётчик дней вместе ----------
function updateDaysCounter() {
  // Дата начала отношений: 13 октября 2026
  // Внимание: месяцы в JS считаются с нуля (9 = октябрь)
  const startDate = new Date(2026, 9, 13); 
  
  const today = new Date();
  
  // Очищаем время у обеих дат, чтобы считались именно целые дни
  const start = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const current = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  
  // Разница в миллисекундах переводится в дни
  const diffTime = current - start;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  // Записываем результат в HTML
  const counterElement = document.getElementById('daysCount');
  if (counterElement) {
    counterElement.textContent = diffDays;
  }
}

// Запускаем счетчик при загрузке страницы
updateDaysCounter();