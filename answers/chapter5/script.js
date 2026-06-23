// Chapter 5 — For Loop  (ANSWER)

// TODO 1
function sumUpTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total = total + i;
  }
  return total;
}
const total = sumUpTo(5);
print(total);

// TODO 2
function multiplyAll(n) {
  let total = 1;
  for (let i = 1; i <= n; i++) {
    total = total * i;
  }
  return total;
}
const product = multiplyAll(4);
print(product);

// TODO 3
function sumRange(a, b) {
  let total = 0;
  for (let i = a; i <= b; i++) {
    total = total + i;
  }
  return total;
}
const rangeTotal = sumRange(2, 4);
print(rangeTotal);

// TODO 4
function repeatString(word, times) {
  let result = "";
  for (let i = 1; i <= times; i++) {
    result = result + word;
  }
  return result;
}
const repeated = repeatString("ab", 3);
print(repeated);

// TODO 5
function starsLine(n) {
  let result = "";
  for (let i = 1; i <= n; i++) {
    result = result + "*";
  }
  return result;
}
const stars = starsLine(4);
print(stars);

// TODO 6
function countToString(n) {
  let result = "";
  for (let i = 1; i <= n; i++) {
    result = result + i + " ";
  }
  return result;
}
const counted = countToString(3);
print(counted);

// TODO 7
for (let i = 1; i <= 4; i++) {
  print("Hi");
}

// TODO 8
for (let i = 1; i <= 5; i++) {
  print(i);
}
