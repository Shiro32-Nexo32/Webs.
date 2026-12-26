(function () {
  const THEME_KEY = "shiro_theme";
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
    }
  }

  const rawTheme = localStorage.getItem(THEME_KEY);
  const savedTheme = rawTheme === "light" ? "light" : "dark";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  const config = window.SITE_CONFIG || {};
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  if (projects.length === 0) return;

  function safeUrl(value, allowRelative = false) {
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    if (allowRelative && (trimmed.startsWith("./") || trimmed.startsWith("assets/"))) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed, window.location.origin);
      return parsed.protocol === "https:" ? parsed.href : null;
    } catch {
      return null;
    }
  }

  function safeHexColor(value, fallback) {
    return typeof value === "string" && /^#[0-9a-fA-F]{3,8}$/.test(value.trim())
      ? value.trim()
      : fallback;
  }

  function makeEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  let activeIndex = 0;
  let currentRotation = 0;
  let wheelCooldown = false;

  const dialSection = document.getElementById("proyectos");
  const dialWheel = document.getElementById("dial-wheel");
  const dialStage = document.getElementById("dial-stage");
  const dialPills = document.getElementById("dial-pills");
  const dialCounter = document.getElementById("dial-counter");
  const hubIndex = document.getElementById("hub-index");
  const hubLabel = document.getElementById("hub-label");
  const hubPlatform = document.getElementById("hub-platform");

  const showcaseCard = document.getElementById("showcase-card");
  const projVersion = document.getElementById("proj-version");
  const projPlatform = document.getElementById("proj-platform");
  const projCategory = document.getElementById("proj-category");
  const projTitle = document.getElementById("proj-title");
  const projTagline = document.getElementById("proj-tagline");
  const projPitch = document.getElementById("proj-pitch");
  const projHighlights = document.getElementById("proj-highlights");
  const projStack = document.getElementById("proj-stack");
  const projDownload = document.getElementById("proj-download");
  const projDownloadMeta = document.getElementById("proj-download-meta");
  const projRepo = document.getElementById("proj-repo");
  const projLive = document.getElementById("proj-live");
  const projVisual = document.getElementById("proj-visual");

  const kofiLink = document.getElementById("kofi-link");
  const kofiTopLink = document.getElementById("kofi-top-link");
  const aboutKofiBtn = document.getElementById("about-kofi-btn");
  const kofiNote = document.getElementById("kofi-note");
  const githubProfileLink = document.getElementById("github-profile-link");
  const aboutGithubBtn = document.getElementById("about-github-btn");
  const aboutAvatar = document.getElementById("about-avatar");
  const footerGithub = document.getElementById("footer-github");
  const footerTaberna = document.getElementById("footer-taberna");

  const safeGithub = safeUrl(config.githubProfile);
  if (safeGithub) {
    if (githubProfileLink) githubProfileLink.href = safeGithub;
    if (aboutGithubBtn) aboutGithubBtn.href = safeGithub;
    if (footerGithub) footerGithub.href = safeGithub;
  }
  const safeAvatar = safeUrl(config.avatarUrl);
  if (safeAvatar && aboutAvatar) {
    aboutAvatar.src = safeAvatar;
  }
  const safeTaberna = safeUrl(config.tabernaUrl, true);
  if (safeTaberna && footerTaberna) {
    footerTaberna.href = safeTaberna;
  }
  const safeKofi = safeUrl(config.kofiUrl);
  if (safeKofi) {
    if (kofiLink) kofiLink.href = safeKofi;
    if (kofiTopLink) kofiTopLink.href = safeKofi;
    if (aboutKofiBtn) aboutKofiBtn.href = safeKofi;
  }
  if (config.kofiConfigured === false && kofiNote) {
    kofiNote.hidden = false;
  }

  const stepDeg = 360 / projects.length;
  const radiusPx = window.innerWidth <= 900 ? 105 : 122;

  const nodes = [];
  const pills = [];

  projects.forEach((project, idx) => {
    const angleDeg = idx * stepDeg;
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const x = Math.cos(rad) * radiusPx;
    const y = Math.sin(rad) * radiusPx;

    const node = document.createElement("button");
    node.type = "button";
    node.className = "dial-node";
    node.textContent = String(idx + 1).padStart(2, "0");
    node.title = project.shortName;
    node.setAttribute("aria-label", `Seleccionar ${project.shortName}`);
    node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    node.addEventListener("click", () => selectProject(idx));
    dialWheel.appendChild(node);
    nodes.push(node);

    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "dial-pill";
    pill.role = "tab";
    pill.textContent = project.shortName;
    pill.addEventListener("click", () => selectProject(idx));
    dialPills.appendChild(pill);
    pills.push(pill);
  });

  function renderVisual(project) {
    projVisual.replaceChildren();
    if (project.media && project.media.type === "image") {
      const imgSrc = safeUrl(project.media.src, true);
      if (!imgSrc) return;
      const img = document.createElement("img");
      img.src = imgSrc;
      img.alt = project.media.alt || project.shortName || "";
      img.loading = "lazy";
      projVisual.appendChild(img);
      return;
    }

    if (project.media && project.media.type === "web-preview") {
      const web = makeEl("div", "web-mock");
      const bar = makeEl("div", "web-mock-bar");
      bar.append(
        makeEl("span", "", project.media.badge || ""),
        makeEl("span", "", "GitHub Pages")
      );
      const body = makeEl("div", "web-mock-body");
      body.append(
        makeEl("strong", "", project.media.title || project.shortName || ""),
        makeEl("p", "", project.media.subtitle || "")
      );
      web.append(bar, body, makeEl("span", "web-mock-url", project.media.urlLabel || ""));
      projVisual.appendChild(web);
      return;
    }

    const mock = document.createElement("div");
    mock.className = "sd-mock";
    mock.innerHTML = `
      <div class="sd-grid">
        <div class="sd-nav">
          <span class="sd-badge">Navegacion · 75 %</span>
          <div>
            <strong>Google Maps</strong>
            <small>Ruta directa o proximo giro en tiempo real</small>
          </div>
          <div class="sd-controls">
            <span>Abrir Maps</span>
            <span>Ir a casa</span>
          </div>
        </div>
        <div class="sd-music">
          <span class="sd-badge">Spotify · 25 %</span>
          <div>
            <strong>En reproduccion</strong>
            <small>MediaSession</small>
          </div>
          <div class="sd-controls">
            <span>&lt;&lt;</span>
            <span>||</span>
            <span>&gt;&gt;</span>
          </div>
        </div>
      </div>
      <div class="sd-dock">
        <span>21:40</span>
        <span class="sd-mic">Voz (es-ES)</span>
        <span>Modo Descanso · Ajustes</span>
      </div>
    `;
    projVisual.appendChild(mock);
  }

  function applyProject(project, idx) {
    document.documentElement.style.setProperty("--accent", safeHexColor(project.accent, "#C21867"));
    document.documentElement.style.setProperty("--accent-soft", safeHexColor(project.accentSoft, "#FCE7F1"));

    const num = String(idx + 1).padStart(2, "0");
    const total = String(projects.length).padStart(2, "0");
    dialCounter.textContent = `${num} / ${total}`;
    hubIndex.textContent = num;
    hubLabel.textContent = project.shortName;
    hubPlatform.textContent = project.platform;

    projVersion.textContent = project.version;
    projPlatform.textContent = project.platform;
    projCategory.textContent = project.category;
    projTitle.textContent = project.shortName;
    projTagline.textContent = project.tagline;
    projPitch.textContent = project.pitch;

    projHighlights.replaceChildren();
    (project.highlights || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      projHighlights.appendChild(li);
    });

    projStack.replaceChildren();
    (project.stack || []).forEach((tech) => {
      const chip = document.createElement("span");
      chip.className = "stack-chip";
      chip.textContent = tech;
      projStack.appendChild(chip);
    });

    const safeDownloadUrl = project.download ? safeUrl(project.download.url) : null;
    if (safeDownloadUrl) {
      projDownload.hidden = false;
      projDownload.href = safeDownloadUrl;
      projDownload.textContent = project.download.label || "Descargar";
      projDownloadMeta.textContent = project.download.meta || "";
    } else {
      projDownload.hidden = true;
      projDownloadMeta.textContent = "";
    }

    const safeRepoUrl = safeUrl(project.repoUrl);
    if (safeRepoUrl) projRepo.href = safeRepoUrl;

    const safeLiveUrl = safeUrl(project.liveUrl);
    if (safeLiveUrl) {
      projLive.hidden = false;
      projLive.href = safeLiveUrl;
    } else {
      projLive.hidden = true;
    }

    renderVisual(project);

    nodes.forEach((n, i) => {
      n.classList.toggle("is-active", i === idx);
      n.style.transform = `${n.style.transform.split(" rotate")[0]} rotate(${-currentRotation}deg)`;
    });
    pills.forEach((p, i) => {
      p.classList.toggle("is-active", i === idx);
      p.setAttribute("aria-selected", String(i === idx));
    });
  }

  function selectProject(nextIndex, animateCard = true) {
    const wrapped = ((nextIndex % projects.length) + projects.length) % projects.length;
    const targetBase = -wrapped * stepDeg;
    const delta = ((targetBase - currentRotation + 540) % 360) - 180;
    currentRotation += delta;
    activeIndex = wrapped;

    dialWheel.style.transform = `rotate(${currentRotation}deg)`;
    dialSection.style.background = `radial-gradient(circle at 78% 35%, var(--accent-soft) 0%, transparent 52%)`;

    if (animateCard) {
      showcaseCard.classList.add("is-switching");
      window.setTimeout(() => {
        applyProject(projects[activeIndex], activeIndex);
        showcaseCard.classList.remove("is-switching");
      }, 120);
    } else {
      applyProject(projects[activeIndex], activeIndex);
    }
  }

  document.getElementById("prev-project").addEventListener("click", () => {
    selectProject(activeIndex - 1);
  });

  document.getElementById("next-project").addEventListener("click", () => {
    selectProject(activeIndex + 1);
  });

  dialStage.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaY) < 8 && Math.abs(event.deltaX) < 8) return;
      event.preventDefault();
      if (wheelCooldown) return;
      wheelCooldown = true;
      const forward = (event.deltaY || event.deltaX) > 0;
      selectProject(activeIndex + (forward ? 1 : -1));
      window.setTimeout(() => {
        wheelCooldown = false;
      }, 280);
    },
    { passive: false }
  );

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") selectProject(activeIndex + 1);
    if (event.key === "ArrowLeft") selectProject(activeIndex - 1);
  });

  selectProject(0, false);

  // Clicking a quick-index catalog card selects that project on the dial
  document.querySelectorAll("[data-select-project]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      const idx = Number(card.getAttribute("data-select-project"));
      if (Number.isNaN(idx)) return;
      selectProject(idx);
      const target = document.getElementById("proyectos");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Scroll reveal for sections and cards
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute("data-reveal-delay") || 0);
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Ko-fi Monster download modal for .apk / .exe downloads on the main portfolio
  const dlBackdrop = document.getElementById("dl-modal-backdrop");
  const dlClose = document.getElementById("dl-modal-close");
  const dlSkip = document.getElementById("dl-modal-skip");
  const dlKofi = document.getElementById("dl-modal-kofi");
  let pendingDownloadUrl = "";

  function isDirectDownload(url) {
    return /\.(apk|exe)(\?|$)/i.test(url) || /\/releases\/(latest\/)?download\//i.test(url);
  }

  function triggerDownload(url) {
    const safe = safeUrl(url);
    if (!safe) return;
    const a = document.createElement("a");
    a.href = safe;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.download = "";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function closeModalAndDownload() {
    if (dlBackdrop) dlBackdrop.classList.remove("open");
    const url = pendingDownloadUrl;
    pendingDownloadUrl = "";
    if (url) triggerDownload(url);
  }

  if (dlBackdrop) {
    document.addEventListener("click", (event) => {
      const link = event.target.closest(".js-download-modal");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!isDirectDownload(href)) return;
      event.preventDefault();
      pendingDownloadUrl = href;
      dlBackdrop.classList.add("open");
    });

    if (dlKofi) {
      dlKofi.addEventListener("click", () => {
        const kofiTarget = safeKofi || "https://ko-fi.com/shiro32";
        window.open(kofiTarget, "_blank", "noopener,noreferrer");
        closeModalAndDownload();
      });
    }

    if (dlClose) dlClose.addEventListener("click", closeModalAndDownload);
    if (dlSkip) dlSkip.addEventListener("click", closeModalAndDownload);
    dlBackdrop.addEventListener("click", (event) => {
      if (event.target === dlBackdrop) closeModalAndDownload();
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dlBackdrop.classList.contains("open")) {
        closeModalAndDownload();
      }
    });
  }
})();
