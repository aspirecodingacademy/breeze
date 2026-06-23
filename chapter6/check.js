/*
  check.js for Chapter 6
  ----------------------
  Decides what turns ✅ or ❌ in your checklist.
  You don't need to read or change this — just do the TODOs in script.js!
*/

const printedLines = Array.from(document.querySelectorAll("#output .print-line"))
  .map((el) => el.textContent.trim());

// Compare two lists for equality (same items, same order).
function sameList(a, b) {
  return (
    Array.isArray(a) && Array.isArray(b) &&
    a.length === b.length &&
    a.every((value, i) => value === b[i])
  );
}

// --- TODO 1: firstItem ---
check(
  "TODO 1: firstItem(list) returns the first item",
  typeof firstItem === "function" &&
    firstItem(["a", "b", "c"]) === "a" && firstItem([10, 20]) === 10,
  "Return list[0];"
);

// --- TODO 2: lastItem ---
check(
  "TODO 2: lastItem(list) returns the last item",
  typeof lastItem === "function" &&
    lastItem(["a", "b", "c"]) === "c" && lastItem([10, 20]) === 20,
  "Return list[list.length - 1];"
);

// --- TODO 3: howMany ---
check(
  "TODO 3: howMany(list) returns how many items are in the list",
  typeof howMany === "function" &&
    howMany(["a", "b", "c"]) === 3 && howMany([]) === 0,
  "Return list.length;"
);

// --- TODO 4: sumList ---
check(
  "TODO 4: sumList(numbers) adds up all the numbers",
  typeof sumList === "function" &&
    sumList([1, 2, 3, 4]) === 10 && sumList([10, 20]) === 30,
  "Loop over the list with for...of, adding each number to a total."
);

// --- TODO 5: biggestInList ---
check(
  "TODO 5: biggestInList(numbers) returns the largest number",
  typeof biggestInList === "function" &&
    biggestInList([3, 9, 2, 7]) === 9 && biggestInList([5, 1]) === 5,
  "Keep track of the biggest you've seen as you loop."
);

// --- TODO 6: doubleAll ---
check(
  "TODO 6: doubleAll(numbers) returns a new list with each number doubled",
  typeof doubleAll === "function" &&
    sameList(doubleAll([1, 2, 3]), [2, 4, 6]) &&
    sameList(doubleAll([5, 10]), [10, 20]),
  "Make an empty list, then push each number * 2 into it."
);

// --- TODO 7: addItem ---
check(
  "TODO 7: addItem(list, item) adds the item to the end and returns the list",
  typeof addItem === "function" &&
    sameList(addItem(["a"], "b"), ["a", "b"]) &&
    sameList(addItem([1, 2], 3), [1, 2, 3]),
  "Use list.push(item); then return list;"
);

// --- TODO 8: myFavorites list printed ---
const favsOk =
  typeof myFavorites !== "undefined" &&
  Array.isArray(myFavorites) &&
  myFavorites.length >= 3 &&
  myFavorites.every((item) => printedLines.includes(String(item)));
check(
  "TODO 8: myFavorites has 3+ items and you printed each one",
  favsOk,
  "Make a list of 3+ things, then loop with for...of and print each item."
);
