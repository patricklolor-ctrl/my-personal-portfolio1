// ===== EDIT YOUR DETAILS HERE =====
const SHOW_FILES = false; // set to true after uploading your activity HTML files
const PROFILE = {
  name: "Patrick Laurence Lolor",
  email: "",     // e.g. "you@example.com"
  facebook: "",  // full https:// link
  github: "https://github.com/patricklolor-ctrl/my-personal-portfolio"     // full https:// link
};

// [icon, title, description, tag]
const SKILLS = [
  ["C++", "C++", "Writing programs and practicing problem-solving logic.", "Coursework"],
  ["</>", "HTML", "Creating website structures.", "Web"],
  ["{ }", "CSS", "Designing and styling responsive websites.", "Web"],
  ["JS", "JavaScript", "Making websites interactive.", "Web"],
  ["Py", "Python", "Writing scripts and basic programs.", "Programming"],
  ["🌐", "Basic Networking", "Understanding devices, connections and network fundamentals.", "Fundamentals"],
  ["🤖", "AI and Machine Learning", "Studying core concepts and applications.", "Learning"]
];

// To add a screenshot: image: "images/my-photo.jpg"
// sample: true marks a placeholder to replace with your own work.
function lab(category, title, description, file, extra = {}) {
  return { category, title, description, file, subject: "Add subject", tools: [], image: "", date: "", ...extra };
}
const LABS = [
  lab("Other", "ITE10AssignmentPatrickLaurence", "My ITE10 assignment.", "", { subject: "ITE10" }),
  lab("Other", "ITE10-DAVYPATRICK", "My laboratory activity.", "ITE10-DAVYPATRICK Laboratory Activity CO1.html", { subject: "ITE10" }),
  lab("Other", "PatrickLaurence.Assignment indiv", "My individual assignment.", ""),
  lab("Database", "CUTAMORA & LOLOR SURVEY", "My data and information laboratory activity.", "CUTAMORA & LOLOR SURVEY Laboratory Activity Data and Information.html"),
  lab("Database", "CUTAMORA & LOLOR", "My data and information laboratory activity.", "CUTAMORA & LOLOR Laboratory Activity Data and Information.html"),
  lab("Web", "style.css", "My web development laboratory activity.", "style.cssLaboratory Activity Web Development.html", { tools: ["CSS"] }),
  lab("Web", "index.html", "My web development laboratory activity.", "index.html Laboratory Activity Web Development.html", { tools: ["HTML"] }),
  lab("Web", "ITE10_Chapter6", "My web development laboratory activity.", "ITE10_Chapter6 Web_Development Laboratory Activity Web Development.html", { subject: "ITE10" }),
  lab("Other", "iloveJpatrick", "My laboratory activity.", ""),
  lab("Other", "lab", "My laboratory activity.", ""),
  lab("Web", "Mini Activity JavaScript Basics", "My JavaScript basics mini activity.", "", { tools: ["JavaScript"] })
];

const PROJECTS = [
  { title: "Personal Portfolio Website", category: "Web", image: "", github: "",
    description: "This responsive website presenting my skills, laboratory work and projects.",
    tools: ["HTML", "CSS", "JavaScript"] }
];

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const tags = (list) => list.map((t) => `<span class="tag">${esc(t)}</span>`).join("");
const thumb = (item) => item.image
  ? `<img class="thumb" src="${esc(item.image)}" alt="Screenshot of ${esc(item.title)}">`
  : `<div class="thumb" aria-hidden="true">${esc(item.category.split(",")[0])}</div>`;
const workCard = (item, type, i) => `<article class="card work">${thumb(item)}<div class="body">
  <h3>${esc(item.title)}</h3><p>${esc(item.description)}</p>
  <button class="btn" data-type="${type}" data-index="${i}">View Details</button></div></article>`;

// RENDER
document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = PROFILE.name));
$("#skillGrid").innerHTML = SKILLS.map(([icon, title, text, tag]) =>
  `<article class="card"><span class="icon" aria-hidden="true">${esc(icon)}</span><h3>${title}</h3><p>${text}</p>${tags([tag])}</article>`).join("");
