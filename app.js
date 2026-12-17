(function () {
  const THEME_KEY = "shiro_theme";
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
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

  if (config.githubProfile) {
    if (githubProfileLink) githubProfileLink.href = config.githubProfile;
    if (aboutGithubBtn) aboutGithubBtn.href = config.githubProfile;
    if (footerGithub) footerGithub.href = config.githubProfile;
  }
  if (config.avatarUrl && aboutAvatar) {
    aboutAvatar.src = config.avatarUrl;
  }
  if (config.tabernaUrl && footerTaberna) {
    footerTaberna.href = config.tabernaUrl;
  }
  if (config.kofiUrl) {
    if (kofiLink) kofiLink.href = config.kofiUrl;
    if (kofiTopLink) kofiTopLink.href = config.kofiUrl;
    if (aboutKofiBtn) aboutKofiBtn.href = config.kofiUrl;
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
    projVisual.innerHTML = "";
    if (project.media && project.media.type === "image") {
      const img = document.createElement("img");
      img.src = project.media.src;
      img.alt = project.media.alt || project.shortName;
      img.loading = "lazy";
      projVisual.appendChild(img);
      return;
    }

    if (project.media && project.media.type === "web-preview") {
      const web = document.createElement("div");
      web.className = "web-mock";
      web.innerHTML = `
        <div class="web-mock-bar">
          <span>${project.media.badge || ""}</span>
          <span>GitHub Pages</span>
        </div>
        <div class="web-mock-body">
          <strong>${project.media.title || project.shortName}</strong>
          <p>${project.media.subtitle || ""}</p>
        </div>
        <span class="web-mock-url">${project.media.urlLabel || ""}</span>
      `;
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
    document.documentElement.style.setProperty("--accent", project.accent || "#C21867");
    document.documentElement.style.setProperty("--accent-soft", project.accentSoft || "#FCE7F1");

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

    projHighlights.innerHTML = "";
    (project.highlights || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      projHighlights.appendChild(li);
    });

    projStack.innerHTML = "";
    (project.stack || []).forEach((tech) => {
      const chip = document.createElement("span");
      chip.className = "stack-chip";
      chip.textContent = tech;
      projStack.appendChild(chip);
    });

    if (project.download && project.download.url) {
      projDownload.hidden = false;
      projDownload.href = project.download.url;
      projDownload.textContent = project.download.label || "Descargar";
      projDownloadMeta.textContent = project.download.meta || "";
    } else {
      projDownload.hidden = true;
      projDownloadMeta.textContent = "";
    }

    projRepo.href = project.repoUrl;

    if (project.liveUrl) {
      projLive.hidden = false;
      projLive.href = project.liveUrl;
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
})();
