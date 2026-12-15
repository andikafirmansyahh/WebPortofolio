const preference = matchMedia('(prefers-reduced-motion: reduce)');
const motion = document.querySelector('#motion');
let paused = preference.matches;
function updateMotion() {
  document.documentElement.dataset.motion = paused ? 'paused' : 'playing';
  motion.textContent = paused ? 'Putar animasi' : 'Jeda animasi';
}
motion.addEventListener('click', () => { paused = !paused; updateMotion(); });
preference.addEventListener('change', event => { paused = event.matches; updateMotion(); });
document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('tab-hidden', document.hidden);
});
updateMotion();

const menu = document.querySelector('#navMenu');
const menuButton = document.querySelector('#mobileToggle');
function setMenu(open) {
  menu.classList.toggle('active',open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Tutup' : 'Menu';
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
menu.addEventListener('click', event => { if(event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {setMenu(false);menuButton.focus();}
});

const form = document.querySelector('#contactForm');
const success = document.querySelector('#contactSuccess');
const submit = document.querySelector('#submitBtn');
const status = document.querySelector('#formStatus');
const reset = document.querySelector('#resetFormBtn');
form.addEventListener('submit', async event => {
  event.preventDefault();
  if(submit.disabled) return;
  submit.disabled = true;
  submit.textContent = 'Mengirim…';
  status.textContent = '';
  try {
    const response = await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
    if(!response.ok) throw new Error('send');
    form.hidden = true;
    success.style.display = 'flex';
    form.reset();
    reset.focus();
  } catch {
    status.textContent = 'Pesan belum terkirim. Coba lagi atau hubungi saya melalui email.';
  } finally {
    submit.disabled = false;
    submit.textContent = 'Kirim Pesan';
  }
});
reset.addEventListener('click', () => {
  success.style.display = 'none';
  form.hidden = false;
  form.elements.name.focus();
});

function setupActiveNav() {
  const navbar = document.querySelector(".navbar");
  const links = document.querySelectorAll("#navMenu .nav-link");
  const sections = document.querySelectorAll("main > section[id]");

  if (!navbar || !links.length || !sections.length) return;

  // Pendidikan dan Skills berada di bawah menu Tentang.
  const parentMenu = {
    education: "about",
    skills: "about",
  };

  function updateActiveNav() {
    const batas = navbar.getBoundingClientRect().bottom + 24;
    let currentId = "";

    for (const section of sections) {
      if (section.getBoundingClientRect().top > batas) break;
      currentId = section.id;
    }

    const target = `#${parentMenu[currentId] ?? currentId}`;

    for (const link of links) {
      if (link.hash === target) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav);
  window.addEventListener("pageshow", updateActiveNav);
  updateActiveNav();
}

setupActiveNav();

const plannerDemo = document.querySelector("#plannerDemo");

if (plannerDemo) {
  const tasks = plannerDemo.querySelectorAll('input[type="checkbox"]');
  const count = plannerDemo.querySelector("#plannerCount");
  const progress = plannerDemo.querySelector("#plannerProgress");

  function updatePlannerPreview() {
    const completed = [...tasks].filter(task => task.checked).length;

    count.textContent = `${completed}/${tasks.length} selesai`;
    progress.max = tasks.length;
    progress.value = completed;
  }

  plannerDemo.addEventListener("change", updatePlannerPreview);
  updatePlannerPreview();
}

document.querySelectorAll("#experience .exp-card").forEach((card, index) => {
  const header = card.querySelector(".exp-header");
  const role = header?.querySelector(".exp-role");
  const org = header?.querySelector(".exp-org");
  const date = header?.querySelector(".exp-date");

  if (!role || !org || !date) return;

  const details = document.createElement("details");
  details.className = "exp-details";
  details.open = index === 0;

  const summary = document.createElement("summary");

  const title = document.createElement("strong");
  title.className = "exp-summary-role";
  title.textContent = role.textContent.trim();

  const organization = document.createElement("span");
  organization.className = "exp-summary-org";
  organization.textContent = org.textContent.trim();

  // Pindahkan tanggal asli agar isinya tetap sesuai dengan HTML.
  summary.append(title, organization, date);
  header.remove();

  // Deskripsi dan tag keterampilan menjadi isi yang bisa dibuka.
  details.append(summary, ...card.children);
  card.append(details);
});