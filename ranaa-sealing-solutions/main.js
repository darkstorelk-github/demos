// Home page: instant search and the table of all seals.
const box = $("search"), menu = $("suggestions");
let active = -1, results = [];
const SHOWN = 6;
let query = "";

function setActive(i) {
  active = i;
  [...menu.querySelectorAll("[role=option]")].forEach((o, n) => o.setAttribute("aria-selected", n === i));
  i < 0 ? box.removeAttribute("aria-activedescendant") : box.setAttribute("aria-activedescendant", `s${i}`);
  const r = results[Math.max(i, 0)];
  if (r) drawTo(r.product.size);
}
function suggest() {
  const text = box.value.trim();
  const all = search(text);
  results = all.slice(0, SHOWN);
  menu.replaceChildren(...results.map(({ product: p, vehicle }, i) => {
    const o = el("a", { id: `s${i}`, href: pageOf(p), tabIndex: -1, style: `--i:${i}` },
      el("strong", { textContent: p.code }),
      el("span", { textContent: `${sizeText(p)}, ${MATERIALS[p.material]}` }),
      ...(vehicle ? [el("small", { textContent: `Fits ${vehicle}` })] : []));
    o.setAttribute("role", "option");
    o.onmouseenter = () => setActive(i);
    return el("div", { className: "pick" }, o, copyButton(p.code));
  }));
  menu.hidden = !results.length;
  box.setAttribute("aria-expanded", !menu.hidden);
  setActive(-1);
  $("hint").textContent = !text ? "" : all.length ? `${all.length} ${all.length === 1 ? "seal" : "seals"} found` : "Nothing in the list matches that.";
  // With no match, the WhatsApp button asks about what was typed
  const none = text && !all.length;
  $("ask").textContent = none ? "Ask for it on WhatsApp" : "Contact us on WhatsApp";
  $("ask").href = waLink(none ? `Hello, do you have this oil seal: ${text}?` : "Hello, I need help finding an oil seal.");
}
function closeMenu() { menu.hidden = true; box.setAttribute("aria-expanded", false); setActive(-1); }
menu.addEventListener("mouseleave", () => setActive(-1));
box.addEventListener("input", suggest);
box.addEventListener("focus", suggest);
box.addEventListener("keydown", e => {
  if (e.key === "Escape") return closeMenu();
  if (!results.length || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
  e.preventDefault();
  if (menu.hidden) suggest();
  const n = results.length, step = e.key === "ArrowDown" ? 1 : -1;
  setActive(active < 0 ? (step > 0 ? 0 : n - 1) : (active + step + n) % n);
});
$("search-form").addEventListener("submit", e => {
  e.preventDefault();
  const text = box.value.trim(), all = search(text);
  if (!text) return box.focus();
  const chosen = document.activeElement === box && active >= 0;
  if (chosen || all.length === 1) { location.href = pageOf((chosen ? results[active] : all[0]).product); return; }
  if (!all.length) return;
  // Several seals match: show them all in the table
  query = text;
  ["kind", "type", "material"].forEach(i => $(i).value = "");
  closeMenu();
  renderRows();
  $("stock").scrollIntoView();
});
document.addEventListener("pointerdown", e => { if (!$("search-form").contains(e.target)) closeMenu(); });

// Table
const options = (id, list) => list.forEach(([value, label]) => $(id).append(new Option(label, value)));
options("kind", [...new Set(PRODUCTS.flatMap(p => p.fits.map(f => f.kind)))].map(k => [k, k]));
options("type", Object.entries(TYPES));
options("material", Object.entries(MATERIALS));
function renderRows() {
  $("filtered").hidden = !query;
  $("filtered-text").textContent = `Results for "${query}"`;
  const found = (query ? search(query).map(r => r.product) : PRODUCTS).filter(p =>
    (!$("kind").value || p.fits.some(f => f.kind === $("kind").value)) &&
    (!$("type").value || p.type === $("type").value) &&
    (!$("material").value || p.material === $("material").value));
  $("rows").replaceChildren(...found.map((p, i) => {
    const btn = el("button", { type: "button", className: "add", textContent: "Add" });
    btn.setAttribute("aria-label", `Add ${p.code}`);
    btn.onclick = () => { add(p); btn.textContent = "Added"; setTimeout(() => btn.textContent = "Add", 1400); };
    const row = el("tr", {}, el("td", {}, el("a", { href: pageOf(p), textContent: p.code }), el("small", { textContent: typeName(p) })),
      el("td", { textContent: sizeText(p) }), el("td", { className: "wide", textContent: MATERIALS[p.material] }), el("td", {}, btn));
    row.style.setProperty("--i", i);
    return row;
  }));
  $("empty").hidden = found.length > 0;
}
["kind", "type", "material"].forEach(i => $(i).addEventListener("input", renderRows));

$("show-all").onclick = () => { query = ""; renderRows(); };

$("ask").href = waLink("Hello, I need help finding an oil seal.");
renderRows();
drawTo([35, 52, 7]);

// Until the visitor touches the search, it types a few examples and the drawing follows
const examples = ["35 52 7", "OS-50-72", "scooter", "20 35 7"];
let demo;
function stopDemo() { clearTimeout(demo); demo = null; box.placeholder = "35 52 7"; }
function typeExample(n, letters) {
  const text = examples[n % examples.length];
  box.placeholder = text.slice(0, letters);
  if (letters < text.length) { demo = setTimeout(typeExample, 90, n, letters + 1); return; }
  const hit = search(text)[0];
  if (hit) drawTo(hit.product.size);
  if (n < examples.length * 2) demo = setTimeout(typeExample, 2600, n + 1, 1);
}
if (!still.matches) {
  demo = setTimeout(typeExample, 2600, 1, 1);
  box.addEventListener("focus", stopDemo, { once: true });
}

// Footer links open the list with one choice already made
const wanted = new URLSearchParams(location.search);
for (const id of ["kind", "material"]) {
  const value = wanted.get(id);
  if (value && [...$(id).options].some(o => o.value === value)) { $(id).value = value; renderRows(); }
}

const asked = new URLSearchParams(location.search).get("q");
if (asked) { box.value = asked; box.focus(); suggest(); }

// Measuring steps: the one in the middle of the screen lights up its part of the drawing
const steps = [...document.querySelectorAll(".measure li")];
const story = new IntersectionObserver(list => list.forEach(e => {
  if (!e.isIntersecting) return;
  steps.forEach(n => n.classList.toggle("on", n === e.target));
  document.querySelector(".measure").dataset.step = steps.indexOf(e.target);
}), { rootMargin: "-49% 0px -49%" });
steps.forEach(n => story.observe(n));
