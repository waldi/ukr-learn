/**
 * UKRAINIAN CYRILLIC READER - Main App Logic
 * Supports: Flashcard Mode, Speed Reading Mode, Typing Mode
 */

// ========================================
// STATE MANAGEMENT
// ========================================

const STATE = {
  mode: "flashcard",
  data: [],
  currentIndex: 0,
  isShuffled: false,
  audioEnabled: true,
  currentAudio: null,
  audioAvailability: {},
  audioRequestId: 0,
  lastPlayedWord: null,

  // Flashcard state
  flashcard: {
    flipped: false,
    correct: 0,
    incorrect: 0,
  },

  // Speed reading state
  speed: {
    isRunning: false,
    speed: "medium",
    batchSize: 10,
    currentBatch: [],
    results: [],
  },

  // Typing state
  typing: {
    correct: 0,
    incorrect: 0,
    answered: false,
  },
};

// ========================================
// DOM ELEMENTS
// ========================================

const DOM = {
  // Mode buttons
  btnFlashcard: document.getElementById("btn-flashcard"),
  btnSpeed: document.getElementById("btn-speed"),
  btnTyping: document.getElementById("btn-typing"),

  // Flashcard elements
  cardWord: document.getElementById("card-word"),
  flashcard: document.getElementById("flashcard"),
  flashcardDetails: document.getElementById("flashcard-details"),
  detailTransliteration: document.getElementById("detail-transliteration"),
  detailMeaning: document.getElementById("detail-meaning"),
  fcAgain: document.getElementById("fc-again"),
  fcGood: document.getElementById("fc-good"),
  fcCurrent: document.getElementById("fc-current"),
  fcTotal: document.getElementById("fc-total"),
  fcProgressFill: document.getElementById("fc-progress-fill"),
  fcCorrect: document.getElementById("fc-correct"),
  fcIncorrect: document.getElementById("fc-incorrect"),
  shuffleToggle: document.getElementById("shuffle-toggle"),
  audioToggle: document.getElementById("audio-toggle"),
  replayAudioButtons: document.querySelectorAll("[data-replay-audio]"),

  // Speed reading elements
  speedWord: document.getElementById("speed-word"),
  speedCounter: document.getElementById("speed-counter"),
  speedStart: document.getElementById("speed-start"),
  speedStop: document.getElementById("speed-stop"),
  speedResults: document.getElementById("speed-results"),
  speedResultsList: document.getElementById("speed-results-list"),
  speedSelect: document.getElementById("speed-select"),
  batchSelect: document.getElementById("batch-select"),

  // Typing elements
  typingMeaningText: document.getElementById("typing-meaning-text"),
  typingInput: document.getElementById("typing-input"),
  typingSubmit: document.getElementById("typing-submit"),
  typingFeedback: document.getElementById("typing-feedback"),
  typingFeedbackText: document.getElementById("typing-feedback-text"),
  typingAnswer: document.getElementById("typing-answer"),
  typingAnswerWord: document.getElementById("typing-answer-word"),
  typingNext: document.getElementById("typing-next"),
  tpCurrent: document.getElementById("tp-current"),
  tpTotal: document.getElementById("tp-total"),
  tpProgressFill: document.getElementById("tp-progress-fill"),
  tpCorrect: document.getElementById("tp-correct"),
  tpIncorrect: document.getElementById("tp-incorrect"),

  // Mode sections
  modeFlashcard: document.getElementById("mode-flashcard"),
  modeSpeed: document.getElementById("mode-speed"),
  modeTyping: document.getElementById("mode-typing"),
};

// ========================================
// INITIALIZATION
// ========================================

function init() {
  // Load data
  STATE.data = JSON.parse(JSON.stringify(DATA)); // Deep copy

  // Set total in UI
  DOM.fcTotal.textContent = STATE.data.length;
  DOM.tpTotal.textContent = STATE.data.length;

  // Load saved progress
  loadProgress();

  // Attach event listeners
  attachEventListeners();

  updateReplayAudioButtons();

  // Initialize first mode
  initFlashcard();

  console.log("✅ App initialized with", STATE.data.length, "words");
}

