// Shared by both pages: shop details, drawing, search and the customer's list.
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const sizeText = p => p.size.join(" × ");
const typeName = p => TYPES[p.type];
const pageOf = p => `product.html?code=${encodeURIComponent(p.code)}`;
const waLink = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

document.querySelectorAll("[data-shop]").forEach(n => { const v = SHOP[n.dataset.shop]; if (v) n.textContent = v; });
document.title = SHOP.name;
if ($("wa")) $("wa").href = waLink("Hello, I need help finding an oil seal.");

// Button that copies a product code
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const t = el("textarea", { value: text });
  document.body.append(t);
  t.select();
  const ok = document.execCommand("copy");
  t.remove();
  return ok;
}
function copyButton(code) {
  const b = el("button", { type: "button", className: "copy", textContent: "Copy code" });
  b.setAttribute("aria-label", `Copy code ${code}`);
  b.onclick = async () => {
    b.textContent = await copyText(code) ? "Copied" : "Not copied";
    setTimeout(() => b.textContent = "Copy code", 1500);
  };
  return b;
}

// Drawing: the front view and side section share one scale, so proportions are true
const still = matchMedia("(prefers-reduced-motion: reduce)");
let shown = null, frame;
function draw([d, D, b], entering = false) {
  const R = 95 + 105 * Math.min(D, 130) / 130, k = R / (D / 2), r = d / 2 * k;
  const cx = 215, cy = 225, wall = R - r, w = Math.min(b * k, 130), x = 480, t = Math.min(wall, w) * .2;
  const spring = r + wall * .3;
  // Half section: L-shaped case with a lip reaching down to the shaft
  const section = s => {
    const y = v => cy + s * v;
    return `<path style="fill:var(--seal)" d="M${x} ${y(R)}H${x + w}V${y(R - t)}H${x + t}V${y(r + wall * .45)}L${x + w * .8} ${y(r + wall * .38)}V${y(r + wall * .12)}L${x + w * .55} ${y(r)}L${x + t} ${y(r + wall * .28)}H${x}Z"/>
      <circle cx="${x + w * .62}" cy="${y(r + wall * .47)}" r="${Math.max(2, t * .6)}" style="fill:var(--field);stroke:var(--seal)" stroke-width="2"/>`;
  };
  const n = v => +v.toFixed(1);
  // Marking moulded into the rubber, repeated around the ring like on a real seal
  const mark = `${SHOP.name}  ${n(d)}-${n(D)}-${n(b)}  `.repeat(2), markR = r + wall * .58, round = 2 * Math.PI * markR;
  const markSize = Math.min(wall * .3, round / mark.length / .62);
  const label = mark.replace(/[&<>]/g, c => `&#${c.charCodeAt(0)};`);
  // The drawing is rebuilt while it changes, so the turn carries on from the clock
  const turn = `animation-delay:-${(performance.now() / 1000).toFixed(3)}s`;
  $("drawing").classList.toggle("entering", entering);
  $("drawing").innerHTML = `
    <g class="front"><g class="turning" style="${turn}">
      <circle cx="${cx}" cy="${cy}" r="${(R + r) / 2}" fill="none" style="stroke:var(--seal)" stroke-width="${wall}"/>
      <circle cx="${cx}" cy="${cy}" r="${spring}" fill="none" style="stroke:var(--spring)" stroke-width="${Math.max(2, wall * .09)}" stroke-dasharray="3 2"/>
      <path id="mark" fill="none" d="M${cx - markR} ${cy}a${markR} ${markR} 0 1 1 ${2 * markR} 0a${markR} ${markR} 0 1 1 ${-2 * markR} 0"/>
      <text style="font-size:${markSize}px;fill:var(--mark)"><textPath href="#mark" textLength="${round * .99}" xml:space="preserve">${label}</textPath></text>
    </g></g>
    <rect class="shaft" x="${x - 25}" y="${cy - r}" width="${w + 50}" height="${2 * r}" style="fill:var(--shaft)"/>
    <g class="half lower">${section(1)}</g><g class="half upper">${section(-1)}</g>
    <g class="sizes" style="stroke:var(--ink)" stroke-width="2">
      <path d="M${cx - r} ${cy}H${cx + r}M${cx - r} ${cy - 9}v18M${cx + r} ${cy - 9}v18"/>
      <path d="M${cx - R} ${cy + R + 28}H${cx + R}M${cx - R} ${cy + R + 19}v18M${cx + R} ${cy + R + 19}v18"/>
      <path d="M${x} ${cy + R + 28}H${x + w}M${x} ${cy + R + 19}v18M${x + w} ${cy + R + 19}v18"/>
    </g>
    <g class="sizes" text-anchor="middle">
      <text x="${cx}" y="${cy - 14}">Shaft ${n(d)}</text>
      <text x="${cx}" y="${cy + R + 60}">Housing ${n(D)}</text>
      <text x="${x + w / 2}" y="${cy + R + 60}">Width ${n(b)}</text>
    </g>`;
}
function drawTo(size) {
  cancelAnimationFrame(frame);
  if (!shown || still.matches) { const first = !shown; shown = size; return draw(size, first); }
  const from = shown, t0 = performance.now();
  (function step(now) {
    const p = Math.min(1, Math.max(0, (now - t0) / 350)), e = 1 - (1 - p) ** 3;
    shown = size.map((v, i) => from[i] + (v - from[i]) * e);
    draw(shown);
    if (p < 1) frame = requestAnimationFrame(step);
  })(t0);
}

