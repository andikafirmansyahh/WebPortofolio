const english = () => document.documentElement.lang === "en";
const translate = (id, en) => (english() ? en : id);

function initLanguage() {
  const group = document.querySelector("#languages");
  const labels = [...document.querySelectorAll("[data-en]")].map((el) => [
    el,
    el.textContent.trim(),
  ]);
  const fields = [...document.querySelectorAll("[data-placeholder]")].map(
    (el) => [el, el.placeholder],
  );
  const description = document.querySelector('meta[name="description"]');
  const original = description.content;
  const key = "portfolio.language";
  function apply(lang) {
    document.documentElement.lang = lang;
    group.setAttribute("aria-label", translate("Bahasa", "Language"));
    for (const button of group.querySelectorAll("button"))
      button.setAttribute("aria-pressed", String(button.lang === lang));
    for (const [node, id] of labels)
      node.textContent = translate(id, node.dataset.en);
    for (const [node, id] of fields)
      node.placeholder = translate(id, node.dataset.placeholder);
    description.content = translate(
      original,
      "Projects, experience, and contact details for Andika Firmansyah, an Informatics student at ITERA and front-end developer in Lampung, Indonesia.",
    );
    document
      .querySelector(".logo")
      .setAttribute(
        "aria-label",
        translate("Andika Firmansyah, beranda", "Andika Firmansyah, home"),
      );
    document
      .querySelector("#navMenu")
      .setAttribute(
        "aria-label",
        translate("Navigasi utama", "Main navigation"),
      );
    const top = document.querySelector("#backTop");
    top.title = translate("Kembali ke atas", "Back to top");
    top.setAttribute("aria-label", top.title);
    document.dispatchEvent(new Event("portfolio:language"));
  }
  group.hidden = false;
  let lang = "id";
  try {
    if (localStorage.getItem(key) === "en") lang = "en";
  } catch {
    /* Preferensi hanya berlaku di halaman ini. */
  }
  apply(lang);
  group.addEventListener("click", (event) => {
    const choice = event.target.closest("button");
    if (!choice || choice.lang === document.documentElement.lang) return;
    const anchor = [...document.querySelectorAll("main > section")]
      .filter((section) => section.getBoundingClientRect().top <= 85)
      .pop();
    const before = anchor?.getBoundingClientRect().top;
    const atEnd =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    apply(choice.lang);
    if (anchor)
      window.scrollBy({
        top: atEnd
          ? document.documentElement.scrollHeight
          : anchor.getBoundingClientRect().top - before,
        behavior: "instant",
      });
    try {
      localStorage.setItem(key, choice.lang);
    } catch {
      /* Penyimpanan dinonaktifkan. */
    }
  });
}

function initBackTop() {
  const link = document.querySelector("#backTop");
  const controls = [
    ...document.querySelectorAll(
      "main a,main summary,main button,main label,main input,main textarea",
    ),
  ];
  const slot = document.createElement("div");
  slot.className = "back-top-slot";
  link.before(slot);
  slot.append(link);
  function sync() {
    link.hidden =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 80 ||
      scrollY < Math.min(430, innerHeight * 0.65);
    if (link.hidden || link.matches(":focus-visible")) return;
    // Keep the floating shortcut clear of controls on narrower screens.
    const box = slot.getBoundingClientRect();
    const overlaps =
      box.left <
        document.querySelector("#portofolio").getBoundingClientRect().right &&
      controls.some((control) => {
        const r = control.getBoundingClientRect();
        return (
          r.right > box.left - 4 &&
          r.left < box.right + 4 &&
          r.top < box.bottom + 4 &&
          r.bottom > box.top - 4
        );
      });
    link.classList.toggle("obstructed", overlaps);
  }
  window.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("pageshow", sync);
  document.addEventListener("toggle", sync, true);
  document.addEventListener("portfolio:language", sync);
  window.addEventListener("resize", sync);
  sync();
}

function initMotion() {
  const button = document.querySelector("#motion");
  if (!button) return;
  const root = document.documentElement;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  function setPaused(paused) {
    root.dataset.motion = paused ? "paused" : "playing";
    button.hidden = false;
    button.title = paused
      ? translate("Putar animasi", "Play animation")
      : translate("Jeda animasi", "Pause animation");
    button.setAttribute("aria-label", button.title);
  }
  button.addEventListener("click", () =>
    setPaused(root.dataset.motion !== "paused"),
  );
  preference.addEventListener("change", (event) => setPaused(event.matches));
  document.addEventListener("visibilitychange", () =>
    root.classList.toggle("tab-hidden", document.hidden),
  );
  setPaused(preference.matches);
  document.addEventListener("portfolio:language", () =>
    setPaused(root.dataset.motion === "paused"),
  );
}

