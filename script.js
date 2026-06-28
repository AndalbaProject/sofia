/* ============================================================
   Happy Birthday • interaksi
   Atur semua isi di CONFIG ini lalu simpan.
   ============================================================ */
const CONFIG = {
  name: "Sofia",
  dateLabel: "29 JUNE 2001",
  stamp: "29 June",
  password: "00000",

  // ---------- surat ----------
  letter: [
    "I just want you to know how grateful I am to have you in my life. Terima kasih sebab hadir dalam hidup orng dan buat hari-hari org jadi lebih bermakna, lebih tenang, and more beautiful just by being you.",
    "I know you might not always realize this, but you are someone very special to my life. The way you care, the way you smile, and the way you stay strong through everything makes me admire you more every day. Orng sangat hargai setiap saat yang kita lalui bersama, even the small moments that may seem simple but actually mean a lot to me 💕.",
    "On your birthday, I pray that Allah always protects you, blesses you with good health, happiness, and success in everything you do. Semoga semua impian dan doa yang ada dalam hati Anyaw satu per satu akan tercapai. I really hope life will always be kind to you, and that you will always find reasons to smile no matter what happens.",
    "If there are days when you feel tired or down, I want you to remember that I will always be here for you. No matter how hard things get, I will stay by your side supporting you, listening to you, and loving you through every situation. You are never alone, not as long as I'm here.",
    "You've become such an important part of my life, more than I ever expected. Org tau kita selalu ada salah faham dan gaduh pasal benda kecik but that's the part of our journey so let's handle and solve it together okay. I don't know what the future holds for us, but I do know that I want to keep seeing you happy, keep being part of your journey, and keep loving you in my own way. I love you 🌷",
    "Happy Birthday once again, Bucuk. I love you so much, today, tomorrow, and always.",
  ],
  letterSign: "-from your one and only, Amirul 💕",

  // ---------- photo memories ----------
  photos: [
    { img: "foto1.jpeg", cap: "Happy Birthday, my love. 💕 Thank you for being such an amazing person and for bringing so much happiness into my life. I'm truly grateful to have you by my side. I'll always be here to support and love you. Happy Birthday once again. I love you so much." },
    { img: "foto2.jpeg", cap: "immortalize all love in art" },
    { img: "foto3.jpeg", cap: "every moment with you is a memory I treasure forever" },
    { img: "foto4.jpeg", cap: "your smile is my favorite view in the world" },
    { img: "foto5.jpeg", cap: "grateful for every second spent with you" },
  ],

  // ---------- timeline ----------
  timeline: [
    { icon: "✨", tag: "The very beginning", title: "First Time We Met", text: "The day the world seemed to spin a little faster, and everything felt different from before." },
    { icon: "💬", tag: "A magical moment", title: "Our First Conversation", text: "The first words spoken, the first laughter shared — the beginning of thousands of stories we would write together." },
    { icon: "🌙", tag: "Growing closer", title: "Endless Late-Night Talks", text: "Hours that felt like minutes, talking about everything and nothing at all." },
    { icon: "💗", tag: "Today & always", title: "Loving You More Each Day", text: "Every moment with you becomes my new favourite memory." },
  ],

  // ---------- playlist ----------
  songs: [
    { title: "Hingga Tua Bersama", artist: "Rizky Febian", src: "song1.mp3" },
    { title: "Here With Me", artist: "", src: "song2.mp3" },
    { title: "Bernaung", artist: "", src: "song3.mp3" },
  ],

  // ---------- jar notes ----------
  jarNotes: [
    "Your presence alone is enough to make any room feel warmer.",
    "The way you laugh at your own jokes makes my whole day.",
    "You listen — really listen — and that means everything to me.",
    "You make the most ordinary moments feel like something special.",
    "Your kindness reaches people you don't even realize.",
    "Just being near you feels like coming home.",
    "You remind me, again and again, of what truly matters.",
  ],

  // ---------- final wish ----------
  wish: "I hope today brings you as much happiness as you bring into my life every single day. Thank you for your love, care, and for always being yourself. I wish you nothing but good health, success, and endless blessings. May this year be filled with beautiful moments and unforgettable memories. Enjoy your special day — you truly deserve all the happiness in the world. I love you bucuk. 💕",
};

/* ============================================================
   apply text content
   ============================================================ */
const $ = (id) => document.getElementById(id);
$("heroName").textContent = CONFIG.name;
$("heroDate").innerHTML = `${CONFIG.dateLabel} &nbsp;·&nbsp; THE MOST SPECIAL DAY`;
$("letterStamp").textContent = CONFIG.stamp;
$("wishText").textContent = CONFIG.wish.replace(/\{name\}/g, CONFIG.name);