// ========================================
// EVENT LISTENERS
// ========================================

function attachEventListeners() {
  // Mode switching
  DOM.btnFlashcard.addEventListener("click", () => switchMode("flashcard"));
  DOM.btnSpeed.addEventListener("click", () => switchMode("speed"));
  DOM.btnTyping.addEventListener("click", () => switchMode("typing"));

  // Flashcard
  DOM.flashcard.addEventListener("click", toggleFlashcard);
  DOM.fcAgain.addEventListener("click", recordFlashcardAgain);
  DOM.fcGood.addEventListener("click", recordFlashcardGood);
  DOM.shuffleToggle.addEventListener("click", toggleShuffle);
  DOM.audioToggle.addEventListener("click", toggleAudio);
  DOM.replayAudioButtons.forEach((button) => {
    button.addEventListener("click", replayCurrentAudio);
  });

  // Speed reading
  DOM.speedStart.addEventListener("click", startSpeedReading);
  DOM.speedStop.addEventListener("click", stopSpeedReading);
  DOM.speedSelect.addEventListener("change", (e) => {
    STATE.speed.speed = e.target.value;
  });
  DOM.batchSelect.addEventListener("change", (e) => {
    STATE.speed.batchSize = parseInt(e.target.value);
  });

  // Typing
  DOM.typingInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") submitTypingAnswer();
  });
  DOM.typingSubmit.addEventListener("click", submitTypingAnswer);
  DOM.typingNext.addEventListener("click", nextTypingWord);

  // Global keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.target === DOM.typingInput) return; // Don't interfere with typing

    if (e.code === "Space") {
      e.preventDefault();
      if (STATE.mode === "flashcard") toggleFlashcard();
    }
    if (e.code === "Enter") {
      e.preventDefault();
      if (STATE.mode === "flashcard") nextFlashcard();
    }
  });
}

// ========================================
// MODE MANAGEMENT
// ========================================

function switchMode(mode) {
  // Hide all sections
  document
    .querySelectorAll(".mode-section")
    .forEach((s) => s.classList.remove("active"));
  document
    .querySelectorAll(".mode-btn")
    .forEach((b) => b.classList.remove("active"));

  // Show selected mode
  STATE.mode = mode;

  if (mode === "flashcard") {
    DOM.modeFlashcard.classList.add("active");
    DOM.btnFlashcard.classList.add("active");
    initFlashcard();
  } else if (mode === "speed") {
    DOM.modeSpeed.classList.add("active");
    DOM.btnSpeed.classList.add("active");
    initSpeedReading();
  } else if (mode === "typing") {
    DOM.modeTyping.classList.add("active");
    DOM.btnTyping.classList.add("active");
    initTyping();
  }
}

// ========================================
// FLASHCARD MODE
// ========================================

function initFlashcard() {
  STATE.currentIndex = 0;
  STATE.flashcard.flipped = false;
  STATE.flashcard.correct = 0;
  STATE.flashcard.incorrect = 0;

  loadProgress(); // Load saved progress
  updateFlashcard();
}

function updateFlashcard() {
  if (STATE.currentIndex >= STATE.data.length) {
    STATE.currentIndex = 0; // Loop back
  }

  const word = STATE.data[STATE.currentIndex];
  STATE.flashcard.flipped = false;

  // Update card
  DOM.cardWord.textContent = word.word;
  DOM.detailTransliteration.textContent = word.transliteration;
  DOM.detailMeaning.textContent = word.meaning;

  // Hide details
  DOM.flashcardDetails.style.display = "none";

  // Update progress
  DOM.fcCurrent.textContent = STATE.currentIndex + 1;
  updateFlashcardProgress();

  // Play audio
  if (STATE.audioEnabled) {
    playAudio(word);
  }
}

