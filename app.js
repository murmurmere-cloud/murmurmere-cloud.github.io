// Pages. All text and pictures come from content.js.

const app = document.querySelector("#app"), zoom = document.querySelector("#zoom");
const $ = (s, from = app) => from.querySelector(s), $$ = (s, from = app) => [...from.querySelectorAll(s)];
const mail = "mailto:" + SITE.email;
const HOME_TITLE = document.title;
document.documentElement.classList.toggle("mono", !SITE.artInColour);

// Remember which tabs were taken, for this visit only.
const store = { get: () => { try { return JSON.parse(sessionStorage.taken || "[]"); } catch { return []; } },
  add: (key) => { try { sessionStorage.taken = JSON.stringify([...new Set([...store.get(), key])]); } catch {} } };

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const outside = 'target="_blank" rel="noopener"';
// Animations are silent looping videos. The still picture shows until they play.
const picture = (a, extra = "") => a.video
  ? `<video src="${a.video}" poster="${a.src}" aria-label="${attr(a.alt)}" width="${a.w}" height="${a.h}" muted loop playsinline preload="none"${calm.matches ? " controls" : ""} ${extra}></video>`
  : `<img src="${a.src}" alt="${attr(a.alt)}" width="${a.w}" height="${a.h}" ${extra}>`;
const shot = (a) => `<button class="shot${a.h > a.w * 1.2 ? " tall" : ""}" data-zoom${a.video ? ` aria-label="${attr(a.alt)}"` : ""}>${picture(a, 'loading="lazy"')}${a.caption ? `<span>${a.caption}</span>` : ""}</button>`;
const tabs = (keys) => `<ul class="tabs">${keys.map((k) => tabHTML(k, PROJECTS[k], store.get().includes(k))).join("")}</ul>`;

// Icon shapes for the links in content.js.
const ICONS = {
  ArtStation: '<path d="M0 17.72l2.03 3.51a2.42 2.42 0 0 0 2.16 1.33h13.46l-2.79-4.84H0zm24 .03c0-.49-.14-.94-.39-1.32L15.73 2.73a2.42 2.42 0 0 0-2.14-1.29H9.42l12.18 21.1 1.92-3.33c.38-.63.48-.91.48-1.46zm-11.13-3.47L7.43 4.86l-5.44 9.42h10.88z"/>',
  X: '<path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.25 6.94 6.06-6.94zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z"/>',
  Instagram: '<path fill-rule="evenodd" d="M7 1h10a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H7a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6zm.2 2.2a4 4 0 0 0-4 4v9.6a4 4 0 0 0 4 4h9.6a4 4 0 0 0 4-4V7.200a4 4 0 0 0-4-4H7.200zM12 6.300a5.700 5.700 0 1 1 0 11.400 5.700 5.700 0 0 1 0-11.400zm0 2.200a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm6-3.900a1.400 1.400 0 1 1 0 2.800 1.400 1.400 0 0 1 0-2.800z"/>',
  Facebook: '<path fill-rule="evenodd" d="M5 1h14a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-2.700v-8.300h2.900l.5-3.400h-3.400V9.200c0-1 .5-1.800 1.900-1.800h1.600V4.500s-1.300-.2-2.600-.2c-2.700 0-4.400 1.600-4.400 4.500v2.500H9.700v3.400h3.100V23H5a4 4 0 0 1-4-4V5a4 4 0 0 1 4-4z"/>',
  "itch.io": '<path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.137 2.41 2.466 2.41h.024c1.33 0 2.466-1.102 2.466-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.62-2.082-2.99-3.13-3.612-3.253-.114-5.508-.134-8.87-.133-3.362 0-7.945.053-8.87.133zm6.376 6.477a2.74 2.74 0 0 1-.468.602c-.5.49-1.19.795-1.947.795a2.786 2.786 0 0 1-1.95-.795c-.182-.178-.32-.37-.446-.59-.127.222-.303.412-.486.59a2.788 2.788 0 0 1-1.95.795c-.092 0-.187-.025-.264-.052-.107 1.113-.152 2.176-.168 2.95v.005l-.006 1.167c.02 2.334-.23 7.564 1.03 8.85 1.952.454 5.545.662 9.15.663 3.605 0 7.198-.21 9.15-.664 1.26-1.284 1.01-6.514 1.03-8.848l-.006-1.167v-.004c-.016-.775-.06-1.838-.168-2.95-.077.026-.172.052-.263.052a2.788 2.788 0 0 1-1.95-.795c-.184-.178-.36-.368-.486-.59-.127.22-.265.412-.447.59a2.786 2.786 0 0 1-1.95.794c-.76 0-1.446-.303-1.948-.793a2.74 2.74 0 0 1-.468-.602 2.738 2.738 0 0 1-.463.602 2.787 2.787 0 0 1-1.95.794h-.16a2.787 2.787 0 0 1-1.95-.793 2.738 2.738 0 0 1-.464-.602zm-2.004 2.59v.002c.795.002 1.5 0 2.373.953.687-.072 1.406-.108 2.125-.107.72 0 1.438.035 2.125.107.873-.953 1.578-.95 2.372-.953.376 0 1.876 0 2.92 2.934l1.123 4.028c.832 2.995-.266 3.068-1.636 3.07-2.03-.075-3.156-1.55-3.156-3.025-1.124.184-2.436.276-3.748.277-1.312 0-2.624-.093-3.748-.277 0 1.475-1.125 2.95-3.156 3.026-1.37-.004-2.468-.077-1.636-3.072l1.122-4.027c1.045-2.934 2.545-2.934 2.92-2.934zM12 12.714c-.002.002-2.14 1.964-2.523 2.662l1.4-.056v1.22c0 .056.56.033 1.123.007.562.026 1.124.05 1.124-.008v-1.22l1.4.055C14.138 14.677 12 12.713 12 12.713z"/>',
};
const icon = ([name, url]) => `<li><a href="${url}" ${outside} aria-label="${name}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg></a></li>`;

