const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Typing effect
if (!calm) document.querySelectorAll(".typing").forEach(el => {
  const words = el.dataset.words.split("|");
  let w = 0, n = words[0].length, step = -1;
  (function tick() {
    n += step;
    el.textContent = words[w].slice(0, n);
    let wait = step < 0 ? 40 : 90;
    if (n === words[w].length) { step = -1; wait = 1600; }
    else if (n === 0) { step = 1; w = (w + 1) % words.length; }
    setTimeout(tick, wait);
  })();
});

// Project notebook: show one page at a time
const pages = document.querySelectorAll(".page");
let current = 0;
function show(i) {
  current = (i + pages.length) % pages.length;
  pages.forEach((p, j) => p.classList.toggle("on", j === current));
}
document.documentElement.classList.add("js");
document.querySelector(".arrows").hidden = false;
document.getElementById("prev").onclick = () => show(current - 1);
document.getElementById("next").onclick = () => show(current + 1);
show(0);
