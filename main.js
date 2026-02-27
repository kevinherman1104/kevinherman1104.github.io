const GH_USER = "kevinherman1104";

// 🔥 PUT YOUR TOP 3 REPO NAMES HERE (exact names)
const FEATURED_REPOS = [
  "Open_DAP",
  "inventory_starToys",
  "testAnyTax",
  "sharecal",
  "Google_Finance_Automation"
];
const MANUAL_PROJECTS = [
  {
    id: "irec-music",
    title: "Choral Service | IREC Europe",
    description:
      "Event listing website for IREC Europe choral services with city filters and service info/FAQ.",
    url: "https://music.irec-europe.org/",
    // optional demo/homepage link
    homepage: "https://music.irec-europe.org/",
    screenshot: "assets/projects/irec-music.png",
    tags: ["Website", "Events"]
  }
];

function screenshotPath(repoName) {
  return `assets/projects/${repoName}.png`;
}

const yearEl = document.getElementById("year");
const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");

const projectsGrid = document.getElementById("projects-grid");
const projectsHint = document.getElementById("projectsHint");
const refreshBtn = document.getElementById("refreshProjects");

const copyEmailBtn = document.getElementById("copyEmail");
const copyLinkedInBtn = document.getElementById("copyLinkedIn");
const copyGitHubBtn = document.getElementById("copyGitHub");

const linkedInLink = document.getElementById("lnkLinkedIn");
const githubLink = document.getElementById("lnkGitHub");

const toastEl = document.getElementById("toast");

// Modal
const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalLang = document.getElementById("modalLang");
const modalStars = document.getElementById("modalStars");
const modalUpdated = document.getElementById("modalUpdated");
const modalRepoLink = document.getElementById("modalRepoLink");
const modalHomepageLink = document.getElementById("modalHomepageLink");
const modalImg = document.getElementById("modalImg");

yearEl.textContent = new Date().getFullYear();

/* ---------------------------
   Toast
---------------------------- */
let toastTimer = null;
function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}

