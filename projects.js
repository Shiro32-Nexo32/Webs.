/**
 * Configuracion central del portafolio.
 * Para añadir un proyecto nuevo, agrega un objeto al array `PROJECTS` y haz push.
 */
window.SITE_CONFIG = {
  author: "Shiro",
  handle: "Shiro32-Nexo32",
  githubProfile: "https://github.com/Shiro32-Nexo32",
  avatarUrl: "https://github.com/Shiro32-Nexo32.png",
  // Sustituye por tu URL real de Ko-fi (ej. "https://ko-fi.com/shiro32") y pon kofiConfigured: true
  kofiUrl: "https://ko-fi.com/shiro32",
  kofiConfigured: true,
  tabernaUrl: "./taberna/",
};

window.PROJECTS = [
  {
    id: "kirby-island",
    shortName: "Kirby Island",
    version: "v2.0.0",
    platform: "Windows 10 / 11",
    category: "Escritorio interactivo",
    accent: "#C21867",
    accentSoft: "#FCE7F1",
    tagline: "Tu escritorio. Tus reglas. Una isla siempre a mano.",
    pitch:
      "Convierte la parte superior de Windows en una barra viva con calendario, tareas, notas rapidas, control de Spotify, modos automaticos y control remoto desde el movil por Wi-Fi.",
    highlights: [
      "Isla flotante ligera sobre cualquier ventana sin robar el foco.",
      "Integracion directa con Spotify, lista de tareas y notas rapidas.",
      "Modos automaticos segun actividad y control remoto desde el telefono en red local.",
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
    version: "v1.0 MVP",
    platform: "Android 8+",
    category: "Pantalla de coche",
    accent: "#0B6E99",
    accentSoft: "#E6F4FA",
    tagline: "Convierte cualquier movil Android en la pantalla multimedia de tu coche.",
    pitch:
      "Launcher horizontal de conduccion pensado para minimizar distracciones: navegacion con Google Maps, control de Spotify, comandos de voz en español y lectura automatica de WhatsApp.",
    highlights: [
      "Reparto visual 75 % navegacion y 25 % musica con controles grandes tactiles.",
      "Comandos de voz push-to-talk en español para musica, rutas y modo descanso.",
      "Lectura de WhatsApp por voz (TTS) en memoria sin guardar mensajes y Modo Descanso OLED.",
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
    tagline: "La alarma nuclear que si te despierta cuando abre directo.",
    pitch:
      "Detector de directos en tiempo real mediante Twitch API + Cloudflare Workers + Firebase FCM con Ruleta de Memes animada, vibracion de alarma, flash estroboscopico, aviso en smartwatch y app de escritorio para Windows.",
    highlights: [
      "Vigilante 24/7 en la nube que despierta el movil aunque este cerrado o bloqueado.",
      "Ruleta de Memes personalizable con tu propio MP3, videos MP4 y enlace de Twitch.",
      "Notificacion paralela para smartwatch y version Electron en bandeja para Windows.",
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
    tagline: "Seguimiento de Movistar KOI (MKOI) en un hub web propio.",
    pitch:
      "Aplicacion web centrada en seguir la actualidad y partidas de KOI / MKOI. Aunque ya tiene un tiempo sin actualizarse, fue uno de los proyectos web con los que mas disfrute diseñando interfaz y estructura.",
    highlights: [
      "Interfaz web dedicada construida con TypeScript.",
      "Desplegada en abierto tanto en Vercel como en GitHub Pages.",
      "Codigo fuente completo disponible para consultar en GitHub.",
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
    tagline: "League of Friends — Pure Edition para el grupo de colegas.",
    pitch:
      "Web hecha a mano para organizar y picar al grupo de amigos con estadisticas y estética propia. Es un proyecto antiguo que ya no se actualiza, pero sigue en linea como recuerdo de todo lo que se curro.",
    highlights: [
      "Construida desde cero en HTML, CSS y JavaScript puro.",
      "Diseño tematico completo pensado para el grupo de amigos.",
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
