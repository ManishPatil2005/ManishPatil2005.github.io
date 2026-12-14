/* =========================================================
   FUNCTIONAL WINDOWS 95/XP DESKTOP & FILE EXPLORER
   ========================================================= */

(function initWindowsExplorer() {
  const explorer = document.getElementById("win-explorer");
  const contentEl = document.getElementById("win-exp-content");
  const titleEl = document.getElementById("win-explorer-title");
  const addrEl = document.getElementById("win-address-input");
  const statusEl = document.getElementById("win-exp-status");
  const backBtn = document.getElementById("win-exp-back");
  const upBtn = document.getElementById("win-exp-up");

  if (!explorer || !contentEl) return;

  const historyStack = ["root"];
  let historyIdx = 0;

  const pathLabels = {
    root: "C:\\ManishPatil",
    details: "C:\\ManishPatil\\My Details",
    journey: "C:\\ManishPatil\\Journey",
    events: "C:\\ManishPatil\\Events Attended",
    experience: "C:\\ManishPatil\\Experience",
    projects: "C:\\ManishPatil\\Projects",
    skills: "C:\\ManishPatil\\Skills & Certs"
  };

  function renderExplorerView(path) {
    const data = window.PORTFOLIO_DATA;
    explorer.classList.remove("minimized");

    // Highlight active tree node
    document.querySelectorAll(".tree-node").forEach((n) => {
      n.classList.toggle("active", n.dataset.explorerPath === path);
    });

    if (path.startsWith("project:")) {
      const id = path.split(":")[1];
      const p = data.projects.find((x) => x.id === id);
      if (!p) return;
      titleEl.textContent = `Exploring — C:\\ManishPatil\\Projects\\${p.id}`;
      addrEl.value = `C:\\ManishPatil\\Projects\\${p.id}`;
      statusEl.textContent = `${p.status} · ${p.stack.length} technologies`;
      contentEl.innerHTML = `
        <div class="win-doc-view">
          <h3>${p.title}</h3>
          <div class="win-split-row">
            <button type="button" class="win-thumb-btn" data-win-lightbox="${p.image}" data-lightbox-title="${p.title}" data-lightbox-caption="${p.metrics}">
              <img src="${p.image}" alt="${p.title}" />
              <span>🔍 Zoom Preview</span>
            </button>
            <div>
              <p class="win-doc-meta"><strong>Status:</strong> ${p.status} &nbsp;|&nbsp; <strong>Categories:</strong> ${p.categories.join(", ")}</p>
              <div class="win-doc-box"><strong>Problem Statement:</strong><br/>${p.problem}</div>
              <div class="win-doc-box"><strong>Metrics:</strong><br/>${p.metrics}</div>
            </div>
          </div>
          <div class="win-doc-box"><strong>System Architecture:</strong><pre class="win-arch-pre">${p.architecture}</pre></div>
          <div class="win-doc-box"><strong>Security Considerations:</strong><br/>${p.security}</div>
          <div class="win-doc-box"><strong>Key Achievements:</strong>
            <ul>${p.achievements.map((a) => `<li>${a}</li>`).join("")}</ul>
          </div>
          <div class="win-doc-box"><strong>Lessons Learned:</strong><br/>${p.lessons}</div>
          <div class="win-doc-actions">
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="win-btn-3d">Open on GitHub ↗</a>
            <a href="${p.liveDemo}" target="_blank" rel="noopener noreferrer" class="win-btn-3d">Live Link ↗</a>
            <button type="button" class="win-btn-3d" data-explorer-path="projects">← Back to Projects</button>
          </div>
        </div>
      `;
      bindExplorerLinks();
      return;
    }

    titleEl.textContent = `Exploring — ${pathLabels[path] || pathLabels.root}`;
    addrEl.value = pathLabels[path] || pathLabels.root;

    if (path === "root") {
      statusEl.textContent = "6 object(s) · Double-click or click any folder to open";
      contentEl.innerHTML = `
        <div class="win-folder-grid">
          <button type="button" class="win-folder-item" data-explorer-path="details">
            <div class="win-icon win-icon-user"></div>
            <span>My Details</span>
          </button>
          <button type="button" class="win-folder-item" data-explorer-path="journey">
            <div class="win-icon win-icon-folder"></div>
            <span>Journey</span>
          </button>
          <button type="button" class="win-folder-item" data-explorer-path="experience">
            <div class="win-icon win-icon-folder"></div>
            <span>Internships &amp; Exp</span>
          </button>
          <button type="button" class="win-folder-item" data-explorer-path="events">
            <div class="win-icon win-icon-folder"></div>
            <span>Events Attended</span>
          </button>
          <button type="button" class="win-folder-item" data-explorer-path="projects">
            <div class="win-icon win-icon-folder"></div>
            <span>Projects (9)</span>
          </button>
          <button type="button" class="win-folder-item" data-explorer-path="skills">
            <div class="win-icon win-icon-shield"></div>
            <span>Skills &amp; Certs</span>
          </button>
          <a href="assets/Manish_Patil_Resume.pdf" target="_blank" rel="noopener noreferrer" class="win-folder-item">
            <div class="win-icon win-icon-doc"></div>
            <span>Manish_Patil_Resume.pdf</span>
          </a>
        </div>
      `;
    } else if (path === "details") {
      statusEl.textContent = "Candidate Profile · Manish Patil";
      contentEl.innerHTML = `
        <div class="win-doc-view">
          <h3>Manish Patil — Personal &amp; Professional Details</h3>
          <div class="win-doc-box">
            <p><strong>Full Name:</strong> ${data.profile.name}</p>
            <p><strong>Education:</strong> MGM University, JNEC College — B.Tech in Computer Science &amp; Engineering (Honors with Research, Expected 2027)</p>
            <p><strong>Location:</strong> ${data.profile.location}</p>
            <p><strong>Phone:</strong> <a href="tel:+919503144155">${data.profile.phone}</a></p>
            <p><strong>Email:</strong> <a href="mailto:${data.profile.email}">${data.profile.email}</a></p>
            <p><strong>GitHub:</strong> <a href="https://github.com/${data.profile.github}" target="_blank" rel="noopener noreferrer">github.com/${data.profile.github}</a></p>
            <p><strong>LinkedIn:</strong> <a href="${data.profile.linkedin}" target="_blank" rel="noopener noreferrer">linkedin.com/in/manish-patil-b73b74283</a></p>
          </div>
          <div class="win-doc-box">
            <strong>Core Roles:</strong><br/>
            Developer · Cybersecurity Researcher · Cloud &amp; DevSecOps Engineer · AI Systems Builder · Technical Leader
          </div>
          <div class="win-doc-box">
            <strong>Martial Arts &amp; Discipline:</strong><br/>
            Shotokan Karate (WKF) Black Belt Dan-1 Instructor · National Championship Gold (2016) &amp; International Akshay Kumar Champ Bronze (2014).
          </div>
          <div class="win-doc-actions">
            <a href="assets/Manish_Patil_Resume.pdf" target="_blank" rel="noopener noreferrer" class="win-btn-3d">View Resume.pdf</a>
            <button type="button" class="win-btn-3d" data-explorer-path="projects">View Projects →</button>
          </div>
        </div>
      `;
    } else if (path === "journey") {
      statusEl.textContent = `${data.aboutTimeline.length} journey milestone(s)`;
      contentEl.innerHTML = `
        <div class="win-doc-view">
          <h3>Academic &amp; Career Journey</h3>
          ${data.aboutTimeline
            .map(
              (j) => `
              <div class="win-doc-box">
                <strong>${j.year} — ${j.title}</strong> (${j.org})<br/>
                <span>${j.desc}</span>
              </div>`
            )
            .join("")}
        </div>
      `;
    } else if (path === "experience") {
      statusEl.textContent = `${data.experience.length} completed internship(s) &amp; leadership role(s)`;
      contentEl.innerHTML = `
        <div class="win-doc-view">
          <h3>Completed Internships &amp; Leadership Experience</h3>
          ${data.experience
            .map(
              (e) => `
              <div class="win-doc-box">
                <strong>${e.period} — ${e.role}</strong> (${e.org})<br/>
                <span>${e.desc}</span>
              </div>`
            )
            .join("")}
          <h3 style="margin-top:14px">Verified Internship &amp; Competition Certificates</h3>
          <div class="win-cert-row">
            ${(data.certificates || [])
              .map(
                (c) => `
                <button type="button" class="win-cert-thumb" data-win-lightbox="${c.image}" data-lightbox-title="${c.title}" data-lightbox-caption="${c.date}">
                  <img src="${c.image}" alt="${c.title}" />
                  <span>${c.title}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (path === "events") {
      const evs = data.conductedEvents || [];
      statusEl.textContent = `${evs.length} event(s) conducted &amp; attended`;
      contentEl.innerHTML = `
        <div class="win-doc-view">
          <h3>Events Conducted, Conferences &amp; Field Highlights</h3>
          ${evs
            .map(
              (ev) => `
              <div class="win-doc-box win-split-row">
                <button type="button" class="win-thumb-btn win-thumb-sm" data-win-lightbox="${ev.image}" data-lightbox-title="${ev.title}" data-lightbox-caption="${ev.org} — ${ev.summary}">
                  <img src="${ev.image}" alt="${ev.title}" />
                  <span>🔍 Photo</span>
                </button>
                <div>
                  <strong>[${ev.badge}] ${ev.title}</strong> (${ev.date})<br/>
                  <div style="color:#000080;font-size:0.78rem;margin:2px 0">${ev.org}</div>
                  <span>${ev.summary}</span>
                  <div class="win-hl-row">${ev.highlights.map((h) => `<span>★ ${h}</span>`).join("")}</div>
                </div>
              </div>`
            )
            .join("")}
        </div>
      `;
    } else if (path === "projects") {
      statusEl.textContent = `${data.projects.length} project(s) — Click any project to inspect`;
      contentEl.innerHTML = `
        <div class="win-proj-gallery">
          ${data.projects
            .map(
              (p) => `
              <div class="win-doc-box win-split-row">
                <button type="button" class="win-thumb-btn win-thumb-sm" data-explorer-path="project:${p.id}">
                  <img src="${p.image}" alt="${p.title}" />
                </button>
                <div>
                  <strong>${p.title}</strong>
                  <div style="color:#000080;font-size:0.76rem;margin:2px 0">${p.status} · ${p.categories.join(" · ")}</div>
                  <div style="font-size:0.8rem;margin-bottom:6px">${p.problem}</div>
                  <div class="win-doc-actions">
                    <button type="button" class="win-btn-3d" data-explorer-path="project:${p.id}">Details &amp; Arch</button>
                    <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="win-btn-3d">GitHub ↗</a>
                    <a href="${p.liveDemo}" target="_blank" rel="noopener noreferrer" class="win-btn-3d">Live ↗</a>
                  </div>
                </div>
              </div>`
            )
            .join("")}
        </div>
      `;
    } else if (path === "skills") {
      statusEl.textContent = `${data.skills.length} skill domains &amp; certifications`;
      contentEl.innerHTML = `
        <div class="win-doc-view">
          <h3>Technical Skills &amp; Certifications</h3>
          ${data.skills
            .map(
              (cat) => `
              <div class="win-doc-box">
                <strong>${cat.category}:</strong><br/>
                ${cat.items.map((i) => `${i.name} (${i.level}%)`).join(" · ")}
              </div>`
            )
            .join("")}
          <div class="win-doc-box">
            <strong>Certifications:</strong><br/>
            Cisco Introduction to Cybersecurity · IEEE 2-Day Hands-on Workshop (Cyber Security, Digital Forensics &amp; VAPT)
          </div>
        </div>
      `;
    }

    bindExplorerLinks();
  }

  function navigateTo(path) {
    if (historyStack[historyIdx] !== path) {
      historyStack.splice(historyIdx + 1);
      historyStack.push(path);
      historyIdx = historyStack.length - 1;
    }
    renderExplorerView(path);
  }

  function bindExplorerLinks() {
    document.querySelectorAll("[data-explorer-path]").forEach((el) => {
      if (el.dataset.boundExplorer) return;
      el.dataset.boundExplorer = "1";
      el.addEventListener("click", () => {
        const target = el.dataset.explorerPath;
        const startMenu = document.getElementById("win-start-menu");
        if (startMenu) startMenu.hidden = true;
        navigateTo(target);
      });
    });

    document.querySelectorAll("[data-win-lightbox]").forEach((el) => {
      if (el.dataset.boundWinLb) return;
      el.dataset.boundWinLb = "1";
      el.addEventListener("click", () => {
        window.openLightbox?.(el.dataset.winLightbox, el.dataset.lightboxTitle, el.dataset.lightboxCaption);
      });
    });
  }

  bindExplorerLinks();
  renderExplorerView("root");

  backBtn?.addEventListener("click", () => {
    if (historyIdx > 0) {
      historyIdx--;
      renderExplorerView(historyStack[historyIdx]);
    }
  });

  upBtn?.addEventListener("click", () => {
    const cur = historyStack[historyIdx];
    if (cur.startsWith("project:")) navigateTo("projects");
    else if (cur !== "root") navigateTo("root");
  });

  document.getElementById("win-exp-min")?.addEventListener("click", () => {
    explorer.classList.toggle("minimized");
  });

  document.getElementById("win-exp-max")?.addEventListener("click", () => {
    explorer.classList.toggle("maximized");
  });

  document.getElementById("win-exp-close")?.addEventListener("click", () => {
    explorer.classList.add("minimized");
  });

  document.getElementById("win-task-explorer")?.addEventListener("click", () => {
    explorer.classList.toggle("minimized");
  });

  document.getElementById("win-shortcut-pac")?.addEventListener("click", () => {
    window.openModal?.("arcade-modal");
  });

  document.getElementById("win-view-fullpage")?.addEventListener("click", () => {
    document.body.classList.toggle("win-show-fullpage");
  });
})();
