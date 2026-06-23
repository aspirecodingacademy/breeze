/*
  check.js for Chapter 3
  ----------------------
  Decides what turns ✅ or ❌ in your checklist.
  You don't need to read or change this — just do the TODOs in script.js!
*/

// --- TODO 1: isBig ---
check(
  "TODO 1: isBig(n) returns \"big\" for 100+ and \"small\" otherwise",
  typeof isBig === "function" &&
    isBig(150) === "big" && isBig(100) === "big" && isBig(50) === "small",
  "Use if (n >= 100) ... else ..."
);

// --- TODO 2: isAdult (boolean) ---
check(
  "TODO 2: isAdult(age) returns true for 18+ and false otherwise",
  typeof isAdult === "function" &&
    isAdult(20) === true && isAdult(18) === true && isAdult(10) === false,
  "Return the booleans true and false (no quotes around them)."
);

// --- TODO 3: passOrFail ---
check(
  "TODO 3: passOrFail(score) returns \"pass\" for 60+ and \"fail\" otherwise",
  typeof passOrFail === "function" &&
    passOrFail(80) === "pass" && passOrFail(60) === "pass" &&
    passOrFail(40) === "fail",
  "Use if (score >= 60) ... else ..."
);

// --- TODO 4: compareToTen (else if) ---
check(
  "TODO 4: compareToTen(n) returns more / less / equal",
  typeof compareToTen === "function" &&
    compareToTen(15) === "more" && compareToTen(5) === "less" &&
    compareToTen(10) === "equal",
  "Three paths: if (n > 10) ... else if (n < 10) ... else ..."
);

// --- TODO 5: describeNumber (else if) ---
check(
  "TODO 5: describeNumber(n) returns positive / negative / zero",
  typeof describeNumber === "function" &&
    describeNumber(5) === "positive" && describeNumber(-4) === "negative" &&
    describeNumber(0) === "zero",
  "Three paths: if (n > 0) ... else if (n < 0) ... else ..."
);

// --- TODO 6: letterGrade ---
check(
  "TODO 6: letterGrade(score) returns A / B / C / F",
  typeof letterGrade === "function" &&
    letterGrade(95) === "A" && letterGrade(85) === "B" &&
    letterGrade(72) === "C" && letterGrade(50) === "F",
  "Check the biggest number first, then work down with else if."
);

// --- TODO 7: isFreezing (boolean) ---
check(
  "TODO 7: isFreezing(temp) returns true for 32 or below, else false",
  typeof isFreezing === "function" &&
    isFreezing(20) === true && isFreezing(32) === true &&
    isFreezing(50) === false,
  "Use if (temp <= 32) return true; else return false;"
);

// --- TODO 8: biggerOf ---
check(
  "TODO 8: biggerOf(a, b) returns the bigger number",
  typeof biggerOf === "function" &&
    biggerOf(8, 3) === 8 && biggerOf(2, 9) === 9,
  "Use if (a > b) return a; else return b;"
);