/* ---------------------------
   Theme toggle
---------------------------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
}
function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return applyTheme(saved);
  applyTheme("light"); 
}
themeToggle?.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});
initTheme();

/* ---------------------------
   Language switch EN/ID
---------------------------- */
const I18N = {
  en: {
    subtitle: "QA / Automation Engineer (SDET) · Berlin, Germany",
    nav_about: "About",
    nav_skills: "Skills",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_contact: "Contact",
    kicker: "Automation that’s stable, readable, and CI-friendly.",
    lead:
      "I build reliable test automation and quality gates for web & mobile products using Playwright, Appium, Selenium, and Karate — focused on stability, coverage, and release confidence.",
    cta_projects: "View top projects",
    cta_resume: "Download CV (PDF)",
    copy_linkedin: "Copy LinkedIn",
    copy_github: "Copy GitHub",
    about_title: "About",
    about_body:
      "QA / Automation Engineer with experience across web, mobile, and API testing. I improve automation coverage, stabilize pipelines, and help teams ship safer releases.",
    about_enjoy_title: "What I enjoy",
    about_enjoy_body: "Turning flaky tests into reliable signals and making CI a place teams can trust.",
    about_deliver_title: "What I deliver",
    about_deliver_body: "Readable automation, quick feedback loops, and risk-based release checks.",
    skills_title: "Skills",
    skills_hint: "Filter by category.",
    skills_all: "All",
    skills_testing: "Testing",
    skills_automation: "Automation",
    skills_programming: "Programming",
    skills_tools: "Tools",
    skills_group_testing: "Automation & Testing",
    skills_group_prog: "Programming",
    skills_group_tools: "Tools & Platforms",
    exp_title: "Experience",
    exp_hint: "Recent roles, summarized for quick scanning.",
    projects_title: "Top Projects",
    projects_hint: "Click a project to open details.",
    projects_refresh: "Refresh",
    projects_screenshots_hint:
      "Tip: Add screenshots at assets/projects/<repo>.png (example: assets/projects/Automation_Test.png)",
    contact_title: "Contact",
    contact_hint: "Quick ways to reach me.",
    contact_email: "Email",
    copy_email: "Copy email",
    modal_open_repo: "Open repo",
    modal_open_demo: "Open demo",
    toast_email: "Email copied!",
    toast_linkedin: "LinkedIn link copied!",
    toast_github: "GitHub link copied!",
    toast_copy_fail: "Copy failed — select and copy manually."
  },
  id: {
    subtitle: "QA / Automation Engineer (SDET) · Berlin, Jerman",
    nav_about: "Tentang",
    nav_skills: "Keahlian",
    nav_experience: "Pengalaman",
    nav_projects: "Proyek",
    nav_contact: "Kontak",
    kicker: "Automation yang stabil, rapi, dan siap CI.",
    lead:
      "Saya membangun test automation dan quality gate yang andal untuk produk web & mobile menggunakan Playwright, Appium, Selenium, dan Karate — fokus pada stabilitas, coverage, dan kualitas rilis.",
    cta_projects: "Lihat 3 proyek terbaik",
    cta_resume: "Unduh CV (PDF)",
    copy_linkedin: "Salin LinkedIn",
    copy_github: "Salin GitHub",
    about_title: "Tentang",
    about_body:
      "QA / Automation Engineer dengan pengalaman testing web, mobile, dan API. Saya meningkatkan coverage automation, menstabilkan pipeline, dan membantu tim merilis dengan lebih aman.",
    about_enjoy_title: "Yang saya suka",
    about_enjoy_body: "Mengubah test flaky jadi sinyal yang bisa dipercaya dan membuat CI lebih stabil.",
    about_deliver_title: "Yang saya hasilkan",
    about_deliver_body: "Automation yang readable, feedback cepat, dan pengecekan rilis berbasis risiko.",
    skills_title: "Keahlian",
    skills_hint: "Filter berdasarkan kategori.",
    skills_all: "Semua",
    skills_testing: "Testing",
    skills_automation: "Automation",
    skills_programming: "Programming",
    skills_tools: "Tools",
    skills_group_testing: "Automation & Testing",
    skills_group_prog: "Programming",
    skills_group_tools: "Tools & Platform",
    exp_title: "Pengalaman",
    exp_hint: "Role terbaru, diringkas untuk cepat dibaca.",
    projects_title: "Proyek Terbaik",
    projects_hint: "Klik proyek untuk melihat detail.",
    projects_refresh: "Muat ulang",
    projects_screenshots_hint:
      "Tips: Tambahkan screenshot di assets/projects/<repo>.png (contoh: assets/projects/Automation_Test.png)",
    contact_title: "Kontak",
    contact_hint: "Cara cepat menghubungi saya.",
    contact_email: "Email",
    copy_email: "Salin email",
    modal_open_repo: "Buka repo",
    modal_open_demo: "Buka demo",
    toast_email: "Email tersalin!",
    toast_linkedin: "Link LinkedIn tersalin!",
    toast_github: "Link GitHub tersalin!",
    toast_copy_fail: "Gagal menyalin — silakan copy manual."
  }
};

