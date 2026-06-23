/*
  check.js for Chapter 1
  ----------------------
  Decides what turns ✅ or ❌ in your checklist.
  You don't need to read or change this — just do the TODOs in script.js!
*/

const printedLines = document.querySelectorAll("#output .print-line").length;

// --- TODO 1: triple ---
check(
  "TODO 1: triple(number) returns the number times 3",
  typeof triple === "function" && triple(2) === 6 && triple(5) === 15,
  "Use return, like: return number * 3;"
);

// --- TODO 2: addOne ---
check(
  "TODO 2: addOne(number) returns the number plus 1",
  typeof addOne === "function" && addOne(4) === 5 && addOne(9) === 10,
  "Use return, like: return number + 1;"
);

// --- TODO 3: square ---
check(
  "TODO 3: square(number) returns the number times itself",
  typeof square === "function" && square(3) === 9 && square(5) === 25,
  "Multiply the number by itself: return number * number;"
);

// --- TODO 4: addUp ---
check(
  "TODO 4: addUp(a, b) returns a + b",
  typeof addUp === "function" && addUp(2, 3) === 5 && addUp(10, 4) === 14,
  "Use return a + b;"
);

// --- TODO 5: subtract ---
check(
  "TODO 5: subtract(a, b) returns a - b",
  typeof subtract === "function" && subtract(10, 3) === 7 && subtract(5, 5) === 0,
  "Use return a - b;"
);

// --- TODO 6: greet uses the name ---
let greetOk = false;
if (typeof greet === "function") {
  const a = greet("Sam");
  const b = greet("Kim");
  greetOk =
    typeof a === "string" && a.includes("Sam") &&
    typeof b === "string" && b.includes("Kim");
}
check(
  "TODO 6: greet(name) returns a greeting that uses the name",
  greetOk,
  'Return something like "Hi, " + name + "!";'
);

// --- TODO 7: shout ---
let shoutOk = false;
if (typeof shout === "function") {
  const a = shout("wow");
  shoutOk = typeof a === "string" && a.includes("wow") && a.endsWith("!!!");
}
check(
  "TODO 7: shout(word) returns the word with !!! at the end",
  shoutOk,
  'Return word + "!!!";'
);

// --- TODO 8: sayHello prints and was called ---
check(
  "TODO 8: sayHello() is a function and you called it (something printed)",
  typeof sayHello === "function" && printedLines >= 1,
  "Define sayHello() with a print() inside, then call sayHello();"
);