const letterBodyEl = $("letterBody");
let letterTyped = false;
function typeLetter() {
  if (letterTyped) return;
  letterTyped = true;
  const paras = CONFIG.letter.map((t) => ({ text: t, cls: "" }));
  paras.push({ text: CONFIG.letterSign, cls: "sign" });

  let pi = 0;
  function typePara() {
    if (pi >= paras.length) return;
    const { text, cls } = paras[pi];
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.classList.add("typing");
    letterBodyEl.appendChild(p);
    let ci = 0;
    const timer = setInterval(() => {
      p.textContent = text.slice(0, ci + 1);
      ci++;
      if (ci >= text.length) {
        clearInterval(timer);
        p.classList.remove("typing");
        pi++;
        setTimeout(typePara, 400);
      }
    }, 28);
  }
  typePara();
}

$("polaroids").innerHTML = CONFIG.photos
  .map((p, i) => {
    const r = (i % 2 ? 1 : -1) * (2 + (i % 3));
    return `<figure class="pola" data-i="${i}" style="--r:${r}deg">
      <span class="pic" style="background-image:url('${p.img}')"></span>
      <figcaption class="cap">${p.cap}</figcaption>
    </figure>`;
  })
  .join("");

$("timelineList") && ($("timelineList").innerHTML = CONFIG.timeline
  .map(
    (t) => `<div class="tl-card">
      <span class="tl-icon">${t.icon}</span>
      <p class="tl-tag">${t.tag}</p>
      <h3 class="tl-title">${t.title}</h3>
      <p class="tl-text">${t.text}</p>
    </div>`
  )
  .join(""));

/* ============================================================
   LOADER -> LOCK
   ============================================================ */
const loader = $("loader");
const lock = $("lock");
setTimeout(() => {
  loader.classList.add("fade");
  showGift();
}, 2200);

/* ============================================================
   PASSWORD
   ============================================================ */
const pinDots = $("pinDots");
const keypad = $("keypad");
let pin = "";

function renderPin() {
  pinDots.querySelectorAll("span").forEach((d, i) => d.classList.toggle("filled", i < pin.length));
}
keypad.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.key === "del") pin = pin.slice(0, -1);
  else if (pin.length < CONFIG.password.length) pin += btn.dataset.key;
  renderPin();
  if (pin.length === CONFIG.password.length) setTimeout(checkPin, 160);
});
function checkPin() {
  if (pin === CONFIG.password) {
    lock.classList.add("hidden");
    showGift();
  } else {
    pinDots.classList.add("shake");
    setTimeout(() => { pinDots.classList.remove("shake"); pin = ""; renderPin(); }, 500);
  }
}

/* ============================================================
   GIFT OPENING
   ============================================================ */
const gift = $("gift");
const giftbox = $("giftbox");
const main = $("main");

function showGift() {
  gift.classList.remove("hidden");
  giftbox.classList.add("shake-it");
}
giftbox.addEventListener("click", () => {
  if (giftbox.classList.contains("open")) return;
  giftbox.classList.remove("shake-it");
  giftbox.classList.add("open");
  burstPetals(40);
  startMusicOnce();
  setTimeout(() => {
    gift.classList.add("hidden");
    main.classList.remove("hidden");
    vaseStage.classList.add("gathered");
    initReveal();
    window.scrollTo(0, 0);
  }, 1200);
});

/* ============================================================
   REVEAL ON SCROLL
   ============================================================ */
function initReveal() {
  const obs = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        if (e.target.classList.contains("letter")) typeLetter();
      }
    }),
    { threshold: 0.18 }
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

/* ============================================================
   PHOTO LIGHTBOX
   ============================================================ */
