const DG_restricted_IDS = [document.getElementById("top-div"),document.getElementById("middle-div"),document.getElementById("bottom-div")];
const DG_restricted_ListOfIdeas = ["A timer in JS","CSS effects for elements that look horrendous","Fake payloads (stages) of effects (not malware)","Games","clashing colors","large memory allocator (max 1gb ram)","flashy css and js","absurd amount of game embeds and effects"];
function DG_restricted_Get(dgstring) {
  if (dgstring === "top") {
    return DG_restricted_IDS[0];
  } else if (dgstring === "middle") {
    return DG_restricted_IDS[1];
  } else if (dgstring === "bottom") {
    return DG_restricted_IDS[2];
  }
}
function DG_restricted_bytebeat(bytebeatData = "#4AAAA+kUDAA") {
  const iframe = document.createElement("iframe");
  iframe.src="https://dollchan.net/bytebeat/"+bytebeatData;
  document.body.appendChild(iframe);
}

DG_restricted_bytebeat("#4AAAA+kUr0dIo0TcyMLHQBAA"); // my function call, i will have my own features i cna add but you cant modify.
// features.js (this) is a file for AI to add wacky features to the Random page.
// Don't EVER use the DG_ prefix in any new definitions of variables, functions, classes, etc.
// Feel free to destroy the webpage, this script is practically creative freedom!
// Also the script can be revoked from the webpage at any time, so your destruction is reversible if required.
// Otherwise, you can destroy the webpage with anything (e.g. scripts, elements, CSS, spam)
// the DG_restricted category is NOT for AI to modify. Otherwise, anything below this comment CAN be modified by AI.

// ------------------------------------- BELOW IS BEGINNING OF AI GENRATED FEATURES. PLEASE DO NOT MODIFY THIS LINE OR ANY ABOVE THIS LINE. ------------------------------

// ==========================================
// AI FEATURES - CHAOS ENGINE
// ==========================================

(function () {
  const style = document.createElement("style");

  style.textContent = `
  #ai-chaos-panel {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 999999;
    display: flex;
    gap: 8px;
    font-family: monospace;
  }

  #ai-chaos-panel button {
    padding: 12px 16px;
    background: #171717;
    color: #00ff88;
    border: 2px solid #00ff88;
    border-radius: 8px;
    cursor: pointer;
    font-family: monospace;
    box-shadow: 0 0 12px #00ff8855;
  }

  #ai-chaos-panel button:hover {
    background: #00ff88;
    color: black;
  }

  .ai-chaos-effect {
    animation: ai-chaos-shake 0.15s infinite;
  }

  @keyframes ai-chaos-shake {
    0% { transform: translate(0, 0) rotate(0); }
    25% { transform: translate(2px, -2px) rotate(0.5deg); }
    50% { transform: translate(-2px, 2px) rotate(-0.5deg); }
    75% { transform: translate(2px, 2px) rotate(0.5deg); }
    100% { transform: translate(0, 0) rotate(0); }
  }
  `;

  document.head.appendChild(style);

  const panel = document.createElement("div");
  panel.id = "ai-chaos-panel";

  const chaosButton = document.createElement("button");
  chaosButton.textContent = "CHAOS";

  const resetButton = document.createElement("button");
  resetButton.textContent = "RESET";

  panel.append(chaosButton, resetButton);
  document.body.appendChild(panel);

  let chaosActive = false;

  chaosButton.addEventListener("click", function () {
    chaosActive = true;

    document.body.style.filter =
    `hue-rotate(${Math.random() * 360}deg)`;

    document.body.style.backgroundColor =
    `hsl(${Math.random() * 360}, 60%, 15%)`;

    document.querySelectorAll(
      "h1, h2, p, button, img",
    ).forEach(function (element) {
      if (element.closest("#ai-chaos-panel")) return;

      element.classList.add("ai-chaos-effect");
    });

    chaosButton.textContent = "MORE CHAOS";
  });

  resetButton.addEventListener("click", function () {
    chaosActive = false;

    document.body.style.filter = "";
    document.body.style.backgroundColor = "";

    document.querySelectorAll(".ai-chaos-effect")
      .forEach(function (element) {
        element.classList.remove("ai-chaos-effect");
      });

    chaosButton.textContent = "CHAOS";
  });

})();

