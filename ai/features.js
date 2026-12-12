const DG_restricted_IDS = [document.getElementById("top-div"),document.getElementById("middle-div"),document.getElementById("bottom-div")];
const DG_restricted_ListOfIdeas = ["A timer in JS","CSS effects for elements that look horrendous","Fake payloads (stages) of effects (not malware)","Games"];
function DG_restricted_Get(dgstring) {
  if (dgstring === "top") {
    return DG_restricted_IDS[0];
  } else if (dgstring === "middle") {
    return DG_restricted_IDS[1];
  } else if (dgstring === "bottom") {
    return DG_restricted_IDS[2];
  }
}
// features.js (this) is a file for AI to add wacky features to the Random page.
// the DG_restricted category is NOT for AI to modify. Otherwise, anything below this comment CAN be modified by AI.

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
            "h1, h2, p, button, img"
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
