/**
 * Configuracion central del portafolio.
 * Para añadir un proyecto nuevo, agrega un objeto al array `PROJECTS` y haz push.
 */
window.SITE_CONFIG = {
  author: "Shiro",
  handle: "Shiro32-Nexo32",
  githubProfile: "https://github.com/Shiro32-Nexo32",
  // Crea tu cuenta gratis en https://ko-fi.com (acepta Visa/Mastercard y permite retirar a tu cuenta)
  // y sustituye esta URL por la tuya (ej. "https://ko-fi.com/shiro32"):
  kofiUrl: "https://ko-fi.com/",
  kofiConfigured: false,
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
    liveUrl: null,
    download: {
      label: "Ver APK y lanzamientos",
      url: "https://github.com/Shiro32-Nexo32/SmartDrive/releases",
      meta: "Android APK · Sube tu APK en Releases",
    },
    media: {
      type: "smartdrive-preview",
      alt: "Vista esquematica del dashboard 75/25 de Smart Drive",
    },
  },
];
