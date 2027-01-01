const english = () => document.documentElement.lang === "en";
const translate = (id, en) => (english() ? en : id);

function initTheme() {
  const key = "portfolio.theme";
  const root = document.documentElement;
  const button = document.getElementById("themeToggle");
  const color = document.querySelector('meta[name="theme-color"]');
  const system = matchMedia("(prefers-color-scheme: light)");
  const preferred = () => system.matches ? "light" : "dark";
  let manual = false;
  try {
    manual = ["light", "dark"].includes(localStorage.getItem(key));
  } catch {}

  function render() {
    const light = root.dataset.theme === "light";
    const label = light ? translate("Mode gelap", "Dark mode") : translate("Mode terang", "Light mode");
    button.querySelector("span").textContent = label;
    button.title = light
      ? translate("Aktifkan mode gelap", "Switch to dark mode")
      : translate("Aktifkan mode terang", "Switch to light mode");
    button.setAttribute("aria-label", button.title);
    color.content = getComputedStyle(root).getPropertyValue("--page").trim();
  }
  button.addEventListener("click", () => {
    manual = true;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    render();
    try {
      localStorage.setItem(key, root.dataset.theme);
    } catch {}
  });
  system.addEventListener("change", () => {
    if (!manual) {
      root.dataset.theme = preferred();
      render();
    }
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== key && event.key !== null) return;
    manual = ["dark","light"].includes(event.newValue);
    root.dataset.theme = manual ? event.newValue : preferred();
    render();
  });
  document.addEventListener("portfolio:language", render);
  render();
  button.hidden = false;
}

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
      .querySelector(".brand")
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
    if (!choice) return;
    const compact =
      matchMedia("(min-width:921px)").matches &&
      !group.closest(".site-nav").classList.contains("open");
    const next = compact ? translate("en", "id") : choice.lang;
    if (next === document.documentElement.lang) return;
    const anchor = [...document.querySelectorAll("main > section")]
      .filter((section) => section.getBoundingClientRect().top <= 85)
      .pop();
    const before = anchor?.getBoundingClientRect().top;
    const atEnd =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    apply(next);
    if (compact)
      group
        .querySelector('[aria-pressed="true"]')
        .focus({ preventScroll: true });
    if (anchor)
      window.scrollBy({
        top: atEnd
          ? document.documentElement.scrollHeight
          : anchor.getBoundingClientRect().top - before,
        behavior: "instant",
      });
    try {
      localStorage.setItem(key, next);
    } catch {
      /* Penyimpanan dinonaktifkan. */
    }
  });
}

function initBackTop() {
  const link = document.querySelector("#backTop");
  function sync() {
    link.hidden =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 80 ||
      scrollY < Math.min(430, innerHeight * 0.65);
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
  const rail = document.querySelector(".site-nav");
  const expand = document.querySelector("#railToggle");
  const toggle = document.querySelector("#mobileToggle");
  const sheet = document.querySelector("#moreMenu");
  const close = document.querySelector("#closeMenu");
  const shade = document.querySelector(".menu-shade");
  const mobile = matchMedia("(max-width:920px)");
  const overlay = matchMedia("(min-width:921px) and (max-width:1279px)");
  const sections = [...document.querySelectorAll("main > section[id]")];
  const links = [...document.querySelectorAll(".nav-link")];
  const background = [
    ...document.querySelectorAll(
      "main, footer, .brand-row, .nav-tools, .skip, #backTop",
    ),
  ];

  function labels() {
    expand.setAttribute(
      "aria-label",
      rail.classList.contains("open")
        ? translate("Tutup sidebar", "Collapse sidebar")
        : translate("Buka sidebar", "Expand sidebar"),
    );
    close.setAttribute("aria-label", translate("Tutup menu", "Close menu"));
    toggle.setAttribute(
      "aria-label",
      sheet.hidden
        ? translate("Menu lainnya", "More options")
        : translate("Tutup menu", "Close menu"),
    );
    document.querySelectorAll("#languages button").forEach((button) => {
      const compact = !mobile.matches && !rail.classList.contains("open");
      button.setAttribute(
        "aria-label",
        compact
          ? translate("Ganti ke bahasa Inggris", "Switch to Indonesian")
          : button.lang === "id"
            ? "Bahasa Indonesia"
            : "English",
      );
    });
  }

  function syncOverlay() {
    const drawer = overlay.matches && rail.classList.contains("open");
    const blocked = drawer || !sheet.hidden;
    shade.hidden = !blocked;
    document.documentElement.classList.toggle("menu-open", blocked);
    for (const element of background)
      element.inert = blocked && !(drawer && rail.contains(element));
  }
  function setRail(open) {
    rail.classList.toggle("open", open);
    expand.setAttribute("aria-expanded", String(open));
    syncOverlay();
    labels();
  }

  // Use the actual section positions, including after a translation or expanded project.
  let last;
  function markSection() {
    const boundary = Math.max(60, innerHeight * 0.22);
    const end =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const section = end
      ? sections.at(-1)
      : sections.findLast(
          (item) => item.getBoundingClientRect().top <= boundary,
        ) || sections[0];
    const key = section.id + sheet.hidden + mobile.matches;
    if (key === last) return;
    last = key;
    const secondary = section.id === "experience" || section.id === "skills";
    for (const link of links) {
      const selected = link.hash === "#" + section.id;
      if (selected) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
      link.classList.toggle("current", selected && sheet.hidden);
    }
    toggle.classList.toggle("current", !sheet.hidden || secondary);
    if (secondary) toggle.setAttribute("aria-current", "location");
    else toggle.removeAttribute("aria-current");
  }
  function setSheet(open, restore = false) {
    sheet.hidden = !open;
    syncOverlay();
    toggle.setAttribute("aria-expanded", String(open));
    if (open) close.focus({ preventScroll: true });
    else if (restore) toggle.focus({ preventScroll: true });
    labels();
    markSection();
  }
  expand.hidden = toggle.hidden = false;
  expand.addEventListener("click", () =>
    setRail(!rail.classList.contains("open")),
  );
  toggle.addEventListener("click", () => setSheet(sheet.hidden, !sheet.hidden));
  close.addEventListener("click", () => setSheet(false, true));
  shade.addEventListener("click", () => {
    if (!sheet.hidden) setSheet(false, true);
    else {
      setRail(false);
      expand.focus({ preventScroll: true });
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!sheet.hidden) setSheet(false, true);
    else if (rail.classList.contains("open")) {
      setRail(false);
      expand.focus({ preventScroll: true });
    }
  });
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!sheet.hidden && link) setSheet(false, link.hasAttribute("download"));
    if (link && overlay.matches && rail.classList.contains("open"))
      setRail(false);
  });
  overlay.addEventListener("change", () => setRail(false));
  mobile.addEventListener("change", () => {
    setSheet(false);
    setRail(false);
  });
  window.addEventListener("scroll", markSection, { passive: true });
  window.addEventListener("pageshow", markSection);
  window.addEventListener("resize", markSection);
  document.addEventListener("portfolio:language", () => {
    labels();
    requestAnimationFrame(markSection);
  });
  const observer = new ResizeObserver(markSection);
  for (const section of sections) observer.observe(section);
  markSection();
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
initContactForm();
initMotion();

initLanguage();
initTheme();
initBackTop();
