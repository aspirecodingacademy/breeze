// Chapter 3 — If / Else  (ANSWER)

// TODO 1
function isBig(n) {
  if (n >= 100) {
    return "big";
  } else {
    return "small";
  }
}
const bigOrSmall = isBig(150);
print(bigOrSmall);

// TODO 2
function isAdult(age) {
  if (age >= 18) {
    return true;
  } else {
    return false;
  }
}
const adult = isAdult(20);
print(adult);

// TODO 3
function passOrFail(score) {
  if (score >= 60) {
    return "pass";
  } else {
    return "fail";
  }
}
const result = passOrFail(80);
print(result);

// TODO 4
function compareToTen(n) {
  if (n > 10) {
    return "more";
  } else if (n < 10) {
    return "less";
  } else {
    return "equal";
  }
}
const compared = compareToTen(15);
print(compared);

// TODO 5
function describeNumber(n) {
  if (n > 0) {
    return "positive";
  } else if (n < 0) {
    return "negative";
  } else {
    return "zero";
  }
}
const description = describeNumber(-4);
print(description);

// TODO 6
function letterGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else {
    return "F";
  }
}
const grade = letterGrade(85);
print(grade);

// TODO 7
function isFreezing(temp) {
  if (temp <= 32) {
    return true;
  } else {
    return false;
  }
}
const freezing = isFreezing(20);
print(freezing);

// TODO 8
function biggerOf(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}
const bigger = biggerOf(8, 3);
print(bigger);