function toggleFlashcard() {
  STATE.flashcard.flipped = !STATE.flashcard.flipped;

  if (STATE.flashcard.flipped) {
    DOM.flashcardDetails.style.display = "flex";
  } else {
    DOM.flashcardDetails.style.display = "none";
  }
}

function recordFlashcardAgain() {
  STATE.flashcard.incorrect++;
  nextFlashcard();
}

function recordFlashcardGood() {
  STATE.flashcard.correct++;
  nextFlashcard();
}

function nextFlashcard() {
  STATE.currentIndex = (STATE.currentIndex + 1) % STATE.data.length;
  updateFlashcard();
  saveProgress();
}

function updateFlashcardProgress() {
  const total = STATE.flashcard.correct + STATE.flashcard.incorrect;
  const percent = total > 0 ? (STATE.flashcard.correct / total) * 100 : 0;

  DOM.fcCorrect.textContent = STATE.flashcard.correct;
  DOM.fcIncorrect.textContent = STATE.flashcard.incorrect;
  DOM.fcProgressFill.style.width =
    (STATE.currentIndex / STATE.data.length) * 100 + "%";
}

function toggleShuffle() {
  STATE.isShuffled = !STATE.isShuffled;

  if (STATE.isShuffled) {
    STATE.data = shuffleArray(STATE.data);
    DOM.shuffleToggle.classList.add("active");
    DOM.shuffleToggle.textContent = "🔀 Shuffled ON";
  } else {
    STATE.data = JSON.parse(JSON.stringify(DATA)); // Restore original
    DOM.shuffleToggle.classList.remove("active");
    DOM.shuffleToggle.textContent = "🔀 Shuffle";
  }

  STATE.currentIndex = 0;
  STATE.flashcard.flipped = false;
  updateFlashcard();
}

// ========================================
// SPEED READING MODE
// ========================================

function initSpeedReading() {
  STATE.speed.isRunning = false;
  STATE.speed.results = [];
  DOM.speedWord.textContent = "Натисніть START";
  DOM.speedResults.style.display = "none";
  DOM.speedStart.style.display = "inline-block";
  DOM.speedStop.style.display = "none";
}

function startSpeedReading() {
  STATE.speed.isRunning = true;
  STATE.speed.results = [];

  // Generate random batch
  const batchSize = parseInt(STATE.speed.batchSize);
  STATE.speed.currentBatch = [];

  for (let i = 0; i < batchSize; i++) {
    const randomIndex = Math.floor(Math.random() * STATE.data.length);
    STATE.speed.currentBatch.push(STATE.data[randomIndex]);
  }

  DOM.speedResults.style.display = "none";
  DOM.speedStart.style.display = "none";
  DOM.speedStop.style.display = "inline-block";

  playSpeedReadingBatch();
}

function playSpeedReadingBatch() {
  let index = 0;
  const speedMs =
    STATE.speed.speed === "fast"
      ? 1000
      : STATE.speed.speed === "slow"
        ? 3000
        : 2000;

  const interval = setInterval(() => {
    if (!STATE.speed.isRunning || index >= STATE.speed.currentBatch.length) {
      clearInterval(interval);
      if (STATE.speed.isRunning) {
        stopSpeedReading();
      }
      return;
    }

    const word = STATE.speed.currentBatch[index];
    DOM.speedWord.textContent = word.word;
    DOM.speedCounter.textContent = `${index + 1} / ${STATE.speed.currentBatch.length}`;

    if (STATE.audioEnabled) {
      playAudio(word);
    }

    index++;
  }, speedMs);
}

function stopSpeedReading() {
  STATE.speed.isRunning = false;
  DOM.speedStart.style.display = "inline-block";
  DOM.speedStop.style.display = "none";

  // Show results
  const resultsHTML = STATE.speed.currentBatch
    .map(
      (word) => `
      <div class="result-item">
        <div class="result-word">${word.word}</div>
        <div class="result-meaning">${word.transliteration}</div>
        <div class="result-meaning">${word.meaning}</div>
      </div>
    `,
    )
    .join("");

  DOM.speedResultsList.innerHTML = resultsHTML;
  DOM.speedResults.style.display = "block";
  DOM.speedWord.textContent = "✓ Сеанс завершено!";
  DOM.speedCounter.textContent = "";
}

