/*
  check-lib.js  —  the friendly checker for Breeze
  ------------------------------------------------------
  You do NOT need to edit this file! It powers the green ✅ / red ❌
  panel that shows up at the bottom of your page.

  In each chapter's "check.js" you just call:

      check("My heading says hello", someCondition);

  ...as many times as you like. The panel draws itself automatically.
*/

// We collect every check here as the page loads.
const _breezeResults = [];

// Record one check. `passed` should be true or false.
// `hint` (optional) is a tip shown only when the check fails.
function check(label, passed, hint) {
  _breezeResults.push({ label: label, passed: !!passed, hint: hint || "" });
}

// Draws the results panel onto the page. Runs by itself after your
// check.js finishes, so you normally never call this yourself.
function _breezeReport() {
  const panel = document.createElement("div");
  panel.className = "breeze-check";

  const passedCount = _breezeResults.filter((r) => r.passed).length;
  const total = _breezeResults.length;
  const allPassed = total > 0 && passedCount === total;

  const header = document.createElement("div");
  header.className = "breeze-check-header " + (allPassed ? "all-pass" : "");
  header.textContent = allPassed
    ? "🎉 All done — everything is complete!"
    : "Checklist: " + passedCount + " / " + total;
  panel.appendChild(header);

  for (const result of _breezeResults) {
    const row = document.createElement("div");
    row.className = "breeze-check-row " + (result.passed ? "pass" : "fail");

    const icon = document.createElement("span");
    icon.className = "breeze-check-icon";
    icon.textContent = result.passed ? "✅" : "❌";
    row.appendChild(icon);

    const text = document.createElement("span");
    text.className = "breeze-check-label";
    text.textContent = result.label;
    if (!result.passed && result.hint) {
      const hint = document.createElement("span");
      hint.className = "breeze-check-hint";
      hint.textContent = " — " + result.hint;
      text.appendChild(hint);
    }
    row.appendChild(text);

    panel.appendChild(row);
  }

  document.body.appendChild(panel);
}

// Run the report once, right after the current scripts finish loading.
setTimeout(_breezeReport, 0);