(function () {
  const top = DG_restricted_Get("top");
  const middle = DG_restricted_Get("middle");
  const bottom = DG_restricted_Get("bottom");

  if (!top || !middle || !bottom) {
    console.warn("AI takeover: missing containers.");
    return;
  }

  const style = document.createElement("style");
  style.textContent = `
  .ai-takeover {
    padding: 16px;
    margin: 12px 0;
    border: 2px solid #a855f7;
    border-radius: 12px;
    background: #130d20;
    color: #e9d5ff;
    font-family: monospace;
  }

  .ai-takeover button {
    background: #7e22ce;
    color: white;
    border: 1px solid #c084fc;
    padding: 9px 14px;
    margin: 5px;
    border-radius: 6px;
    cursor: pointer;
  }

  .ai-takeover button:hover {
    background: #a855f7;
  }

  .ai-takeover iframe {
    width: 100%;
    height: 220px;
    border: 1px solid #a855f7;
    border-radius: 8px;
    background: #090909;
  }

  #ai-event-output {
    min-height: 50px;
    overflow-wrap: anywhere;
    color: #c4b5fd;
  }
  `;

  document.head.appendChild(style);

  // TOP: Control center
  const control = document.createElement("section");
  control.className = "ai-takeover";

  control.innerHTML = `
  <h2>AI CONTROL CENTER</h2>
  <p>Three containers. Questionable decisions.</p>
    <button id="ai-launch">Generate event</button>
    <button id="ai-clear">Clear log</button>
    `;

  top.appendChild(control);

  // MIDDLE: Random event generator
  const generator = document.createElement("section");
  generator.className = "ai-takeover";

  generator.innerHTML = `
    <h2>EVENT GENERATOR</h2>
    <div id="ai-event-output">Awaiting instructions...</div>
    `;

  middle.appendChild(generator);

  // BOTTOM: Event log
  const log = document.createElement("section");
  log.className = "ai-takeover";

  log.innerHTML = `
    <h2>EVENT HISTORY</h2>
    <div id="ai-event-log">No events yet.</div>
    `;

  bottom.appendChild(log);

  const events = [
    "A suspiciously large number appeared.",
    "The webpage has questioned its existence.",
    "A random variable escaped its scope.",
    "The CSS department has resigned.",
    "An undocumented feature has been discovered.",
    "A div has developed an attitude.",
    "The browser is pretending nothing happened.",
    "A pixel has gone missing.",
    "The DOM tree has requested a vacation.",
    "An event listener heard something.",
    "The JavaScript engine is mildly concerned.",
    "A semicolon has been misplaced.",
  ];

  let eventCount = 0;

  function generateEvent() {
    const event = events[
      Math.floor(Math.random() * events.length)
    ];

    eventCount++;

    document.getElementById("ai-event-output")
      .textContent = event;

    const entry = document.createElement("p");
    entry.textContent = "#" + eventCount + " - " + event;

    document.getElementById("ai-event-log")
      .prepend(entry);
  }

  document.getElementById("ai-launch")
    .addEventListener("click", generateEvent);

  document.getElementById("ai-clear")
    .addEventListener("click", function () {
      eventCount = 0;

      document.getElementById("ai-event-log")
        .textContent = "Log cleared.";

      document.getElementById("ai-event-output")
        .textContent = "Awaiting instructions...";
    });

  // BONUS: An isolated terminal inside an iframe
  const terminal = document.createElement("section");
  terminal.className = "ai-takeover";

  terminal.innerHTML = `
    <h2>ISOLATED TERMINAL</h2>
    <iframe
      title="Random webpage terminal"
      sandbox=""
      srcdoc="
      <body style='background:#090909;color:#00ff88;font-family:monospace;padding:15px'>
        <h3>WEBPAGE TERMINAL v0.2</h3>
        <p>System operational.</p>
          <p>Awaiting absolutely nothing.</p>
            <p>01100001 01101001</p>
            <br>
            <br>
            <p>woah</p>
            </body>
            ">
          </iframe>
          `;

  middle.appendChild(terminal);
})();

// ==========================================
// AI FEATURES - UTILITY SUITE
// ==========================================