// The menu and the email are on every page.
const top_ = () => `<header class="top">
  <a class="me" href="#home" aria-label="${SITE.name.join(" ")}, home">${SITE.name.map((n) => `<span>${n}</span>`).join("")}</a>
  <nav aria-label="Main"><a href="#home" class="go-home">${SITE.menu.home}</a>
    <details class="games"><summary>${SITE.menu.games}</summary><ul>${SITE.tabs.map((k) => `<li><a href="#${k}">${PROJECTS[k].name}</a></li>`).join("")}</ul></details>
    <a href="#personal">${SITE.menu.work}</a><a href="#contact">${SITE.menu.contact}</a></nav></header>`;
const foot = () => `<footer class="foot" id="contact"><a href="${mail}">${SITE.email}</a></footer>`;

const aboutPicture = (p) => `<img src="${p.src}" width="${p.w}" height="${p.h}" alt="${attr(p.alt)}" style="object-position:${p.show}">`;

const home = () => `<main class="home">
  <section class="flyer" aria-label="Games">
    <div class="body">
      <h1 tabindex="-1" aria-label="${SITE.name.join(" ")}'s Portfolio"><span>${SITE.name.join("</span><span>")}<i>'s</i></span><span class="last">Portfolio</span></h1>
      <figure class="look"><img alt=""><figcaption></figcaption></figure>
      <p class="hint"><b>${SITE.role}</b><span>${SITE.hint}</span></p>
    </div>
    ${tabs(SITE.tabs)}
  </section>
  <section class="band" aria-label="${SITE.aboutTitle}">
    <div class="scene"><div class="reel">${aboutPicture(SITE.aboutPictures[0])}</div></div>
    <div class="words"><h2>${SITE.aboutTitle}</h2><p>${SITE.intro}</p><p class="sign">${SITE.signature}</p></div>
    <ul class="icons">${SITE.links.filter(([n, u]) => u && ICONS[n]).map(icon).join("")}</ul>
  </section>
  <div class="dark"></div>
</main>`;

const landing = (file, wide, at) => `<div class="landing${wide ? " wide" : ""}"${at ? ` style="left:${at[0]}%;top:${at[1]}%;width:${at[2]}%"` : ""}>${stickerHTML(file)}</div>`;
// The box at the end of the game pages and the Work page.
const contactText = () => (SITE.contactMark ? SITE.contactText.replace(SITE.contactMark, (words) => `<mark>${words}</mark>`) : SITE.contactText)
  .replace(/ (?=:\S+$)/, "\u00a0"); // a smiley at the end never sits on a line of its own
const contact = () => !SITE.contactTitle ? "" : `<section class="contact" aria-label="${attr(SITE.contactTitle)}">
  <h2>${SITE.contactTitle}</h2><p>${contactText()}</p>
  <div class="ends"><a class="send" href="${mail}">${SITE.contactButton}</a><ul>${SITE.links.filter(([n, u]) => u && ICONS[n]).map(icon).join("")}</ul></div></section>`;
const more = (now) => {
  const keys = SITE.tabs.filter((k) => k !== now);
  return `<nav class="more" aria-label="More projects"><h2>More projects</h2>${tabs(keys)}</nav>`;
};

