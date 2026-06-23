// Chapter 6 — Lists  (ANSWER)

// TODO 1
function firstItem(list) {
  return list[0];
}
const first = firstItem(["apple", "banana", "cherry"]);
print(first);

// TODO 2
function lastItem(list) {
  return list[list.length - 1];
}
const last = lastItem(["apple", "banana", "cherry"]);
print(last);

// TODO 3
function howMany(list) {
  return list.length;
}
const count = howMany(["apple", "banana", "cherry"]);
print(count);

// TODO 4
function sumList(numbers) {
  let total = 0;
  for (const number of numbers) {
    total = total + number;
  }
  return total;
}
const total = sumList([1, 2, 3, 4]);
print(total);

// TODO 5
function biggestInList(numbers) {
  let biggest = numbers[0];
  for (const number of numbers) {
    if (number > biggest) {
      biggest = number;
    }
  }
  return biggest;
}
const biggest = biggestInList([3, 9, 2, 7]);
print(biggest);

// TODO 6
function doubleAll(numbers) {
  const result = [];
  for (const number of numbers) {
    result.push(number * 2);
  }
  return result;
}
const doubled = doubleAll([1, 2, 3]);
print(doubled);

// TODO 7
function addItem(list, item) {
  list.push(item);
  return list;
}
const updated = addItem(["a"], "b");
print(updated);

// TODO 8
const myFavorites = ["pizza", "soccer", "drawing"];
for (const favorite of myFavorites) {
  print(favorite);
}
