const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;

// Тіл ауыстыру (kk / ru / en)
let lang = "kk";
try { lang = localStorage.getItem("lang") || "kk"; } catch { }
const sel = $("#lang");
function setLang(l) {
  lang = l; root.lang = l; sel.value = l;
  $$("[data-i18n]").forEach(el => { const t = I18N[el.dataset.i18n]; if (t) el.textContent = t[l]; });
  $$("[data-i18n-aria]").forEach(el => { const v = I18N[el.dataset.i18nAria][l]; el.setAttribute("aria-label", v); el.title = v; });
  $$(".err").forEach(e => e.textContent = "");
  try { localStorage.setItem("lang", l); } catch { }
}
sel.addEventListener("change", () => setLang(sel.value));
setLang(lang);
$("#year").textContent = new Date().getFullYear();

// Ашық / қараңғы режим
try { root.dataset.theme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch { }
$(".theme").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch { }
});

// Мобильді мәзір
const burger = $(".burger"), nav = $("#nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => { if (e.target.tagName === "A") nav.classList.remove("open"); });

// Портфолионы санат бойынша сүзу
$$(".chip").forEach(btn => btn.addEventListener("click", () => {
  $$(".chip").forEach(b => b.classList.toggle("active", b === btn));
  $$(".item").forEach(it => { it.hidden = btn.dataset.filter !== "all" && it.dataset.cat !== btn.dataset.filter; });
}));

// Байланыс формасын тексеру (демонстрациялық)
const form = $("#contact-form");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const f = form.elements;
  const rules = [
    [f.name, v => v.trim().length >= 2, "e_name"],
    [f.email, v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), "e_email"],
    [f.msg, v => v.trim().length >= 10, "e_msg"]
  ];
  let ok = true;
  rules.forEach(([el, test, key]) => {
    const good = test(el.value);
    el.classList.toggle("bad", !good);
    el.parentElement.querySelector(".err").textContent = good ? "" : I18N[key][lang];
    ok = ok && good;
  });
  $(".ok", form).hidden = !ok;
  if (ok) form.reset();
});