// Search by code, size or vehicle. Returns [{ product, vehicle }], best match first.
const plain = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function search(text) {
  const words = text.toLowerCase().replace(/(\d)\s*[x×*]\s*(?=\d)/g, "$1 ").split(/[\s,]+/).filter(Boolean);
  if (!words.length) return [];
  const numeric = words.every(w => /^\d+(\.\d+)?$/.test(w));
  const code = plain(text);
  return PRODUCTS.map(product => {
    const sizes = product.size.map(String);
    const own = `${product.code} ${sizes.join(" ")} ${typeName(product)} ${MATERIALS[product.material]}`.toLowerCase();
    const fit = product.fits.find(f => words.some(w => !own.includes(w) && f.vehicle.toLowerCase().includes(w)) &&
      words.every(w => `${own} ${f.vehicle} ${f.kind} ${f.part}`.toLowerCase().includes(w)));
    let score = 0;
    if (code && plain(product.code) === code) score = 100;
    else if (numeric && words.length <= 3 && words.every((w, i) => i < words.length - 1 ? sizes[i] === w : sizes[i].startsWith(w))) score = 90;
    else if (code && plain(product.code).startsWith(code)) score = 80;
    else if (numeric && words.length === 1 && sizes.includes(words[0])) score = 70;
    else if (fit) score = 60;
    else if (!numeric && (words.every(w => own.includes(w)) || plain(product.code).includes(code))) score = 50;
    else if (!numeric && product.fits.some(f => words.every(w => `${own} ${f.kind} ${f.part}`.toLowerCase().includes(w)))) score = 40;
    return { product, vehicle: score === 60 ? fit.vehicle : "", score };
  }).filter(r => r.score).sort((a, b) => b.score - a.score);
}

