const $ = (s) => document.querySelector(s);

// Small helper: build an element safely (text is never treated as HTML).
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
const tags = (list) => el("ul", { className: "tags" }, ...list.map((t) => el("li", { textContent: t })));
const link = (url, text, cls = "btn") => el("a", { href: url, textContent: text, className: cls, target: "_blank", rel: "noopener" });

/* Page content */
$("#intro").textContent = SITE.intro;
if (SITE.photo) $("#portrait").src = SITE.photo;
if (SITE.resume) Object.assign($("#resume"), { href: SITE.resume, hidden: false });

// Show "TODO: ..." text as a clear "fill this in" label.
const fill = (t) => t.startsWith("TODO:") ? el("span", { className: "todo", textContent: "Add: " + t.slice(5).trim() }) : t;
function rich(text) {
  const at = text.indexOf("TODO:");
  return at > 0 ? el("span", {}, text.slice(0, at), fill(text.slice(at))) : fill(text);
}
const tile = (title, body) => el("div", { className: "tile" }, el("dt", { textContent: title }), el("dd", {}, body));
SITE.about.forEach(([k, v]) => $("#about-list").append(tile(k, rich(v))));
SITE.experience.forEach(([title, items]) => $("#experience-list").append(
  tile(title, el("ul", { className: "points" }, ...items.map((t) => el("li", { textContent: t }))))
));
Object.entries(SITE.skills).forEach(([k, v]) => $("#skill-list").append(tile(k, tags(v))));

const shot = (p) => p.image
  ? el("img", { className: "shot", src: p.image, alt: `Screenshot of ${p.name}` })
  : el("div", { className: "shot", textContent: p.name });

const githubLink = (p) => p.github
  ? link(p.github, "View on GitHub", "btn solid")
  : el("span", { className: "todo", textContent: "Add: GitHub link" });

SITE.projects.forEach((p) => $("#project-list").append(
  el("article", { className: "card" }, shot(p),
    el("h2", { textContent: p.name }), el("p", { textContent: p.summary }),
    el("h3", { textContent: "The problem" }), el("p", { textContent: p.problem }),
    el("h3", { textContent: "The solution" }),
    el("ul", { className: "points" }, ...p.solution.map((s) => el("li", { textContent: s }))),
    tags(p.tech.map((t) => t.replace("TODO:", "Add:"))),
    el("div", { className: "actions" }, githubLink(p)))
));

SITE.socials.filter((s) => s.url).forEach((s) => {
  const a = link(s.url, "", "");
  a.append(el("i", { className: `fa-brands ${s.icon}` }), ` ${s.name}`);
  $("#socials").append(el("li", {}, a));
});


/* Contact form */
const form = $("#form");
const status = $("#status");
const rules = {
  name: (v) => (v.length >= 2 ? "" : "Enter your name."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email like name@example.com."),
  subject: (v) => (v.length >= 3 ? "" : "Enter a subject of at least 3 characters."),
  message: (v) => (v.length >= 10 ? "" : "Write at least 10 characters.")
};

function check(field) {
  const input = form.elements[field];
  const error = rules[field](input.value.trim());
  input.setAttribute("aria-invalid", Boolean(error));
  input.nextElementSibling.textContent = error;
  return !error;
}
Object.keys(rules).forEach((f) => form.elements[f].addEventListener("blur", () => check(f)));

function show(message, type) {
  status.textContent = message;
  status.className = type;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  show("", "");
  const results = Object.keys(rules).map(check);   // check every field, not just the first
  if (results.includes(false)) return show("Fix the highlighted fields and send again.", "bad");

  const button = form.querySelector("button");
  button.disabled = true;
  button.textContent = "Sending…";
  try {
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, access_key: SITE.web3formsKey })
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    form.reset();
    show("Message sent. Thank you, I’ll reply by email.", "good");
  } catch (err) {
    console.error(err);
    show("Message not sent. Check your connection and try again.", "bad");
  } finally {
    button.disabled = false;
    button.textContent = "Send message";
  }
});

/* Pages: each address like #/about shows one page */
function route(path) {
  let name = path.replace(/^#\/?/, "");
  if (!document.querySelector(`[data-page="${name}"]`)) name = "home";
  document.querySelectorAll(".page").forEach((s) => (s.hidden = s.dataset.page !== name));
  document.body.dataset.page = name;
  document.querySelectorAll("nav a").forEach((a) => {
    const here = a.hash === "#/" + name;
    here ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  scrollTo(0, 0);
}
addEventListener("hashchange", () => route(location.hash));
route(location.hash);

/* Motion is skipped for people who ask their device to reduce it */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Images tilt towards the pointer */
document.querySelectorAll(".shot, .art img").forEach((img) => {
  if (calm) return;
  img.addEventListener("pointermove", (e) => {
    const r = img.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    img.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.03)`;
  });
  img.addEventListener("pointerleave", () => (img.style.transform = ""));
});

/* Bubbles rise in the background and move away from the pointer */
const canvas = $("#bubbles");
const ctx = canvas.getContext("2d");
const mouse = { x: -999, y: -999 };
let bubbles = [];
const random = (min, max) => min + Math.random() * (max - min);

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  bubbles = Array.from({ length: Math.min(45, Math.floor(innerWidth / 25)) }, () => ({
    x: random(0, innerWidth), y: random(0, innerHeight), r: random(6, 34), speed: random(0.2, 0.8)
  }));
  draw();
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bubbles.forEach((b) => {
    const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy) || 1;
    if (d < 120) { b.x += (dx / d) * 2.5; b.y += (dy / d) * 2.5; }
    const glow = ctx.createRadialGradient(b.x - b.r / 3, b.y - b.r / 3, 1, b.x, b.y, b.r);
    glow.addColorStop(0, "rgba(170, 225, 255, .35)");
    glow.addColorStop(1, "rgba(80, 170, 220, .06)");
    ctx.fillStyle = glow;
    ctx.strokeStyle = "rgba(125, 200, 240, .3)";
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
}
function animate() {
  bubbles.forEach((b) => {
    b.y -= b.speed;
    if (b.y < -b.r) { b.y = canvas.height + b.r; b.x = random(0, canvas.width); }
  });
  draw();
  requestAnimationFrame(animate);
}
addEventListener("resize", resize);
addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
resize();
if (!calm) animate();
