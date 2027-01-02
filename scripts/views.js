import { textForNotes, catalog, notePath, dateLabel } from "./notes.js";
import { activityData } from "./activity.js";
import { A, I, T } from "./assets.js";
export { A, I, T };
export const getPref = (key, session = false) => {
  try {
    return (session ? sessionStorage : localStorage).getItem("portfolio." + key);
  } catch {
    return null;
  }
};
export const savePref = (key, value, session = false) => {
  try {
    (session ? sessionStorage : localStorage).setItem("portfolio." + key, value);
  } catch {}
};
export const S = {
  lang: getPref("language") === "en" ? "en" : "id",
  theme: document.documentElement.dataset.theme,
  step: 0,
  journey: 0,
  wide: getPref("rail", true) === "wide",
  paused: matchMedia("(prefers-reduced-motion:reduce)").matches || getPref("motion") === "off",
  filter: "",
};
let tt;

const $ = (s, el = document) => el.querySelector(s),
  $$ = (s, el = document) => Array.from(el.querySelectorAll(s)),
  d = $("dialog"),
  root = document.documentElement,
  app = $("#app"),
  mobile = () => innerWidth <= 920,
  L = (id, en) => (S.lang == "en" ? en : id);
const gh = "https://github.com/andikafirmansyahh",
  mail = "firmansyahandika181@gmail.com",
  li = "https://www.linkedin.com/in/andikafirmansyahh",
  ids = ["studora", "qraft", "kostflow"],
  names = ["Studora", "Qraft", "KostFlow"],
  labs = ["Pixel Canvas", "Type Rush", "Palette Maker", "Pixel Runner"],
  langs = ["ID", "EN"];
const sections = [
    "profile",
    "portofolio",
    "about",
    "process",
    "experience",
    "skills",
    "playground",
    "activity",
    "notes",
    "contact",
    "footer",
  ],
  navIcons = ["home", "work", "me", "discover", "trip", "tech", "game", "star", "notes", "mail"];
