const BASE_URLS = [
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602863/Whistle_Podu_Theatrical_eveyof.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602779/Kannukulla_Reprise_lu3q0s.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602862/Yumabaibesa_gbjmp8.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602861/You-Can-Never-Question-Me-MassTamilan.dev_gz1xlz.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602861/Raathu-MassTamilan.dev_odzkmg.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602859/Vibe_Vaasey_bdzccw.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602859/That-Was-Not-To-Hurt-You-MassTamilan.dev_uvspa5.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602858/Who-Is-This-Dude_-MassTamilan.dev_gizgpa.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602853/Poga_Poga_a99n0w.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602853/The-Metro-Proposal-MassTamilan.dev_zdudzd.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602852/The-Kill-MassTamilan.dev_vza3zw.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602849/The-Birth-MassTamilan.dev_g22d46.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602848/Thalapathy_Kacheri_h2yc1a.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602848/Singari_k5fdvu.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602847/Thanga_Magan_krnyyb.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602798/Loveah_Sollitalea_biy5b4.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602840/Spark_gqpvyn.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602837/Pookattum_lizdxb.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602832/Singari-Acoustic-Version-MassTamilan.dev_t1dq81.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602829/She-Was-My-Best-Moment-MassTamilan.dev_iphzea.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602828/Oru-Pere-Varalaaru-MassTamilan.dev_akdh1p.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/v1778602827/Ponmaaney_zqogiq.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602822/Pookie-Gaja-MassTamilan.dev_g9ov4f.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602819/Pavazha_Malli_bqv3yc.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602816/Please-Don_t-Forget-Me-MassTamilan.dev_anskuj.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602815/Paranthene_Penne_flz5re.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602816/Pattuma_lkscu3.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602816/Pavazha_Malli_Unplugged_zkzwtf.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602809/Lonely_Lullaby_bogxm6.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602808/Oorum_Blood_qnfl2p.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602806/Oorum_Blood_Unplugged_nced8s.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602802/Paari-Entry-MassTamilan.dev_iwsr4v.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602801/OG-Aadhiyaman-MassTamilan.dev_ou4t4p.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602798/On-Stage-Perfomance-MassTamilan.dev_pcvzqm.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602797/Matta_qxgetg.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602796/Nallaru_Po_i9o8nj.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602795/Mutta_Kalakki_m21dxn.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602795/Nallaru-Po-Orchestral-MassTamilan.dev_snt9yg.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602792/Naanga-Naalu-Peru-MassTamilan.dev_u4wzpy.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602785/Muththe-Muththarame-MassTamilan.dev_onlwnn.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602782/Chella-Magale-MassTamilan.dev_i5inls.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602779/Adaavadi_lf2cdz.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602777/Jilpanso_tdkuco.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602765/Enakenna_Yaarum_Illaye_nyvibc.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602763/Goat_Vs_Og_Bgm_s0sajl.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602759/Dheema_naickk.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602754/Dude_Trailer_Blast_Theme_o1xphm.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602749/Chinna_Chinna_Kangal_eeavpd.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602747/Alapuzha_Sandhayila_vmmrx9.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602743/Blud_Is_On_His_Way_saw5ud.mp3",
  "https://res.cloudinary.com/dmpijwq9w/video/upload/q_auto/f_auto/v1778602742/Aasa_Pulla_qkztd9.mp3",
];

/** Paste full MP3 URLs here (and optional titles). Rows stay disabled until `src` is set. */
const EXTRA_TRACKS = [
  { title: "Bonus track 1", src: "", album: "Your adds" },
  { title: "Bonus track 2", src: "", album: "Your adds" },
];

const FALLBACK_COVER =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2a2640"/><stop offset="100%" stop-color="#12121a"/></linearGradient></defs><rect width="512" height="512" fill="url(#g)"/><circle cx="256" cy="256" r="118" fill="%235ef0c4" fill-opacity="0.28"/><path fill="%23f4f4f8" fill-opacity="0.92" d="M176 352V184l168-48v168z"/></svg>'
  );

function coverForIndex(i) {
  return `https://picsum.photos/seed/vibestream-${i}/640/640`;
}

function urlToTitle(url) {
  try {
    const name = decodeURIComponent(url.split("/").pop() || "");
    return name
      .replace(/\.mp3$/i, "")
      .replace(/_/g, " ")
      .replace(/-/g, " ")
      .replace(/\.dev/gi, "")
      .trim();
  } catch {
    return "Track";
  }
}

const tracks = [
  ...BASE_URLS.map((src, i) => ({
    title: urlToTitle(src),
    src,
    album: "Cloud library",
    coverUrl: coverForIndex(i),
  })),
  ...EXTRA_TRACKS.map((e, j) => ({
    ...e,
    coverUrl: coverForIndex(BASE_URLS.length + j),
  })),
];

