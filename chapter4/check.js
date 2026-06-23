/*
  check.js for Chapter 4
  ----------------------
  Decides what turns ✅ or ❌ in your checklist.
  You don't need to read or change this — just write your rules in style.css!
*/

// Helper: the final, computed styles of an element by id.
function styleOf(id) {
  return getComputedStyle(document.getElementById(id));
}

// A color counts as "set" if it isn't see-through (the default).
function hasColor(value) {
  return value && value !== "rgba(0, 0, 0, 0)" && value !== "transparent";
}

// --- TODO 1: page background color ---
check(
  "TODO 1: the page (body) has a background color",
  hasColor(getComputedStyle(document.body).backgroundColor),
  "body { background-color: lightblue; }"
);

// --- TODO 2: title color (not black) ---
check(
  "TODO 2: the #title heading has a color (not black)",
  styleOf("title").color !== "rgb(0, 0, 0)",
  "#title { color: darkblue; }"
);

// --- TODO 3: title centered ---
check(
  "TODO 3: the #title text is centered",
  styleOf("title").textAlign === "center",
  "#title { text-align: center; }"
);

// --- TODO 4: intro font-size 20px ---
check(
  "TODO 4: the #intro paragraph's font-size is 20px",
  styleOf("intro").fontSize === "20px",
  "#intro { font-size: 20px; }"
);

// --- TODO 5: card background color ---
check(
  "TODO 5: the #card box has a background color",
  hasColor(styleOf("card").backgroundColor),
  "#card { background-color: gold; }"
);

// --- TODO 6: card padding 20px ---
check(
  "TODO 6: the #card has 20px of padding inside it",
  styleOf("card").paddingTop === "20px",
  "#card { padding: 20px; }"
);

// --- TODO 7: card width 200px and centered ---
const card = styleOf("card");
const left = parseFloat(card.marginLeft);
const right = parseFloat(card.marginRight);
check(
  "TODO 7: the #card is 200px wide and centered across the page",
  card.width === "200px" && left > 0 && Math.abs(left - right) < 2,
  "#card { width: 200px; margin: 0 auto; }"
);

// --- TODO 8: card rounded corners ---
check(
  "TODO 8: the #card has rounded corners",
  styleOf("card").borderTopLeftRadius !== "0px",
  "#card { border-radius: 12px; }"
);
