{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const names = s => s.split(" ").filter(Boolean);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const state = { sort: "subject", tone: "all", open: null };

const shown = row => names(row.frames).filter(n => state.tone === "all" || FRAMES[n][2] === state.tone);
const plural = n => n === 1 ? "1 frame" : `${n} frames`;

/* What the small print says, always counted from the frames on show. */
function meta(row, fr) {
  const bw = fr.filter(n => FRAMES[n][2] === "bw").length, col = fr.length - bw;
  const mix = [col && `${col} colour`, bw && `${bw} black & white`].filter(Boolean).join(", ");
  return `${row.meta ? row.meta + ". " : ""}${plural(fr.length)}: ${mix}.`;
}

/* ── The index ── */
function draw() {
  const rows = (state.sort === "series" ? SERIES : SUBJECTS).filter(r => shown(r).length);
  $("index").innerHTML = rows.map(r => {
    const fr = shown(r);
    return `<section class="row" id="${r.id}"><h2 style="font:inherit"><button class="row__btn" aria-expanded="false" aria-label="${esc(r.title)}, ${plural(fr.length)}">
      <span class="word">${esc(r.title)}</span>
      <span class="strip">${fr.map(n => `<img src="images/thumb/${n}.jpg" width="${FRAMES[n][0]}" height="${FRAMES[n][1]}" alt="">`).join("")}</span>
    </button></h2></section>`;
  }).join("") + `<div class="tail"><div>` + OTHER.map(o => `<section class="row${o.items.length ? "" : " row--empty"}" id="${o.id}"><h2 style="font:inherit"><button class="row__btn" aria-expanded="false"><span class="word">${esc(o.title)}</span></button></h2></section>`).join("") + `</div>${home(rows)}</div>`;
  document.querySelectorAll(".row").forEach((el, i) => pencil(el.querySelector(".word"), i + 1));
}

/* The large photograph beside the last rows. It steps aside when a row is open. */
function home(rows) {
  const r = rows.find(r => shown(r).includes(HOME));
  if (!r) return "";
  const [w, h, , alt] = FRAMES[HOME];
  return `<button class="home" data-row="${r.id}"><img src="images/mid/${HOME}.jpg" srcset="images/mid/${HOME}.jpg ${Math.round(w * Math.min(1, 960 / h))}w, images/${HOME}.jpg ${w}w" sizes="(max-width: 760px) 94vw, 38vw" width="${w}" height="${h}" alt="${esc(alt)}"></button>`;
}

function panel(id) {
  const o = OTHER.find(x => x.id === id);
  if (o) return o.items.length
    ? `<ul class="items">${o.items.map(i => `<li><span>${i.href ? `<a href="${esc(i.href)}">${esc(i.title)}</a>` : esc(i.title)}</span><span>${esc(i.text || "")}</span><span>${esc(i.year || "")}</span></li>`).join("")}</ul>`
    : `<p class="panel__text">Nothing here yet.</p>`;
  const r = [...SERIES, ...SUBJECTS].find(x => x.id === id), fr = shown(r);
  return `${r.text ? `<p class="panel__text">${esc(r.text)}</p>` : ""}${SERIES.includes(r) ? `<p class="panel__meta">${esc(meta(r, fr))}</p>` : ""}
    <div class="sheet">${fr.map((n, i) => {
      const [w, h, , alt] = FRAMES[n];
      return `<figure style="--r:${(w / h).toFixed(4)}"><button data-i="${i}"><img src="images/mid/${n}.jpg" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async"></button></figure>`;
    }).join("")}</div>`;
}

function open(id, scroll = true) {
  const was = document.querySelector(".row.open");
  if (was) {
    was.classList.remove("open");
    was.querySelector(".row__btn").setAttribute("aria-expanded", "false");
    was.querySelector(".panel").remove();
  }
  state.open = id;
  const el = id && $(id);
  $("index").classList.toggle("has-open", !!el);
  if (!el) return;
  el.classList.add("open");
  el.querySelector(".row__btn").setAttribute("aria-expanded", "true");
  el.insertAdjacentHTML("beforeend", `<div class="panel">${panel(id)}</div>`);
  if (scroll) el.scrollIntoView({ block: "start" });
}

const setHash = id => { try { history.replaceState(null, "", id ? "#" + id : location.pathname + location.search); } catch {} };

$("index").addEventListener("click", e => {
  const frame = e.target.closest(".sheet button");
  if (frame) return view(+frame.dataset.i, frame);
  const big = e.target.closest(".home");
  if (big) {
    const id = big.dataset.row, i = shown([...SERIES, ...SUBJECTS].find(r => r.id === id)).indexOf(HOME);
    open(id);
    setHash(id);
    return view(i, $(id).querySelector(`.sheet button[data-i="${i}"]`));
  }
  const btn = e.target.closest(".row__btn");
  if (!btn) return;
  const id = btn.closest(".row").id, next = state.open === id ? null : id;
  open(next);
  setHash(next);
});

for (const key of ["sort", "tone"]) $(key).addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  state[key] = b.dataset.v;
  press();
  const keep = state.open;
  draw();
  open(keep && $(keep) ? keep : null, false);
  setHash(state.open);
  if (key === "sort") scrollTo(0, 0);
});
function press() {
  for (const key of ["sort", "tone"]) $(key).querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === state[key]));
}

$("home").addEventListener("click", e => { e.preventDefault(); open(null); setHash(null); scrollTo(0, 0); });

/* Links such as sasurau.me/#tokyo open that row. */
function route() {
  const id = location.hash.slice(1);
  if (SUBJECTS.some(s => s.id === id)) state.sort = "subject";
  else if (SERIES.some(s => s.id === id)) state.sort = "series";
  else if (!OTHER.some(o => o.id === id)) return;
  state.tone = "all";
  press(); draw(); open(id);
}
addEventListener("hashchange", route);

/* ── The grease pencil ──
   A loop drawn round the word: one and a bit turns, uneven width, waxy gaps. */
function pencil(word, seed) {
  word.querySelector(".loop")?.remove();
  let s = seed * 7919;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const W = word.offsetWidth, H = word.offsetHeight, k = Math.max(H / 90, .42);
  const cx = W / 2, cy = H / 2, rx = W / 2 + 13 * k, ry = H * .58, N = 420, turns = 1.13;
  const a0 = -2.5 + rnd() * .5, drift = (rnd() - .5) * .05, mid = [], L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = a0 + t * turns * Math.PI * 2, grow = .94 + t * .13;
    /* squared-off ellipse, so it clears the corners of the word */
    const c = Math.cos(a), n = Math.sin(a), p = .72;
    const x = cx + Math.sign(c) * Math.abs(c) ** p * rx * (.985 + t * .02);
    const y = cy + Math.sign(n) * Math.abs(n) ** p * ry * grow + (x - cx) * drift + Math.sin(a * 2.3 + seed) * 1.6 * k;
    mid.push([x, y]);
  }
  mid.forEach(([x, y], i) => {
    const [x0, y0] = mid[Math.max(i - 1, 0)], [x1, y1] = mid[Math.min(i + 1, N)];
    const d = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / d, ny = (x1 - x0) / d;
    const end = Math.min(1, i / 8, (N - i) / 14), w = (2.5 + Math.sin(i / 37 + seed) * .7) * k * (.35 + .65 * end);
    const l = w + rnd() * 1.1 * k, r = w + rnd() * 1.1 * k;
    L.push(`${(x + nx * l).toFixed(1)} ${(y + ny * l).toFixed(1)}`);
    R.push(`${(x - nx * r).toFixed(1)} ${(y - ny * r).toFixed(1)}`);
  });
  let gaps = "";
  for (let i = 0; i < 520; i++) {
    const [x, y] = mid[Math.floor(rnd() * N)], q = (.35 + rnd() * .75) * k;
    gaps += `M${(x + (rnd() - .5) * 6 * k).toFixed(1)} ${(y + (rnd() - .5) * 6 * k).toFixed(1)}h${(q * 1.8).toFixed(1)}v${q.toFixed(1)}h-${(q * 1.8).toFixed(1)}z`;
  }
  const line = "M" + mid.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L"), id = "m" + seed, b = 40 * k;
  word.insertAdjacentHTML("beforeend", `<svg class="loop" aria-hidden="true"><mask id="${id}" maskUnits="userSpaceOnUse" x="${-b}" y="${-b}" width="${W + b * 2}" height="${H + b * 2}"><path class="wipe" pathLength="1" stroke-width="${11 * k}" d="${line}"/><path d="${gaps}" fill="#000"/></mask><path class="ink" mask="url(#${id})" d="M${L.join("L")}L${R.reverse().join("L")}z"/></svg>`);
}
const loops = () => document.querySelectorAll(".row").forEach((el, i) => pencil(el.querySelector(".word"), i + 1));
let wait, width = innerWidth;
addEventListener("resize", () => { if (innerWidth === width) return; width = innerWidth; clearTimeout(wait); wait = setTimeout(loops, 150); });
document.fonts?.ready.then(loops);

/* ── Viewer ── */
let at = 0, set = [], back = null;
function show(i) {
  at = (i + set.length) % set.length;
  const n = set[at], [, , , alt] = FRAMES[n];
  $("lbImg").src = `images/${n}.jpg`;
  $("lbImg").alt = alt;
  $("lbNum").textContent = `${at + 1} of ${set.length}`;
  for (const d of [1, -1]) new Image().src = `images/${set[(at + d + set.length) % set.length]}.jpg`;
}
function view(i, from) {
  back = from;
  set = shown([...SERIES, ...SUBJECTS].find(r => r.id === state.open));
  $("lb").hidden = false;
  document.documentElement.style.overflow = "hidden";
  show(i);
  $("lbClose").focus();
}
function close() {
  $("lb").hidden = true;
  document.documentElement.style.overflow = "";
  $("lbImg").removeAttribute("src");
  back?.focus();
}
$("lbPrev").onclick = () => show(at - 1);
$("lbNext").onclick = () => show(at + 1);
$("lbClose").onclick = close;
let x0 = null;
$("lbStage").addEventListener("pointerdown", e => { x0 = e.clientX; });
$("lbStage").addEventListener("pointerup", e => {
  if (x0 === null) return;
  const d = e.clientX - x0; x0 = null;
  if (Math.abs(d) > 40) show(at + (d < 0 ? 1 : -1));
  else show(at + (e.clientX > innerWidth / 2 ? 1 : -1));
});
$("lbStage").style.touchAction = "pan-y pinch-zoom";
$("lbImg").draggable = false;
addEventListener("keydown", e => {
  if ($("lb").hidden) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowRight") show(at + 1);
  if (e.key === "ArrowLeft") show(at - 1);
  if (e.key === "Tab") {
    const f = [...$("lb").querySelectorAll("button")], a = document.activeElement;
    if (e.shiftKey && a === f[0]) { f.at(-1).focus(); e.preventDefault(); }
    else if (!e.shiftKey && a === f.at(-1)) { f[0].focus(); e.preventDefault(); }
  }
});

draw();
route();
}
