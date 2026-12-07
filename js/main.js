const CONTACT_EMAIL = "x00167934@mytudublin.ie";

const projects = [
  {
    title: "Discovering Movie Similarities Using Unsupervised Machine Learning",
    year: "4th year: thesis",
    category: "Machine learning",
    status: "In progress",
    summary: "Groups films into clusters based on their genres and ratings, using the MovieLens 32M dataset from GroupLens.",
    details: [
      "I'm comparing four clustering methods to see which finds the most meaningful groups of films: K-means, hierarchical clustering, Gaussian Mixture Models and DBSCAN.",
      "The project is currently at the research and literature review stage."
    ],
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Anaconda"]
  },
  {
    title: "Predicting High and Low Salary AI Jobs",
    year: "3rd year: team project",
    category: "Machine learning",
    status: "Completed",
    summary: "A supervised binary classification model that predicts whether an AI job posting is high salary or low salary.",
    details: [
      "We used the AI Job Market Trends dataset from Kaggle, with 2,000 job postings and 12 columns such as industry, job title, required skills, experience level, location and company size.",
      "Our exploratory data analysis found no missing values and no significant outliers, using boxplots and IQR checks. Most salaries fell between $100,000 and $150,000, and skills like TensorFlow, AWS and PyTorch had a slight positive link with higher pay.",
      "To prepare the data, we turned each salary range into a midpoint and split the jobs at the median into high salary (1) and low salary (0). We used Label Encoding for ordered fields like experience level and One-Hot Encoding for categories like industry and location."
    ],
    tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Kaggle"]
  },
  {
    title: "Mobile App Review System using MQTT",
    year: "2nd year: team project",
    category: "Web and mobile",
    status: "Completed",
    summary: "A web and mobile app where users leave reviews and see new reviews appear in real time.",
    details: [
      "We built the interface with HTML, CSS and Bootstrap and hosted it on Firebase. The back end used Python and Shell scripts, with MQTT handling communication between the web and mobile parts.",
      "Reviews were stored in a Firestore database, so users could see them as soon as they were posted."
    ],
    challenges: [
      "Letting several users save changes to the same file without conflicts.",
      "Choosing how the web and mobile parts should communicate.",
      "Getting the layout right with CSS and Bootstrap.",
      "Fixing a database bug where values swapped after a certain number of events."
    ],
    tech: ["HTML", "CSS", "Bootstrap", "Python", "Shell", "Firebase", "Firestore", "MQTT"]
  }
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function showToast(message) {
  $("#toastText").textContent = message;
  bootstrap.Toast.getOrCreateInstance($("#feedbackToast"), { delay: 2500 }).show();
}

let activeFilter = "All";

function renderFilters() {
  const categories = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];
  $("#projectFilters").innerHTML = categories.map((cat) => {
    const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
    const active = cat === activeFilter;
    return `<button type="button" class="btn btn-sm ${active ? "btn-primary" : "btn-outline-primary"}"
              data-filter="${escapeHtml(cat)}" aria-pressed="${active}">${escapeHtml(cat)} <span class="badge rounded-pill ${active ? "text-bg-light" : "text-bg-secondary"} ms-1">${count}</span></button>`;
  }).join("");
}

