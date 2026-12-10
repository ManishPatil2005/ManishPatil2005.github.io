/* =========================================================
   SKILL RADAR CHART RENDERER (HTML5 Canvas, Theme-Aware)
   ========================================================= */

window.renderSkillRadar = function () {
  const canvas = document.getElementById("skills-radar");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const { labels, values } = window.PORTFOLIO_DATA.radar;

  const styles = getComputedStyle(document.documentElement);
  const textColor = styles.getPropertyValue("--text-primary").trim() || "#f1f5f9";
  const accent = styles.getPropertyValue("--accent-primary").trim() || "#38bdf8";
  const accent2 = styles.getPropertyValue("--accent-secondary").trim() || "#10b981";
  const gridColor = styles.getPropertyValue("--border-color").trim() || "rgba(56,189,248,0.25)";

  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2 + 6;
  const radius = Math.min(w, h) * 0.34;
  const sides = labels.length;

  ctx.clearRect(0, 0, w, h);

  // Draw concentric web rings
  for (let ring = 1; ring <= 5; ring++) {
    const r = (radius / 5) * ring;
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Draw axes & labels
  ctx.font = "600 11.5px Inter, sans-serif";
  ctx.fillStyle = textColor;

  for (let i = 0; i < sides; i++) {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.strokeStyle = gridColor;
    ctx.stroke();

    const lx = cx + (radius + 26) * Math.cos(angle);
    const ly = cy + (radius + 20) * Math.sin(angle);
    ctx.textAlign = Math.cos(angle) > 0.2 ? "left" : Math.cos(angle) < -0.2 ? "right" : "center";
    ctx.textBaseline = "middle";
    ctx.fillText(labels[i], lx, ly);
  }

  // Draw data polygon
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const val = (values[i] / 100) * radius;
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    const x = cx + val * Math.cos(angle);
    const y = cy + val * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Draw vertices
  for (let i = 0; i < sides; i++) {
    const val = (values[i] / 100) * radius;
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    const x = cx + val * Math.cos(angle);
    const y = cy + val * Math.sin(angle);

    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = accent2;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
};
