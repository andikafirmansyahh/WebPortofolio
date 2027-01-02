import { $, $$, d, S, L, I, sprite, esc } from "./views.js";
export function game(i, session) {
  let edit = false;
  let q = $("#lab");
  if (i === 0) {
    q.innerHTML = `<div class="row"><select id="grid" aria-label="Grid"><option>16</option><option>32</option></select><input aria-label="Color" type="color" value="#673dcc"><button id="rub">${L("Hapus", "Eraser")}</button></div><canvas width="512" height="512" tabindex="0" aria-label="Pixel canvas"></canvas><div class="row"><button id="undo">Undo</button><button id="redo">Redo</button><button id="clear">${L("Bersihkan", "Clear")}</button><button class="primary" id="png">PNG ${I.download}</button></div>`;
    let canvas = $("canvas", q),
      size = 16,
      pixels = Array(256).fill(""),
      x = canvas.getContext("2d"),
      drag = false,
      undo = [],
      redo = [],
      rub = false,
      cursor = 0;
    function paint(out = false) {
      let n = 512 / size;
      x.clearRect(0, 0, 512, 512);
      pixels.forEach((v, j) => {
        let a = (j % size) * n,
          b = Math.floor(j / size) * n;
        if (v) {
          x.fillStyle = v;
          x.fillRect(a, b, n, n);
        }
        if (!out) {
          x.strokeStyle = j === cursor ? "#7857fb" : "#dfdaeb";
          x.lineWidth = j === cursor ? 3 : 1;
          x.strokeRect(a, b, n, n);
        }
      });
    }
    function push() {
      if (undo.length >= 100) undo.shift();
      undo.push(pixels.slice());
      redo = [];
      session.edit = edit = true;
    }
    function set(j) {
      pixels[j] = rub ? "" : $("input", q).value;
      cursor = j;
      paint();
    }
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      push();
      drag = true;
      canvas.onpointermove(e);
    };
    canvas.onpointerup = canvas.onpointercancel = () => (drag = false);
    canvas.onpointermove = (e) => {
      if (!drag) return;
      let r = canvas.getBoundingClientRect(),
        a = Math.floor(((e.clientX - r.left) / r.width) * size),
        b = Math.floor(((e.clientY - r.top) / r.height) * size);
      if (a >= 0 && a < size && b >= 0 && b < size) set(a + b * size);
    };
    canvas.onkeydown = (e) => {
      let n = { ArrowUp: -size, ArrowDown: size, ArrowLeft: -1, ArrowRight: 1, " ": 0 }[e.key];
      if (n != null) {
        e.preventDefault();
        if (!n) {
          push();
          set(cursor);
        } else {
          cursor = (cursor + n + size ** 2) % size ** 2;
          paint();
        }
      }
    };
    $("#grid").onchange = (e) => {
      if (edit && !confirm(L("Kosongkan kanvas?", "Reset canvas?"))) {
        e.target.value = size;
        return;
      }
      size = +e.target.value;
      cursor = 0;
      undo = [];
      redo = [];
      session.edit = edit = false;
      pixels = Array(size * size).fill("");
      paint();
    };
    $("#rub").onclick = () => $("#rub").classList.toggle("chosen", (rub = !rub));
    $("#clear").onclick = () => {
      push();
      pixels.fill("");
      paint();
    };
    for (let [id, from, to] of [
      ["undo", () => undo, () => redo],
      ["redo", () => redo, () => undo],
    ])
      $("#" + id).onclick = () => {
        if (from().length) {
          to().push(pixels);
          pixels = from().pop();
          session.edit = edit = true;
          paint();
        }
      };
    $("#png").onclick = () => {
      paint(true);
      let l = document.createElement("a");
      l.download = "pixel.png";
      l.href = canvas.toDataURL();
      l.click();
      paint();
      session.edit = edit = false;
    };
    paint();
  }
  if (i === 2) {
    let cols = ["#100D19", "#6938BC", "#C4A1FF", "#71F5CE", "#FFD67A"],
      locks = cols.map(() => false),
      pair = [0, 3];
    function paint() {
      q.innerHTML = `<div class="colors">${cols.map((v, j) => `<div><div style="background:${v}"></div><button data-copy="${v}">${v}</button><button data-lock="${j}">${locks[j] ? "◆" : "◇"} ${L(locks[j] ? "Buka" : "Kunci", locks[j] ? "Unlock" : "Lock")}</button></div>`).join("")}</div><button class="primary" id="random">${L("Acak warna", "Shuffle")}</button><div class="row">${pair.map((n, j) => `<label>${L(j ? "Teks" : "Latar", j ? "Text" : "Surface")}<select>${cols.map((v, k) => `<option value="${k}" ${n === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>`).join("")}</div><div class="contrast"></div>`;
      const show = () => {
        let lum = (v) =>
            v
              .slice(1)
              .match(/../g)
              .map((z) => parseInt(z, 16) / 255)
              .reduce(
                (s, x, k) =>
                  s +
                  [0.2126, 0.7152, 0.0722][k] *
                    (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4),
                0,
              ),
          [a, b] = pair.map((j) => cols[j]),
          [r, t] = [lum(a), lum(b)].sort((x, y) => x - y),
          ratio = (t + 0.05) / (r + 0.05);
        $(".contrast").innerHTML =
          `<div style="background:${a};color:${b}">Andika Firmansyah</div>${ratio.toFixed(2)} : 1 · ${ratio >= 4.5 ? "AA" : L("Kontras rendah", "Low contrast")}`;
      };
      $$("select", q).forEach(
        (s, j) =>
          (s.onchange = () => {
            pair[j] = +s.value;
            show();
          }),
      );
      show();
      $$("[data-lock]", q).forEach(
        (b, j) =>
          (b.onclick = () => {
            locks[j] = !locks[j];
            paint();
          }),
      );
      $$("[data-copy]", q).forEach(
        (b, j) =>
          (b.onclick = async () => {
            try {
              await navigator.clipboard.writeText(cols[j]);
              b.textContent = "✓";
            } catch {
              prompt("HEX", cols[j]);
            }
          }),
      );
      $("#random").onclick = () => {
        if (locks.every(Boolean)) {
          $("#random").textContent = L("Buka satu warna", "Unlock one color");
          return;
        }
        cols = cols.map((c, j) =>
          locks[j]
            ? c
            : "#" +
              Math.floor(Math.random() * 16777216)
                .toString(16)
                .padStart(6, "0")
                .toUpperCase(),
        );
        paint();
      };
    }
    paint();
  }
  if (i === 1 || i === 3) {
    let run = i === 3,
      lang = S.lang,
      time = 30,
      playing = false,
      done = false,
      elapsed = 0,
      value = 0,
      score = 0,
      tries = 0,
      right = 0,
      passage = "",
      ago = 0,
      lane = 100,
      jump = 0,
      high = 0;
    q.innerHTML = `<div class="row">${run ? "<span>Space / Tap</span>" : '<select id="tongue" aria-label="Language"><option value="id">ID</option><option value="en">EN</option></select><select id="limit" aria-label="Time"><option>15</option><option selected>30</option><option>60</option></select>'}<b id="result"></b></div>${run ? `<p class="hint">${L("Tekan Mulai, lalu ketuk layar atau Space untuk melompat.", "Start, then tap or press Space to jump.")}</p><div id="track" tabindex="0">${sprite(3)}<i>!</i></div>` : `<p class="hint">${L("Hitung mundur dimulai saat karakter pertama diketik.", "The timer starts on the first keystroke.")}</p><p id="passage"></p><textarea rows="2" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="${L("Ketik untuk mulai", "Type to start")}"></textarea>`}<div class="row"><button class="primary" id="start"></button><button class="outline" id="hold">${L("Jeda", "Pause")}</button><button id="reset">${L("Ulangi", "Reset")}</button></div><div class="hint" id="high"></div>`;
    let input = $("textarea", q),
      start = $("#start"),
      hold = $("#hold");
    const key = () => "portfolio.record." + i + "-" + lang + time,
      stat = () => {
        $("#result").textContent = run
          ? score + " pts"
          : Math.ceil(Math.max(0, time - elapsed)) +
            "s · " +
            score +
            " WPM · " +
            (tries ? Math.round((right / tries) * 100) : 0) +
            "%";
        $("#high").textContent =
          (done ? L("Selesai", "Finished") + " · " : "") + L("Rekor lokal", "Local best") + " " + high;
        hold.disabled = !playing;
        start.textContent = done
          ? L("Main lagi", "Replay")
          : playing
            ? run
              ? L("Lompat", "Jump")
              : L("Mengetik", "Typing")
            : elapsed
              ? L("Lanjut", "Resume")
              : L("Mulai", "Start");
      };
    function reset() {
      elapsed = score = value = tries = right = jump = 0;
      playing = done = false;
      lane = 100;
      high = 0;
      try {
        high = Number(localStorage.getItem(key())) || 0;
      } catch {}
      if (!run) {
        input.value = "";
        input.classList.remove("wrong");
        input.disabled = false;
        passage = (
          lang === "en"
            ? "Small steps make a difference when building tools for people. "
            : "Langkah kecil bisa membuat aplikasi lebih mudah digunakan. "
        ).repeat(15);
        $("#passage").textContent = passage.slice(0, 90);
      } else {
        $("#track i").style.left = "97%";
        $("#track svg").style.bottom = "0";
      }
      stat();
    }
    function pause() {
      playing = false;
      if (input) input.disabled = elapsed > 0 || done;
      stat();
    }
    function begin() {
      if (done) reset();
      if (playing) {
        if (run && !jump) jump = 0.72;
        return;
      }
      playing = true;
      ago = performance.now();
      if (input) {
        input.disabled = false;
        input.focus();
      }
      stat();
    }
    if (!run) {
      $("#tongue").value = lang;
      $("#tongue").onchange = (e) => {
        lang = e.target.value;
        reset();
      };
      $("#limit").onchange = (e) => {
        time = +e.target.value;
        reset();
      };
      input.onpaste = (e) => e.preventDefault();
      input.oninput = (e) => {
        if (!playing) begin();
        let t = input.value;
        if (e.data) {
          tries += e.data.length;
          for (let n = 0; n < e.data.length; n++)
            right += +(e.data[n] === passage[input.selectionStart - e.data.length + n]);
        }
        value = t.split("").filter((c, n) => c === passage[n]).length;
        $("#passage").innerHTML =
          "<u>" +
          esc(passage.slice(t.length, t.length + 1)) +
          "</u>" +
          esc(passage.slice(t.length + 1, t.length + 90));
        input.classList.toggle("wrong", value !== t.length);
      };
    } else {
      $("#track").onclick = begin;
    }
    const space = (e) => {
      if (
        run &&
        e.code === "Space" &&
        !e.repeat &&
        (!e.target.closest("button") || e.target === start)
      ) {
        e.preventDefault();
        begin();
      }
    };
    start.onclick = () => {
      if (run || elapsed || done) begin();
      else input.focus();
    };
    hold.onclick = pause;
    $("#reset").onclick = reset;
    reset();
    d.addEventListener("keydown", space);
    const hidden = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", hidden);
    let timer = setInterval(() => {
      if (!playing) return;
      let now = performance.now(),
        dt = (now - ago) / 1000;
      ago = now;
      elapsed += dt;
      if (run) {
        jump = Math.max(0, jump - dt);
        lane -= Math.min(74, 39 + elapsed) * dt;
        let y = 70 * Math.sin((jump / 0.72) * Math.PI);
        $("#track svg").style.bottom = y + "px";
        $("#track i").style.left = lane + "%";
        if (lane < 22 && lane > 10 && y < 26) done = true;
        if (lane < 0) lane = 100;
        score = Math.floor(elapsed * 10);
      } else {
        score = Math.round((value * 12) / Math.max(1, Math.min(elapsed, time)));
        if (elapsed >= time) done = true;
      }
      if (done) {
        pause();
        high = Math.max(high, score);
        try {
          localStorage.setItem(key(), high);
        } catch {}
      }
      stat();
    }, 32);
    session.clean = () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", hidden);
      d.removeEventListener("keydown", space);
    };
  }
}