(function () {
  const middle = DG_restricted_Get("middle");
  const bottom = DG_restricted_Get("bottom");

  if (!middle || !bottom) {
    console.warn("AI utility suite: missing containers.");
    return;
  }

  const style = document.createElement("style");
  style.textContent = `
  #ai-utility-suite {
    padding: 16px;
    margin: 12px 0;
    border: 2px solid #22d3ee;
    border-radius: 12px;
    background: #071923;
    color: #cffafe;
    font-family: monospace;
  }

  #ai-utility-suite button,
  #ai-utility-suite input {
    box-sizing: border-box;
    margin: 5px;
    border-radius: 6px;
    font-family: monospace;
  }

  #ai-utility-suite button {
    padding: 9px 14px;
    background: #0891b2;
    color: white;
    border: 1px solid #67e8f9;
    cursor: pointer;
  }

  #ai-utility-suite button:hover,
  #ai-utility-suite button[aria-pressed="true"] {
    background: #22d3ee;
    color: #071923;
  }

  #ai-utility-suite input {
    width: 90px;
    padding: 8px;
    border: 1px solid #67e8f9;
    background: #020617;
    color: #cffafe;
  }

  #ai-timer-status {
    min-height: 24px;
  }

  .ai-cursor-spark {
    position: fixed;
    z-index: 999998;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    pointer-events: none;
    background: #67e8f9;
    box-shadow: 0 0 12px #22d3ee;
    animation: ai-spark-fade 0.6s ease-out forwards;
  }

  @keyframes ai-spark-fade {
    to {
      opacity: 0;
      transform: scale(0) translateY(12px);
    }
  }

  .ai-glitch-mode h1,
  .ai-glitch-mode h2,
  .ai-glitch-mode h3,
  .ai-glitch-mode p,
  .ai-glitch-mode button {
    text-shadow: 2px 0 #ff0088, -2px 0 #00ffff;
  }
  `;

  document.head.appendChild(style);

  const suite = document.createElement("section");
  suite.id = "ai-utility-suite";
  suite.innerHTML = `
    <h2>AI UTILITY SUITE</h2>
    <p>Small tools for an otherwise chaotic webpage.</p>
    <div>
      <button id="ai-trail-toggle" type="button" aria-pressed="false">
        Cursor trail: off
      </button>
      <button id="ai-glitch-toggle" type="button" aria-pressed="false">
        Glitch text: off
      </button>
      <button id="ai-shuffle-toggle" type="button">
        Shuffle colors
      </button>
    </div>
    <div>
      <label for="ai-timer-input">Timer seconds</label>
      <input id="ai-timer-input" type="number" min="1" max="3600" value="10">
      <button id="ai-timer-start" type="button">Start timer</button>
      <button id="ai-timer-stop" type="button">Stop timer</button>
    </div>
    <p id="ai-timer-status" aria-live="polite">Timer ready.</p>
  `;

  middle.appendChild(suite);

  const trailToggle = document.getElementById("ai-trail-toggle");
  const glitchToggle = document.getElementById("ai-glitch-toggle");
  const shuffleButton = document.getElementById("ai-shuffle-toggle");
  const timerInput = document.getElementById("ai-timer-input");
  const timerStart = document.getElementById("ai-timer-start");
  const timerStop = document.getElementById("ai-timer-stop");
  const timerStatus = document.getElementById("ai-timer-status");

  let trailActive = false;
  let timerId = null;
  let timerDeadline = 0;

  function createSpark(event) {
    if (!trailActive) return;

    const spark = document.createElement("div");
    spark.className = "ai-cursor-spark";
    spark.style.left = event.clientX + "px";
    spark.style.top = event.clientY + "px";
    document.body.appendChild(spark);

    spark.addEventListener("animationend", function () {
      spark.remove();
    });
  }

  document.addEventListener("pointermove", createSpark);

  trailToggle.addEventListener("click", function () {
    trailActive = !trailActive;
    trailToggle.setAttribute("aria-pressed", String(trailActive));
    trailToggle.textContent = "Cursor trail: " + (trailActive ? "on" : "off");
  });

  glitchToggle.addEventListener("click", function () {
    const glitchActive = document.body.classList.toggle("ai-glitch-mode");
    glitchToggle.setAttribute("aria-pressed", String(glitchActive));
    glitchToggle.textContent = "Glitch text: " + (glitchActive ? "on" : "off");
  });

  shuffleButton.addEventListener("click", function () {
    const hue = Math.floor(Math.random() * 360);
    document.querySelectorAll(".ai-takeover, #ai-utility-suite")
      .forEach(function (element, index) {
        element.style.backgroundColor =
          "hsl(" + ((hue + index * 47) % 360) + ", 55%, 12%)";
      });
  });

  function stopTimer(message) {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    timerStatus.textContent = message;
  }

  timerStart.addEventListener("click", function () {
    const seconds = Math.max(
      1,
      Math.min(3600, Number.parseInt(timerInput.value, 10) || 10),
    );

    if (timerId !== null) {
      window.clearInterval(timerId);
    }

    timerDeadline = Date.now() + seconds * 1000;
    timerStatus.textContent = "Timer: " + seconds + " seconds";

    timerId = window.setInterval(function () {
      const remaining = Math.max(
        0,
        Math.ceil((timerDeadline - Date.now()) / 1000),
      );

      if (remaining === 0) {
        stopTimer("Timer complete.");
        suite.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.03)" },
            { transform: "scale(1)" },
          ],
          { duration: 700 },
        );
      } else {
        timerStatus.textContent = "Timer: " + remaining + " seconds";
      }
    }, 250);
  });

  timerStop.addEventListener("click", function () {
    stopTimer("Timer stopped.");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;

    if (trailActive) {
      trailToggle.click();
    }
    if (document.body.classList.contains("ai-glitch-mode")) {
      glitchToggle.click();
    }
    stopTimer("Timer stopped.");
  });
})();
