/*
  check.js for Chapter 5
  ----------------------
  Decides what turns ✅ or ❌ in your checklist.
  You don't need to read or change this — just do the TODOs in script.js!
*/

const printedLines = Array.from(document.querySelectorAll("#output .print-line"))
  .map((el) => el.textContent.trim());

// --- TODO 1: sumUpTo ---
check(
  "TODO 1: sumUpTo(n) adds 1 + 2 + ... + n",
  typeof sumUpTo === "function" && sumUpTo(5) === 15 && sumUpTo(3) === 6,
  "Start total at 0, then loop i from 1 to n adding i each time."
);

// --- TODO 2: multiplyAll ---
check(
  "TODO 2: multiplyAll(n) multiplies 1 * 2 * ... * n",
  typeof multiplyAll === "function" &&
    multiplyAll(4) === 24 && multiplyAll(3) === 6,
  "Start total at 1, then loop multiplying by i each time."
);

// --- TODO 3: sumRange ---
check(
  "TODO 3: sumRange(a, b) adds every number from a to b",
  typeof sumRange === "function" &&
    sumRange(2, 4) === 9 && sumRange(1, 5) === 15,
  "Loop i from a to b (i <= b) adding i each time."
);

// --- TODO 4: repeatString ---
check(
  "TODO 4: repeatString(word, times) repeats the word",
  typeof repeatString === "function" &&
    repeatString("ab", 3) === "ababab" && repeatString("x", 5) === "xxxxx",
  "Start with an empty string \"\" and add word each time through the loop."
);

// --- TODO 5: starsLine ---
check(
  "TODO 5: starsLine(n) returns n stars",
  typeof starsLine === "function" &&
    starsLine(4) === "****" && starsLine(1) === "*",
  'Add "*" to a string n times.'
);

// --- TODO 6: countToString ---
check(
  "TODO 6: countToString(n) returns \"1 2 3 ... \"",
  typeof countToString === "function" &&
    countToString(3) === "1 2 3 " && countToString(1) === "1 ",
  'Each time through the loop add  i + " "  to your string.'
);

// --- TODO 7: print "Hi" 4 times ---
const hiCount = printedLines.filter((t) => t === "Hi").length;
check(
  "TODO 7: you printed \"Hi\" four times using a loop",
  hiCount >= 4,
  "Loop 4 times and print(\"Hi\") inside the loop."
);

// --- TODO 8: print numbers 1..5 ---
const hasOneToFive = ["1", "2", "3", "4", "5"].every((n) =>
  printedLines.includes(n)
);
check(
  "TODO 8: you printed the numbers 1 through 5 using a loop",
  hasOneToFive,
  "Loop i from 1 to 5 and print(i) inside the loop."
);