// ========================================
// TYPING MODE
// ========================================

function initTyping() {
  STATE.currentIndex = 0;
  STATE.typing.correct = 0;
  STATE.typing.incorrect = 0;
  STATE.typing.answered = false;

  DOM.tpCurrent.textContent = 1;
  DOM.tpCorrect.textContent = 0;
  DOM.tpIncorrect.textContent = 0;

  updateTypingWord();
}

function updateTypingWord() {
  if (STATE.currentIndex >= STATE.data.length) {
    STATE.currentIndex = 0;
  }

  const word = STATE.data[STATE.currentIndex];
  DOM.typingMeaningText.textContent = word.meaning;
  DOM.tpCurrent.textContent = STATE.currentIndex + 1;

  DOM.typingInput.value = "";
  DOM.typingInput.focus();
  DOM.typingFeedback.style.display = "none";
  DOM.typingAnswer.style.display = "none";
  DOM.typingNext.style.display = "none";

  STATE.typing.answered = false;

  updateTypingProgress();

  if (STATE.audioEnabled) {
    playAudio(word);
  }
}

function submitTypingAnswer() {
  if (STATE.typing.answered) return;

  const currentWord = STATE.data[STATE.currentIndex];
  const userInput = DOM.typingInput.value.trim();
  const isCorrect = userInput.toLowerCase() === currentWord.word.toLowerCase();

  STATE.typing.answered = true;

  if (isCorrect) {
    STATE.typing.correct++;
    DOM.typingFeedback.classList.remove("incorrect");
    DOM.typingFeedback.classList.add("correct");
    DOM.typingFeedbackText.textContent = "✓ Правильно!";
  } else {
    STATE.typing.incorrect++;
    DOM.typingFeedback.classList.remove("correct");
    DOM.typingFeedback.classList.add("incorrect");
    DOM.typingFeedbackText.textContent = "✗ Неправильно!";

    DOM.typingAnswer.style.display = "block";
    DOM.typingAnswerWord.textContent = currentWord.word;
  }

  DOM.typingFeedback.style.display = "block";
  DOM.typingSubmit.style.display = "none";
  DOM.typingNext.style.display = "inline-block";

  updateTypingProgress();
  saveProgress();
}

function nextTypingWord() {
  STATE.currentIndex = (STATE.currentIndex + 1) % STATE.data.length;
  updateTypingWord();
}

function updateTypingProgress() {
  const total = STATE.typing.correct + STATE.typing.incorrect;

  DOM.tpCorrect.textContent = STATE.typing.correct;
  DOM.tpIncorrect.textContent = STATE.typing.incorrect;
  DOM.tpProgressFill.style.width =
    (STATE.currentIndex / STATE.data.length) * 100 + "%";
}

// ========================================
// AUDIO - LOCAL FILES WITH SPEECH SYNTHESIS FALLBACK
// ========================================

async function playAudio(wordEntry) {
  STATE.lastPlayedWord = wordEntry;
  updateReplayAudioButtons();

  const requestId = STATE.audioRequestId + 1;
  STATE.audioRequestId = requestId;

  stopAudioPlayback(false);

  const playedFromFile = await playLocalAudio(wordEntry, requestId);

  if (requestId !== STATE.audioRequestId) {
    return;
  }

  if (!playedFromFile) {
    playSpeechSynthesisAudio(wordEntry.word);
  }
}

