/*
  check.js for Chapter 0
  ----------------------
  Decides what turns ✅ or ❌ in your checklist.
  You don't need to read or change this — just do the TODOs in script.js!
*/

const printedLines = Array.from(document.querySelectorAll("#output .print-line"))
  .map((el) => el.textContent.trim());

// Was this value printed somewhere on the page?
function wasPrinted(value) {
  return printedLines.includes(String(value));
}

// --- TODO 1: favoriteColor (string) ---
check(
  "TODO 1: favoriteColor holds text and is printed",
  typeof favoriteColor === "string" &&
    favoriteColor.trim().length > 0 &&
    wasPrinted(favoriteColor),
  'const favoriteColor = "blue";  then  print(favoriteColor);'
);

// --- TODO 2: luckyNumber (number) ---
check(
  "TODO 2: luckyNumber holds a number and is printed",
  typeof luckyNumber === "number" && wasPrinted(luckyNumber),
  "const luckyNumber = 7;  (a number, so no quotes)  then print it."
);

// --- TODO 3: age (number) ---
check(
  "TODO 3: age holds a number and is printed",
  typeof age === "number" && wasPrinted(age),
  "const age = 11;  then print(age);"
);

// --- TODO 4: city (string) ---
check(
  "TODO 4: city holds text and is printed",
  typeof city === "string" && city.trim().length > 0 && wasPrinted(city),
  'const city = "Seattle";  then print it.'
);

// --- TODO 5: petName (string) ---
check(
  "TODO 5: petName holds text and is printed",
  typeof petName === "string" && petName.trim().length > 0 && wasPrinted(petName),
  'const petName = "Rex";  then print it.'
);

// --- TODO 6: print 7 + 5 ---
check(
  "TODO 6: you printed the answer to 7 + 5 (which is 12)",
  wasPrinted(12),
  "Try print(7 + 5); with no quotes."
);

// --- TODO 7: print 10 * 3 ---
check(
  "TODO 7: you printed the answer to 10 * 3 (which is 30)",
  wasPrinted(30),
  "Try print(10 * 3);"
);

// --- TODO 8: print 100 - 25 ---
check(
  "TODO 8: you printed the answer to 100 - 25 (which is 75)",
  wasPrinted(75),
  "Try print(100 - 25);"
);