const lightbox = $("lightbox");
const lbImg = $("lbImg");
const lbCap = $("lbCap");
$("polaroids").addEventListener("click", (e) => {
  const pola = e.target.closest(".pola");
  if (!pola) return;
  const p = CONFIG.photos[+pola.dataset.i];
  lbImg.src = p.img;
  lbCap.textContent = p.cap;
  lightbox.classList.remove("hidden");
});
function closeLightbox() { lightbox.classList.add("hidden"); }
$("lbClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

/* ============================================================
   DIGITAL BOUQUET
   ============================================================ */
const flowerMsg = $("flowerMsg");
const vaseStage = $("vaseStage");
document.querySelectorAll(".flower").forEach((f) => {
  f.addEventListener("click", () => {
    vaseStage.classList.add("gathered");
    flowerMsg.style.opacity = "0";
    setTimeout(() => {
      flowerMsg.textContent = f.dataset.msg;
      flowerMsg.style.opacity = "1";
    }, 200);
    burstPetals(8, f);
  });
});

/* ============================================================
   PLAYLIST
   ============================================================ */
const bgm = $("bgm");
const songListEl = $("songList");
const npTitle = $("npTitle");
const npArtist = $("npArtist");
const disc = $("disc");
const playBtn = $("playBtn");
const progressEl = $("progress");
const progressFill = $("progressFill");
let current = -1;

function renderSongs() {
  songListEl.innerHTML = "";
  CONFIG.songs.forEach((s, i) => {
    const li = document.createElement("li");
    li.className = "song" + (i === current ? " playing" : "");
    li.innerHTML =
      `<span class="s-num">${i + 1}</span>` +
      `<span class="s-meta"><span class="s-title">${s.title}</span><span class="s-artist">${s.artist || ""}</span></span>` +
      `<span class="s-eq"><i></i><i></i><i></i></span>`;
    li.addEventListener("click", () => loadTrack(i, true));
    songListEl.appendChild(li);
  });
}
function loadTrack(i, play) {
  current = (i + CONFIG.songs.length) % CONFIG.songs.length;
  const s = CONFIG.songs[current];
  npTitle.textContent = s.title;
  npArtist.textContent = s.artist || "";
  const src = s.src || CONFIG.songs[0].src;
  if (!bgm.src.endsWith(src)) bgm.src = src;
  renderSongs();
  if (play) bgm.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
}
function setPlaying(on) {
  playBtn.textContent = on ? "⏸" : "▶";
  disc.classList.toggle("spin", on);
  songListEl.classList.toggle("is-playing", on);
}
function tryPlayMusic() {
  bgm.volume = 0.5;
  loadTrack(0, true);
}
playBtn.addEventListener("click", () => {
  if (bgm.paused) bgm.play().then(() => setPlaying(true)).catch(() => { });
  else { bgm.pause(); setPlaying(false); }
});
$("prevBtn").addEventListener("click", () => loadTrack(current - 1, true));
$("nextBtn").addEventListener("click", () => loadTrack(current + 1, true));
bgm.addEventListener("timeupdate", () => {
  if (bgm.duration) progressFill.style.width = (bgm.currentTime / bgm.duration) * 100 + "%";
});
bgm.addEventListener("ended", () => loadTrack(current + 1, true));
progressEl.addEventListener("click", (e) => {
  if (!bgm.duration) return;
  const r = progressEl.getBoundingClientRect();
  bgm.currentTime = ((e.clientX - r.left) / r.width) * bgm.duration;
});
loadTrack(0, false);
renderSongs();
npTitle.textContent = CONFIG.songs[0].title;
npArtist.textContent = CONFIG.songs[0].artist || "tap a song to play";

/* ---------- mulai musik saat kado diklik ---------- */
let musicStarted = false;
function startMusicOnce() {
  if (musicStarted) return;
  musicStarted = true;
  tryPlayMusic();
}

/* ============================================================
   SHAKE THE JAR
   ============================================================ */
const jar = $("jar");
const shakeBtn = $("shakeBtn");
const jarNote = $("jarNote");
let lastNote = -1;
shakeBtn.addEventListener("click", () => {
  jar.classList.add("shaking");
  jarNote.classList.remove("show");
  shakeBtn.disabled = true;
  setTimeout(() => {
    jar.classList.remove("shaking");
    let i;
    do { i = Math.floor(Math.random() * CONFIG.jarNotes.length); }
    while (i === lastNote && CONFIG.jarNotes.length > 1);
    lastNote = i;
    jarNote.textContent = "🫙 " + CONFIG.jarNotes[i];
    jarNote.classList.add("show");
    burstPetals(10);
    shakeBtn.disabled = false;
  }, 900);
});

/* ============================================================
   CELEBRATE MODAL
   ============================================================ */
const hbdModal = $("hbdModal");
$("celebrateBtn").addEventListener("click", () => {
  hbdModal.classList.remove("hidden");
  modalFlowerBurst();
  burstPetals(60);
});
$("closeModal").addEventListener("click", () => hbdModal.classList.add("hidden"));

/* ============================================================
   FLOWER PETALS
   ============================================================ */
const petals = $("petals");
const PETALS = ["🌸", "🌷", "🌼", "🌻", "🌹", "💮", "🏵️"];

function spawnPetal(x) {
  const p = document.createElement("span");
  p.className = "petal";
  p.textContent = PETALS[(Math.random() * PETALS.length) | 0];
  p.style.left = (x != null ? x : Math.random() * 100) + "%";
  p.style.fontSize = 14 + Math.random() * 18 + "px";
  p.style.animationDuration = 5 + Math.random() * 5 + "s";
  petals.appendChild(p);
  setTimeout(() => p.remove(), 11000);
}
function burstPetals(count, fromEl) {
  let x = null;
  if (fromEl) {
    const r = fromEl.getBoundingClientRect();
    x = ((r.left + r.width / 2) / window.innerWidth) * 100;
  }
  for (let i = 0; i < count; i++) setTimeout(() => spawnPetal(x), i * 40);
}
/* ambient */
setInterval(() => spawnPetal(), 1400);
spawnPetal();

/* modal flower burst */
function modalFlowerBurst() {
  const wrap = $("modalFlowers");
  wrap.innerHTML = "";
  for (let i = 0; i < 26; i++) {
    const f = document.createElement("span");
    f.textContent = PETALS[(Math.random() * PETALS.length) | 0];
    f.style.position = "absolute";
    f.style.left = Math.random() * 100 + "%";
    f.style.top = "-30px";
    f.style.fontSize = 16 + Math.random() * 16 + "px";
    f.style.animation = `fall ${4 + Math.random() * 4}s linear forwards`;
    f.style.animationDelay = Math.random() * 1.5 + "s";
    wrap.appendChild(f);
  }
}

/* music toggle via floating not needed; play starts on gift open */