function project(key) {
  const p = PROJECTS[key];
  return `<main class="page"><article>
    ${p.logoAt ? `<div class="on-art">` : ""}${landing(p.sticker, p.size[0] > p.size[1] * 1.6, p.logoAt)}
    ${picture(p.hero || p.cover, 'class="hero"')}${p.logoAt ? "</div>" : ""}
    <div class="sheet lead"><div><h1 tabindex="-1">${p.name}</h1><p>${p.line}</p></div>
      <div><dl class="facts"><dt>My role</dt><dd>${p.role}</dd>${p.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
      ${p.play ? `<a class="btn" href="${p.play[1]}" ${outside}>${p.play[0]}</a>` : ""}</div></div>
    ${p.sections.map((s) => `<section class="part"><div class="sheet"><h2>${s.title}</h2>${s.text.map((t) => `<p>${t}</p>`).join("")}</div>
      <div class="shots">${s.art.map(shot).join("")}</div></section>`).join("")}
  </article>${contact()}${more(key)}</main>`;
}

// The Work page: client work first, then personal drawings.
const client = (key, i) => {
  const p = PROJECTS[key], still = { ...p.cover, video: "" };
  return `<section class="part client"><div>${landing(p.sticker, p.size[0] > p.size[1] * 1.6)}
      <div class="sheet">${i ? "" : `<h1 tabindex="-1">${CLIENT.name}</h1>`}<h2>${p.name}</h2><p>${p.line}</p><a class="btn" href="#${key}">${CLIENT.button}</a></div></div>
    <a href="#${key}" tabindex="-1" aria-hidden="true">${picture(calm.matches ? still : p.cover, 'class="hero"')}</a></section>`;
};
const work = () => `<main class="page">${CLIENT.projects.map(client).join("")}
  <section class="own">${landing(PERSONAL.sticker, true)}
  <div class="sheet lead"><div><h2>${PERSONAL.name}</h2><p>${PERSONAL.line}</p></div></div>
  <div class="gallery">${PERSONAL.art.map(shot).join("")}</div></section>${contact()}${more()}</main>`;

// The picture on the flyer shows whichever game you are holding.
function look(key) {
  const p = PROJECTS[key], img = $(".look img");
  if (img.dataset.key === key) return;
  img.dataset.key = key;
  img.src = p.cover.src;
  img.alt = p.cover.alt;
  $(".look figcaption").innerHTML = `<b>${p.name}</b> ${p.role}`;
}

// Makes the title as wide as the paper, whatever the name is.
function fitTitle() {
  const h = $(".flyer h1");
  if (!h) return;
  const lines = [...h.children];
  lines.forEach((s) => (s.style.fontSize = "100px"));
  const size = (98.5 * h.clientWidth) / Math.max(...lines.map((s) => s.getBoundingClientRect().width));
  lines.forEach((s, i) => (s.style.fontSize = size * (i === lines.length - 1 ? 0.8 : 1) + "px"));
}
addEventListener("resize", fitTitle);
document.fonts.addEventListener("loadingdone", fitTitle);

// The About me pictures take turns. The time only counts while they are on screen,
// so everyone sees the first one first. They stay still for people who ask for less motion.
let turn = 0;
const seen = new IntersectionObserver(([s]) => { clearTimeout(turn); if (s.isIntersecting) nextPicture(s.target, 0); }, { threshold: 0.3 });
function nextPicture(scene, now) {
  const list = SITE.aboutPictures;
  if (list.length < 2 || !SITE.aboutSeconds) return;
  clearTimeout(turn);
  now = +(scene.dataset.now || now);
  turn = setTimeout(async () => {
    const next = (now + 1) % list.length;
    if (!calm.matches && !document.hidden) {
      const old = $("img", scene), box = document.createElement("div");
      box.innerHTML = aboutPicture(list[next]);
      const img = box.firstChild;
      try { await img.decode(); } catch { return; } // the file is missing: keep the picture we have
      if (!scene.isConnected) return;
      $(".reel", scene).append(img);
      scene.dataset.now = next;
      // The new picture slides in from the dark side and pushes the old one out.
      const move = { duration: SITE.aboutSlide * 1000, easing: "cubic-bezier(.5,0,.25,1)" };
      old.animate([{ translate: "0" }, { translate: "-100%" }], { ...move, fill: "forwards" });
      img.animate([{ translate: "calc(100% - 1px)" }, { translate: "0" }], move).finished.then(() => old.remove(), () => {});
    }
    nextPicture(scene, next);
  }, SITE.aboutSeconds * 1000);
}