function titles() {
  return L(
    [
      "Beranda",
      "Karya",
      "Tentang",
      "Proses",
      "Perjalanan",
      "Teknologi",
      "Playground",
      "Aktivitas",
      "Catatan",
      "Kontak",
    ],
    [
      "Home",
      "Work",
      "About",
      "Process",
      "Journey",
      "Tools",
      "Playground",
      "Activity",
      "Notes",
      "Contact",
    ],
  );
}
function esc(v) {
  return String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
for (let [k, p] of Object.entries({
  next: "M9 5l7 7-7 7",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
  out: "M5 19 19 5M6 5h13v13",
  copy: "M9 9h11v12H9zM4 15H3V3h12v2",
  plus: "M12 5v14M5 12h14",
  close: "M5 5l14 14M5 19 19 5",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  search: "M16 16l5 5M3 10a7 7 0 1 1 14 0 7 7 0 1 1-14 0",
  up: "M12 20V4m-7 7 7-7 7 7",
  expand: "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",
}))
  I[k] =
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="${p}"/></svg>`;
I.whatsapp =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17a10 10 0 1 1 4 4l-6 1z"/><path d="M8 7q0 8 9 9M9 6l1 4m4 4 4 1"/></svg>';
I.github = T.GitHub;
I.linkedin =
  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8h4v13H3zM5 2a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 1 0 5 2zm5 6h4v2q1-2.3 4-2.3c3 0 4 2 4 5V21h-4v-7c0-4-4-3.5-4 0v7h-4Z"/></svg>';
function btn(a, label, cls = "", title = "") {
  if (a.startsWith("go:"))
    return (
      '<a href="' +
      notePath(a.slice(3)) +
      '" data-a="' +
      a +
      '" class="' +
      cls +
      '" ' +
      (title ? 'aria-label="' + title + '" title="' + title + '"' : "") +
      ">" +
      label +
      "</a>"
    );
  return `<button type="button" data-a="${a}" class="${cls}" ${title ? `aria-label="${title}" title="${title}"` : ""}>${label}</button>`;
}
function link(url, label, cls = "", title = "") {
  return `<a href="${url}" target="_blank" rel="noopener" class="${cls}" ${title ? `aria-label="${title}" title="${title}"` : ""}>${label}</a>`;
}
const imageSize = {
  studora: [1440, 844],
  qraft: [1440, 844],
  kostflow: [1440, 844],
  wire: [1440, 940],
  draft: [780, 1688],
  risk: [780, 1688],
  timer: [780, 1688],
  retry: [390, 844],
  home: [1440, 940],
  night: [1440, 940],
  scan: [1440, 1030],
  rebuilt: [1440, 1030],
  maker: [1440, 925],
  qnight: [1440, 925],
  math: [780, 1688],
  budget: [2880, 1920],
  budgetnight: [2880, 1920],
  flow: [780, 1688],
};
function pic(k, alt, c = "") {
  const [width, height] = imageSize[k];
  const src =
    S.lang === "en" && k !== "wire" ? A[k].replace("studora/assets/id-", "studora/assets/en-") : A[k];
  let sources = "";
  if (ids.includes(k)) {
    sources = `srcset="assets/v3/${k}-480.webp 480w, assets/v3/${k}-768.webp 768w, assets/v3/${k}-1120.webp 1120w, ${src} 1440w" sizes="(max-width: 550px) calc(100vw - 40px), (max-width:700px) 510px, (max-width:1250px) 45vw, 560px"`;
  } else if (k === "risk" && c === "preview") {
    sources = `srcset="assets/v3/160-${S.lang}-lightrisk.webp 160w, assets/v3/360-${S.lang}-lightrisk.webp 360w, ${src} 780w" sizes="(max-width:700px) 93px, 114px"`;
  }
  return `<figure class="visual ${c}"><img src="${src}" width="${width}" height="${height}" alt="${esc(alt)}" ${sources} loading="lazy" decoding="async"></figure>`;
}
function count(i) {
  return String(i).padStart(2, "0");
}
function section(i, h, content) {
  return `<section class="wrap block" id="${sections[i]}"><h2><small>${count(i)}</small>${h}<i></i></h2>${content}</section>`;
}
function cv() {
  return `<a class="cv" href="${A.cv}" download="Andika-Firmansyah-CV.pdf" aria-label="${L("Unduh CV", "Download CV")}" title="${L("Unduh CV", "Download CV")}">${I.download}<span>${L("Unduh CV", "Download CV")}</span></a>`;
}
function lang() {
  return btn(
    "language",
    `<b class="${S.lang === "id" ? "mint" : ""}">ID</b><span class="sep">/</span><b class="${S.lang === "en" ? "mint" : ""}">EN</b>`,
    "languages",
    "ID / EN",
  );
}
function theme() {
  let x = S.theme === "dark",
    l = x ? L("Mode terang", "Light mode") : L("Mode gelap", "Dark mode");
  return btn("theme", I[x ? "sun" : "moon"] + `<span>${l}</span>`, "themer", l);
}
function navItem(i) {
  return btn(
    "go:" + sections[i],
    I[navIcons[i]] + "<span>" + titles()[i] + "</span>",
    "navitem",
    titles()[i],
  );
}
function rail() {
  return `<aside class="${S.wide ? "wide" : ""}"><div class="brand">${btn("go:profile", A.logo, "logo", "Andika Firmansyah")}${btn("rail", I.next, "railbtn", S.wide ? L("Ciutkan", "Collapse") : L("Perluas", "Expand"))}</div><nav>${[0, 1, 2, 4, 5, 6, 8, 9].map(navItem).join("")}${btn("menu", I.more + "<span>Menu</span>", "navitem more")}</nav><div class="tools">${btn("cmd", I.search + "<span>" + L("Cari", "Search") + " · Ctrl K</span>", "search", L("Cari", "Search"))}${theme()}${btn("language", S.lang.toUpperCase() + "<span> / " + (S.lang === "id" ? "EN" : "ID") + "</span>", "slang", L("ID / EN · Ganti bahasa", "EN / ID · Change language"))}${cv()}</div></aside><div class="mobile" role="banner">${btn("go:profile", A.logo, "logo", "Andika Firmansyah")}<div>${btn("cmd", I.search, "", "Cari / Search")}${lang()}${theme()}</div></div>`;
}
function projects() {
  return [
    [
      L(
        "Tugas 80 menit, waktu luang hanya satu jam. Studora menyusun blok fokus dan menunjukkan berapa menit yang masih perlu dicari.",
        "An 80-minute task and just one hour. Studora plans focus blocks and shows how much work still needs a slot.",
      ),
      L(
        "Saya merancang alur tugas, kalender dan fokus. Saya memisahkan kekurangan waktu awal dari sisa pekerjaan setelah jeda, lalu menguji pemulihan saat penyimpanan gagal.",
        "I designed tasks, the calendar and focus mode. I separated the initial time shortage from work left after breaks and tested recovery after failed saves.",
      ),
    ],
    [
      L(
        "Tiga QR di satu poster. Mana yang perlu dicetak ulang? Pilih kodenya, periksa tujuan, lalu uji salinan baru di browser.",
        "Three QR codes on one poster. Which should you reprint? Pick a code, check the destination and test a fresh copy in your browser.",
      ),
      L(
        "Saya merancang editor dan pemulihan QR. Nomor area menghubungkan hasil pindai dengan posisi asli, termasuk ketika dua kode punya tujuan sama.",
        "I designed the editor and QR recovery flow. Area numbers keep scans tied to their original positions, even for duplicate links.",
      ),
    ],
    [
      L(
        "Berapa uang yang aman dipakai hari ini? KostFlow menyisihkan uang sewa sebelum menghitung jatah harian anak kos.",
        "How much can I spend today? KostFlow sets rent aside before calculating a student’s daily budget.",
      ),
      L(
        "Saya merancang alur transaksi dan membangun aplikasi dengan penyimpanan lokal. Anggaran harian dipisahkan dari uang yang sudah punya tujuan.",
        "I designed the transaction flow and built a local-first app. A daily budget stays separate from money already set aside.",
      ),
    ],
  ];
}
function links(i, detail = false) {
  let n = names[i],
    k = ids[i];
  return `<div class="actions">${link("https://" + k + ".andikafirmansyah.web.id/" + (i === 2 ? "?demo=1" : ""), "Live Demo " + I.out, "primary")}${detail ? btn("demo" + i, L("Coba simulasi", "Try mini demo") + I.play, "outline") : btn("go:" + k, L("Studi kasus", "Case study") + I.notes, "outline")}${link(gh + "/" + n, L("Kode sumber", "Source code") + I.tech, "outline")}</div>`;
}
function socials(contact = false) {
  return `<div class="socials">${contact ? link("https://wa.me/6281312322948", I.whatsapp, "", "WhatsApp") : ""}${link(gh, I.github, "", "GitHub")}${link(li, I.linkedin, "", "LinkedIn")}${link("mailto:" + mail, I.mail, "", "Email")}</div>`;
}
function footer() {
  return `<footer id="footer"><div class="view" aria-hidden="true"></div><div class="wrap base"><div>${btn("go:profile", A.logo, "logo", "Andika Firmansyah")}<span>© ${new Date().getFullYear()} Andika Firmansyah<br>${L("Desain dan kode oleh Andika.", "Designed and built by Andika.")}</span></div>${socials()}${btn("go:profile", L("Ke atas", "Back to top") + I.up, "top")}</div></footer>`;
}
function snack(v) {
  $("#toast").textContent = v;
  clearTimeout(tt);
  tt = setTimeout(() => ($("#toast").textContent = ""), 2400);
}

function hero() {
  const label = S.paused ? L("Putar animasi", "Play motion") : L("Jeda animasi", "Pause motion");
  return `<section id="profile"><div class="world" aria-hidden="true"></div><div class="sky"></div><div class="sky far"></div>

<div class="intro"><h1>Andika<br><em>Firmansyah</em></h1><p class="role">Front-End Web Developer<span class="caret"></span></p></div>
<button type="button" class="orb" data-a="pause" aria-label="${label}" ><span>${label}</span></button>
${btn("monitor", "", "tower", L("Menara kota", "City tower"))}
${btn("go:portofolio", '<svg aria-hidden="true" viewBox="0 0 11 12" shape-rendering="crispEdges" fill="currentColor"><path d="M5 0h1v9H5zM1 5h1v1H1zm1 1h1v1H2zm1 1h1v1H3zm1 1h3v1H4zm1 1h1v1H5zm2-2h1v1H7zm1-1h1v1H8zm1-1h1v1H9z"/></svg>', "down", L("Gulir ke Karya Pilihan", "Scroll to selected work"))}</section>`;
}
function work() {
  return section(
    1,
    L("Karya pilihan", "Selected work"),
    projects()
      .map(
        ([txt, role], i) =>
          `<article class="project"><div class="art">${btn("go:" + ids[i], pic(ids[i], names[i] + " · " + L("sampul proyek", "cover")), "cover")}${btn("demo" + i, I.play + L("Coba interaksi", "Try it here"), "try")}</div><div class="description"><div class="eyebrow">UI/UX &nbsp;+&nbsp; ${L("Aplikasi web", "Web app")}</div><h3>${names[i]}</h3><p>${txt}</p><div class="tags"><span>${i === 2 ? "Figma" : "UI/UX"}</span><span>React</span><span>TypeScript</span></div><details><summary>${L("Di balik proyek", "Behind the project")}</summary><p>${role}</p></details>${links(i)}</div></article>`,
      )
      .join(""),
  );
}
function sprite(i) {
  let art = [
    '<path fill="#251842" d="M10 2h23v3h4v3h3v23h-3v3H10v-3H7V5h3z"/><path fill="#f5eaff" d="M11 5h20v4h5v21H11z"/><path fill="#714bcc" d="M14 9h6v3h-6zm14 2h5v5h-5zM15 22h5v5h-5z"/><path fill="#ffc762" d="M17 16h4v-4h6v4h3v6h-4v3h-6v-4h-3z"/><path fill="#332953" d="M19 16h2v3h-2zm7 0h2v3h-2zM33 20h3v-4h3v-4h3v-2h5v5h-2v3h-3v4h-3v3h-4v4h-6v-5h4z"/><path fill="#ff847d" d="M36 21h2v-4h3v-4h3v3h-2v3h-3v4h-3z"/>',
    '<path fill="#2b1f49" d="M8 10h32v3h3v7h2v10h-3v2H6v-2H3V20h2v-7h3zM22 10V5h8V1h3v7h-8v2z"/><path fill="#9678da" d="M7 18h34v9h2v2H5v-3h2z"/><path fill="#ebdfff" d="M8 13h32v7H8zm-2 8h36v5H6z"/><path fill="#554576" d="M9 15h4v4H9zm6 0h4v4h-4zm6 0h4v4h-4zm6 0h4v4h-4zM8 21h5v3H8zm7 0h18v3H15z"/><path fill="#e67079" d="M33 15h6v4h-6zM35 21h6v3h-6z"/>',
    '<g fill="#27193d"><path d="M5 4h17v19H5zM14 8h17v17H14zM23 15h17v16H23zM7 18h34v15H7z"/></g><path fill="#ff807b" d="M7 6h12v15H7z"/><path fill="#ffcd6c" d="M16 10h12v15H16z"/><path fill="#a887f7" d="M25 14h12v15H25z"/><path fill="#66ead2" d="M9 20h30v11H9z"/><path fill="#fff" d="M10 8h7v2h-7zm9 4h7v2h-7zm9 4h7v2h-7zM12 23h4v4h-4z"/>',
    '<path fill="#251833" d="M18 2h14v2h4v3h3v9h-4v3h-5v2h4v6h-7v4h-4v3H12v-3h5v-4h-7v-5h6v-3h3v-3h-4v-4h-1V7h2V4h2z"/><path fill="#4e385e" d="M18 5h14v2h4v3H24v3h-6z"/><path fill="#ffbf8b" d="M24 12h11v4H24zm9 9h4v4h-4z"/><path fill="#312444" d="M30 12h2v3h-2z"/><path fill="#ad88fc" d="M20 17h7v2h4v6h-4v2h-9v-6h2z"/><path fill="#7dedd0" d="M10 17h12v2H10zM7 15h5v3H7z"/><path fill="#f6edff" d="M12 29h6v3h-6zm15 2h8v3h-8z"/>',
  ][i];
  return `<svg class="sprite" viewBox="0 0 48 36" shape-rendering="crispEdges" aria-hidden="true"><path opacity=".24" fill="#150d39" d="M5 33h38v2H5z"/>${art}</svg>`;
}
function about() {
  return section(
    2,
    L("Tentang saya", "About me"),
    `<div class="bento"><div class="panel bio"><div class="eyebrow">${I.me} ${L("Sekilas", "At a glance")}</div><h3>${L("Halo, saya Andika.", "Hi, I’m Andika.")}</h3><p>${L("Awalnya saya penasaran bagaimana sebuah antarmuka bekerja. Di ITERA, saya belajar menerjemahkan kebutuhan sehari-hari menjadi desain responsif dan kode yang mudah dirawat.", "I started out wondering how interfaces worked. At ITERA, I learned to turn everyday needs into responsive designs and maintainable code.")}</p><p>${L("Di Studora, misalnya, saya mencoba menjawab pertanyaan sederhana. Apa yang masih bisa dikerjakan kalau waktu belajar tinggal satu jam?", "For Studora, I started with a simple question. What can you finish with only an hour left to study?")}</p><div class="bioactions">${cv()}${btn("go:process", L("Cara saya bekerja", "My process") + I.arrow, "textlink")}</div></div><div class="panel location"><small>Lampung, Indonesia</small><svg class="visitor" viewBox="0 0 64 60" shape-rendering="crispEdges" aria-hidden="true"><path fill="#140f27" d="M21 6h5V4h12v2h6v4h5v4h4v6h2v13h-3v7h-3v5h-4v3h7v3h6v4h3v5H3v-6h4v-4h8v-3h6v-4h-4v-5h-3v-7h-3V19h3v-5h3v-4h4z"/><path fill="#634271" d="M6 60v-5h5v-3h9v-3h7l6 6h4l6-7h5v3h6v3h5v6z"/><path fill="#2c203e" d="M15 60v-5h10v-4h4v3h11v-4h4v4h7v6z"/><path fill="#d89379" d="M26 39h16v10h-3v3h-9v-3h-4z"/><path fill="#f7b383" d="M43 28h6v7h-3v4h-4v4h-5v-9h3v-4h3z"/><path fill="#221a34" d="M15 19h3v-4h4v-4h6V8h12v3h4v3h5v5h2v8h-7v5h-6v7h-4v4H21v-5h-3v-7h-3z"/><path fill="#4b335c" d="M16 22h2v-7h4v-4h6V9h9v3h-8v2h-6v4h-3v4zm8 4h2v-7h4v-3h5v2h-3v3h-4v5zm15-12h4v3h3v6h-2v-4h-3v-3h-2z"/><path fill="#a879c0" d="M13 19h2v-5h3v-4h4v-3h5V6h6v2h-5v2h-5v2h-4v4h-3v4h-3zM6 55v-2h6v-3h8v-2h4v2h-3v2h-7v2H9v1z"/></svg></div><div class="panel learn">${sprite(1)}<div><span class="eyebrow">${L("Sedang dipelajari", "Currently learning")}</span><h3 class="subheading">React · Figma · Tailwind CSS</h3></div></div></div>`,
  );
}
function processData() {
  return L(
    [
      [
        "Temukan",
        "Saat daftar tugas belum cukup",
        "Jason punya tugas 80 menit dan waktu luang satu jam. Daftar tugas menunjukkan tenggat, tetapi belum menjelaskan apa yang bisa selesai hari ini.",
        "risk",
      ],
      [
        "Rencanakan",
        "Pisahkan risiko dari keputusan",
        "Catat estimasi, periksa waktu luang, susun draf lalu minta Jason meninjaunya sebelum menyimpan blok fokus.",
        "wire",
      ],
      [
        "Rancang",
        "Dua angka, dua pertanyaan",
        "Selisih awal 20 menit menjelaskan risiko. Setelah dua blok dan satu jeda, 30 menit pekerjaan masih membutuhkan tempat.",
        "draft",
      ],
      [
        "Bangun",
        "Jaga fokus saat belajar",
        "Timer menampilkan sesi aktif dan kendali jeda. Durasi yang sudah dijalankan tetap dihitung saat pengguna mengakhiri sesi lebih awal.",
        "timer",
      ],
      [
        "Uji",
        "Kapan boleh bilang tersimpan?",
        "Jika penyimpanan gagal, hasil sesi harus tetap bisa dicoba lagi. Tampilkan konfirmasi hanya setelah transaksi penyimpanan selesai.",
        "retry",
      ],
    ],
    [
      [
        "Discover",
        "A list leaves one question open",
        "Jason has an 80-minute task and one free hour. A deadline alone cannot tell him what fits.",
        "risk",
      ],
      [
        "Plan",
        "Separate risk from a decision",
        "Capture, check the available time, build a draft and let Jason review it before committing to his calendar.",
        "wire",
      ],
      [
        "Design",
        "Two numbers, two questions",
        "The initial gap is 20 minutes. After two blocks and one break, 30 minutes of work still need a slot.",
        "draft",
      ],
      [
        "Build",
        "Keep focus in sight",
        "The timer keeps the current block and pause action visible. Partial sessions still count.",
        "timer",
      ],
      [
        "Test",
        "When is it safe to say saved?",
        "After a failed save, a session can be retried. Confirm only once the transaction completes.",
        "retry",
      ],
    ],
  );
}
function process() {
  return section(
    3,
    L("Cara saya bekerja", "My process"),
    `<div class="stepper">${processData()
      .map(
        ([t, h, p, img], i) =>
          `<div class="step ${i == S.step ? "selected" : ""}">${btn("step:" + i, `<i>${I[["discover", "plan", "design", "tech", "test"][i]]}</i>${t}`)}<div class="stepinfo panel" id="step-panel-${i}"><div><div class="eyebrow">Studora &nbsp; / &nbsp; ${count(i + 1)}</div><h3>${h}</h3><p>${p}</p>${btn("go:studora", L("Baca studi kasus", "Read case study") + I.arrow, "textlink")}</div>${btn("pic:" + img, pic(img, h, "preview"), "picture")}</div></div>`,
      )
      .join("")}</div>`,
  );
}
function timeline() {
  const items = [
    [
      [
        L("2025 — Sekarang", "2025 — Present"),
        L("S1 Teknik Informatika", "BSc in Informatics"),
        "Institut Teknologi Sumatera (ITERA)",
      ],
      ["2022 — 2025", "SMAN 1 Kotagajah", "Lampung, Indonesia"],
    ],
    [
      [
        "November 2026",
        L("Kepala Sub-Divisi Time Keeper", "Timekeeping Team Lead"),
        "Informatics Goes To TPB",
        L("Menyusun dan mengawasi jadwal lintas divisi.", "Planned and monitored the event schedule."),
      ],
      [
        L("Agustus 2026", "August 2026"),
        L("Staf Divisi Operasional", "Operations team"),
        "First Meet Maba 2026",
        L(
          "Menyiapkan kebutuhan teknis dan logistik pemilihan ketua angkatan.",
          "Coordinated logistics for the class election.",
        ),
      ],
      [
        L("Juli 2026", "July 2026"),
        L("Staf Divisi Acara", "Event staff"),
        "Riuh Wisuda HME x HMIF",
        L("Menjaga urutan dan ketepatan waktu sesi.", "Kept the event running on schedule."),
      ],
      [
        L("2025 — Sekarang", "2025 — Present"),
        "BPA Teknik Informatika",
        "ITERA",
        L(
          "Koordinasi teknis alur lapangan dan alokasi waktu.",
          "Coordinating field work and time allocation.",
        ),
      ],
      [
        L("Mei 2024", "May 2024"),
        "Class Meeting",
        "SMAN 1 Kotagajah",
        L(
          "Memimpin koordinasi panitia dan pengelolaan anggaran.",
          "Led committee coordination and managed the budget.",
        ),
      ],
    ],
    [
      ["01 Jan 2027", L("Studi kasus Studora", "Studora case study"), "WebPortofolio · Git"],
      [
        L("31 Des 2026", "31 Dec 2026"),
        L("Kode sumber Qraft terhubung", "Qraft source linked"),
        "WebPortofolio · Git",
      ],
    ],
  ][S.journey];
  return section(
    4,
    L("Perjalanan", "Journey"),
    `<div class="journey"><div class="jourtabs">${L(
      ["Pendidikan", "Pengalaman", "Pencapaian"],
      ["Education", "Experience", "Milestones"],
    )
      .map((t, i) => btn("journey:" + i, t, i === S.journey ? "chosen" : ""))
      .join(
        "",
      )}</div><div class="timeline">${items.map(([t, h, p, desc]) => `<div class="event">${I.flag}<small>${t}</small><h3 class="subheading">${h}</h3><p>${p}</p>${desc ? `<details><summary>${L("Peran saya", "My role")}</summary><p>${desc}</p></details>` : ""}</div>`).join("")}</div></div>`,
  );
}
function skills() {
  return section(
    5,
    L("Teknologi dan alat", "Tech stack"),
    [
      ["Front-end", ["HTML", "CSS", "JavaScript", "TypeScript", "React"]],
      [L("Desain", "Design"), ["Figma", "Wireframe", "Prototyping"]],
      [L("Alur kerja", "Workflow"), ["Git", "GitHub", "VS Code", "Vercel"]],
    ]
      .map(
        ([t, tools]) =>
          `<div class="techline"><h3 class="subheading">${t}</h3><div>${tools.map((k) => btn("tool:" + k, (T[k] || { TypeScript: '<b class="ts">TS</b>', Wireframe: I.plan, Prototyping: I.design, Vercel: "▲" }[k] || "") + k, "chip")).join("")}</div></div>`,
      )
      .join(""),
  );
}
function playground() {
  return section(
    6,
    "Playground",
    `<div class="arcade">${labs.map((t, i) => btn("lab" + i, `<div class="tile tile${i}">${I.star}${sprite(i)}${I.star}<small>0${i + 1}</small></div><div class="label"><b>${t}</b>${I.out}</div><p>${L(["Gambar dan unduh pixel art.", "Uji kecepatan mengetik.", "Susun lima warna.", "Lompati bug di jalan."], ["Draw and save pixel art.", "Test your typing speed.", "Build a set of five colors.", "Jump over bugs."])[i]}</p>`, "panel lab")).join("")}</div>`,
  );
}
function activity() {
  const { dates, updated, archive } = activityData();
  const years = [...new Set(dates.map((x) => x.slice(0, 4)))];
  const primaryYear = years
    .slice()
    .sort(
      (a, b) =>
        dates.filter((x) => x.startsWith(b)).length - dates.filter((x) => x.startsWith(a)).length,
    )[0];
  let offline = !dates.length,
    year = years.includes(S.year) ? S.year : primaryYear,
    days = dates.filter((x) => x.startsWith(year)),
    start = Date.UTC(+year, 0, 1),
    pad = (new Date(start).getUTCDay() + 6) % 7;
  return section(
    7,
    L("Aktivitas GitHub", "GitHub activity"),
    `<div class="panel activity"><div class="row"><h3 class="subheading" aria-label="${L("WebPortofolio · Aktivitas repositori", "WebPortofolio · Repository activity")}">${I.github} WebPortofolio</h3>${offline ? "" : `<select aria-label="${L("Tahun", "Year")}" id="year">${[...new Set(dates.map((x) => x.slice(0, 4)))].map((x) => `<option ${x == year ? "selected" : ""}>${x}</option>`).join("")}</select>`}</div>${
      offline
        ? `<p>${L("Data belum tersedia. Buka repositori atau coba lagi.", "Data unavailable. Visit the repository or retry.")}</p>${btn("retrygit", L("Coba lagi", "Retry"), "outline")}`
        : `<div class="statbar"><div><h3>${days.length} ${L("commit", days.length === 1 ? "commit" : "commits")}</h3><p>${(archive ? L("Arsip repo · ", "Repo archive · ") : L("Diperbarui · ", "Updated · ")) + dateLabel(updated, S.lang)}</p></div><div class="map"><div class="chart" aria-hidden="true">${Array.from(
            {
              length:
                Math.ceil(((new Date(Date.UTC(+year + 1, 0, 1)) - start) / 86400000 + pad) / 7) * 7,
            },
            (_, i) => {
              let x = new Date(start + (i - pad) * 86400000).toISOString().slice(0, 10),
                v = days.filter((y) => y === x).length;
              return `<i data-tip="${x} · ${v} commit" style="${x.startsWith(year) ? (v ? "background:var(--mint);opacity:" + Math.min(1, 0.45 + v * 0.1) : updated < x ? "opacity:.36" : "") : "visibility:hidden"}"></i>`;
            },
          ).join(
            "",
          )}</div><div class="row"><small>Jan</small><small>Apr</small><small>Jul</small><small>${L("Okt", "Oct")}</small><small>${L("Des", "Dec")}</small></div></div></div><details><summary>${L("Rincian per tanggal", "Breakdown by date")} · ${year}</summary>${[...new Set(days)].map((x) => `<p>${x} · ${days.filter((d) => d === x).length} commit</p>`).join("")}</details>`
    }${link(gh + "/WebPortofolio", L("Lihat di GitHub", "View on GitHub") + I.out, "textlink")}</div>`,
  );
}
function contact() {
  return section(
    9,
    L("Kontak", "Contact"),
    `<div class="contact"><div><h3>${L("Mari bekerja<br>bersama.", "Let’s work<br>together.")}</h3><div class="mailpic">${A.mail}</div><div class="mailrow">${link("mailto:" + mail, mail)}${btn("copy", I.copy, "", L("Salin email", "Copy email"))}</div>${socials(true)}</div><form id="form" action="https://formspree.io/f/xnpprrja" method="post" class="panel" novalidate>${[
      ["name", L("Nama lengkap", "Full name"), 100],
      ["email", "Email", 254],
      ["message", L("Pesan", "Message"), 5000],
    ]
      .map(
        ([k, t, n]) =>
          `<label>${t}${k === "message" ? '<textarea rows="4"' : '<input type="' + (k === "email" ? "email" : "text") + '"'} required name="${k}" autocomplete="${k === "message" ? "off" : k}" maxlength="${n}" aria-describedby="err${k}">${k === "message" ? "</textarea>" : ""}<small class="err" id="err${k}"></small></label>`,
      )
      .join(
        "",
      )}<button type="submit" class="primary">${L("Kirim pesan", "Send message")} ${I.arrow}</button><p class="hint">${L("Pesan dikirim melalui Formspree.", "Messages are sent via Formspree.")}</p><div role="status" id="status"></div></form></div>`,
  );
}
function home() {
  return (
    hero() +
    work() +
    about() +
    process() +
    timeline() +
    skills() +
    playground() +
    activity() +
    section(
      8,
      L("Catatan", "Notes"),
      listNotes("", -1, "h3") + btn("go:catatan", L("Semua catatan", "All notes") + I.arrow, "textlink"),
    ) +
    contact()
  );
}

function articles() {
  return textForNotes(S.lang);
}
function listNotes(term = "", except = -1, heading = "h2") {
  return (
    articles()
      .map(([cat, t, lead, k], i) =>
        !catalog[i]?.ready ||
        i === except ||
        !`${cat} ${t} ${names[i]} ${lead}`.toLowerCase().includes(term.toLowerCase())
          ? ""
          : btn(
              "go:n" + i,
              `<span class="noteIcon">${sprite([1, 0, 2][i])}</span><div><small>${cat} &nbsp; / &nbsp; ${names[i]} &nbsp; · &nbsp; 1 ${L("menit", "min")}</small><${heading} class="subheading">${t}</${heading}></div>${I.arrow}`,
              "note",
            ),
      )
      .join("") ||
    `<div class="boxEmpty">${I.search}<h2 class="subheading">${L("Catatan tidak ditemukan", "No notes found")}</h2>${btn("resetfilter", L("Hapus pencarian", "Clear search"), "outline")}</div>`
  );
}
const back = (k = "profile", t = L("Beranda", "Home")) => btn("go:" + k, I.back + t, "textlink back");
function notes() {
  return `<section class="wrap reading">${back("notes", L("Beranda", "Home"))}<div class="eyebrow">Andika Firmansyah &nbsp; / &nbsp; ${L("Jurnal", "Journal")}</div><h1>${L("Semua catatan", "All notes")}</h1><p>${L("Cerita tentang keputusan desain, kode, dan hal yang saya pelajari saat membuat aplikasi.", "Notes on design decisions, code and the things I learn while building apps.")}</p><label class="find">${I.search}<input type="search" aria-label="Cari / Search" id="filter" placeholder="${L("Cari judul, proyek, atau topik", "Search title, project or topic")}" value="${esc(S.filter)}"></label><div id="results">${listNotes(S.filter)}</div></section>`;
}
function note(i) {
  let [cat, t, lead, k, parts] = articles()[i];
  return `<article class="wrap reading">${back("catatan", L("Semua catatan", "All notes"))}<div class="eyebrow">${cat} &nbsp; / &nbsp; ${names[i]}</div><h1 class="sans">${t}</h1><p>${lead}</p><div class="byline">Andika Firmansyah &nbsp; · &nbsp; 1 ${L("menit baca", "min read")}<time datetime="${catalog[i].revised}">${L("Diperbarui", "Updated")} ${dateLabel(catalog[i].revised, S.lang)}</time></div>${btn("pic:" + k, pic(k, names[i]), "widepic")}<div class="toc">${parts.map(([h], j) => btn("part:" + j, count(j + 1) + " " + h)).join("")}</div>${parts.map(([h, p], j) => `<div class="prose" id="part${j}"><h2 class="detail-title">${h}</h2><p>${p}</p></div>`).join("")}<div class="call">${btn("demo" + i, I.play + L("Coba simulasi", "Try it"), "primary")}${btn("go:" + ids[i], L("Studi kasus", "Case study") + I.arrow, "textlink")}</div><h2 class="detail-title">${L("Catatan lain", "More notes")}</h2>${listNotes("", i, "h3")}</article>`;
}
function caseStudy(i) {
  let id = ids[i],
    [desc, role] = projects()[i],
    data = articles()[i],
    imgs = [
      ["wire", "draft", "timer"],
      ["maker", "scan", "rebuilt"],
      ["budget", "math", "flow"],
    ][i],
    main = S.theme == "dark" ? ["night", "qnight", "budgetnight"][i] : ["home", "maker", "budget"][i];
  return `<article class="wrap study">${back("card" + i, L("Karya pilihan", "Selected work"))}<div class="studyIntro"><div><span class="eyebrow">${L("Studi kasus", "Case study")} / ${count(i + 1)}</span><h1>${names[i]}</h1><p>${desc}</p>${links(i, true)}</div>${btn("pic:" + main, pic(main, names[i] + " · Dashboard"), "widepic")}</div><div class="meta"><div><small>${L("Peran", "Role")}</small><strong class="subheading">UI/UX · Front-end</strong></div><div><small>${L("Teknologi", "Tools")}</small><strong class="subheading">React · TypeScript</strong></div><div><small>Platform</small><strong class="subheading">Desktop · Mobile</strong></div></div><div class="prose"><h2 class="detail-title">${L("Kontribusi saya", "My contribution")}</h2><p>${role}</p></div>${data[4].map(([h, p], j) => `<div class="casepart"><div><small>${count(j + 1)} &nbsp; / &nbsp; ${L(["Masalah", "Keputusan", "Evaluasi"], ["Problem", "Decision", "Review"])[j]}</small><h2 class="detail-title">${h}</h2><p>${p}</p>${j === 1 ? btn("demo" + i, I.play + L("Coba simulasi", "Try it"), "primary") : ""}</div>${btn("pic:" + imgs[j], pic(imgs[j], names[i] + " · " + h) + I.expand, "widepic")}</div>`).join("")}<div class="row next">${link("./" + id + "/", L("Studi kasus lengkap", "Full case study") + I.out, "textlink")}${btn("go:" + ids[(i + 1) % 3], names[(i + 1) % 3] + I.arrow, "outline")}</div></article>`;
}
function lost() {
  return `<div class="lost"><div>${sprite(3)}<h1>404</h1><h2 class="detail-title">${L("Sepertinya kamu tersesat.", "Looks like you’re lost.")}</h2><p>${L("Halaman ini tidak tersedia. Pilih jalur untuk kembali.", "This page is missing. Choose your way back.")}</p><div class="call">${btn("go:profile", I.home + L("Beranda", "Home"), "primary")}${btn("go:portofolio", L("Karya pilihan", "Selected work") + I.arrow, "outline")}</div></div></div>`;
}

export {
  $,
  $$,
  d,
  root,
  app,
  mobile,
  L,
  mail,
  ids,
  names,
  labs,
  sections,
  titles,
  esc,
  btn,
  link,
  pic,
  cv,
  theme,
  navItem,
  rail,
  footer,
  snack,
  home,
  contact,
  timeline,
  activity,
  sprite,
  listNotes,
  notes,
  note,
  caseStudy,
  lost,
  articles,
};