function renderProjects() {
  const list = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);
  const grid = $("#projectGrid");

  if (list.length === 0) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-light border text-center">
        No projects in this category yet. <button type="button" class="btn btn-link p-0 align-baseline" data-filter="All">Show all projects</button>
      </div></div>`;
  } else {
    grid.innerHTML = list.map((p, i) => {
      const id = `project-${projects.indexOf(p)}`;
      const statusClass = p.status === "In progress" ? "text-bg-warning" : "text-bg-light border";
      const challenges = p.challenges
        ? `<h4 class="h6 mt-3">Challenges we faced</h4><ul class="small mb-0">${p.challenges.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`
        : "";
      return `
        <div class="col-md-6 project-grid-enter" style="animation-delay:${i * 60}ms">
          <article class="card h-100 project-card" id="${id}">
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                <span class="project-year">${escapeHtml(p.year)}</span>
                <span class="badge ${statusClass}">${escapeHtml(p.status)}</span>
              </div>
              <h3 class="h5 card-title">${escapeHtml(p.title)}</h3>
              <p class="card-text">${escapeHtml(p.summary)}</p>
              <div class="mb-3">${p.tech.map((t) => `<span class="badge rounded-pill tech-badge me-1 mb-1">${escapeHtml(t)}</span>`).join("")}</div>
              <div class="collapse" id="${id}-more">
                ${p.details.map((d) => `<p class="small">${escapeHtml(d)}</p>`).join("")}
                ${challenges}
              </div>
              <button class="btn btn-sm btn-outline-primary mt-auto align-self-start" type="button"
                      data-bs-toggle="collapse" data-bs-target="#${id}-more" aria-expanded="false" aria-controls="${id}-more">
                <span class="more-label">Read more</span> <i class="bi bi-chevron-down" aria-hidden="true"></i>
              </button>
            </div>
          </article>
        </div>`;
    }).join("");

    $$("#projectGrid .collapse").forEach((el) => {
      const btn = $(`[data-bs-target="#${el.id}"]`);
      el.addEventListener("shown.bs.collapse", () => { $(".more-label", btn).textContent = "Show less"; $("i", btn).className = "bi bi-chevron-up"; });
      el.addEventListener("hidden.bs.collapse", () => { $(".more-label", btn).textContent = "Read more"; $("i", btn).className = "bi bi-chevron-down"; });
    });
  }
  $("#projectCount").textContent = `Showing ${list.length} of ${projects.length} projects`;
}

function setFilter(cat) {
  activeFilter = cat;
  renderFilters();
  renderProjects();
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-filter]");
  if (btn) setFilter(btn.dataset.filter);
});

const searchInput = $("#searchInput");
const resultsBox = $("#searchResults");
const statusEl = $("#searchStatus");
let activeIndex = -1;
let currentResults = [];

function buildIndex() {
  const items = [];
  $$("main [data-search-title]").forEach((section) => {
    const sectionTitle = section.dataset.searchTitle;
    $$("h1, h2, h3, h4, p, li, td, th, .badge, .accordion-button, .accordion-body, a.btn", section).forEach((el) => {
      if (el.querySelector("p, li, td, h3, h4")) return;
      const text = el.textContent.replace(/\s+/g, " ").trim();
      if (text.length > 1) items.push({ el, text, sectionTitle, sectionId: section.id });
    });
  });
  return items;
}

function snippet(text, query) {
  const found = text.toLowerCase().indexOf(query.toLowerCase());
  const i = found < 0 ? 0 : found;
  const start = Math.max(0, i - 30);
  const end = Math.min(text.length, i + query.length + 50);
  let s = (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
  s = escapeHtml(s);
  return s.replace(new RegExp(escapeRegex(escapeHtml(query)), "ig"), (m) => `<mark>${m}</mark>`);
}

const searchSynonyms = {
  "ml": ["machine learning"],
  "ai": ["artificial intelligence", "machine learning"],
  "nlp": ["language models and nlp", "natural language"],
  "llm": ["language models"],
  "dl": ["deep learning"],
  "uni": ["technological university dublin", "tu dublin"],
  "university": ["technological university dublin", "tu dublin"],
  "college": ["technological university dublin", "tu dublin"],
  "tud": ["tu dublin", "technological university dublin"],
  "job": ["data engineer intern", "colgate-palmolive"],
  "work": ["data engineer intern", "colgate-palmolive"],
  "internship": ["data engineer intern", "placement"],
  "colgate": ["colgate-palmolive"],
  "grades": ["overall grade", "grade"],
  "results": ["overall grade", "grade"],
  "email": ["x00167934@mytudublin.ie"],
  "cv": ["download my cv"],
  "resume": ["download my cv"],
  "js": ["javascript"],
  "db": ["database"],
  "dataviz": ["data visualisation"],
  "visualization": ["visualisation"],
  "first aid": ["st john ambulance"],
  "art": ["painting"],
  "phone": ["mobile"]
};

const normalise = (t) => t.toLowerCase().replace(/[^a-z0-9@.+#\s-]/g, " ").replace(/\s+/g, " ").trim();

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

const startsWord = (text, term) => new RegExp(`(^|[\\s-])${escapeRegex(term)}`).test(text);

function closestWord(query, words) {
  const allowed = query.length >= 8 ? 2 : 1;
  let best = null;
  let bestDist = allowed + 1;
  words.forEach((w) => {
    if (w.length < 4) return;
    const d = editDistance(query, w);
    if (d < bestDist) { bestDist = d; best = w; }
  });
  return bestDist <= allowed ? best : null;
}

function findMatches(q, index) {
  const query = normalise(q);
  const exact = index.filter((item) => startsWord(normalise(item.text), query));
  if (exact.length) return { results: exact, term: q, note: "" };

  const terms = searchSynonyms[query];
  if (terms) {
    const found = index.filter((item) => terms.some((t) => startsWord(normalise(item.text), t)));
    if (found.length) {
      const term = terms.find((t) => found.some((item) => startsWord(normalise(item.text), t)));
      return { results: found, term, note: `Showing results for “${term}”` };
    }
  }

  if (query.length >= 4 && !query.includes(" ")) {
    const words = [...new Set(index.flatMap((item) => normalise(item.text).split(" ")))];
    const guess = closestWord(query, words);
    if (guess) {
      const found = index.filter((item) => normalise(item.text).split(" ").includes(guess));
      return { results: found, term: guess, note: `Showing results for “${guess}”` };
    }
  }
  return { results: [], term: q, note: "" };
}

function runSearch() {
  const q = searchInput.value.trim();
  activeIndex = -1;
  if (q.length < 2) { closeResults(); return; }

  const match = findMatches(q, buildIndex());
  const seen = new Set();
  currentResults = match.results.filter((item) => {
    const key = item.sectionId + item.text;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 8);

  if (currentResults.length === 0) {
    resultsBox.innerHTML = `<div class="list-group-item small">
        <strong>No results for “${escapeHtml(q)}”.</strong><br>
        Check the spelling, or try a skill like <a href="#" data-suggest="Python">Python</a> or <a href="#" data-suggest="SQL">SQL</a>.
      </div>`;
    statusEl.textContent = `No results for ${q}`;
  } else {
    const note = match.note ? `<div class="list-group-item small text-body-secondary search-note"><i class="bi bi-lightbulb me-1" aria-hidden="true"></i>${escapeHtml(match.note)}</div>` : "";
    resultsBox.innerHTML = note + currentResults.map((r, i) => `
      <button type="button" class="list-group-item list-group-item-action" role="option" id="sr-${i}" data-index="${i}" aria-selected="false">
        <div class="result-section">${escapeHtml(r.sectionTitle)}</div>
        <div class="small">${snippet(r.text, match.term)}</div>
      </button>`).join("");
    statusEl.textContent = `${currentResults.length} result${currentResults.length > 1 ? "s" : ""} found${match.note ? `. ${match.note}` : ""}`;
  }
  resultsBox.hidden = false;
  searchInput.setAttribute("aria-expanded", "true");
}

function closeResults() {
  resultsBox.hidden = true;
  resultsBox.innerHTML = "";
  searchInput.setAttribute("aria-expanded", "false");
  activeIndex = -1;
}

function goToResult(i) {
  const r = currentResults[i];
  if (!r) return;
  const el = r.el;

  const pane = el.closest(".tab-pane");
  if (pane && !pane.classList.contains("active")) bootstrap.Tab.getOrCreateInstance($(`[data-bs-target="#${pane.id}"]`)).show();
  const collapse = el.closest(".collapse:not(.navbar-collapse)");
  if (collapse && !collapse.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(collapse).show();

  closeResults();
  searchInput.blur();
  setTimeout(() => {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("search-flash");
    void el.offsetWidth;
    el.classList.add("search-flash");
  }, 250);
}

function moveActive(step) {
  const items = $$("[data-index]", resultsBox);
  if (!items.length) return;
  activeIndex = (activeIndex + step + items.length) % items.length;
  items.forEach((b, i) => { b.classList.toggle("active", i === activeIndex); b.setAttribute("aria-selected", i === activeIndex); });
  items[activeIndex].scrollIntoView({ block: "nearest" });
  searchInput.setAttribute("aria-activedescendant", items[activeIndex].id);
}

let searchTimer;
searchInput.addEventListener("input", () => { clearTimeout(searchTimer); searchTimer = setTimeout(runSearch, 150); });
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
  else if (e.key === "Escape") { closeResults(); }
});
$("#searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentResults.length) runSearch();
  goToResult(activeIndex >= 0 ? activeIndex : 0);
});
resultsBox.addEventListener("click", (e) => {
  const suggest = e.target.closest("[data-suggest]");
  if (suggest) { e.preventDefault(); searchInput.value = suggest.dataset.suggest; runSearch(); searchInput.focus(); return; }
  const item = e.target.closest("[data-index]");
  if (item) goToResult(Number(item.dataset.index));
});
document.addEventListener("click", (e) => { if (!e.target.closest("#searchForm")) closeResults(); });

document.addEventListener("keydown", (e) => {
  const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);
  if (e.key === "/" && !typing) { e.preventDefault(); searchInput.focus(); }
  if (e.key === "?" && !typing) { e.preventDefault(); bootstrap.Modal.getOrCreateInstance($("#helpModal")).show(); }
});

$$("[data-help-search]").forEach((btn) => btn.addEventListener("click", () => {
  bootstrap.Modal.getOrCreateInstance($("#helpModal")).hide();
  setTimeout(() => {
    searchInput.value = btn.dataset.helpSearch;
    searchInput.focus();
    runSearch();
  }, 350);
}));

const form = $("#contactForm");
const fields = {
  name: { el: $("#cfName"), test: (v) => v.trim().length >= 2 },
  email: { el: $("#cfEmail"), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) },
  message: { el: $("#cfMessage"), test: (v) => v.trim().length >= 10 }
};

function validateField(f) {
  const ok = f.test(f.el.value);
  f.el.classList.toggle("is-invalid", !ok);
  f.el.classList.toggle("is-valid", ok);
  f.el.setAttribute("aria-invalid", String(!ok));
  return ok;
}

Object.values(fields).forEach((f) => {
  f.el.addEventListener("blur", () => { if (f.el.value) validateField(f); });
  f.el.addEventListener("input", () => { if (f.el.classList.contains("is-invalid")) validateField(f); });
});

$("#cfMessage").addEventListener("input", (e) => { $("#cfCount").textContent = `${e.target.value.length} / 500`; });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = Object.values(fields).map(validateField);
  const status = $("#cfStatus");
  if (results.includes(false)) {
    status.innerHTML = `<div class="alert alert-danger py-2 mb-0"><i class="bi bi-exclamation-circle me-1" aria-hidden="true"></i>Please fix the highlighted fields. Nothing you typed has been lost.</div>`;
    Object.values(fields).find((f) => f.el.classList.contains("is-invalid")).el.focus();
    return;
  }

  const btn = $("#cfSubmit");
  btn.disabled = true;
  $(".spinner-border", btn).classList.remove("d-none");
  $(".btn-label", btn).textContent = "Preparing email…";
  status.innerHTML = "";

  setTimeout(() => {
    const subject = encodeURIComponent(`Portfolio message from ${fields.name.el.value.trim()}`);
    const body = encodeURIComponent(`${fields.message.el.value.trim()}\n\nFrom: ${fields.name.el.value.trim()} (${fields.email.el.value.trim()})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    btn.disabled = false;
    $(".spinner-border", btn).classList.add("d-none");
    $(".btn-label", btn).textContent = "Send message";
    status.innerHTML = `<div class="alert alert-success py-2 mb-0"><i class="bi bi-check-circle me-1" aria-hidden="true"></i>
      Thanks, ${escapeHtml(fields.name.el.value.trim())}. Your email app should now be open with the message ready to send.
      If it didn't open, email me at <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</div>`;
  }, 700);
});

