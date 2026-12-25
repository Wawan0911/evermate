const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const rupiah = n => "Rp" + n.toLocaleString("id-ID");

$("#catalog").innerHTML = CATEGORIES.map(c => `
  <section class="shelf" id="${c.id}">
    <div class="head"><h2>✦ ${c.title}</h2><p>${c.desc}</p></div>
    <div class="grid">${PRODUCTS.filter(p => p.category === c.id).map(p => `
      <article class="card" data-name="${p.name.toLowerCase()}">
        <div class="photo"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
        <h3>${p.name}</h3>
        <strong>${rupiah(p.price)}</strong>
        <a class="btn small" href="${p.link}" target="_blank" rel="noopener noreferrer">Lihat Produk di Shopee</a>
      </article>`).join("")}
    </div>
  </section>`).join("");

$$("[data-social]").forEach(a => {
  a.href = SOCIAL[a.dataset.social];
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});

function toggle(btn, box, open = !box.classList.contains("open")) {
  box.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open);
}
const burger = $("#burger"), menu = $("#menu"), dropBtn = $("#dropBtn"),
      drop = $(".drop"), accBtn = $("#accBtn"), accBox = $("#accBox");
burger.onclick = () => toggle(burger, menu);
dropBtn.onclick = () => toggle(dropBtn, drop);
accBtn.onclick = () => toggle(accBtn, accBox);

document.addEventListener("click", e => {
  if (!e.target.closest(".drop")) toggle(dropBtn, drop, false);
  if (!e.target.closest(".account")) toggle(accBtn, accBox, false);
  if (e.target.closest("a[href^='#']")) {
    toggle(burger, menu, false);
    toggle(dropBtn, drop, false);
  }
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  toggle(burger, menu, false); toggle(dropBtn, drop, false); toggle(accBtn, accBox, false);
});

$("#search").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  let total = 0;
  $$(".shelf").forEach(s => {
    let found = 0;
    s.querySelectorAll(".card").forEach(c => {
      c.hidden = !c.dataset.name.includes(q);
      if (!c.hidden) found++;
    });
    s.hidden = !found;
    total += found;
  });
  $("#empty").hidden = total > 0;
});
$("#search").addEventListener("keydown", e => {
  if (e.key === "Enter") ($(".shelf:not([hidden])") || $("#empty")).scrollIntoView();
});

// tandai menu sesuai bagian yang sedang dilihat
window.addEventListener("scroll", () => {
  let now = "#beranda";
  ["tentang", "bantuan"].forEach(id => {
    if (document.getElementById(id).getBoundingClientRect().top < 250) now = "#" + id;
  });
  const inShop = $("#kategori").getBoundingClientRect().top < 250 && now === "#beranda";
  $$(".menu .link").forEach(l => l.classList.toggle("active",
    inShop ? l === dropBtn : l.getAttribute("href") === now));
}, { passive: true });
