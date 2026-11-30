/* ============ CONTENT (edit text/links here) ============ */
const GH = "https://github.com/vyomeshthecoolguy";
const LINKEDIN = "https://www.linkedin.com/in/vyomesh-b-16352b342/"; // <- replace me
const $ = id => document.getElementById(id);
const L = (t, u) => [t, u]; // a line with a link (press L)
// O(x,y,w,h,emoji,name,lines,color,extras)
const O = (x, y, w, h, e, n, t, c = 0x8a5a2b, o = {}) => ({ x, y, w, h, e, n, t, c, ...o });
const DR = (x, go, lbl, c = 0x6b3f1d) => ({ x, y: 14, w: 24, h: 26, e: "", n: lbl + " door", go, lbl, c });
const BACK = (e = "🚪") => O(148, 212, 24, 20, e, "Way back to the hub", null, 0x6b3f1d, { go: "hub" });

const ROOMS = {
  hub: { name: "Hub", sign: "VYOMESH'S SPACE", f1: 0x6f7fa8, f2: 0x667699, w: 0x3d4663, wd: 0x262c40,
    intro: ["Well, you made it.", "There's not much to see in this room.", "Unless you count four suspiciously important doors.",
      "WASD or arrows to walk. ENTER to poke things. Press M if you'd rather skip the adventure."],
    o: [DR(36, "lab", "LAB", 0x2f6f7a), DR(116, "archive", "ARCHIVE", 0x8a3f4a), DR(196, "den", "THE DEN", 0xc27a3a), DR(276, "garden", "OUTSIDE", 0x2f4a8a),
      O(136, 110, 48, 22, "📮", "Express desk", ["Skipping the tour? Respectable.", L("Resume (PDF). Press L to download.", "resume.pdf"),
        L("Email: vyomesh2021@gmail.com (press L)", "mailto:vyomesh2021@gmail.com"), "Or press M for the whole portfolio as plain text."]),
      O(28, 170, 16, 16, "🪴", "Suspicious plant", null, 0x2f7d3a, { cy: [["It is a plant."], ["Still a plant."], ["You keep staring. It keeps being a plant."], ["Fine. The plant respects your persistence. +1 charm."]] }),
      O(272, 170, 16, 22, "🪧", "Sign", ["\"Please pet nothing. Pet everything.\"", "...That contradicts itself. Whatever."], 0x7a5230, { egg: 1 })] },

  lab: { name: "Lab (Skills & Projects)", f1: 0x1d3b45, f2: 0x1a3540, w: 0x3b4a55, wd: 0x222d36,
    intro: ["The Lab. Fans whirring, screens glowing. A very normal Tuesday."],
    o: [O(20, 52, 32, 22, "🖥️", "Terminal 1: Languages & ML", ["> skills --languages", "Python, SQL, Java, C++", "> skills --ml", "Scikit-learn: regression, classification, feature engineering, model evaluation."], 0x2c4a5a),
      O(68, 52, 32, 22, "🖥️", "Terminal 2: Vision & Deep Learning", ["> skills --vision", "OpenCV and Ultralytics (YOLOv8 detection).", "> skills --deep-learning", "TensorFlow and Keras."], 0x2c4a5a),
      O(116, 52, 32, 22, "🖥️", "Terminal 3: Data & Tools", ["> skills --data", "Pandas, NumPy, data cleaning, EDA and visualization.", "Matplotlib and Excel.", "> skills --dev", "Git, GitHub and Streamlit."], 0x2c4a5a),
      O(180, 52, 40, 24, "🚂", "Project: Railway NTES", ["RAILWAY NTES: Chennai Suburban Train Delay Prediction",
        "An independent, end-to-end ML project for the Chennai Beach to Tambaram corridor.",
        "It automates collection and parsing of NTES train-status data, with safe merging, deduplication and data-integrity checks.",
        "Features include previous-station delay, to study how delays travel between stations. Compared: naive baseline, Linear Regression, Decision Tree, Random Forest, on time-based splits.",
        "Result: error dropped from ~1.91 to ~1.09 minutes. About 43% better.",
        L("Tech: Python, Pandas, scikit-learn. Press L for GitHub.", GH)], 0x4a3a6a),
      O(240, 52, 40, 24, "🎬", "Project: Movie Recommender", ["MOVIE RECOMMENDATION SYSTEM",
        "A content-based recommender built on TMDB data.",
        "Movie similarity comes from CountVectorizer text features, and relevance was checked with genre-overlap analysis.",
        "Deployed with an interactive Streamlit interface.",
        L("Tech: Python, scikit-learn, Streamlit. Press L to open the live app.", "https://vyomeshthecoolguy-movreccomend-app-wm8nm9.streamlit.app/")], 0x4a3a6a),
      O(250, 140, 40, 22, "📋", "Whiteboard", ["The whiteboard says:", "\"Prev-station delay: 1.91 min -> 1.09 min error.\"", "Underneath, in smaller letters: \"Context matters.\""], 0xdddddd),
      O(30, 150, 16, 22, "☕", "Coffee machine", ["It is out of coffee.", "It is, however, full of regrets and a sticky note: 'model.fit() takes a while'."], 0x6a4a3a, { egg: 1 }), BACK()] },

  archive: { name: "Archive (Experience & Achievements)", f1: 0x6b4f3a, f2: 0x5f4533, w: 0x3b2740, wd: 0x24162a,
    intro: ["The Archive. Smells like old paper and ambition."],
    o: [O(20, 52, 32, 28, "📁", "Shelf: Kripya Solutions", ["KRIPYA SOLUTIONS | Data Science Intern | Dec 2025 - Jan 2026",
        "Built two YOLOv8 detection models (snack and hand-sign detectors) with OpenCV and Ultralytics. ~65% mAP on a stock dataset.",
        "Cleaned nested JSON industrial IoT data and built a machinery-efficiency model with Pandas, NumPy and Matplotlib.",
        "XGBoost reached 92% accuracy, beating Random Forest at 89%."], 0x7a3b3b),
      O(68, 52, 32, 28, "📁", "Shelf: Aerotrans Logistics", ["AEROTRANS LOGISTICS | Data Management Intern | Nov 2025",
        "Cleaned inventory data: in/out dates, serial numbers, storage logs.",
        "Fixed missing values, duplicates and structural errors in ~10-15% of records.",
        "Reconciled it against physical records and kept the data honest."], 0x7a3b3b),
      O(116, 52, 32, 28, "📁", "Shelf: Social Cameo", ["SOCIAL CAMEO | Web Development Intern | May 2025",
        "Built and maintained responsive web apps, and debugged the site for a new venture.",
        "Built competitor-analytics scraping bots with LLM-assisted tools. SEO score went from 83% to 96%.",
        "Helped with UI/UX and recorded the minutes of meetings."], 0x7a3b3b),
      O(190, 52, 28, 28, "🏆", "Trophy case", ["Two-time Mathematics Gold Medalist.", "Awarded at SRM's 'Altitudes' fest, in 2024 and 2025."], 0xc9a227),
      O(240, 52, 36, 28, "📜", "Publication desk", ["FIRST-AUTHOR PUBLICATION", "\"Time-Bound Digital Ticketing Enforcement for Smart Urban Transport Systems\"",
        "Published in Arimaa Nokku, ICIKS 2026 Special Edition.", "It proposes BLE/GPS geo-fenced digital tickets to curb strategic fare evasion.",
        "Presented at the International Conference on Indian Knowledge Systems, hosted by the University of Delhi."], 0x8a6a3a),
      O(250, 150, 36, 24, "🎓", "Workshop board", ["WORKSHOPS ATTENDED:", "AWS Generative AI Foundations", "AI Security Workshop", "Flutter UI/UX Workshop", "Tamil Summit"], 0x3a5a4a),
      O(30, 150, 20, 18, "📦", "Mysterious box", ["You open the box.", "Inside: another, smaller box. Classic."], 0x9a7a4a, { egg: 1 }), BACK()] },

  den: { name: "Den (Hobbies & Personality)", f1: 0xb5703c, f2: 0xa8642f, w: 0xe0b070, wd: 0x8a5a2b,
    intro: ["The Den. Warm lamp, soft rug, zero deadlines."],
    o: [O(30, 52, 28, 30, "🎸", "Guitar", ["A well-loved guitar.", "I play guitar and sing, and I regularly perform at local open mics.", "Setlist status: permanently being rearranged."], 0x8a4a2a),
      O(100, 52, 28, 24, "📌", "Pin: Tamil Mandram", ["Tamil Mandram.", "Active member and event organizer since September 2023."], 0xf3e9d2),
      O(140, 52, 28, 24, "📌", "Pin: Vinayagapuram Association", ["Vinayagapuram Association.", "Community events and charity drives, since August 2017."], 0xf3e9d2),
      O(180, 52, 28, 24, "📌", "Pin: NSS rally", ["NSS volunteer.", "Took part in the 'Say No to Drugs' rally in 2024 and 2025."], 0xf3e9d2),
      O(250, 52, 28, 24, "📻", "Music corner", ["The music corner. A radio hums something calm.", "Open-mic nights taught me that a nervous first chord is still a chord."], 0x6a3a2a),
      O(250, 150, 28, 20, "🐈", "Sleepy cat", ["The cat does not know you.", "The cat does not care to.", "The cat is the best critic in the room."], 0x555555, { egg: 1 }),
      O(120, 150, 36, 22, "🛋️", "Beanbag", ["Comfy. You could stay here forever.", "The doors disagree."], 0x5a4a8a, { egg: 1 }), BACK()] },

  garden: { name: "Outside (Contact)", f1: 0x1f4a35, f2: 0x1b4230, w: 0x0b1030, wd: 0x0b1030, sky: 1,
    intro: ["Quiet night. Good place to say hello (or goodbye)."],
    o: [O(40, 56, 24, 24, "📬", "Mailbox", ["A tiny mailbox, mostly full of good intentions.", L("Email: vyomesh2021@gmail.com (press L to write)", "mailto:vyomesh2021@gmail.com")], 0x4a6fa5),
      O(110, 56, 24, 24, "🪧", "Signpost: GitHub", ["That way: code, projects and unfinished ideas.", L("github.com/vyomeshthecoolguy (press L)", GH)], 0x7a5230),
      O(180, 56, 24, 24, "🏮", "LinkedIn lantern", ["LinkedIn. (Placeholder link for now.)", L("Press L to open", LINKEDIN)], 0x9a6a2a),
      O(250, 56, 28, 24, "📄", "Resume bench", ["A resume, folded neatly on the bench.", L("Press L to download resume.pdf", "resume.pdf")], 0x8a6a3a),
      O(60, 150, 24, 24, "🔭", "Telescope", ["You see a lot of stars.", "One of them looks suspiciously like a loading spinner."], 0x555577, { egg: 1 }),
      BACK("⛩️")] },
};
const ORDER = ["hub", "lab", "archive", "den", "garden"], TAGS = { hub: "HUB", lab: "LAB", archive: "ARCHIVE", den: "DEN", garden: "OUT" };
ROOMS.garden.o[5].n = "Gate (back to the hub)";

