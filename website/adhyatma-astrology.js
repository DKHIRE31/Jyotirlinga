// Adhyatma -> Astrology sub-tab:
// 1) Relevance of Vedic Astrology (Jyotish) to Adhyatma, Sadhana & Bhakti
// 2) Interactive Birth Details Upload & Real Sidereal Horoscope Generator (uses window.JYOTISH_ENGINE)
// 3) Coming Soon: Spiritual & Astrological Guidance by Experts
// Zero .innerHTML — pure safe DOM & SVG creation.

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const DATA = {
    eyebrow: "ज्योतिष • The Eye of Inner Light",
    title: "Astrology & Adhyatma",
    sanskritQuote: {
      devanagari: "वेदानां चक्षुः ज्योतिषम् ।\nतस्माद्यज्ञार्थमभिहितं कालज्ञानम् ॥",
      english: "vedānāṃ cakṣuḥ jyotiṣam |\ntasmādyajñārthamabhihitaṃ kālajñānam ||",
      meaning: "Jyotish (Vedic Astrology) is revered as the very eye of the Vedas — the sacred lamp of time that illuminates karma, inner temperament, and right spiritual rhythm. — Vedanga Jyotisha tradition"
    },
    intro: "In Sanatan Dharma, Jyotish is not superstition or rigid fatalism — it is a spiritual compass. While Adhyatma asks 'Who am I?', your horoscope (Janma Kundali) gently shows the exact temperament, strengths, habits, and karmic weather your soul brought into this lifetime — helping you choose the kind of sadhana, mantra, and bhakti that feels natural, steady, and deeply transformative.",
    relevanceCards: [
      {
        tag: "Purpose",
        sanskrit: "दृष्टिः",
        heading: "Why Jyotish Matters to Adhyatma",
        summary: "Spiritual growth becomes far gentler when you work with your nature instead of fighting it.",
        points: [
          "Reveals your innate mental rhythm (Moon sign), life direction (Lagna), and deepest karmic lessons.",
          "Explains why one seeker thrives in silent meditation while another awakens effortlessly through kirtan or selfless service.",
          "Turns life's difficult seasons from confusing setbacks into meaningful chapters of inner maturity."
        ]
      },
      {
        tag: "Sadhana",
        sanskrit: "साधना",
        heading: "Choosing the Right Sadhana",
        summary: "Your chart's dominant elements (Tattva) and planetary strengths shape your most effective daily practice.",
        points: [
          "Fire-dominant charts flourish with dynamic Karma Yoga, Surya Arghya, vigorous mantra, and steady discipline.",
          "Water-dominant charts melt easily into heartfelt Bhakti, evening diya prayer, abhangs, and emotional surrender.",
          "Air-dominant charts steady quickly through Pranayama, Gita study (Jnana), and attentive listening (Shravanam).",
          "Earth-dominant charts deepen beautifully through grounded daily puja (Archanam), seva, and simple routine."
        ]
      },
      {
        tag: "Bhakti",
        sanskrit: "भक्तिः",
        heading: "Understanding Your Path of Bhakti",
        summary: "Every heart loves God in its own sacred language — your Kundali hints at which door opens easiest.",
        points: [
          "The 5th house (Purva Punya & Mantra) and 9th house (Dharma & Grace) point toward natural affinity for Shiva, Vishnu, Devi, or Ganapati.",
          "The Atmakaraka (highest-degree planet) highlights the core virtue your soul longs to master — from compassion to patience to truthfulness.",
          "Helps you pick 1–2 forms of Nava Vidha Bhakti (such as Smaranam, Kirtanam, or Dasyam) that sustain lifelong joy."
        ]
      },
      {
        tag: "Timing",
        sanskrit: "कालः",
        heading: "Right Timing (Dasha & Muhurta)",
        summary: "Just as nature has seasons for sowing and resting, your life moves through planetary periods (Dashas).",
        points: [
          "Vimshottari Mahadasha reveals when to focus on outward building, inward study, healing, or deep surrender.",
          "Sacred observances — Ekadashi, Pradosham, Sankashti, Shravan Somwars — harmonize your mind with lunar cycles.",
          "Reduces anxiety by reminding you that challenging phases are temporary weather passing across an unchanging sky."
        ]
      },
      {
        tag: "Self-Care",
        sanskrit: "संतुलनम्",
        heading: "Emotional Balance & Humility",
        summary: "Knowing your recurring blind spots invites gentle self-compassion rather than guilt.",
        points: [
          "Afflicted or intense placements encourage sattvic habits — grounding breath, forgiveness, charity (daan), and honest reflection.",
          "Replaces comparison with gratitude: every horoscope carries its own unique gifts and its own curriculum of growth."
        ]
      },
      {
        tag: "Free Will",
        sanskrit: "पुरुषार्थः",
        heading: "Grace & Effort Above Fate",
        summary: "Astrology illuminates the weather; your awareness, devotion, and choices decide how you sail.",
        points: [
          "Traditional wisdom teaches that Prarabdha (past momentum) sets the stage, while Purushartha (sincere effort) and Bhakti write the next scene.",
          "Never treat a chart as a sentence of fear — the truest remedy for every chart is steady remembrance, kindness, and trust in the Divine."
        ]
      }
    ],
    elementsTitle: "How Your Chart's Four Elements Shape Sadhana",
    elementsSub: "A balanced glance at your Lagna, Sun, Moon, and planets reveals the spiritual rhythm that steadies your mind best.",
    elements: [
      {
        name: "Agni (Fire)",
        signs: "Aries • Leo • Sagittarius",
        sadhana: "Surya Arghya, brisk pranayama, stotra recitation & disciplined Karma Yoga.",
        bhakti: "Dasyam & Kirtanam"
      },
      {
        name: "Prithvi (Earth)",
        signs: "Taurus • Virgo • Capricorn",
        sadhana: "Steady home altar puja, fixed daily timing, charity & mindful seva.",
        bhakti: "Archanam & Padasevanam"
      },
      {
        name: "Vayu (Air)",
        signs: "Gemini • Libra • Aquarius",
        sadhana: "Anulom-Vilom breathwork, Gita/Upanishad reading & single-mantra focus.",
        bhakti: "Shravanam & Smaranam"
      },
      {
        name: "Jala (Water)",
        signs: "Cancer • Scorpio • Pisces",
        sadhana: "Evening lamp meditation, devotional music/abhangs & quiet surrender.",
        bhakti: "Sakhyam & Atmanivedanam"
      }
    ],
    pillarsTitle: "Key Spiritual Markers Inside a Birth Chart",
    pillars: [
      {
        code: "1st House",
        sanskrit: "लग्न (Lagna)",
        desc: "Your rising sign — shapes your body rhythm, natural approach to life, and how you begin any new sadhana."
      },
      {
        code: "Moon Sign",
        sanskrit: "चन्द्र राशि",
        desc: "Governs your emotional mind, daily peace, and Janma Nakshatra — key for choosing calming mantras and Jyotirlinga resonance."
      },
      {
        code: "5th House",
        sanskrit: "पूर्वपुण्य",
        desc: "House of past-life merit, mantra siddhi, creativity, and intuitive connection with your cherished deity (Ishta Devata)."
      },
      {
        code: "9th House",
        sanskrit: "धर्म भाव",
        desc: "House of dharma, higher wisdom, guru grace, pilgrimages, and lifelong spiritual faith."
      }
    ],
    comingSoon: {
      badge: "Coming Soon",
      title: "Spiritual & Astrological Guidance by Experts",
      subtitle: "Soon you will be able to connect directly with experienced, traditional Vedic astrologers (Jyotishis) and spiritual mentors for compassionate, non-fear-based personal guidance rooted in Sanatan Dharma.",
      items: [
        {
          icon: "☉",
          heading: "1-on-1 Kundali Reading",
          desc: "In-depth personal review of your Lagna, Navamsa (D9), planetary yogas, and active Dasha cycle."
        },
        {
          icon: "ॐ",
          heading: "Personal Sadhana & Bhakti Plan",
          desc: "Tailored guidance on Ishta Devata, Nava Vidha Bhakti, daily mantra rhythm, and gentle sattvic remedies."
        },
        {
          icon: "✦",
          heading: "Muhurta & Yatra Timing",
          desc: "Auspicious timing guidance for pilgrimages, housewarming, spiritual vows (sankalpa), and life milestones."
        }
      ]
    }
  };

  // North-Indian diamond chart house label coordinates (viewBox 0 0 400 400)
  const NORTH_HOUSE_POS = {
    1:  { x: 200, y: 100, signX: 200, signY: 168 },
    2:  { x: 100, y: 42,  signX: 100, signY: 84 },
    3:  { x: 42,  y: 100, signX: 84,  signY: 104 },
    4:  { x: 100, y: 200, signX: 168, signY: 204 },
    5:  { x: 42,  y: 300, signX: 84,  signY: 304 },
    6:  { x: 100, y: 356, signX: 100, signY: 322 },
    7:  { x: 200, y: 300, signX: 200, signY: 240 },
    8:  { x: 300, y: 356, signX: 300, signY: 322 },
    9:  { x: 358, y: 300, signX: 316, signY: 304 },
    10: { x: 300, y: 200, signX: 232, signY: 204 },
    11: { x: 358, y: 100, signX: 316, signY: 104 },
    12: { x: 300, y: 42,  signX: 300, signY: 84 }
  };

  const astroUi = {
    form: {
      name: "",
      date: "",
      time: "",
      place: "Pune, Maharashtra, India",
      lat: "18.5204",
      lon: "73.8567",
      tzOffset: "5.5",
      tzName: "Asia/Kolkata"
    },
    chart: null,
    statusMsg: "",
    statusTone: "info", // info | success | error
    lookingUp: false,
    placeResults: [],
    placeDropdownOpen: false,
    placeSearchMsg: "",
    placeTimer: null,
    placeReqSeq: 0,
    hydratedFromProfile: false
  };

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === "text") node.textContent = v;
      else if (k === "class") node.className = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else if (k === "disabled" || k === "selected" || k === "required") node[k] = Boolean(v);
      else node.setAttribute(k, String(v));
    });
    (Array.isArray(children) ? children : [children]).forEach((ch) => {
      if (!ch) return;
      node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
    });
    return node;
  }

  function svgEl(tag, attrs = {}, text = "") {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    });
    if (text) node.textContent = text;
    return node;
  }

  function bridge() {
    return window.ADHYATMA_APP_BRIDGE || null;
  }

  function hydrateFromSavedProfile() {
    const b = bridge();
    if (!b || astroUi.hydratedFromProfile) return;
    const snap = b.getSnapshot();
    const saved = snap && snap.profile && snap.profile.birthDetails;
    if (saved && saved.date && saved.time) {
      astroUi.form = {
        name: saved.name || "",
        date: saved.date,
        time: saved.time,
        place: saved.place || "Pune, Maharashtra, India",
        lat: String(saved.lat !== undefined ? saved.lat : "18.5204"),
        lon: String(saved.lon !== undefined ? saved.lon : "73.8567"),
        tzOffset: String(saved.tzOffset !== undefined ? saved.tzOffset : "5.5"),
        tzName: saved.tzName || ""
      };
      try {
        if (window.JYOTISH_ENGINE) {
          astroUi.chart = window.JYOTISH_ENGINE.computeChart({
            name: astroUi.form.name,
            date: astroUi.form.date,
            time: astroUi.form.time,
            place: astroUi.form.place,
            lat: Number(astroUi.form.lat),
            lon: Number(astroUi.form.lon),
            tzOffset: Number(astroUi.form.tzOffset),
            tzName: astroUi.form.tzName
          });
          astroUi.statusMsg = "Loaded your saved birth details from your account.";
          astroUi.statusTone = "success";
        }
      } catch {}
      astroUi.hydratedFromProfile = true;
    }
  }

  function buildNorthIndianChartSvg(chart) {
    const svg = svgEl("svg", {
      viewBox: "0 0 400 400",
      class: "kundali-svg",
      role: "img",
      "aria-label": `North Indian Janma Kundali diamond chart with ${chart.lagna.rashi.sa} Lagna`
    });

    // Warm ivory background
    svg.appendChild(svgEl("rect", { x: 2, y: 2, width: 396, height: 396, rx: 10, fill: "#fffaf0", stroke: "#a6261d", "stroke-width": 3 }));
    // Diagonals
    svg.appendChild(svgEl("line", { x1: 2, y1: 2, x2: 398, y2: 398, stroke: "#c98b44", "stroke-width": 1.6 }));
    svg.appendChild(svgEl("line", { x1: 398, y1: 2, x2: 2, y2: 398, stroke: "#c98b44", "stroke-width": 1.6 }));
    // Inner diamond
    svg.appendChild(svgEl("polygon", { points: "200,2 398,200 200,398 2,200", fill: "none", stroke: "#a6261d", "stroke-width": 2 }));

    chart.houses.forEach((h) => {
      const pos = NORTH_HOUSE_POS[h.house];
      if (!pos) return;

      // Rashi sign number (1-12)
      svg.appendChild(svgEl("text", {
        x: pos.signX,
        y: pos.signY,
        "text-anchor": "middle",
        "dominant-baseline": "central",
        fill: "#a6261d",
        "font-size": 12,
        "font-weight": 700,
        "font-family": "Plus Jakarta Sans, sans-serif"
      }, String(h.signIndex + 1)));

      const labels = [];
      if (h.house === 1) labels.push("Lg");
      h.planets.forEach((p) => {
        labels.push(`${p.code}${p.retro && p.code !== "Ra" && p.code !== "Ke" ? "®" : ""}${p.isAtmakaraka ? "*" : ""}`);
      });

      if (labels.length) {
        // Dynamically pack & scale labels so all 12 bodies (incl. Ur, Ne, Pl) + Lg fit cleanly inside each diamond/triangle
        const perLine = labels.length >= 5 ? 3 : 2;
        const lines = [];
        for (let i = 0; i < labels.length; i += perLine) {
          lines.push(labels.slice(i, i + perLine).join(" "));
        }
        const fontSize = labels.length >= 6 ? 10.5 : (labels.length >= 4 ? 11.5 : 13);
        const lineHeight = labels.length >= 6 ? 12.5 : (labels.length >= 4 ? 14 : 16);
        const startY = pos.y - ((lines.length - 1) * lineHeight) / 2;
        lines.forEach((ln, idx) => {
          svg.appendChild(svgEl("text", {
            x: pos.x,
            y: startY + idx * lineHeight,
            "text-anchor": "middle",
            "dominant-baseline": "central",
            fill: h.house === 1 ? "#7a1d14" : "#261810",
            "font-size": fontSize,
            "font-weight": 700,
            "font-family": "Plus Jakarta Sans, sans-serif"
          }, ln));
        });
      }
    });

    return svg;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function saveBirthDetailsIfSignedIn(details) {
    const b = bridge();
    if (!b) return false;
    const isLoggedIn = Boolean(window.ADHYATMA_ACCOUNT && window.ADHYATMA_ACCOUNT.isLoggedIn && window.ADHYATMA_ACCOUNT.isLoggedIn());
    if (!isLoggedIn) return false;
    b.updateProfile({ birthDetails: details });
    return true;
  }

  function handleGenerate(evt) {
    if (evt && evt.preventDefault) evt.preventDefault();
    const eng = window.JYOTISH_ENGINE;
    if (!eng) {
      astroUi.statusMsg = "Horoscope calculation engine is still loading. Please refresh.";
      astroUi.statusTone = "error";
      renderAdhyatmaAstrology();
      return;
    }
    try {
      const payload = {
        name: astroUi.form.name.trim(),
        date: astroUi.form.date.trim(),
        time: astroUi.form.time.trim(),
        place: astroUi.form.place.trim() || "Custom Location",
        lat: Number(astroUi.form.lat),
        lon: Number(astroUi.form.lon),
        tzOffset: Number(astroUi.form.tzOffset),
        tzName: astroUi.form.tzName || ""
      };
      const chart = eng.computeChart(payload);
      astroUi.chart = chart;
      astroUi.placeDropdownOpen = false;
      const savedCloud = saveBirthDetailsIfSignedIn(payload);
      astroUi.statusMsg = savedCloud
        ? "Horoscope generated and auto-saved to your account!"
        : "Horoscope generated! Sign in to automatically save your birth details across devices.";
      astroUi.statusTone = "success";
    } catch (err) {
      astroUi.statusMsg = err && err.message ? err.message : "Could not generate horoscope. Please check your birth details.";
      astroUi.statusTone = "error";
    }
    renderAdhyatmaAstrology();
  }

  function formatUtcOffsetLabel(offset) {
    const n = Number(offset);
    if (isNaN(n)) return "";
    const sign = n >= 0 ? "+" : "-";
    const abs = Math.abs(n);
    const hrs = Math.floor(abs);
    const mins = Math.round((abs - hrs) * 60);
    return mins ? `UTC${sign}${hrs}:${String(mins).padStart(2, "0")}` : `UTC${sign}${hrs}`;
  }

  function recomputeTzFromDateIfKnown() {
    const eng = window.JYOTISH_ENGINE;
    if (!eng || !eng.computeTzOffsetForDate || !astroUi.form.tzName) return;
    const nextTz = eng.computeTzOffsetForDate(
      astroUi.form.tzName,
      astroUi.form.date,
      astroUi.form.time,
      astroUi.form.tzOffset
    );
    astroUi.form.tzOffset = String(nextTz);
    const tzEl = document.getElementById("jyotishTzInput");
    if (tzEl) tzEl.value = astroUi.form.tzOffset;
    const hintEl = document.getElementById("jyotishTzHint");
    if (hintEl) {
      hintEl.textContent = `${astroUi.form.tzName} • ${formatUtcOffsetLabel(nextTz)} (DST auto-adjusted for birth date)`;
    }
  }

  function selectPlaceResult(found) {
    const eng = window.JYOTISH_ENGINE;
    const computedTz = (eng && eng.computeTzOffsetForDate && found.tzName)
      ? eng.computeTzOffsetForDate(found.tzName, astroUi.form.date, astroUi.form.time, found.tz)
      : found.tz;
    astroUi.form.place = found.name;
    astroUi.form.lat = String(found.lat);
    astroUi.form.lon = String(found.lon);
    astroUi.form.tzOffset = String(computedTz);
    astroUi.form.tzName = found.tzName || "";
    astroUi.placeResults = [];
    astroUi.placeDropdownOpen = false;
    astroUi.placeSearchMsg = "";
    astroUi.statusMsg = `Selected ${found.name} (${found.lat}, ${found.lon} • ${formatUtcOffsetLabel(computedTz)}${found.tzName ? ` • ${found.tzName}` : ""}).`;
    astroUi.statusTone = "success";
    renderAdhyatmaAstrology();
  }

  function updatePlaceDropdownDom() {
    const box = document.getElementById("jyotishPlaceResults");
    if (!box) return;
    if (!astroUi.placeDropdownOpen) {
      box.setAttribute("hidden", "hidden");
      box.replaceChildren();
      return;
    }
    box.removeAttribute("hidden");
    const items = [];
    if (astroUi.lookingUp) {
      items.push(el("div", { class: "jyotish-place-empty", text: "Searching cities worldwide..." }));
    } else if (astroUi.placeResults.length) {
      astroUi.placeResults.forEach((it) => {
        const sub = `${it.lat}, ${it.lon} • ${formatUtcOffsetLabel(it.tz)}${it.tzName ? ` • ${it.tzName}` : ""}`;
        items.push(el("button", {
          type: "button",
          class: "jyotish-place-opt",
          onmousedown: (e) => {
            e.preventDefault();
            selectPlaceResult(it);
          }
        }, [
          el("strong", { text: it.name }),
          el("small", { text: sub })
        ]));
      });
    } else if (astroUi.placeSearchMsg) {
      items.push(el("div", { class: "jyotish-place-empty", text: astroUi.placeSearchMsg }));
    }
    box.replaceChildren(...items);
  }

  async function runWorldwidePlaceSearch(openMenuOnly = false) {
    const eng = window.JYOTISH_ENGINE;
    if (!eng || !eng.searchPlacesWorldwide) return;
    const q = astroUi.form.place.trim();
    if (q.length < 2) {
      if (!openMenuOnly) {
        astroUi.statusMsg = "Enter at least 2 letters of any city or town worldwide, then tap Find City.";
        astroUi.statusTone = "error";
        renderAdhyatmaAstrology();
      } else {
        astroUi.placeResults = [];
        astroUi.placeDropdownOpen = false;
        updatePlaceDropdownDom();
      }
      return;
    }

    const reqId = ++astroUi.placeReqSeq;
    astroUi.lookingUp = true;
    astroUi.placeDropdownOpen = true;
    astroUi.placeSearchMsg = "";
    updatePlaceDropdownDom();
    const btn = document.getElementById("jyotishFindCityBtn");
    if (btn && !openMenuOnly) {
      btn.disabled = true;
      btn.textContent = "Searching...";
    }

    try {
      const list = await eng.searchPlacesWorldwide(q, astroUi.form.date, astroUi.form.time);
      if (reqId !== astroUi.placeReqSeq) return;
      astroUi.placeResults = list;
      astroUi.placeSearchMsg = list.length ? "" : "No matching cities found.";
      astroUi.placeDropdownOpen = true;
      if (!openMenuOnly && list.length === 1) {
        astroUi.lookingUp = false;
        selectPlaceResult(list[0]);
        return;
      }
    } catch (err) {
      if (reqId !== astroUi.placeReqSeq) return;
      astroUi.placeResults = [];
      astroUi.placeSearchMsg = err && err.message ? err.message : "Could not search cities right now. Enter Latitude & Longitude manually.";
      astroUi.placeDropdownOpen = true;
    } finally {
      if (reqId === astroUi.placeReqSeq) {
        astroUi.lookingUp = false;
        updatePlaceDropdownDom();
        if (btn && !openMenuOnly) {
          btn.disabled = false;
          btn.textContent = "Find City";
        }
      }
    }
  }

  function handleLookupPlace() {
    runWorldwidePlaceSearch(false);
  }

  function handleUploadJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        const src = parsed.birthDetails || parsed.meta || parsed;
        if (!src || !src.date || !src.time) {
          throw new Error("File must contain date (YYYY-MM-DD) and time (HH:MM) fields.");
        }
        astroUi.form = {
          name: String(src.name || ""),
          date: String(src.date),
          time: String(src.time),
          place: String(src.place || "Custom Location"),
          lat: String(src.lat !== undefined ? src.lat : "18.5204"),
          lon: String(src.lon !== undefined ? src.lon : "73.8567"),
          tzOffset: String(src.tzOffset !== undefined ? src.tzOffset : "5.5"),
          tzName: String(src.tzName || "")
        };
        handleGenerate();
      } catch (err) {
        astroUi.statusMsg = `Could not read birth details file: ${err && err.message ? err.message : "Invalid JSON format."}`;
        astroUi.statusTone = "error";
        renderAdhyatmaAstrology();
      }
    };
    reader.readAsText(file);
  }

  function openExpertsInterest() {
    const b = bridge();
    if (!b) return;
    b.switchView("about");
    setTimeout(() => {
      const topicEl = document.getElementById("contactTopic");
      const msgEl = document.getElementById("contactMessage");
      const section = document.getElementById("reachOutSection");
      if (topicEl) topicEl.value = "Spiritual & Astrological Guidance Inquiry";
      if (msgEl && !msgEl.value.trim()) {
        msgEl.value = "Namaste, I would like to be notified when Spiritual & Astrological Guidance by experts opens.";
      }
      if (section && section.scrollIntoView) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 180);
  }

  function renderHoroscopeForm() {
    const eng = window.JYOTISH_ENGINE;
    const cities = (eng && eng.CITIES) || [];

    const nameIn = el("input", {
      type: "text",
      class: "jyotish-input",
      placeholder: "Your name (optional)",
      value: astroUi.form.name,
      oninput: (e) => { astroUi.form.name = e.target.value; }
    });
    const dateIn = el("input", {
      type: "date",
      class: "jyotish-input",
      required: true,
      value: astroUi.form.date,
      onchange: (e) => {
        astroUi.form.date = e.target.value;
        recomputeTzFromDateIfKnown();
      }
    });
    const timeIn = el("input", {
      type: "time",
      class: "jyotish-input",
      required: true,
      value: astroUi.form.time,
      onchange: (e) => {
        astroUi.form.time = e.target.value;
        recomputeTzFromDateIfKnown();
      }
    });

    const presetSel = el("select", {
      class: "jyotish-input",
      onchange: (e) => {
        const idx = Number(e.target.value);
        if (!isNaN(idx) && cities[idx]) {
          const c = cities[idx];
          selectPlaceResult({
            name: c.name,
            lat: c.lat,
            lon: c.lon,
            tz: c.tz,
            tzName: c.tzName || ""
          });
        }
      }
    }, [
      el("option", { value: "", text: "Choose a major world city..." }),
      ...cities.map((c, idx) => el("option", {
        value: String(idx),
        text: c.name,
        selected: astroUi.form.place === c.name
      }))
    ]);

    const placeIn = el("input", {
      type: "text",
      class: "jyotish-input",
      autocomplete: "off",
      placeholder: "Search ANY city, town or village worldwide...",
      value: astroUi.form.place,
      oninput: (e) => {
        astroUi.form.place = e.target.value;
        astroUi.form.tzName = "";
        if (astroUi.placeTimer) clearTimeout(astroUi.placeTimer);
        astroUi.placeTimer = setTimeout(() => {
          runWorldwidePlaceSearch(true);
        }, 360);
      },
      onkeydown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (astroUi.placeTimer) clearTimeout(astroUi.placeTimer);
          runWorldwidePlaceSearch(false);
        } else if (e.key === "Escape") {
          astroUi.placeDropdownOpen = false;
          updatePlaceDropdownDom();
        }
      },
      onblur: () => {
        setTimeout(() => {
          astroUi.placeDropdownOpen = false;
          updatePlaceDropdownDom();
        }, 160);
      }
    });

    const placeResultsBox = el("div", {
      id: "jyotishPlaceResults",
      class: "jyotish-place-results",
      role: "listbox",
      hidden: !astroUi.placeDropdownOpen
    });

    const latIn = el("input", {
      type: "number",
      step: "0.0001",
      min: "-66",
      max: "66",
      class: "jyotish-input",
      value: astroUi.form.lat,
      onchange: (e) => { astroUi.form.lat = e.target.value; }
    });
    const lonIn = el("input", {
      type: "number",
      step: "0.0001",
      min: "-180",
      max: "180",
      class: "jyotish-input",
      value: astroUi.form.lon,
      onchange: (e) => { astroUi.form.lon = e.target.value; }
    });
    const tzIn = el("input", {
      id: "jyotishTzInput",
      type: "number",
      step: "0.25",
      min: "-12",
      max: "14",
      class: "jyotish-input",
      value: astroUi.form.tzOffset,
      onchange: (e) => {
        astroUi.form.tzOffset = e.target.value;
        const hintEl = document.getElementById("jyotishTzHint");
        if (hintEl) hintEl.textContent = `Custom offset: ${formatUtcOffsetLabel(e.target.value)}`;
      }
    });

    const tzHintText = astroUi.form.tzName
      ? `${astroUi.form.tzName} • ${formatUtcOffsetLabel(astroUi.form.tzOffset)} (DST auto-adjusted for birth date)`
      : `India = +5.5 • Nepal = +5.75 • USA EST = -5 • UK = 0`;

    const fileInput = el("input", {
      type: "file",
      accept: "application/json,.json",
      style: "display:none;",
      onchange: (e) => {
        if (e.target.files && e.target.files[0]) handleUploadJson(e.target.files[0]);
      }
    });

    return el("section", { class: "jyotish-card", id: "kundaliGeneratorCard" }, [
      el("div", { class: "jyotish-card-head" }, [
        el("div", {}, [
          el("span", { class: "jyotish-eyebrow", text: "Interactive Janma Kundali Engine" }),
          el("h3", { text: "Enter Birth Details & Generate Your Horoscope" }),
          el("p", {
            class: "jyotish-sub",
            text: "Search ANY city, town, or village worldwide — or upload a saved .json file — to compute your Sidereal (Lahiri Ayanamsa) Janma Kundali with all 9 Navagrahas plus Uranus, Neptune & Pluto, Yoni, Gana, Vimshottari Mahadasha, and personalized Sadhana guidance."
          })
        ]),
        el("div", { class: "jyotish-upload-wrap" }, [
          fileInput,
          el("button", {
            type: "button",
            class: "jyotish-ghost-btn",
            text: "Upload Birth Details (.json)",
            onclick: () => fileInput.click()
          })
        ])
      ]),

      el("form", { class: "jyotish-form", onsubmit: handleGenerate }, [
        el("div", { class: "jyotish-form-grid" }, [
          el("label", { class: "jyotish-field" }, [el("span", { text: "Full Name" }), nameIn]),
          el("label", { class: "jyotish-field" }, [el("span", { text: "Date of Birth *" }), dateIn]),
          el("label", { class: "jyotish-field" }, [el("span", { text: "Time of Birth (24h) *" }), timeIn])
        ]),
        el("div", { class: "jyotish-form-grid jyotish-place-row" }, [
          el("label", { class: "jyotish-field" }, [el("span", { text: "Quick Major World City" }), presetSel]),
          el("div", { class: "jyotish-field jyotish-place-wrap" }, [
            el("span", { text: "Or Search ANY City Worldwide (auto-fills timezone)" }),
            el("div", { class: "jyotish-inline-lookup" }, [
              placeIn,
              el("button", {
                id: "jyotishFindCityBtn",
                type: "button",
                class: "jyotish-secondary-btn",
                disabled: astroUi.lookingUp,
                text: astroUi.lookingUp ? "Searching..." : "Find City",
                onclick: handleLookupPlace
              })
            ]),
            placeResultsBox
          ])
        ]),
        el("div", { class: "jyotish-form-grid jyotish-coords-row" }, [
          el("label", { class: "jyotish-field" }, [el("span", { text: "Latitude (°N positive)" }), latIn]),
          el("label", { class: "jyotish-field" }, [el("span", { text: "Longitude (°E positive)" }), lonIn]),
          el("label", { class: "jyotish-field" }, [
            el("span", { text: "UTC Offset (hrs)" }),
            tzIn,
            el("small", { id: "jyotishTzHint", class: "jyotish-tz-hint", text: tzHintText })
          ])
        ]),
        el("div", { class: "jyotish-btn-row" }, [
          el("button", { type: "submit", class: "jyotish-primary-btn", text: "Generate My Horoscope ✦" }),
          astroUi.chart ? el("button", {
            type: "button",
            class: "jyotish-ghost-btn",
            text: "Clear Chart",
            onclick: () => {
              astroUi.chart = null;
              astroUi.statusMsg = "";
              renderAdhyatmaAstrology();
            }
          }) : null
        ])
      ]),

      astroUi.statusMsg
        ? el("div", { class: `account-msg is-${astroUi.statusTone}`, role: "status", style: "margin-top:12px;", text: astroUi.statusMsg })
        : null
    ]);
  }

  function renderHoroscopeResult(chart) {
    if (!chart) return null;
    const b = bridge();
    const eng = window.JYOTISH_ENGINE;

    const summaryPills = el("div", { class: "jyotish-kpi-grid" }, [
      el("div", { class: "jyotish-kpi" }, [el("span", { text: "Lagna (Ascendant)" }), el("strong", { text: `${chart.lagna.rashi.sa} (${chart.lagna.rashi.en})` }), el("small", { class: "notranslate", translate: "no", text: `${chart.lagna.rashi.mr} • ${chart.lagna.degLabel}` })]),
      el("div", { class: "jyotish-kpi" }, [el("span", { text: "Chandra Rashi (Moon)" }), el("strong", { text: `${chart.moonSign.sa} (${chart.moonSign.en})` }), el("small", { class: "notranslate", translate: "no", text: chart.moonSign.mr })]),
      el("div", { class: "jyotish-kpi" }, [el("span", { text: "Surya Rashi (Sun)" }), el("strong", { text: `${chart.sunSign.sa} (${chart.sunSign.en})` }), el("small", { class: "notranslate", translate: "no", text: chart.sunSign.mr })]),
      el("div", { class: "jyotish-kpi" }, [el("span", { text: "Janma Nakshatra" }), el("strong", { text: chart.janmaNakshatra }), el("small", { class: "notranslate", translate: "no", text: chart.janmaNakshatraMr })]),
      el("div", { class: "jyotish-kpi" }, [el("span", { text: "Yoni (योनी)" }), el("strong", { text: chart.yoni || "—" }), el("small", { class: "notranslate", translate: "no", text: chart.yoniMr || "" })]),
      el("div", { class: "jyotish-kpi" }, [el("span", { text: "Gana (गण)" }), el("strong", { text: chart.gana || "—" }), el("small", { class: "notranslate", translate: "no", text: chart.ganaMr || "" })]),
      el("div", { class: "jyotish-kpi" }, [el("span", { text: "Tithi & Vara" }), el("strong", { text: chart.tithi }), el("small", { text: chart.vara })]),
      el("div", { class: "jyotish-kpi" }, [el("span", { text: "Atmakaraka (Soul Planet)" }), el("strong", { text: chart.atmakaraka.name }), el("small", { text: `${chart.atmakaraka.rashi.sa} ${chart.atmakaraka.degLabel}` })])
    ]);

    const chartBox = el("div", { class: "jyotish-chart-split" }, [
      el("div", { class: "jyotish-diamond-panel" }, [
        el("h4", { text: "North-Indian Janma Kundali (Rashi D1)" }),
        buildNorthIndianChartSvg(chart),
        el("p", {
          class: "jyotish-chart-legend",
          text: `Lg = Lagna • ® = Retrograde • * = Atmakaraka • Ur/Ne/Pl = Uranus/Neptune/Pluto • Lahiri Ayanamsa ${chart.ayanamsaLabel}`
        })
      ]),
      el("div", { class: "jyotish-table-panel" }, [
        el("h4", { text: "Planetary Positions (Graha Sthiti + Outer Planets)" }),
        el("div", { class: "jyotish-table-wrap" }, [
          el("table", { class: "jyotish-table" }, [
            el("thead", {}, [
              el("tr", {}, [
                el("th", { text: "Graha" }),
                el("th", { text: "Rashi" }),
                el("th", { text: "Degree" }),
                el("th", { text: "House" }),
                el("th", { text: "Nakshatra" })
              ])
            ]),
            el("tbody", {}, chart.planets.map((p) =>
              el("tr", { class: p.isOuter ? "jyotish-row-outer" : "" }, [
                el("td", {}, [
                  el("strong", { text: p.name }),
                  el("span", { class: "jyotish-planet-mr notranslate", translate: "no", text: p.mr }),
                  p.retro ? el("span", { class: "jyotish-badge is-retro", text: "R" }) : null,
                  p.isAtmakaraka ? el("span", { class: "jyotish-badge is-ak", text: "AK" }) : null,
                  p.isOuter ? el("span", { class: "jyotish-badge is-outer", text: "Outer" }) : null
                ]),
                el("td", { text: `${p.rashi.sa} (${p.rashi.en})` }),
                el("td", { text: p.degLabel }),
                el("td", { text: `H${p.house}` }),
                el("td", { text: `${p.nakshatra.name} (P${p.pada})` })
              ])
            ))
          ])
        ])
      ])
    ]);

    const dashaBox = el("div", { class: "jyotish-dasha-box" }, [
      el("h4", { text: `Vimshottari Mahadasha Timeline (Birth balance: ${chart.vimshottari.birthLord} ${chart.vimshottari.balanceYears} yrs)` }),
      el("div", { class: "jyotish-dasha-grid" }, chart.vimshottari.timeline.map((d) =>
        el("div", { class: `jyotish-dasha-pill${d.isCurrent ? " is-current" : ""}` }, [
          el("div", { class: "jyotish-dasha-top" }, [
            el("strong", { text: d.planet }),
            d.isCurrent ? el("span", { class: "jyotish-now-tag", text: "Active Now" }) : el("span", { text: `${d.years} yrs` })
          ]),
          el("span", { class: "jyotish-dasha-dates", text: `${d.startDate.slice(0, 4)} – ${d.endDate.slice(0, 4)}` })
        ])
      ))
    ]);

    const g = chart.guidance;
    const guideBox = el("div", { class: "jyotish-guidance-box" }, [
      el("span", { class: "jyotish-eyebrow", text: "Personalized Spiritual Reading" }),
      el("h4", { text: `Sadhana & Bhakti Guidance for ${chart.meta.name}` }),
      el("div", { class: "jyotish-guide-grid" }, [
        el("div", { class: "jyotish-guide-item" }, [
          el("strong", { text: `Element Profile: ${g.tattvaInfo.label}` }),
          el("p", { text: g.tattvaInfo.path })
        ]),
        el("div", { class: "jyotish-guide-item" }, [
          el("strong", { text: "Recommended Nava Vidha Bhakti" }),
          el("p", { text: g.tattvaInfo.navaBhakti })
        ]),
        el("div", { class: "jyotish-guide-item" }, [
          el("strong", { text: "Daily Sadhana Rhythm" }),
          el("p", { text: g.tattvaInfo.daily })
        ]),
        el("div", { class: "jyotish-guide-item" }, [
          el("strong", { text: `Atmakaraka Lesson (${chart.atmakaraka.name})` }),
          el("p", { text: g.atmaNote })
        ]),
        el("div", { class: "jyotish-guide-item" }, [
          el("strong", { text: "Ishta Devata & Dharma Houses" }),
          el("p", { text: g.ishtaHint })
        ]),
        el("div", { class: "jyotish-guide-item" }, [
          el("strong", { text: "Active Dasha & Sattvic Balance" }),
          el("p", { text: `${g.dashaNote} ${g.tattvaInfo.remedy}` })
        ])
      ]),
      el("div", { class: "jyotish-btn-row", style: "margin-top:14px;" }, [
        el("button", {
          type: "button",
          class: "jyotish-secondary-btn",
          text: `Explore ${g.jyotirlinga} Jyotirlinga (Moon Sign) →`,
          onclick: () => b && b.switchView("astro")
        }),
        el("button", {
          type: "button",
          class: "jyotish-secondary-btn",
          text: "Explore Nava Vidha Bhakti →",
          onclick: () => b && b.switchView("adhyatma-bhakti")
        })
      ])
    ]);

    const actionsRow = el("div", { class: "jyotish-btn-row jyotish-export-row" }, [
      el("button", {
        type: "button",
        class: "jyotish-primary-btn",
        text: "Download Report (.txt)",
        onclick: () => eng && downloadFile(`adhyatma-horoscope-${chart.meta.date}.txt`, eng.formatReportText(chart), "text/plain;charset=utf-8")
      }),
      el("button", {
        type: "button",
        class: "jyotish-secondary-btn",
        text: "Save Birth Details (.json)",
        onclick: () => downloadFile(`adhyatma-birth-details-${chart.meta.date}.json`, JSON.stringify({ birthDetails: chart.meta }, null, 2), "application/json")
      }),
      el("button", {
        type: "button",
        class: "jyotish-ghost-btn",
        text: "Print / Save PDF",
        onclick: () => window.print()
      })
    ]);

    return el("section", { class: "jyotish-card jyotish-result-card", id: "kundaliResultCard" }, [
      el("div", { class: "jyotish-result-head" }, [
        el("div", {}, [
          el("span", { class: "jyotish-eyebrow", text: "Generated Janma Kundali" }),
          el("h3", { text: `${chart.meta.name} — ${chart.meta.date} at ${chart.meta.time}` }),
          el("p", { class: "jyotish-sub", text: `${chart.meta.place} (${chart.meta.lat}, ${chart.meta.lon}) • UTC${chart.meta.tzOffset >= 0 ? "+" : ""}${chart.meta.tzOffset}` })
        ])
      ]),
      summaryPills,
      chartBox,
      dashaBox,
      guideBox,
      actionsRow,
      el("p", {
        class: "jyotish-footnote",
        text: "Calculated using sidereal Lahiri (Chitrapaksha) Ayanamsa & Meeus astronomical equations. For arc-minute cusp precision or remedial rituals, please consult a qualified traditional Jyotishi or local Panchang."
      })
    ]);
  }

  function renderComingSoonExpertsCard() {
    const cs = DATA.comingSoon;
    return el("section", { class: "jyotish-coming-soon" }, [
      el("span", { class: "jyotish-soon-badge", text: cs.badge }),
      el("h3", { text: cs.title }),
      el("p", { class: "jyotish-soon-sub", text: cs.subtitle }),
      el("div", { class: "jyotish-soon-grid" }, cs.items.map((it) =>
        el("article", { class: "jyotish-soon-item" }, [
          el("div", { class: "jyotish-soon-icon", "aria-hidden": "true", text: it.icon }),
          el("h4", { text: it.heading }),
          el("p", { text: it.desc })
        ])
      )),
      el("div", { class: "jyotish-soon-cta" }, [
        el("button", {
          type: "button",
          class: "jyotish-primary-btn",
          text: "Notify Me When Expert Guidance Opens →",
          onclick: openExpertsInterest
        })
      ])
    ]);
  }

  function renderAdhyatmaAstrology() {
    const host = document.getElementById("adhyatmaAstrologyContent");
    if (!host) return;
    hydrateFromSavedProfile();

    const header = el("div", { class: "adhyatma-header" }, [
      el("span", { class: "adhyatma-eyebrow notranslate", translate: "no", text: DATA.eyebrow }),
      el("h2", { text: DATA.title }),
      el("p", { class: "adhyatma-intro", text: DATA.intro })
    ]);

    const quote = el("div", { class: "adhyatma-quote-card" }, [
      el("p", { class: "adhyatma-quote-dev notranslate", translate: "no", text: DATA.sanskritQuote.devanagari }),
      el("p", { class: "adhyatma-quote-eng", text: DATA.sanskritQuote.english }),
      el("p", { class: "adhyatma-quote-mean", text: DATA.sanskritQuote.meaning })
    ]);

    const qaGrid = el("div", { class: "adhyatma-qa-grid" }, DATA.relevanceCards.map((q) =>
      el("article", { class: "adhyatma-qa-card" }, [
        el("div", { class: "adhyatma-qa-top" }, [
          el("span", { class: "adhyatma-qa-pill", text: q.tag }),
          el("span", { class: "adhyatma-qa-sanskrit notranslate", translate: "no", text: q.sanskrit })
        ]),
        el("h3", { text: q.heading }),
        el("p", { class: "adhyatma-qa-summary", text: q.summary }),
        el("ul", { class: "adhyatma-qa-list" }, q.points.map((pt) => el("li", { text: pt })))
      ])
    ));

    const elemHead = el("div", { class: "adhyatma-subhead" }, [
      el("h3", { text: DATA.elementsTitle }),
      el("p", { text: DATA.elementsSub })
    ]);

    const elemGrid = el("div", { class: "adhyatma-paths-grid" }, DATA.elements.map((e) =>
      el("article", { class: "adhyatma-mini-card" }, [
        el("div", { class: "adhyatma-mini-sanskrit", text: e.signs }),
        el("h4", { text: e.name }),
        el("p", { text: e.sadhana }),
        el("p", { class: "jyotish-elem-bhakti", text: `Bhakti: ${e.bhakti}` })
      ])
    ));

    const pillarsHead = el("div", { class: "adhyatma-subhead" }, [
      el("h3", { text: DATA.pillarsTitle })
    ]);

    const pillarsGrid = el("div", { class: "adhyatma-daily-grid" }, DATA.pillars.map((p) =>
      el("article", { class: "adhyatma-mini-card" }, [
        el("div", { class: "adhyatma-mini-sanskrit notranslate", translate: "no", text: `${p.code} • ${p.sanskrit}` }),
        el("p", { text: p.desc })
      ])
    ));

    const nodes = [
      header,
      quote,
      qaGrid,
      elemHead,
      elemGrid,
      pillarsHead,
      pillarsGrid,
      renderHoroscopeForm(),
      renderHoroscopeResult(astroUi.chart),
      renderComingSoonExpertsCard()
    ].filter(Boolean);

    host.replaceChildren(...nodes);
    updatePlaceDropdownDom();
  }

  window.ADHYATMA_ASTROLOGY = {
    render: renderAdhyatmaAstrology,
    resetSession: () => {
      astroUi.hydratedFromProfile = false;
      astroUi.chart = null;
      astroUi.statusMsg = "";
      astroUi.form.name = "";
      astroUi.form.date = "";
      astroUi.form.time = "";
    }
  };
})();
