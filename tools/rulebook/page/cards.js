const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const mapButtons = document.querySelectorAll("#setup .chip[data-n]");
for (const b of mapButtons)
  b.addEventListener("click", () => {
    for (const o of mapButtons) o.setAttribute("aria-pressed", String(o === b));
    for (const g of document.querySelectorAll("#mapfig .sp"))
      g.toggleAttribute("hidden", g.dataset.n !== b.dataset.n);
  });

const works = ["All", ...new Set(TILES.map((t) => t.work))];
let workSel = "All";
const tileTools = document.getElementById("tileTools");
tileTools.innerHTML = works
  .map(
    (w) =>
      `<button class="chip" type="button" data-w="${esc(w)}" aria-pressed="${w === "All"}">${esc(w)}</button>`,
  )
  .join("");
function drawTiles() {
  const list = TILES.filter((t) => workSel === "All" || t.work === workSel);
  document.getElementById("tileCount").textContent = list.length + " hexes";
  document.getElementById("tileGrid").innerHTML = list
    .map(
      (t) =>
        `<div class="tile"><span class="tland">${esc(t.land)}</span><div class="wbox"><span class="tname">${esc(t.work)}</span>${t.effect ? `<span class="eff">${t.effect}</span>` : ""}</div><span class="textra">${esc(t.extra)}</span></div>`,
    )
    .join("");
}
tileTools.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  workSel = b.dataset.w;
  for (const o of tileTools.querySelectorAll("button"))
    o.setAttribute("aria-pressed", String(o === b));
  drawTiles();
});
drawTiles();

let ageSel = "All",
  query = "";
const ageTools = document.getElementById("ageTools");
ageTools.innerHTML = ["All", 0, 1, 2, 3, 4, 5, 6]
  .map(
    (a) =>
      `<button class="chip" type="button" data-a="${a}" aria-pressed="${a === "All"}">${a === "All" ? "All ages" : "Age " + a}</button>`,
  )
  .join("");
function drawTech() {
  const q = query.trim().toLowerCase();
  const list = TECH.filter(
    (c) => (ageSel === "All" || String(c.age) === ageSel) && (!q || c.text.includes(q)),
  );
  document.getElementById("techCount").textContent = list.length ? list.length + " cards" : "";
  document.getElementById("techGrid").innerHTML = list.length
    ? list
        .map(
          (c) =>
            `<article class="card">${c.techs.map((t) => `<div class="tech"><span class="artframe"><img class="art" src="tech-pictures/small/${t.p}.webp" alt="${esc(t.n)}" width="200" height="136" loading="lazy"></span><div><span class="cardname">${esc(t.n)}</span><span class="eff">${t.e}</span></div></div>`).join("")}${c.unlocks.length ? `<p class="unl">Unlocks: ${esc(c.unlocks.join(", "))}</p>` : ""}<div class="foot"><span class="age" aria-label="Age ${c.age}">${c.age}</span><span>${c.rel.length ? esc(c.rel.join(" · ")) : "No related discoveries"}</span></div></article>`,
        )
        .join("")
    : '<p class="empty">No card matches.</p>';
}
ageTools.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  ageSel = b.dataset.a;
  for (const o of ageTools.querySelectorAll("button"))
    o.setAttribute("aria-pressed", String(o === b));
  drawTech();
});
document.getElementById("techSearch").addEventListener("input", (e) => {
  query = e.target.value;
  drawTech();
});
drawTech();