/* ============ DIALOGUE (HTML box, typewriter) ============ */
const D = { on: false, q: [], i: 0, pos: 0, full: "", link: null, tm: null,
  say(name, q) { this.on = true; this.q = q; this.i = 0; $("dn").textContent = name || ""; $("dlg").hidden = false; $("hint").hidden = true; this.show(); },
  show() {
    const l = this.q[this.i]; this.link = Array.isArray(l) ? l[1] : null; this.full = Array.isArray(l) ? l[0] : l; this.pos = 0; $("dh").textContent = "";
    clearInterval(this.tm);
    this.tm = setInterval(() => { this.pos++; $("dt").textContent = this.full.slice(0, this.pos); if (this.pos >= this.full.length) this.done(); }, 22);
  },
  done() { clearInterval(this.tm); this.pos = this.full.length; $("dt").textContent = this.full; $("dh").textContent = this.link ? "[L] LINK  ▼" : "▼"; },
  next() { if (this.pos < this.full.length) return this.done(); if (++this.i >= this.q.length) { this.on = false; $("dlg").hidden = true; } else this.show(); } };

function openLink() {
  if (!D.on || !D.link) return;
  const a = document.createElement("a"); a.href = D.link; a.target = "_blank"; a.rel = "noopener";
  if (D.link.endsWith(".pdf")) a.download = "Vyomesh_B_Resume.pdf";
  a.click();
}
let cur = null, menuOpen = false;
const act = () => { if (menuOpen) return; D.on ? D.next() : cur && cur.interact(); };
function toggleMenu(f) { menuOpen = f === undefined ? !menuOpen : f; $("menu").hidden = !menuOpen; }