function setLang(lang) {
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang === "id" ? "id" : "en";
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

function initLang() {
  const saved = localStorage.getItem("lang");
  setLang(saved === "id" ? "id" : "en");
}
langToggle?.addEventListener("click", () => {
  const current = localStorage.getItem("lang") === "id" ? "id" : "en";
  setLang(current === "en" ? "id" : "en");
});
initLang();

/* ---------------------------
   Copy buttons
---------------------------- */
async function copyText(text, okMsgKey) {
  const lang = localStorage.getItem("lang") === "id" ? "id" : "en";
  const dict = I18N[lang] || I18N.en;

  try {
    await navigator.clipboard.writeText(text);
    toast(dict[okMsgKey]);
  } catch {
    toast(dict.toast_copy_fail);
  }
}

copyEmailBtn?.addEventListener("click", () => copyText("liemkevin1104@gmail.com", "toast_email"));
copyLinkedInBtn?.addEventListener("click", () => copyText(linkedInLink.href, "toast_linkedin"));
copyGitHubBtn?.addEventListener("click", () => copyText(githubLink.href, "toast_github"));

/* ---------------------------
   Reveal on scroll
---------------------------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}
initReveal();

/* ---------------------------
   Scroll-spy for nav highlight
---------------------------- */
function initScrollSpy() {
  const sections = ["about","skills","experience","projects","contact"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const links = Array.from(document.querySelectorAll(".nav a[data-section]"));

  function setActive(id) {
    links.forEach(a => a.classList.toggle("is-active", a.getAttribute("data-section") === id));
  }

  if (!("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver((entries) => {
    // choose the most visible entry
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visible?.target?.id) setActive(visible.target.id);
  }, { threshold: [0.25, 0.4, 0.55] });

  sections.forEach(s => io.observe(s));
}
initScrollSpy();

/* ---------------------------
   Skills badges + filter
---------------------------- */
const SKILLS = [
  { name: "Playwright", cat: "automation" },
  { name: "Appium", cat: "automation" },
  { name: "Selenium", cat: "automation" },
  { name: "Karate", cat: "testing" },
  { name: "Postman", cat: "testing" },
  { name: "TestRail", cat: "testing" },
  { name: "Java", cat: "programming" },
  { name: "Python", cat: "programming" },
  { name: "TypeScript", cat: "programming" },
  { name: "Jenkins", cat: "tools" },
  { name: "Jira", cat: "tools" },
  { name: "AWS", cat: "tools" },
  { name: "BigQuery", cat: "tools" }
];

const skillsBadgesEl = document.getElementById("skillsBadges");

function renderBadges() {
  if (!skillsBadgesEl) return;
  skillsBadgesEl.innerHTML = "";
  const frag = document.createDocumentFragment();

  SKILLS.forEach(s => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "badge";
    el.setAttribute("data-cat", s.cat);
    el.setAttribute("aria-label", `${s.name} (${s.cat})`);
    el.innerHTML = `<span class="dot" aria-hidden="true"></span><span>${s.name}</span>`;
    el.addEventListener("click", () => toast(`${s.name}`));
    frag.appendChild(el);
  });

  skillsBadgesEl.appendChild(frag);
}
renderBadges();

function setSkillFilter(filter) {
  const tabs = document.querySelectorAll(".tab[data-skill-filter]");
  tabs.forEach(t => {
    const active = t.getAttribute("data-skill-filter") === filter;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });

  document.querySelectorAll(".badge[data-cat]").forEach(b => {
    const cat = b.getAttribute("data-cat");
    const hide = filter !== "all" && cat !== filter;
    b.classList.toggle("is-hidden", hide);
  });
}

document.querySelectorAll(".tab[data-skill-filter]").forEach(btn => {
  btn.addEventListener("click", () => setSkillFilter(btn.getAttribute("data-skill-filter")));
});
setSkillFilter("all");

/* ---------------------------
   Projects (3 repos) + screenshots + modal
---------------------------- */
function fmtDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}

function pill(text) {
  const span = document.createElement("span");
  span.className = "pill";
  span.textContent = text;
  return span;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function fetchRepo(repoName) {
  const res = await fetch(`https://api.github.com/repos/${GH_USER}/${repoName}`);
  if (!res.ok) throw new Error(`Repo not found: ${repoName} (HTTP ${res.status})`);
  return await res.json();
}

function projectCard(repo) {
  const el = document.createElement("article");
  el.className = "card project-card";
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", `Open project details: ${repo.name}`);

  const desc = repo.description ? repo.description : "No description yet. Add one in GitHub repo settings.";
  const lang = repo.language ?? "—";
  const stars = repo.stargazers_count ?? 0;

  el.innerHTML = `
    <div class="project-top">
      <div>
        <h3>${escapeHtml(repo.name)}</h3>
        <p class="muted small">${escapeHtml(desc)}</p>
      </div>
      <span class="pill" aria-label="Stars">${stars} ★</span>
    </div>

    <img class="project-img" alt="" loading="lazy" />

    <div class="badges" aria-label="Project metadata"></div>
  `;

  const img = el.querySelector(".project-img");
  img.src = screenshotPath(repo.name);
  img.alt = `${repo.name} screenshot`;
  img.addEventListener("error", () => {
    img.alt = "";
    img.removeAttribute("src"); // hide broken image icon
    img.style.display = "none";
  });

  const badges = el.querySelector(".badges");
  badges.appendChild(pill(`Language: ${lang}`));
  badges.appendChild(pill(`Updated: ${fmtDate(repo.updated_at)}`));

  function open() { openModal(repo); }
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });

  return el;
}

