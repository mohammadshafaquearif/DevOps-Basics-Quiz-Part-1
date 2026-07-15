const QUIZ_DURATION_MS = 150 * 60 * 1000;
const PROGRESS_PREFIX = "zyvotrix_devops_basics_quiz_v2:";
const SECURITY_BYPASS_EMAILS = new Set(["ayodeleolurinde@gmail.com"]);

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const reviewScreen = document.getElementById("review-screen");
const cheatOverlay = document.getElementById("cheat-overlay");

const startForm = document.getElementById("start-form");
const userNameInput = document.getElementById("user-name");
const userEmailInput = document.getElementById("user-email");
const formError = document.getElementById("form-error");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const flagBtn = document.getElementById("flag-btn");
const reviewBtn = document.getElementById("review-btn");
const revisionBtn = document.getElementById("revision-btn");
const retryBtn = document.getElementById("retry-btn");
const backResultBtn = document.getElementById("back-result-btn");
const reviewToRevisionBtn = document.getElementById("review-to-revision-btn");
const revisionToReviewBtn = document.getElementById("revision-to-review-btn");
const revisionBackBtn = document.getElementById("revision-back-btn");
const cheatAckBtn = document.getElementById("cheat-ack-btn");
const cheatRetryBtn = document.getElementById("cheat-retry-btn");
const revisionNav = document.getElementById("revision-nav");
const revisionContent = document.getElementById("revision-content");
const revisionScreen = document.getElementById("revision-screen");

const activeUserName = document.getElementById("active-user-name");
const timerEl = document.getElementById("timer");
const questionCounter = document.getElementById("question-counter");
const attemptedCount = document.getElementById("attempted-count");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const questionMap = document.getElementById("question-map");
const submitHint = document.getElementById("submit-hint");
const scoreValue = document.getElementById("score-value");
const scoreTotal = document.getElementById("score-total");
const scoreSummary = document.getElementById("score-summary");
const timeSummary = document.getElementById("time-summary");
const resultUser = document.getElementById("result-user");
const reviewList = document.getElementById("review-list");

if (scoreTotal) {
  scoreTotal.textContent = `/ ${TOTAL_MARKS}`;
}

let currentIndex = 0;
let answers = Array(QUESTIONS.length).fill(null);
let flagged = Array(QUESTIONS.length).fill(false);
let userName = "";
let userEmail = "";
let quizStartedAt = 0;
let remainingMs = QUIZ_DURATION_MS;
let timerId = null;
let quizSubmitted = false;
let securityFlag = false;
let reviewKey = null;

function isSecurityBypassed(email = userEmail) {
  return SECURITY_BYPASS_EMAILS.has(String(email).trim().toLowerCase());
}

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen, reviewScreen, revisionScreen].forEach(
    (el) => {
      el.classList.remove("active");
    }
  );
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

function getAttemptedCount() {
  return answers.filter((answer) => answer !== null).length;
}

function allAnswered() {
  return getAttemptedCount() === QUESTIONS.length;
}

function progressKey(name, email) {
  return (
    PROGRESS_PREFIX +
    String(email).trim().toLowerCase() +
    "|" +
    String(name).trim().toLowerCase()
  );
}

function saveProgress() {
  if (quizSubmitted || !userEmail || !userName) return;

  try {
    const payload = {
      name: userName,
      email: userEmail,
      answers,
      flagged,
      currentIndex,
      quizStartedAt,
      endsAt: Date.now() + Math.max(0, remainingMs),
      questionCount: QUESTIONS.length,
      savedAt: Date.now(),
    };
    localStorage.setItem(
      progressKey(userName, userEmail),
      JSON.stringify(payload)
    );
  } catch {
    /* storage full / blocked */
  }
}

