// ---------- Прогресс: какие слова человек уже знает (хранится в браузере) ----------

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("progress")) || {};
  } catch (error) {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem("progress", JSON.stringify(progress));
  } catch (error) {
    // Браузер запретил сохранять (например, режим инкогнито) — просто работаем без сохранения
  }
}

function countKnown(category) {
  const knownWords = progress[category.id] || [];
  return category.words.filter((word) => knownWords.includes(word.english)).length;
}

function markWord(category, word, isKnown) {
  const knownWords = progress[category.id] || [];
  const alreadyKnown = knownWords.includes(word.english);
  if (isKnown && !alreadyKnown) knownWords.push(word.english);
  if (!isKnown && alreadyKnown) knownWords.splice(knownWords.indexOf(word.english), 1);
  progress[category.id] = knownWords;
  saveProgress();
}

let progress = loadProgress();
let selectedLevel = localStorage.getItem("level") || "A1";

// ---------- Состояние текущего урока ----------

let currentCategory = null;
let cards = [];          // слова, которые показываем в этом круге
let cardIndex = 0;
let knownCount = 0;
let unknownWords = [];

// ---------- Короткие ссылки на элементы страницы ----------

const homeScreen = document.getElementById("home-screen");
const cardScreen = document.getElementById("card-screen");
const resultScreen = document.getElementById("result-screen");
const cardElement = document.getElementById("card");
const answerButtons = document.getElementById("answer-buttons");
const speakButton = document.getElementById("speak-button");

function showScreen(screen) {
  homeScreen.hidden = screen !== homeScreen;
  cardScreen.hidden = screen !== cardScreen;
  resultScreen.hidden = screen !== resultScreen;
  window.scrollTo(0, 0);
}

// ---------- Главная ----------

function renderHome() {
  document.querySelectorAll(".level-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.level === selectedLevel);
  });

  const list = document.getElementById("category-list");
  list.innerHTML = "";

  CATEGORIES.filter((category) => category.level === selectedLevel).forEach((category) => {
    const known = countKnown(category);
    const total = category.words.length;
    const tile = document.createElement("a");
    tile.className = "category-tile" + (known === total ? " done" : "");
    tile.href = "#" + category.id;
    tile.innerHTML = `
      <span class="tile-emoji">${category.emoji}</span>
      <span class="tile-name">${category.name}</span>
      <span class="tile-progress">${known === total ? "✓ " : ""}${known} / ${total}</span>
    `;
    list.appendChild(tile);
  });

  showScreen(homeScreen);
}

document.querySelectorAll(".level-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    selectedLevel = tab.dataset.level;
    localStorage.setItem("level", selectedLevel);
    renderHome();
  });
});

// ---------- Карточки ----------

function startLesson(category, words) {
  currentCategory = category;
  cards = words;
  cardIndex = 0;
  knownCount = 0;
  unknownWords = [];
  showCard();
  showScreen(cardScreen);
}

function showCard() {
  const word = cards[cardIndex];
  cardElement.classList.remove("flipped");
  answerButtons.hidden = true;

  document.getElementById("card-english").textContent = word.english;
  document.getElementById("card-kyrgyz").textContent = word.translation_ky;
  document.getElementById("card-english-small").textContent = word.english;
  document.getElementById("card-example").textContent = word.example || "";
  document.getElementById("card-counter").textContent = `${cardIndex + 1} / ${cards.length}`;
  document.getElementById("progress-fill").style.width = (cardIndex / cards.length) * 100 + "%";
}

function flipCard() {
  cardElement.classList.toggle("flipped");
  answerButtons.hidden = false;
}

function answer(isKnown) {
  const word = cards[cardIndex];
  markWord(currentCategory, word, isKnown);
  if (isKnown) knownCount++;
  else unknownWords.push(word);

  cardIndex++;
  if (cardIndex < cards.length) showCard();
  else showResult();
}

cardElement.addEventListener("click", flipCard);
document.getElementById("know-button").addEventListener("click", () => answer(true));
document.getElementById("dont-know-button").addEventListener("click", () => answer(false));
document.getElementById("back-button").addEventListener("click", () => (location.hash = ""));

// ---------- Озвучка (встроенный голос браузера) ----------

function speak(text) {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.8; // чуть медленнее, чтобы было понятнее новичкам
  window.speechSynthesis.speak(utterance);
}

if ("speechSynthesis" in window) {
  speakButton.addEventListener("click", () => speak(cards[cardIndex].english));
} else {
  speakButton.hidden = true; // в этом браузере нет голоса — кнопку не показываем
}

// ---------- Итог ----------

function showResult() {
  document.getElementById("result-text").textContent =
    `${cards.length} сөздүн ${knownCount} сөзүн билесиз`;
  document.getElementById("repeat-unknown-button").hidden = unknownWords.length === 0;
  showScreen(resultScreen);
}

document.getElementById("repeat-unknown-button").addEventListener("click", () => {
  startLesson(currentCategory, unknownWords);
});
document.getElementById("repeat-all-button").addEventListener("click", () => {
  startLesson(currentCategory, currentCategory.words);
});
document.getElementById("home-button").addEventListener("click", () => (location.hash = ""));

// ---------- Отзыв: кнопки строятся из FEEDBACK в words.js ----------

function feedbackHtml() {
  const message = encodeURIComponent("Салам! Англис тили сайты боюнча пикирим: ");
  const links = [];
  if (FEEDBACK.googleFormUrl) {
    links.push(`<a class="feedback-button form" href="${FEEDBACK.googleFormUrl}" target="_blank">📝 Суроолорго жооп берүү</a>`);
  }
  if (FEEDBACK.whatsappNumber) {
    links.push(`<a class="feedback-button whatsapp" href="https://wa.me/${FEEDBACK.whatsappNumber}?text=${message}" target="_blank">💬 WhatsApp</a>`);
  }
  if (FEEDBACK.telegramUsername) {
    links.push(`<a class="feedback-button telegram" href="https://t.me/${FEEDBACK.telegramUsername}" target="_blank">✈️ Telegram</a>`);
  }
  if (FEEDBACK.email) {
    links.push(`<a class="feedback-button email" href="mailto:${FEEDBACK.email}?subject=${message}">✉️ Email</a>`);
  }
  if (links.length === 0) return "";
  return `<div class="feedback"><h3>Пикириңизди жазыңыз 🙏</h3>${links.join("")}</div>`;
}

document.getElementById("home-feedback").innerHTML = feedbackHtml();
document.getElementById("result-feedback").innerHTML = feedbackHtml();

// ---------- Навигация: адрес #a1-family открывает карточки ----------
// Так кнопка «назад» на телефоне возвращает на главную, а не закрывает сайт.

function route() {
  const category = CATEGORIES.find((item) => "#" + item.id === location.hash);
  if (category) {
    selectedLevel = category.level;
    startLesson(category, category.words);
  } else {
    renderHome();
  }
}

window.addEventListener("hashchange", route);
route();
