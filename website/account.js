(function () {
  "use strict";

  const EMAIL_LINK_STORAGE = "adhyatma_email_link_pending_v1";
  const FIREBASE_CDN_VERSION = "10.14.1";
  const CLOUD_OP_TIMEOUT_MS = 9000;

  const NOTIF_DEDUP_KEY = "adhyatma_notif_sent_v1";

  const REMINDER_ITEMS = [
    { id: "mahashivaratri", label: "Maha Shivaratri", sub: "Fasting, night vigil & Rudrabhishek guide" },
    { id: "navratri", label: "Navratri (Chaitra & Sharad)", sub: "Nine nights of Devi worship & Shakti Pīṭha stories" },
    { id: "ganeshChaturthi", label: "Ganesh Chaturthi", sub: "Sankashti & Atharvashirsha daily chanting reminders" },
    { id: "ekadashi", label: "Ekadashi", sub: "Twice-monthly Vaishnava vrata & Vishnu Sahasranama" },
    { id: "shravan", label: "Shravan Mondays", sub: "Weekly Shiva stotra & Jyotirlinga pilgrimage notes" },
    { id: "marathiMajor", label: "Major Marathi Festivals", sub: "Gudi Padwa, Makar Sankranti, Holi, Ram Navami, Akshaya Tritiya, Dasara & Diwali" }
  ];

  const CAL_MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const WEEKDAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const CATEGORY_META = {
    marathiMajor: { label: "Marathi Festival", cls: "cat-marathi" },
    ekadashi: { label: "Ekadashi", cls: "cat-ekadashi" },
    ganeshChaturthi: { label: "Ganesh / Sankashti", cls: "cat-ganesh" },
    shravan: { label: "Shravan", cls: "cat-shravan" },
    navratri: { label: "Navratri", cls: "cat-navratri" },
    mahashivaratri: { label: "Shivaratri", cls: "cat-shiva" }
  };

  const LANG_OPTIONS = [
    { id: "en", label: "English" },
    { id: "hi", label: "हिन्दी" },
    { id: "mr", label: "मराठी" }
  ];

  const acState = {
    authTab: "google", // google | email
    cloudConfigured: false,
    sdkLoading: false,
    sdkReady: false,
    fbApp: null,
    fbAuth: null,
    fbDb: null,
    authMod: null,
    dbMod: null,
    fbUser: null,
    cloudReadyForWrite: false,
    syncStatus: "idle", // idle | loading | saving | synced | error
    syncError: "",
    lastSyncedAt: null,
    authMessage: "",
    authMessageTone: "info", // info | success | error
    deleteConfirmStep: false,
    syncTimer: null,
    calMonth: (new Date().getFullYear() === 2027 ? new Date().getMonth() : 0),
    calSelectedDate: null,
    notifMessage: "",
    notifMessageTone: "info"
  };

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === "text") node.textContent = v;
      else if (k === "class") node.className = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else if (k === "checked" || k === "selected" || k === "disabled") node[k] = Boolean(v);
      else node.setAttribute(k, String(v));
    });
    (Array.isArray(children) ? children : [children]).forEach((ch) => {
      if (!ch) return;
      node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
    });
    return node;
  }

  function hasValidFirebaseConfig() {
    const cfg = window.ADHYATMA_FIREBASE_CONFIG;
    return Boolean(
      cfg &&
      typeof cfg.apiKey === "string" && cfg.apiKey.trim().length > 10 &&
      typeof cfg.projectId === "string" && cfg.projectId.trim().length > 2 &&
      typeof cfg.authDomain === "string" && cfg.authDomain.trim().length > 4
    );
  }

  function bridge() {
    return window.ADHYATMA_APP_BRIDGE || null;
  }

  function withTimeout(promise, ms, label) {
    let timer;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          const e = new Error(`${label} timed out after ${Math.round(ms / 1000)}s`);
          e.code = "timeout";
          reject(e);
        }, ms);
      })
    ]).finally(() => clearTimeout(timer));
  }

  function setAuthMsg(text, tone = "info") {
    acState.authMessage = text;
    acState.authMessageTone = tone;
    renderAccountView();
  }

  function updateHeaderAccountButton() {
    const btn = document.getElementById("topNavAccount");
    if (!btn) return;
    const b = bridge();
    const prof = b ? b.getSnapshot().profile : null;
    if (acState.fbUser) {
      const display = (prof && prof.name) || acState.fbUser.displayName || acState.fbUser.email || "Account";
      const first = String(display).trim().split(/\s+/)[0];
      btn.textContent = first.length > 12 ? "Account" : first;
      btn.setAttribute("title", `Signed in as ${display}`);
      btn.classList.add("is-signed-in");
    } else {
      btn.textContent = "Login";
      btn.setAttribute("title", "Sign in & Personal Yatra Dashboard");
      btn.classList.remove("is-signed-in");
    }
  }

  function formatFirestoreError(err, action) {
    const code = err && err.code ? String(err.code) : "";
    if (code === "permission-denied") {
      return `Cloud ${action} blocked by Firestore Security Rules. Open Firebase Console → Firestore → Security → Rules and allow signed-in users to read/write their own users/{uid} document.`;
    }
    if (code === "not-found") {
      return `Firestore database not found. Please check databaseId in website/firebase-config.js.`;
    }
    if (code === "timeout") {
      return `Cloud ${action} took too long — please check your connection and Firestore Rules, then tap Retry.`;
    }
    if (code === "unavailable") {
      return `Network offline or Firestore temporarily unreachable during ${action}.`;
    }
    return `Cloud ${action} error: ${err && err.message ? err.message : (code || "Unknown error")}`;
  }

  async function initFirebaseIfConfigured() {
    acState.cloudConfigured = hasValidFirebaseConfig();
    if (!acState.cloudConfigured || acState.sdkReady || acState.sdkLoading) return;
    acState.sdkLoading = true;
    try {
      const base = `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}`;
      const [appMod, authMod, dbMod] = await Promise.all([
        import(`${base}/firebase-app.js`),
        import(`${base}/firebase-auth.js`),
        import(`${base}/firebase-firestore.js`)
      ]);

      const cfg = window.ADHYATMA_FIREBASE_CONFIG;
      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
      const auth = authMod.getAuth(app);
      // Connect to the exact named Firestore database ("default" without parentheses)
      const dbId = typeof cfg.databaseId === "string" && cfg.databaseId.trim() ? cfg.databaseId.trim() : undefined;
      const db = dbId ? dbMod.getFirestore(app, dbId) : dbMod.getFirestore(app);

      acState.fbApp = app;
      acState.fbAuth = auth;
      acState.fbDb = db;
      acState.authMod = authMod;
      acState.dbMod = dbMod;
      acState.sdkReady = true;

      // Complete passwordless email link if returning from inbox
      if (authMod.isSignInWithEmailLink(auth, window.location.href)) {
        let email = "";
        try { email = localStorage.getItem(EMAIL_LINK_STORAGE) || ""; } catch {}
        if (!email) {
          email = window.prompt("Please confirm the email address used for your sign-in link:") || "";
        }
        if (email) {
          await authMod.signInWithEmailLink(auth, email.trim(), window.location.href);
          try { localStorage.removeItem(EMAIL_LINK_STORAGE); } catch {}
          if (window.history && window.history.replaceState) {
            window.history.replaceState({}, document.title, window.location.pathname + "#account");
          }
          setAuthMsg("Signed in successfully via email link.", "success");
        }
      }

      authMod.onAuthStateChanged(auth, async (user) => {
        acState.fbUser = user || null;
        acState.cloudReadyForWrite = false;
        acState.syncError = "";
        if (acState.syncTimer) {
          clearTimeout(acState.syncTimer);
          acState.syncTimer = null;
        }
        if (user) {
          // Automatically populate profile from Google/Email sign-in — no profile form step
          const b = bridge();
          if (b) {
            const autoName = user.displayName || (user.email ? user.email.split("@")[0] : "Devotee");
            b.updateProfile({
              name: autoName,
              email: user.email || "",
              phone: user.phoneNumber || "",
              localActive: false
            }, true);
          }
          await pullFromCloud();
        } else {
          acState.syncStatus = "idle";
          const b = bridge();
          if (b && b.resetToLoggedOutState) {
            b.resetToLoggedOutState();
          }
        }
        updateHeaderAccountButton();
        renderAccountView();
      });
    } catch (err) {
      acState.authMessage = `Could not initialize cloud sign-in: ${err && err.message ? err.message : "Network error"}.`;
      acState.authMessageTone = "error";
    } finally {
      acState.sdkLoading = false;
      renderAccountView();
    }
  }

  async function pullFromCloud() {
    if (!acState.fbDb || !acState.fbUser || !acState.dbMod) return;
    acState.syncStatus = "loading";
    acState.syncError = "";
    acState.cloudReadyForWrite = false;
    renderAccountView();
    try {
      const ref = acState.dbMod.doc(acState.fbDb, "users", acState.fbUser.uid);
      let snap;
      try {
        snap = await withTimeout(acState.dbMod.getDocFromServer(ref), CLOUD_OP_TIMEOUT_MS, "Cloud load");
      } catch (serverErr) {
        // Fallback to standard getDoc only for offline/network issues, not permission-denied
        if (serverErr && (serverErr.code === "permission-denied" || serverErr.code === "not-found")) {
          throw serverErr;
        }
        snap = await withTimeout(acState.dbMod.getDoc(ref), CLOUD_OP_TIMEOUT_MS, "Cloud load");
      }
      const b = bridge();
      const autoName = acState.fbUser.displayName || (acState.fbUser.email ? acState.fbUser.email.split("@")[0] : "Devotee");
      if (snap.exists() && b) {
        const cloudData = snap.data() || {};
        cloudData.profile = Object.assign({
          name: autoName,
          email: acState.fbUser.email || "",
          phone: acState.fbUser.phoneNumber || "",
          homeCity: "",
          reminders: {}
        }, cloudData.profile || {}, { localActive: false });
        if (!cloudData.profile.name) cloudData.profile.name = autoName;
        if (!cloudData.profile.email) cloudData.profile.email = acState.fbUser.email || "";
        b.applyCloudSnapshot(cloudData);
        acState.cloudReadyForWrite = true;
        acState.syncStatus = "synced";
        acState.lastSyncedAt = cloudData.updatedAt || new Date().toISOString();
        checkAndNotifyUpcomingFestivals(cloudData.profile.reminders || {}, Boolean(cloudData.profile.pushEnabled));
      } else if (b) {
        // First-time user: automatically create their cloud profile doc immediately
        acState.cloudReadyForWrite = true;
        const ok = await pushToCloudNow();
        if (ok && b.refreshAllPersonalViews) b.refreshAllPersonalViews();
      }
    } catch (err) {
      // Keep cloudReadyForWrite = false so we never overwrite real cloud data after a failed read
      acState.cloudReadyForWrite = false;
      acState.syncStatus = "error";
      acState.syncError = formatFirestoreError(err, "load");
    }
    updateHeaderAccountButton();
    renderAccountView();
  }

  async function pushToCloudNow() {
    if (!acState.fbDb || !acState.fbUser || !acState.dbMod || !acState.cloudReadyForWrite) return false;
    if (acState.syncTimer) {
      clearTimeout(acState.syncTimer);
      acState.syncTimer = null;
    }
    const b = bridge();
    if (!b) return false;
    acState.syncStatus = "saving";
    acState.syncError = "";
    try {
      const payload = b.getSnapshot();
      const autoName = acState.fbUser.displayName || (acState.fbUser.email ? acState.fbUser.email.split("@")[0] : "Devotee");
      payload.profile = Object.assign({}, payload.profile || {}, {
        name: (payload.profile && payload.profile.name) || autoName,
        email: (payload.profile && payload.profile.email) || acState.fbUser.email || "",
        localActive: false
      });
      payload.updatedAt = new Date().toISOString();
      const ref = acState.dbMod.doc(acState.fbDb, "users", acState.fbUser.uid);
      await withTimeout(acState.dbMod.setDoc(ref, payload), CLOUD_OP_TIMEOUT_MS, "Cloud save");
      acState.syncStatus = "synced";
      acState.lastSyncedAt = payload.updatedAt;
      updateSyncBadge();
      return true;
    } catch (err) {
      acState.syncStatus = "error";
      acState.syncError = formatFirestoreError(err, "save");
      updateSyncBadge();
      const activeTag = (document.activeElement && document.activeElement.tagName) || "";
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";
      if (!isTyping && document.getElementById("view-account")?.classList.contains("active")) {
        renderAccountView();
      }
      return false;
    }
  }

  function updateSyncBadge() {
    const badge = document.getElementById("accountSyncBadge");
    if (!badge) return;
    const text = acState.syncStatus === "loading"
      ? "Loading..."
      : acState.syncStatus === "saving"
        ? "Saving..."
        : acState.syncStatus === "error"
          ? "Sync Error"
          : "Auto-saved ✓";
    badge.textContent = text;
    badge.className = `account-mode-pill${acState.syncStatus === "error" ? " is-local" : " is-cloud"}`;
  }

  function scheduleCloudSync() {
    if (!acState.fbDb || !acState.fbUser || !acState.cloudReadyForWrite) return;
    if (acState.syncTimer) clearTimeout(acState.syncTimer);
    acState.syncStatus = "saving";
    updateSyncBadge();
    acState.syncTimer = setTimeout(() => {
      pushToCloudNow();
    }, 650);
  }

  async function handleGoogleSignIn() {
    if (!acState.cloudConfigured) {
      setAuthMsg("To enable Google Login, configure website/firebase-config.js.", "info");
      return;
    }
    if (!acState.sdkReady) await initFirebaseIfConfigured();
    if (!acState.fbAuth || !acState.authMod) return;
    try {
      const provider = new acState.authMod.GoogleAuthProvider();
      await acState.authMod.signInWithPopup(acState.fbAuth, provider);
      setAuthMsg("", "info");
    } catch (err) {
      setAuthMsg(err && err.message ? err.message : "Google sign-in was cancelled.", "error");
    }
  }

  async function handleEmailLinkSignIn(emailInput) {
    const email = String(emailInput || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAuthMsg("Please enter a valid email address.", "error");
      return;
    }
    if (!acState.cloudConfigured) {
      setAuthMsg("To send email sign-in links, configure website/firebase-config.js.", "info");
      return;
    }
    if (!acState.sdkReady) await initFirebaseIfConfigured();
    if (!acState.fbAuth || !acState.authMod) return;
    try {
      const actionUrl = `${window.location.origin}${window.location.pathname}#account`;
      await acState.authMod.sendSignInLinkToEmail(acState.fbAuth, email, { url: actionUrl, handleCodeInApp: true });
      try { localStorage.setItem(EMAIL_LINK_STORAGE, email); } catch {}
      setAuthMsg(`Sign-in link sent to ${email}. Open your inbox on this device to finish signing in.`, "success");
    } catch (err) {
      setAuthMsg(err && err.message ? err.message : "Could not send sign-in link.", "error");
    }
  }

  async function handleSignOut() {
    // Flush any pending auto-save BEFORE signing out & clearing screen
    if (acState.fbUser && acState.cloudReadyForWrite && acState.syncTimer) {
      try {
        await pushToCloudNow();
      } catch {}
    }
    if (acState.syncTimer) {
      clearTimeout(acState.syncTimer);
      acState.syncTimer = null;
    }
    acState.cloudReadyForWrite = false;
    if (acState.fbAuth && acState.fbUser && acState.authMod) {
      try {
        await acState.authMod.signOut(acState.fbAuth);
      } catch {}
    }
    acState.fbUser = null;
    acState.syncStatus = "idle";
    acState.syncError = "";
    acState.lastSyncedAt = null;
    acState.deleteConfirmStep = false;
    const b = bridge();
    if (b && b.resetToLoggedOutState) {
      b.resetToLoggedOutState();
    }
    setAuthMsg("You have signed out. Sign in again anytime to view your saved shrines and yatra planner.", "info");
    updateHeaderAccountButton();
  }

  function handleExportData() {
    const b = bridge();
    if (!b) return;
    const payload = Object.assign({ exportedAt: new Date().toISOString(), app: "अध्यात्म - journey seeking Lord" }, b.getSnapshot());
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `adhyatma-yatra-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    b.showToast("Exported your data as JSON backup.");
  }

  async function handleChangeEmail(newEmail) {
    const email = String(newEmail || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAuthMsg("Please enter a valid new email address.", "error");
      return;
    }
    if (acState.fbUser && acState.authMod && typeof acState.authMod.verifyBeforeUpdateEmail === "function") {
      try {
        await acState.authMod.verifyBeforeUpdateEmail(acState.fbUser, email);
        setAuthMsg(`Verification sent to ${email}. Confirm the link to update your sign-in email.`, "success");
      } catch (err) {
        setAuthMsg(err && err.message ? err.message : "Please sign out and sign in again before changing email.", "error");
      }
    }
  }

  async function handleDeleteAccount() {
    const b = bridge();
    if (acState.fbUser && acState.authMod && acState.dbMod) {
      try {
        if (acState.fbDb) {
          const ref = acState.dbMod.doc(acState.fbDb, "users", acState.fbUser.uid);
          await acState.dbMod.deleteDoc(ref);
        }
        await acState.authMod.deleteUser(acState.fbUser);
        acState.fbUser = null;
      } catch (err) {
        setAuthMsg(err && err.message ? err.message : "Re-authentication required before deleting your cloud account.", "error");
        return;
      }
    }
    acState.cloudReadyForWrite = false;
    if (b) b.clearAllUserData();
    acState.deleteConfirmStep = false;
    setAuthMsg("Your account and saved data have been permanently deleted.", "info");
    updateHeaderAccountButton();
  }

  // ---- Push Notifications & 2027 Marathi Calendar (Kalnirnay) Helpers ----
  function getNotifPermission() {
    if (typeof window === "undefined" || typeof window.Notification === "undefined") {
      return "unsupported";
    }
    return window.Notification.permission || "default";
  }

  function formatLocalIsoDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseIsoDateLocal(iso) {
    const parts = String(iso || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function sendBrowserNotification(title, body) {
    if (getNotifPermission() !== "granted") return false;
    try {
      new window.Notification(title, {
        body,
        icon: "assets/om_logo.svg"
      });
      return true;
    } catch {
      return false;
    }
  }

  function readSentNotifMap() {
    try {
      const raw = localStorage.getItem(NOTIF_DEDUP_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeSentNotifMap(map) {
    try {
      localStorage.setItem(NOTIF_DEDUP_KEY, JSON.stringify(map));
    } catch {}
  }

  function getCalendarData() {
    return window.MARATHI_CALENDAR_2027 || null;
  }

  function checkAndNotifyUpcomingFestivals(reminders, pushEnabled) {
    if (!pushEnabled || getNotifPermission() !== "granted") return;
    const cal = getCalendarData();
    if (!cal || !Array.isArray(cal.events)) return;
    const rem = reminders || {};
    const now = new Date();
    const todayIso = formatLocalIsoDate(now);
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const tomorrowIso = formatLocalIsoDate(tomorrow);

    const sent = readSentNotifMap();
    let sentCount = 0;

    cal.events.forEach((ev) => {
      if (ev.date !== todayIso && ev.date !== tomorrowIso) return;
      if (!rem[ev.category]) return;
      const key = `${ev.date}:${ev.title}`;
      if (sent[key]) return;
      const whenLabel = ev.date === todayIso ? "Today" : "Tomorrow";
      const ok = sendBrowserNotification(
        `${whenLabel}: ${ev.titleMr} (${ev.title})`,
        `${ev.tithi} — ${ev.desc}`
      );
      if (ok) {
        sent[key] = new Date().toISOString();
        sentCount += 1;
      }
    });

    if (sentCount > 0) writeSentNotifMap(sent);
  }

  async function handleTogglePushNotifications(b, snap) {
    const prof = (snap && snap.profile) || {};
    const perm = getNotifPermission();
    const currentlyActive = Boolean(prof.pushEnabled) && perm === "granted";

    if (currentlyActive) {
      b.updateProfile({ pushEnabled: false });
      acState.notifMessage = "Festival push alerts turned off.";
      acState.notifMessageTone = "info";
      renderAccountView();
      return;
    }

    if (perm === "unsupported") {
      acState.notifMessage = "This browser does not support desktop/push notifications. Use “Add 2027 Dates to Calendar (.ics)” below for guaranteed phone reminders.";
      acState.notifMessageTone = "error";
      renderAccountView();
      return;
    }

    if (perm === "denied") {
      acState.notifMessage = "Notifications are blocked by your browser. Allow notifications for this site in browser settings, or use the .ics calendar download below.";
      acState.notifMessageTone = "error";
      renderAccountView();
      return;
    }

    let result = perm;
    if (result === "default") {
      try {
        result = await window.Notification.requestPermission();
      } catch {
        result = "denied";
      }
    }

    if (result === "granted") {
      b.updateProfile({ pushEnabled: true });
      acState.notifMessage = "Push alerts enabled and auto-saved! You'll be notified for checked festivals when you visit the site.";
      acState.notifMessageTone = "success";
      sendBrowserNotification(
        "अध्यात्म Festival Alerts Active",
        "Your 2027 Marathi calendar (Kalnirnay) alerts are now enabled."
      );
      checkAndNotifyUpcomingFestivals(prof.reminders || {}, true);
    } else {
      acState.notifMessage = "Permission was not granted. You can still download all 2027 festival dates as an .ics file for phone alarms.";
      acState.notifMessageTone = "error";
    }
    renderAccountView();
  }

  function handleTestNotification(snap) {
    const cal = getCalendarData();
    const reminders = (snap && snap.profile && snap.profile.reminders) || {};
    let sample = null;
    if (cal && Array.isArray(cal.events)) {
      const todayIso = formatLocalIsoDate(new Date());
      sample = cal.events.find((e) => e.date >= todayIso && reminders[e.category])
        || cal.events.find((e) => e.category === "marathiMajor")
        || cal.events[0];
    }
    const title = sample ? `Test Alert: ${sample.titleMr} (${sample.title})` : "Test Alert: अध्यात्म Festival Guide";
    const body = sample ? `${sample.date} • ${sample.tithi} — ${sample.desc}` : "Browser alerts are working properly.";
    const ok = sendBrowserNotification(title, body);
    acState.notifMessage = ok
      ? "Test alert sent! Check your device notification center."
      : "Could not display alert. Make sure browser notifications are allowed.";
    acState.notifMessageTone = ok ? "success" : "error";
    renderAccountView();
  }

  function nextDayCompactIcs(isoDate) {
    const d = parseIsoDateLocal(isoDate);
    if (!d) return String(isoDate || "").replace(/-/g, "");
    const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    return formatLocalIsoDate(next).replace(/-/g, "");
  }

  function escapeIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/\r?\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function buildFestivalIcsContent(events) {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Adhyatma//Marathi Calendar 2027//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:Adhyatma Marathi Calendar 2027"
    ];

    events.forEach((ev, idx) => {
      const start = String(ev.date || "").replace(/-/g, "");
      const end = nextDayCompactIcs(ev.date);
      const summary = escapeIcsText(`${ev.titleMr} — ${ev.title}`);
      const desc = escapeIcsText(`${ev.tithi}. ${ev.desc} (Adhyatma 2027 Kalnirnay Panchang)`);
      const uid = `adhyatma-2027-${start}-${idx}@adhyatma`;
      lines.push(
        "BEGIN:VEVENT",
        `UID:${uid}`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${start}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${summary}`,
        `DESCRIPTION:${desc}`,
        "STATUS:CONFIRMED",
        "TRANSP:TRANSPARENT",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:Tomorrow: ${summary}`,
        "TRIGGER:-P1D",
        "END:VALARM",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:Today: ${summary}`,
        "TRIGGER:PT7H",
        "END:VALARM",
        "END:VEVENT"
      );
    });

    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }

  function handleExportFestivalIcs(b, reminders) {
    const cal = getCalendarData();
    if (!cal || !Array.isArray(cal.events) || !cal.events.length) {
      acState.notifMessage = "2027 Marathi calendar data is not loaded yet.";
      acState.notifMessageTone = "error";
      renderAccountView();
      return;
    }
    const rem = reminders || {};
    const selectedCats = Object.keys(rem).filter((k) => Boolean(rem[k]));
    const events = selectedCats.length
      ? cal.events.filter((ev) => Boolean(rem[ev.category]))
      : cal.events.filter((ev) => ev.importance === "major" || ev.importance === "sankashti");

    if (!events.length) {
      acState.notifMessage = "Select at least one festival checkbox to export matching dates.";
      acState.notifMessageTone = "info";
      renderAccountView();
      return;
    }

    const ics = buildFestivalIcsContent(events);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "adhyatma-marathi-calendar-2027.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    acState.notifMessage = `Downloaded ${events.length} festival dates (with 1-day-prior & 7 AM alarms) as adhyatma-marathi-calendar-2027.ics.`;
    acState.notifMessageTone = "success";
    if (b && b.showToast) b.showToast(`Exported ${events.length} 2027 festival alerts (.ics).`);
    renderAccountView();
  }

  function findStotraDetails(key) {
    const [deityKey, stotraId] = String(key || "").split(":");
    const ds = window.STOTRAS_DATA && window.STOTRAS_DATA[deityKey];
    if (!ds || !Array.isArray(ds.stotras)) return null;
    const st = ds.stotras.find((s) => s.id === stotraId);
    if (!st) return null;
    const navMap = {
      mahadev: "mahadev-stotras",
      mahavishnu: "vishnu-stotras",
      shakti: "shakti-stotras",
      ganapati: "ganapati-stotras"
    };
    return {
      key,
      deityKey,
      stotraId,
      deityLabel: ds.deityLabel,
      title: st.title,
      sanskritTitle: st.sanskritTitle,
      nav: navMap[deityKey] || "mahadev-stotras"
    };
  }

  function pickNextSuggestedShrine(dashboard) {
    if (!dashboard || !Array.isArray(dashboard.allShrines)) return null;
    const unvisited = dashboard.allShrines.filter((s) => !s.visited);
    if (!unvisited.length) return null;
    const home = String((dashboard.profile && dashboard.profile.homeCity) || "").trim().toLowerCase();
    if (home) {
      const stateOrCityMatch = unvisited.find((s) =>
        `${s.city || ""} ${s.state || ""}`.toLowerCase().includes(home)
      );
      if (stateOrCityMatch) return stateOrCityMatch;
    }
    const bm = unvisited.find((s) => s.bookmarked);
    if (bm) return bm;
    return unvisited[0];
  }

  function renderSignedOutPanel() {
    const card = el("section", { class: "account-card account-auth-card" }, [
      el("div", { class: "account-card-head" }, [
        el("h3", { text: "Sign In" }),
        el("span", {
          class: `account-mode-pill${acState.cloudConfigured ? " is-cloud" : " is-local"}`,
          text: acState.cloudConfigured ? "Cloud Sync Ready" : "Setup Needed"
        })
      ]),
      el("p", {
        class: "account-card-sub",
        text: "Sign in with Google or an email link — your profile is created automatically and all visited shrines, bookmarks, road trips, and favorites save automatically to your account."
      })
    ]);

    const tabs = el("div", { class: "account-auth-tabs", role: "tablist" }, [
      { id: "google", label: "Google Login" },
      { id: "email", label: "Email Link (OTP)" }
    ].map((t) => el("button", {
      type: "button",
      class: `account-tab-btn${acState.authTab === t.id ? " active" : ""}`,
      text: t.label,
      onclick: () => { acState.authTab = t.id; renderAccountView(); }
    })));
    card.appendChild(tabs);

    if (acState.authTab === "google") {
      card.appendChild(el("div", { class: "account-auth-pane" }, [
        el("p", { class: "account-helper", text: "One-tap passwordless sign-in with your Google account to automatically save and restore your yatra across devices." }),
        el("button", {
          type: "button",
          class: "account-primary-btn",
          text: "Continue with Google",
          onclick: handleGoogleSignIn
        })
      ]));
    } else {
      const emailInput = el("input", {
        type: "email",
        class: "account-input",
        placeholder: "you@example.com"
      });
      card.appendChild(el("div", { class: "account-auth-pane" }, [
        el("p", { class: "account-helper", text: "We send a one-time sign-in link to your email — no password needed." }),
        el("div", { class: "account-inline-form" }, [
          emailInput,
          el("button", {
            type: "button",
            class: "account-primary-btn",
            text: "Send Sign-In Link",
            onclick: () => handleEmailLinkSignIn(emailInput.value)
          })
        ])
      ]));
    }

    if (acState.authMessage) {
      card.appendChild(el("div", {
        class: `account-msg is-${acState.authMessageTone}`,
        role: "status",
        text: acState.authMessage
      }));
    }

    card.appendChild(el("p", { class: "account-privacy-note" }, [
      "By signing in, you agree to how we store and sync your personal dashboard (no ads, no data selling, export or delete anytime). Read our ",
      el("a", { href: "privacy.html", text: "Privacy Policy" }),
      "."
    ]));

    return el("div", { class: "account-stack" }, [card]);
  }

  function renderProfileAndSyncCard(b, snap) {
    const prof = snap.profile || {};
    const nameIn = el("input", {
      type: "text",
      class: "account-input",
      value: prof.name || "",
      placeholder: "Your name",
      onchange: () => {
        b.updateProfile({ name: nameIn.value.trim() });
        updateHeaderAccountButton();
      }
    });
    const cityIn = el("input", {
      type: "text",
      class: "account-input",
      value: prof.homeCity || "",
      placeholder: "Home city (e.g., Pune, Mumbai)",
      onchange: () => {
        b.updateProfile({ homeCity: cityIn.value.trim() });
      }
    });
    const langSel = el("select", {
      class: "account-input",
      onchange: () => {
        b.setAudioLang(langSel.value);
      }
    }, LANG_OPTIONS.map((o) =>
      el("option", { value: o.id, text: o.label, selected: snap.audioLang === o.id })
    ));

    const badgeText = acState.syncStatus === "loading"
      ? "Loading..."
      : acState.syncStatus === "saving"
        ? "Saving..."
        : acState.syncStatus === "error"
          ? "Sync Error"
          : "Auto-saved ✓";

    const errorBanner = acState.syncError
      ? el("div", { class: "account-msg is-error", role: "alert" }, [
          el("span", { text: acState.syncError + " " }),
          el("button", {
            type: "button",
            class: "account-link-btn",
            text: "Retry",
            onclick: () => (acState.cloudReadyForWrite ? pushToCloudNow() : pullFromCloud())
          })
        ])
      : null;

    return el("section", { class: "account-card" }, [
      el("div", { class: "account-card-head" }, [
        el("div", {}, [
          el("h3", { text: `Namaste, ${prof.name || "Devotee"}` }),
          el("p", {
            class: "account-card-sub",
            style: "margin:2px 0 0;",
            text: prof.email || acState.fbUser?.email || ""
          })
        ]),
        el("span", {
          id: "accountSyncBadge",
          class: `account-mode-pill${acState.syncStatus === "error" ? " is-local" : " is-cloud"}`,
          text: badgeText
        })
      ]),
      errorBanner,
      el("div", { class: "account-form-grid" }, [
        el("label", { class: "account-field" }, [el("span", { text: "Name" }), nameIn]),
        el("label", { class: "account-field" }, [el("span", { text: "Home City" }), cityIn]),
        el("label", { class: "account-field" }, [el("span", { text: "Preferred Language (English / हिन्दी / मराठी)" }), langSel])
      ]),
      el("div", { class: "account-btn-row" }, [
        el("button", {
          type: "button",
          class: "account-ghost-btn",
          text: "Sign Out",
          onclick: handleSignOut
        })
      ])
    ]);
  }

  function renderDashboardCard(b, dash) {
    const totalVisited = dash.traditions.reduce((sum, t) => sum + t.visited, 0);
    const totalAll = dash.traditions.reduce((sum, t) => sum + t.total, 0);
    const pctAll = totalAll ? Math.round((totalVisited / totalAll) * 100) : 0;
    const suggestion = pickNextSuggestedShrine(dash);

    const bars = el("div", { class: "account-progress-grid" }, dash.traditions.map((t) => {
      const pct = t.total ? Math.round((t.visited / t.total) * 100) : 0;
      return el("div", { class: "account-prog-item" }, [
        el("div", { class: "account-prog-top" }, [
          el("strong", { text: t.label }),
          el("span", { text: `${t.visited} / ${t.total} (${pct}%)` })
        ]),
        el("div", { class: "account-prog-track" }, [
          el("div", { class: `account-prog-fill ${t.cls}`, style: `width:${pct}%` })
        ]),
        el("button", {
          type: "button",
          class: "account-link-btn",
          text: `Open ${t.label} Planner →`,
          onclick: () => b.switchView(t.plannerNav)
        })
      ]);
    }));

    const summaryPills = el("div", { class: "account-kpi-row" }, [
      el("div", { class: "account-kpi" }, [el("strong", { text: `${totalVisited}/${totalAll}` }), el("span", { text: `Shrines Visited (${pctAll}%)` })]),
      el("div", { class: "account-kpi" }, [el("strong", { text: String(dash.totalBookmarks) }), el("span", { text: "Bookmarks" })]),
      el("div", { class: "account-kpi" }, [el("strong", { text: String(dash.totalSavedTrips) }), el("span", { text: "Saved Road Trips" })])
    ]);

    const suggestBox = suggestion
      ? el("div", { class: "account-suggest-box" }, [
          el("div", {}, [
            el("div", { class: "account-mini-label", text: "Next Suggested Shrine" }),
            el("div", { class: "account-suggest-title", text: `${suggestion.name} (${suggestion.tradition})` }),
            el("div", { class: "account-suggest-sub", text: `${suggestion.city}, ${suggestion.state}` })
          ]),
          el("button", {
            type: "button",
            class: "account-primary-btn",
            text: "View Shrine →",
            onclick: () => b.openShrine(suggestion.id, suggestion.traditionKey)
          })
        ])
      : el("div", { class: "account-suggest-box" }, [
          el("div", { class: "account-suggest-title", text: "All 88 Sacred Sanctuaries Visited — Har Har Mahadev!" })
        ]);

    return el("section", { class: "account-card" }, [
      el("div", { class: "account-card-head" }, [
        el("h3", { text: "Personal Yatra Dashboard" }),
        el("span", { class: "account-mode-pill is-gold", text: "Live Progress" })
      ]),
      summaryPills,
      bars,
      suggestBox
    ]);
  }

  function renderAudioAndStotrasCard(b, snap) {
    const last = snap.lastAudio;
    const resumeTemple = last && last.templeId ? b.getShrineMeta(last.templeId) : null;
    const resumeBlock = resumeTemple
      ? el("div", { class: "account-resume-box" }, [
          el("div", {}, [
            el("div", { class: "account-mini-label", text: "Resume Audio Guide" }),
            el("div", { class: "account-suggest-title", text: resumeTemple.name }),
            el("div", {
              class: "account-suggest-sub",
              text: `Chapter ${(last.chapterIdx || 0) + 1} • ${(last.lang || "en").toUpperCase()} • ${Math.round((last.progress || 0) * 100)}% played`
            })
          ]),
          el("button", {
            type: "button",
            class: "account-primary-btn",
            text: "Resume Playback ▶",
            onclick: () => b.resumeSavedAudio()
          })
        ])
      : el("p", {
          class: "account-empty",
          text: "No audio session saved yet. Play any temple audio guide and it will automatically appear here to resume anytime."
        });

    const favs = (snap.favoriteStotras || []).map(findStotraDetails).filter(Boolean);
    const favList = favs.length
      ? el("div", { class: "account-fav-list" }, favs.map((f) =>
          el("div", { class: "account-fav-item" }, [
            el("div", {}, [
              el("strong", { text: f.title }),
              el("span", { class: "account-fav-sub", text: `${f.sanskritTitle} • ${f.deityLabel}` })
            ]),
            el("div", { class: "account-fav-actions" }, [
              el("button", {
                type: "button",
                class: "account-secondary-btn",
                text: "Read →",
                onclick: () => b.openStotra(f.deityKey, f.stotraId, f.nav)
              }),
              el("button", {
                type: "button",
                class: "account-ghost-btn",
                text: "Remove",
                onclick: () => {
                  b.toggleFavoriteStotra(f.deityKey, f.stotraId);
                  renderAccountView();
                }
              })
            ])
          ])
        ))
      : el("p", {
          class: "account-empty",
          text: "No stotra favorites yet. Open any deity's Stotras tab and click “☆ Save Favorite” to pin hymns here."
        });

    return el("section", { class: "account-card" }, [
      el("h3", { text: "Saved Audio & Stotra Favorites", style: "margin:0 0 12px;" }),
      resumeBlock,
      el("div", { class: "account-mini-label", style: "margin:16px 0 8px;", text: `Favorite Stotras (${favs.length})` }),
      favList
    ]);
  }

  function renderCoursesAndRemindersRow(b, snap) {
    const interests = Array.isArray(snap.courseInterests) ? snap.courseInterests : [];
    const courseCard = el("section", { class: "account-card" }, [
      el("div", { class: "account-card-head" }, [
        el("h3", { text: "Course Access & History" }),
        el("button", {
          type: "button",
          class: "account-link-btn",
          text: "Browse Courses →",
          onclick: () => b.switchView("courses")
        })
      ]),
      interests.length
        ? el("div", { class: "account-fav-list" }, interests.map((c) =>
            el("div", { class: "account-fav-item" }, [
              el("div", {}, [
                el("strong", { text: c.title }),
                el("span", { class: "account-fav-sub", text: `Interest registered • ${String(c.date || "").slice(0, 10) || "Saved"}` })
              ]),
              el("span", { class: "account-mode-pill is-gold", text: "Early Access" })
            ])
          ))
        : el("p", {
            class: "account-empty",
            text: "No course enrollments or purchases yet. Click “Register Interest” on any course in the Courses tab to track it here."
          })
    ]);

    const prof = snap.profile || {};
    const reminders = prof.reminders || {};
    const perm = getNotifPermission();
    const pushActive = Boolean(prof.pushEnabled) && perm === "granted";

    const notifStatusText = perm === "unsupported"
      ? "Not Supported"
      : perm === "denied"
        ? "Blocked"
        : pushActive
          ? "Alerts On ✓"
          : "Alerts Off";

    const notifStatusCls = pushActive
      ? "account-mode-pill is-cloud"
      : (perm === "denied" || perm === "unsupported")
        ? "account-mode-pill is-local"
        : "account-mode-pill is-gold";

    const notifActions = [
      el("button", {
        type: "button",
        class: pushActive ? "account-ghost-btn" : "account-primary-btn",
        text: pushActive ? "Turn Off Alerts" : "Enable Push Alerts",
        onclick: () => handleTogglePushNotifications(b, snap)
      }),
      perm === "granted" ? el("button", {
        type: "button",
        class: "account-secondary-btn",
        text: "Test Alert",
        onclick: () => handleTestNotification(snap)
      }) : null,
      el("button", {
        type: "button",
        class: "account-secondary-btn",
        text: "Add 2027 Dates to Calendar (.ics)",
        onclick: () => handleExportFestivalIcs(b, reminders)
      })
    ];

    const notifBox = el("div", { class: "notif-box" }, [
      el("div", { class: "notif-head" }, [
        el("strong", { text: "Push Notifications & Calendar Sync" }),
        el("span", { class: notifStatusCls, text: notifStatusText })
      ]),
      el("div", { class: "notif-actions" }, notifActions),
      acState.notifMessage
        ? el("div", { class: `account-msg is-${acState.notifMessageTone}`, role: "status", text: acState.notifMessage })
        : null,
      el("p", {
        class: "notif-note",
        text: "Browser alerts work while this site is open or permitted. Tap “Add 2027 Dates to Calendar (.ics)” for guaranteed phone alarms even when closed."
      })
    ]);

    const remCard = el("section", { class: "account-card" }, [
      el("h3", { text: "Festival Reminder Preferences", style: "margin:0 0 6px;" }),
      el("p", {
        class: "account-card-sub",
        text: "Choose which sacred observances matter most to you. Preferences auto-save and highlight dates on the 2027 Marathi calendar below."
      }),
      el("div", { class: "account-reminder-list" }, REMINDER_ITEMS.map((item) => {
        const cb = el("input", {
          type: "checkbox",
          checked: Boolean(reminders[item.id]),
          onchange: () => {
            const next = Object.assign({}, reminders, { [item.id]: cb.checked });
            b.updateProfile({ reminders: next });
            renderAccountView();
          }
        });
        return el("label", { class: "account-reminder-row" }, [
          cb,
          el("div", {}, [
            el("strong", { text: item.label }),
            el("span", { text: item.sub })
          ])
        ]);
      })),
      notifBox
    ]);

    return el("div", { class: "account-two-col" }, [courseCard, remCard]);
  }

  function renderMarathiCalendar2027Card(b, snap) {
    const cal = getCalendarData();
    if (!cal || !Array.isArray(cal.months) || !Array.isArray(cal.events)) {
      return null;
    }

    const monthIdx = Math.max(0, Math.min(11, acState.calMonth));
    const monthMeta = cal.months[monthIdx];
    const reminders = (snap.profile && snap.profile.reminders) || {};
    const monthPrefix = `2027-${String(monthIdx + 1).padStart(2, "0")}-`;

    const monthEvents = cal.events
      .filter((ev) => String(ev.date || "").startsWith(monthPrefix))
      .sort((a, z) => String(a.date).localeCompare(String(z.date)));

    const eventsByDate = {};
    monthEvents.forEach((ev) => {
      if (!eventsByDate[ev.date]) eventsByDate[ev.date] = [];
      eventsByDate[ev.date].push(ev);
    });

    const todayIso = formatLocalIsoDate(new Date());
    const firstDayOfMonth = new Date(2027, monthIdx, 1).getDay();
    const daysInMonth = new Date(2027, monthIdx + 1, 0).getDate();

    const selectMonth = (idx) => {
      acState.calMonth = Math.max(0, Math.min(11, idx));
      const nextPrefix = `2027-${String(acState.calMonth + 1).padStart(2, "0")}-`;
      if (!acState.calSelectedDate || !acState.calSelectedDate.startsWith(nextPrefix)) {
        const firstEv = cal.events.find((ev) => String(ev.date || "").startsWith(nextPrefix));
        acState.calSelectedDate = firstEv ? firstEv.date : `${nextPrefix}01`;
      }
      renderAccountView();
    };

    const head = el("div", { class: "kalnirnay-header" }, [
      el("div", { class: "kalnirnay-title-wrap" }, [
        el("span", { class: "kalnirnay-eyebrow", text: "2027 Marathi Calendar • Kalnirnay-Style Panchang" }),
        el("h3", { class: "kalnirnay-month-heading" }, [
          el("span", { text: `${monthMeta.en} 2027` }),
          el("span", { class: "kalnirnay-month-mr notranslate", translate: "no", text: `${monthMeta.mr} • ${monthMeta.panchangMr}` })
        ])
      ]),
      el("div", { class: "kalnirnay-nav-wrap" }, [
        el("span", { class: "kalnirnay-shaka notranslate", translate: "no", text: monthMeta.shaka }),
        el("div", { class: "kalnirnay-nav-btns" }, [
          el("button", {
            type: "button",
            class: "kalnirnay-nav-btn",
            disabled: monthIdx === 0,
            text: "← Prev",
            onclick: () => selectMonth(monthIdx - 1)
          }),
          el("button", {
            type: "button",
            class: "kalnirnay-nav-btn",
            disabled: monthIdx === 11,
            text: "Next →",
            onclick: () => selectMonth(monthIdx + 1)
          })
        ])
      ])
    ]);

    const monthPills = el("div", { class: "kalnirnay-month-pills", role: "tablist", "aria-label": "Jump to month" },
      CAL_MONTH_SHORT.map((lbl, idx) => el("button", {
        type: "button",
        class: `kalnirnay-month-pill${idx === monthIdx ? " active" : ""}`,
        text: lbl,
        onclick: () => selectMonth(idx)
      }))
    );

    const legend = el("div", { class: "kalnirnay-legend" }, [
      el("span", { class: "kalnirnay-leg-item" }, [el("span", { class: "kalnirnay-dot cat-marathi" }), "Major Marathi"]),
      el("span", { class: "kalnirnay-leg-item" }, [el("span", { class: "kalnirnay-dot cat-ekadashi" }), "Ekadashi"]),
      el("span", { class: "kalnirnay-leg-item" }, [el("span", { class: "kalnirnay-dot cat-ganesh" }), "Sankashti"]),
      el("span", { class: "kalnirnay-leg-item" }, [el("span", { class: "kalnirnay-dot cat-shravan" }), "Shravan"]),
      el("span", { class: "kalnirnay-leg-item" }, [el("span", { class: "kalnirnay-dot cat-navratri" }), "Navratri"]),
      el("span", { class: "kalnirnay-leg-item" }, [el("span", { class: "kalnirnay-dot cat-shiva" }), "Shivaratri"]),
      el("span", { class: "kalnirnay-leg-item is-star" }, ["★ Subscribed"])
    ]);

    const weekdayRow = WEEKDAY_SHORT.map((wd, i) =>
      el("div", { class: `kalnirnay-weekday${i === 0 ? " is-sun" : ""}`, text: wd })
    );

    const cells = [];
    for (let blank = 0; blank < firstDayOfMonth; blank += 1) {
      cells.push(el("div", { class: "kalnirnay-cell is-empty", "aria-hidden": "true" }));
    }

    const activeSelected = (acState.calSelectedDate && acState.calSelectedDate.startsWith(monthPrefix))
      ? acState.calSelectedDate
      : (monthEvents[0] ? monthEvents[0].date : `${monthPrefix}01`);

    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = `${monthPrefix}${String(day).padStart(2, "0")}`;
      const dow = (firstDayOfMonth + day - 1) % 7;
      const dayEvents = eventsByDate[iso] || [];
      const hasMajor = dayEvents.some((ev) => ev.importance === "major");
      const hasSubscribed = dayEvents.some((ev) => Boolean(reminders[ev.category]));
      const isSelected = iso === activeSelected;
      const isToday = iso === todayIso;

      const cls = [
        "kalnirnay-cell",
        dow === 0 ? "is-sun" : "",
        dayEvents.length ? "has-event" : "",
        hasMajor ? "is-major" : "",
        hasSubscribed ? "is-subscribed" : "",
        isSelected ? "is-selected" : "",
        isToday ? "is-today" : ""
      ].filter(Boolean).join(" ");

      const dots = dayEvents.length
        ? el("div", { class: "kalnirnay-dots" }, dayEvents.slice(0, 3).map((ev) => {
            const meta = CATEGORY_META[ev.category] || { cls: "cat-marathi" };
            return el("span", { class: `kalnirnay-dot ${meta.cls}` });
          }))
        : null;

      const shortTag = dayEvents.length
        ? el("span", {
            class: "kalnirnay-cell-tag notranslate",
            translate: "no",
            text: dayEvents[0].titleMr.replace(/\s*\(.*?\)\s*/g, "").slice(0, 14)
          })
        : null;

      cells.push(el("button", {
        type: "button",
        class: cls,
        title: dayEvents.length ? dayEvents.map((e) => e.title).join(" • ") : `${monthMeta.en} ${day}, 2027`,
        onclick: () => {
          acState.calSelectedDate = iso;
          renderAccountView();
        }
      }, [
        el("div", { class: "kalnirnay-cell-top" }, [
          el("span", { class: "kalnirnay-day-num", text: String(day) }),
          hasSubscribed ? el("span", { class: "kalnirnay-star", text: "★", title: "Matches your reminder" }) : null
        ]),
        dots,
        shortTag
      ]));
    }

    const grid = el("div", { class: "kalnirnay-grid" }, [...weekdayRow, ...cells]);

    const selDateObj = parseIsoDateLocal(activeSelected);
    const selEvents = eventsByDate[activeSelected] || [];
    const selHeading = selDateObj
      ? `${WEEKDAY_LONG[selDateObj.getDay()]}, ${selDateObj.getDate()} ${monthMeta.en} 2027`
      : activeSelected;

    const detailStrip = el("div", { class: "kalnirnay-detail" }, [
      el("div", { class: "kalnirnay-detail-date", text: selHeading }),
      selEvents.length
        ? el("div", { class: "kalnirnay-detail-list" }, selEvents.map((ev) => {
            const meta = CATEGORY_META[ev.category] || { label: "Festival", cls: "cat-marathi" };
            const isSub = Boolean(reminders[ev.category]);
            return el("div", { class: "kalnirnay-detail-item" }, [
              el("div", { class: "kalnirnay-detail-top" }, [
                el("strong", { class: "notranslate", translate: "no", text: ev.titleMr }),
                el("span", { class: `kalnirnay-cat-badge ${meta.cls}`, text: `${isSub ? "★ " : ""}${meta.label}` })
              ]),
              el("div", { class: "kalnirnay-detail-en", text: `${ev.title} • ${ev.tithi}` }),
              el("p", { class: "kalnirnay-detail-desc", text: ev.desc })
            ]);
          }))
        : el("p", { class: "kalnirnay-detail-empty", text: "No major festival or vrat listed on this date. Click any highlighted day to inspect details." })
    ]);

    const eventList = el("div", { class: "kalnirnay-event-section" }, [
      el("div", { class: "account-mini-label", style: "margin:16px 0 8px;", text: `Highlighted Festivals in ${monthMeta.en} 2027 (${monthEvents.length})` }),
      monthEvents.length
        ? el("div", { class: "kalnirnay-event-list" }, monthEvents.map((ev) => {
            const dObj = parseIsoDateLocal(ev.date);
            const dayNum = dObj ? String(dObj.getDate()) : ev.date.slice(8);
            const wd = dObj ? WEEKDAY_SHORT[dObj.getDay()] : "";
            const meta = CATEGORY_META[ev.category] || { label: "Festival", cls: "cat-marathi" };
            const isSub = Boolean(reminders[ev.category]);
            const isActive = ev.date === activeSelected;

            return el("button", {
              type: "button",
              class: `kalnirnay-ev-row${isActive ? " is-selected" : ""}${isSub ? " is-subscribed" : ""}`,
              onclick: () => {
                acState.calSelectedDate = ev.date;
                renderAccountView();
              }
            }, [
              el("div", { class: `kalnirnay-ev-date${ev.importance === "major" ? " is-major" : ""}` }, [
                el("strong", { text: dayNum }),
                el("span", { text: wd })
              ]),
              el("div", { class: "kalnirnay-ev-info" }, [
                el("div", { class: "kalnirnay-ev-titles" }, [
                  el("strong", { class: "notranslate", translate: "no", text: ev.titleMr }),
                  el("span", { text: ev.title })
                ]),
                el("div", { class: "kalnirnay-ev-tithi", text: ev.tithi })
              ]),
              el("span", { class: `kalnirnay-cat-badge ${meta.cls}`, text: `${isSub ? "★ " : ""}${meta.label}` })
            ]);
          }))
        : el("p", { class: "kalnirnay-detail-empty", text: "No festivals listed this month." })
    ]);

    return el("section", { class: "account-card kalnirnay-card" }, [
      head,
      monthPills,
      legend,
      grid,
      detailStrip,
      eventList,
      el("p", {
        class: "kalnirnay-footnote",
        text: "Based on Maharashtra Amanta Panchang (Kalnirnay-style). Exact sunrise/moonrise timings vary slightly by city — please confirm fast-breaking times with your local Panchang."
      })
    ]);
  }

  function renderSettingsCard(b, snap) {
    const emailInput = el("input", {
      type: "email",
      class: "account-input",
      placeholder: "New email address",
      value: (snap.profile && snap.profile.email) || ""
    });

    const deleteControls = acState.deleteConfirmStep
      ? el("div", { class: "account-danger-confirm" }, [
          el("span", { text: "Permanently delete your account, visited shrines, bookmarks, trips, favorites, and saved data?" }),
          el("div", { class: "account-btn-row" }, [
            el("button", { type: "button", class: "account-danger-btn", text: "Yes, Delete Everything", onclick: handleDeleteAccount }),
            el("button", { type: "button", class: "account-ghost-btn", text: "Cancel", onclick: () => { acState.deleteConfirmStep = false; renderAccountView(); } })
          ])
        ])
      : el("button", {
          type: "button",
          class: "account-danger-outline-btn",
          text: "Delete Account / Clear My Data",
          onclick: () => { acState.deleteConfirmStep = true; renderAccountView(); }
        });

    return el("section", { class: "account-card" }, [
      el("h3", { text: "Account Settings", style: "margin:0 0 12px;" }),
      el("div", { class: "account-settings-grid" }, [
        el("div", { class: "account-setting-block" }, [
          el("div", { class: "account-mini-label", text: "Change Email" }),
          el("div", { class: "account-inline-form" }, [
            emailInput,
            el("button", { type: "button", class: "account-secondary-btn", text: "Update Email", onclick: () => handleChangeEmail(emailInput.value) })
          ])
        ]),
        el("div", { class: "account-setting-block" }, [
          el("div", { class: "account-mini-label", text: "Export My Data" }),
          el("p", { class: "account-helper", style: "margin:0 0 8px;", text: "Download a portable JSON backup of your entire yatra progress, trips, favorites & settings." }),
          el("button", { type: "button", class: "account-secondary-btn", text: "Download JSON Backup", onclick: handleExportData })
        ])
      ]),
      acState.authMessage ? el("div", { class: `account-msg is-${acState.authMessageTone}`, text: acState.authMessage }) : null,
      el("p", { class: "account-privacy-note" }, [
        "Learn how your profile, yatra plans, reminders, and optional birth chart details are protected in our ",
        el("a", { href: "privacy.html", text: "Privacy Policy" }),
        "."
      ]),
      el("div", { class: "account-danger-zone" }, [deleteControls])
    ]);
  }

  function renderAccountView() {
    const host = document.getElementById("accountContent");
    const b = bridge();
    if (!host || !b) return;
    acState.cloudConfigured = hasValidFirebaseConfig();
    const snap = b.getSnapshot();
    const isSignedIn = Boolean(acState.fbUser);

    const header = el("div", { class: "account-header" }, [
      el("span", { class: "courses-eyebrow", text: "Personal Yatra Account" }),
      el("h2", { text: isSignedIn ? "My Spiritual Dashboard" : "Account & Yatra Sync" }),
      el("p", {
        class: "courses-intro",
        text: "Track visited shrines across all 4 traditions, save stotra favorites, resume audio guides, manage festival reminders, and keep everything automatically saved to your account."
      })
    ]);

    if (!isSignedIn) {
      host.replaceChildren(header, renderSignedOutPanel());
      return;
    }

    const dash = b.getDashboardStats();
    const multiPlannerHost = el("div", { id: "mpHostAccount", class: "mp-host" });
    host.replaceChildren(
      header,
      el("div", { class: "account-stack" }, [
        renderProfileAndSyncCard(b, snap),
        renderDashboardCard(b, dash),
        multiPlannerHost,
        renderAudioAndStotrasCard(b, snap),
        renderCoursesAndRemindersRow(b, snap),
        renderMarathiCalendar2027Card(b, snap),
        renderSettingsCard(b, snap)
      ])
    );
    if (window.ADHYATMA_YATRA_PLANNER && window.ADHYATMA_YATRA_PLANNER.renderScope) {
      window.ADHYATMA_YATRA_PLANNER.renderScope("all", multiPlannerHost);
    }
  }

  // Flush pending cloud auto-save if user switches tab or closes window
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && acState.syncTimer && acState.cloudReadyForWrite) {
      pushToCloudNow();
    }
  });
  window.addEventListener("beforeunload", () => {
    if (acState.syncTimer && acState.cloudReadyForWrite) {
      pushToCloudNow();
    }
  });

  window.ADHYATMA_ACCOUNT = {
    render: renderAccountView,
    isLoggedIn: () => Boolean(acState.fbUser),
    init: () => {
      updateHeaderAccountButton();
      initFirebaseIfConfigured();
    },
    notifyDataChanged: () => {
      updateHeaderAccountButton();
      scheduleCloudSync();
    }
  };
})();
