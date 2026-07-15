(function cybertrixShield() {
  const state = {
    armed: false,
    tripped: false,
    onTrip: null,
  };

  function decodeKey(payload) {
    try {
      const raw = atob(payload);
      const out = [];
      for (let i = 0; i < raw.length; i += 1) {
        out.push(raw.charCodeAt(i) ^ ((0x5a + i * 7) & 0xff));
      }
      return out;
    } catch {
      return [];
    }
  }

  let keyCache = null;
  function getKey() {
    if (!keyCache) {
      keyCache = decodeKey(typeof __CX_PAYLOAD === "string" ? __CX_PAYLOAD : "");
    }
    return keyCache;
  }

  function correctAt(index) {
    const key = getKey();
    return key[index];
  }

  function scoreAnswers(answers) {
    const key = getKey();
    let correct = 0;
    let attempted = 0;
    answers.forEach((answer, index) => {
      if (answer === null || answer === undefined) return;
      attempted += 1;
      if (answer === key[index]) correct += 1;
    });
    return {
      correct,
      wrong: attempted - correct,
      skipped: answers.length - attempted,
      marks: correct * (typeof MARKS_PER_QUESTION === "number" ? MARKS_PER_QUESTION : 1),
      key,
    };
  }

  function blockEvent(event) {
    event.preventDefault();
    event.stopPropagation();
    return false;
  }

  document.addEventListener("contextmenu", (event) => {
    if (!state.armed) return;
    blockEvent(event);
  });

  document.addEventListener("dragstart", (event) => {
    if (!state.armed) return;
    blockEvent(event);
  });

  document.addEventListener("copy", (event) => {
    if (!state.armed) return;
    blockEvent(event);
  });

  document.addEventListener("cut", (event) => {
    if (!state.armed) return;
    blockEvent(event);
  });

  document.addEventListener("keydown", (event) => {
    if (!state.armed) return;

    const key = event.key.toLowerCase();
    const isMac = navigator.platform.toUpperCase().includes("MAC");
    const ctrl = isMac ? event.metaKey : event.ctrlKey;

    const blocked =
      event.key === "F12" ||
      (ctrl && event.shiftKey && ["i", "j", "c", "k"].includes(key)) ||
      (ctrl && ["u", "s", "p"].includes(key)) ||
      (event.metaKey && event.altKey && ["i", "j", "c"].includes(key));

    if (blocked) {
      blockEvent(event);
      trip("shortcut");
    }
  });

  // Best-effort DevTools detection
  let openFrames = 0;
  function detectDevtools() {
    if (!state.armed || state.tripped) return;

    const widthGap = Math.abs(window.outerWidth - window.innerWidth);
    const heightGap = Math.abs(window.outerHeight - window.innerHeight);
    const likelyOpen = widthGap > 160 || heightGap > 160;

    if (likelyOpen) {
      openFrames += 1;
    } else {
      openFrames = Math.max(0, openFrames - 1);
    }

    if (openFrames >= 3) {
      trip("devtools");
    }
  }

  setInterval(detectDevtools, 800);

  // Mute console during quiz
  const noop = () => {};
  const consoleMethods = ["log", "debug", "info", "warn", "table", "dir", "dirxml"];
  const originalConsole = {};
  consoleMethods.forEach((method) => {
    originalConsole[method] = console[method];
  });

  function lockConsole() {
    consoleMethods.forEach((method) => {
      console[method] = noop;
    });
  }

  function unlockConsole() {
    consoleMethods.forEach((method) => {
      console[method] = originalConsole[method];
    });
  }

  function trip(reason) {
    if (!state.armed || state.tripped) return;
    state.tripped = true;
    if (typeof state.onTrip === "function") {
      state.onTrip(reason);
    }
  }

  function arm(onTrip) {
    state.armed = true;
    state.tripped = false;
    state.onTrip = onTrip;
    openFrames = 0;
    lockConsole();
    document.body.classList.add("secure-mode");
  }

  function disarm() {
    state.armed = false;
    state.tripped = false;
    state.onTrip = null;
    openFrames = 0;
    unlockConsole();
    keyCache = null;
  }

  // Freeze question bank shape (answers are not present on objects)
  try {
    QUESTIONS.forEach((item) => Object.freeze(item));
    Object.freeze(QUESTIONS);
  } catch {
    /* ignore */
  }

  // Hide payload reference from casual console inspection
  try {
    Object.defineProperty(window, "__CX_PAYLOAD", {
      configurable: false,
      enumerable: false,
      writable: false,
      value: __CX_PAYLOAD,
    });
  } catch {
    /* ignore */
  }

  window.CybertrixSecure = {
    arm,
    disarm,
    scoreAnswers,
    correctAt,
    isTripped: () => state.tripped,
  };
})();
