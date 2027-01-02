import { dates } from "./assets.js";
const key = "portfolio.repo.commits.v1",
  life = 6 * 3600000;
const archive = { dates, updated: dates[0], archive: true };
let data = archive,
  observer,
  pending;
const iso = /^\d{4}-\d{2}-\d{2}$/;
try {
  const cached = JSON.parse(localStorage.getItem(key));
  if (
    Array.isArray(cached?.dates) &&
    cached.dates.length > 0 &&
    cached.dates.length <= 1000 &&
    cached.dates.every((x) => typeof x === "string" && iso.test(x)) &&
    Number.isFinite(cached.at) &&
    cached.at <= Date.now() &&
    iso.test(cached.updated) &&
    !isNaN(Date.parse(cached.updated))
  )
    data = { ...cached, archive: Date.now() - cached.at > life };
} catch {}
export function activityData() {
  return data;
}
async function latest() {
  const days = [],
    local = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(
      "https://api.github.com/repos/andikafirmansyahh/WebPortofolio/commits?per_page=100&page=" + page,
      { credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(6000) },
    );
    if (!res.ok) throw Error();
    const batch = await res.json();
    for (const item of batch) days.push(local.format(new Date(item.commit.committer.date)));
    if (batch.length < 100 && days.length) {
      data = {
        dates: days.sort().reverse(),
        updated: local.format(new Date()),
        at: Date.now(),
        archive: false,
      };
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch {}
      return;
    }
  }
  throw Error("Incomplete repository history");
}
export function refreshActivity(fn) {
  if (!pending)
    pending = latest()
      .then(fn, () => {
        data.archive = true;
        fn();
      })
      .finally(() => (pending = null));
}
export function watchActivity(fn) {
  observer?.disconnect();
  const card = document.querySelector("#activity");
  if (!card || Date.now() - data.at < life) return;
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        refreshActivity(fn);
      }
    },
    { rootMargin: "160px" },
  );
  observer.observe(card);
}