const audio = document.getElementById("audio");
const trackList = document.getElementById("trackList");
const trackCount = document.getElementById("trackCount");
const btnPlay = document.getElementById("btnPlay");
const playGlyph = document.getElementById("playGlyph");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const btnPlayHero = document.getElementById("btnPlayHero");
const btnShuffle = document.getElementById("btnShuffle");
const btnRepeat = document.getElementById("btnRepeat");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");
const timeCur = document.getElementById("timeCur");
const timeEnd = document.getElementById("timeEnd");
const volume = document.getElementById("volume");
const nowTitle = document.getElementById("nowTitle");
const nowSub = document.getElementById("nowSub");
const heroImg = document.getElementById("heroImg");
const nowImg = document.getElementById("nowImg");
const appUrl = document.getElementById("appUrl");
const btnCopyUrl = document.getElementById("btnCopyUrl");
const toastEl = document.getElementById("toast");
const viewHome = document.getElementById("viewHome");
const viewLibrary = document.getElementById("viewLibrary");
const crumbHome = document.getElementById("crumbHome");
const crumbCurrent = document.getElementById("crumbCurrent");
const libCardQueue = document.getElementById("libCardQueue");
const libCardImg = document.getElementById("libCardImg");

let currentIndex = 0;
let shuffleOn = false;
let repeatAll = true;
let playOrder = [];
let orderPos = 0;
let toastTimer = null;
let activeView = "home";

function playableIndices() {
  return tracks.map((t, i) => (t.src ? i : -1)).filter((i) => i >= 0);
}

function rebuildOrder() {
  const idx = playableIndices();
  playOrder = shuffleOn ? shuffleArray(idx) : idx.slice();
  const cur = playOrder.indexOf(currentIndex);
  orderPos = cur >= 0 ? cur : 0;
}

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3200);
}

if (appUrl) {
  appUrl.textContent = window.location.href;
}
btnCopyUrl?.addEventListener("click", async () => {
  const href = window.location.href;
  try {
    await navigator.clipboard.writeText(href);
    showToast("App link copied");
  } catch {
    showToast("Could not copy — select the link and copy manually");
  }
});

function setView(view) {
  activeView = view === "library" ? "library" : "home";
  const isLib = activeView === "library";
  viewHome?.classList.toggle("is-hidden", isLib);
  viewHome?.setAttribute("aria-hidden", isLib ? "true" : "false");
  viewLibrary?.classList.toggle("is-hidden", !isLib);
  viewLibrary?.setAttribute("aria-hidden", isLib ? "false" : "true");
  document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === activeView);
  });
  if (crumbCurrent) crumbCurrent.textContent = isLib ? "Your library" : "Liked stack";
  if (crumbHome) crumbHome.disabled = !isLib;
}

