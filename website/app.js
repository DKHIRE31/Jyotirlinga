(() => {
  "use strict";

  const DATA = window.JYOTIRLINGA_DATA;
  const TEMPLES = DATA.temples;
  const BY_ID = Object.fromEntries(TEMPLES.map((t) => [t.id, t]));
  const VISHNU_DATA = window.MAHAVISHNU_DATA || { stotramInvocation: "", presets: [], temples: [], sevaGuide: null };
  const V_TEMPLES = VISHNU_DATA.temples || [];
  const V_BY_ID = Object.fromEntries(V_TEMPLES.map((t) => [t.id, t]));
  const SHAKTI_DATA = window.SHAKTI_DATA || { stotramInvocation: "", presets: [], temples: [], pujaGuide: null };
  const S_TEMPLES = SHAKTI_DATA.temples || [];
  const S_BY_ID = Object.fromEntries(S_TEMPLES.map((t) => [t.id, t]));
  const GANAPATI_DATA = window.GANAPATI_DATA || { stotramInvocation: "", presets: [], temples: [], ashtavinayakGuide: null, pujaGuide: null };
  const G_TEMPLES = GANAPATI_DATA.temples || [];
  const G_BY_ID = Object.fromEntries(G_TEMPLES.map((t) => [t.id, t]));
  const REGIONS = ["All", "West", "Central", "North", "East", "South"];
  const VISHNU_REGIONS = ["All", "North", "West", "Central", "East", "Northeast", "South"];
  const SHAKTI_REGIONS = ["All", "North", "West", "Central", "East", "Northeast", "South"];
  const GANAPATI_REGIONS = ["All", "West", "Central", "North", "Northeast", "South"];
  const STORAGE_KEY = "jyotirlinga_web_state_v1";

  function isVishnuId(id) {
    return Boolean(V_BY_ID[id] && !BY_ID[id]);
  }
  function isShaktiId(id) {
    return Boolean(S_BY_ID[id] && !BY_ID[id] && !V_BY_ID[id]);
  }
  function isGanapatiId(id) {
    return Boolean(G_BY_ID[id] && !BY_ID[id] && !V_BY_ID[id] && !S_BY_ID[id]);
  }
  function findTemple(id) {
    return BY_ID[id] || V_BY_ID[id] || S_BY_ID[id] || G_BY_ID[id] || null;
  }
  function sectionForId(id) {
    if (isGanapatiId(id)) return { key: "ganapati", sec: state.ganapati, byId: G_BY_ID, temples: G_TEMPLES };
    if (isShaktiId(id)) return { key: "shakti", sec: state.shakti, byId: S_BY_ID, temples: S_TEMPLES };
    if (isVishnuId(id)) return { key: "vishnu", sec: state.vishnu, byId: V_BY_ID, temples: V_TEMPLES };
    return { key: "mahadev", sec: state, byId: BY_ID, temples: TEMPLES };
  }

  // Safe DOM factory preventing raw HTML injection
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = String(v);
      else if (k === "style") node.setAttribute("style", v);
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, String(v));
    });
    (Array.isArray(children) ? children : [children]).forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function safeUrl(url) {
    if (!url || typeof url !== "string") return "#";
    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "#";
    } catch {
      return "#";
    }
  }

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {};
  }

  const saved = loadPersisted();
  const hasSavedLocalSession = Boolean(saved.profile && saved.profile.localActive);
  const savedV = hasSavedLocalSession ? (saved.vishnu || {}) : {};
  const savedS = hasSavedLocalSession ? (saved.shakti || {}) : {};
  const savedG = hasSavedLocalSession ? (saved.ganapati || {}) : {};
  const savedBase = hasSavedLocalSession ? saved : {};
  const state = {
    view: "home",
    theme: "light",
    search: "",
    region: "All",
    mapRegion: "All",
    selectedMapId: "somnath",
    liveSubTab: "live",
    visited: new Set(savedBase.visited || []),
    bookmarked: new Set(savedBase.bookmarked || []),
    notes: savedBase.notes || {},
    draftTitle: savedBase.draftTitle || "",
    draftIds: Array.isArray(savedBase.draftIds) ? savedBase.draftIds.filter((id) => BY_ID[id]) : [],
    savedTrips: Array.isArray(savedBase.savedTrips) ? savedBase.savedTrips : [],
    vishnu: {
      search: "",
      region: "All",
      mapRegion: "All",
      selectedMapId: V_TEMPLES[0] ? V_TEMPLES[0].id : "tirupati",
      liveSubTab: "live",
      visited: new Set(savedV.visited || []),
      bookmarked: new Set(savedV.bookmarked || []),
      notes: savedV.notes || {},
      draftTitle: savedV.draftTitle || "",
      draftIds: Array.isArray(savedV.draftIds) ? savedV.draftIds.filter((id) => V_BY_ID[id]) : [],
      savedTrips: Array.isArray(savedV.savedTrips) ? savedV.savedTrips : [],
    },
    shakti: {
      search: "",
      region: "All",
      mapRegion: "All",
      selectedMapId: S_TEMPLES[0] ? S_TEMPLES[0].id : "kamakhya",
      liveSubTab: "live",
      visited: new Set(savedS.visited || []),
      bookmarked: new Set(savedS.bookmarked || []),
      notes: savedS.notes || {},
      draftTitle: savedS.draftTitle || "",
      draftIds: Array.isArray(savedS.draftIds) ? savedS.draftIds.filter((id) => S_BY_ID[id]) : [],
      savedTrips: Array.isArray(savedS.savedTrips) ? savedS.savedTrips : [],
    },
    ganapati: {
      search: "",
      region: "All",
      mapRegion: "All",
      selectedMapId: G_TEMPLES[0] ? G_TEMPLES[0].id : "morgaon",
      liveSubTab: "live",
      visited: new Set(savedG.visited || []),
      bookmarked: new Set(savedG.bookmarked || []),
      notes: savedG.notes || {},
      draftTitle: savedG.draftTitle || "",
      draftIds: Array.isArray(savedG.draftIds) ? savedG.draftIds.filter((id) => G_BY_ID[id]) : [],
      savedTrips: Array.isArray(savedG.savedTrips) ? savedG.savedTrips : [],
    },
    modalTempleId: null,
    modalTab: "overview",
    lightboxPhotos: [],
    lightboxIndex: 0,
    audio: {
      templeId: null,
      chapterIdx: 0,
      playing: false,
      rate: saved.speechRate || 1,
      lang: ["en", "hi", "mr"].includes(saved.audioLang) ? saved.audioLang : "en",
      progress: 0,
      ticker: null,
      el: null,
      srcKey: null,
      fallbackMode: !("speechSynthesis" in window),
    },
    profile: hasSavedLocalSession
      ? Object.assign({ name: "", email: "", phone: "", homeCity: "", localActive: false, reminders: {} }, saved.profile || {})
      : { name: "", email: "", phone: "", homeCity: "", localActive: false, reminders: {} },
    favoriteStotras: new Set(Array.isArray(savedBase.favoriteStotras) ? savedBase.favoriteStotras : []),
    courseInterests: Array.isArray(savedBase.courseInterests) ? savedBase.courseInterests : [],
    lastAudio: savedBase.lastAudio || null,
    customTours: Array.isArray(savedBase.customTours) ? savedBase.customTours : [],
    tourDrafts: savedBase.tourDrafts && typeof savedBase.tourDrafts === "object" ? savedBase.tourDrafts : {},
  };

  const AUDIO_LANGS = {
    en: { label: "English (IN)", short: "EN (IN)", speechLang: "en-IN", voiceNote: "Male Indian storyteller • Tanpura ambience" },
    hi: { label: "हिन्दी", short: "हिन्दी", speechLang: "hi-IN", voiceNote: "हिन्दी पुरुष कथावाचक • तानपुरा संगत" },
    mr: { label: "मराठी", short: "मराठी", speechLang: "mr-IN", voiceNote: "मराठी पुरुष कथाकथन • तानपुरा साथ" },
  };

  function chapterText(ch, lang = state.audio.lang) {
    if (lang === "hi" && ch.hi) return { title: ch.hi.title, script: ch.hi.script, src: ch.audio && ch.audio.hi };
    if (lang === "mr" && ch.mr) return { title: ch.mr.title, script: ch.mr.script, src: ch.audio && ch.audio.mr };
    return { title: ch.title, script: ch.script, src: ch.audio && ch.audio.en };
  }

  function buildSnapshotObject() {
    return {
      theme: state.theme,
      visited: [...state.visited],
      bookmarked: [...state.bookmarked],
      notes: state.notes,
      draftTitle: state.draftTitle,
      draftIds: state.draftIds,
      savedTrips: state.savedTrips,
      speechRate: state.audio.rate,
      audioLang: state.audio.lang,
      vishnu: {
        visited: [...state.vishnu.visited],
        bookmarked: [...state.vishnu.bookmarked],
        notes: state.vishnu.notes,
        draftTitle: state.vishnu.draftTitle,
        draftIds: state.vishnu.draftIds,
        savedTrips: state.vishnu.savedTrips,
      },
      shakti: {
        visited: [...state.shakti.visited],
        bookmarked: [...state.shakti.bookmarked],
        notes: state.shakti.notes,
        draftTitle: state.shakti.draftTitle,
        draftIds: state.shakti.draftIds,
        savedTrips: state.shakti.savedTrips,
      },
      ganapati: {
        visited: [...state.ganapati.visited],
        bookmarked: [...state.ganapati.bookmarked],
        notes: state.ganapati.notes,
        draftTitle: state.ganapati.draftTitle,
        draftIds: state.ganapati.draftIds,
        savedTrips: state.ganapati.savedTrips,
      },
      profile: Object.assign({}, state.profile),
      favoriteStotras: [...state.favoriteStotras],
      courseInterests: state.courseInterests,
      lastAudio: state.lastAudio,
      customTours: Array.isArray(state.customTours) ? state.customTours : [],
      tourDrafts: state.tourDrafts && typeof state.tourDrafts === "object" ? state.tourDrafts : {},
    };
  }

  function isUserLoggedIn() {
    if (window.ADHYATMA_ACCOUNT && typeof window.ADHYATMA_ACCOUNT.isLoggedIn === "function") {
      return window.ADHYATMA_ACCOUNT.isLoggedIn();
    }
    return Boolean(state.profile && state.profile.localActive);
  }

  function requireLoginForTracking() {
    if (isUserLoggedIn()) return true;
    showToast("Please login to track visited shrines & plan your yatra.");
    return false;
  }

  function refreshAllPersonalViews() {
    try { updateHeroStats(); } catch {}
    try { renderExplore(); } catch {}
    try { renderVishnuExplore(); } catch {}
    try { renderShaktiExplore(); } catch {}
    try { renderGanapatiExplore(); } catch {}
    try { renderPlanner(); } catch {}
    try { renderVishnuPlanner(); } catch {}
    try { renderShaktiPlanner(); } catch {}
    try { renderGanapatiPlanner(); } catch {}
    if (window.ADHYATMA_YATRA_PLANNER && window.ADHYATMA_YATRA_PLANNER.refreshAll) {
      try { window.ADHYATMA_YATRA_PLANNER.refreshAll(); } catch {}
    }
    if (state.view === "map") try { renderMap(); } catch {}
    if (state.view === "vishnu-map") try { renderVishnuMap(); } catch {}
    if (state.view === "shakti-map") try { renderShaktiMap(); } catch {}
    if (state.view === "ganapati-map") try { renderGanapatiMap(); } catch {}
    if (state.view === "ganapati-ashtavinayak") try { renderAshtavinayak(); } catch {}
    if (state.view === "mahadev-stotras") try { renderStotrasSection("mahadev", "mahadevStotrasContent"); } catch {}
    if (state.view === "vishnu-stotras") try { renderStotrasSection("mahavishnu", "vishnuStotrasContent"); } catch {}
    if (state.view === "shakti-stotras") try { renderStotrasSection("shakti", "shaktiStotrasContent"); } catch {}
    if (state.view === "ganapati-stotras") try { renderStotrasSection("ganapati", "ganapatiStotrasContent"); } catch {}
    if (state.modalTempleId) {
      const { sec } = sectionForId(state.modalTempleId);
      const visBtn = document.getElementById("modalVisitedBtn");
      const bmBtn = document.getElementById("modalBookmarkBtn");
      const tripBtn = document.getElementById("modalTripBtn");
      if (visBtn) visBtn.style.background = sec.visited.has(state.modalTempleId) ? "var(--live)" : "";
      if (bmBtn) bmBtn.textContent = sec.bookmarked.has(state.modalTempleId) ? "★" : "☆";
      if (tripBtn) tripBtn.textContent = sec.draftIds.includes(state.modalTempleId) ? "Remove from Road Trip" : "Add to Road Trip";
    }
    if (window.ADHYATMA_I18N && window.ADHYATMA_I18N.reapply) {
      window.ADHYATMA_I18N.reapply();
    }
  }

  function persist(skipAccountNotify = false) {
    try {
      if (isUserLoggedIn()) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(buildSnapshotObject()));
      } else {
        // Keep only non-personal preferences when logged out
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          theme: state.theme,
          speechRate: state.audio.rate,
          audioLang: state.audio.lang,
        }));
      }
    } catch {}
    if (!skipAccountNotify && window.ADHYATMA_ACCOUNT && window.ADHYATMA_ACCOUNT.notifyDataChanged) {
      window.ADHYATMA_ACCOUNT.notifyDataChanged();
    }
  }

  // Geo utilities (mirrors GeoUtils.kt)
  function airKm(a, b) {
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }
  function roadKm(a, b) {
    return Math.max(1, Math.round(airKm(a, b) * 1.28));
  }
  function formatHours(km) {
    const mins = Math.round((km / 54) * 60);
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h <= 0) return `${m}m`;
    return m === 0 ? `${h}h` : `${h}h ${m}m`;
  }
  function totalRouteKm(ids, lookup = BY_ID) {
    const stops = ids.map((id) => lookup[id]).filter(Boolean);
    let sum = 0;
    for (let i = 0; i < stops.length - 1; i++) sum += roadKm(stops[i], stops[i + 1]);
    return sum;
  }
  function optimizeOrder(ids, lookup = BY_ID) {
    const remaining = ids.map((id) => lookup[id]).filter(Boolean);
    if (remaining.length <= 2) return remaining.map((t) => t.id);
    const ordered = [remaining.shift()];
    while (remaining.length) {
      const curr = ordered[ordered.length - 1];
      let bestIdx = 0;
      let bestDist = Infinity;
      remaining.forEach((cand, i) => {
        const d = airKm(curr, cand);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      });
      ordered.push(remaining.splice(bestIdx, 1)[0]);
    }
    return ordered.map((t) => t.id);
  }
  function googleMapsRouteUrl(ids, lookup = BY_ID) {
    const stops = ids.map((id) => lookup[id]).filter(Boolean);
    if (!stops.length) return "#";
    if (stops.length === 1) {
      return `https://www.google.com/maps/search/?api=1&query=${stops[0].lat},${stops[0].lon}`;
    }
    const origin = stops[0];
    const dest = stops[stops.length - 1];
    const wp = stops.slice(1, -1).map((s) => `${s.lat},${s.lon}`).join("|");
    return `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lon}&destination=${dest.lat},${dest.lon}${wp ? `&waypoints=${encodeURIComponent(wp)}` : ""}&travelmode=driving`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function liveBadgeEl(temple, dark = false) {
    const s = temple.liveDarshan.status;
    const cls = ["live-badge"];
    if (dark) cls.push("dark");
    if (s === "LIVE_24X7") cls.push("is-live");
    else if (s === "SEASONAL") cls.push("is-seasonal");
    return el("span", { class: cls.join(" ") }, [
      el("span", { class: "dot" }),
      el("span", { text: s === "LIVE_24X7" ? "Live" : temple.liveDarshan.label }),
    ]);
  }

  function applyTheme() {
    state.theme = "light";
    document.documentElement.setAttribute("data-theme", "light");
  }

  function switchView(view) {
    const adhyatmaViews = new Set(["adhyatma-overview", "adhyatma-bhakti", "adhyatma-astrology", "adhyatma-sanskaras"]);
    const vishnuViews = new Set(["vishnu-explore", "vishnu-map", "vishnu-seva", "vishnu-stotras", "vishnu-live", "vishnu-yatra"]);
    const shaktiViews = new Set(["shakti-explore", "shakti-map", "shakti-puja", "shakti-stotras", "shakti-live", "shakti-yatra"]);
    const ganapatiViews = new Set(["ganapati-explore", "ganapati-map", "ganapati-ashtavinayak", "ganapati-puja", "ganapati-stotras", "ganapati-live", "ganapati-yatra"]);
    const mahadevViews = new Set(["explore", "map", "rudra", "astro", "mahadev-stotras", "live", "yatra"]);
    const target = view === "home" || view === "about" || view === "courses" || view === "account" || adhyatmaViews.has(view) || vishnuViews.has(view) || shaktiViews.has(view) || ganapatiViews.has(view) || mahadevViews.has(view) ? view : "home";
    const prevView = state.view;
    state.view = target;
    document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
    const panel = document.getElementById(`view-${target}`);
    if (panel) panel.classList.add("active");

    // Top-level nav: Home | Temples (dropdown) | Adhyatma | Courses | About Us | Login
    const isHome = target === "home";
    const isAbout = target === "about";
    const isCourses = target === "courses";
    const isAccount = target === "account";
    const isAdhyatma = adhyatmaViews.has(target);
    const isVishnu = vishnuViews.has(target);
    const isShakti = shaktiViews.has(target);
    const isGanapati = ganapatiViews.has(target);
    const isMahadev = mahadevViews.has(target);

    const topHome = document.getElementById("topNavHome");
    const topAbout = document.getElementById("topNavAbout");
    const topCourses = document.getElementById("topNavCourses");
    const topAccount = document.getElementById("topNavAccount");
    const topAdhyatma = document.getElementById("topNavAdhyatma");
    const topTemples = document.getElementById("topNavTemples");
    const topMahadev = document.getElementById("topNavMahadev");
    const topVishnu = document.getElementById("topNavMahavishnu");
    const topShakti = document.getElementById("topNavShakti");
    const topGanapati = document.getElementById("topNavGanapati");
    if (topHome) topHome.classList.toggle("active", isHome);
    if (topAbout) topAbout.classList.toggle("active", isAbout);
    if (topCourses) topCourses.classList.toggle("active", isCourses);
    if (topAccount) topAccount.classList.toggle("active", isAccount);
    if (topAdhyatma) topAdhyatma.classList.toggle("active", isAdhyatma);
    const topAdhOverview = document.getElementById("topNavAdhyatmaOverview");
    const topAdhBhakti = document.getElementById("topNavAdhyatmaBhakti");
    const topAdhAstrology = document.getElementById("topNavAdhyatmaAstrology");
    const topAdhSanskaras = document.getElementById("topNavAdhyatmaSanskaras");
    if (topAdhOverview) topAdhOverview.classList.toggle("active", target === "adhyatma-overview");
    if (topAdhBhakti) topAdhBhakti.classList.toggle("active", target === "adhyatma-bhakti");
    if (topAdhAstrology) topAdhAstrology.classList.toggle("active", target === "adhyatma-astrology");
    if (topAdhSanskaras) topAdhSanskaras.classList.toggle("active", target === "adhyatma-sanskaras");
    if (topTemples) topTemples.classList.toggle("active", isMahadev || isVishnu || isShakti || isGanapati);
    if (topMahadev) topMahadev.classList.toggle("active", isMahadev);
    if (topVishnu) topVishnu.classList.toggle("active", isVishnu);
    if (topShakti) topShakti.classList.toggle("active", isShakti);
    if (topGanapati) topGanapati.classList.toggle("active", isGanapati);
    closeTemplesDropdown();
    closeAdhyatmaDropdown();

    const aSub = document.getElementById("adhyatmaSubnav");
    const mSub = document.getElementById("mahadevSubnav");
    const vSub = document.getElementById("mahavishnuSubnav");
    const sSub = document.getElementById("shaktiSubnav");
    const gSub = document.getElementById("ganapatiSubnav");
    if (aSub) {
      if (isAdhyatma) aSub.removeAttribute("hidden");
      else aSub.setAttribute("hidden", "hidden");
    }
    if (mSub) {
      if (isMahadev) mSub.removeAttribute("hidden");
      else mSub.setAttribute("hidden", "hidden");
    }
    if (vSub) {
      if (isVishnu) vSub.removeAttribute("hidden");
      else vSub.setAttribute("hidden", "hidden");
    }
    if (sSub) {
      if (isShakti) sSub.removeAttribute("hidden");
      else sSub.setAttribute("hidden", "hidden");
    }
    if (gSub) {
      if (isGanapati) gSub.removeAttribute("hidden");
      else gSub.setAttribute("hidden", "hidden");
    }
    document.querySelectorAll(".subnav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.nav === target);
    });

    const hero = document.getElementById("heroBanner");
    const vHero = document.getElementById("vishnuHeroBanner");
    const sHero = document.getElementById("shaktiHeroBanner");
    const gHero = document.getElementById("ganapatiHeroBanner");
    if (hero) hero.style.display = target === "explore" ? "flex" : "none";
    if (vHero) vHero.style.display = target === "vishnu-explore" ? "flex" : "none";
    if (sHero) sHero.style.display = target === "shakti-explore" ? "flex" : "none";
    if (gHero) gHero.style.display = target === "ganapati-explore" ? "flex" : "none";
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (target === "courses") renderCourses();
    if (target === "account" && window.ADHYATMA_ACCOUNT) window.ADHYATMA_ACCOUNT.render();
    if (target === "adhyatma-overview") renderAdhyatmaOverview();
    if (target === "adhyatma-bhakti") renderAdhyatmaBhakti();
    if (target === "adhyatma-astrology" && window.ADHYATMA_ASTROLOGY) window.ADHYATMA_ASTROLOGY.render();
    if (target === "adhyatma-sanskaras" && window.ADHYATMA_SANSKARAS) window.ADHYATMA_SANSKARAS.render();
    if (target === "explore") renderExplore();
    if (target === "map") renderMap();
    if (target === "rudra") renderRudrabhishek();
    if (target === "astro") renderAstrology();
    if (target === "mahadev-stotras") renderStotrasSection("mahadev", "mahadevStotrasContent");
    if (target === "live") renderLiveAudio();
    if (target === "yatra") renderPlanner();
    if (target === "vishnu-explore") renderVishnuExplore();
    if (target === "vishnu-map") renderVishnuMap();
    if (target === "vishnu-seva") renderVishnuSeva();
    if (target === "vishnu-stotras") renderStotrasSection("mahavishnu", "vishnuStotrasContent");
    if (target === "vishnu-live") renderVishnuLiveAudio();
    if (target === "vishnu-yatra") renderVishnuPlanner();
    if (target === "shakti-explore") renderShaktiExplore();
    if (target === "shakti-map") renderShaktiMap();
    if (target === "shakti-puja") renderShaktiPuja();
    if (target === "shakti-stotras") renderStotrasSection("shakti", "shaktiStotrasContent");
    if (target === "shakti-live") renderShaktiLiveAudio();
    if (target === "shakti-yatra") renderShaktiPlanner();
    if (target === "ganapati-explore") renderGanapatiExplore();
    if (target === "ganapati-map") renderGanapatiMap();
    if (target === "ganapati-ashtavinayak") renderAshtavinayak();
    if (target === "ganapati-puja") renderGanapatiPuja();
    if (target === "ganapati-stotras") renderStotrasSection("ganapati", "ganapatiStotrasContent");
    if (target === "ganapati-live") renderGanapatiLiveAudio();
    if (target === "ganapati-yatra") renderGanapatiPlanner();
    if (window.ADHYATMA_I18N && window.ADHYATMA_I18N.reapply) {
      window.ADHYATMA_I18N.reapply();
    }
    if (prevView !== target && typeof window.gtag === "function") {
      try {
        window.gtag("event", "page_view", {
          page_title: `अध्यात्म — ${target}`,
          page_path: `/#${target}`,
          page_location: `${window.location.origin}${window.location.pathname}#${target}`
        });
      } catch {}
    }
  }

  // Audio Guide Controller (Neural storytelling MP3s in EN-IN / Hindi / Marathi with Web Speech fallback)
  function stopSpeechTicker() {
    if (state.audio.ticker) {
      clearInterval(state.audio.ticker);
      state.audio.ticker = null;
    }
  }
  function ensureAudioEl() {
    if (state.audio.el) return state.audio.el;
    const a = new Audio();
    a.preload = "auto";
    a.addEventListener("timeupdate", () => {
      if (!a.duration || !Number.isFinite(a.duration)) return;
      state.audio.progress = Math.min(1, a.currentTime / a.duration);
      updateMiniPlayer();
    });
    a.addEventListener("ended", () => {
      if (!state.audio.playing) return;
      const temple = findTemple(state.audio.templeId);
      if (temple && state.audio.chapterIdx < temple.audioChapters.length - 1) {
        state.audio.chapterIdx++;
        state.audio.srcKey = null;
        speakCurrent(true);
      } else {
        state.audio.playing = false;
        state.audio.progress = 1;
        state.audio.srcKey = null;
        updateMiniPlayer();
        refreshAudioViews();
        if (state.modalTempleId) renderModalTab();
      }
    });
    a.addEventListener("error", () => {
      if (!state.audio.playing) return;
      const temple = findTemple(state.audio.templeId);
      const ch = temple && temple.audioChapters[state.audio.chapterIdx];
      if (temple && ch) fallbackSpeech(temple, ch);
    });
    state.audio.el = a;
    return a;
  }
  function refreshAudioViews() {
    if (state.view === "live") renderLiveAudio();
    else if (state.view === "vishnu-live") renderVishnuLiveAudio();
    else if (state.view === "shakti-live") renderShaktiLiveAudio();
    else if (state.view === "ganapati-live") renderGanapatiLiveAudio();
    else if (state.view === "explore") renderExplore();
    else if (state.view === "vishnu-explore") renderVishnuExplore();
    else if (state.view === "shakti-explore") renderShaktiExplore();
    else if (state.view === "ganapati-explore") renderGanapatiExplore();
  }
  function startProgressTicker(script, advanceOnEnd = false) {
    stopSpeechTicker();
    const words = Math.max(15, script.trim().split(/\s+/).length);
    const durationMs = Math.max(5000, (words / (2.4 * state.audio.rate)) * 1000);
    const start = Date.now();
    state.audio.ticker = setInterval(() => {
      if (!state.audio.playing) return;
      const frac = Math.min(advanceOnEnd ? 1 : 0.97, (Date.now() - start) / durationMs);
      state.audio.progress = frac;
      updateMiniPlayer();
      if (advanceOnEnd && frac >= 1) {
        stopSpeechTicker();
        nextChapter();
      }
    }, 200);
  }
  function fallbackSpeech(temple, ch) {
    const loc = chapterText(ch);
    const meta = AUDIO_LANGS[state.audio.lang] || AUDIO_LANGS.en;
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(`${loc.title}. ${loc.script}`);
        utter.lang = meta.speechLang;
        utter.rate = state.audio.rate;
        utter.onend = () => {
          if (state.audio.playing && state.audio.templeId === temple.id) nextChapter();
        };
        utter.onerror = () => startProgressTicker(loc.script, true);
        window.speechSynthesis.speak(utter);
        startProgressTicker(loc.script, false);
      } catch {
        startProgressTicker(loc.script, true);
      }
    } else {
      startProgressTicker(loc.script, true);
    }
  }
  function speakCurrent(forceReload = false) {
    const temple = findTemple(state.audio.templeId);
    if (!temple) return;
    const ch = temple.audioChapters[state.audio.chapterIdx];
    if (!ch) return;
    const loc = chapterText(ch);
    const key = `${temple.id}_${ch.number}_${state.audio.lang}`;
    state.audio.playing = true;
    stopSpeechTicker();
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }

    if (loc.src) {
      const a = ensureAudioEl();
      if (forceReload || state.audio.srcKey !== key) {
        state.audio.srcKey = key;
        state.audio.progress = 0;
        a.src = loc.src;
      }
      a.playbackRate = state.audio.rate;
      a.play().catch(() => fallbackSpeech(temple, ch));
    } else {
      fallbackSpeech(temple, ch);
    }
    state.lastAudio = {
      templeId: temple.id,
      chapterIdx: state.audio.chapterIdx,
      lang: state.audio.lang,
      progress: state.audio.progress || 0,
      updatedAt: new Date().toISOString()
    };
    persist();
    updateMiniPlayer();
    refreshAudioViews();
    if (state.modalTempleId === temple.id && state.modalTab === "media") renderModalTab();
  }
  function playTempleChapter(templeId, chapterIdx = 0) {
    if (state.audio.templeId === templeId && state.audio.chapterIdx === chapterIdx && state.audio.playing) {
      pauseAudio();
      return;
    }
    const resuming = state.audio.templeId === templeId && state.audio.chapterIdx === chapterIdx;
    state.audio.templeId = templeId;
    state.audio.chapterIdx = chapterIdx;
    speakCurrent(!resuming);
  }
  function pauseAudio() {
    state.audio.playing = false;
    stopSpeechTicker();
    if (state.audio.el) {
      try { state.audio.el.pause(); } catch {}
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    if (state.audio.templeId) {
      state.lastAudio = {
        templeId: state.audio.templeId,
        chapterIdx: state.audio.chapterIdx,
        lang: state.audio.lang,
        progress: state.audio.progress || 0,
        updatedAt: new Date().toISOString()
      };
      persist();
    }
    updateMiniPlayer();
    refreshAudioViews();
    if (state.modalTempleId) renderModalTab();
  }
  function stopAudio() {
    pauseAudio();
    if (state.audio.el) {
      try { state.audio.el.currentTime = 0; } catch {}
    }
    state.audio.srcKey = null;
    state.audio.templeId = null;
    state.audio.progress = 0;
    updateMiniPlayer();
    refreshAudioViews();
    if (state.modalTempleId) renderModalTab();
  }
  function nextChapter() {
    const t = findTemple(state.audio.templeId);
    if (!t) return;
    if (state.audio.chapterIdx < t.audioChapters.length - 1) {
      state.audio.chapterIdx++;
      state.audio.srcKey = null;
      speakCurrent(true);
    } else {
      state.audio.playing = false;
      state.audio.progress = 1;
      updateMiniPlayer();
    }
  }
  function prevChapter() {
    if (!findTemple(state.audio.templeId)) return;
    state.audio.chapterIdx = Math.max(0, state.audio.chapterIdx - 1);
    state.audio.srcKey = null;
    speakCurrent(true);
  }
  function cycleSpeed() {
    state.audio.rate = state.audio.rate === 0.85 ? 1 : state.audio.rate === 1 ? 1.25 : 0.85;
    persist();
    for (const id of ["hubSpeedBtn", "vishnuHubSpeedBtn", "shaktiHubSpeedBtn", "ganapatiHubSpeedBtn"]) {
      const btn = document.getElementById(id);
      if (btn) btn.textContent = `Speed: ${state.audio.rate}×`;
    }
    if (state.audio.el) state.audio.el.playbackRate = state.audio.rate;
    updateMiniPlayer();
    if (state.modalTempleId) renderModalTab();
  }
  function syncLangSwitchers() {
    document.querySelectorAll(".lang-pill[data-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.audio.lang);
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.audio.lang));
    });
  }
  function setAudioLang(lang) {
    if (!AUDIO_LANGS[lang] || lang === state.audio.lang) return;
    state.audio.lang = lang;
    state.audio.srcKey = null;
    persist();
    syncLangSwitchers();
    updateMiniPlayer();
    if (state.audio.playing && state.audio.templeId) {
      speakCurrent(true);
    } else {
      refreshAudioViews();
      if (state.modalTempleId && state.modalTab === "media") renderModalTab();
    }
    showToast(`Audio language: ${AUDIO_LANGS[lang].label}`);
  }
  function updateMiniPlayer() {
    const bar = document.getElementById("miniPlayer");
    const t = findTemple(state.audio.templeId);
    if (!t) {
      bar.classList.remove("visible");
      return;
    }
    const ch = t.audioChapters[state.audio.chapterIdx];
    const loc = chapterText(ch);
    const meta = AUDIO_LANGS[state.audio.lang] || AUDIO_LANGS.en;
    bar.classList.add("visible");
    document.getElementById("miniPlayerSub").textContent = `${t.name} • Ch. ${ch.number} • ${meta.short} • ${state.audio.rate}×`;
    document.getElementById("miniPlayerTitle").textContent = loc.title;
    document.getElementById("miniPlayBtn").textContent = state.audio.playing ? "⏸" : "▶";
    document.getElementById("miniProgressFill").style.width = `${Math.round(state.audio.progress * 100)}%`;
  }

  function updateHeroStats() {
    document.getElementById("heroVisitedBtn").textContent = `✓ ${state.visited.size}/12 Visited`;
    const liveCount = TEMPLES.filter((t) => t.liveDarshan.status === "LIVE_24X7" || t.liveDarshan.status === "SEASONAL").length;
    document.getElementById("heroLiveBtn").textContent = `● ${liveCount} Live / Seasonal Feeds`;
    const vVisBtn = document.getElementById("vishnuVisitedBtn");
    const vLiveBtn = document.getElementById("vishnuLiveBtn");
    if (vVisBtn) vVisBtn.textContent = `✓ ${state.vishnu.visited.size}/${V_TEMPLES.length} Visited`;
    if (vLiveBtn) {
      const vLiveCount = V_TEMPLES.filter((t) => t.liveDarshan.status === "LIVE_24X7" || t.liveDarshan.status === "SEASONAL").length;
      vLiveBtn.textContent = `● ${vLiveCount} Live / Seasonal Feeds`;
    }
    const sVisBtn = document.getElementById("shaktiVisitedBtn");
    const sLiveBtn = document.getElementById("shaktiLiveBtn");
    if (sVisBtn) sVisBtn.textContent = `✓ ${state.shakti.visited.size}/${S_TEMPLES.length} Visited`;
    if (sLiveBtn) {
      const sLiveCount = S_TEMPLES.filter((t) => t.liveDarshan.status === "LIVE_24X7" || t.liveDarshan.status === "SEASONAL").length;
      sLiveBtn.textContent = `● ${sLiveCount} Live Streams • ${S_TEMPLES.length} Guides`;
    }
    const gVisBtn = document.getElementById("ganapatiVisitedBtn");
    const gLiveBtn = document.getElementById("ganapatiLiveBtn");
    if (gVisBtn) gVisBtn.textContent = `✓ ${state.ganapati.visited.size}/${G_TEMPLES.length} Visited`;
    if (gLiveBtn) {
      const gLiveCount = G_TEMPLES.filter((t) => t.liveDarshan.status === "LIVE_24X7" || t.liveDarshan.status === "SEASONAL").length;
      gLiveBtn.textContent = `● ${gLiveCount} Live Streams • 8 Ashtavinayak`;
    }
  }

  // Render Explore
  function renderExplore() {
    const chipWrap = document.getElementById("regionChips");
    chipWrap.replaceChildren(
      ...REGIONS.map((r) =>
        el("button", {
          class: `chip${state.region === r ? " active" : ""}`,
          text: r,
          onclick: () => { state.region = r; renderExplore(); },
        })
      )
    );

    const q = state.search.trim().toLowerCase();
    const filtered = TEMPLES.filter((t) => {
      const okR = state.region === "All" || t.region === state.region;
      const okQ = !q || [t.name, t.city, t.state, t.tagline, t.subtitle].some((s) => s.toLowerCase().includes(q));
      return okR && okQ;
    });

    document.getElementById("exploreHeading").textContent =
      state.region === "All" ? "The Twelve Sacred Shrines" : `${state.region} India Shrines`;
    document.getElementById("templeCountLabel").textContent = `${filtered.length} shrine${filtered.length === 1 ? "" : "s"}`;
    document.getElementById("stotramVerse").textContent = DATA.stotramInvocation;

    const grid = document.getElementById("templeGrid");
    if (!filtered.length) {
      grid.replaceChildren(
        el("div", { class: "panel-card", style: "grid-column:1/-1; text-align:center; padding:48px 20px;" }, [
          el("h3", { text: "No matching shrines", style: "margin:0 0 8px; font-size:1.7rem;" }),
          el("p", { class: "muted", text: "Clear your search or choose 'All' regions to view all 12 Jyotirlingas." }),
        ])
      );
      return;
    }

    grid.replaceChildren(
      ...filtered.map((t) => {
        const isVis = state.visited.has(t.id);
        const isBm = state.bookmarked.has(t.id);
        const playingThis = state.audio.templeId === t.id && state.audio.playing;
        return el("article", { class: "temple-card", onclick: () => openModal(t.id) }, [
          el("div", { class: "card-media" }, [
            el("img", { src: t.heroImage, alt: `${t.name} Jyotirlinga temple in ${t.city}, ${t.state}`, loading: "lazy" }),
            el("div", { class: "card-media-scrim" }),
            el("div", { class: "card-top-badges" }, [
              el("span", { class: "seq-badge", text: String(t.order).padStart(2, "0") }),
              el("div", { style: "display:flex; gap:6px; align-items:center;" }, [
                (t.liveDarshan.status === "LIVE_24X7" || t.liveDarshan.status === "SEASONAL") && liveBadgeEl(t, true),
                el("button", {
                  type: "button",
                  class: `card-visit-btn${isVis ? " is-visited" : ""}`,
                  "aria-label": isVis ? `Mark ${t.name} as unvisited` : `Mark ${t.name} as visited`,
                  "aria-pressed": String(isVis),
                  title: isVis ? "Visited (click to undo)" : "Mark as visited",
                  text: "✓",
                  onclick: (e) => {
                    e.stopPropagation();
                    if (!requireLoginForTracking()) return;
                    if (state.visited.has(t.id)) { state.visited.delete(t.id); showToast(`Removed ${t.name} from visited`); }
                    else { state.visited.add(t.id); showToast(`Marked ${t.name} as visited ✓`); }
                    persist();
                    updateHeroStats();
                    renderExplore();
                  },
                }),
              ]),
            ]),
            el("div", { class: "card-title-overlay" }, [
              el("div", { class: "stotram-mini", text: t.stotramLine }),
              el("h3", { text: t.name }),
            ]),
          ]),
          el("div", { class: "card-body" }, [
            el("div", { class: "card-meta-row" }, [
              el("span", { text: `⌖ ${t.city}, ${t.state}` }),
              el("span", { class: "region-tag", text: t.region }),
            ]),
            el("p", { class: "card-tagline", text: t.tagline }),
            el("div", { class: "card-actions" }, [
              el("button", {
                class: "text-btn",
                text: playingThis ? "⏸ Playing guide..." : `♪ ${t.audioChapters.length} chapters • ${t.gallery.length} photos`,
                onclick: (e) => { e.stopPropagation(); playTempleChapter(t.id, 0); },
              }),
              el("button", {
                class: "text-btn",
                "aria-label": isBm ? "Remove bookmark" : "Bookmark shrine",
                text: isBm ? "★ Saved" : "☆ Save",
                onclick: (e) => {
                  e.stopPropagation();
                  if (!requireLoginForTracking()) return;
                  if (state.bookmarked.has(t.id)) state.bookmarked.delete(t.id);
                  else state.bookmarked.add(t.id);
                  persist();
                  renderExplore();
                  updateHeroStats();
                },
              }),
            ]),
          ]),
        ]);
      })
    );
  }

  // Render SVG India Map (official composite boundary + Andaman & Nicobar + Lakshadweep + state lines)
  function projectSvg(lat, lon) {
    const geo = window.INDIA_MAP_GEO;
    const b = geo ? geo.bounds : { minLon: 67.4, maxLon: 98.2, minLat: 5.6, maxLat: 37.6 };
    const w = 740, h = 740, pad = 24;
    const geoW = b.maxLon - b.minLon;
    const geoH = (b.maxLat - b.minLat) * 1.07;
    const scale = Math.min((w - pad * 2) / geoW, (h - pad * 2) / geoH);
    const ox = (w - geoW * scale) / 2;
    const oy = (h - geoH * scale) / 2;
    return [ox + (lon - b.minLon) * scale, oy + (b.maxLat - lat) * 1.07 * scale];
  }

  function svgEl(tag, attrs = {}, children = []) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    children.forEach((c) => node.appendChild(c));
    return node;
  }

  function renderBaseIndiaSvg(svg, cfg) {
    svg.replaceChildren();
    [10, 15, 20, 25, 30, 35].forEach((lat) => {
      const [x1, y1] = projectSvg(lat, 66);
      const [x2, y2] = projectSvg(lat, 99);
      svg.appendChild(svgEl("line", { x1, y1, x2, y2, class: "map-grid" }));
    });
    [70, 75, 80, 85, 90, 95].forEach((lon) => {
      const [x1, y1] = projectSvg(5, lon);
      const [x2, y2] = projectSvg(38, lon);
      svg.appendChild(svgEl("line", { x1, y1, x2, y2, class: "map-grid" }));
    });

    const ptsStr = (arr) => arr.map(([lat, lon]) => {
      const [x, y] = projectSvg(lat, lon);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");

    const geo = window.INDIA_MAP_GEO;
    if (geo) {
      (geo.sriLanka || []).forEach((ring) => {
        svg.appendChild(svgEl("polygon", { points: ptsStr(ring), class: "map-land", "fill-opacity": "0.78" }));
      });
      (geo.mainland || []).forEach((ring) => {
        svg.appendChild(svgEl("polygon", { points: ptsStr(ring), class: "map-land", stroke: "none" }));
      });
      (geo.stateLines || []).forEach((line) => {
        svg.appendChild(svgEl("polyline", { points: ptsStr(line), class: "map-state-line" }));
      });
      (geo.mainland || []).forEach((ring) => {
        svg.appendChild(svgEl("polygon", { points: ptsStr(ring), class: "map-land-border" }));
      });
      (geo.islands || []).forEach((isl) => {
        if (isl.length === 1) {
          const [cx, cy] = projectSvg(isl[0][0], isl[0][1]);
          svg.appendChild(svgEl("circle", { cx: cx.toFixed(1), cy: cy.toFixed(1), r: "1.9", class: "map-island-dot" }));
        } else {
          svg.appendChild(svgEl("polygon", { points: ptsStr(isl), class: "map-island" }));
        }
      });
      [
        { label: "Lakshadweep", lat: 9.25, lon: 71.1, anchor: "middle" },
        { label: "Andaman &", lat: 12.1, lon: 94.7, anchor: "middle" },
        { label: "Nicobar Islands", lat: 11.45, lon: 94.7, anchor: "middle" },
      ].forEach((lbl) => {
        const [x, y] = projectSvg(lbl.lat, lbl.lon);
        const node = svgEl("text", { x: x.toFixed(1), y: y.toFixed(1), "text-anchor": lbl.anchor, class: "map-region-label" });
        node.textContent = lbl.label;
        svg.appendChild(node);
      });
    } else {
      svg.appendChild(svgEl("polygon", { points: ptsStr(DATA.indiaOutline), class: "map-land" }));
      svg.appendChild(svgEl("polygon", { points: ptsStr(DATA.sriLankaOutline), class: "map-land", "fill-opacity": "0.8" }));
    }

    if (cfg.draftIds.length >= 2) {
      const routePts = cfg.draftIds
        .map((id) => cfg.byId[id])
        .filter(Boolean)
        .map((t) => projectSvg(t.lat, t.lon).join(","))
        .join(" ");
      svg.appendChild(svgEl("polyline", { points: routePts, class: "map-route-glow" }));
      svg.appendChild(svgEl("polyline", { points: routePts, class: "map-route-line" }));
    }

    const MAP_SHORT_LABELS = {
      kashi_vishwanath: "Kashi",
      mahakaleshwar: "Mahakal (Ujjain)",
      tirupati: "Tirupati",
      srirangam: "Srirangam",
      padmanabhaswamy: "Padmanabhaswamy",
      guruvayur: "Guruvayur",
      badrinath: "Badrinath",
      ayodhya: "Ayodhya",
      dwarkadhish: "Dwarka",
      vrindavan: "Vrindavan",
      jagannath: "Puri Jagannath",
      pandharpur: "Pandharpur",
      udupi: "Udupi",
      nathdwara: "Nathdwara",
      kanchipuram: "Kanchipuram",
      kumbakonam: "Kumbakonam",
      srivilliputtur: "Srivilliputtur",
      simhachalam: "Simhachalam",
      ahobilam: "Ahobilam",
      yadadri: "Yadadri",
      bhadrachalam: "Bhadrachalam",
      belur: "Belur",
      melukote: "Melukote",
      aranmula: "Aranmula",
      dakor: "Dakor",
      orchha: "Orchha",
      gaya_vishnupad: "Gaya",
      hayagriva_hajo: "Hajo",
      kamakhya: "Kamakhya",
      vaishnodevi: "Vaishno Devi",
      kalighat: "Kalighat",
      dakshineswar: "Dakshineswar",
      tarapith: "Tarapith",
      vimala: "Vimala (Puri)",
      taratarini: "Taratarini",
      vishalakshi: "Vishalakshi",
      vindhyavasini: "Vindhyavasini",
      jwalamukhi: "Jwalamukhi",
      chintpurni: "Chintpurni",
      nainadevi: "Naina Devi",
      kangrabrajeshwari: "Kangra",
      ambaji: "Ambaji",
      pavagadh: "Pavagadh",
      kolhapur: "Kolhapur",
      tuljapur: "Tuljapur",
      saptashrungi: "Saptashrungi",
      mahur: "Mahur",
      harsiddhi: "Harsiddhi",
      maihar: "Maihar",
      meenakshi: "Meenakshi",
      kamakshi: "Kamakshi",
      chamundeshwari: "Chamundeshwari",
      kanyakumari: "Kanyakumari",
      morgaon: "Morgaon",
      siddhatek: "Siddhatek",
      pali: "Pali",
      mahad: "Mahad",
      theur: "Theur",
      lenyadri: "Lenyadri",
      ozar: "Ozar",
      ranjangaon: "Ranjangaon",
      siddhivinayak_mumbai: "Mumbai",
      dagdusheth: "Pune",
      ganpatipule: "Ganpatipule",
      titwala: "Titwala",
      chintaman_ujjain: "Ujjain",
      khajrana: "Indore",
      ranthambore: "Ranthambore",
      moti_dungri: "Jaipur",
      kanipakam: "Kanipakam",
      pillayarpatti: "Pillayarpatti",
      ucchi_pillayar: "Trichy",
      manakula: "Puducherry",
      idagunji: "Idagunji",
      dodda_ganapathi: "Bengaluru",
      kurudumale: "Kurudumale",
      madhur: "Madhur",
      ganesh_tok: "Gangtok",
    };

    const boxOverlapArea = (a, b) => {
      const ix = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1));
      const iy = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
      return ix * iy;
    };

    // Project pins first and reserve bounding boxes for dots & region labels
    const pinItems = cfg.temples.map((t) => {
      const [x, y] = projectSvg(t.lat, t.lon);
      const isSel = t.id === cfg.selectedMapId;
      const inRoute = cfg.draftIds.includes(t.id);
      const isVis = cfg.visited.has(t.id);
      const dimmed = cfg.mapRegion !== "All" && t.region !== cfg.mapRegion && !isSel && !inRoute;
      return { t, x, y, isSel, inRoute, isVis, dimmed, label: MAP_SHORT_LABELS[t.id] || t.name };
    });

    const obstacles = pinItems.map((p) => ({
      x1: p.x - 10,
      y1: p.y - 10,
      x2: p.x + 10,
      y2: p.y + 10,
      isDot: true,
    }));
    [
      { lat: 9.25, lon: 71.1, w: 68 },
      { lat: 11.75, lon: 94.7, w: 92 },
    ].forEach((rl) => {
      const [rx, ry] = projectSvg(rl.lat, rl.lon);
      obstacles.push({ x1: rx - rl.w / 2, y1: ry - 12, x2: rx + rl.w / 2, y2: ry + 12 });
    });

    // Place densest pins first (selected pin highest priority) for zero-overlap decluttered map labels
    const densityScore = new Map();
    pinItems.forEach((p) => {
      let score = p.isSel ? 9999 : 0;
      pinItems.forEach((q) => {
        if (p === q) return;
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 75) score += 75 - d;
      });
      densityScore.set(p.t.id, score);
    });
    const placementOrder = [...pinItems].sort((a, b) => densityScore.get(b.t.id) - densityScore.get(a.t.id));
    const placedLabels = new Map();
    const radii = [14, 24, 38, 54, 72, 92, 114, 138];
    const angles = [
      0, Math.PI, -Math.PI / 4, Math.PI / 4, -3 * Math.PI / 4, 3 * Math.PI / 4,
      -Math.PI / 2, Math.PI / 2,
      -Math.PI / 6, Math.PI / 6, -5 * Math.PI / 6, 5 * Math.PI / 6,
      -Math.PI / 3, Math.PI / 3, -2 * Math.PI / 3, 2 * Math.PI / 3,
      -Math.PI / 12, Math.PI / 12, -11 * Math.PI / 12, 11 * Math.PI / 12,
    ];

    placementOrder.forEach((p) => {
      const textW = p.label.length * (p.isSel ? 6.4 : 6.0) + 6;
      const textH = 12;
      const [pdx] = p.t.labelOffset || [12, 4];
      const prefDir = pdx < 0 ? -1 : 1;
      let best = null;

      for (const r of radii) {
        for (const a of angles) {
          const ax = Math.cos(a);
          const ay = Math.sin(a);
          const lx = p.x + ax * r;
          const ly = p.y + ay * r;
          const anchor = ax < -0.25 ? "end" : ax > 0.25 ? "start" : "middle";
          const bx1 = anchor === "start" ? lx : anchor === "end" ? lx - textW : lx - textW / 2;
          const bx2 = bx1 + textW;
          const by1 = ly - textH + 2;
          const by2 = ly + 2;
          if (bx1 < 10 || bx2 > 730 || by1 < 12 || by2 > 728) continue;

          const box = { x1: bx1 - 2, y1: by1 - 1, x2: bx2 + 2, y2: by2 + 1 };
          let overlap = 0;
          for (const o of obstacles) {
            const oa = boxOverlapArea(box, o);
            if (oa > 0) overlap += oa * (o.isDot ? 6 : 12);
          }
          const prefBonus = (ax * prefDir > 0.3 ? -6 : 0) + (Math.abs(ay) < 0.3 ? -4 : 0);
          const totalScore = overlap * 10 + r * 0.9 + prefBonus;
          if (!best || totalScore < best.totalScore) {
            best = { lx, ly, anchor, dist: r, ax, ay, box, totalScore };
          }
        }
        if (best && best.totalScore < r * 0.95 && r >= 14) break;
      }

      if (!best) {
        const lx = Math.max(14, Math.min(726 - textW, p.x + 12));
        const ly = Math.max(18, Math.min(724, p.y + 4));
        best = { lx, ly, anchor: "start", dist: 14, ax: 1, ay: 0, box: { x1: lx, y1: ly - 10, x2: lx + textW, y2: ly + 2 } };
      }
      obstacles.push(best.box);
      placedLabels.set(p.t.id, best);
    });

    // Draw subtle leader lines underneath dots & labels when offset
    const leaderLayer = svgEl("g", { class: "map-leaders" });
    pinItems.forEach((p) => {
      const pos = placedLabels.get(p.t.id);
      if (pos && pos.dist >= 22 && !p.dimmed) {
        leaderLayer.appendChild(
          svgEl("line", {
            x1: (p.x + pos.ax * 9).toFixed(1),
            y1: (p.y + pos.ay * 9).toFixed(1),
            x2: (pos.lx - pos.ax * 2.5).toFixed(1),
            y2: (pos.ly - 3).toFixed(1),
            class: "map-leader-line",
          })
        );
      }
    });
    svg.appendChild(leaderLayer);

    // Draw clean pins (zero numbering inside pins)
    const pinLayer = svgEl("g", { class: "map-pins" });
    const labelLayer = svgEl("g", { class: "map-labels" });
    const orderedDraw = [...pinItems].sort((a, b) => (a.isSel ? 1 : b.isSel ? -1 : 0));

    orderedDraw.forEach((p) => {
      const { t, x, y, isSel, inRoute, isVis, dimmed } = p;
      const color = isSel ? "var(--primary)" : inRoute ? "var(--secondary)" : isVis ? "var(--live)" : "var(--gold)";
      const r = isSel ? 9.5 : inRoute ? 8 : 6.8;

      const g = svgEl("g", { class: `map-pin${isSel ? " map-pin-selected" : ""}`, opacity: dimmed ? "0.26" : "1" });
      g.addEventListener("click", () => cfg.onSelect(t.id));
      const tip = svgEl("title");
      tip.textContent = `${t.name} — ${t.city}, ${t.state}`;
      g.appendChild(tip);
      if (isSel) g.appendChild(svgEl("circle", { cx: x, cy: y, r: 10, fill: "var(--primary)", class: "pulse" }));
      g.appendChild(svgEl("circle", { cx: x, cy: y, r: r + 2.2, fill: "#fff" }));
      g.appendChild(svgEl("circle", { cx: x, cy: y, r, fill: color }));
      pinLayer.appendChild(g);

      const pos = placedLabels.get(t.id);
      if (pos) {
        const lg = svgEl("g", { class: "map-pin", opacity: dimmed ? "0.24" : "1" });
        lg.addEventListener("click", () => cfg.onSelect(t.id));
        const lbl = svgEl(
          "text",
          {
            x: pos.lx.toFixed(1),
            y: pos.ly.toFixed(1),
            "text-anchor": pos.anchor,
            style: isSel ? "fill:var(--primary); font-size:11.2px;" : "",
          },
          [document.createTextNode(p.label)]
        );
        lg.appendChild(lbl);
        labelLayer.appendChild(lg);
      }
    });
    svg.appendChild(pinLayer);
    svg.appendChild(labelLayer);
  }

  function renderMapSidePanel(panel, sel, secState, byId) {
    const inRoute = secState.draftIds.includes(sel.id);
    const totalKm = totalRouteKm(secState.draftIds, byId);
    panel.replaceChildren(
      el("img", { src: sel.heroImage, alt: sel.name, style: "width:100%; height:170px; object-fit:cover; border-radius:14px; margin-bottom:14px;" }),
      el("div", { style: "display:flex; justify-content:space-between; align-items:center; gap:8px;" }, [
        el("span", { class: "seq-badge light", text: `${sel.region} India` }),
        liveBadgeEl(sel),
      ]),
      el("h3", { style: "margin:10px 0 2px; font-size:1.85rem;", text: sel.name }),
      el("div", { class: "muted", style: "font-size:0.9rem; margin-bottom:8px;", text: `${sel.city}, ${sel.state} • ${sel.region} India` }),
      el("p", { style: "margin:0 0 12px; font-size:0.92rem;", text: sel.tagline }),
      el("div", { class: "info-card", style: "margin-bottom:10px; background:var(--surface);" }, [
        el("div", { class: "section-eyebrow", text: "Active Route Summary" }),
        el("div", { style: "font-weight:700;", text: secState.draftTitle }),
        el("div", { class: "muted", style: "font-size:0.86rem;", text: secState.draftIds.length >= 2 ? `${secState.draftIds.length} stops • ~${totalKm} km • ${formatHours(totalKm)} driving` : `${secState.draftIds.length} stop selected` }),
      ]),
      el("div", { class: "btn-row" }, [
        el("button", { class: "btn btn-primary", style: "flex:1;", text: "Open Full Guide", onclick: () => openModal(sel.id) }),
        el("button", {
          class: "btn btn-secondary",
          style: "flex:1;",
          text: inRoute ? "✓ In Route" : "+ Add to Route",
          onclick: () => toggleInDraft(sel.id),
        }),
      ]),
      el("div", { class: "btn-row" }, [
        el("a", {
          class: "btn btn-outline btn-block",
          href: safeUrl(secState.draftIds.length >= 2 && inRoute ? googleMapsRouteUrl(secState.draftIds, byId) : `https://www.google.com/maps/search/?api=1&query=${sel.lat},${sel.lon}`),
          target: "_blank",
          rel: "noopener noreferrer",
          text: secState.draftIds.length >= 2 && inRoute ? "Open Multi-Stop Route in Google Maps ↗" : "Navigate to Temple in Google Maps ↗",
        }),
      ])
    );
  }

  function renderMap() {
    document.getElementById("mapRegionChips").replaceChildren(
      ...REGIONS.map((r) =>
        el("button", {
          class: `chip${state.mapRegion === r ? " active" : ""}`,
          text: r,
          onclick: () => { state.mapRegion = r; renderMap(); },
        })
      )
    );
    document.getElementById("mapPresetChips").replaceChildren(
      ...DATA.presets.map((p) =>
        el("button", {
          class: "chip",
          text: `${p.title} (${p.templeIds.length})`,
          onclick: () => {
            state.draftTitle = p.title;
            state.draftIds = [...p.templeIds];
            state.selectedMapId = p.templeIds[0];
            persist();
            showToast(`Loaded ${p.title}`);
            renderMap();
          },
        })
      )
    );

    renderBaseIndiaSvg(document.getElementById("indiaMapSvg"), {
      temples: TEMPLES,
      byId: BY_ID,
      draftIds: state.draftIds,
      visited: state.visited,
      selectedMapId: state.selectedMapId,
      mapRegion: state.mapRegion,
      onSelect: (id) => { state.selectedMapId = id; renderMap(); },
    });

    const sel = BY_ID[state.selectedMapId] || TEMPLES[0];
    renderMapSidePanel(document.getElementById("mapSelectedPanel"), sel, state, BY_ID);
  }

  function toggleInDraft(templeId) {
    if (!requireLoginForTracking()) return;
    const t = findTemple(templeId);
    if (!t) return;
    const { key, sec } = sectionForId(templeId);
    if (sec.draftIds.includes(templeId)) {
      sec.draftIds = sec.draftIds.filter((id) => id !== templeId);
      showToast(`Removed ${t.name} from route`);
    } else {
      sec.draftIds.push(templeId);
      showToast(`Added ${t.name} to route`);
    }
    persist();
    if (state.view === "map") renderMap();
    if (state.view === "yatra") renderPlanner();
    if (state.view === "vishnu-map") renderVishnuMap();
    if (state.view === "vishnu-yatra") renderVishnuPlanner();
    if (state.view === "shakti-map") renderShaktiMap();
    if (state.view === "shakti-yatra") renderShaktiPlanner();
    if (state.view === "ganapati-map") renderGanapatiMap();
    if (state.view === "ganapati-yatra") renderGanapatiPlanner();
    if (state.view === "ganapati-ashtavinayak") renderAshtavinayak();
    if (state.modalTempleId === templeId && key) {
      document.getElementById("modalTripBtn").textContent = sec.draftIds.includes(templeId) ? "✓ In Road Trip" : "+ Add to Road Trip";
    }
  }

  // Render Live & Audio Hub
  function renderLiveAudio() {
    document.getElementById("segLiveBtn").classList.toggle("active", state.liveSubTab === "live");
    document.getElementById("segAudioBtn").classList.toggle("active", state.liveSubTab === "audio");
    document.getElementById("hubSpeedBtn").textContent = `Speed: ${state.audio.rate}×`;
    syncLangSwitchers();

    const grid = document.getElementById("liveAudioGrid");
    if (state.liveSubTab === "live") {
      const rank = { LIVE_24X7: 0, SEASONAL: 1, FESTIVAL_ONLY: 2, UNAVAILABLE: 3 };
      const sorted = [...TEMPLES].sort((a, b) => rank[a.liveDarshan.status] - rank[b.liveDarshan.status]);
      grid.replaceChildren(
        ...sorted.map((t) =>
          el("div", { class: "list-card" }, [
            el("div", { class: "list-card-head" }, [
              el("img", { src: t.heroImage, alt: t.name, class: "thumb-sm" }),
              el("div", { style: "flex:1; min-width:0;" }, [
                el("div", { style: "display:flex; gap:6px; align-items:center; flex-wrap:wrap;" }, [
                  el("span", { class: "seq-badge light", text: String(t.order).padStart(2, "0") }),
                  liveBadgeEl(t),
                ]),
                el("h3", { style: "margin:4px 0 0; font-size:1.45rem;", text: t.name }),
                el("div", { class: "muted", style: "font-size:0.82rem;", text: `${t.city}, ${t.state}` }),
              ]),
            ]),
            el("div", { style: "font-size:0.88rem; font-weight:600;", text: t.liveDarshan.timingNote }),
            el("div", { class: "muted", style: "font-size:0.84rem;", text: t.liveDarshan.channelNote }),
            el("div", { class: "btn-row", style: "margin-top:4px;" }, [
              t.liveDarshan.streamUrl
                ? el("a", {
                    class: "btn btn-primary",
                    style: "flex:1;",
                    href: safeUrl(t.liveDarshan.streamUrl),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    text: t.liveDarshan.status === "LIVE_24X7" ? "Watch Official Live ↗" : "Official Portal ↗",
                  })
                : el("span", { class: "muted", style: "font-size:0.83rem;", text: "No continuous official webcam stream" }),
              el("button", { class: "btn btn-outline", text: "Details", onclick: () => openModal(t.id) }),
            ]),
          ])
        )
      );
    } else {
      const isDev = state.audio.lang === "hi" || state.audio.lang === "mr";
      grid.replaceChildren(
        ...TEMPLES.map((t) => {
          const isActive = state.audio.templeId === t.id;
          const isPlaying = isActive && state.audio.playing;
          const ch = t.audioChapters[isActive ? state.audio.chapterIdx : 0];
          const loc = chapterText(ch);
          return el("div", { class: "list-card", style: isActive ? "border-color:var(--primary);" : "" }, [
            el("div", { class: "list-card-head" }, [
              el("button", {
                class: "icon-btn",
                style: `width:48px; height:48px; flex-shrink:0; background:${isPlaying ? "var(--primary)" : "var(--secondary-soft)"}; color:${isPlaying ? "var(--primary-on)" : "var(--secondary-on)"};`,
                text: isPlaying ? "⏸" : "▶",
                "aria-label": isPlaying ? `Pause ${t.name}` : `Play ${t.name}`,
                onclick: () => playTempleChapter(t.id, isActive ? state.audio.chapterIdx : 0),
              }),
              el("div", { style: "flex:1; min-width:0;" }, [
                el("h3", { style: "margin:0; font-size:1.4rem;", text: `${String(t.order).padStart(2, "0")} • ${t.name}` }),
                el("div", {
                  class: `muted${isDev ? " chapter-devanagari" : ""}`,
                  style: "font-size:0.84rem;",
                  text: isActive ? `Ch. ${ch.number}: ${loc.title}` : `${t.audioChapters.length} chapters • ${AUDIO_LANGS[state.audio.lang].short} • ${t.city}`,
                }),
              ]),
              el("button", { class: "text-btn", text: "Chapters →", onclick: () => openModal(t.id, "media") }),
            ]),
          ]);
        })
      );
    }
  }

  // Render Yatra Planner
  function renderPlanner() {
    if (window.ADHYATMA_YATRA_PLANNER) window.ADHYATMA_YATRA_PLANNER.renderScope("mahadev", "mpHostMahadev");
    const pct = Math.round((state.visited.size / 12) * 100);
    document.getElementById("progressTitle").textContent = `${state.visited.size} of 12 Jyotirlingas Visited`;
    document.getElementById("progressSub").textContent = `${state.bookmarked.size} bookmarked for future yatras`;
    document.getElementById("progressPct").textContent = `${pct}%`;
    document.getElementById("progressBar").style.width = `${pct}%`;
    document.getElementById("tripTitleInput").value = state.draftTitle;

    const totalKm = totalRouteKm(state.draftIds);
    document.getElementById("draftTripSummary").textContent =
      state.draftIds.length >= 2
        ? `${state.draftIds.length} stops • Est. ~${totalKm} km • ${formatHours(totalKm)} driving`
        : state.draftIds.length === 1
          ? "1 stop selected — add another temple to compute driving distance."
          : "No stops yet — load a curated circuit below or add from Explore / Map.";

    const stopsWrap = document.getElementById("draftStopsList");
    stopsWrap.replaceChildren();
    state.draftIds.forEach((id, idx) => {
      const t = BY_ID[id];
      if (!t) return;
      stopsWrap.appendChild(
        el("div", { class: "stop-row" }, [
          el("span", { class: "stop-num", text: String(idx + 1) }),
          el("div", { style: "flex:1; min-width:0; cursor:pointer;", onclick: () => openModal(t.id) }, [
            el("div", { style: "font-weight:700;", text: t.name }),
            el("div", { class: "muted", style: "font-size:0.82rem;", text: `${t.city}, ${t.state}` }),
          ]),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "↑", disabled: idx === 0, onclick: () => moveStop(idx, -1), "aria-label": "Move up" }),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "↓", disabled: idx === state.draftIds.length - 1, onclick: () => moveStop(idx, 1), "aria-label": "Move down" }),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "✕", onclick: () => toggleInDraft(t.id), "aria-label": "Remove stop" }),
        ])
      );
      if (idx < state.draftIds.length - 1) {
        const next = BY_ID[state.draftIds[idx + 1]];
        if (next) {
          const leg = roadKm(t, next);
          stopsWrap.appendChild(el("div", { class: "leg-indicator", text: `↓ ~${leg} km • ${formatHours(leg)} estimate` }));
        }
      }
    });

    document.getElementById("presetsList").replaceChildren(
      ...DATA.presets.map((p) =>
        el("div", { class: "portal-link", style: "cursor:pointer;", onclick: () => {
          if (!requireLoginForTracking()) return;
          state.draftTitle = p.title;
          state.draftIds = [...p.templeIds];
          persist();
          showToast(`Loaded ${p.title}`);
          renderPlanner();
        } }, [
          el("div", {}, [
            el("div", { class: "section-eyebrow", text: p.durationLabel }),
            el("div", { style: "font-weight:700;", text: p.title }),
            el("div", { class: "muted", style: "font-size:0.83rem;", text: p.subtitle }),
          ]),
          el("span", { style: "color:var(--primary); font-weight:700;", text: "Load →" }),
        ])
      )
    );

    const savedWrap = document.getElementById("savedTripsList");
    if (!state.savedTrips.length) {
      savedWrap.replaceChildren(el("p", { class: "muted", style: "margin:0; font-size:0.9rem;", text: "Save your custom route above to keep it in your browser." }));
    } else {
      savedWrap.replaceChildren(
        ...state.savedTrips.map((trip) =>
          el("div", { class: "portal-link" }, [
            el("div", { style: "flex:1; cursor:pointer;", onclick: () => {
              state.draftTitle = trip.title;
              state.draftIds = [...trip.stopIds];
              persist();
              showToast(`Loaded '${trip.title}'`);
              renderPlanner();
            } }, [
              el("div", { style: "font-weight:700;", text: trip.title }),
              el("div", { class: "muted", style: "font-size:0.82rem;", text: `${trip.stopIds.length} stops • ~${totalRouteKm(trip.stopIds)} km` }),
            ]),
            el("button", { class: "text-btn", style: "color:var(--danger);", text: "Delete", onclick: () => {
              state.savedTrips = state.savedTrips.filter((s) => s.id !== trip.id);
              persist();
              renderPlanner();
            } }),
          ])
        )
      );
    }

    document.getElementById("checklistContainer").replaceChildren(
      ...TEMPLES.map((t) => {
        const isVis = state.visited.has(t.id);
        return el("div", {
          class: `checklist-row${isVis ? " visited" : ""}`,
          onclick: () => {
            if (!requireLoginForTracking()) return;
            if (state.visited.has(t.id)) state.visited.delete(t.id);
            else state.visited.add(t.id);
            persist();
            updateHeroStats();
            renderPlanner();
          },
        }, [
          el("span", { style: `font-weight:700; color:${isVis ? "var(--live)" : "var(--text-muted)"}; font-size:1.1rem;`, text: isVis ? "✓" : "○" }),
          el("span", { class: "seq-badge light", text: String(t.order).padStart(2, "0") }),
          el("div", { style: "flex:1;" }, [
            el("div", { style: "font-weight:600; font-size:0.92rem;", text: t.name }),
            el("div", { class: "muted", style: "font-size:0.78rem;", text: `${t.city}, ${t.state}` }),
          ]),
          state.bookmarked.has(t.id) && el("span", { style: "color:var(--primary);", text: "★" }),
        ]);
      })
    );
  }

  function moveStop(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= state.draftIds.length) return;
    const copy = [...state.draftIds];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    state.draftIds = copy;
    persist();
    renderPlanner();
  }

  // Detail Modal (Unified for Mahadev, Mahavishnu, Shakti & Ganapati shrines)
  function openModal(templeId, tab = "overview") {
    const t = findTemple(templeId);
    if (!t) return;
    const { sec } = sectionForId(templeId);
    state.modalTempleId = templeId;
    state.modalTab = tab;

    document.getElementById("modalHeroImg").src = t.heroImage;
    document.getElementById("modalHeroImg").alt = t.name;
    document.getElementById("modalHeroImg").onclick = () => openLightbox(t.gallery, 0);
    document.getElementById("modalBadges").replaceChildren(
      el("span", { class: "seq-badge", style: "background:#f4a843; color:#2b1600;", text: String(t.order).padStart(2, "0") }),
      liveBadgeEl(t, true)
    );
    document.getElementById("modalStotram").textContent = t.stotramLine;
    document.getElementById("modalTempleTitle").textContent = t.name;
    document.getElementById("modalSubtitle").textContent = `${t.city}, ${t.state} • ${t.architectureStyle}`;
    document.getElementById("modalMapsLink").href = safeUrl(`https://www.google.com/maps/search/?api=1&query=${t.lat},${t.lon}`);
    document.getElementById("modalTripBtn").textContent = sec.draftIds.includes(t.id) ? "✓ In Road Trip" : "+ Add to Road Trip";
    document.getElementById("modalVisitedBtn").style.background = sec.visited.has(t.id) ? "var(--live)" : "";
    document.getElementById("modalBookmarkBtn").textContent = sec.bookmarked.has(t.id) ? "★" : "☆";

    document.getElementById("detailModal").classList.add("open");
    renderModalTab();
  }
  function closeModal() {
    document.getElementById("detailModal").classList.remove("open");
    state.modalTempleId = null;
  }

  function renderModalTab() {
    const t = findTemple(state.modalTempleId);
    if (!t) return;
    const { key, sec } = sectionForId(t.id);
    const isV = key === "vishnu" || key === "shakti" || key === "ganapati";
    document.querySelectorAll("#modalTabs .chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.dtab === state.modalTab);
    });
    const host = document.getElementById("modalTabContent");

    if (state.modalTab === "overview") {
      const noteInput = el("textarea", {
        class: "search-input",
        rows: 3,
        style: "width:100%; resize:vertical;",
        placeholder: "Save queue gates, timings, or personal reflections...",
      });
      noteInput.value = sec.notes[t.id] || "";
      host.replaceChildren(
        el("div", { class: "info-card" }, [
          el("h4", { text: "Sacred Significance" }),
          el("p", { style: "color:var(--primary); font-weight:600; margin:0 0 8px;", text: t.presidingDeityNote }),
          el("p", { style: "margin:0;", text: t.historySummary }),
        ]),
        el("div", { class: "info-card" }, [
          el("h4", { text: "Puranic & Historical Tradition" }),
          el("p", { style: "margin:0;", text: t.legendStory }),
        ]),
        el("div", { class: "info-card" }, [
          el("h4", { text: "Historical Highlights" }),
          el("ul", { style: "margin:0; padding-left:20px;" }, t.historicalHighlights.map((h) => el("li", { text: h, style: "margin-bottom:6px;" }))),
        ]),
        el("div", { class: "info-card" }, [
          el("h4", { text: "Personal Yatra Notes" }),
          noteInput,
          el("div", { class: "btn-row" }, [
            el("button", { class: "btn btn-secondary", text: "Save Note", onclick: () => {
              sec.notes[t.id] = noteInput.value.trim();
              persist();
              showToast("Note saved locally in browser");
            } }),
          ]),
        ])
      );
    } else if (state.modalTab === "travel") {
      const g = t.travelGuide;
      const b = t.bhaktanivas;
      host.replaceChildren(
        el("div", { class: "info-card" }, [
          el("h4", { text: "How to Reach" }),
          el("p", { style: "margin:0 0 6px;" }, [el("strong", { text: "Airport: " }), g.nearestAirport]),
          el("p", { style: "margin:0 0 6px;" }, [el("strong", { text: "Railway: " }), g.nearestRailway]),
          el("p", { style: "margin:0;" }, [el("strong", { text: "Road: " }), g.roadAccess]),
        ]),
        el("div", { class: "info-card" }, [
          el("h4", { text: "Timings, Aarti & Dress Code" }),
          el("p", { style: "margin:0 0 6px;" }, [el("strong", { text: "Best Season: " }), g.bestSeason]),
          el("p", { style: "margin:0 0 6px;" }, [el("strong", { text: "Darshan Hours: " }), g.darshanTimings]),
          el("p", { style: "margin:0 0 6px;" }, [el("strong", { text: "Aarti Schedule: " }), g.aartiSchedule]),
          el("p", { style: "margin:0 0 6px;" }, [el("strong", { text: "Dress Code: " }), g.dressCode]),
          el("p", { style: "margin:0;" }, [el("strong", { text: "Recommended Stay: " }), g.recommendedStayDays]),
        ]),
        el("div", { class: "info-card" }, [
          el("h4", { text: "Bhaktanivas & Official Stays" }),
          el("p", { style: "margin:0 0 8px;", text: b.summary }),
          el("ul", { style: "margin:0 0 8px; padding-left:20px;" }, b.properties.map((p) => el("li", { text: p }))),
          el("p", { style: "margin:0 0 4px;" }, [el("strong", { text: "Approx. Tariff: " }), b.approxTariff]),
          el("p", { class: "muted", style: "margin:0; font-size:0.86rem;", text: b.checkInTips }),
          b.bookingPortalUrl && el("div", { class: "btn-row" }, [
            el("a", { class: "btn btn-primary", href: safeUrl(b.bookingPortalUrl), target: "_blank", rel: "noopener noreferrer", text: `${b.bookingLabel} ↗` }),
          ]),
        ]),
        el("div", { class: "info-card" }, [
          el("h4", { text: "Nearby Places & Pilgrim Tips" }),
          el("div", { class: "chip-row", style: "margin-bottom:10px;" }, g.nearbyPlaces.map((p) => el("span", { class: "region-tag", text: p }))),
          el("ul", { style: "margin:0; padding-left:20px;" }, g.pilgrimTips.map((tip) => el("li", { text: tip, style: "margin-bottom:5px;" }))),
        ])
      );
    } else if (state.modalTab === "booking") {
      host.replaceChildren(
        el("div", { class: "info-card" }, [
          el("h4", { text: "Live Darshan Stream" }),
          el("div", { style: "display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px;" }, [
            liveBadgeEl(t),
            el("span", { class: "muted", style: "font-size:0.88rem;", text: t.liveDarshan.timingNote }),
          ]),
          el("p", { style: "margin:0;", text: t.liveDarshan.channelNote }),
          t.liveDarshan.streamUrl && el("div", { class: "btn-row" }, [
            el("a", { class: "btn btn-primary", href: safeUrl(t.liveDarshan.streamUrl), target: "_blank", rel: "noopener noreferrer", text: isV ? "Open Official Live / Portal ↗" : "Watch Official Live Darshan ↗" }),
          ]),
        ]),
        el("div", { class: "info-card" }, [
          el("h4", { text: isV ? "Darshan Pass & Seva Booking" : "Abhishek & Seva Booking" }),
          el("span", { class: "region-tag", text: t.abhishekAvailabilityLabel }),
          el("ul", { style: "margin:10px 0 0; padding-left:20px;" }, t.abhishekRituals.map((r) => el("li", { text: r }))),
          el("div", { class: "notice-box", text: `⚠ ${t.abhishekNotice}` }),
          t.abhishekBookingUrl && el("div", { class: "btn-row" }, [
            el("a", { class: "btn btn-primary", href: safeUrl(t.abhishekBookingUrl), target: "_blank", rel: "noopener noreferrer", text: isV ? "Open Official Seva Portal ↗" : "Open Abhishek Booking Portal ↗" }),
          ]),
        ]),
        el("div", { class: "info-card" }, [
          el("h4", { text: "Verified Portals" }),
          ...t.extraPortals.map((p) =>
            el("a", { class: "portal-link", href: safeUrl(p.url), target: "_blank", rel: "noopener noreferrer" }, [
              el("div", {}, [
                el("div", { style: "font-weight:700;", text: p.label }),
                el("div", { class: "muted", style: "font-size:0.83rem;", text: p.description }),
              ]),
              el("span", { style: "color:var(--primary); font-weight:700;", text: "Open ↗" }),
            ])
          ),
        ])
      );
    } else {
      host.replaceChildren(
        el("div", { class: "info-card" }, [
          el("h4", { text: "Photo Gallery" }),
          el("div", { class: "gallery-strip" }, t.gallery.map((g, idx) =>
            el("div", { class: "gallery-item", onclick: () => openLightbox(t.gallery, idx) }, [
              el("img", { src: g.src, alt: g.caption }),
              el("span", { text: `${g.tag} • ${g.title}` }),
            ])
          )),
          el("p", {
            class: "muted",
            style: "margin:10px 0 0; font-size:0.78rem;",
            text: "Real temple photographs sourced from Wikimedia Commons. Click any photo to inspect full size and photographer license credit.",
          }),
        ]),
        el("div", { class: "info-card" }, [
          el("div", { style: "display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;" }, [
            el("div", {}, [
              el("h4", { style: "margin:0;", text: "Narrated Audio Guide" }),
              el("div", { class: "muted", style: "font-size:0.78rem; margin-top:2px;", text: AUDIO_LANGS[state.audio.lang].voiceNote }),
            ]),
            el("div", { class: "audio-controls-row" }, [
              el("div", { class: "lang-switcher", role: "group", "aria-label": "Chapter language" }, [
                ...["en", "hi", "mr"].map((code) =>
                  el("button", {
                    class: `lang-pill${state.audio.lang === code ? " active" : ""}`,
                    "data-lang": code,
                    text: AUDIO_LANGS[code].label,
                    onclick: () => setAudioLang(code),
                  })
                ),
              ]),
              el("button", { class: "btn btn-outline", text: `Speed: ${state.audio.rate}×`, onclick: cycleSpeed }),
            ]),
          ]),
          ...t.audioChapters.map((ch, idx) => {
            const active = state.audio.templeId === t.id && state.audio.chapterIdx === idx;
            const playing = active && state.audio.playing;
            const loc = chapterText(ch);
            const isDev = state.audio.lang === "hi" || state.audio.lang === "mr";
            return el("div", { class: `chapter-card${active ? " active" : ""}` }, [
              el("div", { style: "display:flex; align-items:center; gap:12px; margin-bottom:6px;" }, [
                el("button", {
                  class: "icon-btn",
                  style: `background:${playing ? "var(--primary)" : "var(--surface-elevated)"}; color:${playing ? "var(--primary-on)" : "var(--primary)"}; flex-shrink:0;`,
                  text: playing ? "⏸" : "▶",
                  "aria-label": playing ? `Pause ${loc.title}` : `Play ${loc.title}`,
                  onclick: () => playTempleChapter(t.id, idx),
                }),
                el("div", {}, [
                  el("div", { class: "section-eyebrow", text: `Chapter ${ch.number} • ${ch.duration} • ${AUDIO_LANGS[state.audio.lang].short}` }),
                  el("div", { class: isDev ? "chapter-devanagari" : "", style: "font-weight:700;", text: loc.title }),
                ]),
              ]),
              el("p", {
                class: `muted${isDev ? " chapter-devanagari" : ""}`,
                style: "margin:0; font-size:0.9rem; line-height:1.65;",
                text: loc.script,
              }),
            ]);
          }),
        ])
      );
    }
  }

  // Lightbox
  function openLightbox(photos, idx) {
    state.lightboxPhotos = photos;
    state.lightboxIndex = idx;
    updateLightbox();
    document.getElementById("lightbox").classList.add("open");
  }
  function updateLightbox() {
    const p = state.lightboxPhotos[state.lightboxIndex];
    if (!p) return;
    document.getElementById("lightboxImg").src = p.src;
    document.getElementById("lightboxImg").alt = p.caption;
    document.getElementById("lightboxTag").textContent = `${p.tag} • ${state.lightboxIndex + 1}/${state.lightboxPhotos.length}`;
    document.getElementById("lightboxTitle").textContent = p.title;
    document.getElementById("lightboxDesc").textContent = p.caption;
    const creditHost = document.getElementById("lightboxCredit");
    if (creditHost) {
      if (p.credit || p.license) {
        const label = `Photo: ${p.credit || "Wikimedia Commons contributor"} • ${p.license || "CC BY-SA"}`;
        if (p.sourceUrl) {
          creditHost.replaceChildren(
            el("span", { text: `${label} — ` }),
            el("a", {
              href: safeUrl(p.sourceUrl),
              target: "_blank",
              rel: "noopener noreferrer",
              style: "color:#ffd89e; text-decoration:underline;",
              text: "Wikimedia Commons ↗",
            })
          );
        } else {
          creditHost.textContent = label;
        }
      } else {
        creditHost.textContent = "";
      }
    }
  }

  // Rudrabhishek 3D Guide View (Ekadasha, Laghu, Maha & Ati Rudra)
  let rudraRendered = false;
  function attach3DTilt(_card) {
    // Cards kept stationary and immovable for serene, distraction-free reading.
  }

  function renderRudrabhishek() {
    const host = document.getElementById("rudraContent");
    const rData = window.RUDRABHISHEK_DATA;
    if (!host) return;
    if (!rData || !Array.isArray(rData.scales)) {
      host.textContent = "";
      host.appendChild(
        el("div", {
          class: "rudra-disclaimer-box",
          text: "Rudrabhishek data could not load. Please do a hard refresh (Ctrl+Shift+R) or confirm rudrabhishek-data.js is published in your repository.",
        })
      );
      return;
    }
    if (rudraRendered && host.childNodes.length > 0) return;

    host.textContent = "";

    // 1. Hero split: Title & intro on left, unobstructed 3D Abhishek art showcase on right
    const artShowcase = el("figure", { class: "rudra-art-showcase" }, [
      el("img", {
        src: "assets/rudrabhishek_3d_bg.jpg",
        alt: "3D sacred Rudrabhishek scene showing a golden stream pouring from a hanging brass Kalash onto a black basalt Shiva Lingam surrounded by glowing diyas and bilva leaves",
        loading: "eager",
      }),
      el("figcaption", { class: "rudra-art-caption", text: "Rudrābhiṣeka — Sacred Golden Dhārā & Śivaliṅgam" }),
    ]);
    attach3DTilt(artShowcase);

    const header = el("header", { class: "rudra-hero-split" }, [
      el("div", { class: "rudra-hero-copy" }, [
        el("div", { class: "rudra-eyebrow", text: "Vedic & Puranic Abhiṣeka Vidhi" }),
        el("h2", { class: "rudra-title", text: "Rudrabhishek" }),
        el("div", { class: "rudra-sanskrit-sub", text: rData.sanskritHeading }),
        el("p", {
          class: "rudra-intro",
          text: "A sacred guide to the four classical Yajurvedic scales of Rudra recitation and liquid abhisheka — rising in powers of eleven from Ekadasha Rudra (11) to the grand Ati Rudra Mahāyajña (14,641) — with verified citations from the Vedas, Upaniṣads, and Purāṇas.",
        }),
        el("div", { style: "margin-top:16px;" }, [
          el("button", {
            class: "rudra-cta-btn",
            type: "button",
            text: "Explore 12 Jyotirlingas →",
            onclick: () => switchView("explore"),
          }),
        ]),
      ]),
      artShowcase,
    ]);
    host.appendChild(header);

    // 2. Invocation quote card (Jābāla Upaniṣad)
    const q = rData.invocationQuote;
    if (q) {
      host.appendChild(
        el("blockquote", { class: "rudra-quote-card" }, [
          el("div", { class: "rudra-quote-sanskrit", text: q.sanskrit }),
          el("div", { class: "rudra-quote-translit", text: q.transliteration }),
          el("div", { class: "rudra-quote-meaning", text: `“${q.meaning}”` }),
          el("footer", { class: "rudra-quote-source", text: `Source: ${q.source}` }),
        ])
      );
    }

    // Subtab switcher: Rituals & Scripture | Temple Fees (12 Jyotirlingas)
    const hasFees = Array.isArray(rData.templeFees) && rData.templeFees.length > 0;
    const ritualsPane = el("div", { class: "rudra-subpane", id: "rudraPaneRituals", role: "tabpanel", "aria-labelledby": "rudraTabRituals" });
    const feesPane = el("div", { class: "rudra-subpane", id: "rudraPaneFees", role: "tabpanel", "aria-labelledby": "rudraTabFees", hidden: "hidden" });

    if (hasFees) {
      let activeSubtab = "rituals";
      const subtabBtns = {};
      function setSubtab(key) {
        activeSubtab = key;
        Object.entries(subtabBtns).forEach(([k, btn]) => {
          const isActive = k === activeSubtab;
          btn.classList.toggle("active", isActive);
          btn.setAttribute("aria-selected", isActive ? "true" : "false");
        });
        if (key === "rituals") {
          ritualsPane.removeAttribute("hidden");
          feesPane.setAttribute("hidden", "hidden");
        } else {
          feesPane.removeAttribute("hidden");
          ritualsPane.setAttribute("hidden", "hidden");
        }
      }

      subtabBtns.rituals = el("button", {
        class: "rudra-subtab-btn active",
        id: "rudraTabRituals",
        type: "button",
        role: "tab",
        "aria-selected": "true",
        "aria-controls": "rudraPaneRituals",
        text: "Rituals & Scripture",
        onclick: () => setSubtab("rituals"),
      });
      subtabBtns.fees = el("button", {
        class: "rudra-subtab-btn",
        id: "rudraTabFees",
        type: "button",
        role: "tab",
        "aria-selected": "false",
        "aria-controls": "rudraPaneFees",
        text: `Temple Fees (${rData.templeFees.length} Jyotirlingas)`,
        onclick: () => setSubtab("fees"),
      });

      host.appendChild(
        el("div", { class: "rudra-subtabs", role: "tablist", "aria-label": "Rudrabhishek sections" }, [
          subtabBtns.rituals,
          subtabBtns.fees,
        ])
      );
    }

    host.appendChild(ritualsPane);
    if (hasFees) host.appendChild(feesPane);

    // 3. 11^n Scale Jump Strip
    const strip = el("div", { class: "rudra-scale-strip", role: "navigation", "aria-label": "Jump to Rudrabhishek scale" });
    rData.scales.forEach((s) => {
      strip.appendChild(
        el("button", {
          class: "rudra-scale-btn",
          type: "button",
          onclick: () => {
            const target = document.getElementById(`rudra-${s.id}`);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          },
        }, [
          el("span", { class: "rudra-scale-power", text: `${s.power} SCALE` }),
          el("span", { class: "rudra-scale-name", text: s.name }),
          el("span", { class: "rudra-scale-count", text: `${s.namakam} Namakam recitations` }),
        ])
      );
    });
    ritualsPane.appendChild(strip);

    // 4. Four Interactive 3D Tilt Cards
    const cardsGrid = el("div", { class: "rudra-cards-grid" });
    rData.scales.forEach((s) => {
      const card = el("article", { class: "rudra-3d-card", id: `rudra-${s.id}`, "data-scale": s.id }, [
        el("div", { class: "rudra-card-top" }, [
          el("span", { class: "rudra-power-pill", text: `${s.power}  •  ${s.namakam} Namakams` }),
          el("span", { class: "rudra-level-badge", text: s.badge }),
        ]),
        el("div", { class: "rudra-card-title-row" }, [
          el("h3", { class: "rudra-card-title", text: s.name }),
          el("span", { class: "rudra-card-sanskrit", text: s.sanskrit }),
        ]),
        el("p", { class: "rudra-card-tagline", text: s.tagline }),
        el("div", { class: "rudra-meta-grid" }, [
          el("div", { class: "rudra-meta-item" }, [
            el("div", { class: "rudra-meta-label", text: "Chamakam" }),
            el("div", { class: "rudra-meta-val", text: s.chamakam }),
          ]),
          el("div", { class: "rudra-meta-item" }, [
            el("div", { class: "rudra-meta-label", text: "Typical Duration" }),
            el("div", { class: "rudra-meta-val", text: s.duration }),
          ]),
          el("div", { class: "rudra-meta-item" }, [
            el("div", { class: "rudra-meta-label", text: "Priests (Ṛtviks)" }),
            el("div", { class: "rudra-meta-val", text: s.priests }),
          ]),
          el("div", { class: "rudra-meta-item" }, [
            el("div", { class: "rudra-meta-label", text: "Formula" }),
            el("div", { class: "rudra-meta-val", text: s.formula }),
          ]),
          el("div", { class: "rudra-meta-item rudra-meta-full" }, [
            el("div", { class: "rudra-meta-label", text: "Havan & Devotional Intent" }),
            el("div", { class: "rudra-meta-val", text: `${s.havan} — ${s.intent}` }),
          ]),
        ]),
        el("div", { class: "rudra-steps-label", text: "Ritual Progression" }),
        el("ol", { class: "rudra-steps" }, s.structure.map((step) => el("li", { text: step }))),
        el("div", { class: "rudra-card-ref", text: s.reference }),
      ]);
      attach3DTilt(card);
      cardsGrid.appendChild(card);
    });
    ritualsPane.appendChild(cardsGrid);

    // 5. Comparison Matrix Table
    ritualsPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "At a Glance" }),
        el("h3", { text: "Comparison of the Four Rudra Scales" }),
      ])
    );
    const tbody = el("tbody");
    rData.scales.forEach((s) => {
      tbody.appendChild(
        el("tr", {}, [
          el("td", {}, [el("div", { class: "rudra-tbl-name", text: s.name }), el("span", { style: "font-size:0.78rem; color:#f4a843;", text: s.sanskrit })]),
          el("td", { text: `${s.power} (${s.formula})` }),
          el("td", { style: "font-weight:700; color:#ffe3b0;", text: s.namakam }),
          el("td", { text: s.chamakam }),
          el("td", { text: s.duration }),
          el("td", { text: s.priests }),
        ])
      );
    });
    ritualsPane.appendChild(
      el("div", { class: "rudra-table-wrap" }, [
        el("table", { class: "rudra-table" }, [
          el("thead", {}, [
            el("tr", {}, [
              el("th", { text: "Scale" }),
              el("th", { text: "Formula" }),
              el("th", { text: "Namakam" }),
              el("th", { text: "Chamakam" }),
              el("th", { text: "Typical Duration" }),
              el("th", { text: "Priests" }),
            ]),
          ]),
          tbody,
        ]),
      ])
    );

    // 6. Verified Scriptural & Puranic References
    ritualsPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Primary Sources" }),
        el("h3", { text: "Exact Vedic, Upanishadic & Puranic References" }),
      ])
    );
    const refsGrid = el("div", { class: "rudra-refs-grid" });
    rData.references.forEach((ref) => {
      refsGrid.appendChild(
        el("article", { class: "rudra-ref-card" }, [
          el("span", { class: "rudra-ref-cat", text: ref.category }),
          el("h4", { class: "rudra-ref-name", style: "margin:2px 0 0;", text: ref.textName }),
          el("div", { class: "rudra-ref-cite", text: ref.citation }),
          el("p", { class: "rudra-ref-detail", text: ref.detail }),
        ])
      );
    });
    ritualsPane.appendChild(refsGrid);
    ritualsPane.appendChild(
      el("div", {
        class: "rudra-note-box",
        text: "Scholarly note: The Śrī Rudram (Namakam & Chamakam) comes directly from the Yajurveda (Śruti), while Abhiṣeka rules and liquid offerings are detailed in the Śiva Purāṇa, Liṅga Purāṇa, and Vāyu Purāṇa. The geometric 11ⁿ ritual counts (11, 121, 1,331, and 14,641) are codified in classical Yajurvedic liturgical manuals (Rudrānuṣṭhāna Paddhatis) that apply those Vedic hymns across household, temple, and grand Mahāyajña observances.",
      })
    );

    // 7. Sacred Abhisheka Dravyas Grid
    ritualsPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Sacred Offerings" }),
        el("h3", { text: "Traditional Abhisheka Dravyas" }),
      ])
    );
    const dravyasGrid = el("div", { class: "rudra-dravyas-grid" });
    rData.dravyas.forEach((d) => {
      dravyasGrid.appendChild(
        el("article", { class: "rudra-dravya-card" }, [
          el("div", { class: "rudra-dravya-top" }, [
            el("span", { class: "rudra-dravya-name", text: d.name }),
            el("span", { class: "rudra-dravya-sa", text: d.sanskrit }),
          ]),
          el("div", { class: "rudra-dravya-sym", text: d.symbol }),
          el("p", { class: "rudra-dravya-ben", text: d.benefit }),
        ])
      );
    });
    ritualsPane.appendChild(dravyasGrid);

    // 8. Temple-by-Temple Rudrabhishek & Monetary Details (All 12 Jyotirlingas)
    if (hasFees) {
      feesPane.appendChild(
        el("div", { class: "rudra-subhead", id: "rudra-temple-fees", style: "margin-top:4px;" }, [
          el("div", { class: "rudra-eyebrow", text: "Official Trust Tariffs & Customary Estimates (INR)" }),
          el("h3", { text: "Rudrabhishek Details & Monetary Guide Across All 12 Jyotirlingas" }),
        ])
      );

      let activeMode = "all";
      let searchTerm = "";

      const controls = el("div", { class: "rudra-fee-controls" });
      const pillsWrap = el("div", { class: "rudra-filter-pills", role: "group", "aria-label": "Filter temples by booking mode" });
      const pillDefs = [
        { key: "all", label: "All 12 Jyotirlingas" },
        { key: "online", label: "Online Official Portal" },
        { key: "counter", label: "On-Site Counter / Purohit" },
      ];
      const pillEls = [];

      const searchInput = el("input", {
        class: "rudra-fee-search",
        type: "search",
        placeholder: "Search temple or state…",
        "aria-label": "Search Jyotirlinga fee details",
      });

      const feeGrid = el("div", { class: "rudra-fee-grid" });

      // Compact quick-glance INR table for all 12
      const feeTbody = el("tbody");
      rData.templeFees.forEach((tf) => {
        feeTbody.appendChild(
          el("tr", {}, [
            el("td", {}, [
              el("div", { class: "rudra-tbl-name", text: tf.name }),
              el("span", { style: "font-size:0.75rem; color:rgba(248,239,228,0.68);", text: tf.cityState }),
            ]),
            el("td", { text: tf.bookingMode }),
            el("td", { style: "color:#ffe3b0;", text: tf.ekadasha }),
            el("td", { text: tf.laghu }),
            el("td", { text: tf.maha }),
            el("td", { text: tf.ati }),
          ])
        );
      });
      feesPane.appendChild(
        el("div", { class: "rudra-table-wrap", style: "margin-bottom:20px;" }, [
          el("table", { class: "rudra-table", style: "min-width:920px;" }, [
            el("thead", {}, [
              el("tr", {}, [
                el("th", { text: "Jyotirlinga" }),
                el("th", { text: "Booking" }),
                el("th", { text: "Rudrabhishek / Ekadasha" }),
                el("th", { text: "Laghu Rudra (121)" }),
                el("th", { text: "Maha Rudra (1,331)" }),
                el("th", { text: "Ati Rudra (14,641)" }),
              ]),
            ]),
            feeTbody,
          ]),
        ])
      );

      function renderFeeCards() {
        feeGrid.textContent = "";
        const q = searchTerm.trim().toLowerCase();
        const matches = rData.templeFees.filter((tf) => {
          const modeOk =
            activeMode === "all" ||
            (activeMode === "online" && tf.modeKey === "online") ||
            (activeMode === "counter" && (tf.modeKey === "onsite" || tf.modeKey === "purohit"));
          if (!modeOk) return false;
          if (!q) return true;
          return `${tf.name} ${tf.cityState} ${tf.trustName} ${tf.bookingMode}`.toLowerCase().includes(q);
        });

        if (!matches.length) {
          feeGrid.appendChild(
            el("div", {
              class: "rudra-fee-empty",
              text: "No Jyotirlinga matches that search or booking filter. Try clearing the search box.",
            })
          );
          return;
        }

        matches.forEach((tf) => {
          const badgeClass =
            tf.modeKey === "online"
              ? "mode-online"
              : tf.modeKey === "purohit"
              ? "mode-purohit"
              : "mode-onsite";

          const actions = [
            el("a", {
              class: "rudra-link-btn primary",
              href: safeUrl(tf.officialUrl),
              target: "_blank",
              rel: "noopener noreferrer",
              text: `${tf.officialLabel} ↗`,
            }),
          ];
          if (BY_ID[tf.id]) {
            actions.push(
              el("button", {
                class: "rudra-link-btn secondary",
                type: "button",
                text: "Temple Guide",
                onclick: () => openModal(tf.id, "overview"),
              })
            );
          }

          feeGrid.appendChild(
            el("article", { class: "rudra-temple-card" }, [
              el("div", { class: "rudra-temple-head" }, [
                el("div", {}, [
                  el("h4", { class: "rudra-temple-name", text: tf.name }),
                  el("div", { class: "rudra-temple-loc", text: tf.cityState }),
                  el("div", { class: "rudra-temple-trust", text: tf.trustName }),
                ]),
                el("span", { class: `rudra-mode-badge ${badgeClass}`, text: tf.bookingMode }),
              ]),
              el("div", { class: "rudra-fee-rows" }, [
                el("div", { class: "rudra-fee-row" }, [
                  el("span", { class: "rudra-fee-tier", text: "Ekadasha / Rudra" }),
                  el("span", { class: "rudra-fee-amt", text: tf.ekadasha }),
                ]),
                el("div", { class: "rudra-fee-row" }, [
                  el("span", { class: "rudra-fee-tier", text: "Laghu Rudra" }),
                  el("span", { class: "rudra-fee-amt", text: tf.laghu }),
                ]),
                el("div", { class: "rudra-fee-row" }, [
                  el("span", { class: "rudra-fee-tier", text: "Maha Rudra" }),
                  el("span", { class: "rudra-fee-amt", text: tf.maha }),
                ]),
                el("div", { class: "rudra-fee-row" }, [
                  el("span", { class: "rudra-fee-tier", text: "Ati Rudra" }),
                  el("span", { class: "rudra-fee-amt", text: tf.ati }),
                ]),
              ]),
              el("p", { class: "rudra-temple-note", text: tf.notes }),
              el("div", { class: "rudra-temple-actions" }, actions),
            ])
          );
        });
      }

      pillDefs.forEach((pd) => {
        const btn = el("button", {
          class: `rudra-filter-pill${pd.key === activeMode ? " active" : ""}`,
          type: "button",
          text: pd.label,
          onclick: () => {
            activeMode = pd.key;
            pillEls.forEach((p) => p.el.classList.toggle("active", p.key === activeMode));
            renderFeeCards();
          },
        });
        pillEls.push({ key: pd.key, el: btn });
        pillsWrap.appendChild(btn);
      });

      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value;
        renderFeeCards();
      });

      controls.appendChild(pillsWrap);
      controls.appendChild(searchInput);
      feesPane.appendChild(controls);
      feesPane.appendChild(feeGrid);
      renderFeeCards();

      feesPane.appendChild(
        el("div", {
          class: "rudra-disclaimer-box",
          text: "Important payment & verification notice: INR amounts shown above reflect publicly listed official temple trust tariffs or customary on-site purohit estimates (clearly noted per shrine). Temple committees revise fees periodically, especially during Shravan Maas and Maha Shivaratri. Always verify live charges directly on the official trust website or physical counter — never send UPI/transfers to unverified WhatsApp or third-party middlemen.",
        })
      );
    }

    rudraRendered = true;
  }

  // Astrological Relevance View (12 Rashis ↔ 12 Jyotirlingas)
  let astroRendered = false;
  function renderAstrology() {
    const host = document.getElementById("astroContent");
    const aData = window.ASTROLOGY_DATA;
    if (!host) return;
    if (!aData || !Array.isArray(aData.rashis)) {
      host.textContent = "";
      host.appendChild(
        el("div", {
          class: "rudra-disclaimer-box",
          text: "Astrology data could not load. Please do a hard refresh (Ctrl+Shift+R) or confirm astrology-data.js is published in your repository.",
        })
      );
      return;
    }
    if (astroRendered && host.childNodes.length > 0) return;

    try {
      host.textContent = "";

    // 1. Hero Header
    host.appendChild(
      el("header", { class: "rudra-hero-header" }, [
        el("div", {}, [
          el("div", { class: "rudra-eyebrow", text: "Jyotiṣa & Śaiva Tradition • 12 Rashis" }),
          el("h2", { class: "rudra-title", text: "Astrological Relevance" }),
          el("div", { class: "rudra-sanskrit-sub", text: aData.sanskritHeading }),
          el("p", {
            class: "rudra-intro",
            text: "Explore the traditional Vedic astrology (Jyotiṣa) harmony connecting each of the twelve Rashis (Sun / Moon signs) with its corresponding Jyotirlinga — complete with ruling Graha, Tattva (element), spiritual significance, and exact Śiva Purāṇa chapter citations.",
          }),
        ]),
        el("button", {
          class: "rudra-cta-btn",
          type: "button",
          text: "Explore 12 Jyotirlingas →",
          onclick: () => switchView("explore"),
        }),
      ])
    );

    // 2. Invocation quote card
    const q = aData.invocationQuote;
    if (q) {
      host.appendChild(
        el("blockquote", { class: "rudra-quote-card" }, [
          el("div", { class: "rudra-quote-sanskrit", text: q.sanskrit }),
          el("div", { class: "rudra-quote-translit", text: q.transliteration }),
          el("div", { class: "rudra-quote-meaning", text: `“${q.meaning}”` }),
          el("footer", { class: "rudra-quote-source", text: `Source: ${q.source}` }),
        ])
      );
    }

    // State inside Astrology tab
    let selectedId = aData.rashis[0].id;
    let activeTattva = "all";

    // 3. Interactive 12-Rashi Selector Strip
    const strip = el("div", { class: "astro-rashi-strip", role: "group", "aria-label": "Select your Rashi or Sun sign" });
    const chipMap = {};
    const spotlight = el("div", { class: "astro-spotlight", "aria-live": "polite" });

    function goToTempleOnMap(templeId) {
      if (!BY_ID[templeId]) return;
      state.mapRegion = "All";
      state.selectedMapId = templeId;
      switchView("map");
    }

    function renderSpotlight() {
      const r = aData.rashis.find((x) => x.id === selectedId) || aData.rashis[0];
      spotlight.textContent = "";

      const actions = [];
      if (BY_ID[r.templeId]) {
        actions.push(
          el("button", {
            class: "rudra-link-btn primary",
            type: "button",
            text: "Open Temple Guide",
            onclick: () => openModal(r.templeId, "overview"),
          })
        );
        actions.push(
          el("button", {
            class: "rudra-link-btn secondary",
            type: "button",
            text: "Show on India Map",
            onclick: () => goToTempleOnMap(r.templeId),
          })
        );
      }

      spotlight.appendChild(el("div", { class: "astro-spot-emblem", "aria-hidden": "true", text: r.symbol }));
      spotlight.appendChild(
        el("div", {}, [
          el("h3", { class: "astro-spot-title", text: `${r.vedicName} (${r.devanagari}) — ${r.westernSign}` }),
          el("div", { class: "astro-spot-sub", text: `Sun Sign: ${r.sunDates}  •  Sidereal: ${r.siderealNote}` }),
          el("div", { class: "astro-spot-shrine", text: `Associated Jyotirlinga: ${r.templeName} (${r.location})` }),
          el("p", { class: "astro-spot-body", text: r.significance }),
          el("div", { class: "astro-spot-meta" }, [
            el("span", { class: "astro-meta-tag", text: `Graha: ${r.graha}` }),
            el("span", { class: "astro-meta-tag", text: `Tattva: ${r.tattva}` }),
            el("span", { class: "astro-meta-tag", text: `Nature: ${r.guna}` }),
            el("span", { class: "astro-meta-tag", text: r.puranicRef }),
          ]),
          actions.length ? el("div", { class: "rudra-temple-actions", style: "margin-top:14px; border-top:none; padding-top:0;" }, actions) : null,
        ])
      );
    }

    aData.rashis.forEach((r) => {
      const btn = el("button", {
        class: `astro-rashi-chip${r.id === selectedId ? " active" : ""}`,
        type: "button",
        onclick: () => {
          selectedId = r.id;
          Object.entries(chipMap).forEach(([id, node]) => node.classList.toggle("active", id === selectedId));
          renderSpotlight();
        },
      }, [
        el("span", { class: "astro-chip-sym", "aria-hidden": "true", text: r.symbol }),
        el("span", { class: "astro-chip-text" }, [
          el("span", { class: "astro-chip-vedic", text: `${r.vedicName}` }),
          el("span", { class: "astro-chip-west", text: `${r.westernSign} • ${r.templeName.split(" ")[0]}` }),
        ]),
      ]);
      chipMap[r.id] = btn;
      strip.appendChild(btn);
    });

    host.appendChild(
      el("div", { class: "astro-selector-wrap" }, [
        el("div", { class: "astro-selector-label", text: "Choose Your Vedic Rashi / Sun Sign" }),
        strip,
      ])
    );
    host.appendChild(spotlight);
    renderSpotlight();

    // 4. Element Filter Pills
    const controls = el("div", { class: "rudra-fee-controls" });
    const pillsWrap = el("div", { class: "rudra-filter-pills", role: "group", "aria-label": "Filter Rashis by element" });
    const pills = [
      { key: "all", label: "All 12 Rashis" },
      { key: "fire", label: "Agni (Fire)" },
      { key: "earth", label: "Pṛthvī (Earth)" },
      { key: "air", label: "Vāyu (Air)" },
      { key: "water", label: "Jala (Water)" },
    ];
    const pillEls = [];
    const cardsGrid = el("div", { class: "astro-cards-grid" });

    function renderCards() {
      cardsGrid.textContent = "";
      const list = aData.rashis.filter((r) => activeTattva === "all" || r.tattvaKey === activeTattva);
      list.forEach((r) => {
        const actions = [];
        if (BY_ID[r.templeId]) {
          actions.push(
            el("button", {
              class: "rudra-link-btn primary",
              type: "button",
              text: "Temple Guide",
              onclick: () => openModal(r.templeId, "overview"),
            })
          );
          actions.push(
            el("button", {
              class: "rudra-link-btn secondary",
              type: "button",
              text: "View on Map",
              onclick: () => goToTempleOnMap(r.templeId),
            })
          );
        }

        const card = el("article", { class: `astro-card tattva-${r.tattvaKey}`, id: `astro-${r.id}` }, [
          el("div", { class: "astro-card-head" }, [
            el("div", { class: "astro-head-left" }, [
              el("div", { class: "astro-glyph", "aria-hidden": "true", text: r.symbol }),
              el("div", {}, [
                el("h4", { class: "astro-card-title" }, [
                  `${r.order}. ${r.vedicName} — ${r.westernSign}`,
                  el("span", { class: "astro-card-sa", text: r.devanagari }),
                ]),
                el("div", { class: "astro-card-dates", text: `${r.sunDates}  •  ${r.siderealNote}` }),
              ]),
            ]),
            el("span", { class: "astro-element-pill", text: r.tattva }),
          ]),
          el("div", { class: "astro-shrine-box" }, [
            el("div", { class: "astro-shrine-label", text: "Associated Jyotirlinga" }),
            el("div", { class: "astro-shrine-name", text: r.templeName }),
            el("div", { class: "astro-shrine-loc", text: r.location }),
          ]),
          el("div", { class: "astro-props-row" }, [
            el("div", { class: "astro-prop" }, [
              el("div", { class: "astro-prop-k", text: "Ruling Graha" }),
              el("div", { class: "astro-prop-v", text: r.graha }),
            ]),
            el("div", { class: "astro-prop" }, [
              el("div", { class: "astro-prop-k", text: "Guṇa (Quality)" }),
              el("div", { class: "astro-prop-v", text: r.guna }),
            ]),
          ]),
          el("div", { class: "astro-section-label", text: "Astrological Significance" }),
          el("p", { class: "astro-copy", text: r.significance }),
          el("div", { class: "astro-purana-box" }, [
            el("div", { class: "astro-purana-cite", text: r.puranicRef }),
            el("p", { class: "astro-purana-text", text: r.puranicMention }),
          ]),
          el("div", { class: "astro-section-label", text: "Reflective Focus" }),
          el("p", { class: "astro-copy", style: "margin-bottom:12px;", text: r.focus }),
          actions.length ? el("div", { class: "rudra-temple-actions" }, actions) : null,
        ]);
        attach3DTilt(card);
        cardsGrid.appendChild(card);
      });
    }

    pills.forEach((p) => {
      const btn = el("button", {
        class: `rudra-filter-pill${p.key === activeTattva ? " active" : ""}`,
        type: "button",
        text: p.label,
        onclick: () => {
          activeTattva = p.key;
          pillEls.forEach((item) => item.el.classList.toggle("active", item.key === activeTattva));
          renderCards();
        },
      });
      pillEls.push({ key: p.key, el: btn });
      pillsWrap.appendChild(btn);
    });

    controls.appendChild(pillsWrap);
    host.appendChild(
      el("div", { class: "rudra-subhead", style: "margin-top:8px;" }, [
        el("div", { class: "rudra-eyebrow", text: "Complete Zodiac Atlas" }),
        el("h3", { text: "All Twelve Rashis & Their Sacred Jyotirlingas" }),
      ])
    );
    host.appendChild(controls);
    host.appendChild(cardsGrid);
    renderCards();

    // 5. Honest Scholarly Note
    host.appendChild(
      el("div", {
        class: "rudra-note-box",
        text: "Tradition & scriptural note: The Śiva Purāṇa (Koṭirudra Saṁhitā, Ch. 14–33) preserves the sacred origin legend of each Jyotirlinga, without explicitly assigning zodiac signs to individual shrines. Connecting the twelve Rashis to the twelve Jyotirlingas comes from classical Jyotiṣa (Vedic astrology) and devotional tradition. While Vedic charts primarily read the Moon sign (Janma Rāśi) or Ascendant (Lagna) alongside the Sun sign (Sūrya Rāśi), minor regional variations exist — for example, some lineages associate Somnath with Karka (Cancer) due to Chandra’s legend, while placing Omkareshwar with another sign. All twelve shrines welcome every seeker.",
      })
    );

      astroRendered = true;
    } catch (err) {
      host.textContent = "";
      host.appendChild(
        el("div", {
          class: "rudra-disclaimer-box",
          text: `Could not render Astrology section: ${err && err.message ? err.message : "unexpected error"}. Please refresh the page.`,
        })
      );
    }
  }

  // =========================================================================
  // MAHAVISHNU SECTION (Explore, Map, Seva & Puja, Live & Stories, Yatra Planner)
  // =========================================================================
  function renderVishnuExplore() {
    const chipWrap = document.getElementById("vishnuRegionChips");
    if (!chipWrap) return;
    chipWrap.replaceChildren(
      ...VISHNU_REGIONS.map((r) =>
        el("button", {
          class: `chip${state.vishnu.region === r ? " active" : ""}`,
          text: r,
          onclick: () => { state.vishnu.region = r; renderVishnuExplore(); },
        })
      )
    );

    const q = state.vishnu.search.trim().toLowerCase();
    const filtered = V_TEMPLES.filter((t) => {
      const okR = state.vishnu.region === "All" || t.region === state.vishnu.region;
      const okQ = !q || [t.name, t.city, t.state, t.tagline, t.subtitle].some((s) => s.toLowerCase().includes(q));
      return okR && okQ;
    });

    document.getElementById("vishnuExploreHeading").textContent =
      state.vishnu.region === "All" ? `${V_TEMPLES.length} Sacred Maha Vishnu Shrines` : `${state.vishnu.region} India Maha Vishnu Shrines`;
    document.getElementById("vishnuCountLabel").textContent = `${filtered.length} shrine${filtered.length === 1 ? "" : "s"}`;
    document.getElementById("vishnuStotramVerse").textContent = VISHNU_DATA.stotramInvocation;

    const grid = document.getElementById("vishnuGrid");
    if (!filtered.length) {
      grid.replaceChildren(
        el("div", { class: "panel-card", style: "grid-column:1/-1; text-align:center; padding:48px 20px;" }, [
          el("h3", { text: "No matching shrines", style: "margin:0 0 8px; font-size:1.7rem;" }),
          el("p", { class: "muted", text: `Clear your search or choose 'All' regions to view all ${V_TEMPLES.length} Mahavishnu temples.` }),
        ])
      );
      return;
    }

    grid.replaceChildren(
      ...filtered.map((t) => {
        const isVis = state.vishnu.visited.has(t.id);
        const isBm = state.vishnu.bookmarked.has(t.id);
        const playingThis = state.audio.templeId === t.id && state.audio.playing;
        return el("article", { class: "temple-card", onclick: () => openModal(t.id) }, [
          el("div", { class: "card-media" }, [
            el("img", { src: t.heroImage, alt: `${t.name} temple in ${t.city}, ${t.state}`, loading: "lazy" }),
            el("div", { class: "card-media-scrim" }),
            el("div", { class: "card-top-badges" }, [
              el("span", { class: "seq-badge", text: String(t.order).padStart(2, "0") }),
              el("div", { style: "display:flex; gap:6px; align-items:center;" }, [
                (t.liveDarshan.status === "LIVE_24X7" || t.liveDarshan.status === "SEASONAL") && liveBadgeEl(t, true),
                el("button", {
                  type: "button",
                  class: `card-visit-btn${isVis ? " is-visited" : ""}`,
                  "aria-label": isVis ? `Mark ${t.name} as unvisited` : `Mark ${t.name} as visited`,
                  "aria-pressed": String(isVis),
                  title: isVis ? "Visited (click to undo)" : "Mark as visited",
                  text: "✓",
                  onclick: (e) => {
                    e.stopPropagation();
                    if (!requireLoginForTracking()) return;
                    if (state.vishnu.visited.has(t.id)) { state.vishnu.visited.delete(t.id); showToast(`Removed ${t.name} from visited`); }
                    else { state.vishnu.visited.add(t.id); showToast(`Marked ${t.name} as visited ✓`); }
                    persist();
                    updateHeroStats();
                    renderVishnuExplore();
                  },
                }),
              ]),
            ]),
            el("div", { class: "card-title-overlay" }, [
              el("div", { class: "stotram-mini", text: t.stotramLine }),
              el("h3", { text: t.name }),
            ]),
          ]),
          el("div", { class: "card-body" }, [
            el("div", { class: "card-meta-row" }, [
              el("span", { text: `⌖ ${t.city}, ${t.state}` }),
              el("span", { class: "region-tag", text: t.region }),
            ]),
            el("p", { class: "card-tagline", text: t.tagline }),
            el("div", { class: "card-actions" }, [
              el("button", {
                class: "text-btn",
                text: playingThis ? "⏸ Playing story..." : `♪ ${t.audioChapters.length} chapters • ${t.gallery.length} photos`,
                onclick: (e) => { e.stopPropagation(); playTempleChapter(t.id, 0); },
              }),
              el("button", {
                class: "text-btn",
                "aria-label": isBm ? "Remove bookmark" : "Bookmark shrine",
                text: isBm ? "★ Saved" : "☆ Save",
                onclick: (e) => {
                  e.stopPropagation();
                  if (!requireLoginForTracking()) return;
                  if (state.vishnu.bookmarked.has(t.id)) state.vishnu.bookmarked.delete(t.id);
                  else state.vishnu.bookmarked.add(t.id);
                  persist();
                  renderVishnuExplore();
                  updateHeroStats();
                },
              }),
            ]),
          ]),
        ]);
      })
    );
  }

  function renderVishnuMap() {
    const svg = document.getElementById("vishnuIndiaMapSvg");
    if (!svg || !V_TEMPLES.length) return;

    document.getElementById("vishnuMapRegionChips").replaceChildren(
      ...VISHNU_REGIONS.map((r) =>
        el("button", {
          class: `chip${state.vishnu.mapRegion === r ? " active" : ""}`,
          text: r,
          onclick: () => { state.vishnu.mapRegion = r; renderVishnuMap(); },
        })
      )
    );
    document.getElementById("vishnuMapPresetChips").replaceChildren(
      ...VISHNU_DATA.presets.map((p) =>
        el("button", {
          class: "chip",
          text: `${p.title} (${p.templeIds.length})`,
          onclick: () => {
            state.vishnu.draftTitle = p.title;
            state.vishnu.draftIds = [...p.templeIds];
            state.vishnu.selectedMapId = p.templeIds[0];
            persist();
            showToast(`Loaded ${p.title}`);
            renderVishnuMap();
          },
        })
      )
    );

    renderBaseIndiaSvg(svg, {
      temples: V_TEMPLES,
      byId: V_BY_ID,
      draftIds: state.vishnu.draftIds,
      visited: state.vishnu.visited,
      selectedMapId: state.vishnu.selectedMapId,
      mapRegion: state.vishnu.mapRegion,
      onSelect: (id) => { state.vishnu.selectedMapId = id; renderVishnuMap(); },
    });

    const sel = V_BY_ID[state.vishnu.selectedMapId] || V_TEMPLES[0];
    renderMapSidePanel(document.getElementById("vishnuMapSelectedPanel"), sel, state.vishnu, V_BY_ID);
  }

  let vishnuSevaRendered = false;
  function renderVishnuSeva() {
    const host = document.getElementById("vishnuSevaContent");
    const sg = VISHNU_DATA.sevaGuide;
    if (!host || !sg) return;
    if (vishnuSevaRendered && host.childNodes.length > 0) return;

    host.textContent = "";

    const artShowcase = el("figure", { class: "rudra-art-showcase" }, [
      el("img", {
        src: "assets/adhyatma_hero_3d.jpg",
        alt: "Sunlit Indian sanctuary architecture reflected beside sacred lotus waters",
        loading: "eager",
      }),
      el("figcaption", { class: "rudra-art-caption", text: "Vaiṣṇava Arcanā — Suprabhātam, Abhiṣeka & Nāma Saṅkīrtana" }),
    ]);
    attach3DTilt(artShowcase);

    host.appendChild(
      el("header", { class: "rudra-hero-split" }, [
        el("div", { class: "rudra-hero-copy" }, [
          el("div", { class: "rudra-eyebrow", text: "Vaikhānasa, Pāñcarātra & Bhāgavata Vidhi" }),
          el("h2", { class: "rudra-title", text: "Seva & Puja" }),
          el("div", { class: "rudra-sanskrit-sub", text: sg.sanskritHeading }),
          el("p", {
            class: "rudra-intro",
            text: `Explore the four pillars of Maha Vishnu temple devotion — Suprabhatam awakening, Vedic Tirumanjanam abhisheka, Vishnu Sahasranama Tulasi Archana, and Kalyanotsavam — plus transparent official INR pass & seva rates across all ${V_TEMPLES.length} sacred shrines.`,
          }),
          el("div", { style: "margin-top:16px;" }, [
            el("button", {
              class: "rudra-cta-btn",
              type: "button",
              text: `Explore ${V_TEMPLES.length} Shrines →`,
              onclick: () => switchView("vishnu-explore"),
            }),
          ]),
        ]),
        artShowcase,
      ])
    );

    if (sg.invocationQuote) {
      host.appendChild(
        el("blockquote", { class: "rudra-quote-card" }, [
          el("div", { class: "rudra-quote-sanskrit", text: sg.invocationQuote.sanskrit }),
          el("div", { class: "rudra-quote-translit", text: sg.invocationQuote.transliteration }),
          el("div", { class: "rudra-quote-meaning", text: `“${sg.invocationQuote.meaning}”` }),
          el("footer", { class: "rudra-quote-source", text: `Source: ${sg.invocationQuote.source}` }),
        ])
      );
    }

    const sevasPane = el("div", { class: "rudra-subpane", id: "vishnuPaneSevas", role: "tabpanel" });
    const feesPane = el("div", { class: "rudra-subpane", id: "vishnuPaneFees", role: "tabpanel", hidden: "hidden" });

    let activeSubtab = "sevas";
    const subBtns = {};
    function setSubtab(key) {
      activeSubtab = key;
      Object.entries(subBtns).forEach(([k, btn]) => {
        btn.classList.toggle("active", k === activeSubtab);
        btn.setAttribute("aria-selected", k === activeSubtab ? "true" : "false");
      });
      if (key === "sevas") {
        sevasPane.removeAttribute("hidden");
        feesPane.setAttribute("hidden", "hidden");
      } else {
        feesPane.removeAttribute("hidden");
        sevasPane.setAttribute("hidden", "hidden");
      }
    }

    subBtns.sevas = el("button", {
      class: "rudra-subtab-btn active",
      type: "button",
      role: "tab",
      "aria-selected": "true",
      text: "Sevas & Scripture",
      onclick: () => setSubtab("sevas"),
    });
    subBtns.fees = el("button", {
      class: "rudra-subtab-btn",
      type: "button",
      role: "tab",
      "aria-selected": "false",
      text: `Temple Fees (${sg.templeFees.length} Shrines)`,
      onclick: () => setSubtab("fees"),
    });

    host.appendChild(
      el("div", { class: "rudra-subtabs", role: "tablist", "aria-label": "Mahavishnu Puja sections" }, [
        subBtns.sevas,
        subBtns.fees,
      ])
    );
    host.appendChild(sevasPane);
    host.appendChild(feesPane);

    // 4 Seva 3D Cards
    const sevaGrid = el("div", { class: "rudra-cards-grid" });
    sg.sevas.forEach((sv) => {
      const card = el("article", { class: "rudra-3d-card" }, [
        el("div", { class: "rudra-card-top" }, [
          el("span", { class: "rudra-power-pill", text: sv.duration }),
          el("span", { class: "rudra-level-badge", text: sv.badge }),
        ]),
        el("div", { class: "rudra-card-title-row" }, [
          el("h3", { class: "rudra-card-title", text: sv.name }),
          el("span", { class: "rudra-card-sanskrit", text: sv.sanskrit }),
        ]),
        el("div", { class: "rudra-steps-label", text: "Key Observances" }),
        el("ol", { class: "rudra-steps" }, sv.highlights.map((h) => el("li", { text: h }))),
        el("div", { class: "rudra-card-ref", text: sv.reference }),
      ]);
      attach3DTilt(card);
      sevaGrid.appendChild(card);
    });
    sevasPane.appendChild(sevaGrid);

    sevasPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Primary Sources" }),
        el("h3", { text: "Vedic, Āgamic & Purāṇic References" }),
      ])
    );
    const refsGrid = el("div", { class: "rudra-refs-grid" });
    sg.references.forEach((ref) => {
      refsGrid.appendChild(
        el("article", { class: "rudra-ref-card" }, [
          el("span", { class: "rudra-ref-cat", text: ref.category }),
          el("h4", { class: "rudra-ref-name", style: "margin:2px 0 0;", text: ref.textName }),
          el("div", { class: "rudra-ref-cite", text: ref.citation }),
          el("p", { class: "rudra-ref-detail", text: ref.detail }),
        ])
      );
    });
    sevasPane.appendChild(refsGrid);

    sevasPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Sacred Offerings" }),
        el("h3", { text: "Traditional Vaishnava Offerings" }),
      ])
    );
    const offGrid = el("div", { class: "rudra-dravyas-grid" });
    sg.offerings.forEach((o) => {
      offGrid.appendChild(
        el("article", { class: "rudra-dravya-card" }, [
          el("div", { class: "rudra-dravya-top" }, [
            el("span", { class: "rudra-dravya-name", text: o.name }),
            el("span", { class: "rudra-dravya-sa", text: o.sanskrit }),
          ]),
          el("div", { class: "rudra-dravya-sym", text: o.symbol }),
          el("p", { class: "rudra-dravya-ben", text: o.benefit }),
        ])
      );
    });
    sevasPane.appendChild(offGrid);

    // Temple-by-temple INR directory
    feesPane.appendChild(
      el("div", { class: "rudra-subhead", style: "margin-top:4px;" }, [
        el("div", { class: "rudra-eyebrow", text: "Official Trust Tariffs & Free Passes (INR)" }),
        el("h3", { text: `Darshan & Seva Monetary Guide Across All ${sg.templeFees.length} Shrines` }),
      ])
    );

    const feeTbody = el("tbody");
    sg.templeFees.forEach((tf) => {
      feeTbody.appendChild(
        el("tr", {}, [
          el("td", {}, [
            el("div", { class: "rudra-tbl-name", text: tf.name }),
            el("span", { style: "font-size:0.75rem; color:rgba(248,239,228,0.68);", text: tf.cityState }),
          ]),
          el("td", { text: tf.bookingMode }),
          el("td", { style: "color:#ffe3b0;", text: tf.darshanEntry }),
          el("td", { text: tf.specialPuja }),
          el("td", { text: tf.majorSeva }),
        ])
      );
    });
    feesPane.appendChild(
      el("div", { class: "rudra-table-wrap", style: "margin-bottom:20px;" }, [
        el("table", { class: "rudra-table", style: "min-width:860px;" }, [
          el("thead", {}, [
            el("tr", {}, [
              el("th", { text: "Shrine" }),
              el("th", { text: "Booking" }),
              el("th", { text: "Darshan Entry" }),
              el("th", { text: "Special Puja / Archana" }),
              el("th", { text: "Major Sevas" }),
            ]),
          ]),
          feeTbody,
        ]),
      ])
    );

    let activeMode = "all";
    let searchTerm = "";
    const controls = el("div", { class: "rudra-fee-controls" });
    const pillsWrap = el("div", { class: "rudra-filter-pills", role: "group", "aria-label": "Filter Mahavishnu shrines" });
    const searchInput = el("input", { class: "rudra-fee-search", type: "search", placeholder: "Search shrine or state…", "aria-label": "Search Mahavishnu fee details" });
    const feeGrid = el("div", { class: "rudra-fee-grid" });

    function renderVFees() {
      feeGrid.textContent = "";
      const q = searchTerm.trim().toLowerCase();
      const matches = sg.templeFees.filter((tf) => {
        const modeOk = activeMode === "all" || tf.modeKey === activeMode;
        if (!modeOk) return false;
        if (!q) return true;
        return `${tf.name} ${tf.cityState} ${tf.trustName} ${tf.bookingMode}`.toLowerCase().includes(q);
      });
      if (!matches.length) {
        feeGrid.appendChild(el("div", { class: "rudra-fee-empty", text: "No shrine matches that filter." }));
        return;
      }
      matches.forEach((tf) => {
        const badgeClass = tf.modeKey === "online" ? "mode-online" : "mode-onsite";
        const actions = [
          el("a", {
            class: "rudra-link-btn primary",
            href: safeUrl(tf.officialUrl),
            target: "_blank",
            rel: "noopener noreferrer",
            text: `${tf.officialLabel} ↗`,
          }),
        ];
        if (V_BY_ID[tf.id]) {
          actions.push(
            el("button", { class: "rudra-link-btn secondary", type: "button", text: "Temple Guide", onclick: () => openModal(tf.id, "overview") })
          );
        }
        feeGrid.appendChild(
          el("article", { class: "rudra-temple-card" }, [
            el("div", { class: "rudra-temple-head" }, [
              el("div", {}, [
                el("h4", { class: "rudra-temple-name", text: tf.name }),
                el("div", { class: "rudra-temple-loc", text: tf.cityState }),
                el("div", { class: "rudra-temple-trust", text: tf.trustName }),
              ]),
              el("span", { class: `rudra-mode-badge ${badgeClass}`, text: tf.bookingMode }),
            ]),
            el("div", { class: "rudra-fee-rows" }, [
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-tier", text: "Darshan" }), el("span", { class: "rudra-fee-amt", text: tf.darshanEntry })]),
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-tier", text: "Special Puja" }), el("span", { class: "rudra-fee-amt", text: tf.specialPuja })]),
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-tier", text: "Major Sevas" }), el("span", { class: "rudra-fee-amt", text: tf.majorSeva })]),
            ]),
            el("p", { class: "rudra-temple-note", text: tf.notes }),
            el("div", { class: "rudra-temple-actions" }, actions),
          ])
        );
      });
    }

    const pEls = [];
    [
      { key: "all", label: `All ${sg.templeFees.length} Shrines` },
      { key: "online", label: "Online Official Portal" },
      { key: "onsite", label: "Free Walk-In / Counter" },
    ].forEach((pd) => {
      const btn = el("button", {
        class: `rudra-filter-pill${pd.key === activeMode ? " active" : ""}`,
        type: "button",
        text: pd.label,
        onclick: () => {
          activeMode = pd.key;
          pEls.forEach((p) => p.el.classList.toggle("active", p.key === activeMode));
          renderVFees();
        },
      });
      pEls.push({ key: pd.key, el: btn });
      pillsWrap.appendChild(btn);
    });
    searchInput.addEventListener("input", (e) => { searchTerm = e.target.value; renderVFees(); });
    controls.appendChild(pillsWrap);
    controls.appendChild(searchInput);
    feesPane.appendChild(controls);
    feesPane.appendChild(feeGrid);
    renderVFees();

    feesPane.appendChild(
      el("div", {
        class: "rudra-disclaimer-box",
        text: "Important notice: Amounts reflect publicly listed official trust tariffs as of publication; temples revise quotas and charges periodically. Several major shrines (Ayodhya, Dwarkadhish, Vrindavan, Puri, Udupi) provide free walk-in darshan with ZERO paid online VIP tickets—never pay unauthorized middlemen.",
      })
    );

    vishnuSevaRendered = true;
  }

  function renderVishnuLiveAudio() {
    const grid = document.getElementById("vishnuLiveAudioGrid");
    if (!grid) return;
    document.getElementById("vishnuSegLiveBtn").classList.toggle("active", state.vishnu.liveSubTab === "live");
    document.getElementById("vishnuSegAudioBtn").classList.toggle("active", state.vishnu.liveSubTab === "audio");
    document.getElementById("vishnuHubSpeedBtn").textContent = `Speed: ${state.audio.rate}×`;
    syncLangSwitchers();

    if (state.vishnu.liveSubTab === "live") {
      const rank = { LIVE_24X7: 0, SEASONAL: 1, TIMED_AARTI: 2, FESTIVAL_ONLY: 2, UNAVAILABLE: 3 };
      const sorted = [...V_TEMPLES].sort((a, b) => (rank[a.liveDarshan.status] ?? 3) - (rank[b.liveDarshan.status] ?? 3));
      grid.replaceChildren(
        ...sorted.map((t) =>
          el("div", { class: "list-card" }, [
            el("div", { class: "list-card-head" }, [
              el("img", { src: t.heroImage, alt: t.name, class: "thumb-sm" }),
              el("div", { style: "flex:1; min-width:0;" }, [
                el("div", { style: "display:flex; gap:6px; align-items:center; flex-wrap:wrap;" }, [
                  el("span", { class: "seq-badge light", text: String(t.order).padStart(2, "0") }),
                  liveBadgeEl(t),
                ]),
                el("h3", { style: "margin:4px 0 0; font-size:1.45rem;", text: t.name }),
                el("div", { class: "muted", style: "font-size:0.82rem;", text: `${t.city}, ${t.state}` }),
              ]),
            ]),
            el("div", { style: "font-size:0.88rem; font-weight:600;", text: t.liveDarshan.timingNote }),
            el("div", { class: "muted", style: "font-size:0.84rem;", text: t.liveDarshan.channelNote }),
            el("div", { class: "btn-row", style: "margin-top:4px;" }, [
              t.liveDarshan.streamUrl
                ? el("a", {
                    class: "btn btn-primary",
                    style: "flex:1;",
                    href: safeUrl(t.liveDarshan.streamUrl),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    text: t.liveDarshan.status === "LIVE_24X7" ? "Watch Official Live ↗" : "Official Portal ↗",
                  })
                : el("span", { class: "muted", style: "font-size:0.83rem;", text: "No continuous official webcam stream" }),
              el("button", { class: "btn btn-outline", text: "Details", onclick: () => openModal(t.id) }),
            ]),
          ])
        )
      );
    } else {
      const isDev = state.audio.lang === "hi" || state.audio.lang === "mr";
      grid.replaceChildren(
        ...V_TEMPLES.map((t) => {
          const isActive = state.audio.templeId === t.id;
          const isPlaying = isActive && state.audio.playing;
          const ch = t.audioChapters[isActive ? state.audio.chapterIdx : 0];
          const loc = chapterText(ch);
          return el("div", { class: "list-card", style: isActive ? "border-color:var(--primary);" : "" }, [
            el("div", { class: "list-card-head" }, [
              el("button", {
                class: "icon-btn",
                style: `width:48px; height:48px; flex-shrink:0; background:${isPlaying ? "var(--primary)" : "var(--secondary-soft)"}; color:${isPlaying ? "var(--primary-on)" : "var(--secondary-on)"};`,
                text: isPlaying ? "⏸" : "▶",
                "aria-label": isPlaying ? `Pause ${t.name}` : `Play ${t.name}`,
                onclick: () => playTempleChapter(t.id, isActive ? state.audio.chapterIdx : 0),
              }),
              el("div", { style: "flex:1; min-width:0;" }, [
                el("h3", { style: "margin:0; font-size:1.4rem;", text: `${String(t.order).padStart(2, "0")} • ${t.name}` }),
                el("div", {
                  class: `muted${isDev ? " chapter-devanagari" : ""}`,
                  style: "font-size:0.84rem;",
                  text: isActive ? `Ch. ${ch.number}: ${loc.title}` : `${t.audioChapters.length} chapters • ${AUDIO_LANGS[state.audio.lang].short} • ${t.city}`,
                }),
              ]),
              el("button", { class: "text-btn", text: "Chapters →", onclick: () => openModal(t.id, "media") }),
            ]),
          ]);
        })
      );
    }
  }

  function renderVishnuPlanner() {
    if (window.ADHYATMA_YATRA_PLANNER) window.ADHYATMA_YATRA_PLANNER.renderScope("vishnu", "mpHostVishnu");
    const pct = Math.round((state.vishnu.visited.size / Math.max(1, V_TEMPLES.length)) * 100);
    document.getElementById("vishnuProgressTitle").textContent = `${state.vishnu.visited.size} of ${V_TEMPLES.length} Mahavishnu Shrines Visited`;
    document.getElementById("vishnuProgressSub").textContent = `${state.vishnu.bookmarked.size} bookmarked for future yatras`;
    document.getElementById("vishnuProgressPct").textContent = `${pct}%`;
    document.getElementById("vishnuProgressBar").style.width = `${pct}%`;
    document.getElementById("vishnuTripTitleInput").value = state.vishnu.draftTitle;

    const totalKm = totalRouteKm(state.vishnu.draftIds, V_BY_ID);
    document.getElementById("vishnuDraftTripSummary").textContent =
      state.vishnu.draftIds.length >= 2
        ? `${state.vishnu.draftIds.length} stops • Est. ~${totalKm} km • ${formatHours(totalKm)} driving`
        : state.vishnu.draftIds.length === 1
          ? "1 stop selected — add another shrine to compute driving distance."
          : "No stops yet — load a curated circuit below or add from Explore / Map.";

    const stopsWrap = document.getElementById("vishnuDraftStopsList");
    stopsWrap.replaceChildren();
    state.vishnu.draftIds.forEach((id, idx) => {
      const t = V_BY_ID[id];
      if (!t) return;
      stopsWrap.appendChild(
        el("div", { class: "stop-row" }, [
          el("span", { class: "stop-num", text: String(idx + 1) }),
          el("div", { style: "flex:1; min-width:0; cursor:pointer;", onclick: () => openModal(t.id) }, [
            el("div", { style: "font-weight:700;", text: t.name }),
            el("div", { class: "muted", style: "font-size:0.82rem;", text: `${t.city}, ${t.state}` }),
          ]),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "↑", disabled: idx === 0, onclick: () => { moveVishnuStop(idx, -1); }, "aria-label": "Move up" }),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "↓", disabled: idx === state.vishnu.draftIds.length - 1, onclick: () => { moveVishnuStop(idx, 1); }, "aria-label": "Move down" }),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "✕", onclick: () => toggleInDraft(t.id), "aria-label": "Remove stop" }),
        ])
      );
      if (idx < state.vishnu.draftIds.length - 1) {
        const next = V_BY_ID[state.vishnu.draftIds[idx + 1]];
        if (next) {
          const leg = roadKm(t, next);
          stopsWrap.appendChild(el("div", { class: "leg-indicator", text: `↓ ~${leg} km • ${formatHours(leg)} estimate` }));
        }
      }
    });

    document.getElementById("vishnuPresetsList").replaceChildren(
      ...VISHNU_DATA.presets.map((p) =>
        el("div", { class: "portal-link", style: "cursor:pointer;", onclick: () => {
          if (!requireLoginForTracking()) return;
          state.vishnu.draftTitle = p.title;
          state.vishnu.draftIds = [...p.templeIds];
          persist();
          showToast(`Loaded ${p.title}`);
          renderVishnuPlanner();
        } }, [
          el("div", {}, [
            el("div", { class: "section-eyebrow", text: p.durationLabel }),
            el("div", { style: "font-weight:700;", text: p.title }),
            el("div", { class: "muted", style: "font-size:0.83rem;", text: p.subtitle }),
          ]),
          el("span", { style: "color:var(--primary); font-weight:700;", text: "Load →" }),
        ])
      )
    );

    const savedWrap = document.getElementById("vishnuSavedTripsList");
    if (!state.vishnu.savedTrips.length) {
      savedWrap.replaceChildren(el("p", { class: "muted", style: "margin:0; font-size:0.9rem;", text: "Save your custom route above to keep it in your browser." }));
    } else {
      savedWrap.replaceChildren(
        ...state.vishnu.savedTrips.map((trip) =>
          el("div", { class: "portal-link" }, [
            el("div", { style: "flex:1; cursor:pointer;", onclick: () => {
              state.vishnu.draftTitle = trip.title;
              state.vishnu.draftIds = [...trip.stopIds];
              persist();
              showToast(`Loaded '${trip.title}'`);
              renderVishnuPlanner();
            } }, [
              el("div", { style: "font-weight:700;", text: trip.title }),
              el("div", { class: "muted", style: "font-size:0.82rem;", text: `${trip.stopIds.length} stops • ~${totalRouteKm(trip.stopIds, V_BY_ID)} km` }),
            ]),
            el("button", { class: "text-btn", style: "color:var(--danger);", text: "Delete", onclick: () => {
              state.vishnu.savedTrips = state.vishnu.savedTrips.filter((s) => s.id !== trip.id);
              persist();
              renderVishnuPlanner();
            } }),
          ])
        )
      );
    }

    document.getElementById("vishnuChecklistContainer").replaceChildren(
      ...V_TEMPLES.map((t) => {
        const isVis = state.vishnu.visited.has(t.id);
        return el("div", {
          class: `checklist-row${isVis ? " visited" : ""}`,
          onclick: () => {
            if (!requireLoginForTracking()) return;
            if (state.vishnu.visited.has(t.id)) state.vishnu.visited.delete(t.id);
            else state.vishnu.visited.add(t.id);
            persist();
            updateHeroStats();
            renderVishnuPlanner();
          },
        }, [
          el("span", { style: `font-weight:700; color:${isVis ? "var(--live)" : "var(--text-muted)"}; font-size:1.1rem;`, text: isVis ? "✓" : "○" }),
          el("span", { class: "seq-badge light", text: String(t.order).padStart(2, "0") }),
          el("div", { style: "flex:1;" }, [
            el("div", { style: "font-weight:600; font-size:0.92rem;", text: t.name }),
            el("div", { class: "muted", style: "font-size:0.78rem;", text: `${t.city}, ${t.state}` }),
          ]),
          state.vishnu.bookmarked.has(t.id) && el("span", { style: "color:var(--primary);", text: "★" }),
        ]);
      })
    );
  }

  function moveVishnuStop(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= state.vishnu.draftIds.length) return;
    const copy = [...state.vishnu.draftIds];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    state.vishnu.draftIds = copy;
    persist();
    renderVishnuPlanner();
  }

  // =========================================================================
  // SHAKTI SECTION (Explore, Map, Shakti Puja, Live & Stories, Yatra Planner)
  // =========================================================================
  function renderShaktiExplore() {
    const chipWrap = document.getElementById("shaktiRegionChips");
    if (!chipWrap) return;
    chipWrap.replaceChildren(
      ...SHAKTI_REGIONS.map((r) =>
        el("button", {
          class: `chip${state.shakti.region === r ? " active" : ""}`,
          text: r,
          onclick: () => { state.shakti.region = r; renderShaktiExplore(); },
        })
      )
    );

    const q = state.shakti.search.trim().toLowerCase();
    const filtered = S_TEMPLES.filter((t) => {
      const okR = state.shakti.region === "All" || t.region === state.shakti.region;
      const okQ = !q || [t.name, t.city, t.state, t.tagline, t.subtitle].some((s) => s.toLowerCase().includes(q));
      return okR && okQ;
    });

    document.getElementById("shaktiExploreHeading").textContent =
      state.shakti.region === "All" ? `${S_TEMPLES.length} Sacred Shakti Sanctuaries` : `${state.shakti.region} India Shakti Sanctuaries`;
    document.getElementById("shaktiCountLabel").textContent = `${filtered.length} shrine${filtered.length === 1 ? "" : "s"}`;
    document.getElementById("shaktiStotramVerse").textContent = SHAKTI_DATA.stotramInvocation;

    const grid = document.getElementById("shaktiGrid");
    if (!filtered.length) {
      grid.replaceChildren(
        el("div", { class: "panel-card", style: "grid-column:1/-1; text-align:center; padding:48px 20px;" }, [
          el("h3", { text: "No matching shrines", style: "margin:0 0 8px; font-size:1.7rem;" }),
          el("p", { class: "muted", text: `Clear your search or choose 'All' regions to view all ${S_TEMPLES.length} Shakti sanctuaries.` }),
        ])
      );
      return;
    }

    grid.replaceChildren(
      ...filtered.map((t) => {
        const isVis = state.shakti.visited.has(t.id);
        const isBm = state.shakti.bookmarked.has(t.id);
        const playingThis = state.audio.templeId === t.id && state.audio.playing;
        return el("article", { class: "temple-card", onclick: () => openModal(t.id) }, [
          el("div", { class: "card-media" }, [
            el("img", { src: t.heroImage, alt: `${t.name} temple in ${t.city}, ${t.state}`, loading: "lazy" }),
            el("div", { class: "card-media-scrim" }),
            el("div", { class: "card-top-badges" }, [
              el("span", { class: "seq-badge", text: String(t.order).padStart(2, "0") }),
              el("div", { style: "display:flex; gap:6px; align-items:center;" }, [
                (t.liveDarshan.status === "LIVE_24X7" || t.liveDarshan.status === "SEASONAL") && liveBadgeEl(t, true),
                el("button", {
                  type: "button",
                  class: `card-visit-btn${isVis ? " is-visited" : ""}`,
                  "aria-label": isVis ? `Mark ${t.name} as unvisited` : `Mark ${t.name} as visited`,
                  "aria-pressed": String(isVis),
                  title: isVis ? "Visited (click to undo)" : "Mark as visited",
                  text: "✓",
                  onclick: (e) => {
                    e.stopPropagation();
                    if (!requireLoginForTracking()) return;
                    if (state.shakti.visited.has(t.id)) { state.shakti.visited.delete(t.id); showToast(`Removed ${t.name} from visited`); }
                    else { state.shakti.visited.add(t.id); showToast(`Marked ${t.name} as visited ✓`); }
                    persist();
                    updateHeroStats();
                    renderShaktiExplore();
                  },
                }),
              ]),
            ]),
            el("div", { class: "card-title-overlay" }, [
              el("div", { class: "stotram-mini", text: t.stotramLine }),
              el("h3", { text: t.name }),
            ]),
          ]),
          el("div", { class: "card-body" }, [
            el("div", { class: "card-meta-row" }, [
              el("span", { text: `⌖ ${t.city}, ${t.state}` }),
              el("span", { class: "region-tag", text: t.region }),
            ]),
            el("p", { class: "card-tagline", text: t.tagline }),
            el("div", { class: "card-actions" }, [
              el("button", {
                class: "text-btn",
                text: playingThis ? "⏸ Playing story..." : `♪ ${t.audioChapters.length} chapters • ${t.gallery.length} photos`,
                onclick: (e) => { e.stopPropagation(); playTempleChapter(t.id, 0); },
              }),
              el("button", {
                class: "text-btn",
                "aria-label": isBm ? "Remove bookmark" : "Bookmark shrine",
                text: isBm ? "★ Saved" : "☆ Save",
                onclick: (e) => {
                  e.stopPropagation();
                  if (!requireLoginForTracking()) return;
                  if (state.shakti.bookmarked.has(t.id)) state.shakti.bookmarked.delete(t.id);
                  else state.shakti.bookmarked.add(t.id);
                  persist();
                  renderShaktiExplore();
                  updateHeroStats();
                },
              }),
            ]),
          ]),
        ]);
      })
    );
  }

  function renderShaktiMap() {
    const svg = document.getElementById("shaktiIndiaMapSvg");
    if (!svg || !S_TEMPLES.length) return;

    document.getElementById("shaktiMapRegionChips").replaceChildren(
      ...SHAKTI_REGIONS.map((r) =>
        el("button", {
          class: `chip${state.shakti.mapRegion === r ? " active" : ""}`,
          text: r,
          onclick: () => { state.shakti.mapRegion = r; renderShaktiMap(); },
        })
      )
    );
    document.getElementById("shaktiMapPresetChips").replaceChildren(
      ...SHAKTI_DATA.presets.map((p) =>
        el("button", {
          class: "chip",
          text: `${p.title} (${p.templeIds.length})`,
          onclick: () => {
            state.shakti.draftTitle = p.title;
            state.shakti.draftIds = [...p.templeIds];
            state.shakti.selectedMapId = p.templeIds[0];
            persist();
            showToast(`Loaded ${p.title}`);
            renderShaktiMap();
          },
        })
      )
    );

    renderBaseIndiaSvg(svg, {
      temples: S_TEMPLES,
      byId: S_BY_ID,
      draftIds: state.shakti.draftIds,
      visited: state.shakti.visited,
      selectedMapId: state.shakti.selectedMapId,
      mapRegion: state.shakti.mapRegion,
      onSelect: (id) => { state.shakti.selectedMapId = id; renderShaktiMap(); },
    });

    const sel = S_BY_ID[state.shakti.selectedMapId] || S_TEMPLES[0];
    renderMapSidePanel(document.getElementById("shaktiMapSelectedPanel"), sel, state.shakti, S_BY_ID);
  }

  let shaktiPujaRendered = false;
  function renderShaktiPuja() {
    const host = document.getElementById("shaktiPujaContent");
    const pg = SHAKTI_DATA.pujaGuide;
    if (!host || !pg) return;
    if (shaktiPujaRendered && host.childNodes.length > 0) return;

    host.textContent = "";

    const artShowcase = el("figure", { class: "rudra-art-showcase" }, [
      el("img", {
        src: "assets/shakti/kamakhya_2.jpg",
        alt: "Maa Kamakhya Devi Shrine atop Nilachal Hill in Assam",
        loading: "eager",
      }),
      el("figcaption", { class: "rudra-art-caption", text: "Śākta Arcanā — Caṇḍī Pāṭha, Kumkumārcana & Śrī Cakra Vidhi" }),
    ]);
    attach3DTilt(artShowcase);

    host.appendChild(
      el("header", { class: "rudra-hero-split" }, [
        el("div", { class: "rudra-hero-copy" }, [
          el("div", { class: "rudra-eyebrow", text: "Śākta Āgama & Purāṇic Upāsanā" }),
          el("h2", { class: "rudra-title", text: "Shakti Puja" }),
          el("div", { class: "rudra-sanskrit-sub", text: pg.sanskritHeading }),
          el("p", {
            class: "rudra-intro",
            text: pg.pithaTraditionNote || "Explore the sacred worship traditions of Adi Shakti across India — Chandi Path, Lalita Kumkumarchana, Shatachandi Yajña, and Sri Chakra Puja — plus official INR darshan & seva rates across 25 Devi sanctuaries.",
          }),
          el("div", { style: "margin-top:16px;" }, [
            el("button", {
              class: "rudra-cta-btn",
              type: "button",
              text: `Explore ${S_TEMPLES.length} Sanctuaries →`,
              onclick: () => switchView("shakti-explore"),
            }),
          ]),
        ]),
        artShowcase,
      ])
    );

    if (pg.invocationQuote) {
      host.appendChild(
        el("blockquote", { class: "rudra-quote-card" }, [
          el("div", { class: "rudra-quote-sanskrit", text: pg.invocationQuote.sanskrit }),
          el("div", { class: "rudra-quote-translit", text: pg.invocationQuote.transliteration }),
          el("div", { class: "rudra-quote-meaning", text: `“${pg.invocationQuote.meaning}”` }),
          el("footer", { class: "rudra-quote-source", text: `Source: ${pg.invocationQuote.source}` }),
        ])
      );
    }

    const ritualsPane = el("div", { class: "rudra-subpane", id: "shaktiPaneRituals", role: "tabpanel" });
    const feesPane = el("div", { class: "rudra-subpane", id: "shaktiPaneFees", role: "tabpanel", hidden: "hidden" });

    let activeSubtab = "rituals";
    const subBtns = {};
    function setSubtab(key) {
      activeSubtab = key;
      Object.entries(subBtns).forEach(([k, btn]) => {
        btn.classList.toggle("active", k === activeSubtab);
        btn.setAttribute("aria-selected", k === activeSubtab ? "true" : "false");
      });
      if (key === "rituals") {
        ritualsPane.removeAttribute("hidden");
        feesPane.setAttribute("hidden", "hidden");
      } else {
        feesPane.removeAttribute("hidden");
        ritualsPane.setAttribute("hidden", "hidden");
      }
    }

    subBtns.rituals = el("button", {
      class: "rudra-subtab-btn active",
      type: "button",
      role: "tab",
      "aria-selected": "true",
      text: "Rituals & Scripture",
      onclick: () => setSubtab("rituals"),
    });
    subBtns.fees = el("button", {
      class: "rudra-subtab-btn",
      type: "button",
      role: "tab",
      "aria-selected": "false",
      text: `Temple Fees (${pg.templeFees.length} Shrines)`,
      onclick: () => setSubtab("fees"),
    });

    host.appendChild(
      el("div", { class: "rudra-subtabs", role: "tablist", "aria-label": "Shakti Puja sections" }, [
        subBtns.rituals,
        subBtns.fees,
      ])
    );
    host.appendChild(ritualsPane);
    host.appendChild(feesPane);

    const ritualsGrid = el("div", { class: "rudra-cards-grid" });
    pg.rituals.forEach((rt) => {
      const card = el("article", { class: "rudra-3d-card" }, [
        el("div", { class: "rudra-card-top" }, [
          el("span", { class: "rudra-power-pill", text: rt.duration }),
          el("span", { class: "rudra-level-badge", text: rt.badge }),
        ]),
        el("div", { class: "rudra-card-title-row" }, [
          el("h3", { class: "rudra-card-title", text: rt.name }),
          el("span", { class: "rudra-card-sanskrit", text: rt.sanskrit }),
        ]),
        el("div", { class: "rudra-steps-label", text: "Key Observances" }),
        el("ol", { class: "rudra-steps" }, rt.highlights.map((h) => el("li", { text: h }))),
        el("div", { class: "rudra-card-ref", text: rt.reference }),
      ]);
      attach3DTilt(card);
      ritualsGrid.appendChild(card);
    });
    ritualsPane.appendChild(ritualsGrid);

    ritualsPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Primary Sources" }),
        el("h3", { text: "Vedic, Purāṇic & Śākta Tantra References" }),
      ])
    );
    const refsGrid = el("div", { class: "rudra-refs-grid" });
    pg.references.forEach((ref) => {
      refsGrid.appendChild(
        el("article", { class: "rudra-ref-card" }, [
          el("span", { class: "rudra-ref-cat", text: ref.category }),
          el("h4", { class: "rudra-ref-name", style: "margin:2px 0 0;", text: ref.textName }),
          el("div", { class: "rudra-ref-cite", text: ref.citation }),
          el("p", { class: "rudra-ref-detail", text: ref.detail }),
        ])
      );
    });
    ritualsPane.appendChild(refsGrid);

    ritualsPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Sacred Offerings" }),
        el("h3", { text: "Traditional Devi Offerings" }),
      ])
    );
    const offGrid = el("div", { class: "rudra-dravyas-grid" });
    pg.offerings.forEach((o) => {
      offGrid.appendChild(
        el("article", { class: "rudra-dravya-card" }, [
          el("div", { class: "rudra-dravya-top" }, [
            el("span", { class: "rudra-dravya-name", text: o.name }),
            el("span", { class: "rudra-dravya-sa", text: o.sanskrit }),
          ]),
          el("div", { class: "rudra-dravya-sym", text: o.symbol }),
          el("p", { class: "rudra-dravya-ben", text: o.benefit }),
        ])
      );
    });
    ritualsPane.appendChild(offGrid);

    feesPane.appendChild(
      el("div", { class: "rudra-subhead", style: "margin-top:4px;" }, [
        el("div", { class: "rudra-eyebrow", text: "Official Trust Tariffs & Free Entry (INR)" }),
        el("h3", { text: `Darshan & Puja Monetary Guide Across ${pg.templeFees.length} Shrines` }),
      ])
    );

    const feeTbody = el("tbody");
    pg.templeFees.forEach((tf) => {
      feeTbody.appendChild(
        el("tr", {}, [
          el("td", {}, [
            el("div", { class: "rudra-tbl-name", text: tf.name }),
            el("span", { style: "font-size:0.75rem; color:rgba(248,239,228,0.68);", text: tf.cityState }),
          ]),
          el("td", { text: tf.bookingMode }),
          el("td", { style: "color:#ffe3b0;", text: tf.darshanEntry }),
          el("td", { text: tf.specialPuja }),
          el("td", { text: tf.majorSeva }),
        ])
      );
    });
    feesPane.appendChild(
      el("div", { class: "rudra-table-wrap", style: "margin-bottom:20px;" }, [
        el("table", { class: "rudra-table", style: "min-width:860px;" }, [
          el("thead", {}, [
            el("tr", {}, [
              el("th", { text: "Shrine" }),
              el("th", { text: "Booking" }),
              el("th", { text: "Darshan Entry" }),
              el("th", { text: "Special Puja / Archana" }),
              el("th", { text: "Major Sevas" }),
            ]),
          ]),
          feeTbody,
        ]),
      ])
    );

    let activeMode = "all";
    let searchTerm = "";
    const controls = el("div", { class: "rudra-fee-controls" });
    const pillsWrap = el("div", { class: "rudra-filter-pills", role: "group", "aria-label": "Filter Shakti shrines" });
    const searchInput = el("input", { class: "rudra-fee-search", type: "search", placeholder: "Search shrine or state…", "aria-label": "Search Shakti fee details" });
    const feeGrid = el("div", { class: "rudra-fee-grid" });

    function renderSFees() {
      feeGrid.textContent = "";
      const q = searchTerm.trim().toLowerCase();
      const matches = pg.templeFees.filter((tf) => {
        const modeOk = activeMode === "all" || tf.modeKey === activeMode;
        if (!modeOk) return false;
        if (!q) return true;
        return `${tf.name} ${tf.cityState} ${tf.trustName} ${tf.bookingMode}`.toLowerCase().includes(q);
      });
      if (!matches.length) {
        feeGrid.appendChild(el("div", { class: "rudra-fee-empty", text: "No shrine matches that filter." }));
        return;
      }
      matches.forEach((tf) => {
        const badgeClass = tf.modeKey === "online" ? "mode-online" : "mode-onsite";
        const actions = [
          el("a", {
            class: "rudra-link-btn primary",
            href: safeUrl(tf.officialUrl),
            target: "_blank",
            rel: "noopener noreferrer",
            text: `${tf.officialLabel} ↗`,
          }),
        ];
        if (S_BY_ID[tf.id]) {
          actions.push(
            el("button", { class: "rudra-link-btn secondary", type: "button", text: "Temple Guide", onclick: () => openModal(tf.id, "overview") })
          );
        }
        feeGrid.appendChild(
          el("article", { class: "rudra-temple-card" }, [
            el("div", { class: "rudra-temple-head" }, [
              el("div", {}, [
                el("h4", { class: "rudra-temple-name", text: tf.name }),
                el("div", { class: "rudra-temple-loc", text: tf.cityState }),
                el("div", { class: "rudra-temple-trust", text: tf.trustName }),
              ]),
              el("span", { class: `rudra-mode-badge ${badgeClass}`, text: tf.bookingMode }),
            ]),
            el("div", { class: "rudra-fee-rows" }, [
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-k", text: "Darshan Entry" }), el("span", { class: "rudra-fee-v", text: tf.darshanEntry })]),
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-k", text: "Special Puja" }), el("span", { class: "rudra-fee-v", text: tf.specialPuja })]),
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-k", text: "Major Sevas" }), el("span", { class: "rudra-fee-v", text: tf.majorSeva })]),
            ]),
            el("p", { class: "rudra-temple-notes", text: tf.notes }),
            el("div", { class: "rudra-temple-actions" }, actions),
          ])
        );
      });
    }

    const pillDefs = [
      { key: "all", label: `All ${pg.templeFees.length} Shrines` },
      { key: "online", label: "Official Online Portal" },
      { key: "onsite", label: "On-Site / Free Queue" },
    ];
    const pillEls = [];
    pillDefs.forEach((pd) => {
      const btn = el("button", {
        class: `rudra-filter-pill${pd.key === "all" ? " active" : ""}`,
        type: "button",
        text: pd.label,
        onclick: () => {
          activeMode = pd.key;
          pillEls.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          renderSFees();
        },
      });
      pillEls.push(btn);
      pillsWrap.appendChild(btn);
    });
    searchInput.addEventListener("input", (e) => { searchTerm = e.target.value; renderSFees(); });
    controls.appendChild(pillsWrap);
    controls.appendChild(searchInput);
    feesPane.appendChild(controls);
    feesPane.appendChild(feeGrid);
    renderSFees();

    feesPane.appendChild(
      el("div", {
        class: "rudra-disclaimer-box",
        text: "Important notice: Almost all Shakti Pīṭhas and Devi temples across India welcome devotees with completely free general queue entry. Never pay unauthorized middlemen in temple lanes; verify any optional ropeway or pass exclusively through official trust counters.",
      })
    );

    shaktiPujaRendered = true;
  }

  function renderShaktiLiveAudio() {
    const grid = document.getElementById("shaktiLiveAudioGrid");
    if (!grid) return;
    document.getElementById("shaktiSegLiveBtn").classList.toggle("active", state.shakti.liveSubTab === "live");
    document.getElementById("shaktiSegAudioBtn").classList.toggle("active", state.shakti.liveSubTab === "audio");
    document.getElementById("shaktiHubSpeedBtn").textContent = `Speed: ${state.audio.rate}×`;
    syncLangSwitchers();

    if (state.shakti.liveSubTab === "live") {
      const rank = { LIVE_24X7: 0, SEASONAL: 1, TIMED_AARTI: 2, FESTIVAL_ONLY: 2, UNAVAILABLE: 3 };
      const sorted = [...S_TEMPLES].sort((a, b) => (rank[a.liveDarshan.status] ?? 3) - (rank[b.liveDarshan.status] ?? 3));
      grid.replaceChildren(
        ...sorted.map((t) =>
          el("div", { class: "list-card" }, [
            el("div", { class: "list-card-head" }, [
              el("img", { src: t.heroImage, alt: t.name, class: "thumb-sm" }),
              el("div", { style: "flex:1; min-width:0;" }, [
                el("div", { style: "display:flex; gap:6px; align-items:center; flex-wrap:wrap;" }, [
                  el("span", { class: "seq-badge light", text: String(t.order).padStart(2, "0") }),
                  liveBadgeEl(t),
                ]),
                el("h3", { style: "margin:4px 0 0; font-size:1.45rem;", text: t.name }),
                el("div", { class: "muted", style: "font-size:0.82rem;", text: `${t.city}, ${t.state}` }),
              ]),
            ]),
            el("div", { style: "font-size:0.88rem; font-weight:600;", text: t.liveDarshan.timingNote }),
            el("div", { class: "muted", style: "font-size:0.84rem;", text: t.liveDarshan.channelNote }),
            el("div", { class: "btn-row", style: "margin-top:4px;" }, [
              t.liveDarshan.streamUrl
                ? el("a", {
                    class: "btn btn-primary",
                    style: "flex:1;",
                    href: safeUrl(t.liveDarshan.streamUrl),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    text: t.liveDarshan.status === "LIVE_24X7" ? "Watch Official Live ↗" : "Official Portal ↗",
                  })
                : el("span", { class: "muted", style: "font-size:0.83rem;", text: "No continuous official webcam stream" }),
              el("button", { class: "btn btn-outline", text: "Details", onclick: () => openModal(t.id) }),
            ]),
          ])
        )
      );
    } else {
      const isDev = state.audio.lang === "hi" || state.audio.lang === "mr";
      grid.replaceChildren(
        ...S_TEMPLES.map((t) => {
          const isActive = state.audio.templeId === t.id;
          const isPlaying = isActive && state.audio.playing;
          const ch = t.audioChapters[isActive ? state.audio.chapterIdx : 0];
          const loc = chapterText(ch);
          return el("div", { class: "list-card", style: isActive ? "border-color:var(--primary);" : "" }, [
            el("div", { class: "list-card-head" }, [
              el("button", {
                class: "icon-btn",
                style: `width:48px; height:48px; flex-shrink:0; background:${isPlaying ? "var(--primary)" : "var(--secondary-soft)"}; color:${isPlaying ? "var(--primary-on)" : "var(--secondary-on)"};`,
                text: isPlaying ? "⏸" : "▶",
                "aria-label": isPlaying ? `Pause ${t.name}` : `Play ${t.name}`,
                onclick: () => playTempleChapter(t.id, isActive ? state.audio.chapterIdx : 0),
              }),
              el("div", { style: "flex:1; min-width:0;" }, [
                el("h3", { style: "margin:0; font-size:1.4rem;", text: `${String(t.order).padStart(2, "0")} • ${t.name}` }),
                el("div", {
                  class: `muted${isDev ? " chapter-devanagari" : ""}`,
                  style: "font-size:0.84rem;",
                  text: isActive ? `Ch. ${ch.number}: ${loc.title}` : `${t.audioChapters.length} chapters • ${AUDIO_LANGS[state.audio.lang].short} • ${t.city}`,
                }),
              ]),
              el("button", { class: "text-btn", text: "Chapters →", onclick: () => openModal(t.id, "media") }),
            ]),
          ]);
        })
      );
    }
  }

  function renderShaktiPlanner() {
    if (window.ADHYATMA_YATRA_PLANNER) window.ADHYATMA_YATRA_PLANNER.renderScope("shakti", "mpHostShakti");
    const pct = Math.round((state.shakti.visited.size / Math.max(1, S_TEMPLES.length)) * 100);
    document.getElementById("shaktiProgressTitle").textContent = `${state.shakti.visited.size} of ${S_TEMPLES.length} Shakti Shrines Visited`;
    document.getElementById("shaktiProgressSub").textContent = `${state.shakti.bookmarked.size} bookmarked for future yatras`;
    document.getElementById("shaktiProgressPct").textContent = `${pct}%`;
    document.getElementById("shaktiProgressBar").style.width = `${pct}%`;
    document.getElementById("shaktiTripTitleInput").value = state.shakti.draftTitle;

    const totalKm = totalRouteKm(state.shakti.draftIds, S_BY_ID);
    document.getElementById("shaktiDraftTripSummary").textContent =
      state.shakti.draftIds.length >= 2
        ? `${state.shakti.draftIds.length} stops • Est. ~${totalKm} km • ${formatHours(totalKm)} driving`
        : state.shakti.draftIds.length === 1
          ? "1 stop selected — add another shrine to compute driving distance."
          : "No stops yet — load a curated circuit below or add from Explore / Map.";

    const stopsWrap = document.getElementById("shaktiDraftStopsList");
    stopsWrap.replaceChildren();
    state.shakti.draftIds.forEach((id, idx) => {
      const t = S_BY_ID[id];
      if (!t) return;
      stopsWrap.appendChild(
        el("div", { class: "stop-row" }, [
          el("span", { class: "stop-num", text: String(idx + 1) }),
          el("div", { style: "flex:1; min-width:0; cursor:pointer;", onclick: () => openModal(t.id) }, [
            el("div", { style: "font-weight:700;", text: t.name }),
            el("div", { class: "muted", style: "font-size:0.82rem;", text: `${t.city}, ${t.state}` }),
          ]),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "↑", disabled: idx === 0, onclick: () => { moveShaktiStop(idx, -1); }, "aria-label": "Move up" }),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "↓", disabled: idx === state.shakti.draftIds.length - 1, onclick: () => { moveShaktiStop(idx, 1); }, "aria-label": "Move down" }),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "✕", onclick: () => toggleInDraft(t.id), "aria-label": "Remove stop" }),
        ])
      );
      if (idx < state.shakti.draftIds.length - 1) {
        const next = S_BY_ID[state.shakti.draftIds[idx + 1]];
        if (next) {
          const leg = roadKm(t, next);
          stopsWrap.appendChild(el("div", { class: "leg-indicator", text: `↓ ~${leg} km • ${formatHours(leg)} estimate` }));
        }
      }
    });

    document.getElementById("shaktiPresetsList").replaceChildren(
      ...SHAKTI_DATA.presets.map((p) =>
        el("div", { class: "portal-link", style: "cursor:pointer;", onclick: () => {
          if (!requireLoginForTracking()) return;
          state.shakti.draftTitle = p.title;
          state.shakti.draftIds = [...p.templeIds];
          persist();
          showToast(`Loaded ${p.title}`);
          renderShaktiPlanner();
        } }, [
          el("div", {}, [
            el("div", { class: "section-eyebrow", text: p.durationLabel }),
            el("div", { style: "font-weight:700;", text: p.title }),
            el("div", { class: "muted", style: "font-size:0.83rem;", text: p.subtitle }),
          ]),
          el("span", { style: "color:var(--primary); font-weight:700;", text: "Load →" }),
        ])
      )
    );

    const savedWrap = document.getElementById("shaktiSavedTripsList");
    if (!state.shakti.savedTrips.length) {
      savedWrap.replaceChildren(el("p", { class: "muted", style: "margin:0; font-size:0.9rem;", text: "Save your custom route above to keep it in your browser." }));
    } else {
      savedWrap.replaceChildren(
        ...state.shakti.savedTrips.map((trip) =>
          el("div", { class: "portal-link" }, [
            el("div", { style: "flex:1; cursor:pointer;", onclick: () => {
              state.shakti.draftTitle = trip.title;
              state.shakti.draftIds = [...trip.stopIds];
              persist();
              showToast(`Loaded '${trip.title}'`);
              renderShaktiPlanner();
            } }, [
              el("div", { style: "font-weight:700;", text: trip.title }),
              el("div", { class: "muted", style: "font-size:0.82rem;", text: `${trip.stopIds.length} stops • ~${totalRouteKm(trip.stopIds, S_BY_ID)} km` }),
            ]),
            el("button", { class: "text-btn", style: "color:var(--danger);", text: "Delete", onclick: () => {
              state.shakti.savedTrips = state.shakti.savedTrips.filter((s) => s.id !== trip.id);
              persist();
              renderShaktiPlanner();
            } }),
          ])
        )
      );
    }

    document.getElementById("shaktiChecklistContainer").replaceChildren(
      ...S_TEMPLES.map((t) => {
        const isVis = state.shakti.visited.has(t.id);
        return el("div", {
          class: `checklist-row${isVis ? " visited" : ""}`,
          onclick: () => {
            if (!requireLoginForTracking()) return;
            if (state.shakti.visited.has(t.id)) state.shakti.visited.delete(t.id);
            else state.shakti.visited.add(t.id);
            persist();
            updateHeroStats();
            renderShaktiPlanner();
          },
        }, [
          el("span", { style: `font-weight:700; color:${isVis ? "var(--live)" : "var(--text-muted)"}; font-size:1.1rem;`, text: isVis ? "✓" : "○" }),
          el("span", { class: "seq-badge light", text: String(t.order).padStart(2, "0") }),
          el("div", { style: "flex:1;" }, [
            el("div", { style: "font-weight:600; font-size:0.92rem;", text: t.name }),
            el("div", { class: "muted", style: "font-size:0.78rem;", text: `${t.city}, ${t.state}` }),
          ]),
          state.shakti.bookmarked.has(t.id) && el("span", { style: "color:var(--primary);", text: "★" }),
        ]);
      })
    );
  }

  function moveShaktiStop(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= state.shakti.draftIds.length) return;
    const copy = [...state.shakti.draftIds];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    state.shakti.draftIds = copy;
    persist();
    renderShaktiPlanner();
  }

  // =========================================================================
  // GANAPATI SECTION (Explore, Map, Ashtavinayak Yatra, Ganesh Puja, Live & Stories, Yatra Planner)
  // =========================================================================
  function renderGanapatiExplore() {
    const chipWrap = document.getElementById("ganapatiRegionChips");
    if (!chipWrap) return;
    chipWrap.replaceChildren(
      ...GANAPATI_REGIONS.map((r) =>
        el("button", {
          class: `chip${state.ganapati.region === r ? " active" : ""}`,
          text: r,
          onclick: () => { state.ganapati.region = r; renderGanapatiExplore(); },
        })
      )
    );

    const q = state.ganapati.search.trim().toLowerCase();
    const filtered = G_TEMPLES.filter((t) => {
      const okR = state.ganapati.region === "All" || t.region === state.ganapati.region;
      const okQ = !q || [t.name, t.city, t.state, t.tagline, t.subtitle].some((s) => s.toLowerCase().includes(q));
      return okR && okQ;
    });

    document.getElementById("ganapatiExploreHeading").textContent =
      state.ganapati.region === "All" ? `${G_TEMPLES.length} Sacred Ganapati Sanctuaries` : `${state.ganapati.region} India Ganapati Sanctuaries`;
    document.getElementById("ganapatiCountLabel").textContent = `${filtered.length} shrine${filtered.length === 1 ? "" : "s"}`;
    document.getElementById("ganapatiStotramVerse").textContent = GANAPATI_DATA.stotramInvocation;

    const grid = document.getElementById("ganapatiGrid");
    if (!filtered.length) {
      grid.replaceChildren(
        el("div", { class: "panel-card", style: "grid-column:1/-1; text-align:center; padding:48px 20px;" }, [
          el("h3", { text: "No matching shrines", style: "margin:0 0 8px; font-size:1.7rem;" }),
          el("p", { class: "muted", text: `Clear your search or choose 'All' regions to view all ${G_TEMPLES.length} Ganapati sanctuaries.` }),
        ])
      );
      return;
    }

    grid.replaceChildren(
      ...filtered.map((t) => {
        const isVis = state.ganapati.visited.has(t.id);
        const isBm = state.ganapati.bookmarked.has(t.id);
        const playingThis = state.audio.templeId === t.id && state.audio.playing;
        return el("article", { class: "temple-card", onclick: () => openModal(t.id) }, [
          el("div", { class: "card-media" }, [
            el("img", { src: t.heroImage, alt: `${t.name} temple in ${t.city}, ${t.state}`, loading: "lazy" }),
            el("div", { class: "card-media-scrim" }),
            el("div", { class: "card-top-badges" }, [
              el("span", { class: "seq-badge", text: String(t.order).padStart(2, "0") }),
              el("div", { style: "display:flex; gap:6px; align-items:center;" }, [
                t.ashtavinayakOrder && el("span", { class: "seq-badge", style: "background:rgba(244,168,67,0.92); color:#1d1007;", text: `Ashtavinayak #${t.ashtavinayakOrder}` }),
                (t.liveDarshan.status === "LIVE_24X7" || t.liveDarshan.status === "SEASONAL") && liveBadgeEl(t, true),
                el("button", {
                  type: "button",
                  class: `card-visit-btn${isVis ? " is-visited" : ""}`,
                  "aria-label": isVis ? `Mark ${t.name} as unvisited` : `Mark ${t.name} as visited`,
                  "aria-pressed": String(isVis),
                  title: isVis ? "Visited (click to undo)" : "Mark as visited",
                  text: "✓",
                  onclick: (e) => {
                    e.stopPropagation();
                    if (!requireLoginForTracking()) return;
                    if (state.ganapati.visited.has(t.id)) { state.ganapati.visited.delete(t.id); showToast(`Removed ${t.name} from visited`); }
                    else { state.ganapati.visited.add(t.id); showToast(`Marked ${t.name} as visited ✓`); }
                    persist();
                    updateHeroStats();
                    renderGanapatiExplore();
                  },
                }),
              ]),
            ]),
            el("div", { class: "card-title-overlay" }, [
              el("div", { class: "stotram-mini", text: t.stotramLine }),
              el("h3", { text: t.name }),
            ]),
          ]),
          el("div", { class: "card-body" }, [
            el("div", { class: "card-meta-row" }, [
              el("span", { text: `⌖ ${t.city}, ${t.state}` }),
              el("span", { class: "region-tag", text: t.region }),
            ]),
            el("p", { class: "card-tagline", text: t.tagline }),
            el("div", { class: "card-actions" }, [
              el("button", {
                class: "text-btn",
                text: playingThis ? "⏸ Playing story..." : `♪ ${t.audioChapters.length} chapters • ${t.gallery.length} photos`,
                onclick: (e) => { e.stopPropagation(); playTempleChapter(t.id, 0); },
              }),
              el("button", {
                class: "text-btn",
                "aria-label": isBm ? "Remove bookmark" : "Bookmark shrine",
                text: isBm ? "★ Saved" : "☆ Save",
                onclick: (e) => {
                  e.stopPropagation();
                  if (!requireLoginForTracking()) return;
                  if (state.ganapati.bookmarked.has(t.id)) state.ganapati.bookmarked.delete(t.id);
                  else state.ganapati.bookmarked.add(t.id);
                  persist();
                  renderGanapatiExplore();
                  updateHeroStats();
                },
              }),
            ]),
          ]),
        ]);
      })
    );
  }

  function renderGanapatiMap() {
    const svg = document.getElementById("ganapatiIndiaMapSvg");
    if (!svg || !G_TEMPLES.length) return;

    document.getElementById("ganapatiMapRegionChips").replaceChildren(
      ...GANAPATI_REGIONS.map((r) =>
        el("button", {
          class: `chip${state.ganapati.mapRegion === r ? " active" : ""}`,
          text: r,
          onclick: () => { state.ganapati.mapRegion = r; renderGanapatiMap(); },
        })
      )
    );
    document.getElementById("ganapatiMapPresetChips").replaceChildren(
      ...GANAPATI_DATA.presets.map((p) =>
        el("button", {
          class: "chip",
          text: `${p.title} (${p.templeIds.length})`,
          onclick: () => {
            state.ganapati.draftTitle = p.title;
            state.ganapati.draftIds = [...p.templeIds];
            state.ganapati.selectedMapId = p.templeIds[0];
            persist();
            showToast(`Loaded ${p.title}`);
            renderGanapatiMap();
          },
        })
      )
    );

    renderBaseIndiaSvg(svg, {
      temples: G_TEMPLES,
      byId: G_BY_ID,
      draftIds: state.ganapati.draftIds,
      visited: state.ganapati.visited,
      selectedMapId: state.ganapati.selectedMapId,
      mapRegion: state.ganapati.mapRegion,
      onSelect: (id) => { state.ganapati.selectedMapId = id; renderGanapatiMap(); },
    });

    const sel = G_BY_ID[state.ganapati.selectedMapId] || G_TEMPLES[0];
    renderMapSidePanel(document.getElementById("ganapatiMapSelectedPanel"), sel, state.ganapati, G_BY_ID);
  }

  function renderAshtavinayak() {
    const host = document.getElementById("ashtavinayakContent");
    const ag = GANAPATI_DATA.ashtavinayakGuide;
    if (!host || !ag) return;

    host.textContent = "";

    const artShowcase = el("figure", { class: "rudra-art-showcase" }, [
      el("img", {
        src: "assets/ganapati/morgaon_1.jpg",
        alt: "Shree Mayureshwar Mandir at Morgaon, the starting and concluding shrine of Maharashtra Ashtavinayak Yatra",
        loading: "eager",
      }),
      el("figcaption", { class: "rudra-art-caption", text: "Morgaon to Ranjangaon & Return • Eight Swayambhu Shrines" }),
    ]);
    attach3DTilt(artShowcase);

    const ashtavinayakStops = G_TEMPLES.filter((t) => Number.isFinite(t.ashtavinayakOrder)).sort(
      (a, b) => a.ashtavinayakOrder - b.ashtavinayakOrder
    );
    const ashtaIds = ashtavinayakStops.map((t) => t.id);

    host.appendChild(
      el("header", { class: "rudra-hero-split" }, [
        el("div", { class: "rudra-hero-copy" }, [
          el("div", { class: "rudra-eyebrow", text: "Maharashtra Parikrama • 8 Swayambhu Shrines" }),
          el("h2", { class: "rudra-title", text: "Ashtavinayak Yatra" }),
          el("div", { class: "rudra-sanskrit-sub", text: ag.sanskritTitle }),
          el("p", { class: "rudra-intro", text: ag.intro }),
          el("div", { class: "btn-row", style: "margin-top:16px;" }, [
            el("button", {
              class: "rudra-cta-btn",
              type: "button",
              text: "Load 8-Stop Ashtavinayak Parikrama into Planner →",
              onclick: () => {
                state.ganapati.draftTitle = "Ashtavinayak Yatra (Shastric Parikrama)";
                state.ganapati.draftIds = [...ashtaIds];
                state.ganapati.selectedMapId = ashtaIds[0] || "morgaon";
                persist();
                showToast("Loaded all 8 Ashtavinayak shrines into Planner");
                switchView("ganapati-yatra");
              },
            }),
            el("button", {
              class: "rudra-link-btn secondary",
              type: "button",
              text: "View Map Loop",
              onclick: () => {
                state.ganapati.draftTitle = "Ashtavinayak Yatra (Shastric Parikrama)";
                state.ganapati.draftIds = [...ashtaIds];
                state.ganapati.mapRegion = "West";
                state.ganapati.selectedMapId = ashtaIds[0] || "morgaon";
                persist();
                switchView("ganapati-map");
              },
            }),
          ]),
        ]),
        artShowcase,
      ])
    );

    if (ag.puranaQuote) {
      host.appendChild(
        el("blockquote", { class: "rudra-quote-card" }, [
          el("div", { class: "rudra-quote-sanskrit", text: ag.puranaQuote.sanskrit }),
          el("div", { class: "rudra-quote-translit", text: ag.puranaQuote.transliteration }),
          el("div", { class: "rudra-quote-meaning", text: `“${ag.puranaQuote.meaning}”` }),
          el("footer", { class: "rudra-quote-source", text: `Source: ${ag.puranaQuote.source}` }),
        ])
      );
    }

    if (Array.isArray(ag.quickFacts) && ag.quickFacts.length) {
      host.appendChild(
        el(
          "div",
          { class: "ashtavinayak-facts-grid" },
          ag.quickFacts.map((f) =>
            el("div", { class: "ashta-fact-box" }, [
              el("div", { class: "ashta-fact-k", text: f.label }),
              el("div", { class: "ashta-fact-v", text: f.value }),
            ])
          )
        )
      );
    }

    host.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Shastric Parikrama Order (1 → 8 → 1)" }),
        el("h3", { text: "The Eight Swayambhu Shrines of Maharashtra" }),
      ])
    );

    const stopsGrid = el("div", { class: "ashtavinayak-stops-grid" });
    ashtavinayakStops.forEach((t, idx) => {
      const nextStop = ashtavinayakStops[(idx + 1) % ashtavinayakStops.length];
      const legToNext = nextStop ? roadKm(t, nextStop) : 0;
      const isVis = state.ganapati.visited.has(t.id);
      const inRoute = state.ganapati.draftIds.includes(t.id);
      stopsGrid.appendChild(
        el("article", { class: "ashta-stop-card", onclick: () => openModal(t.id) }, [
          el("div", { class: "ashta-stop-media" }, [
            el("img", { src: t.heroImage, alt: `${t.name} in ${t.city}, Maharashtra`, loading: "lazy" }),
            el("div", { class: "ashta-stop-scrim" }),
            el("div", { class: "ashta-stop-top" }, [
              el("span", { class: "ashta-order-pill", text: `Stop ${t.ashtavinayakOrder} of 8` }),
              el("span", { class: "ashta-trunk-pill", text: t.trunkSide || "Swayambhu" }),
            ]),
            el("div", { class: "ashta-stop-titlebar" }, [
              el("h4", { text: t.name }),
            ]),
          ]),
          el("div", { class: "ashta-stop-body" }, [
            el("div", {
              class: "ashta-stop-meta",
              text: `${t.city}, ${t.state} • ${t.riverBasin || "Sahyadri–Deccan"}${isVis ? " • ✓ Visited" : ""}`,
            }),
            el("p", { class: "ashta-stop-desc", text: t.tagline }),
            el("div", { class: "muted", style: "font-size:0.78rem; color:rgba(248,239,228,0.74);", text: `Darshan: ${t.travelGuide.darshanTimings} • Next (${nextStop.city}): ~${legToNext} km` }),
            el("div", { class: "rudra-temple-actions" }, [
              el("button", {
                class: "rudra-link-btn primary",
                type: "button",
                text: "Temple Guide & Audio",
                onclick: (e) => { e.stopPropagation(); openModal(t.id, "overview"); },
              }),
              el("button", {
                class: "rudra-link-btn secondary",
                type: "button",
                text: inRoute ? "✓ In Route" : "+ Add to Route",
                onclick: (e) => { e.stopPropagation(); toggleInDraft(t.id); },
              }),
            ]),
          ]),
        ])
      );
    });
    host.appendChild(stopsGrid);

    host.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Recommended Travel Schedules" }),
        el("h3", { text: "2-Day Weekend vs. 3-Day Peaceful Itineraries" }),
      ])
    );

    const routeCards = el("div", { class: "ashta-route-cards" });
    (ag.routePlans || []).forEach((rp) => {
      const card = el("article", { class: "rudra-3d-card" }, [
        el("div", { class: "rudra-card-top" }, [
          el("span", { class: "rudra-power-pill", text: rp.badge }),
        ]),
        el("h3", { class: "rudra-card-title", style: "font-size:1.58rem;", text: rp.title }),
        el("div", { class: "muted", style: "font-size:0.84rem; color:#ffd996; margin:4px 0 12px;", text: rp.summary }),
        el("ol", { class: "rudra-steps" }, rp.days.map((d) => el("li", { text: d }))),
      ]);
      attach3DTilt(card);
      routeCards.appendChild(card);
    });
    host.appendChild(routeCards);

    if (Array.isArray(ag.pilgrimNotes) && ag.pilgrimNotes.length) {
      host.appendChild(
        el("div", { class: "rudra-disclaimer-box" }, [
          el("strong", { style: "display:block; margin-bottom:6px; color:#ffe3b0;", text: "Essential Maharashtra Ashtavinayak Pilgrim Advisories:" }),
          el("ul", { style: "margin:0; padding-left:18px; display:flex; flex-direction:column; gap:5px;" }, ag.pilgrimNotes.map((n) => el("li", { text: n }))),
        ])
      );
    }
  }

  let ganapatiPujaRendered = false;
  function renderGanapatiPuja() {
    const host = document.getElementById("ganapatiPujaContent");
    const pg = GANAPATI_DATA.pujaGuide;
    if (!host || !pg) return;
    if (ganapatiPujaRendered && host.childNodes.length > 0) return;

    host.textContent = "";

    const artShowcase = el("figure", { class: "rudra-art-showcase" }, [
      el("img", {
        src: "assets/ganapati/siddhivinayak_mumbai_1.jpg",
        alt: "Shree Siddhivinayak Ganapati Temple in Prabhadevi, Mumbai",
        loading: "eager",
      }),
      el("figcaption", { class: "rudra-art-caption", text: "Gāṇapatya Arcanā — Atharvaśīrṣa, Dūrvā Abhiṣeka & Saṅkaṣṭī Vrat" }),
    ]);
    attach3DTilt(artShowcase);

    host.appendChild(
      el("header", { class: "rudra-hero-split" }, [
        el("div", { class: "rudra-hero-copy" }, [
          el("div", { class: "rudra-eyebrow", text: "Atharvaveda, Mudgala Purāṇa & Āgama Vidhi" }),
          el("h2", { class: "rudra-title", text: "Ganesh Puja" }),
          el("div", { class: "rudra-sanskrit-sub", text: pg.sanskritHeading }),
          el("p", {
            class: "rudra-intro",
            text: pg.traditionNote || "Explore authentic Ganapati rituals across India — Atharvashirsha Sahasravartan, Panchamrit Durva Abhishek, Sankashti Vrat, and Ashtadravya Ganapati Homam — alongside official INR pass & puja tariffs across 25 shrines.",
          }),
          el("div", { class: "btn-row", style: "margin-top:16px;" }, [
            el("button", {
              class: "rudra-cta-btn",
              type: "button",
              text: `Explore ${G_TEMPLES.length} Sanctuaries →`,
              onclick: () => switchView("ganapati-explore"),
            }),
            el("button", {
              class: "rudra-link-btn secondary",
              type: "button",
              text: "Ashtavinayak Yatra →",
              onclick: () => switchView("ganapati-ashtavinayak"),
            }),
          ]),
        ]),
        artShowcase,
      ])
    );

    if (pg.invocationQuote) {
      host.appendChild(
        el("blockquote", { class: "rudra-quote-card" }, [
          el("div", { class: "rudra-quote-sanskrit", text: pg.invocationQuote.sanskrit }),
          el("div", { class: "rudra-quote-translit", text: pg.invocationQuote.transliteration }),
          el("div", { class: "rudra-quote-meaning", text: `“${pg.invocationQuote.meaning}”` }),
          el("footer", { class: "rudra-quote-source", text: `Source: ${pg.invocationQuote.source}` }),
        ])
      );
    }

    const ritualsPane = el("div", { class: "rudra-subpane", id: "ganapatiPaneRituals", role: "tabpanel" });
    const feesPane = el("div", { class: "rudra-subpane", id: "ganapatiPaneFees", role: "tabpanel", hidden: "hidden" });

    let activeSubtab = "rituals";
    const subBtns = {};
    function setSubtab(key) {
      activeSubtab = key;
      Object.entries(subBtns).forEach(([k, btn]) => {
        btn.classList.toggle("active", k === activeSubtab);
        btn.setAttribute("aria-selected", k === activeSubtab ? "true" : "false");
      });
      if (key === "rituals") {
        ritualsPane.removeAttribute("hidden");
        feesPane.setAttribute("hidden", "hidden");
      } else {
        feesPane.removeAttribute("hidden");
        ritualsPane.setAttribute("hidden", "hidden");
      }
    }

    subBtns.rituals = el("button", {
      class: "rudra-subtab-btn active",
      type: "button",
      role: "tab",
      "aria-selected": "true",
      text: "Rituals & Scripture",
      onclick: () => setSubtab("rituals"),
    });
    subBtns.fees = el("button", {
      class: "rudra-subtab-btn",
      type: "button",
      role: "tab",
      "aria-selected": "false",
      text: `Temple Fees (${pg.templeFees.length} Shrines)`,
      onclick: () => setSubtab("fees"),
    });

    host.appendChild(
      el("div", { class: "rudra-subtabs", role: "tablist", "aria-label": "Ganapati Puja sections" }, [
        subBtns.rituals,
        subBtns.fees,
      ])
    );
    host.appendChild(ritualsPane);
    host.appendChild(feesPane);

    const ritualsGrid = el("div", { class: "rudra-cards-grid" });
    pg.rituals.forEach((rt) => {
      const card = el("article", { class: "rudra-3d-card" }, [
        el("div", { class: "rudra-card-top" }, [
          el("span", { class: "rudra-power-pill", text: rt.duration }),
          el("span", { class: "rudra-level-badge", text: rt.badge }),
        ]),
        el("div", { class: "rudra-card-title-row" }, [
          el("h3", { class: "rudra-card-title", text: rt.name }),
          el("span", { class: "rudra-card-sanskrit", text: rt.sanskrit }),
        ]),
        el("div", { class: "rudra-steps-label", text: "Key Observances" }),
        el("ol", { class: "rudra-steps" }, rt.highlights.map((h) => el("li", { text: h }))),
        el("div", { class: "rudra-card-ref", text: rt.reference }),
      ]);
      attach3DTilt(card);
      ritualsGrid.appendChild(card);
    });
    ritualsPane.appendChild(ritualsGrid);

    ritualsPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Primary Sources" }),
        el("h3", { text: "Vedic, Purāṇic & Gāṇapatya References" }),
      ])
    );
    const refsGrid = el("div", { class: "rudra-refs-grid" });
    pg.references.forEach((ref) => {
      refsGrid.appendChild(
        el("article", { class: "rudra-ref-card" }, [
          el("span", { class: "rudra-ref-cat", text: ref.category }),
          el("h4", { class: "rudra-ref-name", style: "margin:2px 0 0;", text: ref.textName }),
          el("div", { class: "rudra-ref-cite", text: ref.citation }),
          el("p", { class: "rudra-ref-detail", text: ref.detail }),
        ])
      );
    });
    ritualsPane.appendChild(refsGrid);

    ritualsPane.appendChild(
      el("div", { class: "rudra-subhead" }, [
        el("div", { class: "rudra-eyebrow", text: "Sacred Offerings" }),
        el("h3", { text: "Traditional Ganapati Offerings" }),
      ])
    );
    const offGrid = el("div", { class: "rudra-dravyas-grid" });
    pg.offerings.forEach((o) => {
      offGrid.appendChild(
        el("article", { class: "rudra-dravya-card" }, [
          el("div", { class: "rudra-dravya-top" }, [
            el("span", { class: "rudra-dravya-name", text: o.name }),
            el("span", { class: "rudra-dravya-sa", text: o.sanskrit }),
          ]),
          el("div", { class: "rudra-dravya-sym", text: o.symbol }),
          el("p", { class: "rudra-dravya-ben", text: o.benefit }),
        ])
      );
    });
    ritualsPane.appendChild(offGrid);

    feesPane.appendChild(
      el("div", { class: "rudra-subhead", style: "margin-top:4px;" }, [
        el("div", { class: "rudra-eyebrow", text: "Official Trust Tariffs & Free Entry (INR)" }),
        el("h3", { text: `Darshan & Puja Monetary Guide Across ${pg.templeFees.length} Shrines` }),
      ])
    );

    const feeTbody = el("tbody");
    pg.templeFees.forEach((tf) => {
      feeTbody.appendChild(
        el("tr", {}, [
          el("td", {}, [
            el("div", { class: "rudra-tbl-name", text: tf.name }),
            el("span", { style: "font-size:0.75rem; color:rgba(248,239,228,0.68);", text: tf.cityState }),
          ]),
          el("td", { text: tf.bookingMode }),
          el("td", { style: "color:#ffe3b0;", text: tf.darshanEntry }),
          el("td", { text: tf.specialPuja }),
          el("td", { text: tf.majorSeva }),
        ])
      );
    });
    feesPane.appendChild(
      el("div", { class: "rudra-table-wrap", style: "margin-bottom:20px;" }, [
        el("table", { class: "rudra-table", style: "min-width:860px;" }, [
          el("thead", {}, [
            el("tr", {}, [
              el("th", { text: "Shrine" }),
              el("th", { text: "Booking" }),
              el("th", { text: "Darshan Entry" }),
              el("th", { text: "Special Puja / Abhishek" }),
              el("th", { text: "Major Sevas" }),
            ]),
          ]),
          feeTbody,
        ]),
      ])
    );

    let activeMode = "all";
    let searchTerm = "";
    const controls = el("div", { class: "rudra-fee-controls" });
    const pillsWrap = el("div", { class: "rudra-filter-pills", role: "group", "aria-label": "Filter Ganapati shrines" });
    const searchInput = el("input", { class: "rudra-fee-search", type: "search", placeholder: "Search shrine or state…", "aria-label": "Search Ganapati fee details" });
    const feeGrid = el("div", { class: "rudra-fee-grid" });

    function renderGFees() {
      feeGrid.textContent = "";
      const q = searchTerm.trim().toLowerCase();
      const matches = pg.templeFees.filter((tf) => {
        const modeOk = activeMode === "all" || tf.modeKey === activeMode;
        if (!modeOk) return false;
        if (!q) return true;
        return `${tf.name} ${tf.cityState} ${tf.trustName} ${tf.bookingMode}`.toLowerCase().includes(q);
      });
      if (!matches.length) {
        feeGrid.appendChild(el("div", { class: "rudra-fee-empty", text: "No shrine matches that filter." }));
        return;
      }
      matches.forEach((tf) => {
        const badgeClass = tf.modeKey === "online" ? "mode-online" : "mode-onsite";
        const actions = [
          el("a", {
            class: "rudra-link-btn primary",
            href: safeUrl(tf.officialUrl),
            target: "_blank",
            rel: "noopener noreferrer",
            text: `${tf.officialLabel} ↗`,
          }),
        ];
        if (G_BY_ID[tf.id]) {
          actions.push(
            el("button", { class: "rudra-link-btn secondary", type: "button", text: "Temple Guide", onclick: () => openModal(tf.id, "overview") })
          );
        }
        feeGrid.appendChild(
          el("article", { class: "rudra-temple-card" }, [
            el("div", { class: "rudra-temple-head" }, [
              el("div", {}, [
                el("h4", { class: "rudra-temple-name", text: tf.name }),
                el("div", { class: "rudra-temple-loc", text: tf.cityState }),
                el("div", { class: "rudra-temple-trust", text: tf.trustName }),
              ]),
              el("span", { class: `rudra-mode-badge ${badgeClass}`, text: tf.bookingMode }),
            ]),
            el("div", { class: "rudra-fee-rows" }, [
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-k", text: "Darshan Entry" }), el("span", { class: "rudra-fee-v", text: tf.darshanEntry })]),
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-k", text: "Special Puja" }), el("span", { class: "rudra-fee-v", text: tf.specialPuja })]),
              el("div", { class: "rudra-fee-row" }, [el("span", { class: "rudra-fee-k", text: "Major Sevas" }), el("span", { class: "rudra-fee-v", text: tf.majorSeva })]),
            ]),
            el("p", { class: "rudra-temple-notes", text: tf.notes }),
            el("div", { class: "rudra-temple-actions" }, actions),
          ])
        );
      });
    }

    const pillDefs = [
      { key: "all", label: `All ${pg.templeFees.length} Shrines` },
      { key: "online", label: "Official Online Portal" },
      { key: "onsite", label: "On-Site / Free Queue" },
    ];
    const pillEls = [];
    pillDefs.forEach((pd) => {
      const btn = el("button", {
        class: `rudra-filter-pill${pd.key === "all" ? " active" : ""}`,
        type: "button",
        text: pd.label,
        onclick: () => {
          activeMode = pd.key;
          pillEls.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          renderGFees();
        },
      });
      pillEls.push(btn);
      pillsWrap.appendChild(btn);
    });
    searchInput.addEventListener("input", (e) => { searchTerm = e.target.value; renderGFees(); });
    controls.appendChild(pillsWrap);
    controls.appendChild(searchInput);
    feesPane.appendChild(controls);
    feesPane.appendChild(feeGrid);
    renderGFees();

    feesPane.appendChild(
      el("div", {
        class: "rudra-disclaimer-box",
        text: "Important notice: Every Maharashtra Ashtavinayak temple and almost all Ganapati shrines across India offer completely free general darshan. Always obtain official prasad, QR passes, or abhishek receipts exclusively inside temple trust offices or listed government websites.",
      })
    );

    ganapatiPujaRendered = true;
  }

  function renderGanapatiLiveAudio() {
    const grid = document.getElementById("ganapatiLiveAudioGrid");
    if (!grid) return;
    document.getElementById("ganapatiSegLiveBtn").classList.toggle("active", state.ganapati.liveSubTab === "live");
    document.getElementById("ganapatiSegAudioBtn").classList.toggle("active", state.ganapati.liveSubTab === "audio");
    document.getElementById("ganapatiHubSpeedBtn").textContent = `Speed: ${state.audio.rate}×`;
    syncLangSwitchers();

    if (state.ganapati.liveSubTab === "live") {
      const rank = { LIVE_24X7: 0, SEASONAL: 1, TIMED_AARTI: 2, FESTIVAL_ONLY: 2, UNAVAILABLE: 3 };
      const sorted = [...G_TEMPLES].sort((a, b) => (rank[a.liveDarshan.status] ?? 3) - (rank[b.liveDarshan.status] ?? 3));
      grid.replaceChildren(
        ...sorted.map((t) =>
          el("div", { class: "list-card" }, [
            el("div", { class: "list-card-head" }, [
              el("img", { src: t.heroImage, alt: t.name, class: "thumb-sm" }),
              el("div", { style: "flex:1; min-width:0;" }, [
                el("div", { style: "display:flex; gap:6px; align-items:center; flex-wrap:wrap;" }, [
                  el("span", { class: "seq-badge light", text: String(t.order).padStart(2, "0") }),
                  liveBadgeEl(t),
                ]),
                el("h3", { style: "margin:4px 0 0; font-size:1.45rem;", text: t.name }),
                el("div", { class: "muted", style: "font-size:0.82rem;", text: `${t.city}, ${t.state}` }),
              ]),
            ]),
            el("div", { style: "font-size:0.88rem; font-weight:600;", text: t.liveDarshan.timingNote }),
            el("div", { class: "muted", style: "font-size:0.84rem;", text: t.liveDarshan.channelNote }),
            el("div", { class: "btn-row", style: "margin-top:4px;" }, [
              t.liveDarshan.streamUrl
                ? el("a", {
                    class: "btn btn-primary",
                    style: "flex:1;",
                    href: safeUrl(t.liveDarshan.streamUrl),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    text: t.liveDarshan.status === "LIVE_24X7" ? "Watch Official Live ↗" : "Official Portal ↗",
                  })
                : el("span", { class: "muted", style: "font-size:0.83rem;", text: "No continuous official webcam stream" }),
              el("button", { class: "btn btn-outline", text: "Details", onclick: () => openModal(t.id) }),
            ]),
          ])
        )
      );
    } else {
      const isDev = state.audio.lang === "hi" || state.audio.lang === "mr";
      grid.replaceChildren(
        ...G_TEMPLES.map((t) => {
          const isActive = state.audio.templeId === t.id;
          const isPlaying = isActive && state.audio.playing;
          const ch = t.audioChapters[isActive ? state.audio.chapterIdx : 0];
          const loc = chapterText(ch);
          return el("div", { class: "list-card", style: isActive ? "border-color:var(--primary);" : "" }, [
            el("div", { class: "list-card-head" }, [
              el("button", {
                class: "icon-btn",
                style: `width:48px; height:48px; flex-shrink:0; background:${isPlaying ? "var(--primary)" : "var(--secondary-soft)"}; color:${isPlaying ? "var(--primary-on)" : "var(--secondary-on)"};`,
                text: isPlaying ? "⏸" : "▶",
                "aria-label": isPlaying ? `Pause ${t.name}` : `Play ${t.name}`,
                onclick: () => playTempleChapter(t.id, isActive ? state.audio.chapterIdx : 0),
              }),
              el("div", { style: "flex:1; min-width:0;" }, [
                el("h3", { style: "margin:0; font-size:1.4rem;", text: `${String(t.order).padStart(2, "0")} • ${t.name}` }),
                el("div", {
                  class: `muted${isDev ? " chapter-devanagari" : ""}`,
                  style: "font-size:0.84rem;",
                  text: isActive ? `Ch. ${ch.number}: ${loc.title}` : `${t.audioChapters.length} chapters • ${AUDIO_LANGS[state.audio.lang].short} • ${t.city}`,
                }),
              ]),
              el("button", { class: "text-btn", text: "Chapters →", onclick: () => openModal(t.id, "media") }),
            ]),
          ]);
        })
      );
    }
  }

  function renderGanapatiPlanner() {
    if (window.ADHYATMA_YATRA_PLANNER) window.ADHYATMA_YATRA_PLANNER.renderScope("ganapati", "mpHostGanapati");
    const pct = Math.round((state.ganapati.visited.size / Math.max(1, G_TEMPLES.length)) * 100);
    document.getElementById("ganapatiProgressTitle").textContent = `${state.ganapati.visited.size} of ${G_TEMPLES.length} Ganapati Shrines Visited`;
    document.getElementById("ganapatiProgressSub").textContent = `${state.ganapati.bookmarked.size} bookmarked for future yatras`;
    document.getElementById("ganapatiProgressPct").textContent = `${pct}%`;
    document.getElementById("ganapatiProgressBar").style.width = `${pct}%`;
    document.getElementById("ganapatiTripTitleInput").value = state.ganapati.draftTitle;

    const totalKm = totalRouteKm(state.ganapati.draftIds, G_BY_ID);
    document.getElementById("ganapatiDraftTripSummary").textContent =
      state.ganapati.draftIds.length >= 2
        ? `${state.ganapati.draftIds.length} stops • Est. ~${totalKm} km • ${formatHours(totalKm)} driving`
        : state.ganapati.draftIds.length === 1
          ? "1 stop selected — add another shrine to compute driving distance."
          : "No stops yet — load a curated circuit below or add from Explore / Map.";

    const stopsWrap = document.getElementById("ganapatiDraftStopsList");
    stopsWrap.replaceChildren();
    state.ganapati.draftIds.forEach((id, idx) => {
      const t = G_BY_ID[id];
      if (!t) return;
      stopsWrap.appendChild(
        el("div", { class: "stop-row" }, [
          el("span", { class: "stop-num", text: String(idx + 1) }),
          el("div", { style: "flex:1; min-width:0; cursor:pointer;", onclick: () => openModal(t.id) }, [
            el("div", { style: "font-weight:700;", text: t.name }),
            el("div", { class: "muted", style: "font-size:0.82rem;", text: `${t.city}, ${t.state}` }),
          ]),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "↑", disabled: idx === 0, onclick: () => { moveGanapatiStop(idx, -1); }, "aria-label": "Move up" }),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "↓", disabled: idx === state.ganapati.draftIds.length - 1, onclick: () => { moveGanapatiStop(idx, 1); }, "aria-label": "Move down" }),
          el("button", { class: "icon-btn", style: "width:34px; height:34px;", text: "✕", onclick: () => toggleInDraft(t.id), "aria-label": "Remove stop" }),
        ])
      );
      if (idx < state.ganapati.draftIds.length - 1) {
        const next = G_BY_ID[state.ganapati.draftIds[idx + 1]];
        if (next) {
          const leg = roadKm(t, next);
          stopsWrap.appendChild(el("div", { class: "leg-indicator", text: `↓ ~${leg} km • ${formatHours(leg)} estimate` }));
        }
      }
    });

    document.getElementById("ganapatiPresetsList").replaceChildren(
      ...GANAPATI_DATA.presets.map((p) =>
        el("div", { class: "portal-link", style: "cursor:pointer;", onclick: () => {
          if (!requireLoginForTracking()) return;
          state.ganapati.draftTitle = p.title;
          state.ganapati.draftIds = [...p.templeIds];
          persist();
          showToast(`Loaded ${p.title}`);
          renderGanapatiPlanner();
        } }, [
          el("div", {}, [
            el("div", { class: "section-eyebrow", text: p.durationLabel }),
            el("div", { style: "font-weight:700;", text: p.title }),
            el("div", { class: "muted", style: "font-size:0.83rem;", text: p.subtitle }),
          ]),
          el("span", { style: "color:var(--primary); font-weight:700;", text: "Load →" }),
        ])
      )
    );

    const savedWrap = document.getElementById("ganapatiSavedTripsList");
    if (!state.ganapati.savedTrips.length) {
      savedWrap.replaceChildren(el("p", { class: "muted", style: "margin:0; font-size:0.9rem;", text: "Save your custom route above to keep it in your browser." }));
    } else {
      savedWrap.replaceChildren(
        ...state.ganapati.savedTrips.map((trip) =>
          el("div", { class: "portal-link" }, [
            el("div", { style: "flex:1; cursor:pointer;", onclick: () => {
              state.ganapati.draftTitle = trip.title;
              state.ganapati.draftIds = [...trip.stopIds];
              persist();
              showToast(`Loaded '${trip.title}'`);
              renderGanapatiPlanner();
            } }, [
              el("div", { style: "font-weight:700;", text: trip.title }),
              el("div", { class: "muted", style: "font-size:0.82rem;", text: `${trip.stopIds.length} stops • ~${totalRouteKm(trip.stopIds, G_BY_ID)} km` }),
            ]),
            el("button", { class: "text-btn", style: "color:var(--danger);", text: "Delete", onclick: () => {
              state.ganapati.savedTrips = state.ganapati.savedTrips.filter((s) => s.id !== trip.id);
              persist();
              renderGanapatiPlanner();
            } }),
          ])
        )
      );
    }

    document.getElementById("ganapatiChecklistContainer").replaceChildren(
      ...G_TEMPLES.map((t) => {
        const isVis = state.ganapati.visited.has(t.id);
        return el("div", {
          class: `checklist-row${isVis ? " visited" : ""}`,
          onclick: () => {
            if (!requireLoginForTracking()) return;
            if (state.ganapati.visited.has(t.id)) state.ganapati.visited.delete(t.id);
            else state.ganapati.visited.add(t.id);
            persist();
            updateHeroStats();
            renderGanapatiPlanner();
          },
        }, [
          el("span", { style: `font-weight:700; color:${isVis ? "var(--live)" : "var(--text-muted)"}; font-size:1.1rem;`, text: isVis ? "✓" : "○" }),
          el("span", { class: "seq-badge light", text: String(t.order).padStart(2, "0") }),
          el("div", { style: "flex:1;" }, [
            el("div", { style: "font-weight:600; font-size:0.92rem;", text: t.name }),
            el("div", { class: "muted", style: "font-size:0.78rem;", text: `${t.city}, ${t.state}` }),
          ]),
          state.ganapati.bookmarked.has(t.id) && el("span", { style: "color:var(--primary);", text: "★" }),
        ]);
      })
    );
  }

  function moveGanapatiStop(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= state.ganapati.draftIds.length) return;
    const copy = [...state.ganapati.draftIds];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    state.ganapati.draftIds = copy;
    persist();
    renderGanapatiPlanner();
  }

  // Live 60fps Cosmic Starfield Canvas Animation across Full Page Background (Zero Text, Zero AI)
  function initCosmicStarfield() {
    const canvas = document.getElementById("cosmicVideoCanvas");
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stars = Array.from({ length: 165 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.9,
      speed: 0.00014 + Math.random() * 0.00038,
      twinkleSpeed: 0.8 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() > 0.45,
    }));

    function resize() {
      const box = canvas.parentElement;
      const w = (box && box.clientWidth) || window.innerWidth || 1280;
      const h = (box && box.clientHeight) || window.innerHeight || 720;
      canvas.width = w;
      canvas.height = h;
    }
    resize();
    window.addEventListener("resize", resize);

    let t0 = Date.now();
    function tick() {
      const w = canvas.width;
      const h = canvas.height;
      if (w > 0 && h > 0) {
        const dt = (Date.now() - t0) * 0.001;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.y -= s.speed;
          s.x += s.speed * 0.25;
          if (s.y < -0.02) s.y = 1.02;
          if (s.x > 1.02) s.x = -0.02;
          const alpha = 0.28 + 0.68 * (0.5 + 0.5 * Math.sin(dt * s.twinkleSpeed + s.phase));
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fillStyle = s.warm ? `rgba(255, 224, 150, ${alpha.toFixed(2)})` : `rgba(195, 232, 255, ${alpha.toFixed(2)})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  initCosmicStarfield();

  // Continuous Falling Temple Flowers (Pushpa Varsha) on the Front Page (#view-about)
  function initFallingFlowers() {
    const canvas = document.getElementById("fallingFlowersCanvas");
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.classList.add("is-hidden");
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const TYPES = ["marigold", "marigold", "lotus", "lotus", "rose", "jasmine", "petal_gold", "petal_rose"];
    let viewW = 1280;
    let viewH = 720;

    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      viewW = window.innerWidth || 1280;
      viewH = window.innerHeight || 720;
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function makeFlower(randomY) {
      const type = TYPES[Math.floor(Math.random() * TYPES.length)];
      const depth = 0.55 + Math.random() * 0.75; // parallax scale & speed
      const isFull = type === "marigold" || type === "jasmine";
      const baseSize = isFull ? 8.5 + Math.random() * 7.5 : 8 + Math.random() * 8;
      return {
        type,
        depth,
        size: baseSize * depth,
        x: Math.random() * viewW,
        y: randomY ? Math.random() * (viewH + 80) - 40 : -36 - Math.random() * 60,
        vy: (0.48 + Math.random() * 0.72) * depth,
        drift: (Math.random() - 0.5) * 0.28,
        swayAmp: 0.45 + Math.random() * 0.9,
        swayFreq: 0.65 + Math.random() * 0.95,
        swayPhase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.024,
        tiltPhase: Math.random() * Math.PI * 2,
        tiltSpeed: 0.9 + Math.random() * 1.4,
        alpha: Math.min(0.92, 0.5 + depth * 0.34),
      };
    }

    const flowerCount = Math.min(54, Math.max(32, Math.round((viewW || 1200) / 28)));
    const flowers = Array.from({ length: flowerCount }, () => makeFlower(true));

    function drawMarigold(r) {
      // Soft glowing saffron-amber marigold blossom with layered scalloped petals
      const layers = [
        { n: 10, rx: r * 0.44, ry: r * 0.98, fill: "#d95b16" },
        { n: 8, rx: r * 0.36, ry: r * 0.76, fill: "#f2921d" },
        { n: 6, rx: r * 0.25, ry: r * 0.48, fill: "#ffd059" },
      ];
      layers.forEach((ly, li) => {
        ctx.fillStyle = ly.fill;
        for (let i = 0; i < ly.n; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI * 2) / ly.n + li * 0.32);
          ctx.beginPath();
          ctx.ellipse(0, -ly.ry * 0.52, ly.rx, ly.ry * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#8c3108";
      ctx.fill();
    }

    function drawJasmine(r) {
      // Delicate five-petal white mogra blossom with golden heart
      ctx.fillStyle = "#fff9ef";
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(r * 0.44, -r * 0.42, 0, -r * 0.96);
        ctx.quadraticCurveTo(-r * 0.44, -r * 0.42, 0, 0);
        ctx.fill();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = "#f4be54";
      ctx.fill();
    }

    function drawLotusPetal(r) {
      const g = ctx.createLinearGradient(0, r * 0.85, 0, -r * 1.05);
      g.addColorStop(0, "#fff2e6");
      g.addColorStop(0.55, "#f7a4be");
      g.addColorStop(1, "#df4d80");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, r * 0.85);
      ctx.bezierCurveTo(r * 0.82, r * 0.22, r * 0.68, -r * 0.62, 0, -r * 1.08);
      ctx.bezierCurveTo(-r * 0.68, -r * 0.62, -r * 0.82, r * 0.22, 0, r * 0.85);
      ctx.fill();
    }

    function drawRosePetal(r, golden) {
      const g = ctx.createRadialGradient(0, -r * 0.25, r * 0.1, 0, 0, r * 1.05);
      if (golden) {
        g.addColorStop(0, "#ffe48f");
        g.addColorStop(0.65, "#f59d2a");
        g.addColorStop(1, "#c75814");
      } else {
        g.addColorStop(0, "#ff99a8");
        g.addColorStop(0.58, "#d9344f");
        g.addColorStop(1, "#8f182e");
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, r * 0.72);
      ctx.bezierCurveTo(r * 0.9, r * 0.45, r * 0.96, -r * 0.65, r * 0.22, -r * 0.78);
      ctx.quadraticCurveTo(0, -r * 0.56, -r * 0.22, -r * 0.78);
      ctx.bezierCurveTo(-r * 0.96, -r * 0.65, -r * 0.9, r * 0.45, 0, r * 0.72);
      ctx.fill();
    }

    let t0 = Date.now();
    let lastHidden = null;

    function tick() {
      const isAbout = state.view === "home";
      if (lastHidden !== !isAbout) {
        lastHidden = !isAbout;
        canvas.classList.toggle("is-hidden", lastHidden);
      }

      if (isAbout && viewW > 0 && viewH > 0) {
        const dt = (Date.now() - t0) * 0.001;
        const breeze = Math.sin(dt * 0.35) * 0.35;
        ctx.clearRect(0, 0, viewW, viewH);

        for (let i = 0; i < flowers.length; i++) {
          const f = flowers[i];
          f.y += f.vy;
          f.x += f.drift + breeze + Math.sin(dt * f.swayFreq + f.swayPhase) * f.swayAmp;
          f.rot += f.rotSpeed;

          if (f.y > viewH + 40) {
            flowers[i] = makeFlower(false);
            continue;
          }
          if (f.x < -50) f.x = viewW + 40;
          else if (f.x > viewW + 50) f.x = -40;

          const tiltY = 0.55 + 0.45 * Math.cos(dt * f.tiltSpeed + f.tiltPhase);
          ctx.save();
          ctx.globalAlpha = f.alpha;
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.scale(1, tiltY);
          if (f.type === "marigold") drawMarigold(f.size);
          else if (f.type === "jasmine") drawJasmine(f.size);
          else if (f.type === "lotus") drawLotusPetal(f.size);
          else if (f.type === "petal_gold") drawRosePetal(f.size * 0.85, true);
          else drawRosePetal(f.size, false);
          ctx.restore();
        }
      } else if (!isAbout) {
        ctx.clearRect(0, 0, viewW, viewH);
      }

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  initFallingFlowers();

  // Bind Reach Out to Us Contact Form (delivers to dkhire31@gmail.com via FormSubmit AJAX + mailto fallback)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("contactName");
      const emailInput = document.getElementById("contactEmail");
      const topicInput = document.getElementById("contactTopic");
      const msgInput = document.getElementById("contactMessage");
      const submitBtn = document.getElementById("contactSubmitBtn");
      const statusEl = document.getElementById("contactStatus");
      const honey = contactForm.querySelector ? contactForm.querySelector('input[name="_honey"]') : null;
      if (honey && honey.value) return;

      const name = (nameInput && nameInput.value || "").trim();
      const email = (emailInput && emailInput.value || "").trim();
      const topic = (topicInput && topicInput.value || "General Question").trim();
      const message = (msgInput && msgInput.value || "").trim();

      const showStatus = (text, cls, mailtoHref) => {
        if (!statusEl) return;
        statusEl.className = "contact-status" + (cls ? " " + cls : "");
        statusEl.replaceChildren();
        statusEl.appendChild(document.createTextNode(text));
        if (mailtoHref) {
          statusEl.appendChild(document.createTextNode(" "));
          const link = document.createElement("a");
          link.href = mailtoHref;
          link.textContent = "Open in your email app";
          statusEl.appendChild(link);
        }
      };

      if (!name || !email || !message) {
        showStatus("Please fill in your name, email address, and message.", "is-error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus("Please enter a valid email address.", "is-error");
        return;
      }

      const subject = `[अध्यात्म] ${topic} — ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
      const mailtoHref = `mailto:dkhire31@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (submitBtn) submitBtn.disabled = true;
      showStatus("Sending your message...", "");

      try {
        const res = await fetch("https://formsubmit.co/ajax/dkhire31@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            topic,
            message,
            _subject: subject,
            _template: "table",
            _captcha: "false",
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json().catch(() => ({}));
        if (data && data.success === "false") {
          throw new Error(data.message || "Submission rejected");
        }
        contactForm.reset();
        showStatus("Thank you! Your message has been sent successfully.", "is-success");
        showToast("Message sent — thank you for reaching out!");
      } catch (_err) {
        showStatus("Could not send automatically right now.", "is-error", mailtoHref);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // Bind UI Events
  function closeNavDropdown(wrapId, toggleId, menuId) {
    const wrap = document.getElementById(wrapId);
    const toggle = document.getElementById(toggleId);
    const menu = document.getElementById(menuId);
    if (wrap) wrap.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (menu) menu.setAttribute("hidden", "hidden");
  }
  function closeTemplesDropdown() {
    closeNavDropdown("topTemplesDropdown", "topNavTemples", "topTemplesMenu");
  }
  function closeAdhyatmaDropdown() {
    closeNavDropdown("topAdhyatmaDropdown", "topNavAdhyatma", "topAdhyatmaMenu");
  }
  function bindNavDropdown(wrapId, toggleId, menuId, closeOthers) {
    const toggleBtn = document.getElementById(toggleId);
    const menuEl = document.getElementById(menuId);
    const wrapEl = document.getElementById(wrapId);
    if (!toggleBtn || !menuEl || !wrapEl) return;
    let closeTimer = null;
    let openedByHoverAt = 0;
    const clearClose = () => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
    };
    const openMenu = (viaHover) => {
      clearClose();
      if (closeOthers) closeOthers();
      const wasHidden = menuEl.hasAttribute("hidden");
      menuEl.removeAttribute("hidden");
      wrapEl.classList.add("is-open");
      toggleBtn.setAttribute("aria-expanded", "true");
      if (viaHover && wasHidden) openedByHoverAt = Date.now();
    };
    const closeMenu = () => {
      clearClose();
      closeNavDropdown(wrapId, toggleId, menuId);
    };
    // Hover-to-open for mouse/trackpad pointers (touch keeps tap-to-toggle)
    wrapEl.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      openMenu(true);
    });
    wrapEl.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "touch") return;
      clearClose();
      closeTimer = setTimeout(() => {
        closeNavDropdown(wrapId, toggleId, menuId);
        closeTimer = null;
      }, 180);
    });
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (menuEl.hasAttribute("hidden")) {
        openMenu(false);
      } else if (Date.now() - openedByHoverAt < 400) {
        // Ignore click right after hover-open so the menu doesn't flicker shut
        clearClose();
      } else {
        closeMenu();
      }
    });
    document.addEventListener("click", (e) => {
      if (!wrapEl.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }
  bindNavDropdown("topTemplesDropdown", "topNavTemples", "topTemplesMenu", closeAdhyatmaDropdown);
  bindNavDropdown("topAdhyatmaDropdown", "topNavAdhyatma", "topAdhyatmaMenu", closeTemplesDropdown);

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      closeTemplesDropdown();
      closeAdhyatmaDropdown();
      switchView(btn.dataset.nav);
    });
  });
  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderExplore();
  });
  document.getElementById("segLiveBtn").addEventListener("click", () => { state.liveSubTab = "live"; renderLiveAudio(); });
  document.getElementById("segAudioBtn").addEventListener("click", () => { state.liveSubTab = "audio"; renderLiveAudio(); });
  document.getElementById("hubSpeedBtn").addEventListener("click", cycleSpeed);
  document.querySelectorAll("#hubLangGroup .lang-pill").forEach((btn) => {
    btn.addEventListener("click", () => setAudioLang(btn.dataset.lang));
  });
  document.getElementById("tripTitleInput").addEventListener("input", (e) => {
    state.draftTitle = e.target.value;
    persist();
  });
  document.getElementById("clearTripBtn").addEventListener("click", () => {
    state.draftIds = [];
    persist();
    renderPlanner();
  });
  document.getElementById("optimizeBtn").addEventListener("click", () => {
    state.draftIds = optimizeOrder(state.draftIds);
    persist();
    showToast("Optimized route for shortest leg distance");
    renderPlanner();
  });
  document.getElementById("saveTripBtn").addEventListener("click", () => {
    if (!requireLoginForTracking()) return;
    if (!state.draftIds.length) { showToast("Add at least one temple first"); return; }
    state.savedTrips.unshift({
      id: Date.now(),
      title: state.draftTitle.trim() || "Custom Mahadev Yatra",
      stopIds: [...state.draftIds],
    });
    persist();
    showToast("Road trip saved");
    renderPlanner();
  });
  document.getElementById("openMapsRouteBtn").addEventListener("click", () => {
    if (!state.draftIds.length) { showToast("Add stops to open route"); return; }
    window.open(safeUrl(googleMapsRouteUrl(state.draftIds)), "_blank", "noopener,noreferrer");
  });
  document.getElementById("copyItineraryBtn").addEventListener("click", () => {
    if (!state.draftIds.length) return;
    const km = totalRouteKm(state.draftIds);
    const lines = [
      `Mahadev Jyotirlinga Road Trip: ${state.draftTitle}`,
      `${state.draftIds.length} stops • Est. ~${km} km (~${formatHours(km)} driving)`,
      "",
      ...state.draftIds.map((id, i) => {
        const t = BY_ID[id];
        return `${i + 1}. ${t.name} (${t.city}, ${t.state})`;
      }),
      "",
      `Google Maps: ${googleMapsRouteUrl(state.draftIds)}`,
    ];
    navigator.clipboard?.writeText(lines.join("\n")).then(
      () => showToast("Itinerary copied to clipboard"),
      () => showToast("Could not copy automatically")
    );
  });

  // Mahavishnu UI Event Bindings
  document.getElementById("vishnuSearchInput").addEventListener("input", (e) => {
    state.vishnu.search = e.target.value;
    renderVishnuExplore();
  });
  document.getElementById("vishnuSegLiveBtn").addEventListener("click", () => { state.vishnu.liveSubTab = "live"; renderVishnuLiveAudio(); });
  document.getElementById("vishnuSegAudioBtn").addEventListener("click", () => { state.vishnu.liveSubTab = "audio"; renderVishnuLiveAudio(); });
  document.getElementById("vishnuHubSpeedBtn").addEventListener("click", cycleSpeed);
  document.querySelectorAll("#vishnuHubLangGroup .lang-pill").forEach((btn) => {
    btn.addEventListener("click", () => setAudioLang(btn.dataset.lang));
  });
  document.getElementById("vishnuTripTitleInput").addEventListener("input", (e) => {
    state.vishnu.draftTitle = e.target.value;
    persist();
  });
  document.getElementById("vishnuClearTripBtn").addEventListener("click", () => {
    state.vishnu.draftIds = [];
    persist();
    renderVishnuPlanner();
  });
  document.getElementById("vishnuOptimizeBtn").addEventListener("click", () => {
    state.vishnu.draftIds = optimizeOrder(state.vishnu.draftIds, V_BY_ID);
    persist();
    showToast("Optimized Mahavishnu route for shortest leg distance");
    renderVishnuPlanner();
  });
  document.getElementById("vishnuSaveTripBtn").addEventListener("click", () => {
    if (!requireLoginForTracking()) return;
    if (!state.vishnu.draftIds.length) { showToast("Add at least one shrine first"); return; }
    state.vishnu.savedTrips.unshift({
      id: Date.now(),
      title: state.vishnu.draftTitle.trim() || "Custom Mahavishnu Yatra",
      stopIds: [...state.vishnu.draftIds],
    });
    persist();
    showToast("Road trip saved");
    renderVishnuPlanner();
  });
  document.getElementById("vishnuOpenMapsRouteBtn").addEventListener("click", () => {
    if (!state.vishnu.draftIds.length) { showToast("Add stops to open route"); return; }
    window.open(safeUrl(googleMapsRouteUrl(state.vishnu.draftIds, V_BY_ID)), "_blank", "noopener,noreferrer");
  });
  document.getElementById("vishnuCopyItineraryBtn").addEventListener("click", () => {
    if (!state.vishnu.draftIds.length) return;
    const km = totalRouteKm(state.vishnu.draftIds, V_BY_ID);
    const lines = [
      `Mahavishnu Road Trip: ${state.vishnu.draftTitle}`,
      `${state.vishnu.draftIds.length} stops • Est. ~${km} km (~${formatHours(km)} driving)`,
      "",
      ...state.vishnu.draftIds.map((id, i) => {
        const t = V_BY_ID[id];
        return `${i + 1}. ${t.name} (${t.city}, ${t.state})`;
      }),
      "",
      `Google Maps: ${googleMapsRouteUrl(state.vishnu.draftIds, V_BY_ID)}`,
    ];
    navigator.clipboard?.writeText(lines.join("\n")).then(
      () => showToast("Itinerary copied to clipboard"),
      () => showToast("Could not copy automatically")
    );
  });

  // Shakti UI Event Bindings
  document.getElementById("shaktiSearchInput").addEventListener("input", (e) => {
    state.shakti.search = e.target.value;
    renderShaktiExplore();
  });
  document.getElementById("shaktiSegLiveBtn").addEventListener("click", () => { state.shakti.liveSubTab = "live"; renderShaktiLiveAudio(); });
  document.getElementById("shaktiSegAudioBtn").addEventListener("click", () => { state.shakti.liveSubTab = "audio"; renderShaktiLiveAudio(); });
  document.getElementById("shaktiHubSpeedBtn").addEventListener("click", cycleSpeed);
  document.querySelectorAll("#shaktiHubLangGroup .lang-pill").forEach((btn) => {
    btn.addEventListener("click", () => setAudioLang(btn.dataset.lang));
  });
  document.getElementById("shaktiTripTitleInput").addEventListener("input", (e) => {
    state.shakti.draftTitle = e.target.value;
    persist();
  });
  document.getElementById("shaktiClearTripBtn").addEventListener("click", () => {
    state.shakti.draftIds = [];
    persist();
    renderShaktiPlanner();
  });
  document.getElementById("shaktiOptimizeBtn").addEventListener("click", () => {
    state.shakti.draftIds = optimizeOrder(state.shakti.draftIds, S_BY_ID);
    persist();
    showToast("Optimized Shakti route for shortest leg distance");
    renderShaktiPlanner();
  });
  document.getElementById("shaktiSaveTripBtn").addEventListener("click", () => {
    if (!requireLoginForTracking()) return;
    if (!state.shakti.draftIds.length) { showToast("Add at least one shrine first"); return; }
    state.shakti.savedTrips.unshift({
      id: Date.now(),
      title: state.shakti.draftTitle.trim() || "Custom Shakti Yatra",
      stopIds: [...state.shakti.draftIds],
    });
    persist();
    showToast("Road trip saved");
    renderShaktiPlanner();
  });
  document.getElementById("shaktiOpenMapsRouteBtn").addEventListener("click", () => {
    if (!state.shakti.draftIds.length) { showToast("Add stops to open route"); return; }
    window.open(safeUrl(googleMapsRouteUrl(state.shakti.draftIds, S_BY_ID)), "_blank", "noopener,noreferrer");
  });
  document.getElementById("shaktiCopyItineraryBtn").addEventListener("click", () => {
    if (!state.shakti.draftIds.length) return;
    const km = totalRouteKm(state.shakti.draftIds, S_BY_ID);
    const lines = [
      `Shakti Sanctuary Road Trip: ${state.shakti.draftTitle}`,
      `${state.shakti.draftIds.length} stops • Est. ~${km} km (~${formatHours(km)} driving)`,
      "",
      ...state.shakti.draftIds.map((id, i) => {
        const t = S_BY_ID[id];
        return `${i + 1}. ${t.name} (${t.city}, ${t.state})`;
      }),
      "",
      `Google Maps: ${googleMapsRouteUrl(state.shakti.draftIds, S_BY_ID)}`,
    ];
    navigator.clipboard?.writeText(lines.join("\n")).then(
      () => showToast("Itinerary copied to clipboard"),
      () => showToast("Could not copy automatically")
    );
  });

  // Ganapati UI Event Bindings
  document.getElementById("ganapatiSearchInput").addEventListener("input", (e) => {
    state.ganapati.search = e.target.value;
    renderGanapatiExplore();
  });
  document.getElementById("ganapatiSegLiveBtn").addEventListener("click", () => { state.ganapati.liveSubTab = "live"; renderGanapatiLiveAudio(); });
  document.getElementById("ganapatiSegAudioBtn").addEventListener("click", () => { state.ganapati.liveSubTab = "audio"; renderGanapatiLiveAudio(); });
  document.getElementById("ganapatiHubSpeedBtn").addEventListener("click", cycleSpeed);
  document.querySelectorAll("#ganapatiHubLangGroup .lang-pill").forEach((btn) => {
    btn.addEventListener("click", () => setAudioLang(btn.dataset.lang));
  });
  document.getElementById("ganapatiTripTitleInput").addEventListener("input", (e) => {
    state.ganapati.draftTitle = e.target.value;
    persist();
  });
  document.getElementById("ganapatiClearTripBtn").addEventListener("click", () => {
    state.ganapati.draftIds = [];
    persist();
    renderGanapatiPlanner();
  });
  document.getElementById("ganapatiOptimizeBtn").addEventListener("click", () => {
    state.ganapati.draftIds = optimizeOrder(state.ganapati.draftIds, G_BY_ID);
    persist();
    showToast("Optimized Ganapati route for shortest leg distance");
    renderGanapatiPlanner();
  });
  document.getElementById("ganapatiSaveTripBtn").addEventListener("click", () => {
    if (!requireLoginForTracking()) return;
    if (!state.ganapati.draftIds.length) { showToast("Add at least one shrine first"); return; }
    state.ganapati.savedTrips.unshift({
      id: Date.now(),
      title: state.ganapati.draftTitle.trim() || "Custom Ganapati Yatra",
      stopIds: [...state.ganapati.draftIds],
    });
    persist();
    showToast("Road trip saved");
    renderGanapatiPlanner();
  });
  document.getElementById("ganapatiOpenMapsRouteBtn").addEventListener("click", () => {
    if (!state.ganapati.draftIds.length) { showToast("Add stops to open route"); return; }
    window.open(safeUrl(googleMapsRouteUrl(state.ganapati.draftIds, G_BY_ID)), "_blank", "noopener,noreferrer");
  });
  document.getElementById("ganapatiCopyItineraryBtn").addEventListener("click", () => {
    if (!state.ganapati.draftIds.length) return;
    const km = totalRouteKm(state.ganapati.draftIds, G_BY_ID);
    const lines = [
      `Ganapati Sanctuary Road Trip: ${state.ganapati.draftTitle}`,
      `${state.ganapati.draftIds.length} stops • Est. ~${km} km (~${formatHours(km)} driving)`,
      "",
      ...state.ganapati.draftIds.map((id, i) => {
        const t = G_BY_ID[id];
        return `${i + 1}. ${t.name} (${t.city}, ${t.state})`;
      }),
      "",
      `Google Maps: ${googleMapsRouteUrl(state.ganapati.draftIds, G_BY_ID)}`,
    ];
    navigator.clipboard?.writeText(lines.join("\n")).then(
      () => showToast("Itinerary copied to clipboard"),
      () => showToast("Could not copy automatically")
    );
  });

  // Modal & Lightbox events
  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("detailModal").addEventListener("click", (e) => {
    if (e.target.id === "detailModal") closeModal();
  });
  document.getElementById("modalTabs").addEventListener("click", (e) => {
    const tab = e.target.dataset?.dtab;
    if (tab) { state.modalTab = tab; renderModalTab(); }
  });
  document.getElementById("modalTripBtn").addEventListener("click", () => {
    if (state.modalTempleId) toggleInDraft(state.modalTempleId);
  });
  document.getElementById("modalVisitedBtn").addEventListener("click", () => {
    const id = state.modalTempleId;
    if (!id) return;
    if (!requireLoginForTracking()) return;
    const { key, sec } = sectionForId(id);
    if (sec.visited.has(id)) sec.visited.delete(id);
    else sec.visited.add(id);
    persist();
    document.getElementById("modalVisitedBtn").style.background = sec.visited.has(id) ? "var(--live)" : "";
    updateHeroStats();
    if (key === "ganapati") {
      renderGanapatiExplore();
      if (state.view === "ganapati-ashtavinayak") renderAshtavinayak();
    } else if (key === "shakti") renderShaktiExplore();
    else if (key === "vishnu") renderVishnuExplore();
    else renderExplore();
  });
  document.getElementById("modalBookmarkBtn").addEventListener("click", () => {
    const id = state.modalTempleId;
    if (!id) return;
    if (!requireLoginForTracking()) return;
    const { key, sec } = sectionForId(id);
    if (sec.bookmarked.has(id)) sec.bookmarked.delete(id);
    else sec.bookmarked.add(id);
    persist();
    document.getElementById("modalBookmarkBtn").textContent = sec.bookmarked.has(id) ? "★" : "☆";
    updateHeroStats();
    if (key === "ganapati") renderGanapatiExplore();
    else if (key === "shakti") renderShaktiExplore();
    else if (key === "vishnu") renderVishnuExplore();
    else renderExplore();
  });

  document.getElementById("lightboxClose").addEventListener("click", () => document.getElementById("lightbox").classList.remove("open"));
  document.getElementById("lightboxPrev").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxPhotos.length) % state.lightboxPhotos.length;
    updateLightbox();
  });
  document.getElementById("lightboxNext").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxPhotos.length;
    updateLightbox();
  });

  document.getElementById("miniPlayerOpenTemple").addEventListener("click", () => {
    if (state.audio.templeId) openModal(state.audio.templeId, "media");
  });
  document.getElementById("miniPlayBtn").addEventListener("click", () => {
    if (state.audio.playing) pauseAudio();
    else speakCurrent();
  });
  document.getElementById("miniPrevBtn").addEventListener("click", prevChapter);
  document.getElementById("miniNextBtn").addEventListener("click", nextChapter);
  document.getElementById("miniStopBtn").addEventListener("click", stopAudio);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.getElementById("lightbox").classList.remove("open");
      closeModal();
    }
  });

  // =====================================================
  // SACRED STOTRAS VIEW (Dropdown + Devanagari & English)
  // =====================================================
  const stotraUiState = {
    selectedByDeity: {},
    scriptMode: "both"
  };

  function buildStotraPlainText(stotra, mode) {
    const lines = [stotra.sanskritTitle, stotra.title, `Composer / Source: ${stotra.composer}`, ""];
    stotra.verses.forEach((v) => {
      lines.push(`Verse ${v.num}`);
      if (mode !== "english") lines.push(v.devanagari);
      if (mode !== "devanagari") {
        lines.push(v.english);
        lines.push(`Meaning: ${v.meaning}`);
      }
      lines.push("");
    });
    if (stotra.phalashruti) {
      lines.push(stotra.phalashruti.label || "Phalashruti");
      if (Array.isArray(stotra.phalashruti.items)) {
        stotra.phalashruti.items.forEach((p) => {
          lines.push(`Verse ${p.num}`);
          if (mode !== "english") lines.push(p.devanagari);
          if (mode !== "devanagari") {
            lines.push(p.english);
            lines.push(`Meaning: ${p.meaning}`);
          }
          lines.push("");
        });
      } else {
        if (mode !== "english") lines.push(stotra.phalashruti.devanagari);
        if (mode !== "devanagari") {
          lines.push(stotra.phalashruti.english);
          lines.push(`Meaning: ${stotra.phalashruti.meaning}`);
        }
        lines.push("");
      }
    }
    if (stotra.closing) {
      lines.push(stotra.closing.label || "Closing Shanti Path");
      if (mode !== "english") lines.push(stotra.closing.devanagari);
      if (mode !== "devanagari") {
        lines.push(stotra.closing.english);
        lines.push(`Meaning: ${stotra.closing.meaning}`);
      }
    }
    return lines.join("\n").trim();
  }

  function copyStotraText(stotra) {
    const text = buildStotraPlainText(stotra, stotraUiState.scriptMode);
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied ${stotra.title}`),
        () => fallbackCopyText(text, stotra.title)
      );
    } else {
      fallbackCopyText(text, stotra.title);
    }
  }

  function fallbackCopyText(text, label) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "readonly");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(`Copied ${label}`);
    } catch {
      showToast("Copy unavailable in this browser.");
    }
  }

  function renderStotrasSection(deityKey, hostId) {
    const host = document.getElementById(hostId);
    const dataset = window.STOTRAS_DATA && window.STOTRAS_DATA[deityKey];
    if (!host || !dataset || !Array.isArray(dataset.stotras) || !dataset.stotras.length) return;

    const currentId = stotraUiState.selectedByDeity[deityKey] || dataset.stotras[0].id;
    const activeStotra = dataset.stotras.find((s) => s.id === currentId) || dataset.stotras[0];
    stotraUiState.selectedByDeity[deityKey] = activeStotra.id;

    const header = el("div", { class: "stotra-header" }, [
      el("span", { class: "stotra-eyebrow", text: dataset.sanskritDeity }),
      el("h2", { text: dataset.heading }),
      el("p", { text: dataset.subtitle })
    ]);

    const selectId = `${deityKey}StotraSelect`;
    const dropdown = el("select", {
      id: selectId,
      class: "stotra-dropdown",
      "aria-label": `Select ${dataset.deityLabel} stotra`,
      onchange: (e) => {
        stotraUiState.selectedByDeity[deityKey] = e.target.value;
        renderStotrasSection(deityKey, hostId);
      }
    }, dataset.stotras.map((s) => {
      const opt = el("option", { value: s.id, text: `${s.title} — ${s.sanskritTitle}` });
      if (s.id === activeStotra.id) opt.selected = true;
      return opt;
    }));

    const modeWrap = el("div", { class: "stotra-script-toggle", role: "group", "aria-label": "Script display mode" });
    [
      { id: "both", label: "Both" },
      { id: "devanagari", label: "देवनागरी" },
      { id: "english", label: "English" }
    ].forEach((m) => {
      const btn = el("button", {
        type: "button",
        class: `stotra-mode-btn${stotraUiState.scriptMode === m.id ? " active" : ""}`,
        "aria-pressed": stotraUiState.scriptMode === m.id ? "true" : "false",
        text: m.label,
        onclick: () => {
          stotraUiState.scriptMode = m.id;
          renderStotrasSection(deityKey, hostId);
        }
      });
      modeWrap.appendChild(btn);
    });

    const favKey = `${deityKey}:${activeStotra.id}`;
    const isFav = state.favoriteStotras.has(favKey);
    const favBtn = el("button", {
      type: "button",
      class: `stotra-fav-btn${isFav ? " is-saved" : ""}`,
      "aria-pressed": isFav ? "true" : "false",
      text: isFav ? "★ Saved" : "☆ Save Favorite",
      onclick: () => {
        if (!requireLoginForTracking()) return;
        if (state.favoriteStotras.has(favKey)) {
          state.favoriteStotras.delete(favKey);
          showToast("Removed from stotra favorites.");
        } else {
          state.favoriteStotras.add(favKey);
          showToast("Saved to your Account favorites!");
        }
        persist();
        renderStotrasSection(deityKey, hostId);
      }
    });

    const copyBtn = el("button", {
      type: "button",
      class: "stotra-copy-btn",
      text: "Copy Stotra",
      onclick: () => copyStotraText(activeStotra)
    });

    const toolbar = el("div", { class: "stotra-toolbar" }, [
      el("div", { class: "stotra-select-group" }, [
        el("label", { class: "stotra-select-label", for: selectId, text: `Choose Stotra (${dataset.stotras.length} Available)` }),
        dropdown
      ]),
      el("div", { class: "stotra-controls-right" }, [modeWrap, favBtn, copyBtn])
    ]);

    const metaCard = el("article", { class: "stotra-meta-card" }, [
      el("div", { class: "stotra-meta-top" }, [
        el("div", {}, [
          el("h3", { class: "stotra-meta-sanskrit", text: activeStotra.sanskritTitle }),
          el("div", { class: "stotra-meta-title", text: activeStotra.title })
        ]),
        el("span", {
          class: "stotra-count-badge",
          text: `${activeStotra.verses.length} ${activeStotra.verses.length === 1 ? "Verse" : "Verses"}${activeStotra.phalashruti ? " + Phalashruti" : ""}`
        })
      ]),
      el("p", { class: "stotra-meta-summary", text: activeStotra.summary }),
      el("div", { class: "stotra-meta-facts" }, [
        el("div", {}, [
          el("div", { class: "stotra-fact-label", text: "Composer / Tradition" }),
          el("div", { class: "stotra-fact-val", text: activeStotra.composer })
        ]),
        el("div", {}, [
          el("div", { class: "stotra-fact-label", text: "Scripture" }),
          el("div", { class: "stotra-fact-val", text: activeStotra.scripture })
        ]),
        el("div", {}, [
          el("div", { class: "stotra-fact-label", text: "When to Chant" }),
          el("div", { class: "stotra-fact-val", text: activeStotra.chantWhen })
        ])
      ])
    ]);

    const versesList = el("div", { class: "stotra-verses-list" }, activeStotra.verses.map((v) =>
      el("article", { class: "stotra-verse-card" }, [
        el("span", { class: "stotra-verse-num", text: `Verse ${v.num}` }),
        el("p", { class: "stotra-devanagari", text: v.devanagari }),
        el("p", { class: "stotra-english", text: v.english }),
        el("p", { class: "stotra-meaning", text: v.meaning })
      ])
    ));

    const readerChildren = [metaCard, versesList];
    if (activeStotra.phalashruti) {
      const phalaLabel = activeStotra.phalashruti.label || "फलश्रुतिः • Phalashruti (Concluding Blessing)";
      if (Array.isArray(activeStotra.phalashruti.items)) {
        const phalaChildren = [el("div", { class: "stotra-phala-label", text: phalaLabel })];
        activeStotra.phalashruti.items.forEach((p, idx) => {
          phalaChildren.push(
            el("div", { class: "stotra-phala-item", style: idx > 0 ? "margin-top:16px; padding-top:16px; border-top:1px solid #e4c89c;" : "" }, [
              el("span", { class: "stotra-verse-num", text: `Verse ${p.num}` }),
              el("p", { class: "stotra-devanagari", text: p.devanagari }),
              el("p", { class: "stotra-english", text: p.english }),
              el("p", { class: "stotra-meaning", text: p.meaning })
            ])
          );
        });
        readerChildren.push(el("aside", { class: "stotra-phalashruti", "aria-label": "Phalashruti" }, phalaChildren));
      } else {
        readerChildren.push(
          el("aside", { class: "stotra-phalashruti", "aria-label": "Phalashruti" }, [
            el("div", { class: "stotra-phala-label", text: phalaLabel }),
            el("p", { class: "stotra-devanagari", text: activeStotra.phalashruti.devanagari }),
            el("p", { class: "stotra-english", text: activeStotra.phalashruti.english }),
            el("p", { class: "stotra-meaning", text: activeStotra.phalashruti.meaning })
          ])
        );
      }
    }
    if (activeStotra.closing) {
      readerChildren.push(
        el("article", { class: "stotra-verse-card", style: "margin-top:16px;" }, [
          el("span", { class: "stotra-verse-num", text: activeStotra.closing.label || "Closing Shanti Path" }),
          el("p", { class: "stotra-devanagari", text: activeStotra.closing.devanagari }),
          el("p", { class: "stotra-english", text: activeStotra.closing.english }),
          el("p", { class: "stotra-meaning", text: activeStotra.closing.meaning })
        ])
      );
    }

    const readerWrap = el("div", {
      class: `stotra-reader-wrap mode-${stotraUiState.scriptMode}`
    }, readerChildren);

    host.replaceChildren(header, toolbar, readerWrap);
  }

  // =====================================================
  // ADHYATMA & BHAKTI VIEWS (5W+H + Nava Vidha Bhakti)
  // =====================================================
  function buildAdhyatmaQuoteCard(quote) {
    return el("aside", { class: "adhyatma-quote-card" }, [
      el("p", { class: "adhyatma-quote-dev", text: quote.devanagari }),
      el("p", { class: "adhyatma-quote-eng", text: quote.english }),
      el("p", { class: "adhyatma-quote-mean", text: quote.meaning })
    ]);
  }

  function buildAdhyatmaQaGrid(questions) {
    return el("div", { class: "adhyatma-qa-grid" }, questions.map((q) =>
      el("article", { class: "adhyatma-qa-card" }, [
        el("div", { class: "adhyatma-qa-top" }, [
          el("span", { class: "adhyatma-qa-pill", text: q.tag }),
          el("span", { class: "adhyatma-qa-sanskrit", text: q.sanskrit })
        ]),
        el("h3", { text: q.heading }),
        el("p", { class: "adhyatma-qa-summary", text: q.summary }),
        el("ul", { class: "adhyatma-qa-list" }, q.points.map((pt) => el("li", { text: pt })))
      ])
    ));
  }

  function renderAdhyatmaOverview() {
    const host = document.getElementById("adhyatmaOverviewContent");
    const data = window.ADHYATMA_DATA && window.ADHYATMA_DATA.overview;
    if (!host || !data) return;

    const header = el("div", { class: "adhyatma-header" }, [
      el("span", { class: "adhyatma-eyebrow", text: data.eyebrow }),
      el("h2", { text: data.title }),
      el("p", { class: "adhyatma-intro", text: data.intro })
    ]);

    const pathsHead = el("div", { class: "adhyatma-subhead" }, [
      el("h3", { text: data.pathsTitle }),
      el("p", { text: data.pathsSubtitle })
    ]);

    const pathsGrid = el("div", { class: "adhyatma-paths-grid" }, data.paths.map((p) =>
      el("article", { class: "adhyatma-mini-card" }, [
        el("div", { class: "adhyatma-mini-sanskrit", text: p.sanskrit }),
        el("h4", { text: p.name }),
        el("p", { text: p.desc })
      ])
    ));

    const dailyHead = el("div", { class: "adhyatma-subhead" }, [
      el("h3", { text: data.dailyTitle })
    ]);

    const dailyGrid = el("div", { class: "adhyatma-daily-grid" }, data.dailySteps.map((s) =>
      el("article", { class: "adhyatma-mini-card" }, [
        el("div", { class: "adhyatma-mini-sanskrit", text: `Step ${s.step} • ${s.time}` }),
        el("p", { text: s.text })
      ])
    ));

    const ctaRow = el("div", { class: "adhyatma-cta-row" }, [
      el("button", {
        type: "button",
        class: "btn btn-primary",
        text: "Explore Bhakti & Nava Vidha Bhakti →",
        onclick: () => switchView("adhyatma-bhakti")
      })
    ]);

    host.replaceChildren(
      header,
      buildAdhyatmaQuoteCard(data.sanskritQuote),
      buildAdhyatmaQaGrid(data.questions),
      pathsHead,
      pathsGrid,
      dailyHead,
      dailyGrid,
      ctaRow
    );
  }

  function renderAdhyatmaBhakti() {
    const host = document.getElementById("adhyatmaBhaktiContent");
    const data = window.ADHYATMA_DATA && window.ADHYATMA_DATA.bhakti;
    if (!host || !data) return;

    const header = el("div", { class: "adhyatma-header" }, [
      el("span", { class: "adhyatma-eyebrow", text: data.eyebrow }),
      el("h2", { text: data.title }),
      el("p", { class: "adhyatma-intro", text: data.intro })
    ]);

    const navaHead = el("div", { class: "adhyatma-subhead" }, [
      el("h3", { text: data.navaTitle }),
      el("p", { text: data.navaSubtitle })
    ]);

    const navaGrid = el("div", { class: "nava-bhakti-grid" }, data.navaForms.map((f) =>
      el("article", { class: "nava-bhakti-card" }, [
        el("div", { class: "nava-bhakti-head" }, [
          el("span", { class: "nava-num-badge", text: `Form ${f.num}` }),
          el("span", { class: "nava-sanskrit", text: f.sanskrit })
        ]),
        el("h4", { text: f.name }),
        el("p", { class: "nava-sub", text: f.meaning }),
        el("p", { class: "nava-desc", text: f.desc }),
        el("div", { class: "nava-meta" }, [
          el("span", { class: "nava-exemplar", text: f.exemplar }),
          el("span", { text: `Practice: ${f.practice}` })
        ])
      ])
    ));

    const ctaRow = el("div", { class: "adhyatma-cta-row" }, [
      el("button", {
        type: "button",
        class: "btn btn-primary",
        text: "Explore Astrology & Horoscope Guide →",
        onclick: () => switchView("adhyatma-astrology")
      })
    ]);

    host.replaceChildren(
      header,
      buildAdhyatmaQuoteCard(data.sanskritQuote),
      buildAdhyatmaQaGrid(data.questions),
      navaHead,
      buildAdhyatmaQuoteCard(data.navaVerse),
      navaGrid,
      ctaRow
    );
  }

  // Courses Tab
  let activeCourseFilter = "all";

  function openCourseInterest(course) {
    if (course && course.id && !state.courseInterests.some((c) => c.id === course.id)) {
      state.courseInterests.unshift({
        id: course.id,
        title: course.title,
        format: course.format,
        date: new Date().toISOString()
      });
      persist();
    }
    switchView("about");
    setTimeout(() => {
      const topicEl = document.getElementById("contactTopic");
      const msgEl = document.getElementById("contactMessage");
      const nameEl = document.getElementById("contactName");
      const section = document.getElementById("reachOutSection");
      if (topicEl) topicEl.value = "Course Inquiry & Early Access";
      if (msgEl) {
        msgEl.value = `Namaste! I would like early-access updates for the course: "${course.title}" (${course.format}).`;
      }
      if (section && section.scrollIntoView) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (nameEl && nameEl.focus) {
        setTimeout(() => nameEl.focus({ preventScroll: true }), 420);
      }
    }, 80);
  }

  function renderCourses() {
    const host = document.getElementById("coursesContent");
    const data = window.COURSES_DATA;
    if (!host || !data) return;

    const header = el("div", { class: "courses-header" }, [
      el("span", { class: "courses-eyebrow", text: data.eyebrow }),
      el("h2", { text: data.title }),
      el("p", { class: "courses-intro", text: data.intro })
    ]);

    const filterRow = el("div", { class: "courses-filter-row", role: "group", "aria-label": "Filter courses" },
      data.filters.map((f) => el("button", {
        type: "button",
        class: `courses-filter-btn${activeCourseFilter === f.id ? " active" : ""}`,
        text: f.label,
        onclick: () => {
          activeCourseFilter = f.id;
          renderCourses();
        }
      }))
    );

    const visibleCourses = activeCourseFilter === "all"
      ? data.courses
      : data.courses.filter((c) => c.category === activeCourseFilter);

    const grid = el("div", { class: "courses-grid" }, visibleCourses.map((c) =>
      el("article", { class: `course-card ${c.accent}` }, [
        el("div", { class: "course-card-head" }, [
          el("span", { class: "course-badge", text: c.badge }),
          el("span", { class: "course-sanskrit", text: c.sanskrit })
        ]),
        el("h3", { text: c.title }),
        el("p", { class: "course-subtitle", text: c.subtitle }),
        el("p", { class: "course-desc", text: c.description }),
        el("div", { class: "course-meta-stack" }, [
          el("div", { class: "course-meta-line" }, [
            el("strong", { text: "Format: " }),
            el("span", { text: c.format })
          ]),
          el("div", { class: "course-meta-line" }, [
            el("strong", { text: "Why join: " }),
            el("span", { text: c.highlight })
          ])
        ]),
        el("ul", { class: "course-syllabus" }, c.modules.map((m) => el("li", { text: m }))),
        el("div", { class: "course-actions" }, [
          el("button", {
            type: "button",
            class: "course-enroll-btn",
            text: "Register Interest →",
            onclick: () => openCourseInterest(c)
          }),
          el("button", {
            type: "button",
            class: "course-preview-btn",
            text: c.previewLabel,
            onclick: () => switchView(c.previewNav)
          })
        ])
      ])
    ));

    const noteBanner = el("div", { class: "courses-note-banner" }, [
      el("strong", { text: "Early Access: " }),
      el("span", { text: "Click “Register Interest” on any course above to send us a quick note via the Reach Out form — we will notify you first as each program opens." })
    ]);

    host.replaceChildren(header, filterRow, grid, noteBanner);
  }

  // Public bridge for Account / Login & Cloud Sync module (account.js)
  window.ADHYATMA_APP_BRIDGE = {
    getSnapshot: () => buildSnapshotObject(),
    isLocalProfileActive: () => Boolean(state.profile && state.profile.localActive),
    applyCloudSnapshot: (cloudData) => {
      if (!cloudData || typeof cloudData !== "object") return;
      state.visited = new Set(Array.isArray(cloudData.visited) ? cloudData.visited : []);
      state.bookmarked = new Set(Array.isArray(cloudData.bookmarked) ? cloudData.bookmarked : []);
      state.notes = cloudData.notes && typeof cloudData.notes === "object" ? Object.assign({}, cloudData.notes) : {};
      state.draftTitle = typeof cloudData.draftTitle === "string" ? cloudData.draftTitle : "";
      state.draftIds = Array.isArray(cloudData.draftIds) ? cloudData.draftIds.filter((id) => BY_ID[id]) : [];
      state.savedTrips = Array.isArray(cloudData.savedTrips) ? cloudData.savedTrips : [];

      const cv = cloudData.vishnu || {};
      state.vishnu.visited = new Set(Array.isArray(cv.visited) ? cv.visited : []);
      state.vishnu.bookmarked = new Set(Array.isArray(cv.bookmarked) ? cv.bookmarked : []);
      state.vishnu.notes = cv.notes && typeof cv.notes === "object" ? Object.assign({}, cv.notes) : {};
      state.vishnu.draftTitle = typeof cv.draftTitle === "string" ? cv.draftTitle : "";
      state.vishnu.draftIds = Array.isArray(cv.draftIds) ? cv.draftIds.filter((id) => V_BY_ID[id]) : [];
      state.vishnu.savedTrips = Array.isArray(cv.savedTrips) ? cv.savedTrips : [];

      const cs = cloudData.shakti || {};
      state.shakti.visited = new Set(Array.isArray(cs.visited) ? cs.visited : []);
      state.shakti.bookmarked = new Set(Array.isArray(cs.bookmarked) ? cs.bookmarked : []);
      state.shakti.notes = cs.notes && typeof cs.notes === "object" ? Object.assign({}, cs.notes) : {};
      state.shakti.draftTitle = typeof cs.draftTitle === "string" ? cs.draftTitle : "";
      state.shakti.draftIds = Array.isArray(cs.draftIds) ? cs.draftIds.filter((id) => S_BY_ID[id]) : [];
      state.shakti.savedTrips = Array.isArray(cs.savedTrips) ? cs.savedTrips : [];

      const cg = cloudData.ganapati || {};
      state.ganapati.visited = new Set(Array.isArray(cg.visited) ? cg.visited : []);
      state.ganapati.bookmarked = new Set(Array.isArray(cg.bookmarked) ? cg.bookmarked : []);
      state.ganapati.notes = cg.notes && typeof cg.notes === "object" ? Object.assign({}, cg.notes) : {};
      state.ganapati.draftTitle = typeof cg.draftTitle === "string" ? cg.draftTitle : "";
      state.ganapati.draftIds = Array.isArray(cg.draftIds) ? cg.draftIds.filter((id) => G_BY_ID[id]) : [];
      state.ganapati.savedTrips = Array.isArray(cg.savedTrips) ? cg.savedTrips : [];

      state.favoriteStotras = new Set(Array.isArray(cloudData.favoriteStotras) ? cloudData.favoriteStotras : []);
      state.courseInterests = Array.isArray(cloudData.courseInterests) ? cloudData.courseInterests : [];
      state.lastAudio = cloudData.lastAudio && cloudData.lastAudio.templeId ? cloudData.lastAudio : null;
      state.customTours = Array.isArray(cloudData.customTours) ? cloudData.customTours : [];
      state.tourDrafts = cloudData.tourDrafts && typeof cloudData.tourDrafts === "object" ? Object.assign({}, cloudData.tourDrafts) : {};
      if (cloudData.profile) state.profile = Object.assign({}, state.profile, cloudData.profile, { localActive: false });
      if (cloudData.audioLang && AUDIO_LANGS[cloudData.audioLang]) {
        state.audio.lang = cloudData.audioLang;
        syncLangSwitchers();
      }
      persist(true);
      refreshAllPersonalViews();
    },
    getTourData: () => ({
      customTours: Array.isArray(state.customTours) ? state.customTours : [],
      tourDrafts: state.tourDrafts && typeof state.tourDrafts === "object" ? state.tourDrafts : {},
    }),
    saveTourData: (patch) => {
      if (!patch || typeof patch !== "object") return;
      if (Array.isArray(patch.customTours)) state.customTours = patch.customTours;
      if (patch.tourDrafts && typeof patch.tourDrafts === "object") state.tourDrafts = patch.tourDrafts;
      persist();
    },
    updateProfile: (patch, skipNotify = false) => {
      state.profile = Object.assign({}, state.profile, patch || {});
      persist(Boolean(skipNotify));
    },
    setAudioLang: (lang) => setAudioLang(lang),
    switchView: (view) => switchView(view),
    openShrine: (id) => {
      if (findTemple(id)) openModal(id, "overview");
    },
    getShrineMeta: (id) => {
      const t = findTemple(id);
      return t ? { id: t.id, name: t.name, city: t.city, state: t.state } : null;
    },
    resumeSavedAudio: () => {
      if (!state.lastAudio || !state.lastAudio.templeId) return;
      if (state.lastAudio.lang && AUDIO_LANGS[state.lastAudio.lang]) {
        state.audio.lang = state.lastAudio.lang;
        syncLangSwitchers();
      }
      playTempleChapter(state.lastAudio.templeId, state.lastAudio.chapterIdx || 0);
    },
    openStotra: (deityKey, stotraId, nav) => {
      stotraUiState.selectedByDeity[deityKey] = stotraId;
      switchView(nav);
    },
    toggleFavoriteStotra: (deityKey, stotraId) => {
      if (!requireLoginForTracking()) return;
      const k = `${deityKey}:${stotraId}`;
      if (state.favoriteStotras.has(k)) state.favoriteStotras.delete(k);
      else state.favoriteStotras.add(k);
      persist();
    },
    getDashboardStats: () => {
      const mapShrine = (t, sec, tradition, traditionKey) => ({
        id: t.id,
        name: t.name,
        city: t.city || "",
        state: t.state || "",
        tradition,
        traditionKey,
        visited: sec.visited.has(t.id),
        bookmarked: sec.bookmarked.has(t.id),
      });
      return {
        profile: state.profile,
        traditions: [
          { label: "Mahadev", cls: "is-mahadev", visited: state.visited.size, total: TEMPLES.length, plannerNav: "yatra" },
          { label: "Mahavishnu", cls: "is-vishnu", visited: state.vishnu.visited.size, total: V_TEMPLES.length, plannerNav: "vishnu-yatra" },
          { label: "Shakti", cls: "is-shakti", visited: state.shakti.visited.size, total: S_TEMPLES.length, plannerNav: "shakti-yatra" },
          { label: "Ganapati", cls: "is-ganapati", visited: state.ganapati.visited.size, total: G_TEMPLES.length, plannerNav: "ganapati-yatra" },
        ],
        totalBookmarks:
          state.bookmarked.size +
          state.vishnu.bookmarked.size +
          state.shakti.bookmarked.size +
          state.ganapati.bookmarked.size,
        totalSavedTrips:
          state.savedTrips.length +
          state.vishnu.savedTrips.length +
          state.shakti.savedTrips.length +
          state.ganapati.savedTrips.length +
          (Array.isArray(state.customTours) ? state.customTours.length : 0),
        allShrines: [
          ...TEMPLES.map((t) => mapShrine(t, state, "Mahadev", "mahadev")),
          ...G_TEMPLES.map((t) => mapShrine(t, state.ganapati, "Ganapati", "ganapati")),
          ...V_TEMPLES.map((t) => mapShrine(t, state.vishnu, "Mahavishnu", "vishnu")),
          ...S_TEMPLES.map((t) => mapShrine(t, state.shakti, "Shakti", "shakti")),
        ],
      };
    },
    resetToLoggedOutState: () => {
      state.visited.clear(); state.bookmarked.clear(); state.notes = {}; state.draftTitle = ""; state.draftIds = []; state.savedTrips = [];
      state.vishnu.visited.clear(); state.vishnu.bookmarked.clear(); state.vishnu.notes = {}; state.vishnu.draftTitle = ""; state.vishnu.draftIds = []; state.vishnu.savedTrips = [];
      state.shakti.visited.clear(); state.shakti.bookmarked.clear(); state.shakti.notes = {}; state.shakti.draftTitle = ""; state.shakti.draftIds = []; state.shakti.savedTrips = [];
      state.ganapati.visited.clear(); state.ganapati.bookmarked.clear(); state.ganapati.notes = {}; state.ganapati.draftTitle = ""; state.ganapati.draftIds = []; state.ganapati.savedTrips = [];
      state.favoriteStotras.clear();
      state.courseInterests = [];
      state.lastAudio = null;
      state.customTours = [];
      state.tourDrafts = {};
      state.profile = { name: "", email: "", phone: "", homeCity: "", localActive: false, reminders: {} };
      if (window.ADHYATMA_ASTROLOGY && window.ADHYATMA_ASTROLOGY.resetSession) window.ADHYATMA_ASTROLOGY.resetSession();
      if (window.ADHYATMA_YATRA_PLANNER && window.ADHYATMA_YATRA_PLANNER.refreshAll) window.ADHYATMA_YATRA_PLANNER.refreshAll();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          theme: state.theme,
          speechRate: state.audio.rate,
          audioLang: state.audio.lang,
        }));
      } catch {}
      refreshAllPersonalViews();
    },
    clearAllUserData: () => {
      state.visited.clear(); state.bookmarked.clear(); state.notes = {}; state.draftTitle = ""; state.draftIds = []; state.savedTrips = [];
      state.vishnu.visited.clear(); state.vishnu.bookmarked.clear(); state.vishnu.notes = {}; state.vishnu.draftTitle = ""; state.vishnu.draftIds = []; state.vishnu.savedTrips = [];
      state.shakti.visited.clear(); state.shakti.bookmarked.clear(); state.shakti.notes = {}; state.shakti.draftTitle = ""; state.shakti.draftIds = []; state.shakti.savedTrips = [];
      state.ganapati.visited.clear(); state.ganapati.bookmarked.clear(); state.ganapati.notes = {}; state.ganapati.draftTitle = ""; state.ganapati.draftIds = []; state.ganapati.savedTrips = [];
      state.favoriteStotras.clear();
      state.courseInterests = [];
      state.lastAudio = null;
      state.profile = { name: "", email: "", phone: "", homeCity: "", localActive: false, reminders: {} };
      if (window.ADHYATMA_ASTROLOGY && window.ADHYATMA_ASTROLOGY.resetSession) window.ADHYATMA_ASTROLOGY.resetSession();
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      refreshAllPersonalViews();
    },
    refreshAllPersonalViews: () => refreshAllPersonalViews(),
    showToast: (msg) => showToast(msg),
  };

  // Boot
  applyTheme();
  syncLangSwitchers();
  updateHeroStats();
  renderExplore();
  updateMiniPlayer();
  if (window.ADHYATMA_ACCOUNT && window.ADHYATMA_ACCOUNT.init) {
    window.ADHYATMA_ACCOUNT.init();
  }
  if (window.ADHYATMA_I18N && window.ADHYATMA_I18N.init) {
    window.ADHYATMA_I18N.init();
  }
  const initialHash = (window.location && window.location.hash ? window.location.hash.replace("#", "").trim() : "");
  if ([
    "home", "about", "courses", "account", "adhyatma-overview", "adhyatma-bhakti", "adhyatma-astrology", "adhyatma-sanskaras",
    "explore", "map", "rudra", "astro", "mahadev-stotras", "live", "yatra",
    "vishnu-explore", "vishnu-map", "vishnu-seva", "vishnu-stotras", "vishnu-live", "vishnu-yatra",
    "shakti-explore", "shakti-map", "shakti-puja", "shakti-stotras", "shakti-live", "shakti-yatra",
    "ganapati-explore", "ganapati-map", "ganapati-ashtavinayak", "ganapati-puja", "ganapati-stotras", "ganapati-live", "ganapati-yatra"
  ].includes(initialHash)) {
    switchView(initialHash);
  }
})();
