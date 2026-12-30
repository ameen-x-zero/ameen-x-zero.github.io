// Statement counts (NCSS) from the PMD reports in github.com/ameen-x-zero/3
const before = [["LibraryManager", 202]];
const after = [
  ["LibraryManager", 63], ["LoanService", 57], ["CatalogService", 39], ["MemberService", 22],
  ["ReservationService", 22], ["NotificationService", 19], ["BorrowingPolicy", 16], ["FineService", 16],
];
const stage = document.getElementById("stage");
const state = document.getElementById("state");
const toggle = document.getElementById("toggle");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let split = false;

function draw() {
  const available = stage.clientWidth;
  const pitch = available < 620 ? 13 : 16;
  stage.className = "stage " + (split ? "after" : "before");
  stage.replaceChildren(...(split ? after : before).map(([name, count]) => {
    const group = document.createElement("div");
    group.className = "group";
    const label = document.createElement("p");
    const size = document.createElement("b");
    size.textContent = count;
    label.append(name + " ", size);
    const cells = document.createElement("div");
    cells.className = "cells";
    cells.setAttribute("aria-hidden", "true");
    const cols = split ? Math.max(8, Math.ceil(Math.sqrt(count * 1.6))) : Math.floor((available + 3) / pitch);
    cells.style.setProperty("--cols", cols);
    for (let i = 0; i < count; i++) cells.append(document.createElement("i"));
    group.append(label, cells);
    return group;
  }));
}

const positions = () => [...stage.querySelectorAll("i")].map((el) => el.getBoundingClientRect());

toggle.addEventListener("click", () => {
  const from = positions();
  split = !split;
  draw();
  state.textContent = split
    ? "Eight classes with one job each. LibraryManager is down to 63 statements."
    : "One class doing every job in a library system: 202 statements.";
  toggle.textContent = split ? "Put it back" : "Extract classes";
  if (calm.matches) return;
  const to = positions();
  stage.querySelectorAll("i").forEach((el, i) => {
    const start = from[i];
    const frames = start
      ? [{ transform: `translate(${start.x - to[i].x}px, ${start.y - to[i].y}px)` }, { transform: "none" }]
      : [{ opacity: 0 }, { opacity: 1 }];
    el.animate(frames, { duration: 650, delay: i * 1.2, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" });
  });
});

let width = 0;
new ResizeObserver(() => {
  if (stage.clientWidth === width) return;
  width = stage.clientWidth;
  draw();
}).observe(stage);
toggle.hidden = false;
