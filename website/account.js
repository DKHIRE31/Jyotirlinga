(function () {
  "use strict";

  const EMAIL_LINK_STORAGE = "adhyatma_email_link_pending_v1";
  const FIREBASE_CDN_VERSION = "10.14.1";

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
    fbAuth: null,
    fbDb: null,
    fbUser: null,
    cloudReadyForWrite: false,
    syncStatus: "local", // local | syncing | synced | error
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
      const display = (prof && prof.name) || acState.fbUser.displayName || acState.fbUser.email || acState.fbUser.phoneNumber || "Account";
      const first = String(display).trim().split(/\s+/)[0];
      btn.textContent = first.length > 12 ? "Account" : first;
      btn.setAttribute("title", `Signed in as ${display} (Cloud Sync active)`);
      btn.classList.add("is-signed-in");
    } else if (prof && prof.localActive && prof.name) {
      const first = String(prof.name).trim().split(/\s+/)[0];
      btn.textContent = first.length > 12 ? "Profile" : first;
      btn.setAttribute("title", `On-Device Profile: ${prof.name}`);
      btn.classList.add("is-signed-in");
    } else {
      btn.textContent = "Login";
      btn.setAttribute("title", "Sign in & Personal Yatra Dashboard");
      btn.classList.remove("is-signed-in");
    }
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });
  }

  async function initFirebaseIfConfigured() {
    acState.cloudConfigured = hasValidFirebaseConfig();
    if (!acState.cloudConfigured || acState.sdkReady || acState.sdkLoading) return;
    acState.sdkLoading = true;
    try {
      const base = `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}`;
      await loadScriptOnce(`${base}/firebase-app-compat.js`);
      await loadScriptOnce(`${base}/firebase-auth-compat.js`);
      await loadScriptOnce(`${base}/firebase-firestore-compat.js`);
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(window.ADHYATMA_FIREBASE_CONFIG);
      }
      acState.fbAuth = window.firebase.auth();
      acState.fbDb = window.firebase.firestore();
      acState.sdkReady = true;

      // Complete passwordless email link if returning from inbox
      if (acState.fbAuth.isSignInWithEmailLink(window.location.href)) {
        let email = "";
        try { email = localStorage.getItem(EMAIL_LINK_STORAGE) || ""; } catch {}
        if (!email) {
          email = window.prompt("Please confirm the email address used for your sign-in link:") || "";
        }
        if (email) {
          await acState.fbAuth.signInWithEmailLink(email.trim(), window.location.href);
          try { localStorage.removeItem(EMAIL_LINK_STORAGE); } catch {}
          if (window.history && window.history.replaceState) {
            window.history.replaceState({}, document.title, window.location.pathname + "#account");
          }
          setAuthMsg("Signed in successfully via email link.", "success");
        }
      }

      acState.fbAuth.onAuthStateChanged(async (user) => {
        acState.fbUser = user || null;
        acState.cloudReadyForWrite = false;
        acState.syncError = "";
        if (acState.syncTimer) {
          clearTimeout(acState.syncTimer);
          acState.syncTimer = null;
        }
        if (user) {
          const b = bridge();
          if (b) {
            const snap = b.getSnapshot();
            // Do NOT notify cloud sync before pulling existing cloud data!
            b.updateProfile({
              name: snap.profile.name || user.displayName || "",
              email: user.email || snap.profile.email || "",
              phone: user.phoneNumber || snap.profile.phone || "",
              localActive: false
            }, true);
          }
          await pullFromCloud();
        } else {
          acState.syncStatus = "local";
          const b = bridge();
          if (b && !(b.isLocalProfileActive && b.isLocalProfileActive()) && b.resetToLoggedOutState) {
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

  function formatFirestoreError(err, action) {
    const code = err && err.code ? String(err.code) : "";
    if (code === "permission-denied") {
      return `Cloud ${action} blocked by Firestore Security Rules. Open Firebase Console → Firestore → Security → Rules and allow signed-in users to read/write their own users/{uid} document.`;
    }
    if (code === "unavailable") {
      return `Network offline or Firestore temporarily unreachable during ${action}. Please try again.`;
    }
    return `Cloud ${action} error: ${err && err.message ? err.message : (code || "Unknown error")}`;
  }

  async function pullFromCloud() {
    if (!acState.fbDb || !acState.fbUser) return;
    acState.syncStatus = "syncing";
    acState.syncError = "";
    acState.cloudReadyForWrite = false;
    renderAccountView();
    try {
      const ref = acState.fbDb.collection("users").doc(acState.fbUser.uid);
      let doc;
      try {
        doc = await ref.get({ source: "server" });
      } catch {
        doc = await ref.get();
      }
      const b = bridge();
      if (doc.exists && b) {
        const cloudData = doc.data() || {};
        // Ensure signed-in auth profile fields are preserved if missing in doc
        cloudData.profile = Object.assign({
          name: acState.fbUser.displayName || "",
          email: acState.fbUser.email || "",
          phone: acState.fbUser.phoneNumber || "",
          homeCity: "",
          reminders: {}
        }, cloudData.profile || {}, { localActive: false });
        b.applyCloudSnapshot(cloudData);
        acState.cloudReadyForWrite = true;
        acState.syncStatus = "synced";
        acState.lastSyncedAt = cloudData.updatedAt || new Date().toISOString();
      } else if (b) {
        // Brand-new account: safe to create initial cloud doc now
        acState.cloudReadyForWrite = true;
        await pushToCloudNow();
        if (b.refreshAllPersonalViews) b.refreshAllPersonalViews();
      }
    } catch (err) {
      // Keep cloudReadyForWrite = false so we never overwrite real cloud data on a failed read
      acState.cloudReadyForWrite = false;
      acState.syncStatus = "error";
      acState.syncError = formatFirestoreError(err, "load");
    }
    updateHeaderAccountButton();
    renderAccountView();
  }

  async function pushToCloudNow() {
    if (!acState.fbDb || !acState.fbUser || !acState.cloudReadyForWrite) return false;
    if (acState.syncTimer) {
      clearTimeout(acState.syncTimer);
      acState.syncTimer = null;
    }
    const b = bridge();
    if (!b) return false;
    acState.syncStatus = "syncing";
    acState.syncError = "";
    try {
      const payload = b.getSnapshot();
      payload.profile = Object.assign({}, payload.profile || {}, {
        email: (payload.profile && payload.profile.email) || acState.fbUser.email || "",
        localActive: false
      });
      payload.updatedAt = new Date().toISOString();
      await acState.fbDb.collection("users").doc(acState.fbUser.uid).set(payload);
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
    acState.syncStatus = "syncing";
    acState.syncTimer = setTimeout(() => {
      pushToCloudNow();
    }, 250);
  }

  async function handleGoogleSignIn() {
    if (!acState.cloudConfigured) {
      setAuthMsg("To enable real Google Login, paste your free Firebase Web config into website/firebase-config.js.", "info");
      return;
    }
    if (!acState.sdkReady) await initFirebaseIfConfigured();
    if (!acState.fbAuth) return;
    try {
      const provider = new window.firebase.auth.GoogleAuthProvider();
      await acState.fbAuth.signInWithPopup(provider);
      setAuthMsg("Signed in with Google! Cloud sync is now active.", "success");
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
      setAuthMsg("To send real passwordless email sign-in links, configure Firebase in website/firebase-config.js.", "info");
      return;
    }
    if (!acState.sdkReady) await initFirebaseIfConfigured();
    if (!acState.fbAuth) return;
    try {
      const actionUrl = `${window.location.origin}${window.location.pathname}#account`;
      await acState.fbAuth.sendSignInLinkToEmail(email, { url: actionUrl, handleCodeInApp: true });
      try { localStorage.setItem(EMAIL_LINK_STORAGE, email); } catch {}
      setAuthMsg(`Sign-in link sent to ${email}. Open your inbox on this device to finish signing in.`, "success");
    } catch (err) {
      setAuthMsg(err && err.message ? err.message : "Could not send sign-in link.", "error");
    }
  }

  async function handleSignOut() {
    const wasCloud = Boolean(acState.fbUser);
    // Flush any pending auto-save to Firestore BEFORE signing out & clearing screen
    if (wasCloud && acState.cloudReadyForWrite && acState.syncTimer) {
      try {
        await pushToCloudNow();
      } catch {}
    }
    if (acState.syncTimer) {
      clearTimeout(acState.syncTimer);
      acState.syncTimer = null;
    }
    acState.cloudReadyForWrite = false;
    if (acState.fbAuth && acState.fbUser) {
      try {
        await acState.fbAuth.signOut();
      } catch {}
    }
    acState.fbUser = null;
    acState.syncStatus = "local";
    acState.syncError = "";
    acState.lastSyncedAt = null;
    acState.deleteConfirmStep = false;
    const b = bridge();
    if (b && b.resetToLoggedOutState) {
      b.resetToLoggedOutState();
    } else if (b) {
      b.updateProfile({ localActive: false }, true);
    }
    setAuthMsg(
      wasCloud
        ? "You have signed out. Your visited shrines and yatra planner are now cleared on screen — sign in again anytime to view your saved cloud data."
        : "You have signed out. Your view has been reset to plain with no entries.",
      "info"
    );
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
    const b = bridge();
    if (acState.fbUser && typeof acState.fbUser.verifyBeforeUpdateEmail === "function") {
      try {
        await acState.fbUser.verifyBeforeUpdateEmail(email);
        setAuthMsg(`Verification sent to ${email}. Confirm the link to update your sign-in email.`, "success");
      } catch (err) {
        setAuthMsg(err && err.message ? err.message : "Please sign out and sign in again before changing email.", "error");
      }
    } else if (b) {
      b.updateProfile({ email });
      b.showToast("Profile email updated on this device.");
      renderAccountView();
    }
  }

  async function handleDeleteAccount() {
    const b = bridge();
    if (acState.fbUser) {
      try {
        if (acState.fbDb) {
          await acState.fbDb.collection("users").doc(acState.fbUser.uid).delete();
        }
        await acState.fbUser.delete();
        acState.fbUser = null;
      } catch (err) {
        setAuthMsg(err && err.message ? err.message : "Re-authentication required before deleting your cloud account.", "error");
        return;
      }
    }
    if (b) b.clearAllUserData();
    acState.deleteConfirmStep = false;
    setAuthMsg("Your profile and saved browser data have been permanently deleted.", "info");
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
    // Prefer a bookmarked unvisited shrine first
    const bm = unvisited.find((s) => s.bookmarked);
    if (bm) return bm;
    return unvisited[0];
  }

  function renderSignedOutPanel(b) {
    const snap = b.getSnapshot();
    const prof = snap.profile || {};

    const card = el("section", { class: "account-card account-auth-card" }, [
      el("div", { class: "account-card-head" }, [
        el("h3", { text: "Sign In or Create Your Account" }),
        el("span", {
          class: `account-mode-pill${acState.cloudConfigured ? " is-cloud" : " is-local"}`,
          text: acState.cloudConfigured ? "Cloud Sync Ready" : "Setup Needed for Cloud"
        })
      ]),
      el("p", {
        class: "account-card-sub",
        text: "No passwords to remember. Keep your visited shrines, bookmarks, saved road trips, stotra favorites, audio resume point, and course access across devices."
      })
    ]);

    if (!acState.cloudConfigured) {
      card.appendChild(el("div", { class: "account-setup-notice" }, [
        el("strong", { text: "Honest status: " }),
        el("span", {
          text: "Google Login, Email Link & cross-device cloud sync activate automatically once you paste your free Firebase Web config into website/firebase-config.js. Until then, you can create a free On-Device Profile below and use the entire Personal Yatra Dashboard right away."
        })
      ]));
    }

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
        el("p", { class: "account-helper", text: "One-tap passwordless sign-in with your Google account to sync all 88 shrines across phone and laptop." }),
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
        placeholder: "you@example.com",
        value: prof.email || ""
      });
      card.appendChild(el("div", { class: "account-auth-pane" }, [
        el("p", { class: "account-helper", text: "We send a passwordless one-time sign-in link to your email — zero password friction." }),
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

    // Immediate On-Device Profile card (honest local-browser mode)
    const nameIn = el("input", { type: "text", class: "account-input", placeholder: "Your name (e.g., Rohan Kulkarni)", value: prof.name || "" });
    const cityIn = el("input", { type: "text", class: "account-input", placeholder: "Home city (e.g., Pune)", value: prof.homeCity || "" });
    const langSel = el("select", { class: "account-input" }, LANG_OPTIONS.map((o) =>
      el("option", { value: o.id, text: o.label, selected: snap.audioLang === o.id })
    ));

    const localCard = el("section", { class: "account-card" }, [
      el("div", { class: "account-card-head" }, [
        el("h3", { text: "Quick On-Device Profile" }),
        el("span", { class: "account-mode-pill is-local", text: "Saved in This Browser" })
      ]),
      el("p", {
        class: "account-card-sub",
        text: "Start tracking your yatra, preferred language, stotra favorites, audio resume, course interests, and festival reminders immediately — no account server required."
      }),
      el("div", { class: "account-form-grid" }, [
        el("label", { class: "account-field" }, [el("span", { text: "Your Name" }), nameIn]),
        el("label", { class: "account-field" }, [el("span", { text: "Home City" }), cityIn]),
        el("label", { class: "account-field" }, [el("span", { text: "Preferred Language" }), langSel])
      ]),
      el("div", { class: "account-btn-row" }, [
        el("button", {
          type: "button",
          class: "account-primary-btn",
          text: "Open My Yatra Dashboard →",
          onclick: () => {
            b.updateProfile({
              name: nameIn.value.trim() || "Devotee",
              homeCity: cityIn.value.trim(),
              localActive: true
            });
            b.setAudioLang(langSel.value);
            b.showToast("On-device profile saved!");
            updateHeaderAccountButton();
            renderAccountView();
          }
        })
      ])
    ]);

    return el("div", { class: "account-stack" }, [card, localCard]);
  }

  function renderProfileAndSyncCard(b, snap) {
    const prof = snap.profile || {};
    const isCloud = Boolean(acState.fbUser);
    const nameIn = el("input", { type: "text", class: "account-input", value: prof.name || "", placeholder: "Your name" });
    const cityIn = el("input", { type: "text", class: "account-input", value: prof.homeCity || "", placeholder: "Home city (e.g., Pune, Mumbai)" });
    const langSel = el("select", { class: "account-input" }, LANG_OPTIONS.map((o) =>
      el("option", { value: o.id, text: o.label, selected: snap.audioLang === o.id })
    ));

    const badgeText = isCloud
      ? (acState.syncStatus === "syncing" ? "Saving to Cloud..." : acState.syncStatus === "error" ? "Sync Error" : "Cloud Synced • Auto-save")
      : "On-Device Browser Storage";

    return el("section", { class: "account-card" }, [
      el("div", { class: "account-card-head" }, [
        el("div", {}, [
          el("h3", { text: `Namaste, ${prof.name || "Devotee"}` }),
          el("p", {
            class: "account-card-sub",
            style: "margin:2px 0 0;",
            text: prof.email || prof.phone || "On-device profile — sign in with Google or Email Link to sync across devices."
          })
        ]),
        el("span", { class: `account-mode-pill${isCloud ? (acState.syncStatus === "error" ? " is-local" : " is-cloud") : " is-local"}`, text: badgeText })
      ]),
      acState.syncError ? el("div", { class: "account-msg is-error", role: "alert", text: acState.syncError }) : null,
      el("div", { class: "account-form-grid" }, [
        el("label", { class: "account-field" }, [el("span", { text: "Name" }), nameIn]),
        el("label", { class: "account-field" }, [el("span", { text: "Home City" }), cityIn]),
        el("label", { class: "account-field" }, [el("span", { text: "Preferred Language (English / हिन्दी / मराठी)" }), langSel])
      ]),
      el("div", { class: "account-btn-row" }, [
        el("button", {
          type: "button",
          class: "account-primary-btn",
          text: "Save Profile",
          onclick: () => {
            b.updateProfile({ name: nameIn.value.trim(), homeCity: cityIn.value.trim() });
            b.setAudioLang(langSel.value);
            if (isCloud && acState.cloudReadyForWrite) pushToCloudNow();
            b.showToast("Profile updated.");
            updateHeaderAccountButton();
            renderAccountView();
          }
        }),
        isCloud ? el("button", {
          type: "button",
          class: "account-secondary-btn",
          text: acState.syncStatus === "error" ? "Retry Sync" : "Sync Now",
          onclick: () => (acState.cloudReadyForWrite ? pushToCloudNow() : pullFromCloud())
        }) : null,
        el("button", {
          type: "button",
          class: "account-ghost-btn",
          text: isCloud ? "Sign Out" : "Switch / Sign In with Cloud",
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
                  scheduleCloudSync();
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
        text: "Choose which sacred observances matter most to you. Preferences are saved with your profile (email/push alerts activate when cloud notifications are connected)."
      }),
      el("div", { class: "account-reminder-list" }, REMINDER_ITEMS.map((item) => {
        const cb = el("input", {
          type: "checkbox",
          checked: Boolean(reminders[item.id]),
          onchange: () => {
            const next = Object.assign({}, reminders, { [item.id]: cb.checked });
            b.updateProfile({ reminders: next });
            scheduleCloudSync();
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
          el("span", { text: "Permanently delete your profile, visited shrines, bookmarks, trips, favorites, and saved data?" }),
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
    const prof = snap.profile || {};
    const isSignedIn = Boolean(acState.fbUser || prof.localActive);

    const header = el("div", { class: "account-header" }, [
      el("span", { class: "courses-eyebrow", text: "Personal Yatra Account" }),
      el("h2", { text: isSignedIn ? "My Spiritual Dashboard" : "Account & Yatra Sync" }),
      el("p", {
        class: "courses-intro",
        text: "Track visited shrines across all 4 traditions, save stotra favorites, resume audio guides, manage festival reminders, and keep full control of your data."
      })
    ]);

    if (!isSignedIn) {
      host.replaceChildren(header, renderSignedOutPanel(b));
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
    isLoggedIn: () => {
      const b = bridge();
      return Boolean(acState.fbUser || (b && b.isLocalProfileActive && b.isLocalProfileActive()));
    },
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
