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

  function getEventsList() {
    return [
      {
        title: "KubeCon + CloudNativeCon India 2025",
        type: "Conference",
        detail: "Explored Kubernetes runtime security, eBPF networking, and cloud-native observability."
      },
      {
        title: "AWS Summit India 2025",
        type: "Conference",
        detail: "Focused on AWS VPC zero-trust architectures, IAM least-privilege, and generative AI security."
      },
      {
        title: "API Conf Pune 2025",
        type: "Conference",
        detail: "API gateway security, schema validation, and distributed systems design."
      },
      {
        title: "NLPC-2025 (IETE Pune & COEP)",
        type: "Technical Symposium",
        detail: "Natural Language Processing & AI systems conference."
      },
      {
        title: "Smart India Hackathon 2026 (SIH26182)",
        type: "National Hackathon",
        detail: "Competed in SIH 2026 problem statement track for MHA/I4C cybercrime intelligence & attribution."
      },
      {
        title: "HackNation 2026",
        type: "Hackathon",
        detail: "Participated in HackNation 2026 building privacy-first generative UI commerce workflows."
      },
      {
        title: "IEEE 2-Day Cybersecurity, Digital Forensics & VAPT",
        type: "Hands-on Workshop",
        detail: "Intensive lab training in penetration testing, packet forensics, and vulnerability triage."
      },
      {
        title: "Swayambhu Tech Event (2025, 2026) & TEDxMGMU",
        type: "Leadership & Management",
        detail: "Head/Coordinator for Swayambhu Tech Event; Documentation & Management for TEDxMGMU."
      }
    ];
  }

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
          <p class="win-doc-meta"><strong>Status:</strong> ${p.status} &nbsp;|&nbsp; <strong>Categories:</strong> ${p.categories.join(", ")}</p>
          <div class="win-doc-box"><strong>Problem Statement:</strong><br/>${p.problem}</div>
          <div class="win-doc-box"><strong>System Architecture:</strong><pre class="win-arch-pre">${p.architecture}</pre></div>
          <div class="win-doc-box"><strong>Security Considerations:</strong><br/>${p.security}</div>
          <div class="win-doc-box"><strong>Key Achievements &amp; Metrics:</strong>
            <ul>${p.achievements.map((a) => `<li>${a}</li>`).join("")}</ul>
            <p style="margin-top:6px"><em>Metrics:</em> ${p.metrics}</p>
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
        </div>
      `;
    } else if (path === "events") {
      const evs = getEventsList();
      statusEl.textContent = `${evs.length} event(s) attended &amp; led`;
      contentEl.innerHTML = `
        <div class="win-doc-view">
          <h3>Conferences, Hackathons, Workshops &amp; Events</h3>
          ${evs
            .map(
              (ev) => `
              <div class="win-doc-box">
                <strong>[${ev.type}] ${ev.title}</strong><br/>
                <span>${ev.detail}</span>
              </div>`
            )
            .join("")}
        </div>
      `;
    } else if (path === "projects") {
      statusEl.textContent = `${data.projects.length} project(s) — Click any project to inspect`;
      contentEl.innerHTML = `
        <div class="win-folder-grid">
          ${data.projects
            .map(
              (p) => `
              <button type="button" class="win-folder-item win-proj-file" data-explorer-path="project:${p.id}">
                <div class="win-icon win-icon-exe"></div>
                <span>${p.title.split("—")[0].trim()}.exe</span>
                <small>${p.categories.join(" · ")}</small>
              </button>`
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
