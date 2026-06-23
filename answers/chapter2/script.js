// Chapter 2 — Variables Inside Functions  (ANSWER)

// TODO 1
function boxArea(width, height) {
  const area = width * height;
  return area;
}
const area = boxArea(3, 4);
print(area);

// TODO 2
function addThenDouble(a, b) {
  const sum = a + b;
  return sum * 2;
}
const doubled = addThenDouble(2, 3);
print(doubled);

// TODO 3
function averageOfTwo(a, b) {
  const total = a + b;
  return total / 2;
}
const average = averageOfTwo(4, 6);
print(average);

// TODO 4
function difference(a, b) {
  const gap = a - b;
  return gap;
}
const diff = difference(10, 3);
print(diff);

// TODO 5
function fullName(first, last) {
  const name = first + " " + last;
  return name;
}
const name = fullName("Ada", "Lovelace");
print(name);

// TODO 6
function greeting(name) {
  const message = "Hello, " + name + "!";
  return message;
}
const hello = greeting("Sam");
print(hello);

// TODO 7
function loudName(name) {
  return name.toUpperCase();
}
const loud = loudName("sam");
print(loud);

// TODO 8
function nameLength(name) {
  return name.length;
}
const howLong = nameLength("hello");
print(howLong);
