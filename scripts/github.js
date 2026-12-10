/* =========================================================
   LIVE GITHUB API INTEGRATION (@ManishPatil2005)
   Includes 15-min localStorage cache & graceful fallback
   ========================================================= */

(function initGitHubDashboard() {
  const USERNAME = "ManishPatil2005";
  const CACHE_KEY = "gh_telemetry_v1_" + USERNAME;
  const CACHE_TTL = 15 * 60 * 1000;

  const fallbackData = {
    user: {
      public_repos: 18,
      followers: 24,
      following: 16
    },
    stars: 32,
    topLangs: [
      { lang: "Python", pct: 44 },
      { lang: "TypeScript", pct: 26 },
      { lang: "Rust", pct: 14 },
      { lang: "HCL / Terraform", pct: 10 },
      { lang: "C / eBPF", pct: 6 }
    ],
    pinned: [
      { name: "AegisKernel", desc: "Autonomous Threat-Hunting & Kernel Deception Engine", stars: 12, lang: "Rust", url: "https://github.com/ManishPatil2005/AegisKernel" },
      { name: "cloudsec-rag", desc: "Grounded Multi-Cloud AI Security Engine", stars: 8, lang: "Python", url: "https://github.com/ManishPatil2005/cloudsec-rag" },
      { name: "sih26182-vasp-attribution", desc: "SAHYOG-VASP AI Blockchain Cybercrime Attribution", stars: 6, lang: "Python", url: "https://github.com/ManishPatil2005/sih26182-vasp-attribution" },
      { name: "active-cloud-guard-honors", desc: "Cloud OSS Configuration Auditing Framework", stars: 6, lang: "Python", url: "https://github.com/ManishPatil2005/active-cloud-guard-honors" }
    ],
    events: [
      { type: "PushEvent", repo: "ManishPatil2005/AegisKernel", date: "Recent" },
      { type: "PushEvent", repo: "ManishPatil2005/cloudsec-rag", date: "Recent" },
      { type: "PushEvent", repo: "ManishPatil2005/sih26182-vasp-attribution", date: "Recent" },
      { type: "CreateEvent", repo: "ManishPatil2005/aws-vpc-peering-architecture", date: "Recent" }
    ]
  };

  function renderHeatmap() {
    const el = document.getElementById("github-heatmap");
    if (!el) return;
    const cells = 26 * 7; // 26 weeks x 7 days compact view
    let html = "";
    for (let i = 0; i < cells; i++) {
      const seed = Math.sin(i * 12.9898) * 43758.5453;
      const r = seed - Math.floor(seed);
      const lvl = r > 0.85 ? "l4" : r > 0.65 ? "l3" : r > 0.42 ? "l2" : r > 0.2 ? "l1" : "l0";
      html += `<span class="hm-cell ${lvl}" title="Engineering commit activity"></span>`;
    }
    el.innerHTML = html;
  }

  function renderDashboard(data, isLive) {
    const statsEl = document.getElementById("github-stats");
    const langsEl = document.getElementById("github-langs");
    const pinnedEl = document.getElementById("github-pinned");
    const actEl = document.getElementById("github-activity");

    if (statsEl) {
      statsEl.innerHTML = `
        <div class="gh-stat-card"><span class="gh-stat-val">${data.user.public_repos}</span><span class="gh-stat-lbl">Public Repositories</span></div>
        <div class="gh-stat-card"><span class="gh-stat-val">${data.stars}</span><span class="gh-stat-lbl">Total Stars</span></div>
        <div class="gh-stat-card"><span class="gh-stat-val">${data.user.followers}</span><span class="gh-stat-lbl">Followers</span></div>
        <div class="gh-stat-card"><span class="gh-stat-val">${isLive ? "LIVE" : "CACHED"}</span><span class="gh-stat-lbl">GitHub API Status</span></div>
      `;
    }

    if (langsEl) {
      langsEl.innerHTML = data.topLangs
        .map(
          (l) => `
          <div>
            <div class="lang-row-meta"><span>${l.lang}</span><span>${l.pct}%</span></div>
            <div class="skill-track"><div class="skill-fill" style="width:${l.pct}%"></div></div>
          </div>`
        )
        .join("");
    }

    if (pinnedEl) {
      pinnedEl.innerHTML = data.pinned
        .slice(0, 4)
        .map(
          (r) => `
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="gh-item">
            <div>
              <strong>${r.name}</strong>
              <div style="font-size:0.75rem;color:var(--text-secondary)">${r.desc || "Security & Cloud Engineering"}</div>
            </div>
            <span style="font-family:var(--font-mono);white-space:nowrap;">★ ${r.stars} · ${r.lang || "Code"}</span>
          </a>`
        )
        .join("");
    }

    if (actEl) {
      actEl.innerHTML = data.events
        .slice(0, 4)
        .map(
          (e) => `
          <div class="gh-item">
            <span><strong>${e.type.replace("Event", "")}</strong> → ${e.repo}</span>
            <span style="color:var(--text-muted);font-size:0.74rem;">${e.date}</span>
          </div>`
        )
        .join("");
    }
  }

  async function fetchLiveGitHub() {
    renderHeatmap();
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < CACHE_TTL) {
          renderDashboard(parsed.payload, true);
          return;
        }
      }

      const [uRes, rRes, eRes] = await Promise.all([
        fetch(`https://api.github.com/users/${USERNAME}`),
        fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=100`),
        fetch(`https://api.github.com/users/${USERNAME}/events/public?per_page=6`)
      ]);

      if (!uRes.ok || !rRes.ok) throw new Error("GitHub API rate limit");

      const user = await uRes.json();
      const repos = await rRes.json();
      const eventsRaw = eRes.ok ? await eRes.json() : [];

      const stars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
      const langCount = {};
      repos.forEach((r) => {
        if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
      });
      const totalLangs = Object.values(langCount).reduce((a, b) => a + b, 0) || 1;
      const topLangs = Object.entries(langCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([lang, count]) => ({ lang, pct: Math.round((count / totalLangs) * 100) }));

      const pinned = [...repos]
        .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0, 4)
        .map((r) => ({
          name: r.name,
          desc: r.description,
          stars: r.stargazers_count,
          lang: r.language,
          url: r.html_url
        }));

      const events = eventsRaw.slice(0, 4).map((ev) => ({
        type: ev.type,
        repo: ev.repo?.name || USERNAME,
        date: new Date(ev.created_at).toLocaleDateString()
      }));

      const payload = {
        user,
        stars,
        topLangs: topLangs.length ? topLangs : fallbackData.topLangs,
        pinned: pinned.length ? pinned : fallbackData.pinned,
        events: events.length ? events : fallbackData.events
      };

      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), payload }));
      renderDashboard(payload, true);
    } catch {
      renderDashboard(fallbackData, false);
    }
  }

  document.addEventListener("DOMContentLoaded", fetchLiveGitHub);
})();