function initNav() {
  document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });
  crumbHome?.addEventListener("click", () => {
    if (crumbHome.disabled) return;
    setView("home");
  });
  libCardQueue?.addEventListener("click", () => {
    setView("home");
    document.querySelector(".main")?.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function refreshLibraryPlaylistCard() {
  const n = document.getElementById("libCardCount");
  if (n) n.textContent = String(tracks.length);
  const playableFirst = tracks.find((t) => t.src);
  if (libCardImg && playableFirst?.coverUrl) {
    libCardImg.onerror = () => {
      libCardImg.onerror = null;
      libCardImg.src = FALLBACK_COVER;
    };
    libCardImg.src = playableFirst.coverUrl;
  }
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function setPlayIcon(playing) {
  playGlyph.textContent = playing ? "❚❚" : "▶";
}

function setCoverImgEl(img, url) {
  if (!img) return;
  img.onerror = () => {
    img.onerror = null;
    img.src = FALLBACK_COVER;
  };
  img.src = url;
}

function refreshCovers(index) {
  const url = tracks[index]?.coverUrl || coverForIndex(index);
  setCoverImgEl(heroImg, url);
  setCoverImgEl(nowImg, url);
}

function loadTrack(index, autoplay) {
  const t = tracks[index];
  if (!t || !t.src) {
    showToast("Add a full MP3 URL for this row in EXTRA_TRACKS inside app.js.");
    return;
  }
  currentIndex = index;
  audio.src = t.src;
  nowTitle.textContent = t.title;
  nowSub.textContent = `${t.album} · Vibestream`;
  document.querySelectorAll(".track-row").forEach((row, i) => {
    row.classList.toggle("is-active", i === currentIndex);
  });
  refreshCovers(index);
  orderPos = Math.max(0, playOrder.indexOf(currentIndex));
  if (autoplay) {
    audio.play().catch(() => showToast("Playback blocked — click Play again."));
  } else {
    audio.pause();
  }
  setPlayIcon(autoplay && !audio.paused);
  refreshDurationLabel(index);
}

function refreshDurationLabel(index) {
  const row = trackList.querySelector(`[data-index="${index}"]`);
  if (!row) return;
  const timeCell = row.querySelector(".col-time");
  if (timeCell && tracks[index].src) timeCell.textContent = "…";
}

function updateProgressUI() {
  const d = audio.duration;
  const c = audio.currentTime;
  const pct = d && Number.isFinite(d) ? (c / d) * 100 : 0;
  progressFill.style.width = `${pct}%`;
  timeCur.textContent = formatTime(c);
  timeEnd.textContent = formatTime(d);
  progressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
}

function renderList() {
  trackList.innerHTML = "";
  trackCount.textContent = String(tracks.length);
  tracks.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "track-row" + (t.src ? "" : " is-disabled");
    li.dataset.index = String(i);
    li.innerHTML = `
      <span class="col-idx">${i + 1}</span>
      <span class="track-main">
        <img class="row-cover" src="${escapeHtml(t.coverUrl)}" alt="" width="40" height="40" loading="lazy" decoding="async" />
        <span class="track-title">${escapeHtml(t.title)}</span>
      </span>
      <span class="col-album">${escapeHtml(t.album)}</span>
      <span class="col-time">${t.src ? "—" : "—"}</span>
    `;
    const rowCover = li.querySelector(".row-cover");
    if (rowCover) {
      rowCover.addEventListener("error", () => {
        rowCover.src = FALLBACK_COVER;
      }, { once: true });
    }
    li.addEventListener("click", () => {
      if (!t.src) {
        showToast("Set src for this bonus track in EXTRA_TRACKS (app.js).");
        return;
      }
      loadTrack(i, true);
    });
    trackList.appendChild(li);
  });
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function step(delta) {
  if (!playOrder.length) return;
  orderPos = (orderPos + delta + playOrder.length) % playOrder.length;
  loadTrack(playOrder[orderPos], true);
}

function seekClientX(clientX) {
  const rect = progressBar.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  if (audio.duration && Number.isFinite(audio.duration)) {
    audio.currentTime = ratio * audio.duration;
  }
}

renderList();
refreshLibraryPlaylistCard();
initNav();
rebuildOrder();
const firstPlayable = playableIndices()[0];
if (firstPlayable != null) {
  loadTrack(firstPlayable, false);
}

audio.addEventListener("timeupdate", updateProgressUI);
audio.addEventListener("loadedmetadata", () => {
  updateProgressUI();
  const row = trackList.querySelector(`[data-index="${currentIndex}"]`);
  if (row) {
    const timeCell = row.querySelector(".col-time");
    if (timeCell) timeCell.textContent = formatTime(audio.duration);
  }
});

audio.addEventListener("ended", () => {
  if (repeatAll && playOrder.length) step(1);
});

btnPlay.addEventListener("click", () => {
  const t = tracks[currentIndex];
  if (!t?.src) {
    showToast("Pick a track with a URL, or add bonus URLs in app.js.");
    return;
  }
  if (audio.paused) {
    audio.play().catch(() => showToast("Click Play again — browser blocked autoplay."));
  } else {
    audio.pause();
  }
  setPlayIcon(!audio.paused);
});

audio.addEventListener("play", () => setPlayIcon(true));
audio.addEventListener("pause", () => setPlayIcon(false));

btnPrev.addEventListener("click", () => step(-1));
btnNext.addEventListener("click", () => step(1));

btnPlayHero.addEventListener("click", () => {
  if (activeView === "library") setView("home");
  const first = playableIndices()[0];
  if (first == null) return;
  if (currentIndex === first && !audio.paused) {
    audio.pause();
  } else {
    loadTrack(first, true);
    audio.play().catch(() => {});
  }
});

btnShuffle.addEventListener("click", () => {
  shuffleOn = !shuffleOn;
  btnShuffle.setAttribute("aria-pressed", shuffleOn ? "true" : "false");
  rebuildOrder();
});

btnRepeat.addEventListener("click", () => {
  repeatAll = !repeatAll;
  btnRepeat.setAttribute("aria-pressed", repeatAll ? "true" : "false");
});

volume.addEventListener("input", () => {
  audio.volume = Number(volume.value);
});

audio.volume = Number(volume.value);

progressBar.addEventListener("click", (e) => seekClientX(e.clientX));

let dragSeek = false;
progressBar.addEventListener("mousedown", () => {
  dragSeek = true;
});
window.addEventListener("mouseup", () => {
  dragSeek = false;
});
window.addEventListener("mousemove", (e) => {
  if (dragSeek) seekClientX(e.clientX);
});

progressBar.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    const delta = e.key === "ArrowRight" ? 5 : -5;
    if (audio.duration && Number.isFinite(audio.duration)) {
      audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + delta));
    }
  }
});

document.addEventListener("keydown", (e) => {
  if (e.code !== "Space") return;
  const tag = e.target && e.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return;
  e.preventDefault();
  btnPlay.click();
});
