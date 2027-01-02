import {
  A,
  I,
  $,
  $$,
  d,
  S,
  getPref,
  savePref,
  root,
  app,
  mobile,
  L,
  mail,
  ids,
  sections,
  rail,
  theme,
  footer,
  home,
  timeline,
  activity,
  snack,
  listNotes,
  notes,
  note,
  caseStudy,
  lost,
} from "./scripts/views.js";
import { modal, shut } from "./scripts/dialogs.js";
import { watchWorld, updateSky } from "./scripts/world.js";
import { bindContact } from "./scripts/contact.js";

let page = "",
  hits = 0,
  frame = null;
let manual = ["light", "dark"].includes(getPref("theme"));
const system = matchMedia("(prefers-color-scheme:light)");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
import { catalog, notePath, noteRoute, metaFor, website } from "./scripts/notes.js";
import { watchActivity, refreshActivity } from "./scripts/activity.js";
const hash = () =>
  (location.hash === "#main" ? "" : location.hash.slice(1)) || noteRoute(location.pathname) || "profile";
const initialTitle = "Andika Firmansyah | Front-End Web Developer";
const is404 = Boolean(document.body.dataset.missing);
const isCard = (v) => /^card[0-2]$/.test(v);
const routes = new Set([
  ...sections,
  ...ids,
  "catatan",
  ...catalog.flatMap((item, i) => (item.ready ? ["n" + i] : [])),
  "card0",
  "card1",
  "card2",
]);
history.scrollRestoration = "manual";
function navigation() {
  frame = null;
  let id =
    page === "profile"
      ? sections
          .filter((x) => document.getElementById(x)?.getBoundingClientRect().top < innerHeight * 0.33)
          .pop() || "profile"
      : ids.includes(page)
        ? "portofolio"
        : page === "lost"
          ? "profile"
          : "notes";
  const extent = document.documentElement.scrollHeight - innerHeight;
  if (page === "profile" && scrollY >= extent - 4) id = "contact";
  if (page === "profile" && scrollY < 2) id = "profile";
  id = { footer: "contact", activity: "skills", process: "about" }[id] || id;
  if (mobile() && !["profile", "portofolio", "about", "contact"].includes(id)) id = "menu";
  for (const el of $$("nav .navitem")) {
    const current = el.dataset.a === (id === "menu" ? "menu" : "go:" + id);
    el.classList.toggle("current", current);
    if (current) el.setAttribute("aria-current", "location");
    else el.removeAttribute("aria-current");
  }
  root.style.setProperty(
    "--read",
    Math.min(100, Math.max(0, (scrollY / Math.max(1, extent)) * 100)) + "%",
  );
}
function syncActivity() {
  const card = $("#activity");
  if (!card) return;
  const expanded = $("details", card)?.open,
    focus = card.contains(document.activeElement) ? document.activeElement.tagName : null;
  card.outerHTML = activity();
  const details = $("#activity details");
  if (details) details.open = !!expanded;
  if (focus) $("#activity " + focus)?.focus({ preventScroll: true });
}
let navSize;
function watchRail() {
  navSize?.disconnect();
  const nav = $("aside nav");
  function hint() {
    nav.classList.toggle("more-below", nav.scrollTop + nav.clientHeight < nav.scrollHeight - 1);
    nav.classList.toggle("more-above", nav.scrollTop > 1);
  }
  nav.addEventListener("scroll", hint, { passive: true });
  navSize = new ResizeObserver(hint);
  navSize.observe(nav);
  hint();
}

