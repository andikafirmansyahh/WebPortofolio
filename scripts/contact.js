import { A, I, $, $$, L, contact, mail } from "./views.js";

let state = "idle";
const draft = {};
function remember() {
  const f = $("#form");
  if (f?.elements.namedItem("name")) Object.assign(draft, Object.fromEntries(new FormData(f)));
}
function validate(f, focus) {
  let bad = null;
  for (const el of $$("input,textarea", f)) {
    const valid = Boolean(el.value.trim()) && el.checkValidity();
    el.setAttribute("aria-invalid", String(!valid));
    $("#err" + el.name).textContent = valid
      ? ""
      : el.name === "email"
        ? L("Masukkan email yang valid.", "Enter a valid email.")
        : L("Isi kolom ini.", "Complete this field.");
    if (!valid && !bad) bad = el;
  }
  if (focus) bad?.focus();
  return !bad;
}
function status() {
  const f = $("#form");
  if (!f) return;
  if (state === "success") {
    $(".mailpic").innerHTML = A.sent;
    f.innerHTML = `<div class="success" role="status">${I.mail}<h3>${L("Pesan terkirim", "Message sent")}</h3><p>${L("Formspree sudah menerima pesanmu.", "Formspree has received your message.")}</p><button type="button" class="outline">${L("Kirim pesan lain", "Send another message")}</button></div>`;
    $("button", f).onclick = () => {
      state = "idle";
      $("#contact").outerHTML = contact();
      bindContact();
      $("#form input").focus();
    };
    return;
  }
  let busy = state === "sending";
  $(".mailpic").classList.toggle("busyMail", busy);
  const button = $("button", f);
  button.disabled = busy;
  button.innerHTML = busy ? L("Mengirim…", "Sending…") : L("Kirim pesan", "Send message") + I.arrow;
  const errors = {
    failed: L(
      "Layanan menolak pesan. Periksa isian atau coba lagi.",
      "Message not accepted. Check your entries or retry.",
    ),
    limit: L("Terlalu banyak permintaan. Coba lagi nanti.", "Too many requests. Try again later."),
    unknown: L(
      "Pengiriman belum dapat dikonfirmasi. Periksa koneksi atau kirim email langsung.",
      "Delivery not confirmed. Check your connection or send an email directly.",
    ),
  };
  $("#status").innerHTML = errors[state]
    ? `<p class="err">${errors[state]} <a href="mailto:${mail}">Email ↗</a></p>`
    : "";
  if (state === "invalid") validate(f, false);
}
function bindContact() {
  const f = $("#form");
  if (!f) return;
  for (const [name, v] of Object.entries(draft)) f.elements.namedItem(name).value = v;
  f.oninput = () => {
    remember();
    if (state === "invalid") validate(f, false);
  };
  f.onsubmit = async (event) => {
    event.preventDefault();
    if (state === "sending" || state === "success") return;
    if (!validate(f, true)) {
      state = "invalid";
      status();
      return;
    }
    remember();
    const body = new FormData(f),
      controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 15000);
    state = "sending";
    status();
    for (const input of $$("input,textarea", f)) input.readOnly = true;
    try {
      const result = await fetch(f.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        signal: controller.signal,
      });
      state = result.ok ? "success" : result.status === 429 ? "limit" : "failed";
      if (result.ok) for (const k of Object.keys(draft)) delete draft[k];
    } catch {
      state = "unknown";
    } finally {
      clearTimeout(timer);
      const focused = $("#form")?.contains(document.activeElement);
      status();
      for (const input of $$("#form input,#form textarea")) input.readOnly = false;
      if (focused && state === "success") $("#form button")?.focus();
    }
  };
  for (const input of $$("input,textarea", f)) input.readOnly = state === "sending";
  status();
}

export { bindContact };
