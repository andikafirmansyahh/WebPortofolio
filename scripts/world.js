// Fetch just the active composition, caching each theme for subsequent switches.
const directory = new URL("../assets/v3/", import.meta.url);

const skies = new Map();
let observer, visibility;
function setVisibility() {
  const hero = document.getElementById("profile");
  if (!hero) return;
  const r = hero.getBoundingClientRect();
  hero.classList.toggle("out-of-view", document.hidden || r.bottom <= 0 || r.top >= innerHeight);
}
document.addEventListener("visibilitychange", setVisibility);
function updateSky() {
  const host = document.querySelector(".world");
  if (!host) return;
  const theme = document.documentElement.dataset.theme;
  const { clientWidth: w, clientHeight: h } = host;
  const mobile = w <= h;
  const orientation = mobile ? "portrait" : "landscape";
  const key = orientation + "-" + theme;
  const fit = () => {
    const f = w / h / (mobile ? 200 / 365 : 480 / 318);
    const sx = Math.min(1, 1 / f),
      sy = Math.min(1, f),
      cx = mobile ? 140.5 : 363.5,
      cy = mobile ? 178.5 : 108.5;
    for (const el of host.querySelectorAll(".sunbody"))
      el.setAttribute(
        "transform",
        Math.abs(1 - f) < 0.006
          ? ""
          : `translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`,
      );
  };
  if (host.dataset.key === key) {
    fit();
    return;
  }
  host.dataset.key = key;
  if (!skies.has(key))
    skies.set(
      key,
      fetch(new URL(key + ".svg", directory)).then(async (res) => {
        if (!res.ok) throw Error("Artwork unavailable");
        const svg = new DOMParser().parseFromString(await res.text(), "image/svg+xml").documentElement;
        if (svg.localName !== "svg") throw Error("Invalid artwork");
        return svg;
      }),
    );
  skies
    .get(key)
    .then((svg) => {
      if (!host.isConnected || host.dataset.key !== key) return;
      if (!host.querySelector("." + orientation)) host.replaceChildren();
      let next = host.querySelector("." + (theme === "light" ? "day" : "night"));
      if (!next) {
        next = document.importNode(svg, true);
        if (host.firstChild) next.classList.add("incoming");
        host.append(next);
      }
      fit();
      requestAnimationFrame(() => {
        if (host.dataset.key === key) {
          next.classList.remove("incoming");
          host.dataset.active = theme;
        }
      });
    })
    .catch(() => {
      skies.delete(key);
      if (host.dataset.key === key) {
        delete host.dataset.key;
        host.classList.add("fallback-sky");
      }
    });
}
function watchWorld() {
  observer?.disconnect();
  visibility?.disconnect();
  const node = document.querySelector(".world");
  if (!node) return;
  observer = new ResizeObserver(updateSky);
  observer.observe(node);
  visibility = new IntersectionObserver(setVisibility);
  visibility.observe(node);
  setVisibility();
  updateSky();
}

export { updateSky, watchWorld };