/* ============ INPUT ============ */
const TK = {};
addEventListener("keydown", e => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key) && !menuOpen) e.preventDefault();
  if (e.repeat) return;
  const k = e.key.toLowerCase();
  if (e.key === "Enter") { if (!menuOpen) { e.preventDefault(); act(); } }
  else if (k === "l") openLink(); else if (k === "m") toggleMenu(); else if (e.key === "Escape") toggleMenu(false);
});
document.querySelectorAll("#touch button").forEach(b => {
  const k = b.dataset.k;
  b.addEventListener("pointerdown", e => { e.preventDefault(); TK[k] = 1; if (k === "a") act(); if (k === "link") openLink(); });
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, () => TK[k] = 0));
});
$("mb").onclick = () => toggleMenu(true); $("mc").onclick = () => toggleMenu(false);
$("li").href = LINKEDIN; // menu LinkedIn link comes from the constant at the top

/* ============ FALLBACK MENU (built from the same data) ============ */
$("mbody").innerHTML = ORDER.map(k => `<h2>${ROOMS[k].name}</h2>` + ROOMS[k].o.filter(o => o.t && !o.egg).map(o =>
  `<details><summary>${o.n}</summary>` + o.t.map(l => Array.isArray(l) ? `<p><a href="${l[1]}" target="_blank" rel="noopener">${l[0].replace(/ ?\(?[Pp]ress L[^)]*\)?\.?/, "")} →</a></p>` : `<p>${l}</p>`).join("") + `</details>`).join("")).join("");