const themeBtn = $("#themeToggle");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  const dark = theme === "dark";
  $("i", themeBtn).className = dark ? "bi bi-sun" : "bi bi-moon-stars";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  themeBtn.setAttribute("aria-label", label);
  const tip = bootstrap.Tooltip.getInstance(themeBtn);
  if (tip) tip.setContent({ ".tooltip-inner": dark ? "Light mode" : "Dark mode" });
}
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  showToast(next === "dark" ? "Dark mode on" : "Light mode on");
});

function onScroll() {
  document.body.classList.toggle("scrolled", window.scrollY > 10);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  $("#scrollProgress").style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  $("#backToTop").classList.toggle("show", window.scrollY > 600);
}
window.addEventListener("scroll", onScroll, { passive: true });

$("#copyEmail").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    showToast("Email address copied");
  } catch (e) {
    showToast(`Copy didn't work. My email is ${CONTACT_EMAIL}`);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();


  renderFilters();
  renderProjects();
  onScroll();

  const revealEls = $$("main .section .container > *");
  if ("IntersectionObserver" in window) {
    revealEls.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => io.observe(el));
  }

  $$('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
  applyTheme(document.documentElement.getAttribute("data-bs-theme"));

  $$("#navLinks .nav-link").forEach((link) => link.addEventListener("click", () => {
    const menu = $("#navLinks");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));
});
