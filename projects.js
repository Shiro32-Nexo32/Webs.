/**
 * Configuración central del portafolio.
 * Para añadir un proyecto nuevo, agrega un objeto al array `PROJECTS` y haz push.
 */
window.SITE_CONFIG = {
  author: "Shiro",
  handle: "Shiro32-Nexo32",
  githubProfile: "https://github.com/Shiro32-Nexo32",
  avatarUrl: "https://github.com/Shiro32-Nexo32.png",
  kofiUrl: "https://ko-fi.com/shiro32",
  tabernaUrl: "./taberna/",
};

window.PROJECTS = [
  {
    id: "cronobeat",
    shortName: "CronoBeat",
    version: "v1.0.5",
    platform: "Android 8+ & Web",
    category: "Juego musical familiar",
    accent: "#FF2E93",
    accentSoft: "#FCE7F1",
    tagline: "Juego musical familiar en 1 solo móvil, adaptado a cada edad.",
    pitch:
      "Digitaliza el clásico juego de línea temporal musical sin cartas ni servidores: incluye 605 canciones verificadas, algoritmo 70/30 por perfiles y rotación automática en equipos, escucha oculta por estribillo con sensor boca abajo, apuestas con fichas y tutorial manos libres con voz.",
    highlights: [
      "Algoritmo 70/30 por edades/estilos (Peques, Rock, Españolitos, Melendi, Hippies, RAC105, Moderna...) con cooldown anti-repetición en equipos.",
      "Reproducción legal oculta vía YouTube (arranque por estribillo con campana de Gauss ~58s) o Spotify opcional, más Jazz suave en menús.",
      "Sensor acelerómetro «boca abajo» sin spoilers, apuestas grupo a grupo con ficha neón y tutorial automático con voz TTS en español.",
    ],
    stack: ["React", "TypeScript", "Capacitor", "Android APK"],
    repoUrl: "https://github.com/Shiro32-Nexo32/CronoBeat",
    liveUrl: "https://shiro32-nexo32.github.io/CronoBeat/",
    download: {
      label: "Descargar APK (.apk)",
      url: "https://github.com/Shiro32-Nexo32/CronoBeat/releases/latest/download/CronoBeat.apk",
      meta: "Android 8+ · Release v1.0.5",
    },
    media: {
      type: "image",
      src: "assets/projects/cronobeat.jpg",
      alt: "Captura de CronoBeat mostrando el menú neón musical",
    },
  },
  {
    id: "kirby-island",
    shortName: "Kirby Island",
    version: "v2.0.0",
    platform: "Windows 10 / 11",
    category: "Escritorio interactivo",
    accent: "#C21867",
    accentSoft: "#FCE7F1",
    tagline: "Tu escritorio, siempre accesible desde una isla ligera.",
    pitch:
      "Resuelve tener calendario, tareas, notas rápidas y control de Spotify repartidos en varias ventanas: los reúne en una barra superior en Windows que no roba el foco y añade control remoto desde el móvil por Wi-Fi local.",
    highlights: [
      "Arquitectura Electron ligera pensada para mantenerse siempre visible sin interrumpir el trabajo.",
      "Integración con Spotify, agenda local o Google Calendar, tareas y notas autoguardadas.",
      "Servidor local opcional en la misma red Wi-Fi para controlar audio, apps y presentaciones desde el móvil sin cuentas.",
    ],
    stack: ["Electron", "JavaScript", "Windows", "Wi-Fi Local"],
    repoUrl: "https://github.com/Shiro32-Nexo32/Kirbir",
    liveUrl: "https://shiro32-nexo32.github.io/Kirbir/",
    download: {
      label: "Descargar instalador (.exe)",
      url: "https://github.com/Shiro32-Nexo32/Kirbir/releases/download/v2.0.0/Kirby.Island.Setup.2.0.0.exe",
      meta: "Windows x64 · Release v2.0.0",
    },
    media: {
      type: "image",
      src: "assets/projects/kirby-today.png",
      alt: "Captura real de Kirby Island mostrando la vista de hoy",
    },
  },
  {
    id: "smart-drive",
    shortName: "Smart Drive",
    version: "v0.22.3",
    platform: "Android 8+",
    category: "Pantalla de coche",
    accent: "#0B6E99",
    accentSoft: "#E6F4FA",
    tagline: "Convierte cualquier móvil Android en la pantalla multimedia del coche.",
    pitch:
      "Evita comprar una radio nueva o pagar APIs de mapas: combina Android en horizontal junto a Google Maps (vía Intents y multiventana) con controles grandes para Spotify, voz local en español y lectura de WhatsApp sin guardar mensajes.",
    highlights: [
      "Control multimedia vía MediaSessionManager y navegación por Intents (coste operativo 0 €).",
      "Comandos de voz push-to-talk en español con SpeechRecognizer y parser determinista local.",
      "NotificationListenerService + TextToSpeech en cola FIFO con foco de audio: lee WhatsApp en memoria sin historial ni servidores.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Android SDK"],
    repoUrl: "https://github.com/Shiro32-Nexo32/SmartDrive",
    liveUrl: "https://shiro32-nexo32.github.io/SmartDrive/",
    download: {
      label: "Descargar APK (.apk)",
      url: "https://github.com/Shiro32-Nexo32/SmartDrive/releases/latest/download/SmartDrive.apk",
      meta: "Android 8+ · Release v0.22.3",
    },
    media: {
      type: "image",
      src: "assets/projects/smart-drive.jpg",
      alt: "Captura real de Smart Drive en pantalla dividida junto a Google Maps",
    },
  },
  {
    id: "illojuan-alert",
    shortName: "IlloJuan Alert",
    version: "v2.0",
    platform: "Android 7+ & Windows",
    category: "Alarma 24/7 Twitch",
    accent: "#9146FF",
    accentSoft: "#EFEAFE",
    tagline: "Alarma 24/7 que te despierta cuando abre directo en Twitch.",
    pitch:
      "Detector de directos en tiempo real mediante Twitch API + Cloudflare Workers + Firebase FCM con Ruleta de Memes animada, vibración de alarma, flash estroboscópico, aviso en smartwatch y app de escritorio para Windows.",
    highlights: [
      "Vigilante 24/7 en la nube (Cloudflare Workers + FCM) que despierta el móvil aunque esté cerrado o bloqueado.",
      "Ruleta de Memes personalizable con tu propio MP3, vídeos MP4 y enlace de Twitch.",
      "Notificación paralela para smartwatch y versión Electron en bandeja para Windows.",
    ],
    stack: ["Kotlin", "Firebase FCM", "Cloudflare Workers", "Electron"],
    repoUrl: "https://github.com/Shiro32-Nexo32/IlloJuanAlert",
    liveUrl: "https://shiro32-nexo32.github.io/IlloJuanAlert/",
    download: {
      label: "Ver web y descarga",
      url: "https://shiro32-nexo32.github.io/IlloJuanAlert/",
      meta: "Android + Windows · Cloud 24/7",
    },
    media: {
      type: "image",
      src: "assets/projects/illojuan-alert.jpg",
      alt: "Captura real de IlloJuan Alert mostrando la Ruleta de Memes en directo",
    },
  },
  {
    id: "koi-tracker",
    shortName: "KOI Tracker",
    version: "Web · Archivo",
    platform: "Web / TypeScript",
    category: "Proyecto web anterior",
    accent: "#5B3FD9",
    accentSoft: "#EFEAFE",
    tagline: "Panel de seguimiento de cuentas SoloQ para Movistar KOI (MKOI).",
    pitch:
      "Centraliza en una sola interfaz el estado de varias cuentas monitorizadas de KOI: rango actual, LP, forma reciente, historial de partidas y pool de campeones.",
    highlights: [
      "Modelado de datos y lógica de interfaz en TypeScript.",
      "Despliegue estático en GitHub Pages y Vercel sin backend propio.",
      "Código fuente abierto disponible para consultar en GitHub.",
    ],
    stack: ["TypeScript", "Web", "GitHub Pages"],
    repoUrl: "https://github.com/Shiro32-Nexo32/KOI",
    liveUrl: "https://shiro32-nexo32.github.io/KOI/",
    download: {
      label: "Abrir KOI Tracker",
      url: "https://shiro32-nexo32.github.io/KOI/",
      meta: "Web en vivo · Version de archivo",
    },
    media: {
      type: "image",
      src: "assets/projects/koi-tracker.jpg",
      alt: "Captura real de KOI Tracker mostrando el panel de SoloQ",
    },
  },
  {
    id: "league-of-friends",
    shortName: "League of Colegones",
    version: "Web · Archivo",
    platform: "HTML / CSS / JS",
    category: "Proyecto web anterior",
    accent: "#B45309",
    accentSoft: "#FEF3C7",
    tagline: "League of Friends — Tablero de estadísticas para un grupo de jugadores.",
    pitch:
      "Construida sin frameworks para gestionar clasificación, historial de partidas, MVPs y estadísticas compartidas de un grupo cerrado de amigos.",
    highlights: [
      "Implementación ligera desde cero en HTML, CSS y JavaScript puro.",
      "Diseño temático propio con navegación por secciones e historial.",
      "Publicada directamente en GitHub Pages.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    repoUrl: "https://github.com/Shiro32-Nexo32/League-of-Colegones-autistas",
    liveUrl: "https://shiro32-nexo32.github.io/League-of-Colegones-autistas/",
    download: {
      label: "Abrir League of Friends",
      url: "https://shiro32-nexo32.github.io/League-of-Colegones-autistas/",
      meta: "Web en vivo · Version de archivo",
    },
    media: {
      type: "image",
      src: "assets/projects/league-colegones.jpg",
      alt: "Captura real de League of Colegones mostrando el ranking del grupo",
    },
  },
];