/* ============ THE GAME ============ */
const visited = {};
class Room extends Phaser.Scene {
  constructor() { super("Room"); }
  init(d) { this.key = d.room || "hub"; this.from = d.from; this.busy = false; }
  create() {
    cur = this; const R = this.R = ROOMS[this.key], g = this.add.graphics();
    for (let y = 0; y < 15; y++) for (let x = 0; x < 20; x++) g.fillStyle((x + y) % 2 ? R.f1 : R.f2).fillRect(x * 16, y * 16, 16, 16);
    g.fillStyle(R.w).fillRect(0, 0, 320, 40).fillRect(0, 0, 8, 240).fillRect(312, 0, 8, 240).fillRect(0, 232, 320, 8);
    g.fillStyle(R.wd).fillRect(0, 36, 320, 4);
    if (R.sky) { for (let i = 0; i < 45; i++) g.fillStyle(0xffffff).fillRect((i * 53) % 296 + 12, (i * 29) % 32 + 2, 1, 1); g.fillStyle(0xf4e8b0).fillCircle(284, 18, 9).fillStyle(0x0b1030).fillCircle(288, 15, 8); }
    if (R.sign) { // welcome rug with floor text
      g.fillStyle(0x2a2f4a).fillRect(78, 66, 164, 30).fillStyle(0x8a4a5a).fillRect(80, 68, 160, 26).lineStyle(1, 0xf3e9d2, .8).strokeRect(84.5, 72.5, 151, 17);
      this.add.text(160, 81, R.sign, { fontFamily: '"Press Start 2P"', fontSize: "8px", color: "#f3e9d2" }).setOrigin(.5);
    }
    this.solids = [[0, 0, 320, 40], [0, 0, 8, 240], [312, 0, 8, 240], [0, 232, 320, 8]];
    const font = { fontFamily: '"Press Start 2P"', fontSize: "8px", color: "#f3e9d2" };
    for (const o of R.o) {
      if (o.go) this.drawDoor(g, o);
      else {
        g.fillStyle(0x000000, .3).fillRect(o.x + 2, o.y + o.h - 1, o.w, 4);
        g.fillStyle(o.c).fillRect(o.x, o.y, o.w, o.h).lineStyle(1, 0x000000).strokeRect(o.x + .5, o.y + .5, o.w - 1, o.h - 1);
        this.add.text(o.x + o.w / 2, o.y + o.h / 2, o.e, { fontSize: "13px" }).setOrigin(.5).setDepth(o.y + o.h);
      }
      if (o.lbl) this.add.text(o.x + o.w / 2, 5, o.lbl, font).setOrigin(.5, 0);
      this.solids.push([o.x, o.y, o.w, o.h]);
    }
    if (!this.textures.exists("p")) {
      const t = this.make.graphics({ add: false });
      t.fillStyle(0x3b2a1a).fillRect(2, 0, 8, 4).fillStyle(0xf0c090).fillRect(2, 4, 8, 5).fillStyle(0x000000).fillRect(4, 6, 1, 1).fillRect(7, 6, 1, 1)
        .fillStyle(0xd9534f).fillRect(1, 9, 10, 5).fillStyle(0x2b3a67).fillRect(2, 14, 3, 2).fillRect(7, 14, 3, 2);
      t.generateTexture("p", 12, 16);
    }
    let sx = 160, sy = this.key === "hub" ? 160 : 190;
    const d = R.o.find(o => o.go && o.go === this.from); if (this.key === "hub" && d) { sx = d.x + d.w / 2; sy = d.y + d.h + 16; }
    this.p = this.add.image(sx, sy, "p").setOrigin(.5, .75);
    this.keys = this.input.keyboard.addKeys("W,A,S,D,UP,DOWN,LEFT,RIGHT");
    this.cameras.main.fadeIn(350);
    if (!visited[this.key]) { visited[this.key] = 1; this.time.delayedCall(450, () => D.say(this.key === "hub" ? "..." : "", R.intro)); }
  }
  drawDoor(g, o) {
    const sh = (c, f) => { const r = Math.min(255, (c >> 16 & 255) * f) | 0, gr = Math.min(255, (c >> 8 & 255) * f) | 0, b = Math.min(255, (c & 255) * f) | 0; return r << 16 | gr << 8 | b; };
    const { x, y, w, h } = o, dk = sh(o.c, .6), lt = sh(o.c, 1.3);
    g.fillStyle(0x000000, .3).fillRect(x + 2, y + h, w, 3);
    g.fillStyle(0x1a1208).fillRect(x - 2, y - 2, w + 4, h + 2);   // frame
    g.fillStyle(dk).fillRect(x, y, w, h).fillStyle(o.c).fillRect(x + 1, y + 1, w - 2, h - 1);
    const ph = ((h - 9) / 2) | 0, pw = w - 8;
    for (const py of [y + 3, y + 6 + ph]) {                        // two raised panels
      g.fillStyle(dk).fillRect(x + 4, py, pw, ph).fillStyle(lt).fillRect(x + 4, py, pw - 1, ph - 1).fillStyle(o.c).fillRect(x + 5, py + 1, pw - 2, ph - 2);
    }
    g.fillStyle(0xe8b04a).fillRect(x + w - 6, y + (h >> 1), 3, 3).fillStyle(0xfff0b0).fillRect(x + w - 6, y + (h >> 1), 1, 1); // knob
    g.fillStyle(0x3a3a44).fillRect(x - 2, y + h, w + 4, 2);        // step
  }
  hit(x, y) { return this.solids.some(s => x - 5 < s[0] + s[2] && x + 5 > s[0] && y - 5 < s[1] + s[3] && y + 5 > s[1]); }
  update(t, dt) {
    const p = this.p, k = this.keys; let n = null;
    if (!D.on && !menuOpen && !this.busy) {
      const dx = (k.D.isDown || k.RIGHT.isDown || TK.r ? 1 : 0) - (k.A.isDown || k.LEFT.isDown || TK.l ? 1 : 0);
      const dy = (k.S.isDown || k.DOWN.isDown || TK.d ? 1 : 0) - (k.W.isDown || k.UP.isDown || TK.u ? 1 : 0);
      const m = dx && dy ? .707 : 1, sp = 75 * dt / 1000;
      if (dx) p.flipX = dx < 0;
      if (dx && !this.hit(p.x + dx * m * sp, p.y)) p.x += dx * m * sp;
      if (dy && !this.hit(p.x, p.y + dy * m * sp)) p.y += dy * m * sp;
      for (const o of this.R.o) if (p.x + 13 > o.x && p.x - 13 < o.x + o.w && p.y + 13 > o.y && p.y - 13 < o.y + o.h) { n = o; break; }
    }
    p.setDepth(p.y + 4); this.near = n;
    $("hint").hidden = !n; if (n) $("hint").textContent = "Press ENTER: " + n.n;
  }
  interact() {
    const o = this.near; if (!o || this.busy) return;
    if (o.go) return this.go(o.go);
    let t = o.t; if (o.cy) { o.k = o.k || 0; t = o.cy[Math.min(o.k++, o.cy.length - 1)]; }
    D.say(o.n, t);
  }
  go(room) {
    this.busy = true; $("hint").hidden = true; this.cameras.main.fadeOut(300);
    this.cameras.main.once("camerafadeoutcomplete", () => this.scene.restart({ room, from: this.key }));
  }
}

Promise.race([document.fonts ? document.fonts.load('8px "Press Start 2P"') : Promise.resolve(), new Promise(r => setTimeout(r, 1500))]).catch(() => {}).then(() =>
  new Phaser.Game({ type: Phaser.AUTO, width: 320, height: 240, parent: "game", pixelArt: true, backgroundColor: "#000",
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: [Room] }));
