const API_BASE = "https://portfolio-api.sathikbashaj8.workers.dev";

const $ = (selector) => document.querySelector(selector);
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const splitList = value => Array.isArray(value) ? value : String(value || "").split(/[,|]/).map(item => item.trim()).filter(Boolean);
const dateLabel = value => {
  if (!value) return "Present";
  const date = new Date(value.length === 7 ? value + "-01" : value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-US", { month: "short", year: "numeric" }).toUpperCase();
};
const experienceLabel = () => {
  const start = new Date(2021, 9, 1), now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  if (now < new Date(now.getFullYear(), start.getMonth(), 1)) years--;
  return Math.max(0, years) + "+";
};

function renderSkills(items = []) {
  const groups = new Map();
  items.forEach(item => {
    const category = item.category || "Technical skills";
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(item.skill_name || item.name || "");
  });
  const host = $("#skills-list");
  if (!groups.size) { host.innerHTML = '<p class="empty-state">Skills will appear here once added through the admin dashboard.</p>'; return; }
  host.innerHTML = [...groups.entries()].map(([category, skills], index) => `<article class="skill-card"><div class="skill-icon">${String(index + 1).padStart(2, "0")}</div><h3>${escapeHTML(category)}</h3><p>${skills.map(escapeHTML).join(" · ")}</p></article>`).join("");
}
function renderProjects(items = []) {
  const host = $("#projects-list");
  if (!items.length) { host.innerHTML = '<p class="empty-state">Projects will appear here once added through the admin dashboard.</p>'; return; }
  host.innerHTML = items.map((item, index) => {
    const tags = splitList(item.technologies).map(tag => `<span>${escapeHTML(tag)}</span>`).join("");
    return `<article class="project-card"><div class="project-top"><span class="project-label">PROJECT / EXPERIENCE</span><span class="project-number">${String(index + 1).padStart(2, "0")}</span></div><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description || "")}</p><div class="tags">${tags}</div></article>`;
  }).join("");
}
function renderExperience(items = []) {
  const host = $("#experience-list");
  if (!items.length) { host.innerHTML = '<p class="empty-state">Professional experience will appear here once added through the admin dashboard.</p>'; return; }
  host.innerHTML = items.map(item => {
    const dates = `${dateLabel(item.start_date)} — ${item.is_current ? "PRESENT" : dateLabel(item.end_date)}`;
    const client = item.client ? ` · Client: ${escapeHTML(item.client)}` : "";
    return `<article class="timeline-item"><div class="timeline-date">${dates}</div><div><h3>${escapeHTML(item.company)}</h3><p class="role">${escapeHTML(item.designation)}${client}</p><p>${escapeHTML(item.description || "")}</p>${splitList(item.technologies).length ? `<div class="tags">${splitList(item.technologies).map(t => `<span>${escapeHTML(t)}</span>`).join("")}</div>` : ""}</div></article>`;
  }).join("");
}
function renderCertifications(items = []) {
  const host = $("#certifications-list");
  if (!items.length) { host.innerHTML = '<p class="empty-state">Certifications will appear here once added through the admin dashboard.</p>'; return; }
  host.innerHTML = items.map(item => `<article class="skill-card"><div class="skill-icon">✓</div><h3>${escapeHTML(item.name || "")}</h3><p>${escapeHTML(item.issuer || "")}${item.issue_date ? " · " + escapeHTML(dateLabel(item.issue_date)) : ""}${item.expiry_date ? " – " + escapeHTML(dateLabel(item.expiry_date)) : ""}</p></article>`).join("");
}
function renderProfile(profile) {
  if (!profile) return;
  const name = profile.full_name || "Sathik Basha J";
  $("#hero-name").textContent = name;
  document.title = name + " | Java Full Stack Developer";
  if (profile.headline) $(".eyebrow").innerHTML = '<span class="pulse"></span> ' + escapeHTML(profile.headline.toUpperCase());
  const bio = profile.bio || "Java Full Stack Developer with 5+ years of experience building and supporting enterprise applications using Java, Spring Boot, Microservices and React.js.";
  $("#hero-bio").textContent = bio;
  $("#about-bio").textContent = bio;
  if (profile.location) $("#location-label").textContent = profile.location;
  if (profile.email) {
    $("#email-link").href = "mailto:" + profile.email;
    $("#contact-email").href = "mailto:" + profile.email;
  }
  $("#contact-details").textContent = [profile.email, profile.location].filter(Boolean).join(" · ");
}
async function loadPortfolio() {
  const status = $("#api-status");
  try {
    const response = await fetch(API_BASE + "/api/public", { headers: { "Accept": "application/json" } });
    if (!response.ok) throw new Error("API returned " + response.status);
    const data = await response.json();
    renderProfile(data.profile);
    renderSkills(data.skills || []);
    renderProjects(data.projects || []);
    renderExperience(data.employment || []);
    renderCertifications(data.certifications || []);
    status.textContent = "Live data · Connected to Cloudflare D1";
    status.classList.add("connected");
  } catch (error) {
    console.error("Portfolio API error:", error);
    status.textContent = "Portfolio data is temporarily unavailable. Please try again later.";
    status.classList.add("error");
    ["skills-list", "projects-list", "experience-list", "certifications-list"].forEach(id => {
      const host = document.getElementById(id);
      if (host) host.innerHTML = '<p class="empty-state">Unable to load this section right now.</p>';
    });
  }
}
const toggle = $(".menu-toggle"), nav = $(".nav");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); toggle?.setAttribute("aria-expanded", "false");
}));
$("#year").textContent = new Date().getFullYear();
$("#experience-years").textContent = experienceLabel();
$("#stat-years").textContent = experienceLabel();
loadPortfolio();