function loadProgress(name, email) {
  try {
    const raw = localStorage.getItem(progressKey(name, email));
    if (!raw) return null;

    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.answers) || !Array.isArray(data.flagged)) {
      return null;
    }
    if (data.questionCount !== QUESTIONS.length) {
      return null;
    }
    if (data.answers.length !== QUESTIONS.length) {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

function clearProgress(name = userName, email = userEmail) {
  if (!name || !email) return;
  try {
    localStorage.removeItem(progressKey(name, email));
  } catch {
    /* ignore */
  }
}

function updateTimerDisplay() {
  timerEl.textContent = formatTime(remainingMs);
  timerEl.classList.toggle(
    "warning",
    remainingMs <= 5 * 60 * 1000 && remainingMs > 60 * 1000
  );
  timerEl.classList.toggle("urgent", remainingMs <= 60 * 1000);
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startTimer(fromMs = QUIZ_DURATION_MS) {
  stopTimer();
  remainingMs = Math.max(0, fromMs);
  updateTimerDisplay();

  if (remainingMs <= 0) {
    submitQuiz(true, "timeout");
    return;
  }

  let ticks = 0;
  timerId = setInterval(() => {
    remainingMs -= 1000;
    ticks += 1;

    if (remainingMs <= 0) {
      remainingMs = 0;
      updateTimerDisplay();
      stopTimer();
      submitQuiz(true, "timeout");
      return;
    }

    updateTimerDisplay();
    if (ticks % 5 === 0) {
      saveProgress();
    }
  }, 1000);
}

function resetQuizState() {
  currentIndex = 0;
  answers = Array(QUESTIONS.length).fill(null);
  flagged = Array(QUESTIONS.length).fill(false);
  quizSubmitted = false;
  reviewKey = null;
  securityFlag = false;
  remainingMs = QUIZ_DURATION_MS;
  cheatOverlay.hidden = true;
}

function handleSecurityTrip() {
  securityFlag = true;
  cheatOverlay.hidden = false;
  submitQuiz(true, "security");
}

function startQuiz(event) {
  event.preventDefault();

  const name = userNameInput.value.trim();
  const email = userEmailInput.value.trim().toLowerCase();

  if (!name) {
    formError.hidden = false;
    formError.textContent = "Please enter your full name.";
    userNameInput.focus();
    return;
  }

  if (!email || !isValidEmail(email)) {
    formError.hidden = false;
    formError.textContent = "Please enter a valid email address.";
    userEmailInput.focus();
    return;
  }

  formError.hidden = true;
  userName = name;
  userEmail = email;
  activeUserName.textContent = userName;

  const saved = loadProgress(name, email);
  let resume = false;

  if (saved) {
    const attempted = saved.answers.filter((answer) => answer !== null).length;
    const leftMs = Math.max(0, saved.endsAt - Date.now());
    const timeLabel =
      leftMs > 0 ? formatTime(leftMs) : "time already over (will auto-submit)";

    resume = window.confirm(
      `Saved progress found for this name + email.\n\n` +
        `Attempted: ${attempted} / ${QUESTIONS.length}\n` +
        `Time left: ${timeLabel}\n\n` +
        `Press OK to resume your attempt.\n` +
        `Press Cancel to start a fresh quiz.`
    );
  }

  resetQuizState();

  if (resume && saved) {
    answers = saved.answers.map((answer) =>
      answer === null || answer === undefined ? null : Number(answer)
    );
    flagged = saved.flagged.map(Boolean);
    currentIndex = Math.min(
      Math.max(0, Number(saved.currentIndex) || 0),
      QUESTIONS.length - 1
    );
    quizStartedAt = Number(saved.quizStartedAt) || Date.now();
    remainingMs = Math.max(0, saved.endsAt - Date.now());
  } else {
    clearProgress(name, email);
    quizStartedAt = Date.now();
    remainingMs = QUIZ_DURATION_MS;
  }

  buildQuestionMap();
  renderQuestion();
  saveProgress();

  if (window.CybertrixSecure) {
    if (isSecurityBypassed(email)) {
      CybertrixSecure.disarm();
      document.body.classList.remove("secure-mode");
    } else {
      document.body.classList.add("secure-mode");
      CybertrixSecure.arm(handleSecurityTrip);
    }
  }

  showScreen(quizScreen);
  startTimer(remainingMs);
}

function buildQuestionMap() {
  questionMap.innerHTML = "";
  QUESTIONS.forEach((_, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "map-btn";
    btn.textContent = index + 1;
    btn.addEventListener("click", () => {
      currentIndex = index;
      renderQuestion();
      saveProgress();
    });
    questionMap.appendChild(btn);
  });
}

function updateQuestionMap() {
  const buttons = questionMap.querySelectorAll(".map-btn");
  buttons.forEach((btn, index) => {
    btn.classList.toggle("current", index === currentIndex);
    btn.classList.toggle("answered", answers[index] !== null);
    btn.classList.toggle("flagged", flagged[index]);
  });
}

function updateSubmitState() {
  const attempted = getAttemptedCount();
  const left = QUESTIONS.length - attempted;

  attemptedCount.textContent = `Attempted: ${attempted} / ${QUESTIONS.length}`;
  progressFill.style.width = `${(attempted / QUESTIONS.length) * 100}%`;
  submitBtn.disabled = false;
  submitHint.classList.add("ready");

  if (left === 0) {
    submitHint.textContent = "All questions answered. Ready to submit.";
  } else {
    submitHint.textContent = `${left} unanswered — you can still submit anytime.`;
  }
}

function renderQuestion() {
  const question = QUESTIONS[currentIndex];

  questionCounter.textContent = `Question ${currentIndex + 1} / ${QUESTIONS.length}`;
  questionText.textContent = question.q;

  flagBtn.classList.toggle("active", flagged[currentIndex]);
  flagBtn.textContent = flagged[currentIndex] ? "Flagged" : "Flag";

  optionsEl.innerHTML = "";
  question.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    if (answers[currentIndex] === index) {
      btn.classList.add("selected");
    }
    btn.innerHTML = `
      <span class="option-key">${OPTION_LABELS[index]}</span>
      <span class="option-text">${escapeHtml(option)}</span>
    `;
    btn.addEventListener("click", () => selectOption(index));
    optionsEl.appendChild(btn);
  });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === QUESTIONS.length - 1;
  updateQuestionMap();
  updateSubmitState();
}

