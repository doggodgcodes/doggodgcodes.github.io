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
