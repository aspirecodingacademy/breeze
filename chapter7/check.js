/*
  check.js for Chapter 7
  ----------------------
  Decides what turns ✅ or ❌ in your checklist.
  You don't need to read or change this — just write your rules in style.css!
*/

const gallery = getComputedStyle(document.getElementById("gallery"));
const card = getComputedStyle(document.querySelector(".card"));
const fancy = getComputedStyle(document.querySelector(".fancy"));

// Does any rule in the loaded stylesheets target a :hover state?
function hasHoverRule() {
  for (const sheet of document.styleSheets) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch (e) {
      continue;
    }
    for (const rule of rules) {
      if (rule.selectorText && rule.selectorText.includes(":hover")) return true;
    }
  }
  return false;
}

// --- TODO 1: gallery is flex ---
check(
  "TODO 1: #gallery is a flex container (cards sit in a row)",
  gallery.display === "flex",
  "#gallery { display: flex; }"
);

// --- TODO 2: justify-content set ---
check(
  "TODO 2: #gallery spaces the cards out (justify-content)",
  gallery.justifyContent !== "normal" && gallery.justifyContent !== "flex-start",
  "#gallery { justify-content: space-between; }"
);

// --- TODO 3: gap 16px ---
check(
  "TODO 3: there is a 16px gap between the cards",
  gallery.gap === "16px" || gallery.columnGap === "16px",
  "#gallery { gap: 16px; }"
);

// --- TODO 4: card sizes ---
check(
  "TODO 4: each .card is 100px wide and 100px tall",
  card.width === "100px" && card.height === "100px",
  ".card { width: 100px; height: 100px; }"
);

// --- TODO 5: card box-shadow ---
check(
  "TODO 5: each .card has a box-shadow",
  card.boxShadow !== "none",
  ".card { box-shadow: 0 4px 8px gray; }"
);

// --- TODO 6: card centers its text with flex ---
check(
  "TODO 6: each .card centers its text using flexbox",
  card.display === "flex" &&
    card.alignItems === "center" &&
    card.justifyContent === "center",
  ".card { display: flex; align-items: center; justify-content: center; }"
);

// --- TODO 7: hover rule exists ---
check(
  "TODO 7: the .fancy button has a :hover style",
  hasHoverRule(),
  ".fancy:hover { background-color: orange; }"
);

// --- TODO 8: transition on fancy button ---
check(
  "TODO 8: the .fancy button has a transition",
  fancy.transitionDuration !== "0s",
  ".fancy { transition: 0.3s; }"
);
