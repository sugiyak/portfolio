// ---------- project data ----------
const projects = [
  {
    name: "SecondNote",
    img: "images/secondnote.jpg",
    link: "https://github.com/sugiyak/secondnote",
    desc: "Mac app that turns meetings into a transcript with speakers, a summary and action items. Everything runs on your Mac, with no account or server. Began as my paid web service, then rebuilt as a free native app.",
    tech: ["Swift", "SwiftUI", "Apple Foundation Models", "SpeechAnalyzer", "Core Audio", "Nemotron (NVIDIA)"],
  },
  {
    name: "Chopper",
    img: "images/chopper.jpg",
    link: "https://sugiyak.github.io/chopper/",
    desc: "Translation editor that splits long text with Sentence Boundary Detection and lets you edit your translation in a simple, elegant interface.",
    tech: ["Next.js", "TypeScript", "shadcn/ui"],
  },
  {
    name: "Cultural Magazine",
    img: "images/hooked_magazine.jpg",
    link: "https://sugiyak.github.io/hooked/",
    desc: "Responsive magazine about Japanese fishing culture, with an animated landing page and illustrated stories, from squid lures to stepladders in Tokyo Bay.",
    tech: ["Next.js", "TypeScript", "SCSS"],
  },
  {
    name: "Mapper",
    img: "images/mapper.jpg",
    link: "https://sugiyak.github.io/mapandlist/",
    desc: "Compare nearby places without Google Maps. Lists genre, opening hours and travel times side by side using open data, with no account or tracking, and exports to Excel.",
    tech: ["React", "Leaflet", "OpenStreetMap", "React Bootstrap"],
  },
  {
    name: "MyBank",
    img: "images/myBank.jpg",
    link: "https://dbsdxg89ch67x.cloudfront.net",
    desc: "Mock banking app with sign-in, deposits and withdrawals. Began as my MERN capstone for MIT's web development certificate program, then rebuilt as a serverless app on AWS.",
    tech: ["React", "Node.js (Express)", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "S3 + CloudFront"],
  },
  {
    name: "Bus Tracker",
    img: "images/busTracker.jpg",
    link: "https://sugiyak.github.io/Realtime-Bus-Tracking/",
    desc: "Live map of Boston's Route 1 buses. Polls the MBTA REST API every 15 seconds and moves each bus marker, with its heading, current stop and how full it is.",
    tech: ["JavaScript", "REST API (MBTA)", "Leaflet", "OpenStreetMap"],
  },
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- message box ----------
const messageEl = document.getElementById("message");
let messageTimer;
function say(text) {
  clearInterval(messageTimer);
  if (reduceMotion) { messageEl.textContent = text; return; }
  let i = 0;
  messageEl.textContent = "";
  messageTimer = setInterval(() => {
    messageEl.textContent = text.slice(0, ++i);
    if (i >= text.length) clearInterval(messageTimer);
  }, 28);
}

// ---------- works menu ----------
const list = document.getElementById("project-list");
const worksWindow = document.getElementById("works");
const detail = document.getElementById("detail");
const detailImg = document.getElementById("detail-img");
const detailShot = document.getElementById("detail-shot");
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");
const detailTags = document.getElementById("detail-tags");
const detailLink = document.getElementById("detail-link");

let active = -1;   // project shown in the detail panel (changes on click only)

const buttons = projects.map((p, i) => {
  // preload screenshots so the panel doesn't flash empty
  new Image().src = p.img;

  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.className = "command";
  btn.type = "button";
  btn.textContent = p.name;
  btn.setAttribute("role", "option");
  btn.setAttribute("aria-controls", "detail");
  // hovering only moves the ▶ cursor; the panel changes on click,
  // so moving the mouse to the "Visit site" link can't switch projects
  btn.addEventListener("click", () => (i === active ? hide() : show(i)));
  li.appendChild(btn);
  list.appendChild(li);
  return btn;
});

function show(i) {
  if (i === active) return;
  active = i;
  const p = projects[i];
  detailImg.src = p.img;
  detailImg.alt = `Screenshot of ${p.name}`;
  detailShot.href = p.link;
  detailTitle.textContent = p.name;
  detailDesc.textContent = p.desc;
  detailTags.replaceChildren(...p.tech.map((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    return li;
  }));
  detailLink.href = p.link;
  const isCode = p.link.startsWith("https://github.com/");
  detailLink.textContent = isCode ? "View code" : "Visit site";
  detailLink.setAttribute("aria-label", isCode ? `View code of ${p.name}` : `Visit ${p.name}`);
  detail.classList.add("is-open");
  buttons.forEach((b, j) => {
    b.classList.toggle("is-active", j === i);
    b.setAttribute("aria-selected", j === i);
  });
  say(`You chose ${p.name}!`);
}

function hide() {
  active = -1;
  say("The slime is waiting for a command.");
  detail.classList.remove("is-open");
  buttons.forEach((b) => {
    b.classList.remove("is-active");
    b.setAttribute("aria-selected", "false");
  });
}

// arrow-key navigation inside the menu
list.addEventListener("keydown", (e) => {
  const i = buttons.indexOf(document.activeElement);
  if (i === -1) return;
  if (e.key === "ArrowDown") { e.preventDefault(); buttons[(i + 1) % buttons.length].focus(); }
  if (e.key === "ArrowUp")   { e.preventDefault(); buttons[(i - 1 + buttons.length) % buttons.length].focus(); }
});

// ---------- profile typewriter ----------
const profileEl = document.getElementById("profile-text");
const profileText = profileEl.dataset.text;
if (reduceMotion) {
  profileEl.textContent = profileText;
} else {
  // the untyped rest stays invisible so the box doesn't grow while typing
  let n = 0;
  const typed = document.createTextNode("");
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.textContent = "▋";
  const rest = document.createElement("span");
  rest.className = "untyped";
  rest.setAttribute("aria-hidden", "true");
  profileEl.append(typed, cursor, rest);
  profileEl.setAttribute("aria-label", profileText);
  const render = () => {
    typed.data = profileText.slice(0, n);
    rest.textContent = profileText.slice(n);
  };
  render();
  const typing = setInterval(() => {
    n++;
    render();
    if (n >= profileText.length) {
      clearInterval(typing);
      cursor.remove();
      profileEl.removeAttribute("aria-label");
    }
  }, 22);
  // click to skip
  profileEl.addEventListener("click", () => { n = profileText.length - 1; });
}

// ---------- slime eyes ----------
const eyes = [...document.querySelectorAll(".eye")].map((g) => ({
  g,
  white: g.querySelector(".eye-white"),
  pupil: g.querySelector(".pupil"),
  maxX: +g.dataset.maxX,
  maxY: +g.dataset.maxY,
  x: 0, y: 0, tx: 0, ty: 0,
}));

let pointer = null;
const setPointer = (x, y) => { pointer = { x, y }; };
window.addEventListener("mousemove", (e) => setPointer(e.clientX, e.clientY));
window.addEventListener("touchmove", (e) => setPointer(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
window.addEventListener("touchstart", (e) => setPointer(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
document.addEventListener("mouseleave", () => { pointer = null; });

function tick() {
  for (const eye of eyes) {
    if (pointer) {
      const r = eye.white.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const d = Math.hypot(dx, dy) || 1;
      const reach = Math.min(d / (r.width * 3), 1); // close to the eye = small move
      eye.tx = (dx / d) * reach * eye.maxX;
      eye.ty = (dy / d) * reach * eye.maxY;
    } else {
      eye.tx = 0;
      eye.ty = 0;
    }
    // ease toward the target so the eyes feel soft
    eye.x += (eye.tx - eye.x) * 0.25;
    eye.y += (eye.ty - eye.y) * 0.25;
    eye.pupil.setAttribute("transform", `translate(${eye.x.toFixed(2)} ${eye.y.toFixed(2)})`);
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// random blinking
function blink() {
  eyes.forEach((e) => e.g.classList.add("is-blinking"));
  setTimeout(() => eyes.forEach((e) => e.g.classList.remove("is-blinking")), 130);
  setTimeout(blink, 2500 + Math.random() * 3500);
}
if (!reduceMotion) setTimeout(blink, 2000);

// ---------- poke the slime ----------
const slime = document.getElementById("slime");
// what the message box says when the slime is clicked, in order
const pokeLines = [
  "You attack!\nThe slime files an HR report.\nCRITICAL DAMAGE!",
  "The slime tells a self-deprecating slime joke.\nYou don't know how to react.\nStatus effect: Awkward Silence",
  "You inspect the slime.\nNothing found.",
  "The slime raises a SEV1 ticket!\nYou can't move for 3 turns.",
  "You are still stuck on the SEV1 ticket.\nThe slime attacks!\nYou take 1 damage.",
  "You are still stuck on the SEV1 ticket.\nThe slime attacks again!\nYou take 1 damage.",
  "You quickly resolve the SEV1 ticket!\nThe slime is amazed.",
];
let pokeIndex = 0;
slime.addEventListener("click", () => {
  slime.classList.remove("is-jumping");
  void slime.offsetWidth; // restart the animation
  slime.classList.add("is-jumping", "is-happy");
  say(pokeLines[pokeIndex++ % pokeLines.length]);
});
slime.addEventListener("animationend", (e) => {
  if (e.animationName === "jump") slime.classList.remove("is-jumping", "is-happy");
});