function selectOption(index) {
  answers[currentIndex] = index;
  renderQuestion();
  saveProgress();
}

function toggleFlag() {
  flagged[currentIndex] = !flagged[currentIndex];
  renderQuestion();
  saveProgress();
}

function goNext() {
  if (currentIndex >= QUESTIONS.length - 1) return;
  currentIndex += 1;
  renderQuestion();
  saveProgress();
}

function goPrev() {
  if (currentIndex === 0) return;
  currentIndex -= 1;
  renderQuestion();
  saveProgress();
}

function submitQuiz(force = false, reason = "manual") {
  if (quizSubmitted) return;

  if (!force && !allAnswered()) {
    const left = QUESTIONS.length - getAttemptedCount();
    const ok = window.confirm(
      `You still have ${left} unanswered question${left === 1 ? "" : "s"}.\n\nSubmit anyway? Unanswered questions will be marked as skipped (0 marks).`
    );
    if (!ok) return;
  }

  quizSubmitted = true;
  stopTimer();
  clearProgress(userName, userEmail);

  if (window.CybertrixSecure) {
    CybertrixSecure.disarm();
  }

  const scored = window.CybertrixSecure
    ? CybertrixSecure.scoreAnswers(answers)
    : { correct: 0, wrong: 0, skipped: QUESTIONS.length, marks: 0, key: [] };

  reviewKey = scored.key;
  const timeTakenMs = Math.min(QUIZ_DURATION_MS, Date.now() - quizStartedAt);
  const percent = Math.round((scored.marks / TOTAL_MARKS) * 100);

  scoreValue.textContent = scored.marks;
  resultUser.textContent = `${userName} · ${userEmail}`;
  scoreSummary.textContent = `${scored.correct} correct · ${scored.wrong} wrong · ${scored.skipped} skipped · ${percent}%`;

  if (reason === "security") {
    timeSummary.textContent = `Security flag raised. Auto-submitted in ${formatDuration(timeTakenMs)}. You can start a new attempt anytime.`;
  } else if (reason === "timeout") {
    timeSummary.textContent = `Time expired. Auto-submitted in ${formatDuration(timeTakenMs)}.`;
  } else {
    timeSummary.textContent = `Completed in ${formatDuration(timeTakenMs)}.`;
  }

  showScreen(resultScreen);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderReview() {
  reviewList.innerHTML = "";
  const key = reviewKey || [];

  QUESTIONS.forEach((question, index) => {
    const selected = answers[index];
    const correctIndex = key[index];
    const isSkipped = selected === null;
    const isCorrect = !isSkipped && selected === correctIndex;

    const item = document.createElement("article");
    item.className = "review-item";
    item.classList.add(isSkipped ? "skipped" : isCorrect ? "correct" : "wrong");
    item.style.animationDelay = `${Math.min(index * 0.02, 0.6)}s`;

    const statusText = isSkipped ? "Skipped" : isCorrect ? "Correct" : "Wrong";
    const statusClass = isSkipped ? "skip" : isCorrect ? "ok" : "bad";
    const marks = isCorrect ? MARKS_PER_QUESTION : 0;

    const optionsHtml = question.options
      .map((option, optionIndex) => {
        const classes = ["option-line"];
        if (optionIndex === correctIndex) classes.push("correct-option");
        if (selected === optionIndex && optionIndex !== correctIndex) {
          classes.push("wrong-option");
        }
        const tags = [];
        if (optionIndex === correctIndex) tags.push("Correct");
        if (selected === optionIndex) tags.push("Your pick");
        return `
          <div class="${classes.join(" ")}">
            <strong>${OPTION_LABELS[optionIndex]})</strong>
            <span class="option-text">${escapeHtml(option)}</span>
            ${tags.length ? ` · <em>${tags.join(" · ")}</em>` : ""}
          </div>
        `;
      })
      .join("");

    item.innerHTML = `
      <div class="review-top">
        <span>Question ${index + 1}${flagged[index] ? " · Flagged" : ""}</span>
        <span class="status-pill ${statusClass}">${statusText} · ${marks} mark${marks === 1 ? "" : "s"}</span>
      </div>
      <h3>${question.q}</h3>
      <div class="review-answers">${optionsHtml}</div>
    `;

    reviewList.appendChild(item);
  });

  showScreen(reviewScreen);
}

function renderRevision() {
  revisionNav.innerHTML = "";
  revisionContent.innerHTML = "";

  REVISION_TOPICS.forEach((topic) => {
    const link = document.createElement("a");
    link.href = `#rev-${topic.id}`;
    link.className = "revision-nav-link";
    link.textContent = `${topic.emoji} ${topic.title.replace(/^\d+\.\s*/, "")}`;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const target = document.getElementById(`rev-${topic.id}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    revisionNav.appendChild(link);

    const card = document.createElement("article");
    card.className = "revision-card card";
    card.id = `rev-${topic.id}`;

    const rows = topic.items
      .map(
        (item) => `
        <div class="revision-row">
          <code class="revision-cmd">${escapeHtml(item.cmd)}</code>
          <p class="revision-meaning">${escapeHtml(item.meaning)}</p>
        </div>
      `
      )
      .join("");

    card.innerHTML = `
      <div class="revision-card-head">
        <span class="revision-emoji">${topic.emoji}</span>
        <div>
          <h2>${escapeHtml(topic.title)}</h2>
          <p class="memory-tip"><strong>Memory tip:</strong> ${escapeHtml(topic.memory)}</p>
        </div>
      </div>
      <div class="revision-rows">${rows}</div>
    `;

    revisionContent.appendChild(card);
  });

  showScreen(revisionScreen);
}

function goHome() {
  stopTimer();
  if (window.CybertrixSecure) {
    CybertrixSecure.disarm();
  }
  document.body.classList.add("secure-mode");
  resetQuizState();
  showScreen(startScreen);
}

startForm.addEventListener("submit", startQuiz);
prevBtn.addEventListener("click", goPrev);
nextBtn.addEventListener("click", goNext);
flagBtn.addEventListener("click", toggleFlag);
submitBtn.addEventListener("click", () => submitQuiz(false, "manual"));
reviewBtn.addEventListener("click", renderReview);
revisionBtn.addEventListener("click", renderRevision);
reviewToRevisionBtn.addEventListener("click", renderRevision);
revisionToReviewBtn.addEventListener("click", renderReview);
revisionBackBtn.addEventListener("click", () => showScreen(resultScreen));
retryBtn.addEventListener("click", goHome);
backResultBtn.addEventListener("click", () => showScreen(resultScreen));
cheatAckBtn.addEventListener("click", () => {
  cheatOverlay.hidden = true;
});

if (cheatRetryBtn) {
  cheatRetryBtn.addEventListener("click", () => {
    cheatOverlay.hidden = true;
    goHome();
  });
}

window.addEventListener("beforeunload", (event) => {
  if (!quizSubmitted && quizScreen.classList.contains("active")) {
    saveProgress();
    event.preventDefault();
    event.returnValue = "";
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && !quizSubmitted) {
    saveProgress();
  }
});

window.addEventListener("pagehide", () => {
  if (!quizSubmitted) {
    saveProgress();
  }
});
