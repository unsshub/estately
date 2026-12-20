/* ==========================================================================
   Estately Page Interactions & Scroll-Craft Choreography
   - Hydrates reusable config overrides from window.ESTATELY_CONFIG
   - Initializes scrollcraft engine cleanly without modifying engine files
   - Drives restrained dimensional hero parallax, 9-step & 30-day closing
     scroll progress, interactive community map, Peek Inside guide reader,
     and accessible form validation/confirmation.
   ========================================================================== */

(function () {
  "use strict";

  const cfg = window.ESTATELY_CONFIG || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Mount scroll-craft engine
  if (window.ScrollCraft && typeof window.ScrollCraft.mount === "function") {
    window.ScrollCraft.mount(document.body);
  }

  // 2. Reusable config hydration helper (with single-source JSON sync)
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function applyConfigBindings(sourceCfg) {
    document.querySelectorAll("[data-config-text]").forEach((el) => {
      const val = getByPath(sourceCfg, el.getAttribute("data-config-text"));
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const val = getByPath(sourceCfg, el.getAttribute("data-config-href"));
      if (typeof val === "string") el.setAttribute("href", val);
    });
  }

  applyConfigBindings(cfg);

  if (typeof window.fetch === "function") {
    window
      .fetch("config/client-config.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((jsonCfg) => {
        if (!jsonCfg || typeof jsonCfg !== "object") return;
        Object.assign(cfg, {
          clientId: jsonCfg.clientId || cfg.clientId,
          siteUrl: jsonCfg.siteUrl || cfg.siteUrl,
          brand: Object.assign({}, cfg.brand, jsonCfg.brand),
          realtor: Object.assign({}, cfg.realtor, jsonCfg.realtor),
          leadMagnets: jsonCfg.leadMagnets || cfg.leadMagnets
        });
        applyConfigBindings(cfg);
      })
      .catch(() => {
        // Static fallback from config/site-config.js remains active
      });
  }

  // 3. Mobile navigation drawer
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  if (header && navToggle) {
    navToggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    header.querySelectorAll(".site-nav__links a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Restrained Dimensional Hero Parallax + 9-Step & 30-Day Scroll Choreography
  const heroBg = document.getElementById("heroBgPlane");
  const heroPlate = document.getElementById("heroPlate");
  const heroPortrait = document.getElementById("heroPortrait");
  const heroCaption = document.getElementById("heroCaption");
  const heroSection = document.getElementById("top");

  const pathSteps = document.getElementById("pathSteps");
  const stepItems = pathSteps ? Array.from(pathSteps.querySelectorAll(".path-step")) : [];
  const stepReadout = document.getElementById("processStepReadout");
  const closingTimeline = document.getElementById("closingTimeline");

  let rafPending = false;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function updateScrollDrivenUI() {
    rafPending = false;
    const vh = window.innerHeight || 800;

    // A. Dimensional hero planes (subtle differential depth, desktop only)
    if (!reducedMotion && heroSection && window.innerWidth > 900) {
      const rect = heroSection.getBoundingClientRect();
      const progress = clamp01(-rect.top / Math.max(rect.height, 1));
      if (heroBg) heroBg.style.transform = `translate3d(0, ${(progress * 42).toFixed(1)}px, 0) scale(${(1 + progress * 0.035).toFixed(4)})`;
      if (heroPlate) heroPlate.style.transform = `translate3d(0, ${(-progress * 18).toFixed(1)}px, 0)`;
      if (heroPortrait) heroPortrait.style.transform = `translate3d(0, ${(progress * 14).toFixed(1)}px, 0)`;
      if (heroCaption) heroCaption.style.transform = `translate3d(0, ${(-progress * 26).toFixed(1)}px, 0)`;
    }

    // B. Nine-step vertical path fill + active step readout
    if (pathSteps && !reducedMotion) {
      const rect = pathSteps.getBoundingClientRect();
      const start = vh * 0.68;
      const traveled = start - rect.top;
      const total = Math.max(rect.height - 60, 1);
      const p = clamp01(traveled / total);
      pathSteps.style.setProperty("--path-progress", p.toFixed(4));

      let activeIdx = 0;
      stepItems.forEach((item, idx) => {
        const threshold = idx / Math.max(stepItems.length - 1, 1);
        const lit = p >= threshold - 0.03;
        item.classList.toggle("is-active", lit);
        if (lit) activeIdx = idx;
      });

      if (stepReadout && stepItems[activeIdx]) {
        const title = stepItems[activeIdx].getAttribute("data-step-title") || "";
        stepReadout.textContent = `Step ${activeIdx + 1} of ${stepItems.length} · ${title}`;
      }
    } else if (pathSteps && reducedMotion) {
      pathSteps.style.setProperty("--path-progress", "1");
      stepItems.forEach((item) => item.classList.add("is-active"));
    }

    // C. 30-day closing bar fill
    if (closingTimeline && !reducedMotion) {
      const rect = closingTimeline.getBoundingClientRect();
      const p = clamp01((vh * 0.85 - rect.top) / (vh * 0.48));
      closingTimeline.style.setProperty("--tl-progress", p.toFixed(4));
    } else if (closingTimeline && reducedMotion) {
      closingTimeline.style.setProperty("--tl-progress", "1");
    }
  }

  function requestUpdate() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(updateScrollDrivenUI);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  updateScrollDrivenUI();

  // 5. Interactive Communities Map & Accordion List
  const townButtons = Array.from(document.querySelectorAll("[data-town-btn]"));
  const townPins = Array.from(document.querySelectorAll("[data-town-pin]"));

  function selectTown(id) {
    townButtons.forEach((btn) => {
      const match = btn.getAttribute("data-town-btn") === id;
      btn.classList.toggle("is-selected", match);
      btn.setAttribute("aria-expanded", String(match));
    });
    townPins.forEach((pin) => {
      const match = pin.getAttribute("data-town-pin") === id;
      pin.classList.toggle("is-selected", match);
    });
  }

  townButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectTown(btn.getAttribute("data-town-btn")));
  });

  townPins.forEach((pin) => {
    pin.addEventListener("click", () => selectTown(pin.getAttribute("data-town-pin")));
    pin.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectTown(pin.getAttribute("data-town-pin"));
      }
    });
  });

  // 6. Optional seller note toggle
  const noteToggle = document.getElementById("noteToggle");
  const noteField = document.getElementById("noteField");
  if (noteToggle && noteField) {
    noteToggle.addEventListener("click", () => {
      const isHidden = noteField.hasAttribute("hidden");
      if (isHidden) {
        noteField.removeAttribute("hidden");
        noteToggle.textContent = "− Hide note";
        noteToggle.setAttribute("aria-expanded", "true");
      } else {
        noteField.setAttribute("hidden", "");
        noteToggle.textContent = "+ Add a note";
        noteToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 7. Signature Move: Interactive "Peek Inside" Guide Spread Reader
  const guideModal = document.getElementById("guideModal");
  const guideModalTitle = document.getElementById("guideModalTitle");
  const guideModalClose = document.getElementById("guideModalClose");
  const spreadLabel = document.getElementById("spreadLabel");
  const spreadHeading = document.getElementById("spreadHeading");
  const spreadText = document.getElementById("spreadText");
  const spreadBullets = document.getElementById("spreadBullets");
  const spreadDots = document.getElementById("spreadDots");
  const spreadPrev = document.getElementById("spreadPrev");
  const spreadNext = document.getElementById("spreadNext");

  let activeGuidePages = [];
  let activePageIdx = 0;
  let lastTrigger = null;

  function renderSpread() {
    const page = activeGuidePages[activePageIdx];
    if (!page) return;
    spreadLabel.textContent = page.label;
    spreadHeading.textContent = page.heading;
    spreadText.textContent = page.body;
    spreadBullets.innerHTML = "";
    (page.bullets || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      spreadBullets.appendChild(li);
    });

    spreadDots.innerHTML = "";
    activeGuidePages.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "spread-dot" + (i === activePageIdx ? " is-active" : "");
      dot.setAttribute("aria-label", `View sample page ${i + 1}`);
      dot.addEventListener("click", () => {
        activePageIdx = i;
        renderSpread();
      });
      spreadDots.appendChild(dot);
    });

    spreadPrev.disabled = activePageIdx === 0;
    spreadNext.textContent = activePageIdx === activeGuidePages.length - 1 ? "Done" : "Next page";
  }

  function openGuideModal(kind, triggerEl) {
    const data = kind === "local" ? cfg.localGuide : cfg.buyerGuide;
    if (!data || !guideModal) return;
    lastTrigger = triggerEl || null;
    activeGuidePages = data.pages || [];
    activePageIdx = 0;
    guideModalTitle.textContent = data.title;
    renderSpread();
    guideModal.removeAttribute("hidden");
    requestAnimationFrame(() => guideModal.classList.add("is-open"));
    guideModalClose.focus();
  }

  function closeGuideModal() {
    if (!guideModal) return;
    guideModal.classList.remove("is-open");
    setTimeout(() => {
      guideModal.setAttribute("hidden", "");
      if (lastTrigger) lastTrigger.focus();
    }, 180);
  }

  document.querySelectorAll("[data-open-guide]").forEach((btn) => {
    btn.addEventListener("click", () => openGuideModal(btn.getAttribute("data-open-guide"), btn));
  });

  if (guideModalClose) guideModalClose.addEventListener("click", closeGuideModal);
  if (spreadPrev) {
    spreadPrev.addEventListener("click", () => {
      if (activePageIdx > 0) {
        activePageIdx -= 1;
        renderSpread();
      }
    });
  }
  if (spreadNext) {
    spreadNext.addEventListener("click", () => {
      if (activePageIdx < activeGuidePages.length - 1) {
        activePageIdx += 1;
        renderSpread();
      } else {
        closeGuideModal();
      }
    });
  }
  if (guideModal) {
    guideModal.addEventListener("click", (e) => {
      if (e.target === guideModal) closeGuideModal();
    });
  }

  // 8. Privacy Notice Modal
  const privacyModal = document.getElementById("privacyModal");
  const privacyClose = document.getElementById("privacyModalClose");
  const privacyDone = document.getElementById("privacyDone");
  let lastPrivacyTrigger = null;

  function openPrivacy(triggerEl) {
    if (!privacyModal) return;
    lastPrivacyTrigger = triggerEl || null;
    privacyModal.removeAttribute("hidden");
    requestAnimationFrame(() => privacyModal.classList.add("is-open"));
    privacyClose.focus();
  }

  function closePrivacy() {
    if (!privacyModal) return;
    privacyModal.classList.remove("is-open");
    setTimeout(() => {
      privacyModal.setAttribute("hidden", "");
      if (lastPrivacyTrigger) lastPrivacyTrigger.focus();
    }, 180);
  }

  document.querySelectorAll("[data-open-privacy]").forEach((btn) => {
    btn.addEventListener("click", () => openPrivacy(btn));
  });
  if (privacyClose) privacyClose.addEventListener("click", closePrivacy);
  if (privacyDone) privacyDone.addEventListener("click", closePrivacy);
  if (privacyModal) {
    privacyModal.addEventListener("click", (e) => {
      if (e.target === privacyModal) closePrivacy();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (guideModal && !guideModal.hasAttribute("hidden")) closeGuideModal();
      if (privacyModal && !privacyModal.hasAttribute("hidden")) closePrivacy();
    }
  });

  // 9. PDF Lead Magnet Forms (Server-side Resend + Lead Storage + Auto Download)
  const EMAIL_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

  function setFeedback(feedbackEl, { isError = false, heading = "", message = "", downloadUrl = "", downloadFilename = "" }) {
    if (!feedbackEl) return;
    feedbackEl.innerHTML = "";
    feedbackEl.classList.remove("is-error", "is-visible");
    if (isError) feedbackEl.classList.add("is-error");

    if (heading) {
      const h = document.createElement("span");
      h.className = "form-feedback__heading";
      h.textContent = heading;
      feedbackEl.appendChild(h);
    }

    if (message) {
      const b = document.createElement("span");
      b.className = "form-feedback__body";
      b.textContent = message;
      feedbackEl.appendChild(b);
    }

    if (downloadUrl) {
      const a = document.createElement("a");
      a.className = "btn btn--primary form-feedback__download-btn";
      a.href = downloadUrl;
      if (downloadFilename) a.setAttribute("download", downloadFilename);
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Download Your Free Guide (PDF)";
      feedbackEl.appendChild(a);
    }

    feedbackEl.classList.add("is-visible");
  }

  document.querySelectorAll("[data-lead-magnet-form]").forEach((form) => {
    const submitBtn = form.querySelector('button[type="submit"]');
    const feedback = form.querySelector(".form-feedback");
    const defaultBtnText = submitBtn ? submitBtn.textContent.trim() : "Send me the guide";
    let isSubmitting = false;
    let startedAt = Date.now();

    function setLoadingState(loading, customLabel) {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.classList.toggle("is-loading", loading);
      submitBtn.setAttribute("aria-busy", String(loading));
      if (loading) {
        submitBtn.innerHTML = '<span class="btn__spinner" aria-hidden="true"></span>Preparing your guide...';
      } else {
        submitBtn.textContent = customLabel || defaultBtnText;
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const emailInput = form.querySelector("[name='email']");
      const nameInput = form.querySelector("[name='firstName']");
      const updatesInput = form.querySelector("[name='updates']");
      const honeypotInput = form.querySelector("[name='website']");

      const firstName = nameInput ? nameInput.value.trim() : "";
      if (!firstName) {
        setFeedback(feedback, {
          isError: true,
          message: "Please enter your name."
        });
        if (nameInput) nameInput.focus();
        return;
      }

      const email = emailInput ? emailInput.value.trim() : "";
      if (!email || !EMAIL_PATTERN.test(email)) {
        setFeedback(feedback, {
          isError: true,
          message: "Please enter a valid email address."
        });
        if (emailInput) emailInput.focus();
        return;
      }

      isSubmitting = true;
      setLoadingState(true);
      setFeedback(feedback, {
        isError: false,
        message: "Preparing your guide..."
      });

      const payload = {
        email,
        firstName,
        marketingOptIn: Boolean(updatesInput && updatesInput.checked),
        leadMagnetId: form.getAttribute("data-lead-magnet-form") || "buyer-guide",
        website: honeypotInput ? honeypotInput.value : "",
        startedAt
      };

      try {
        const response = await window.fetch("/api/lead-magnet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }

        if (!response.ok || !data || !data.ok) {
          const msg =
            (data && data.message) ||
            "We couldn't send your guide right now. Please try again.";
          setFeedback(feedback, { isError: true, message: msg });
          setLoadingState(false, data && data.retryable ? "Retry sending guide" : defaultBtnText);
          isSubmitting = false;
          return;
        }

        setFeedback(feedback, {
          isError: false,
          heading: data.heading || "Your guide is ready!",
          message:
            data.message ||
            "We've sent a copy with the download link to your email. You can also download it right now below.",
          downloadUrl: data.downloadUrl,
          downloadFilename: data.downloadFilename
        });

        form.reset();
        startedAt = Date.now();
        setLoadingState(false, defaultBtnText);
      } catch {
        setFeedback(feedback, {
          isError: true,
          message: "We couldn't send your guide right now. Please try again."
        });
        setLoadingState(false, defaultBtnText);
      } finally {
        isSubmitting = false;
      }
    });
  });

  // 10. Non-PDF Demo Forms (Home Worth)
  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const feedback = form.querySelector(".form-feedback");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const firstName = (form.querySelector("[name='firstName']") || {}).value || "there";
      const realtorFirstName = (cfg.realtor && cfg.realtor.firstName) || "Claire";

      if (feedback) {
        feedback.textContent = `Thank you, ${firstName}! ${realtorFirstName} received your home details and will reply personally with your local market analysis.`;
        feedback.classList.add("is-visible");
      }

      form.reset();
    });
  });
})();
