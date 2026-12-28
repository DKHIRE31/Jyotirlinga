(function () {
  "use strict";

  const EMAIL_LINK_STORAGE = "adhyatma_email_link_pending_v1";
  const FIREBASE_CDN_VERSION = "10.14.1";
  const CLOUD_OP_TIMEOUT_MS = 9000;

  const REMINDER_ITEMS = [
    { id: "mahashivaratri", label: "Maha Shivaratri", sub: "Fasting, night vigil & Rudrabhishek guide" },
    { id: "navratri", label: "Navratri (Chaitra & Sharad)", sub: "Nine nights of Devi worship & Shakti Pīṭha stories" },
    { id: "ganeshChaturthi", label: "Ganesh Chaturthi", sub: "Sankashti & Atharvashirsha daily chanting reminders" },
    { id: "ekadashi", label: "Ekadashi", sub: "Twice-monthly Vaishnava vrata & Vishnu Sahasranama" },
    { id: "shravan", label: "Shravan Mondays", sub: "Weekly Shiva stotra & Jyotirlinga pilgrimage notes" }
  ];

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
    syncTimer: null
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
      if (document.getElementById("view-account")?.classList.contains("active")) {
        renderAccountView();
      }
      return true;
    } catch (err) {
      acState.syncStatus = "error";
      acState.syncError = formatFirestoreError(err, "save");
      if (document.getElementById("view-account")?.classList.contains("active")) {
        renderAccountView();
      }
      return false;
    }
  }

  function scheduleCloudSync() {
    if (!acState.fbDb || !acState.fbUser || !acState.cloudReadyForWrite) return;
    if (acState.syncTimer) clearTimeout(acState.syncTimer);
    acState.syncStatus = "saving";
    acState.syncTimer = setTimeout(() => {
      pushToCloudNow();
    }, 250);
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

    const reminders = (snap.profile && snap.profile.reminders) || {};
    const remCard = el("section", { class: "account-card" }, [
      el("h3", { text: "Festival Reminder Preferences", style: "margin:0 0 6px;" }),
      el("p", {
        class: "account-card-sub",
        text: "Choose which sacred observances matter most to you. Preferences auto-save to your account."
      }),
      el("div", { class: "account-reminder-list" }, REMINDER_ITEMS.map((item) => {
        const cb = el("input", {
          type: "checkbox",
          checked: Boolean(reminders[item.id]),
          onchange: () => {
            const next = Object.assign({}, reminders, { [item.id]: cb.checked });
            b.updateProfile({ reminders: next });
          }
        });
        return el("label", { class: "account-reminder-row" }, [
          cb,
          el("div", {}, [
            el("strong", { text: item.label }),
            el("span", { text: item.sub })
          ])
        ]);
      }))
    ]);

    return el("div", { class: "account-two-col" }, [courseCard, remCard]);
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
    host.replaceChildren(
      header,
      el("div", { class: "account-stack" }, [
        renderProfileAndSyncCard(b, snap),
        renderDashboardCard(b, dash),
        renderAudioAndStotrasCard(b, snap),
        renderCoursesAndRemindersRow(b, snap),
        renderSettingsCard(b, snap)
      ])
    );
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
