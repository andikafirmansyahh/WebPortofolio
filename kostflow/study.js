const all = (s) => [...document.querySelectorAll(s)],
  pick = (s) => document.querySelector(s);
function lang(k) {
  document.documentElement.lang = k;
  all("[data-lang]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.lang === k),
  );
  all(".zoom").forEach((b) =>
    b.setAttribute(
      "aria-label",
      (k === "id" ? "Perbesar gambar " : "Enlarge image ") +
        b.querySelector("img").alt,
    ),
  );
  try {
    localStorage.setItem("portfolio.language", k);
  } catch {}
}
let pref = "id";
try {
  pref = localStorage.getItem("portfolio.language") || "id";
} catch {}
lang(
  (new URLSearchParams(location.search).get("lang") || pref) === "en"
    ? "en"
    : "id",
);
all("[data-lang]").forEach((b) => (b.onclick = () => lang(b.dataset.lang)));
function select(kind, panels, index) {
  all("[data-" + kind + "]").forEach((b, i) =>
    b.setAttribute("aria-pressed", index === i),
  );
  panels.forEach((p) => all(p).forEach((v, i) => (v.hidden = i !== index)));
}
all("[data-step]").forEach(
  (b, i) => (b.onclick = () => select("step", [".simView", ".fact"], i)),
);
all("[data-theme]").forEach(
  (b, i) => (b.onclick = () => select("theme", [".look"], i)),
);
const dlg = pick("dialog");
all(".zoom").forEach(
  (b) =>
    (b.onclick = () => {
      const source = b.querySelector("img");
      pick("dialog img").src = source.src;
      pick("dialog img").alt = source.alt;
      dlg.showModal();
    }),
);
dlg.onclick = (e) => {
  if (e.target === dlg || e.target.closest("button")) dlg.close();
};
