/*
  check.js for Chapter 2
  ----------------------
  Decides what turns ✅ or ❌ in your checklist.
  You don't need to read or change this — just do the TODOs in script.js!
*/

// --- TODO 1: boxArea ---
check(
  "TODO 1: boxArea(width, height) returns width * height",
  typeof boxArea === "function" && boxArea(3, 4) === 12 && boxArea(5, 2) === 10,
  "Inside: const area = width * height;  then return area;"
);

// --- TODO 2: addThenDouble ---
check(
  "TODO 2: addThenDouble(a, b) returns (a + b) doubled",
  typeof addThenDouble === "function" &&
    addThenDouble(2, 3) === 10 && addThenDouble(1, 1) === 4,
  "Inside: const sum = a + b;  then return sum * 2;"
);

// --- TODO 3: averageOfTwo ---
check(
  "TODO 3: averageOfTwo(a, b) returns the average of the two",
  typeof averageOfTwo === "function" &&
    averageOfTwo(4, 6) === 5 && averageOfTwo(10, 20) === 15,
  "Inside: const total = a + b;  then return total / 2;"
);

// --- TODO 4: difference ---
check(
  "TODO 4: difference(a, b) returns a - b",
  typeof difference === "function" &&
    difference(10, 3) === 7 && difference(5, 5) === 0,
  "Inside: const gap = a - b;  then return gap;"
);

// --- TODO 5: fullName ---
check(
  "TODO 5: fullName(first, last) returns the two names with a space",
  typeof fullName === "function" &&
    fullName("Ada", "Lovelace") === "Ada Lovelace" &&
    fullName("Sam", "Lee") === "Sam Lee",
  'Inside: const name = first + " " + last;  then return name;'
);

// --- TODO 6: greeting ---
let greetingOk = false;
if (typeof greeting === "function") {
  const a = greeting("Sam");
  const b = greeting("Kim");
  greetingOk =
    typeof a === "string" && a.includes("Sam") && a.includes("Hello") &&
    typeof b === "string" && b.includes("Kim");
}
check(
  "TODO 6: greeting(name) returns a hello message using the name",
  greetingOk,
  'Inside: const message = "Hello, " + name + "!";  then return message;'
);

// --- TODO 7: loudName ---
check(
  "TODO 7: loudName(name) returns the name in ALL CAPS",
  typeof loudName === "function" &&
    loudName("sam") === "SAM" && loudName("Kim") === "KIM",
  "Return name.toUpperCase();"
);

// --- TODO 8: nameLength ---
check(
  "TODO 8: nameLength(name) returns how many letters are in the name",
  typeof nameLength === "function" &&
    nameLength("hello") === 5 && nameLength("hi") === 2,
  "Return name.length;"
);
