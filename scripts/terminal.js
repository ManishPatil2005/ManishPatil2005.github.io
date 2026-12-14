/* =========================================================
   BOOT SEQUENCE, MODAL SHELL & CODE-ONLY LINUX WORKSPACE
   Supports /help and slash-prefixed or standard commands
   ========================================================= */

(function initTerminalAndBoot() {
  const bootScreen = document.getElementById("boot-screen");
  const bootLog = document.getElementById("boot-log");
  const bootProgress = document.getElementById("boot-progress");
  const skipBootBtn = document.getElementById("skip-boot");

  const bootLines = [
    "[BIOS] AEGIS-BIOS v4.2 initialized... OK",
    "[KERNEL] Loading Linux eBPF LSM CO-RE hooks... OK",
    "[WIN32] Mounting Retro Windows 95/XP Explorer... OK",
    "[AUTH] Verified Identity: Manish Patil (B.Tech CSE '27)",
    "[READY] Launching Multi-OS Portfolio Workspace..."
  ];

  let bootTimer = null;

  window.runBootSequence = function () {
    if (!bootScreen || !bootLog || !bootProgress) return;
    bootScreen.classList.remove("hidden");
    bootLog.innerHTML = "";
    bootProgress.style.width = "0%";
    let idx = 0;

    clearInterval(bootTimer);
    bootTimer = setInterval(() => {
      if (idx < bootLines.length) {
        const line = document.createElement("div");
        line.textContent = bootLines[idx];
        bootLog.appendChild(line);
        bootProgress.style.width = `${Math.round(((idx + 1) / bootLines.length) * 100)}%`;
        idx++;
      } else {
        clearInterval(bootTimer);
        setTimeout(() => bootScreen.classList.add("hidden"), 250);
      }
    }, 170);
  };

  function dismissBoot() {
    clearInterval(bootTimer);
    if (bootScreen) bootScreen.classList.add("hidden");
  }

  if (skipBootBtn) skipBootBtn.addEventListener("click", dismissBoot);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bootScreen && !bootScreen.classList.contains("hidden")) {
      dismissBoot();
    }
  });

  // Land directly on the Liquid Glass UI without blocking boot noise
  if (bootScreen) {
    bootScreen.classList.add("hidden");
  }

  function executeShellCommand(raw, outputEl) {
    const data = window.PORTFOLIO_DATA;
    const parts = raw.trim().split(/\s+/);
    // Support both '/help' and 'help'
    const cmd = (parts[0] || "").replace(/^\//, "").toLowerCase();
    const arg = (parts.slice(1).join(" ") || "").toLowerCase();

    if (cmd === "clear") {
      outputEl.textContent = "";
      return;
    }

    if (cmd === "theme") {
      const valid = ["mac", "windows", "linux", "nexus"];
      if (valid.includes(arg)) {
        const target = arg === "nexus" ? "mac" : arg;
        window.setPortfolioTheme(target);
        outputEl.textContent += `Switched theme to '${target}'.\n`;
      } else {
        outputEl.textContent += "Usage: /theme mac | windows | linux\n";
      }
      return;
    }

    if (cmd === "resume") {
      window.open("assets/Manish_Patil_Resume.pdf", "_blank", "noopener");
      outputEl.textContent += "Opening Manish_Patil_Resume.pdf...\n";
      return;
    }

    if (cmd === "view") {
      const target =
        data.projects.find((item) => item.id.toLowerCase().includes(arg) || item.title.toLowerCase().includes(arg)) ||
        (data.conductedEvents || []).find((ev) => ev.id.toLowerCase().includes(arg) || ev.title.toLowerCase().includes(arg));
      if (target && target.image) {
        window.openLightbox?.(target.image, target.title, target.metrics || target.summary || "");
        outputEl.textContent += `Opening visual preview for '${target.title}'...\n`;
      } else {
        outputEl.textContent += `Visual '${arg}' not found. Try '/view aegiskernel' or '/view swayambhu'.\n`;
      }
      return;
    }

    if (cmd === "cat" || cmd === "open") {
      const p = data.projects.find(
        (item) => item.id.toLowerCase().includes(arg) || item.title.toLowerCase().includes(arg)
      );
      if (p) {
        outputEl.textContent +=
          `\n=== ${p.title} ===\n` +
          `Status   : ${p.status}\n` +
          `Stack    : ${p.stack.join(", ")}\n` +
          `Problem  : ${p.problem}\n` +
          `Security : ${p.security}\n` +
          `Metrics  : ${p.metrics}\n` +
          `GitHub   : ${p.github}\n` +
          `Architecture:\n${p.architecture}\n\n`;
      } else {
        outputEl.textContent += `Project '${arg}' not found. Run '/projects' to list IDs.\n`;
      }
      return;
    }

    const staticResponses = {
      help: () =>
        [
          "Available Commands (slash or plain):",
          "  /whoami | /details  - Personal details, education & credentials",
          "  /journey            - Engineering, internship & leadership timeline",
          "  /events             - Events conducted, conferences & highlights",
          "  /projects           - List all 9 flagship projects",
          "  /cat <project-id>   - Inspect full architecture & security (e.g. /cat aegiskernel)",
          "  /view <id>          - Open live project or event photo preview (e.g. /view swayambhu)",
          "  /skills             - Programming, Cybersecurity, Cloud, AI & Management",
          "  /experience         - Completed internships & leadership roles",
          "  /github             - @ManishPatil2005 repositories & links",
          "  /nmap               - Simulated security posture scan",
          "  /ebpf-status        - Kernel telemetry & AegisKernel status",
          "  /resume             - View Manish_Patil_Resume.pdf",
          "  /contact            - Phone, Email, LinkedIn, GitHub",
          "  /theme <name>       - Switch theme: mac | windows | linux",
          "  /clear              - Clear terminal"
        ].join("\n"),
      whoami: () =>
        `Name      : ${data.profile.name}\n` +
        `Education : MGM University, JNEC College — B.Tech in Computer Science & Engineering (Honors with Research, Expected 2027)\n` +
        `Location  : ${data.profile.location}\n` +
        `Phone     : ${data.profile.phone}\n` +
        `Email     : ${data.profile.email}\n` +
        `GitHub    : https://github.com/${data.profile.github}\n` +
        `LinkedIn  : ${data.profile.linkedin}\n` +
        `Martial   : Shotokan Karate (WKF) Black Belt Dan-1 Instructor`,
      details: () => staticResponses.whoami(),
      journey: () =>
        data.aboutTimeline.map((j) => `[${j.year}] ${j.title} (${j.org})\n  -> ${j.desc}`).join("\n"),
      events: () =>
        (data.conductedEvents || [])
          .map((ev) => `[${ev.badge}] id=${ev.id} | ${ev.title} (${ev.date})\n  -> ${ev.summary}`)
          .join("\n") + "\n\nTip: Run '/view swayambhu' or '/view tedx' to open event photos.",
      projects: () =>
        data.projects
          .map((p, i) => `  [${i + 1}] id=${p.id} | ${p.title}\n      ${p.metrics}\n      ${p.github}`)
          .join("\n") + "\n\nTip: Run '/cat aegiskernel' or '/cat cloudsec-rag' to inspect full architecture.",
      skills: () =>
        data.skills
          .map((cat) => `[${cat.category}]\n  ` + cat.items.map((s) => `${s.name} (${s.level}%)`).join(", "))
          .join("\n"),
      experience: () =>
        data.experience.map((e) => `[${e.period}] ${e.role} @ ${e.org}\n  -> ${e.desc}`).join("\n"),
      github: () =>
        `GitHub Profile : https://github.com/${data.profile.github}\n` +
        `Repositories   :\n` +
        data.projects.map((p) => `  - ${p.github}`).join("\n"),
      nmap: () =>
        "Starting Nmap 7.95 ( https://manishpatil.dev )\n" +
        "22/tcp   open  ssh-ed25519    Hardened key-only auth\n" +
        "443/tcp  open  https-tls1.3   Zero-trust CloudSec-RAG\n" +
        "9090/tcp open  ebpf-telemetry AegisKernel CO-RE active\n" +
        "0 vulnerabilities found. Posture: HARDENED.",
      "ebpf-status": () =>
        "[OK] eBPF LSM CO-RE hooks attached (execve, connect, ptrace)\n" +
        "[OK] Z3 SMT policy verifier: 0 conflicts\n" +
        "[OK] RFC 6962 HMAC-SHA256 audit log verified",
      contact: () =>
        `Email   : ${data.profile.email}\n` +
        `Phone   : ${data.profile.phone}\n` +
        `GitHub  : https://github.com/${data.profile.github}\n` +
        `LinkedIn: ${data.profile.linkedin}`
    };

    if (staticResponses[cmd]) {
      outputEl.textContent += staticResponses[cmd]() + "\n";
    } else {
      outputEl.textContent += `bash: ${parts[0]}: command not found. Type '/help'.\n`;
    }
  }

  function wireTerminal(outputId, formId, inputId, welcomeText) {
    const out = document.getElementById(outputId);
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    if (!out || !form || !input) return;

    const history = [];
    let hIdx = -1;
    const allCmds = [
      "/help", "/whoami", "/details", "/journey", "/events", "/projects",
      "/cat", "/skills", "/experience", "/github", "/nmap", "/ebpf-status",
      "/resume", "/contact", "/theme", "/clear"
    ];

    out.textContent = welcomeText;

    function runCmd(raw) {
      if (!raw.trim()) return;
      out.textContent += `manish@aegis-sec:~$ ${raw}\n`;
      history.push(raw);
      hIdx = history.length;
      executeShellCommand(raw, out);
      out.scrollTop = out.scrollHeight;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = input.value;
      input.value = "";
      runCmd(raw);
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (hIdx > 0) {
          hIdx--;
          input.value = history[hIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (hIdx < history.length - 1) {
          hIdx++;
          input.value = history[hIdx];
        } else {
          hIdx = history.length;
          input.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const cur = input.value.trim().toLowerCase();
        const match = allCmds.find((c) => c.startsWith(cur));
        if (match) input.value = match + " ";
      }
    });
  }

  wireTerminal(
    "terminal-output",
    "terminal-form",
    "terminal-input",
    "ManishOS 2026.12 LTS (x86_64 eBPF-hardened)\nType '/help' to list available commands.\n\n"
  );

  wireTerminal(
    "linux-output",
    "linux-form",
    "linux-input",
    "============================================================\n" +
      "  ManishOS 2026.12 LTS — Code-Only Portfolio Terminal\n" +
      "  Developer · Security Researcher · Cloud Engineer · Leader\n" +
      "============================================================\n" +
      "Type '/help' to access all commands and portfolio sections.\n\n"
  );
})();
