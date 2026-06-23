/*
  sidebar.js  —  the chapter sidebar.
  You do NOT need to edit this file.

  Drop one line into a chapter page and a list of chapters appears down
  the left side:

      <script src="../shared/sidebar.js"></script>
*/

// The whole course, in order. Set ready:false for chapters not built yet —
// they show in the list but are greyed out and not clickable.
const BREEZE_CHAPTERS = [
  { n: 0, title: "Super Basic JavaScript", ready: true },
  { n: 1, title: "Functions", ready: true },
  { n: 2, title: "Variables Inside Functions", ready: true },
  { n: 3, title: "If / Else", ready: true },
  { n: 4, title: "CSS Basics", ready: true },
  { n: 5, title: "For Loop", ready: true },
  { n: 6, title: "Lists", ready: true },
  { n: 7, title: "More Complex CSS", ready: true },
];

(function setUpSidebar() {
  // Which chapter is this page? Read it from the address.
  const match = window.location.pathname.match(/chapter(\d+)/);
  const currentN = match ? Number(match[1]) : -1;

  // Inject the sidebar's styles once.
  const style = document.createElement("style");
  style.textContent = `
    body { padding-left: 232px; }
    .breeze-sidebar {
      position: fixed; top: 0; left: 0; bottom: 0; width: 200px;
      background: #1f2937; color: #e5e7eb; overflow-y: auto;
      padding: 16px 0; box-sizing: border-box;
      font-family: -apple-system, "Segoe UI", Arial, sans-serif;
    }
    .breeze-sidebar .brand {
      font-weight: 700; font-size: 18px; color: #fff;
      padding: 4px 16px 14px;
    }
    .breeze-sidebar a, .breeze-sidebar span.coming {
      display: block; padding: 10px 16px; font-size: 14px;
      color: #cbd5e1; text-decoration: none; border-left: 4px solid transparent;
    }
    .breeze-sidebar a:hover { background: #374151; color: #fff; }
    .breeze-sidebar a.current {
      background: #111827; color: #fff; border-left-color: #38bdf8;
      font-weight: 600;
    }
    .breeze-sidebar span.coming { color: #6b7280; cursor: default; }
    .breeze-sidebar .num { color: #9ca3af; margin-right: 6px; }
  `;
  document.head.appendChild(style);

  // Build the sidebar.
  const bar = document.createElement("nav");
  bar.className = "breeze-sidebar";

  const brand = document.createElement("div");
  brand.className = "brand";
  brand.textContent = "🌬️ Breeze";
  bar.appendChild(brand);

  for (const chapter of BREEZE_CHAPTERS) {
    if (chapter.ready) {
      const link = document.createElement("a");
      link.href = "../chapter" + chapter.n + "/index.html";
      if (chapter.n === currentN) link.className = "current";
      link.innerHTML =
        '<span class="num">' + chapter.n + "</span>" + chapter.title;
      bar.appendChild(link);
    } else {
      const item = document.createElement("span");
      item.className = "coming";
      item.innerHTML =
        '<span class="num">' + chapter.n + "</span>" +
        chapter.title + " (soon)";
      bar.appendChild(item);
    }
  }

  document.body.insertBefore(bar, document.body.firstChild);
})();