// Footer, the same on every page
const ICONS = {
  Instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.9 7.1h.01"/>',
  Facebook: '<path d="M14 21v-7.5h2.7l.5-3.3H14V8.1c0-1 .4-1.8 1.9-1.8h1.5V3.4c-.6-.1-1.4-.2-2.2-.2-2.5 0-4.2 1.5-4.2 4.3v2.7H8.2v3.3H11V21Z"/>',
  WhatsApp: '<path d="M3.5 20.5l1.2-4.3a8.5 8.5 0 1 1 3.2 3.1Z"/><path d="M8.9 8.3c-.5 2.9 3.6 7 6.5 6.6l.8-1.7-2-1.1-1 .9c-1-.4-1.8-1.3-2.2-2.2l.9-1-1-2Z"/>'
};
// An account without a link in shop.js is shown but cannot be clicked
function footLink(text, href) {
  const a = el("a", { textContent: text });
  if (href) a.href = href;
  if (href && href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
}
function social(name, href) {
  const a = footLink("", href);
  a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  a.append(name);
  return a;
}
const footColumn = (title, links) => el("div", {}, el("h3", { textContent: title }), el("ul", {}, ...links.map(l => el("li", {}, l))));
const hello = waLink("Hello, I need help finding an oil seal.");
document.body.append(el("footer", { className: "foot" }, el("div", { className: "wrap" },
  el("img", { className: "logo foot-logo", src: "IMAGES/logo.png", alt: "RANAA SEALING SOLUTIONS" }),
  el("p", { className: "foot-note", textContent: "Compare the size with your old seal before fitting. Working temperatures are typical and depend on the maker, the oil and the shaft speed." }),
  el("div", { className: "foot-columns" },
    footColumn("Seals by vehicle", [...new Set(PRODUCTS.flatMap(p => p.fits.map(f => f.kind)))].map(k => footLink(k, `index.html?kind=${encodeURIComponent(k)}#stock`))),
    footColumn("Seals by material", Object.entries(MATERIALS).map(([k, v]) => footLink(v, `index.html?material=${k}#stock`))),
    footColumn("Help", [footLink("How to measure", "index.html#measure"), footLink("Choose the rubber", "index.html#materials"), footLink("Contact", "index.html#contact")]),
    footColumn("Follow and message", [social("Instagram", SHOP.instagram), social("Facebook", SHOP.facebook), social("WhatsApp", hello)])),
  el("div", { className: "foot-end" },
    el("span", { textContent: `Copyright © ${new Date().getFullYear()} ${SHOP.name}. All rights reserved.` }),
    el("span", {}, "Website by ", el("a", { className: "maker", href: "https://www.darkstore.lk", target: "_blank", rel: "noopener", textContent: "DARKSTORE SOFTWARE SOLUTIONS" })),
    el("a", { href: "#", textContent: "Back to top" })))));

// My list: [{ code, qty }]
document.body.append(el("dialog", { id: "list", innerHTML: `
  <div class="list-head"><h2 id="list-title">My list</h2><button type="button" id="close" class="plain">Close</button></div>
  <p id="list-empty">Nothing here yet. Add a seal, then send the whole list in one message.</p>
  <ul id="items"></ul>
  <a class="btn" id="send" target="_blank" rel="noopener">Send list on WhatsApp</a>` }));
$("list").setAttribute("aria-labelledby", "list-title");
const byCode = code => PRODUCTS.find(p => p.code === code);
let items = [];
try { items = (JSON.parse(localStorage.getItem("seal-codes")) || []).filter(i => byCode(i.code)); } catch {}
function save() { try { localStorage.setItem("seal-codes", JSON.stringify(items)); } catch {} renderList(); }
function add(product) {
  const hit = items.find(i => i.code === product.code);
  hit ? hit.qty++ : items.push({ code: product.code, qty: 1 });
  save();
}
function renderList() {
  $("count").textContent = items.reduce((n, i) => n + i.qty, 0);
  $("list-empty").hidden = items.length > 0;
  $("send").hidden = !items.length;
  $("send").href = waLink("Hello, I am looking for these oil seals:\n" + items.map(i => {
    const p = byCode(i.code);
    return `${i.qty} pcs, ${p.code}, ${sizeText(p)} mm, ${MATERIALS[p.material]}`;
  }).join("\n"));
  $("items").replaceChildren(...items.map(i => {
    const p = byCode(i.code);
    const qty = el("input", { type: "number", min: 1, value: i.qty });
    qty.setAttribute("aria-label", `Quantity of ${p.code}`);
    qty.onchange = () => { i.qty = Math.max(1, Math.round(+qty.value) || 1); save(); };
    const rm = el("button", { type: "button", className: "plain", textContent: "Remove", onclick: () => { items = items.filter(x => x !== i); save(); } });
    return el("li", {}, el("div", {}, el("strong", { textContent: p.code }), el("small", { textContent: `${sizeText(p)}, ${MATERIALS[p.material]}` })), qty, rm);
  }));
}
document.querySelector("[data-open-list]").onclick = () => $("list").showModal();
$("close").onclick = () => $("list").close();
$("list").onclick = e => { if (e.target === $("list")) $("list").close(); };
renderList();

// Lines and bars draw themselves the first time they are scrolled into view
if (!still.matches) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove("waiting"); seen.unobserve(e.target); }
  }), { threshold: 0, rootMargin: "0px 0px -18%" });
  document.querySelectorAll(".track, .scroll").forEach(n => { n.classList.add("waiting"); seen.observe(n); });
}

// Scroll progress for the transitions in style.css
if (!still.matches) {
  const top = document.querySelector(".top"), parts = [...document.querySelectorAll("body > section, .fit-wrap")];
  const clamp = v => Math.min(1, Math.max(0, v));
  let waiting = false;
  const measure = () => {
    waiting = false;
    const view = innerHeight;
    top.style.setProperty("--out", clamp((scrollY - Math.max(0, top.offsetHeight - view)) / view).toFixed(3));
    const boxes = parts.map(p => p.getBoundingClientRect());
    parts.forEach((p, i) => p.style.setProperty("--in", clamp((view - boxes[i].top) / Math.min(view * .6, boxes[i].height * .8)).toFixed(3)));
  };
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(measure); } };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  measure();
}
