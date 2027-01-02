let qrModuleUrl = "../assets/v3/qrcode.js";
import {
  S,
  $,
  $$,
  d,
  L,
  I,
  names,
  ids,
  titles,
  sections,
  labs,
  navItem,
  link,
  btn,
  pic,
  esc,
  cv,
} from "./views.js";
const session = { edit: false, clean: () => {} };
let trigger = null,
  token = 0;
export function shut() {
  if (!d.open) return true;
  if (session.edit && !confirm(L("Tutup dan buang gambar ini?", "Discard this drawing?"))) return false;
  session.edit = false;
  session.clean();
  session.clean = () => {};
  token++;
  d.close();
  d.innerHTML = "";
  if (trigger?.isConnected) trigger.focus({ preventScroll: true });
  return true;
}
export function modal(k, act) {
  const ticket = ++token;
  trigger = document.activeElement;
  let [type, arg] = k.split(":"),
    i = Number(k.at(-1)),
    t = "",
    v = "",
    setup = () => {},
    cls = "";
  if (type === "menu") {
    t = L("Menu lainnya", "More");
    v = `<div class="sheet">${[4, 5, 6, 8].map(navItem).join("")}${cv()}${btn("cmd", I.search + L("Cari", "Search"))}</div>`;
    cls = "sheetdialog";
  }
  if (type === "tool") {
    let tool = arg || "React",
      desc = {
        React: L(
          "Komponen yang dipakai ulang untuk formulir, navigasi, dan pembaruan tampilan saat masukan berubah.",
          "Reusable forms, navigation and live updates.",
        ),
        TypeScript: L(
          "Tipe data menjaga bentuk tugas, pengaturan QR dan catatan transaksi tetap konsisten.",
          "Types keep tasks, QR settings and transactions consistent.",
        ),
        Figma: L(
          "Eksplorasi antarmuka dan alur transaksi KostFlow sebelum implementasi.",
          "Interface exploration and transaction flows for KostFlow.",
        ),
      };
    t = tool;
    let work = tool === "Figma" ? [2] : [0, 1, 2];
    v = `<p>${desc[tool] || L("Bagian dari alur " + (["Prototyping", "Wireframe"].includes(tool) ? "perancangan antarmuka" : "pengembangan web") + " untuk karya berikut.", "Part of my workflow for the projects below.")}</p><div class="sheet">${work.map((n) => btn("go:card" + n, names[n] + I.arrow)).join("")}</div>`;
  }
  if (type === "pic") {
    t = L("Pratinjau layar", "Screen preview");
    v = pic(arg || "draft", arg || "Studora");
    cls = "zoom";
  }
  if (k === "cmd") {
    t = L("Akses cepat", "Quick actions");
    v = `<label class="find">${I.search}<input id="query" aria-label="Cari / Search" autofocus placeholder="${L("Cari halaman atau tindakan…", "Search pages or actions…")}"></label><div id="matches" class="sheet"></div>`;
    setup = () => {
      let list = [
          ...titles().map((x, j) => ["go:" + sections[j], x]),
          ...names.map((x, j) => ["go:" + ids[j], x]),
          ["theme", L("Ganti tema", "Switch theme")],
          ["language", "ID / EN"],
          ["download", L("Unduh CV", "Download CV")],
          ["terminal", "Terminal"],
        ],
        q = $("#query");
      function result() {
        let opts = list.filter((x) => x[1].toLowerCase().includes(q.value.toLowerCase()));
        $("#matches").innerHTML =
          opts.map(([v, l]) => btn(v, l + I.next)).join("") || L("Tidak ada hasil", "No results");
      }
      q.oninput = result;
      result();
      d.onkeydown = (e) => {
        let a = [q, ...$$("#matches [data-a]")],
          j = a.indexOf(document.activeElement);
        if (e.key === "Enter" && j === 0) {
          e.preventDefault();
          a[1]?.click();
        }
        if (["ArrowDown", "ArrowUp"].includes(e.key)) {
          e.preventDefault();
          a[(j + (e.key == "ArrowDown" ? 1 : -1) + a.length) % a.length].focus();
        }
      };
      session.clean = () => (d.onkeydown = null);
    };
  }
  if (k === "terminal") {
    t = "AF. Terminal";
    v =
      '<div id="log">Hello, visitor!<br>help · about · projects · skills · contact · theme · clear · secret</div><input id="command" aria-label="Terminal" autofocus placeholder="andika@portfolio ~ $">';
    setup = () => {
      $("#command").onkeydown = (e) => {
        if (e.key !== "Enter") return;
        let key = e.target.value.toLowerCase().trim(),
          log = $("#log");
        e.target.value = "";
        if (key === "clear") log.innerText = "";
        else if (key === "theme") {
          act("theme");
        } else if (["about", "projects", "skills", "contact"].includes(key))
          act("go:" + (key == "projects" ? "portofolio" : key));
        else
          log.innerText +=
            key === "secret"
              ? "\n> A little pixel world, built with purpose."
              : "\n> help · about · projects · skills · contact · theme · clear · secret";
      };
    };
  }

  if (k.startsWith("demo")) {
    t = names[i] + " Mini";
    let fields = L(
      [
        [
          ["Durasi tugas (menit)", 80],
          ["Waktu luang (menit)", 60],
        ],
        [["URL", "https://www.andikafirmansyah.web.id/"]],
        [
          ["Anggaran (Rp)", 1500000],
          ["Dana sewa (Rp)", 600000],
          ["Sisa hari", 30],
        ],
      ],
      [
        [
          ["Task length (min)", 80],
          ["Available time (min)", 60],
        ],
        [["URL", "https://www.andikafirmansyah.web.id/"]],
        [
          ["Budget (Rp)", 1500000],
          ["Rent (Rp)", 600000],
          ["Days left", 30],
        ],
      ],
    )[i];
    v = `<form id="mini"><div class="fields">${fields.map(([l, a]) => `<label>${l}<input required type="${i === 1 ? "url" : "number"}" value="${a}" ${i !== 1 ? 'min="' + (i === 2 && a !== 30 ? 0 : 1) + '" max="999999999999"' : ""}></label>`).join("")}</div><button class="primary">${L(["Susun jadwal", "Buat QR", "Hitung jatah"], ["Build schedule", "Generate QR", "Calculate"])[i]} ${I.arrow}</button></form><div id="output" role="status"></div><div class="row"><small>${L("Simulasi lokal", "Local demo")}</small>${link("https://" + ids[i] + ".andikafirmansyah.web.id/" + (i == 2 ? "?demo=1" : ""), "Live Demo " + I.out, "textlink")}</div>`;
    setup = () => {
      let f = $("#mini"),
        o = $("#output");
      let revision = 0;
      f.oninput = () => {
        revision++;
        o.replaceChildren();
      };
      f.onsubmit = async (e) => {
        e?.preventDefault();
        const request = ++revision;
        let vs = $$("input", f).map((x) => x.value),
          [a, b, c] = vs.map(Number);
        if (i === 0) {
          if (a > 1440 || b > 1440) {
            o.textContent = L("Gunakan maksimal 1.440 menit.", "Use at most 1,440 minutes.");
            return;
          }
          let slots = [],
            time = b,
            left = a;
          while (left > 0) {
            let pause = slots.length ? 5 : 0,
              amount = left <= 30 && left <= time - pause ? left : Math.min(left, 25);
            if (time < amount + pause) break;
            time -= amount + pause;
            left -= amount;
            slots.push(amount);
          }
          o.innerHTML = `<div class="eyebrow">${L("Draf", "Draft")} · ${a - left} / ${a} min</div><div class="blocks">${slots.length ? slots.map((v) => "<span>" + v + " min</span>").join("<i>5 min</i>") : L("Belum ada blok", "No blocks yet")}</div><b>${left} ${L("menit belum terjadwal", "minutes unscheduled")}</b><p>${L("Selisih awal", "Initial gap")} ${Math.max(0, a - b)} min · ${L("Waktu tersisa", "Free time")} ${time} min</p>`;
        }
        if (i === 1) {
          const s = vs[0].trim();
          try {
            if (
              !["http:", "https:"].includes(new URL(s).protocol) ||
              !/^https?:\/\//i.test(s) ||
              s.length > 800
            )
              throw Error();
          } catch {
            o.textContent = L(
              "Gunakan URL lengkap HTTP atau HTTPS hingga 800 karakter.",
              "Enter an HTTP or HTTPS URL up to 800 characters.",
            );
            return;
          }
          try {
            o.textContent = L("Memuat…", "Loading…");
            let QR;
            try {
              ({ default: QR } = await import(qrModuleUrl));
            } catch {
              qrModuleUrl = "../assets/v3/qrcode.js?retry=" + Date.now();
              if (ticket !== token || request !== revision) return;
              o.textContent = L(
                "Modul QR belum termuat. Periksa koneksi lalu coba lagi. ",
                "Could not load the QR module. Check your connection and retry. ",
              );
              const retry = document.createElement("button");
              retry.className = "outline";
              retry.type = "button";
              retry.textContent = L("Coba lagi", "Retry");
              retry.onclick = () => f.requestSubmit();
              o.append(retry);
              return;
            }
            if (request !== revision) return;
            if (ticket !== token || $("input", f).value.trim() !== s) return;
            const qr = QR.create(s);
            let n = qr.modules.size,
              w = n + 8;
            o.innerHTML = `<canvas width="${w * 6}" height="${w * 6}"></canvas><p>${esc(s)}</p>`;
            let x = $("canvas", o).getContext("2d");
            x.fillStyle = "white";
            x.fillRect(0, 0, w * 6, w * 6);
            x.fillStyle = "#100d19";
            qr.modules.data.forEach((v, z) => {
              if (v) x.fillRect((4 + (z % n)) * 6, (4 + Math.floor(z / n)) * 6, 6, 6);
            });
          } catch {
            o.textContent = L(
              "QR gagal dibuat. Coba URL yang lebih singkat.",
              "QR generation failed. Try a shorter URL.",
            );
          }
        }
        if (i === 2) {
          let money = (n) => "Rp" + n.toLocaleString(S.lang === "id" ? "id-ID" : "en-US");
          o.innerHTML =
            b > a
              ? L("Dana sewa melebihi anggaran.", "Rent exceeds the budget.")
              : `<small>${L("Jatah harian", "Daily budget")}</small><h3>${money(Math.floor((a - b) / c))}</h3><p>(${money(a)} − ${money(b)}) ÷ ${c} · ${L("Sisa", "Remainder")} ${money((a - b) % c)}</p>`;
        }
      };
      f.onsubmit();
    };
  }
  if (k.startsWith("lab")) {
    t = labs[i];
    v = '<div id="lab"></div>';
    cls = "labdialog";
    setup = async () => {
      const lab = $("#lab");
      lab.textContent = L("Memuat…", "Loading…");
      try {
        const { game } = await import("./games.js");
        if (ticket === token) game(i, session);
      } catch {
        lab.textContent = L(
          "Permainan tidak dapat dimuat. Tutup dan coba lagi.",
          "Could not load. Close and retry.",
        );
      }
    };
  }
  d.className = cls;
  d.innerHTML = `<div class="dhead"><h3 id="dialogtitle">${esc(t)}</h3>${btn("close", I.close, "close", L("Tutup", "Close"))}</div>${v}`;
  d.setAttribute("aria-labelledby", "dialogtitle");
  d.showModal();
  d.scrollTop = 0;
  setup();
}
