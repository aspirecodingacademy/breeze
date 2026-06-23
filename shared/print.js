/*
  print.js  —  your window to the page!
  ------------------------------------------------------
  You do NOT need to edit this file.

  Whenever you want to see something from your JavaScript, call print():

      print("Hello!");         // shows the word Hello!
      print(myName);           // shows whatever is inside myName
      print(2 + 2);            // shows 4

  Each thing you print appears as a new line on the page.
*/

function print(value) {
  const output = document.getElementById("output");
  if (!output) return;
  const line = document.createElement("div");
  line.className = "print-line";
  // Turn whatever was passed in into text the page can display.
  line.textContent = String(value);
  output.appendChild(line);
}