function initNavigation() {
  const menu = document.querySelector("#navMenu");
  const toggle = document.querySelector("#mobileToggle");
  if (!menu || !toggle) return;
  function setMenu(open) {
    menu.classList.toggle("active", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? translate("Tutup", "Close") : "Menu",
    );
  }
  toggle.addEventListener("click", () => {
    setMenu(!menu.classList.contains("active"));
    if (menu.classList.contains("active"))
      menu.querySelector("a").focus({ preventScroll: true });
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("active")) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("focusin", (event) => {
    if (
      !menu.contains(event.target) &&
      event.target !== toggle &&
      menu.classList.contains("active")
    )
      setMenu(false);
  });
  matchMedia("(max-width:920px)").addEventListener("change", () =>
    setMenu(false),
  );
  document.addEventListener("portfolio:language", () => setMenu(false));
  menu.parentElement.classList.add("enhanced");
}

function initActiveNavigation() {
  const navbar = document.querySelector(".navbar");
  const links = [...document.querySelectorAll("#navMenu .nav-link")];
  if (!navbar || !links.length) return;
  // Bagian tanpa tautan tersendiri mengikuti menu sebelumnya.
  const items = links
    .map((link) => ({
      link,
      section: document.getElementById(link.hash.slice(1)),
    }))
    .filter((item) => item.section);
  let active = null;
  function update() {
    const boundary =
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) +
      2;
    let next = null;
    for (const { link, section } of items) {
      if (section.getBoundingClientRect().top > boundary) break;
      next = link;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
      next = items.at(-1)?.link;
    if (next === active) return;
    active?.removeAttribute("aria-current");
    next?.setAttribute("aria-current", "location");
    active = next;
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("pageshow", update);
  document.addEventListener("portfolio:language", () =>
    requestAnimationFrame(update),
  );
  document.addEventListener("toggle", update, true);
  update();
}

function initPlannerDemo() {
  const demo = document.querySelector("#plannerDemo");
  if (!demo) return;
  const tasks = [...demo.querySelectorAll('input[type="checkbox"]')];
  const count = demo.querySelector("#plannerCount");
  const progress = demo.querySelector("#plannerProgress");
  if (!tasks.length || !count || !progress) return;
  progress.max = tasks.length;
  function update() {
    const completed = tasks.filter((task) => task.checked).length;
    count.textContent = `${completed}/${tasks.length} ${translate("selesai", "done")}`;
    progress.value = completed;
  }
  document.addEventListener("portfolio:language", update);
  demo.addEventListener("change", update);
  update();
}

function initContactForm() {
  const form = document.querySelector("#contactForm");
  const success = document.querySelector("#contactSuccess");
  const submit = document.querySelector("#submitBtn");
  const status = document.querySelector("#formStatus");
  const reset = document.querySelector("#resetFormBtn");
  if (!form || !success || !submit || !status || !reset) return;
  let error = "";
  const messages = {
    limit: [
      "Terlalu banyak percobaan. Tunggu sebentar sebelum mencoba lagi.",
      "Too many attempts. Please wait before trying again.",
    ],
    invalid: [
      "Periksa kembali nama, email, dan pesan Anda.",
      "Check your name, email, and message.",
    ],
    failed: [
      "Layanan belum menerima pesan. Coba lagi atau gunakan email.",
      "Message not accepted. Try again or contact me by email.",
    ],
    timeout: [
      "Waktu tunggu habis. Pengiriman belum dapat dikonfirmasi.",
      "Request timed out. Delivery could not be confirmed.",
    ],
    offline: [
      "Pengiriman belum dapat dikonfirmasi. Periksa koneksi atau gunakan email.",
      "Could not confirm delivery. Check your connection or contact me by email.",
    ],
  };
  function render() {
    submit.querySelector("span").textContent = submit.disabled
      ? translate("Mengirim…", "Sending…")
      : translate("Kirim pesan", "Send message");
    status.textContent = error ? translate(...messages[error]) : "";
  }
  document.addEventListener("portfolio:language", render);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    submit.disabled = true;
    error = "";
    render();
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) {
        error =
          response.status === 429
            ? "limit"
            : response.status === 422
              ? "invalid"
              : "failed";
        return;
      }
      form.hidden = true;
      success.hidden = false;
      form.reset();
      reset.focus();
    } catch {
      error = controller.signal.aborted ? "timeout" : "offline";
    } finally {
      clearTimeout(timer);
      submit.disabled = false;
      render();
    }
  });
  reset.addEventListener("click", () => {
    success.hidden = true;
    form.hidden = false;
    form.elements.namedItem("name")?.focus();
  });
}

initNavigation();
initActiveNavigation();
initPlannerDemo();
initContactForm();
initMotion();

initLanguage();
initBackTop();

const sourcePanel = document.getElementById("qraft-source");
sourcePanel.querySelector('a[href="#contact"]').addEventListener("click", () => {
  sourcePanel.hidePopover();
});
