// 1. Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// 2. Light / dark theme toggle (remembered in the browser)
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// 3. Typing effect in the hero (change the roles to your own)
const roles = ["Web Developer", "Problem Solver", "Fast Learner"];
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1400); }
  if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 50 : 100);
}
type();

// 4. Skill filter buttons
const chips = document.querySelectorAll(".chip");
const skills = document.querySelectorAll(".skills li");
chips.forEach((chip) =>
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    skills.forEach((s) => s.classList.toggle("hide", f !== "all" && s.dataset.type !== f));
  })
);

// 5. Highlight the nav link of the section you are viewing
const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll("#navLinks a");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => observer.observe(s));

// 6. Contact form validation
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["name", "email", "message"].map((id) => document.getElementById(id));
  fields.forEach((f) => f.classList.remove("invalid"));
  const [name, email, message] = fields;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

  if (!name.value.trim()) { name.classList.add("invalid"); msg.className = "error"; msg.textContent = "Please enter your name."; return name.focus(); }
  if (!emailOk) { email.classList.add("invalid"); msg.className = "error"; msg.textContent = "Please enter a valid email address."; return email.focus(); }
  if (message.value.trim().length < 10) { message.classList.add("invalid"); msg.className = "error"; msg.textContent = "Your message should be at least 10 characters."; return message.focus(); }

  // No backend yet, so this opens the visitor's email app with the message filled in.
  const subject = encodeURIComponent("Portfolio message from " + name.value.trim());
  const body = encodeURIComponent(message.value.trim() + "\n\n" + name.value.trim() + " (" + email.value.trim() + ")");
  window.location.href = "mailto:divyadharrshini2627@gmail.com?subject=" + subject + "&body=" + body;
  msg.className = "ok";
  msg.textContent = "Thanks! Your email app should open to send this.";
  form.reset();
});

// 7. Footer year
document.getElementById("year").textContent = new Date().getFullYear();
