// Product page: product.html?code=...
const product = byCode(new URLSearchParams(location.search).get("code"));
$("found").hidden = !product;
$("missing").hidden = !!product;
if (product) {
  document.title = `${product.code}, ${SHOP.name}`;
  $("code").textContent = product.code;
  $("code").after(copyButton(product.code));
  $("facts").append(...[["Shaft", `${product.size[0]} mm`], ["Housing", `${product.size[1]} mm`], ["Width", `${product.size[2]} mm`],
    ["Type", typeName(product)], ["Material", MATERIALS[product.material]]]
    .map(([k, v]) => el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v }))));
  drawTo(product.size);
  $("add").onclick = () => { add(product); $("list").showModal(); };
  $("ask").href = waLink(`Hello, is oil seal ${product.code} (${sizeText(product)} mm) available?`);

  const kinds = [...new Set(product.fits.map(f => f.kind))];
  $("no-fits").hidden = kinds.length > 0;
  $("fits").append(...kinds.map(kind => el("section", { className: "kind" }, el("h3", { textContent: kind }),
    el("ul", {}, ...product.fits.filter(f => f.kind === kind).map(f => el("li", {},
      el("a", { href: `index.html?q=${encodeURIComponent(f.vehicle)}`, textContent: f.vehicle, title: "See every seal for this vehicle" }),
      el("span", { textContent: f.part })))))));

  const others = PRODUCTS.filter(p => p !== product && p.size.join() === product.size.join());
  $("same").hidden = !others.length;
  $("others").append(...others.map(p => el("li", {}, el("a", { href: pageOf(p), textContent: p.code }), ` ${typeName(p)}, ${MATERIALS[p.material]}`)));
}