function liveHome() {
  const first = SITE.tabs[0], row = $(".tabs");
  fitTitle();
  look(first);
  const pick = (e) => { const t = e.target.closest(".tab"); if (t) look(t.dataset.key); };
  row.addEventListener("pointerover", pick);
  row.addEventListener("focusin", pick);
  row.addEventListener("pointerleave", () => look(first));
  row.addEventListener("focusout", () => look(first));
  SITE.tabs.forEach((k) => (new Image().src = PROJECTS[k].cover.src));
  seen.observe($(".scene"));
}

history.scrollRestoration = "manual"; // every page opens at the top
let last = null, busy = false;

// Videos play only while they are on screen, and not at all for people who ask for less motion.
const watch = new IntersectionObserver((seen) => seen.forEach(({ target: v, isIntersecting }) => {
  if (!isIntersecting) return v.pause();
  v.muted = true;
  v.play().catch(() => (v.controls = true));
}), { threshold: 0.2 });

function show(animate) {
  const asked = location.hash.slice(1), key = PROJECTS[asked] || asked === "personal" ? asked : "home";
  const from = last;
  last = key;
  busy = false;
  if (zoom.open) zoom.close();
  app.innerHTML = top_() + (key === "home" ? home() : key === "personal" ? work() : project(key)) + foot();
  document.title = key === "home" ? HOME_TITLE : `${key === "personal" ? SITE.menu.work : PROJECTS[key].name}, ${SITE.name.join(" ")}`;
  scrollTo(0, 0);

  watch.disconnect();
  seen.disconnect();
  clearTimeout(turn);
  if (!calm.matches) $$("video").forEach((v) => watch.observe(v));

  $$(".tab").forEach((tab) => {
    liveTab(tab);
    tab.addEventListener("click", (e) => leave(e, tab.hash, () => tearTab(tab)));
  });
  if (key === "home") {
    liveHome();
    if (from) ($(`.tabs a[href="#${from}"]`) || $("h1")).focus({ preventScroll: true, focusVisible: false });
  } else {
    if (key !== "personal") store.add(key);
    const spot = $(".landing");
    $$(".landing").forEach((s) => livePeel($(".peel", s), s));
    if (animate) { land(spot); $("h1").focus({ preventScroll: true }); }
  }
}

// Play the tear or the peel, then change page. New-tab clicks are left alone.
async function leave(e, hash, act) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (busy) return;
  busy = true;
  await act();
  busy = false;
  location.hash = hash;
}

app.addEventListener("click", (e) => {
  const b = e.target.closest("[data-zoom]");
  if (!b) return;
  const from = $("img, video", b), w = +from.getAttribute("width"), h = +from.getAttribute("height");
  // Fit the screen, but keep very wide or very tall art large enough to study by scrolling.
  const W = innerWidth - 48, H = innerHeight - 96, fit = Math.min(W / w, H / h), room = Math.min(Math.max(H * 0.25 / h, W * 0.25 / w), 3 * W / w, 3 * H / h), scale = Math.min(1, Math.max(fit, room));
  const big = from.cloneNode();
  big.removeAttribute("loading");
  big.style.width = Math.round(w * scale) + "px";
  if (big.matches("video")) { big.controls = true; big.muted = true; big.autoplay = !calm.matches; }
  $(".scroll", zoom).replaceChildren(big);
  zoom.showModal();
});
zoom.addEventListener("click", (e) => { if (!e.target.matches("video")) zoom.close(); });
zoom.addEventListener("close", () => $(".scroll", zoom).replaceChildren());

addEventListener("hashchange", () => show(true));
addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || zoom.open) return;
  const menu = $(".games");
  if (menu.open) { menu.open = false; $("summary", menu).focus(); }
  else if (last !== "home") location.hash = "home";
});

// The menu: Contact goes down to the Contact me box, or to the email on Home. A link to the page you are on goes to the top.
document.addEventListener("click", (e) => {
  const menu = $(".games"), a = e.target.closest('a[href^="#"]');
  if (menu.open && !e.target.closest("summary")) menu.open = false;
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const behavior = calm.matches ? "auto" : "smooth";
  if (a.hash === "#contact") { e.preventDefault(); const to = $(".contact") || $(".foot"); to.scrollIntoView({ behavior }); $("a", to).focus({ preventScroll: true, focusVisible: false }); }
  else if (a.hash === (location.hash || "#home")) { e.preventDefault(); scrollTo({ top: 0, behavior }); }
});
show(false);