function manualProjectCard(p) {
  const el = document.createElement("article");
  el.className = "card project-card";
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", `Open project details: ${p.title}`);

  el.innerHTML = `
    <div class="project-top">
      <div>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="muted small">${escapeHtml(p.description || "")}</p>
      </div>
      <span class="pill">External</span>
    </div>

    <img class="project-img" alt="" loading="lazy" />

    <div class="badges" aria-label="Project metadata"></div>
  `;

  const img = el.querySelector(".project-img");
  if (p.screenshot) {
    img.src = p.screenshot;
    img.alt = `${p.title} screenshot`;
    img.addEventListener("error", () => {
      img.alt = "";
      img.removeAttribute("src");
      img.style.display = "none";
    });
  } else {
    img.style.display = "none";
  }

  const badges = el.querySelector(".badges");
  (p.tags || []).forEach(t => badges.appendChild(pill(t)));

  function open() { openManualModal(p); }
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });

  return el;
}

function openManualModal(p) {
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.description || "";
  modalLang.textContent = "Type: External website";
  modalStars.textContent = "";     // you can hide this pill if you want
  modalUpdated.textContent = "";   // external project doesn’t have updated_at

  modalRepoLink.href = p.url;
  modalRepoLink.textContent = "Open website";

  if (p.homepage) {
    modalHomepageLink.href = p.homepage;
    modalHomepageLink.style.display = "inline-flex";
  } else {
    modalHomepageLink.style.display = "none";
  }

  if (p.screenshot) {
    modalImg.src = p.screenshot;
    modalImg.alt = `${p.title} screenshot`;
    modalImg.style.display = "";
    modalImg.onerror = () => {
      modalImg.alt = "";
      modalImg.removeAttribute("src");
      modalImg.style.display = "none";
    };
  } else {
    modalImg.style.display = "none";
  }

  if (typeof modal.showModal === "function") modal.showModal();
  else window.open(p.url, "_blank", "noopener");
}


async function loadFeaturedRepos() {
  projectsHint.textContent = "Loading…";
  projectsGrid.innerHTML = "";

  // 1) Render manual projects first (e.g., your IREC website)
const manualFrag = document.createDocumentFragment();
MANUAL_PROJECTS.forEach(p => manualFrag.appendChild(manualProjectCard(p)));
projectsGrid.appendChild(manualFrag);


  try {
    const repos = await Promise.all(FEATURED_REPOS.map(fetchRepo));
    repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    const frag = document.createDocumentFragment();
    repos.forEach(r => frag.appendChild(projectCard(r)));
    projectsGrid.appendChild(frag);

    const lang = localStorage.getItem("lang") === "id" ? "id" : "en";
    projectsHint.textContent = (lang === "id")
      ? `Menampilkan ${repos.length} proyek pilihan`
      : `Showing ${repos.length} featured projects`;
  } catch (err) {
    console.error(err);
    projectsHint.textContent = "Failed to load";
    projectsGrid.innerHTML = `
      <p class="muted">
        Couldn’t load featured projects. Check repo names in <code>main.js</code>.
      </p>
    `;
  }
}

refreshBtn?.addEventListener("click", loadFeaturedRepos);

function openModal(repo) {
  modalTitle.textContent = repo.name;
  modalDesc.textContent = repo.description || "No description yet.";
  modalLang.textContent = `Language: ${repo.language ?? "—"}`;
  modalStars.textContent = `Stars: ${repo.stargazers_count ?? 0}`;
  modalUpdated.textContent = `Updated: ${fmtDate(repo.updated_at)}`;
  modalRepoLink.href = repo.html_url;

  // screenshot
  modalImg.src = screenshotPath(repo.name);
  modalImg.alt = `${repo.name} screenshot`;
  modalImg.style.display = "";
  modalImg.onerror = () => {
    modalImg.alt = "";
    modalImg.removeAttribute("src");
    modalImg.style.display = "none";
  };

  const homepage = repo.homepage && repo.homepage.trim();
  if (homepage) {
    modalHomepageLink.href = homepage;
    modalHomepageLink.style.display = "inline-flex";
  } else {
    modalHomepageLink.style.display = "none";
  }

  if (typeof modal.showModal === "function") modal.showModal();
  else window.open(repo.html_url, "_blank", "noopener");
}

closeModalBtn?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (e) => {
  const rect = modal.getBoundingClientRect();
  const clickedOutside =
    e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
  if (clickedOutside) modal.close();
});

loadFeaturedRepos();
