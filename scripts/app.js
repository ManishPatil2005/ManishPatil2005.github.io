/* =========================================================
   MAIN APPLICATION CONTROLLER — MANISH PATIL PORTFOLIO
   ========================================================= */

(function initApp() {
  const data = window.PORTFOLIO_DATA;

  // -------------------------------------------------------
  // 1. THEME SWITCHER
  // -------------------------------------------------------
  window.setPortfolioTheme = function (themeName) {
    const resolved = themeName === "nexus" ? "mac" : themeName;
    document.documentElement.setAttribute("data-theme", resolved);
    localStorage.setItem("manish_portfolio_theme", resolved);

    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeTarget === resolved);
    });

    if (typeof window.renderSkillRadar === "function") {
      setTimeout(window.renderSkillRadar, 60);
    }

    if (resolved === "linux") {
      setTimeout(() => document.getElementById("linux-input")?.focus(), 80);
    }
  };

  const savedTheme = localStorage.getItem("manish_portfolio_theme") || "mac";
  window.setPortfolioTheme(savedTheme);

  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => window.setPortfolioTheme(btn.dataset.themeTarget));
  });

  // -------------------------------------------------------
  // 2. ANIMATED TYPING EFFECT
  // -------------------------------------------------------
  const typedEl = document.getElementById("typed-role");
  if (typedEl && data.profile.roles.length) {
    let rIdx = 0;
    let cIdx = 0;
    let deleting = false;

    function typeLoop() {
      const current = data.profile.roles[rIdx];
      if (!deleting) {
        cIdx++;
        typedEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1500);
          return;
        }
        setTimeout(typeLoop, 55);
      } else {
        cIdx--;
        typedEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % data.profile.roles.length;
          setTimeout(typeLoop, 300);
          return;
        }
        setTimeout(typeLoop, 28);
      }
    }
    typeLoop();
  }

  // -------------------------------------------------------
  // 3. RENDER ABOUT TIMELINE
  // -------------------------------------------------------
  const aboutTl = document.getElementById("about-timeline");
  if (aboutTl) {
    aboutTl.innerHTML = data.aboutTimeline
      .map(
        (item) => `
        <div class="mini-tl-item">
          <span class="mini-tl-year">${item.year}</span>
          <h4>${item.title} · <span style="color:var(--accent-primary)">${item.org}</span></h4>
          <p>${item.desc}</p>
        </div>`
      )
      .join("");
  }

  // -------------------------------------------------------
  // 4. RENDER SKILLS MATRIX & RADAR
  // -------------------------------------------------------
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = data.skills
      .map(
        (cat) => `
        <div class="skill-cat-card">
          <h3>${cat.category}</h3>
          ${cat.items
            .map(
              (s) => `
              <div class="skill-bar-item">
                <div class="skill-bar-meta">
                  <span>${s.name}</span>
                  <span>${s.level}%</span>
                </div>
                <div class="skill-track">
                  <div class="skill-fill" style="width:${s.level}%"></div>
                </div>
              </div>`
            )
            .join("")}
        </div>`
      )
      .join("");
  }

  if (typeof window.renderSkillRadar === "function") {
    window.renderSkillRadar();
  }

  // -------------------------------------------------------
  // 5. RENDER PROJECTS & FILTERING
  // -------------------------------------------------------
  const projectsGrid = document.getElementById("projects-grid");
  let activeFilter = "All";

  function renderProjects(filter) {
    if (!projectsGrid) return;
    const list =
      filter === "All"
        ? data.projects
        : data.projects.filter((p) => p.categories.includes(filter));

    projectsGrid.innerHTML = list
      .map(
        (p, idx) => `
        <article class="os-window project-split-card ${idx % 2 === 1 ? "split-reverse" : ""}">
          <button type="button" class="split-media-wrap" data-lightbox="${p.image}" data-lightbox-title="${p.title}" data-lightbox-caption="${p.metrics}" aria-label="Preview ${p.title}">
            <img src="${p.image}" alt="${p.title} live preview" loading="lazy" />
            <span class="media-badge">Click to Zoom ↗</span>
          </button>
          <div class="split-content-wrap">
            <div class="proj-top-row">
              <span class="proj-cat-badge">${p.categories.join(" · ")}</span>
              <span class="proj-status">${p.status}</span>
            </div>
            <h3 class="split-title">${p.title}</h3>
            <p class="proj-problem">${p.problem}</p>
            <div class="proj-metrics-pill">${p.metrics}</div>
            <div class="proj-stack">
              ${p.stack.slice(0, 6).map((t) => `<span>${t}</span>`).join("")}
            </div>
            <div class="proj-actions" style="flex-wrap:wrap">
              <button type="button" class="btn btn-primary btn-sm" data-open-project="${p.id}">Architecture &amp; Details</button>
              <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub ↗</a>
              <a href="${p.liveDemo}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Live ↗</a>
            </div>
          </div>
        </article>`
      )
      .join("");

    document.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
    });
    bindLightboxTriggers();
  }

  renderProjects(activeFilter);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(activeFilter);
    });
  });

  function openProjectModal(projId) {
    const p = data.projects.find((item) => item.id === projId);
    if (!p) return;
    document.getElementById("modal-proj-title").textContent = p.title;
    document.getElementById("project-modal-body").innerHTML = `
      <div><strong>Status:</strong> <span class="proj-status">${p.status}</span></div>
      <div><strong>Problem Statement:</strong><p style="color:var(--text-secondary);margin-top:4px">${p.problem}</p></div>
      <div><strong>System Architecture:</strong><pre class="arch-box">${p.architecture}</pre></div>
      <div><strong>Security Considerations:</strong><p style="color:var(--text-secondary);margin-top:4px">${p.security}</p></div>
      <div><strong>Key Achievements &amp; Metrics:</strong>
        <ul style="margin-left:18px;margin-top:4px;color:var(--text-secondary)">
          ${p.achievements.map((a) => `<li>${a}</li>`).join("")}
        </ul>
      </div>
      <div><strong>Lessons Learned:</strong><p style="color:var(--text-secondary);margin-top:4px">${p.lessons}</p></div>
      <div><strong>Tech Stack:</strong> <div class="proj-stack" style="margin-top:6px">${p.stack.map((t) => `<span>${t}</span>`).join("")}</div></div>
      <div style="display:flex;gap:10px;margin-top:8px">
        <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open GitHub Repository ↗</a>
        <a href="${p.liveDemo}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Documentation / Demo ↗</a>
      </div>
    `;
    window.openModal("project-modal");
  }

  // -------------------------------------------------------
  // 6. CYBERSOC LIVE STREAM & PIPELINE STAGES
  // -------------------------------------------------------
  const socStream = document.getElementById("soc-log-stream");
  const socToggle = document.getElementById("toggle-soc-stream");
  let socPaused = false;

  const socLogs = [
    "[eBPF-LSM] hook=bprm_check_security pid=4102 comm=python3 action=ALLOW",
    "[CloudSec-RAG] Auditting AWS IAM policy (0 hallucinations, 84% token pruned)",
    "[Z3-SMT] Verified 128 VPC peering rules (10.10.0.0/16 <-> 10.20.0.0/16): SAT",
    "[SAHYOG-VASP] Traced TRON peel-chain 4 hops -> FIU-IND VASP in 38ms",
    "[Falco-Replay] Container staging probe: 0 privilege escalations detected",
    "[PhishIntel] RFC 3986 check blocked Punycode homoglyph domain (score: 96/100)",
    "[RFC-6962] Appended signed Merkle leaf #9842 (HMAC-SHA256 verified)"
  ];

  let logCursor = 0;
  function pushSocLog() {
    if (!socStream || socPaused) return;
    const now = new Date().toTimeString().slice(0, 8);
    const line = document.createElement("div");
    line.textContent = `${now} ${socLogs[logCursor % socLogs.length]}`;
    socStream.appendChild(line);
    if (socStream.children.length > 18) socStream.removeChild(socStream.firstChild);
    socStream.scrollTop = socStream.scrollHeight;
    logCursor++;
  }

  pushSocLog();
  setInterval(pushSocLog, 2200);

  if (socToggle) {
    socToggle.addEventListener("click", () => {
      socPaused = !socPaused;
      socToggle.textContent = socPaused ? "Resume" : "Pause";
    });
  }

  document.querySelectorAll(".soc-stage").forEach((stage) => {
    stage.addEventListener("click", () => {
      document.querySelectorAll(".soc-stage").forEach((s) => s.classList.remove("active"));
      stage.classList.add("active");
    });
  });

  // -------------------------------------------------------
  // 7. EXPERIENCE & ACHIEVEMENTS
  // -------------------------------------------------------
  const expEl = document.getElementById("experience-timeline");
  if (expEl) {
    expEl.innerHTML = data.experience
      .map(
        (e) => `
        <article class="os-window exp-card">
          <span class="exp-period">${e.period}</span>
          <h3>${e.role}</h3>
          <div class="exp-org">${e.org}</div>
          <p>${e.desc}</p>
        </article>`
      )
      .join("");
  }

  const achEl = document.getElementById("achievements-grid");
  if (achEl) {
    achEl.innerHTML = data.achievements
      .map(
        (a) => `
        <article class="os-window ach-card">
          <span class="ach-type">${a.type}</span>
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
        </article>`
      )
      .join("");
  }

  // Render Conducted Events & Conferences Showcase (Side-by-Side Photo + Highlights)
  const eventsEl = document.getElementById("events-showcase");
  if (eventsEl && data.conductedEvents) {
    eventsEl.innerHTML = data.conductedEvents
      .map(
        (ev, idx) => `
        <article class="os-window event-split-card ${idx % 2 === 1 ? "split-reverse" : ""}">
          <div class="event-media-col">
            <button type="button" class="split-media-wrap" data-lightbox="${ev.image}" data-lightbox-title="${ev.title}" data-lightbox-caption="${ev.org} — ${ev.summary}" aria-label="View photo for ${ev.title}">
              <img src="${ev.image}" alt="${ev.title}" loading="lazy" />
              <span class="media-badge">View Photo ↗</span>
            </button>
            ${
              ev.secondaryImage
                ? `<button type="button" class="event-thumb-btn" data-lightbox="${ev.secondaryImage}" data-lightbox-title="${ev.title} (Gallery)" data-lightbox-caption="${ev.org}">
                     <img src="${ev.secondaryImage}" alt="${ev.title} extra photo" loading="lazy" />
                     <span>+ More Photos</span>
                   </button>`
                : ""
            }
          </div>
          <div class="split-content-wrap">
            <div class="proj-top-row">
              <span class="event-role-badge">${ev.badge}</span>
              <span class="exp-period">${ev.date}</span>
            </div>
            <h3 class="split-title">${ev.title}</h3>
            <div class="exp-org">${ev.org}</div>
            <p class="proj-problem">${ev.summary}</p>
            <div class="highlight-chips">
              ${ev.highlights.map((h) => `<span class="highlight-chip">✦ ${h}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  // Render Verified Certificates Gallery
  const certEl = document.getElementById("cert-gallery");
  if (certEl && data.certificates) {
    certEl.innerHTML = data.certificates
      .map(
        (c) => `
        <article class="os-window cert-card">
          <button type="button" class="cert-img-btn" data-lightbox="${c.image}" data-lightbox-title="${c.title}" data-lightbox-caption="${c.date} — ${c.summary}">
            <img src="${c.image}" alt="${c.title}" loading="lazy" />
            <span class="media-badge">Inspect Certificate ↗</span>
          </button>
          <div class="cert-card-body">
            <span class="exp-period">${c.date}</span>
            <h4>${c.title}</h4>
            <p>${c.summary}</p>
          </div>
        </article>`
      )
      .join("");
  }

  // Lightbox Controller
  window.openLightbox = function (src, title, caption) {
    const img = document.getElementById("lightbox-img");
    const tEl = document.getElementById("lightbox-title");
    const cEl = document.getElementById("lightbox-caption");
    if (!img) return;
    img.src = src;
    img.alt = title || "Preview";
    if (tEl) tEl.textContent = title || "Image Preview";
    if (cEl) cEl.textContent = caption || "";
    window.openModal("image-modal");
  };

  function bindLightboxTriggers() {
    document.querySelectorAll("[data-lightbox]").forEach((btn) => {
      if (btn.dataset.lbBound) return;
      btn.dataset.lbBound = "1";
      btn.addEventListener("click", () => {
        window.openLightbox(btn.dataset.lightbox, btn.dataset.lightboxTitle, btn.dataset.lightboxCaption);
      });
    });
  }
  bindLightboxTriggers();

  // -------------------------------------------------------
  // 8. MODALS, WINDOWS START MENU, CLOCK & CONTACT FORM
  // -------------------------------------------------------
  window.openModal = function (id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.hidden = false;
    if (id === "terminal-modal") {
      setTimeout(() => document.getElementById("terminal-input")?.focus(), 50);
    }
    if (id === "arcade-modal" && typeof window.startPacmanArcade === "function") {
      window.startPacmanArcade();
    }
  };

  window.closeModal = function (id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.hidden = true;
  };

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => window.closeModal(el.dataset.closeModal));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["project-modal", "terminal-modal", "image-modal"].forEach(window.closeModal);
    }
  });

  document.getElementById("open-terminal-btn")?.addEventListener("click", () => window.openModal("terminal-modal"));
  document.getElementById("win-shortcut-term")?.addEventListener("click", () => window.openModal("terminal-modal"));
  document.getElementById("win-task-term")?.addEventListener("click", () => window.openModal("terminal-modal"));
  document.getElementById("replay-boot-btn")?.addEventListener("click", () => window.runBootSequence?.());

  // Windows Start Menu
  const startBtn = document.getElementById("win-start-btn");
  const startMenu = document.getElementById("win-start-menu");
  if (startBtn && startMenu) {
    startBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      startMenu.hidden = !startMenu.hidden;
    });
    document.addEventListener("click", (e) => {
      if (!startMenu.hidden && !startMenu.contains(e.target) && e.target !== startBtn) {
        startMenu.hidden = true;
      }
    });
    document.getElementById("start-open-term")?.addEventListener("click", () => {
      startMenu.hidden = true;
      window.openModal("terminal-modal");
    });
  }

  // Windows Taskbar Clock
  const clockEl = document.getElementById("win-clock");
  function updateClock() {
    if (clockEl) {
      clockEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Mobile Nav
  const mobBtn = document.getElementById("mobile-menu-btn");
  const mainNav = document.getElementById("main-nav");
  if (mobBtn && mainNav) {
    mobBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      mobBtn.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mainNav.classList.remove("open"));
    });
  }

  // Contact Form (mailto dispatch)
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("c-name").value.trim();
      const email = document.getElementById("c-email").value.trim();
      const msg = document.getElementById("c-msg").value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      window.location.href = `mailto:manishpatiljnec05@gmail.com?subject=${subject}&body=${body}`;
      if (contactStatus) {
        contactStatus.textContent = "Opening your email client to send message to manishpatiljnec05@gmail.com...";
      }
    });
  }

  // -------------------------------------------------------
  // 9. LIQUID SCROLL FLOW, ORB PARALLAX & BUOYANT REVEAL
  // -------------------------------------------------------
  const scrollFill = document.getElementById("liquid-scroll-fill");
  const orbs = document.querySelectorAll(".liquid-orb");

  window.addEventListener(
    "scroll",
    () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      if (scrollFill) scrollFill.style.width = `${pct}%`;

      orbs.forEach((orb, idx) => {
        const speed = (idx + 1) * 0.045;
        orb.style.marginTop = `${-y * speed}px`;
      });
    },
    { passive: true }
  );

  // Buoyant Water-Rise Scroll Reveal
  const revealTargets = document.querySelectorAll(
    "#main-content .os-window, #main-content .skill-cat-card, #main-content .section-header"
  );
  revealTargets.forEach((el) => el.classList.add("reveal-float"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("in-view"));
  }

  // Smooth Liquid Cursor Caustic
  const cursorGlow = document.getElementById("liquid-cursor");
  if (cursorGlow) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let curX = targetX;
    let curY = targetY;

    window.addEventListener(
      "mousemove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
      },
      { passive: true }
    );

    function animateCursor() {
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      cursorGlow.style.left = `${curX}px`;
      cursorGlow.style.top = `${curY}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }
})();