function stopAudioPlayback(invalidatePending = true) {
  if (invalidatePending) {
    STATE.audioRequestId += 1;
  }

  if (STATE.currentAudio) {
    STATE.currentAudio.pause();
    STATE.currentAudio.currentTime = 0;
    STATE.currentAudio = null;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function getAudioFilePath(transliteration) {
  return `audio/${transliteration.trim().toLowerCase()}.mp3`;
}

function hasKnownLocalAudio(transliteration) {
  return STATE.audioAvailability[transliteration] !== false;
}

function setLocalAudioAvailability(transliteration, isAvailable) {
  STATE.audioAvailability[transliteration] = isAvailable;
}

function loadAudioFile(src) {
  return new Promise((resolve, reject) => {
    const audio = new Audio();

    const cleanup = () => {
      audio.removeEventListener("canplaythrough", handleCanPlayThrough);
      audio.removeEventListener("error", handleError);
    };

    const handleCanPlayThrough = () => {
      cleanup();
      resolve(audio);
    };

    const handleError = () => {
      cleanup();
      reject(new Error(`Unable to load audio file: ${src}`));
    };

    audio.preload = "auto";
    audio.src = src;
    audio.addEventListener("canplaythrough", handleCanPlayThrough, {
      once: true,
    });
    audio.addEventListener("error", handleError, { once: true });
    audio.load();
  });
}

async function playLocalAudio(wordEntry, requestId) {
  if (!wordEntry || !wordEntry.transliteration) {
    return false;
  }

  if (!hasKnownLocalAudio(wordEntry.transliteration)) {
    return false;
  }

  const src = getAudioFilePath(wordEntry.transliteration);
  let audio;

  try {
    audio = await loadAudioFile(src);
  } catch (error) {
    setLocalAudioAvailability(wordEntry.transliteration, false);
    return false;
  }

  if (requestId !== STATE.audioRequestId) {
    return false;
  }

  setLocalAudioAvailability(wordEntry.transliteration, true);
  STATE.currentAudio = audio;

  try {
    await audio.play();
    return true;
  } catch (error) {
    STATE.currentAudio = null;
    return false;
  }
}

function playSpeechSynthesisAudio(text) {
  if (!("speechSynthesis" in window)) {
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "uk-UA"; // Ukrainian
  utterance.rate = 1; // Normal speed
  utterance.pitch = 1;
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);
}

function replayCurrentAudio() {
  if (!STATE.audioEnabled || !STATE.lastPlayedWord) {
    return;
  }

  playAudio(STATE.lastPlayedWord);
}

function updateReplayAudioButtons() {
  const isDisabled = !STATE.audioEnabled || !STATE.lastPlayedWord;

  DOM.replayAudioButtons.forEach((button) => {
    button.disabled = isDisabled;
  });
}

function toggleAudio() {
  STATE.audioEnabled = !STATE.audioEnabled;

  if (STATE.audioEnabled) {
    DOM.audioToggle.classList.remove("disabled");
    DOM.audioToggle.textContent = "🔊 Audio ON";
  } else {
    stopAudioPlayback();
    DOM.audioToggle.classList.add("disabled");
    DOM.audioToggle.textContent = "🔇 Audio OFF";
  }

  updateReplayAudioButtons();
}

// ========================================
// STORAGE - LocalStorage
// ========================================

function saveProgress() {
  const progress = {
    flashcard: STATE.flashcard,
    typing: STATE.typing,
    currentIndex: STATE.currentIndex,
  };
  localStorage.setItem("ukr-learn-progress", JSON.stringify(progress));
}

function loadProgress() {
  const saved = localStorage.getItem("ukr-learn-progress");
  if (saved) {
    try {
      const progress = JSON.parse(saved);
      STATE.flashcard = progress.flashcard || STATE.flashcard;
      STATE.typing = progress.typing || STATE.typing;
      STATE.currentIndex = progress.currentIndex || 0;

      updateFlashcardProgress();
      updateTypingProgress();
    } catch (e) {
      console.warn("Could not load progress:", e);
    }
  }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ========================================
// START APP
// ========================================

document.addEventListener("DOMContentLoaded", init);
console.log("🚀 Ukrainian Cyrillic Reader - Loading...");