$("#projectGrid").innerHTML = PROJECTS.map((p, i) => workCard(p, "project", i)).join("");

function showLabs(filter) {
  $("#labGrid").innerHTML = LABS.map((l, i) =>
    filter === "All" || l.category === filter ? workCard(l, "lab", i) : "").join("");
}
$("#filters").innerHTML = ["All", ...new Set(LABS.map((l) => l.category))]
  .map((c) => `<button aria-pressed="${c === "All"}">${c}</button>`).join("");
$("#filters").addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  document.querySelectorAll("#filters button").forEach((b) => b.setAttribute("aria-pressed", b === button));
  showLabs(button.textContent);
});
showLabs("All");

$("#links").innerHTML = [
  ["Email", PROFILE.email, PROFILE.email && `mailto:${PROFILE.email}`],
  ["Facebook", "View profile", PROFILE.facebook],
  ["GitHub", "View profile", PROFILE.github]
].map(([label, text, url]) => url
  ? `<li><a href="${esc(url)}" target="_blank" rel="noopener">${label}: ${esc(text)}</a></li>`
  : `<li><span>${label}: to be added</span></li>`).join("");

// DETAILS POPUP
const dialog = $("#details");
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-type]");
  if (!button) return;
  const item = (button.dataset.type === "lab" ? LABS : PROJECTS)[button.dataset.index];
  const info = [item.subject && `Course: ${item.subject}`, item.date && `Completed: ${item.date}`].filter(Boolean);
  $("#detailsBody").innerHTML = `<h3>${esc(item.title)}</h3>${thumb(item)}<p>${esc(item.description)}</p>
    <p>${info.map(esc).join("<br>")}</p>${tags(item.tools)}<div>
    ${SHOW_FILES && item.file ? `<a class="btn" href="${esc(encodeURI(item.file))}" target="_blank" rel="noopener">Open Activity</a>` : ""}
    ${item.github ? `<a class="btn" href="${esc(item.github)}" target="_blank" rel="noopener">View on GitHub</a>` : ""}</div>`;
  dialog.showModal();
});
$(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

// MOBILE MENU
const nav = $("#nav"), menuBtn = $("#menuBtn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.matches("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// CONTACT FORM
const form = $("#contactForm");
function check(field) {
  const value = field.value.trim();
  let error = "";
  if (!value) error = "Please enter your " + field.name + ".";
  else if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Enter a valid email, like name@example.com.";
  else if (field.name === "message" && value.length < 10) error = "Please write at least 10 characters.";
  field.setAttribute("aria-invalid", Boolean(error));
  field.nextElementSibling.textContent = error;
  return !error;
}
function sendMessage(event) {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  const invalid = fields.filter((f) => !check(f));
  if (invalid.length) return invalid[0].focus();
  const [name, email, subject, message] = fields.map((f) => f.value.trim());
  if (!PROFILE.email) {
    $("#formStatus").textContent = "Your message was not sent: the site owner has not added an email address yet.";
    return;
  }
  // GitHub Pages has no server, so this opens the visitor's email app.
  window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;
  $("#formStatus").textContent = `Thank you, ${name}! Press Send in your email app to deliver the message.`;
}
form.addEventListener("submit", sendMessage);
form.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") check(e.target); });

// TYPING ANIMATION
const text = "Aspiring IT Professional and Web Developer";
let index = 0;
function typeEffect() {
  if (index < text.length) {
    $("#typing").textContent += text.charAt(index++);
    setTimeout(typeEffect, 70);
  }
}
typeEffect();

// SCROLL ANIMATION, ACTIVE LINK, BACK TO TOP
const sections = document.querySelectorAll("main section");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) en.target.classList.add("show");
  }));
  sections.forEach((s) => { if (s.id !== "home") { s.classList.add("reveal"); observer.observe(s); } });
}
function onScroll() {
  let current = "home";
  sections.forEach((s) => { if (s.getBoundingClientRect().top < 140) current = s.id; });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
  $("#toTop").classList.toggle("visible", window.scrollY > 500);
}
function backToTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }
$("#toTop").addEventListener("click", backToTop);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