function schedule() {
  if (frame === null) frame = requestAnimationFrame(navigation);
}
function metadata() {
  const title =
    page === "profile"
      ? initialTitle
      : page === "lost"
        ? "404 · Andika Firmansyah"
        : $("main h1").textContent + " · Andika Firmansyah";
  document.title = title;
  $('meta[name="description"]').content =
    page === "profile"
      ? L(
          "Proyek, pengalaman, dan kontak Andika Firmansyah, mahasiswa Teknik Informatika ITERA dan Front-End Web Developer di Lampung.",
          "Projects, experience and contact details for Andika Firmansyah, an Informatics student at ITERA and front-end developer in Lampung.",
        )
      : $("main p")?.textContent || title;
  const meta = metaFor(page, S.lang);
  const canonical = website + (meta ? notePath(page) : "/");
  $('link[rel="canonical"]').href = canonical;
  $('meta[property="og:url"]').content = canonical;
  $('meta[property="og:type"]').content = meta?.article ? "article" : "website";
  $('meta[property="og:title"]').content = document.title = meta?.title || title;
  if (meta) $('meta[name="description"]').content = meta.description;
  $('meta[property="og:description"]').content = $('meta[name="description"]').content;
  $('meta[property="og:image"]').content = website + "/assets/v3/og-dark.png";
  $(".skip").href = location.pathname + "#main";
  $(".skip").textContent = L("Lewati navigasi", "Skip navigation");
}
function apply() {
  root.lang = S.lang;
  root.dataset.theme = S.theme;
  root.classList.toggle("paused", S.paused);
  root.classList.toggle("motion-enabled", !S.paused);
  const orb = $(".orb");
  if (orb) {
    let label = S.paused ? L("Putar animasi", "Play motion") : L("Jeda animasi", "Pause motion");
    orb.setAttribute("aria-label", label);
    orb.querySelector("span").textContent = label;
  }
  $('meta[name="theme-color"]').content = S.theme === "dark" ? "#100d19" : "#f8f7fc";
}
function render() {
  apply();
  let body =
    page === "profile"
      ? home()
      : ids.includes(page)
        ? caseStudy(ids.indexOf(page))
        : page === "catatan"
          ? notes()
          : page === "lost"
            ? lost()
            : note(+page.at(-1));
  app.innerHTML = rail() + `<main id="main" tabindex="-1">${body}${footer()}</main>`;
  $("nav").setAttribute("aria-label", L("Navigasi utama", "Main navigation"));
  $(".railbtn").setAttribute("aria-expanded", String(S.wide));
  $$(".step>button").forEach((x, i) => x.setAttribute("aria-expanded", String(i === S.step)));
  $$(".jourtabs button").forEach((x, i) => x.setAttribute("aria-pressed", String(i === S.journey)));
  if ($("#filter"))
    $("#filter").oninput = (e) => {
      S.filter = e.target.value;
      $("#results").innerHTML = listNotes(S.filter);
    };
  watchWorld();
  watchActivity(syncActivity);
  watchRail();
  $$(".step>button").forEach((x, i) => x.setAttribute("aria-controls", "step-panel-" + i));
  bindContact();
  metadata();
  navigation();
}
function noteRouteFromKey(v) {
  return v === "catatan" || /^n\d+$/.test(v);
}
function route(v, first = false) {
  const next = sections.includes(v) || isCard(v) ? "profile" : routes.has(v) ? v : "lost";
  if (!is404 && (noteRoute(location.pathname) || noteRouteFromKey(v)) && routes.has(v)) {
    const expected = notePath(v);
    if (location.pathname + location.hash !== expected)
      history.replaceState(history.state, "", expected);
  }
  if (next !== page) {
    page = next;
    render();
  }
  let target = isCard(v) ? $$(".project")[+v.at(-1)] : document.getElementById(v);
  if (page !== "profile" || v === "profile" || !target) {
    scrollTo(0, 0);
    target = $("main");
  } else target.scrollIntoView({ block: isCard(v) ? "center" : "start" });
  if (!first) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
  navigation();
}
function go(v) {
  if (!shut()) return;
  if (is404) {
    location.assign(notePath(v));
    return;
  }
  if (v !== hash() || history.state?.popup) {
    const url = notePath(v);
    if (history.state?.popup) history.replaceState({}, "", url);
    else history.pushState({}, "", url);
  }
  route(v);
}
function openDialog(key) {
  if (!shut()) return;
  if (!history.state?.popup) history.pushState({ popup: true }, "", location.href);
  modal(key, act);
}
function close() {
  if (!shut()) return false;
  if (history.state?.popup) {
    closing = true;
    history.back();
  }
  return true;
}
function changeTheme(t) {
  S.theme = t;
  apply();
  updateSky();
  for (const b of $$(".themer")) {
    const active = document.activeElement === b;
    const holder = document.createElement("template");
    holder.innerHTML = theme();
    const next = holder.content.firstElementChild;
    b.replaceWith(next);
    if (active) next.focus({ preventScroll: true });
  }
  if (ids.includes(page)) {
    let k = (t === "dark" ? ["night", "qnight", "budgetnight"] : ["home", "maker", "budget"])[
      ids.indexOf(page)
    ];
    $(".studyIntro .widepic").dataset.a = "pic:" + k;
    $(".studyIntro img").src =
      S.lang === "en" ? A[k].replace("studora/assets/id-", "studora/assets/en-") : A[k];
  }
}
function language() {
  const current = document.activeElement.dataset?.a;
  const anchor = document
    .elementFromPoint(innerWidth * 0.48, innerHeight * 0.42)
    ?.closest("section,article");
  const y = scrollY,
    delta = anchor?.getBoundingClientRect().top;
  const details = $$("details").map((x) => x.open);
  S.lang = S.lang === "en" ? "id" : "en";
  savePref("language", S.lang);
  render();
  $$("details").forEach((el, i) => (el.open = !!details[i]));
  const el = document.getElementById(anchor?.id);
  scrollTo(0, el ? scrollY + el.getBoundingClientRect().top - delta : y);
  if (current === "language")
    $$('[data-a="language"]')
      .find((b) => b.offsetWidth)
      ?.focus({ preventScroll: true });
  navigation();
}
function act(a) {
  const [type, arg] = a.split(":");
  if (type === "go") return go(arg);
  if (type === "close") return close();
  if (type === "theme") {
    if ($("#query")) close();
    manual = true;
    changeTheme(S.theme === "dark" ? "light" : "dark");
    savePref("theme", S.theme);
    return;
  }
  if (type === "language") {
    if (d.open && !close()) return;
    language();
    return;
  }
  if (type === "rail") {
    S.wide = !S.wide;
    $("aside").classList.toggle("wide", S.wide);
    savePref("rail", S.wide ? "wide" : "compact", true);
    const trigger = $(".railbtn"),
      label = S.wide ? L("Ciutkan", "Collapse") : L("Perluas", "Expand");
    trigger.setAttribute("aria-expanded", String(S.wide));
    trigger.title = label;
    trigger.setAttribute("aria-label", label);
    return;
  }
  if (type === "monitor") {
    if (++hits % 3 === 0) {
      snack("");
      openDialog("terminal");
    } else snack("Hello, visitor!");
    return;
  }
  if (type === "pause") {
    S.paused = !S.paused;
    savePref("motion", S.paused ? "off" : "on");
    apply();

    return;
  }
  if (type === "retrygit") {
    refreshActivity(syncActivity);
    return;
  }
  if (type === "step") {
    const selected = +arg;
    S.step = innerWidth <= 700 && S.step === selected ? -1 : selected;
    $$(".step").forEach((x, j) => {
      x.classList.toggle("selected", j === S.step);
      $("button", x).setAttribute("aria-expanded", String(j === S.step));
    });
    if (innerWidth <= 700) $$(".step>button")[selected].scrollIntoView({ block: "nearest" });
    return;
  }
  if (type === "journey") {
    S.journey = +arg;
    $("#experience").outerHTML = timeline();
    $$(".jourtabs button").forEach((x, i) => x.setAttribute("aria-pressed", String(i === S.journey)));
    $$(".jourtabs button")[S.journey].focus({ preventScroll: true });
    return;
  }
  if (type === "part") {
    document.getElementById("part" + arg).scrollIntoView();
    return;
  }
  if (a === "copy") {
    if (!navigator.clipboard) {
      prompt("Email", mail);
      return;
    }
    navigator.clipboard
      .writeText(mail)
      .then(() => snack(L("Email disalin", "Email copied")))
      .catch(() => prompt("Email", mail));
    return;
  }
  if (a === "resetfilter") {
    S.filter = "";
    $("#filter").value = "";
    $("#results").innerHTML = listNotes();
    $("#filter").focus();
    return;
  }
  if (a === "download") {
    close();
    $(".cv").click();
    return;
  }
  openDialog(a);
}
d.oncancel = (e) => {
  e.preventDefault();
  close();
};
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-a]");
  if (el) {
    if (el.matches("a") && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    e.preventDefault();
    act(el.dataset.a);
  } else if (e.target === d) {
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  } else if (e.target.closest(".skip")) {
    e.preventDefault();
    $("main").focus();
    scrollTo(0, 0);
  } else if (e.target.closest("[data-tip]")) snack(e.target.closest("[data-tip]").dataset.tip);
});
document.addEventListener("change", (e) => {
  if (e.target.id === "year") {
    S.year = e.target.value;
    $("#activity").outerHTML = activity();
    $("#year").focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && S.wide && !d.open && !mobile()) act("rail");
  if (
    (e.metaKey || e.ctrlKey) &&
    e.key.toLowerCase() === "k" &&
    !e.target.matches("input,textarea,select") &&
    !d.open
  ) {
    e.preventDefault();
    act("cmd");
  }
  if (e.target.matches(".step>button") && ["ArrowRight", "ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    const next = (Number(e.target.dataset.a.split(":")[1]) + (e.key === "ArrowRight" ? 1 : 4)) % 5;
    if (S.step !== next) act("step:" + next);
    $$(".step>button")[next].focus();
  }
});
document.addEventListener("pointerover", (e) => {
  if (e.target.dataset.tip) e.target.title = e.target.dataset.tip;
});
window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", () => {
  if (d.open && d.matches(".sheetdialog") && !mobile()) close();
  if (innerWidth > 700 && S.step < 0 && $(".step")) act("step:0");
  schedule();
});
window.addEventListener("popstate", () => {
  if (closing) {
    closing = false;
    return;
  }
  if (d.open) {
    if (!shut()) history.pushState({ popup: true }, "", location.href);
    return;
  }
  if (history.state?.popup) history.replaceState({}, "", location.href);
  route(hash());
});
system.addEventListener("change", () => {
  if (!manual) changeTheme(system.matches ? "light" : "dark");
});
reduced.addEventListener("change", () => {
  S.paused = reduced.matches || getPref("motion") === "off";
  apply();
});
window.addEventListener("storage", (e) => {
  if (e.key === "portfolio.theme" || e.key === null) {
    manual = ["light", "dark"].includes(e.newValue);
    changeTheme(manual ? e.newValue : system.matches ? "light" : "dark");
  }
});
let closing = false;
if (history.state?.popup) history.replaceState({}, "", location.href);
route(is404 ? "lost" : hash(), true);
