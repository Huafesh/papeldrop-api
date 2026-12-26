/* ==========================================================================
   PapelDrop × OmniDL — Handcrafted 2013 Notebook UI + Full Real Backend Engine
   ========================================================================== */

(function () {
  "use strict";

  const THEME_COLORS = {
    escolar: "#c9a77d",
    tumblr: "#0f1324",
    kawaii: "#e7b8d4",
    bloc: "#7a5a3a",
  };

  const AUTO_BG_BY_PAPER = {
    escolar: "desk",
    tumblr: "sky",
    kawaii: "clouds",
    bloc: "wallpaper",
  };

  const BG_MODES = [
    { id: "auto", label: "Auto", icon: "sparkles", toast: "Fondo automático según tu cuaderno" },
    { id: "sky", label: "Cielo", icon: "star", toast: "Fondo: Cielo estrellado con estrellas fugaces ✨" },
    { id: "desk", label: "Mesa", icon: "clipboard", toast: "Fondo: Escritorio vintage (visible en pantallas anchas)" },
    { id: "clouds", label: "Nubes", icon: "heart_sparkle", toast: "Fondo: Nubes pastel y destellos flotando" },
    { id: "wallpaper", label: "Garabatos", icon: "cassette", toast: "Fondo: Wallpaper retro animado en diagonal" },
  ];

  /* ---------- Hand-Crafted 2013 Glossy 3D Skeuomorphic SVG Emojis ---------- */
  const EMOJI_2013 = {
    cool: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="url(#g-face)" stroke="#b86b00" stroke-width="2"/>
      <ellipse cx="32" cy="18" rx="19" ry="11" fill="url(#g-shine)"/>
      <circle cx="17" cy="37" r="6" fill="url(#g-blush)"/>
      <circle cx="47" cy="37" r="6" fill="url(#g-blush)"/>
      <path d="M8 24 H56 L53 35 C51 40 37 40 35 34 L33 29 H31 L29 34 C27 40 13 40 11 35 Z" fill="url(#g-dark)" stroke="#070a0f" stroke-width="1.6"/>
      <path d="M13 26 H27 L19 36 H14 Z" fill="#ffffff" opacity="0.28"/>
      <path d="M37 26 H51 L43 36 H38 Z" fill="#ffffff" opacity="0.28"/>
      <path d="M23 45 Q33 52 44 43" fill="none" stroke="#6b3400" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,

    heart_eyes: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="url(#g-face)" stroke="#b86b00" stroke-width="2"/>
      <ellipse cx="32" cy="17" rx="18" ry="10" fill="url(#g-shine)"/>
      <circle cx="15" cy="39" r="6.5" fill="url(#g-blush)"/>
      <circle cx="49" cy="39" r="6.5" fill="url(#g-blush)"/>
      <path d="M21 33 C13 27 11 19 16 17 C19 16 21 19 21 20 C21 19 23 16 26 17 C31 19 29 27 21 33 Z" fill="url(#g-red)" stroke="#8c001a" stroke-width="1.4"/>
      <ellipse cx="17.5" cy="21" rx="2.4" ry="1.4" transform="rotate(-25 17.5 21)" fill="#ffffff" opacity="0.78"/>
      <path d="M43 33 C35 27 33 19 38 17 C41 16 43 19 43 20 C43 19 45 16 48 17 C53 19 51 27 43 33 Z" fill="url(#g-red)" stroke="#8c001a" stroke-width="1.4"/>
      <ellipse cx="39.5" cy="21" rx="2.4" ry="1.4" transform="rotate(-25 39.5 21)" fill="#ffffff" opacity="0.78"/>
      <path d="M19 40 Q32 54 45 40 Z" fill="#6b1d0d" stroke="#521406" stroke-width="1.5"/>
      <path d="M24 46 Q32 52 40 46 Q32 42 24 46 Z" fill="url(#g-pink)"/>
    </svg>`,

    wink_tongue: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="url(#g-face)" stroke="#b86b00" stroke-width="2"/>
      <ellipse cx="32" cy="17" rx="18" ry="10" fill="url(#g-shine)"/>
      <circle cx="15" cy="38" r="6" fill="url(#g-blush)"/>
      <circle cx="49" cy="38" r="6" fill="url(#g-blush)"/>
      <ellipse cx="22" cy="26" rx="6.2" ry="7.4" fill="#ffffff" stroke="#854e00" stroke-width="1.5"/>
      <circle cx="23" cy="26.5" r="3.8" fill="#1d1f26"/>
      <circle cx="21.5" cy="24.2" r="1.5" fill="#ffffff"/>
      <path d="M37 22 L46 26.5 L37 31" fill="none" stroke="#663400" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18 39 Q32 51 46 39 Z" fill="#661b0b" stroke="#4d1206" stroke-width="1.5"/>
      <path d="M26 43 H38 V52 C38 57 26 57 26 52 Z" fill="url(#g-pink)" stroke="#9e1455" stroke-width="1.5"/>
      <line x1="32" y1="44" x2="32" y2="52" stroke="#b81663" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="29.5" cy="48" rx="1.6" ry="3" fill="#ffffff" opacity="0.5"/>
    </svg>`,

    star: `<svg viewBox="0 0 64 64">
      <path d="M32 6 L39.8 22.2 L57.5 24.5 L44.4 36.8 L47.8 54.4 L32 45.8 L16.2 54.4 L19.6 36.8 L6.5 24.5 L24.2 22.2 Z" fill="url(#g-gold)" stroke="#ba6900" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 10 L38 23 L52 25 L41 33 Q32 28 21 31 L12 25 L26 23 Z" fill="url(#g-shine)" opacity="0.85"/>
      <path d="M10 11 L12 6 L14 11 L19 13 L14 15 L12 20 L10 15 L5 13 Z" fill="#fff7a8" stroke="#e09400" stroke-width="1"/>
      <path d="M53 45 L54.5 41 L56 45 L60 46.5 L56 48 L54.5 52 L53 48 L49 46.5 Z" fill="#fff7a8" stroke="#e09400" stroke-width="1"/>
    </svg>`,

    headphones: `<svg viewBox="0 0 64 64">
      <path d="M12 36 V30 C12 16 20 8 32 8 C44 8 52 16 52 30 V36" fill="none" stroke="url(#g-chrome)" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M12 36 V30 C12 16 20 8 32 8 C44 8 52 16 52 30 V36" fill="none" stroke="#4d5b70" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="6" y="31" width="14" height="23" rx="7" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.8"/>
      <rect x="17" y="34" width="5" height="17" rx="2.5" fill="url(#g-dark)"/>
      <ellipse cx="11" cy="38" rx="2.5" ry="5" fill="#ffffff" opacity="0.58"/>
      <rect x="44" y="31" width="14" height="23" rx="7" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.8"/>
      <rect x="42" y="34" width="5" height="17" rx="2.5" fill="url(#g-dark)"/>
      <ellipse cx="49" cy="38" rx="2.5" ry="5" fill="#ffffff" opacity="0.58"/>
    </svg>`,

    music: `<svg viewBox="0 0 64 64">
      <path d="M24 44 V14 L52 8 V38" fill="none" stroke="#0d4fa3" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24 44 V14 L52 8 V38" fill="none" stroke="url(#g-blue)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24 22 L52 16" stroke="url(#g-pink)" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="18" cy="46" rx="10" ry="7.5" transform="rotate(-16 18 46)" fill="url(#g-blue)" stroke="#083d82" stroke-width="1.8"/>
      <ellipse cx="15.5" cy="43.5" rx="4" ry="2" transform="rotate(-16 15.5 43.5)" fill="#ffffff" opacity="0.72"/>
      <ellipse cx="46" cy="40" rx="10" ry="7.5" transform="rotate(-16 46 40)" fill="url(#g-pink)" stroke="#8f0d4e" stroke-width="1.8"/>
      <ellipse cx="43.5" cy="37.5" rx="4" ry="2" transform="rotate(-16 43.5 37.5)" fill="#ffffff" opacity="0.72"/>
    </svg>`,

    clapper: `<svg viewBox="0 0 64 64">
      <g transform="rotate(-10 10 24)">
        <rect x="7" y="13" width="49" height="11" rx="2.5" fill="url(#g-dark)" stroke="#090c12" stroke-width="1.6"/>
        <path d="M14 14 H22 L18 23 H10 Z M28 14 H36 L32 23 H24 Z M42 14 H50 L46 23 H38 Z" fill="#ffffff"/>
      </g>
      <rect x="8" y="25" width="48" height="31" rx="4" fill="url(#g-dark)" stroke="#090c12" stroke-width="1.8"/>
      <rect x="11" y="27" width="42" height="11" rx="2" fill="url(#g-shine)" opacity="0.22"/>
      <line x1="12" y1="36" x2="52" y2="36" stroke="#75849e" stroke-width="1.6"/>
      <line x1="12" y1="44" x2="52" y2="44" stroke="#75849e" stroke-width="1.6"/>
      <polygon points="28,39 39,45 28,51" fill="url(#g-blue)" stroke="#ffffff" stroke-width="1.2"/>
    </svg>`,

    cd: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="url(#g-cd)" stroke="#6c7b91" stroke-width="2"/>
      <path d="M32 32 L12 12 A28 28 0 0 1 38 5 Z" fill="#ffffff" opacity="0.45"/>
      <path d="M32 32 L52 52 A28 28 0 0 1 26 59 Z" fill="#ffffff" opacity="0.38"/>
      <circle cx="32" cy="32" r="22" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.6"/>
      <circle cx="32" cy="32" r="10.5" fill="rgba(255,255,255,0.68)" stroke="#7a8ba3" stroke-width="1.6"/>
      <circle cx="32" cy="32" r="5.2" fill="#2a3242" stroke="#ffffff" stroke-width="1.4"/>
    </svg>`,

    scissors: `<svg viewBox="0 0 64 64">
      <path d="M28 32 L54 11 C57 14 55 20 48 25 L31 37 Z" fill="url(#g-chrome)" stroke="#4c596b" stroke-width="1.6"/>
      <path d="M28 32 L54 53 C57 50 55 44 48 39 L31 27 Z" fill="url(#g-chrome)" stroke="#4c596b" stroke-width="1.6"/>
      <circle cx="32" cy="32" r="3" fill="#ffffff" stroke="#475569" stroke-width="1.4"/>
      <circle cx="17" cy="20" r="10" fill="none" stroke="url(#g-red)" stroke-width="6.5"/>
      <circle cx="17" cy="20" r="10" fill="none" stroke="#8f0018" stroke-width="1.2"/>
      <circle cx="17" cy="44" r="10" fill="none" stroke="url(#g-red)" stroke-width="6.5"/>
      <circle cx="17" cy="44" r="10" fill="none" stroke="#8f0018" stroke-width="1.2"/>
    </svg>`,

    heart_sparkle: `<svg viewBox="0 0 64 64">
      <path d="M32 56 C14 44 6 32 6 21 C6 12 13 7 21 7 C26 7 30 10 32 14 C34 10 38 7 43 7 C51 7 58 12 58 21 C58 32 50 44 32 56 Z" fill="url(#g-pink)" stroke="#9e0e57" stroke-width="2"/>
      <ellipse cx="20" cy="18" rx="7" ry="4.2" transform="rotate(-32 20 18)" fill="#ffffff" opacity="0.72"/>
      <path d="M51 9 L53 3 L55 9 L61 11 L55 13 L53 19 L51 13 L45 11 Z" fill="url(#g-gold)" stroke="#ba6900" stroke-width="1"/>
      <path d="M11 45 L12.5 41 L14 45 L18 46.5 L14 48 L12.5 52 L11 48 L7 46.5 Z" fill="url(#g-gold)" stroke="#ba6900" stroke-width="1"/>
    </svg>`,

    fire: `<svg viewBox="0 0 64 64">
      <path d="M33 5 C45 17 55 27 53 42 C51 53 42 59 32 59 C20 59 11 51 11 39 C11 29 18 22 22 16 C22 21 24 25 27 26 C26 17 29 10 33 5 Z" fill="url(#g-fire-out)" stroke="#961600" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M33 25 C40 32 44 39 43 47 C42 53 37 56 32 56 C25 56 21 51 21 45 C21 38 28 33 33 25 Z" fill="url(#g-fire-in)"/>
      <ellipse cx="29" cy="46" rx="4" ry="6" fill="#ffffff" opacity="0.65"/>
    </svg>`,

    bolt: `<svg viewBox="0 0 64 64">
      <polygon points="37,4 13,35 29,35 23,60 51,27 35,27" fill="url(#g-gold)" stroke="#b35f00" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="35,9 18,32 30,32 32,24 44,24" fill="url(#g-shine)" opacity="0.72"/>
    </svg>`,

    cassette: `<svg viewBox="0 0 64 64">
      <rect x="5" y="13" width="54" height="38" rx="5" fill="url(#g-cassette)" stroke="#121721" stroke-width="2"/>
      <rect x="10" y="17" width="44" height="22" rx="2.5" fill="#fff7db" stroke="#c9b47b" stroke-width="1.2"/>
      <rect x="10" y="17" width="44" height="6" rx="2" fill="url(#g-pink)"/>
      <rect x="16" y="25" width="32" height="11" rx="5.5" fill="#1b2230" stroke="#475569" stroke-width="1.2"/>
      <circle cx="23" cy="30.5" r="4.2" fill="#ffffff" stroke="#475569" stroke-width="1"/>
      <circle cx="41" cy="30.5" r="4.2" fill="#ffffff" stroke="#475569" stroke-width="1"/>
      <path d="M18 51 L22 43 H42 L46 51 Z" fill="#171c26" stroke="#4c5b75" stroke-width="1.2"/>
    </svg>`,

    sparkles: `<svg viewBox="0 0 64 64">
      <path d="M28 6 L33 23 L50 28 L33 33 L28 50 L23 33 L6 28 L23 23 Z" fill="url(#g-gold)" stroke="#b86b00" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M49 36 L52 44 L60 47 L52 50 L49 58 L46 50 L38 47 L46 44 Z" fill="url(#g-pink)" stroke="#9e0e57" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M48 9 L50 14 L55 16 L50 18 L48 23 L46 18 L41 16 L46 14 Z" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.2"/>
    </svg>`,

    rocket: `<svg viewBox="0 0 64 64">
      <path d="M18 46 C12 49 9 55 9 55 C9 55 15 53 19 49 Z" fill="url(#g-fire-out)"/>
      <path d="M20 44 L11 40 L19 29 L27 32 Z" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.5"/>
      <path d="M20 44 L24 53 L35 45 L32 37 Z" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.5"/>
      <path d="M55 9 C42 9 29 18 20 35 L29 44 C46 35 55 22 55 9 Z" fill="url(#g-chrome)" stroke="#4c596b" stroke-width="1.8"/>
      <path d="M55 9 C49 9 44 11 40 14 L50 24 C53 20 55 15 55 9 Z" fill="url(#g-red)"/>
      <circle cx="38" cy="26" r="6.5" fill="url(#g-blue)" stroke="#ffffff" stroke-width="2"/>
      <circle cx="36" cy="24" r="2" fill="#ffffff" opacity="0.85"/>
    </svg>`,

    pin: `<svg viewBox="0 0 64 64">
      <line x1="32" y1="36" x2="32" y2="60" stroke="#5c6b80" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="32" cy="59" rx="7" ry="2.5" fill="rgba(0,0,0,0.22)"/>
      <ellipse cx="32" cy="34" rx="16" ry="7" fill="url(#g-red)" stroke="#8a0018" stroke-width="1.6"/>
      <rect x="24" y="16" width="16" height="17" rx="4" fill="url(#g-red)" stroke="#8a0018" stroke-width="1.5"/>
      <ellipse cx="32" cy="14" rx="14" ry="7.5" fill="url(#g-red)" stroke="#8a0018" stroke-width="1.6"/>
      <ellipse cx="28" cy="12" rx="6" ry="2.8" fill="#ffffff" opacity="0.65"/>
    </svg>`,

    link: `<svg viewBox="0 0 64 64">
      <g transform="rotate(-38 32 32)">
        <rect x="8" y="22" width="26" height="18" rx="9" fill="none" stroke="url(#g-chrome)" stroke-width="7"/>
        <rect x="8" y="22" width="26" height="18" rx="9" fill="none" stroke="#4c5c75" stroke-width="1.6"/>
        <rect x="30" y="22" width="26" height="18" rx="9" fill="none" stroke="url(#g-blue)" stroke-width="7"/>
        <rect x="30" y="22" width="26" height="18" rx="9" fill="none" stroke="#0b4b9c" stroke-width="1.6"/>
      </g>
    </svg>`,

    clipboard: `<svg viewBox="0 0 64 64">
      <rect x="11" y="12" width="42" height="47" rx="5" fill="#c7833a" stroke="#7d4a14" stroke-width="2"/>
      <rect x="16" y="18" width="32" height="36" rx="2" fill="#ffffff" stroke="#b8c4d6" stroke-width="1.2"/>
      <line x1="21" y1="27" x2="43" y2="27" stroke="#6aaef5" stroke-width="2" stroke-linecap="round"/>
      <line x1="21" y1="35" x2="43" y2="35" stroke="#6aaef5" stroke-width="2" stroke-linecap="round"/>
      <line x1="21" y1="43" x2="36" y2="43" stroke="#ff7cb4" stroke-width="2" stroke-linecap="round"/>
      <rect x="22" y="7" width="20" height="10" rx="4" fill="url(#g-chrome)" stroke="#4c596b" stroke-width="1.6"/>
    </svg>`,

    check: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="27" fill="url(#g-green)" stroke="#0b662b" stroke-width="2"/>
      <ellipse cx="32" cy="18" rx="18" ry="10" fill="url(#g-shine)"/>
      <path d="M19 33 L28 42 L46 22" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    pen: `<svg viewBox="0 0 64 64">
      <path d="M10 54 L18 36 L44 10 C47 7 51 7 54 10 C57 13 57 17 54 20 L28 46 Z" fill="url(#g-blue)" stroke="#09387a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M38 16 L48 26" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M10 54 L18 36 L28 46 Z" fill="#ffe6a6" stroke="#855a14" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="11" cy="53" r="3.2" fill="#1754c4"/>
    </svg>`,

    xmas_tree: `<svg viewBox="0 0 64 64">
      <rect x="27" y="48" width="10" height="11" rx="2" fill="#854d1b" stroke="#522c0c" stroke-width="1.6"/>
      <polygon points="32,12 14,32 23,32 10,49 54,49 41,32 50,32" fill="url(#g-green)" stroke="#0b5e27" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 15 L21 29 H36 Z" fill="url(#g-shine)" opacity="0.45"/>
      <circle cx="26" cy="30" r="3.5" fill="url(#g-red)"/>
      <circle cx="38" cy="37" r="3.6" fill="url(#g-gold)"/>
      <circle cx="22" cy="43" r="3.5" fill="url(#g-blue)"/>
      <circle cx="43" cy="44" r="3.3" fill="url(#g-pink)"/>
      <path d="M32 3 L34.4 8.5 L40 9.2 L35.8 13 L37 18.5 L32 15.6 L27 18.5 L28.2 13 L24 9.2 L29.6 8.5 Z" fill="url(#g-gold)" stroke="#b35f00" stroke-width="1.2"/>
    </svg>`,

    santa_hat: `<svg viewBox="0 0 64 64">
      <path d="M12 44 C14 21 30 10 47 16 C54 19 56 26 54 32 C48 26 42 26 38 30 L48 44 Z" fill="url(#g-red)" stroke="#8c0018" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="29" cy="24" rx="9" ry="4" transform="rotate(-24 29 24)" fill="#ffffff" opacity="0.52"/>
      <rect x="8" y="41" width="44" height="13" rx="6.5" fill="#ffffff" stroke="#c7d2e0" stroke-width="1.8"/>
      <circle cx="53" cy="34" r="7.5" fill="#ffffff" stroke="#c7d2e0" stroke-width="1.8"/>
    </svg>`,

    gift: `<svg viewBox="0 0 64 64">
      <rect x="10" y="25" width="44" height="32" rx="4" fill="url(#g-red)" stroke="#8c0018" stroke-width="2"/>
      <rect x="7" y="18" width="50" height="10" rx="3" fill="url(#g-red)" stroke="#8c0018" stroke-width="2"/>
      <rect x="27" y="18" width="10" height="39" fill="url(#g-gold)" stroke="#b36800" stroke-width="1.2"/>
      <rect x="10" y="37" width="44" height="8" fill="url(#g-gold)" stroke="#b36800" stroke-width="1.2"/>
      <path d="M32 19 C22 19 16 11 21 7 C25 4 30 11 32 17 C34 11 39 4 43 7 C48 11 42 19 32 19 Z" fill="url(#g-gold)" stroke="#b36800" stroke-width="1.6"/>
    </svg>`,

    snowflake: `<svg viewBox="0 0 64 64">
      <g stroke="url(#g-blue)" stroke-width="4.5" stroke-linecap="round">
        <line x1="32" y1="6" x2="32" y2="58"/><line x1="9" y1="19" x2="55" y2="45"/><line x1="55" y1="19" x2="9" y2="45"/>
      </g>
      <g stroke="#ffffff" stroke-width="2.2" stroke-linecap="round">
        <line x1="32" y1="8" x2="32" y2="56"/><line x1="11" y1="20" x2="53" y2="44"/><line x1="53" y1="20" x2="11" y2="44"/>
        <path d="M26 13 L32 18 L38 13 M26 51 L32 46 L38 51" fill="none"/>
      </g>
      <circle cx="32" cy="32" r="5" fill="#ffffff" stroke="#1e88e5" stroke-width="2"/>
    </svg>`,

    snowman: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="44" r="16" fill="#ffffff" stroke="#9eb5d1" stroke-width="2"/>
      <circle cx="32" cy="22" r="12" fill="#ffffff" stroke="#9eb5d1" stroke-width="2"/>
      <rect x="20" y="30" width="24" height="6" rx="3" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.2"/>
      <rect x="37" y="33" width="6" height="12" rx="3" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.2"/>
      <circle cx="27.5" cy="20" r="2" fill="#1d2433"/><circle cx="36.5" cy="20" r="2" fill="#1d2433"/>
      <polygon points="32,22 44,24.5 32,26.5" fill="#ff7b1c" stroke="#b34a00" stroke-width="1"/>
      <circle cx="32" cy="42" r="2.2" fill="#1d2433"/><circle cx="32" cy="49" r="2.2" fill="#1d2433"/>
    </svg>`,

    bells: `<svg viewBox="0 0 64 64">
      <path d="M12 46 C14 30 22 20 30 22 C36 24 38 35 32 49 Z" fill="url(#g-gold)" stroke="#b35f00" stroke-width="1.8" transform="rotate(14 24 36)"/>
      <path d="M32 46 C34 30 42 20 50 22 C56 24 58 35 52 49 Z" fill="url(#g-gold)" stroke="#b35f00" stroke-width="1.8" transform="rotate(-14 44 36)"/>
      <path d="M32 22 C24 22 18 14 23 10 C27 7 31 14 32 19 C33 14 37 7 41 10 C46 14 40 22 32 22 Z" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.6"/>
      <circle cx="32" cy="20" r="4" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.2"/>
    </svg>`,

    party_hat: `<svg viewBox="0 0 64 64">
      <polygon points="32,8 12,52 52,52" fill="url(#g-gold)" stroke="#a86200" stroke-width="2" stroke-linejoin="round"/>
      <path d="M23 28 L44 35 M18 40 L48 47" stroke="url(#g-pink)" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="32" cy="8" r="6" fill="url(#g-pink)" stroke="#9e0e57" stroke-width="1.5"/>
      <ellipse cx="26" cy="28" rx="3" ry="8" transform="rotate(16 26 28)" fill="#ffffff" opacity="0.45"/>
    </svg>`,

    party_face: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="35" r="24" fill="url(#g-face)" stroke="#b86b00" stroke-width="2"/>
      <ellipse cx="32" cy="22" rx="15" ry="8" fill="url(#g-shine)"/>
      <polygon points="18,6 8,24 29,22" fill="url(#g-pink)" stroke="#9e0e57" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="18" cy="6" r="3.5" fill="url(#g-gold)"/>
      <path d="M20 33 Q24 29 28 33 M36 33 Q40 29 44 33" fill="none" stroke="#6b3400" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="33" cy="44" r="4.5" fill="#6b1d0d"/>
      <path d="M36 44 L58 37 L56 46 Z" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.4"/>
      <path d="M55 24 L57 20 L59 24 L63 26 L59 28 L57 32 L55 28 L51 26 Z" fill="url(#g-gold)"/>
    </svg>`,

    champagne: `<svg viewBox="0 0 64 64">
      <g transform="rotate(-14 22 36)">
        <path d="M14 14 H28 L26 34 C25 39 17 39 16 34 Z" fill="rgba(255,248,200,0.88)" stroke="#94a3b8" stroke-width="1.8"/>
        <path d="M16 22 H26 L25 33 C24 37 18 37 17 33 Z" fill="url(#g-gold)"/>
        <line x1="21" y1="38" x2="21" y2="54" stroke="#94a3b8" stroke-width="2.6"/>
        <line x1="14" y1="54" x2="28" y2="54" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g transform="rotate(14 42 36)">
        <path d="M36 14 H50 L48 34 C47 39 39 39 38 34 Z" fill="rgba(255,248,200,0.88)" stroke="#94a3b8" stroke-width="1.8"/>
        <path d="M38 22 H48 L47 33 C46 37 40 37 39 33 Z" fill="url(#g-gold)"/>
        <line x1="43" y1="38" x2="43" y2="54" stroke="#94a3b8" stroke-width="2.6"/>
        <line x1="36" y1="54" x2="50" y2="54" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <path d="M32 3 L33.8 8 L39 9.5 L33.8 11 L32 16 L30.2 11 L25 9.5 L30.2 8 Z" fill="url(#g-gold)" stroke="#b35f00" stroke-width="0.9"/>
    </svg>`,

    fireworks: `<svg viewBox="0 0 64 64">
      <g stroke-width="3.2" stroke-linecap="round">
        <line x1="32" y1="32" x2="32" y2="8" stroke="url(#g-gold)"/>
        <line x1="32" y1="32" x2="51" y2="15" stroke="url(#g-pink)"/>
        <line x1="32" y1="32" x2="56" y2="34" stroke="url(#g-blue)"/>
        <line x1="32" y1="32" x2="48" y2="52" stroke="url(#g-gold)"/>
        <line x1="32" y1="32" x2="28" y2="56" stroke="url(#g-pink)"/>
        <line x1="32" y1="32" x2="11" y2="48" stroke="url(#g-blue)"/>
        <line x1="32" y1="32" x2="9" y2="27" stroke="url(#g-gold)"/>
        <line x1="32" y1="32" x2="17" y2="13" stroke="url(#g-pink)"/>
      </g>
      <circle cx="32" cy="8" r="3.4" fill="#fff7a8"/><circle cx="51" cy="15" r="3.4" fill="#ff7ec8"/>
      <circle cx="56" cy="34" r="3.4" fill="#82e6ff"/><circle cx="48" cy="52" r="3.4" fill="#ffd43b"/>
      <circle cx="11" cy="48" r="3.4" fill="#82e6ff"/><circle cx="17" cy="13" r="3.4" fill="#ff7ec8"/>
      <circle cx="32" cy="32" r="6" fill="#ffffff" stroke="#ff9900" stroke-width="2"/>
    </svg>`,

    popper: `<svg viewBox="0 0 64 64">
      <polygon points="10,54 22,22 42,42" fill="url(#g-gold)" stroke="#a86200" stroke-width="2" stroke-linejoin="round"/>
      <path d="M18 34 L30 46 M22 25 L39 42" stroke="url(#g-red)" stroke-width="3.5"/>
      <path d="M36 22 Q45 10 55 15" fill="none" stroke="url(#g-pink)" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M42 30 Q54 26 57 36" fill="none" stroke="url(#g-blue)" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="30" cy="12" r="3.5" fill="url(#g-blue)"/>
      <circle cx="54" cy="24" r="3.5" fill="url(#g-gold)"/>
      <circle cx="44" cy="10" r="3" fill="url(#g-red)"/>
    </svg>`,

    disco: `<svg viewBox="0 0 64 64">
      <line x1="32" y1="2" x2="32" y2="12" stroke="#94a3b8" stroke-width="3"/>
      <circle cx="32" cy="36" r="24" fill="url(#g-cd)" stroke="#64748b" stroke-width="2"/>
      <path d="M10 36 H54 M14 24 H50 M14 48 H50 M32 12 V60 M21 15 Q17 36 21 57 M43 15 Q47 36 43 57" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.4"/>
      <ellipse cx="23" cy="26" rx="6" ry="4" transform="rotate(-28 23 26)" fill="#ffffff" opacity="0.8"/>
      <path d="M53 12 L55 7 L57 12 L62 14 L57 16 L55 21 L53 16 L48 14 Z" fill="url(#g-gold)"/>
    </svg>`,

    balloon: `<svg viewBox="0 0 64 64">
      <path d="M32 48 Q28 55 34 61" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="32" cy="26" rx="19" ry="22" fill="url(#g-gold)" stroke="#a86200" stroke-width="2"/>
      <ellipse cx="24" cy="17" rx="5.5" ry="9" transform="rotate(-22 24 17)" fill="#ffffff" opacity="0.65"/>
      <polygon points="28,47 36,47 32,52" fill="url(#g-gold)" stroke="#a86200" stroke-width="1.4"/>
    </svg>`,

    /* --- Extra 2013 Glossy 3D Mood Emojis for Floating Bubbles --- */
    sad: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="url(#g-face)" stroke="#b86b00" stroke-width="2"/>
      <ellipse cx="32" cy="17" rx="18" ry="10" fill="url(#g-shine)"/>
      <path d="M16 22 Q21 19 26 22" fill="none" stroke="#7a4200" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M38 22 Q43 19 48 22" fill="none" stroke="#7a4200" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="22" cy="29" r="3.8" fill="#23201d"/><circle cx="20.8" cy="27.5" r="1.4" fill="#ffffff"/>
      <circle cx="42" cy="29" r="3.8" fill="#23201d"/><circle cx="40.8" cy="27.5" r="1.4" fill="#ffffff"/>
      <path d="M22 46 Q32 39 42 46" fill="none" stroke="#6b3400" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M46 33 C51 40 53 45 50 49 C47 52 42 50 42 46 C42 42 44 38 46 33 Z" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.5"/>
      <ellipse cx="45.2" cy="44" rx="1.6" ry="2.8" fill="#ffffff" opacity="0.78"/>
    </svg>`,

    happy: `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="url(#g-face)" stroke="#b86b00" stroke-width="2"/>
      <ellipse cx="32" cy="17" rx="18" ry="10" fill="url(#g-shine)"/>
      <circle cx="15" cy="37" r="6" fill="url(#g-blush)"/>
      <circle cx="49" cy="37" r="6" fill="url(#g-blush)"/>
      <path d="M17 28 Q22 20 27 28" fill="none" stroke="#5e2e00" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M37 28 Q42 20 47 28" fill="none" stroke="#5e2e00" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M16 36 Q32 56 48 36 Z" fill="#6b1d0d" stroke="#4d1206" stroke-width="1.6"/>
      <path d="M19 37 H45 Q43 42 32 42 Q21 42 19 37 Z" fill="#ffffff"/>
      <path d="M24 47 Q32 53 40 47 Q32 43 24 47 Z" fill="url(#g-pink)"/>
    </svg>`,

    broken_heart: `<svg viewBox="0 0 64 64">
      <path d="M30 55 C13 43 6 32 6 21 C6 12 13 7 21 7 C26 7 29 10 31 14 L26 24 L33 32 L27 42 L31 55 Z" fill="url(#g-red)" stroke="#8c0018" stroke-width="2" stroke-linejoin="round"/>
      <path d="M34 55 C51 43 58 32 58 21 C58 12 51 7 43 7 C38 7 35 10 33 14 L30 23 L38 31 L31 41 L34 55 Z" fill="url(#g-red)" stroke="#8c0018" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="18" cy="17" rx="5.5" ry="3.2" transform="rotate(-30 18 17)" fill="#ffffff" opacity="0.65"/>
      <ellipse cx="45" cy="17" rx="5" ry="3" transform="rotate(24 45 17)" fill="#ffffff" opacity="0.55"/>
    </svg>`,

    black_heart: `<svg viewBox="0 0 64 64">
      <path d="M32 56 C14 44 6 32 6 21 C6 12 13 7 21 7 C26 7 30 10 32 14 C34 10 38 7 43 7 C51 7 58 12 58 21 C58 32 50 44 32 56 Z" fill="url(#g-dark)" stroke="#090c14" stroke-width="2"/>
      <ellipse cx="20" cy="18" rx="7" ry="4" transform="rotate(-32 20 18)" fill="#ffffff" opacity="0.48"/>
    </svg>`,

    rose: `<svg viewBox="0 0 64 64">
      <path d="M32 34 V58" stroke="#15803d" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M32 48 C22 48 16 42 18 37 C24 37 29 41 32 46 Z" fill="url(#g-green)" stroke="#0b5e27" stroke-width="1.5"/>
      <path d="M32 45 C42 45 48 39 46 34 C40 34 35 38 32 43 Z" fill="url(#g-green)" stroke="#0b5e27" stroke-width="1.5"/>
      <circle cx="32" cy="22" r="15" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.8"/>
      <path d="M23 22 C23 15 38 14 39 22 C40 28 28 31 25 25 C23 20 33 17 34 22" fill="none" stroke="#ffd1d8" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>
      <ellipse cx="26" cy="15" rx="5" ry="2.6" transform="rotate(-25 26 15)" fill="#ffffff" opacity="0.58"/>
    </svg>`,

    rain: `<svg viewBox="0 0 64 64">
      <path d="M18 37 H48 C54 37 58 33 58 27 C58 22 54 18 49 18 C47 11 40 7 32 7 C24 7 18 12 17 19 C11 19 6 23 6 29 C6 34 11 37 18 37 Z" fill="url(#g-chrome)" stroke="#5c6f8a" stroke-width="2"/>
      <ellipse cx="28" cy="16" rx="12" ry="5" fill="#ffffff" opacity="0.72"/>
      <path d="M20 43 C23 48 24 52 21 55 C18 57 15 54 16 51 Z" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.2"/>
      <path d="M33 45 C36 50 37 54 34 57 C31 59 28 56 29 53 Z" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.2"/>
      <path d="M46 43 C49 48 50 52 47 55 C44 57 41 54 42 51 Z" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.2"/>
    </svg>`,

    candle: `<svg viewBox="0 0 64 64">
      <path d="M32 6 C38 13 40 19 37 24 C34 27 30 27 27 24 C24 19 26 13 32 6 Z" fill="url(#g-fire-out)" stroke="#b84400" stroke-width="1.4"/>
      <ellipse cx="32" cy="20" rx="3" ry="5" fill="url(#g-fire-in)"/>
      <rect x="21" y="27" width="22" height="31" rx="4" fill="#fff7e6" stroke="#c7a977" stroke-width="2"/>
      <path d="M21 31 Q26 37 29 31 Q33 38 37 32 Q40 36 43 31" fill="none" stroke="#f0d9ad" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="24" y="30" width="4" height="24" rx="2" fill="#ffffff" opacity="0.75"/>
    </svg>`,

    sun: `<svg viewBox="0 0 64 64">
      <g stroke="url(#g-gold)" stroke-width="4.5" stroke-linecap="round">
        <line x1="32" y1="5" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="59"/>
        <line x1="5" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="59" y2="32"/>
        <line x1="13" y1="13" x2="18" y2="18"/><line x1="46" y1="46" x2="51" y2="51"/>
        <line x1="51" y1="13" x2="46" y2="18"/><line x1="18" y1="46" x2="13" y2="51"/>
      </g>
      <circle cx="32" cy="32" r="16" fill="url(#g-face)" stroke="#c77700" stroke-width="2"/>
      <ellipse cx="28" cy="24" rx="9" ry="5.5" fill="url(#g-shine)"/>
    </svg>`,

    rainbow: `<svg viewBox="0 0 64 64">
      <path d="M10 46 A22 22 0 0 1 54 46" fill="none" stroke="#ff3b5c" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M15 46 A17 17 0 0 1 49 46" fill="none" stroke="#ffd026" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M20 46 A12 12 0 0 1 44 46" fill="none" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M25 46 A7 7 0 0 1 39 46" fill="none" stroke="#229bff" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="15" cy="48" rx="9" ry="6" fill="#ffffff" stroke="#a6bddb" stroke-width="1.6"/>
      <ellipse cx="49" cy="48" rx="9" ry="6" fill="#ffffff" stroke="#a6bddb" stroke-width="1.6"/>
    </svg>`,

    boom: `<svg viewBox="0 0 64 64">
      <polygon points="32,4 39,18 55,11 47,26 60,34 45,40 52,55 36,48 29,60 24,46 8,52 17,37 4,28 19,23 13,8 28,17" fill="url(#g-fire-out)" stroke="#9c1400" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="32,14 37,24 47,20 42,30 50,35 40,39 44,47 34,42 30,50 26,41 16,44 22,35 14,29 24,26 21,17 29,23" fill="url(#g-fire-in)"/>
    </svg>`,

    crown: `<svg viewBox="0 0 64 64">
      <path d="M8 47 L11 19 L23 31 L32 13 L41 31 L53 19 L56 47 Z" fill="url(#g-gold)" stroke="#a86200" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="8" y="45" width="48" height="8" rx="3" fill="url(#g-gold)" stroke="#a86200" stroke-width="2"/>
      <circle cx="32" cy="39" r="4.2" fill="url(#g-red)" stroke="#8c0018" stroke-width="1.2"/>
      <circle cx="19" cy="40" r="3.4" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.1"/>
      <circle cx="45" cy="40" r="3.4" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.1"/>
      <circle cx="32" cy="12" r="3.2" fill="#fff7a8" stroke="#b86b00" stroke-width="1.2"/>
    </svg>`,

    swords: `<svg viewBox="0 0 64 64">
      <path d="M12 10 L44 42 L39 47 L9 17 Z" fill="url(#g-chrome)" stroke="#3e4b5e" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M52 10 L20 42 L25 47 L55 17 Z" fill="url(#g-chrome)" stroke="#3e4b5e" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M36 48 L48 36 M43 44 L53 54" stroke="url(#g-gold)" stroke-width="5" stroke-linecap="round"/>
      <path d="M28 48 L16 36 M21 44 L11 54" stroke="url(#g-gold)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="53" cy="54" r="3.2" fill="url(#g-red)"/>
      <circle cx="11" cy="54" r="3.2" fill="url(#g-blue)"/>
    </svg>`,

    guitar: `<svg viewBox="0 0 64 64">
      <path d="M33 29 L53 9 L57 13 L37 33 Z" fill="#c7833a" stroke="#6b3e11" stroke-width="1.6"/>
      <rect x="49" y="6" width="9" height="9" rx="2" transform="rotate(45 53 10)" fill="url(#g-dark)"/>
      <path d="M12 37 C17 31 24 33 28 29 C32 25 36 27 38 31 C40 35 37 40 40 44 C43 48 38 56 30 57 C20 58 9 50 9 43 C9 40 10 38 12 37 Z" fill="url(#g-red)" stroke="#8c0018" stroke-width="2"/>
      <path d="M17 44 C20 39 28 38 33 43 C32 49 23 53 17 49 Z" fill="#ffffff" opacity="0.88" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="22" y1="44" x2="36" y2="30" stroke="#1e2430" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

    skull: `<svg viewBox="0 0 64 64">
      <path d="M32 7 C17 7 9 17 9 30 C9 38 14 43 19 46 V54 C19 56 21 57 24 57 H40 C43 57 45 56 45 54 V46 C50 43 55 38 55 30 C55 17 47 7 32 7 Z" fill="url(#g-chrome)" stroke="#475569" stroke-width="2"/>
      <ellipse cx="29" cy="17" rx="14" ry="7" fill="#ffffff" opacity="0.85"/>
      <circle cx="22" cy="31" r="6.2" fill="#181d29"/>
      <circle cx="42" cy="31" r="6.2" fill="#181d29"/>
      <polygon points="32,37 29,43 35,43" fill="#181d29"/>
      <line x1="26" y1="49" x2="26" y2="56" stroke="#475569" stroke-width="2"/>
      <line x1="32" y1="49" x2="32" y2="56" stroke="#475569" stroke-width="2"/>
      <line x1="38" y1="49" x2="38" y2="56" stroke="#475569" stroke-width="2"/>
    </svg>`,

    drum: `<svg viewBox="0 0 64 64">
      <line x1="12" y1="10" x2="34" y2="25" stroke="#d99b43" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="52" y1="10" x2="30" y2="25" stroke="#d99b43" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="11" y="25" width="42" height="26" rx="6" fill="url(#g-red)" stroke="#8c0018" stroke-width="2"/>
      <path d="M16 28 L24 49 L32 28 L40 49 L48 28" fill="none" stroke="url(#g-gold)" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="32" cy="25" rx="21" ry="7.5" fill="#fffdf5" stroke="#64748b" stroke-width="2"/>
    </svg>`,

    sakura: `<svg viewBox="0 0 64 64">
      <g fill="url(#g-pink)" stroke="#b8146b" stroke-width="1.6">
        <ellipse cx="32" cy="15" rx="8.5" ry="12"/>
        <ellipse cx="48" cy="27" rx="8.5" ry="12" transform="rotate(72 48 27)"/>
        <ellipse cx="42" cy="46" rx="8.5" ry="12" transform="rotate(144 42 46)"/>
        <ellipse cx="22" cy="46" rx="8.5" ry="12" transform="rotate(216 22 46)"/>
        <ellipse cx="16" cy="27" rx="8.5" ry="12" transform="rotate(288 16 27)"/>
      </g>
      <circle cx="32" cy="32" r="7" fill="url(#g-gold)" stroke="#b86b00" stroke-width="1.5"/>
      <circle cx="30" cy="30" r="2.2" fill="#ffffff" opacity="0.8"/>
    </svg>`,

    moon: `<svg viewBox="0 0 64 64">
      <path d="M40 8 C24 9 12 22 13 38 C14 51 25 58 38 57 C45 56 51 52 55 47 C43 49 32 41 31 28 C30 20 34 13 40 8 Z" fill="url(#g-gold)" stroke="#b35f00" stroke-width="2" stroke-linejoin="round"/>
      <path d="M49 14 L51 19 L56 21 L51 23 L49 28 L47 23 L42 21 L47 19 Z" fill="#fff7a8" stroke="#d98700" stroke-width="1"/>
      <circle cx="43" cy="32" r="2.4" fill="#fff7a8"/>
    </svg>`,

    coffee: `<svg viewBox="0 0 64 64">
      <path d="M24 16 Q21 10 25 6 M34 16 Q31 10 35 6" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>
      <path d="M46 28 H52 C57 28 58 39 52 41 H45" fill="none" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M13 24 H47 V43 C47 52 40 57 30 57 C20 57 13 52 13 43 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <ellipse cx="30" cy="24" rx="17" ry="5" fill="#5e351a" stroke="#94a3b8" stroke-width="1.6"/>
      <ellipse cx="21" cy="39" rx="3" ry="9" fill="#e2e8f0" opacity="0.7"/>
    </svg>`,

    cloud: `<svg viewBox="0 0 64 64">
      <path d="M17 48 H48 C55 48 60 43 60 36 C60 30 55 25 49 25 C47 16 39 11 30 11 C21 11 14 17 13 26 C8 27 4 31 4 37 C4 43 10 48 17 48 Z" fill="#ffffff" stroke="#85a6cc" stroke-width="2"/>
      <ellipse cx="29" cy="22" rx="14" ry="7" fill="url(#g-shine)"/>
    </svg>`,

    leaf: `<svg viewBox="0 0 64 64">
      <path d="M12 52 C12 24 28 10 54 10 C54 36 40 52 12 52 Z" fill="url(#g-green)" stroke="#0b5e27" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 54 L42 22" stroke="#d9ffe4" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="34" cy="22" rx="9" ry="3.5" transform="rotate(-35 34 22)" fill="#ffffff" opacity="0.45"/>
    </svg>`,

    butterfly: `<svg viewBox="0 0 64 64">
      <path d="M32 30 C23 12 8 10 7 23 C6 33 17 37 28 35 C18 39 12 49 19 54 C25 58 31 50 32 40 Z" fill="url(#g-blue)" stroke="#08408a" stroke-width="1.8"/>
      <path d="M32 30 C41 12 56 10 57 23 C58 33 47 37 36 35 C46 39 52 49 45 54 C39 58 33 50 32 40 Z" fill="url(#g-pink)" stroke="#9e0e57" stroke-width="1.8"/>
      <ellipse cx="32" cy="34" rx="3.4" ry="15" fill="url(#g-dark)"/>
      <circle cx="17" cy="24" r="3" fill="#ffffff" opacity="0.65"/>
      <circle cx="47" cy="24" r="3" fill="#ffffff" opacity="0.65"/>
    </svg>`,

    gamepad: `<svg viewBox="0 0 64 64">
      <path d="M16 19 H48 C55 19 59 26 58 35 L55 46 C54 51 48 53 44 48 L39 42 H25 L20 48 C16 53 10 51 9 46 L6 35 C5 26 9 19 16 19 Z" fill="url(#g-dark)" stroke="#090c14" stroke-width="2"/>
      <ellipse cx="32" cy="24" rx="18" ry="4" fill="#ffffff" opacity="0.18"/>
      <path d="M19 27 V37 M14 32 H24" stroke="#e2e8f0" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="44" cy="28" r="2.8" fill="url(#g-gold)"/>
      <circle cx="49" cy="32" r="2.8" fill="url(#g-red)"/>
      <circle cx="44" cy="36" r="2.8" fill="url(#g-green)"/>
      <circle cx="39" cy="32" r="2.8" fill="url(#g-blue)"/>
    </svg>`,

    mic: `<svg viewBox="0 0 64 64">
      <path d="M22 39 L10 51 L14 55 L26 43 Z" fill="url(#g-dark)" stroke="#090c14" stroke-width="1.6"/>
      <circle cx="38" cy="26" r="16" fill="url(#g-chrome)" stroke="#475569" stroke-width="2"/>
      <path d="M27 16 L48 37" stroke="#475569" stroke-width="3.2"/>
      <ellipse cx="34" cy="18" rx="6" ry="3.2" transform="rotate(-35 34 18)" fill="#ffffff" opacity="0.82"/>
    </svg>`,

    ghost: `<svg viewBox="0 0 64 64">
      <path d="M14 54 V28 C14 14 22 7 32 7 C42 7 50 14 50 28 V54 L43 49 L36 55 L32 50 L28 55 L21 49 Z" fill="#ffffff" stroke="#859bb8" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="24" cy="27" rx="4" ry="5.2" fill="#1b2233"/><circle cx="23" cy="25.5" r="1.4" fill="#ffffff"/>
      <ellipse cx="40" cy="27" rx="4" ry="5.2" fill="#1b2233"/><circle cx="39" cy="25.5" r="1.4" fill="#ffffff"/>
      <path d="M27 38 Q32 45 37 38 Z" fill="url(#g-pink)" stroke="#9e1455" stroke-width="1.2"/>
    </svg>`,
  };

  /* ---------- Map Any Unicode Emoji (from Moods / Backend) to 2013 Glossy SVG ---------- */
  const UNICODE_TO_2013 = {
    "😎": "cool", "🕶": "cool", "🤩": "star",
    "😍": "heart_eyes", "🥰": "heart_eyes",
    "😜": "wink_tongue", "😝": "wink_tongue", "🤪": "wink_tongue", "😏": "wink_tongue",
    "😄": "happy", "😊": "happy", "😁": "happy", "😃": "happy", "😂": "happy", "🙂": "happy", "🤗": "happy",
    "😢": "sad", "😭": "sad", "🥺": "sad", "😔": "sad", "😞": "sad", "😥": "sad", "😓": "sad", "😟": "sad", "😣": "sad", "😖": "sad",
    "🥳": "party_face", "🎭": "party_face",
    "🎉": "popper", "🎊": "popper",
    "🎆": "fireworks", "🎇": "fireworks",
    "🥂": "champagne", "🍾": "champagne", "🍷": "champagne", "🍸": "champagne", "🍻": "champagne",
    "🎈": "balloon",
    "🪩": "disco", "💃": "disco", "🕺": "disco",
    "⭐": "star", "🌟": "star", "💫": "star",
    "✨": "sparkles", "⚡": "bolt", "🌩": "bolt",
    "🔥": "fire", "🌋": "fire", "🌶": "fire",
    "💥": "boom", "💣": "boom", "💢": "boom",
    "🚀": "rocket", "🏎": "rocket", "🛸": "rocket", "💨": "rocket",
    "🎧": "headphones", "🔊": "headphones", "🔈": "headphones", "📻": "cassette", "📼": "cassette",
    "🎵": "music", "🎶": "music", "🎼": "music", "🎹": "music", "🎻": "music", "🎷": "music", "🎺": "music",
    "🎤": "mic", "🎙": "mic",
    "🎬": "clapper", "🎥": "clapper", "📺": "clapper", "🎞": "clapper",
    "💿": "cd", "📀": "cd",
    "✂": "scissors",
    "💖": "heart_sparkle", "❤": "heart_sparkle", "💘": "heart_sparkle", "💝": "heart_sparkle", "💞": "heart_sparkle", "💕": "heart_sparkle", "💗": "heart_sparkle", "💓": "heart_sparkle", "💌": "heart_sparkle", "💋": "heart_sparkle", "💛": "heart_sparkle", "🧡": "heart_sparkle", "💚": "heart_sparkle", "💙": "heart_sparkle", "💜": "heart_sparkle", "🩷": "heart_sparkle",
    "💔": "broken_heart",
    "🖤": "black_heart", "🤍": "heart_sparkle",
    "🌹": "rose", "🥀": "rose", "🌺": "rose", "🌷": "rose", "💐": "rose",
    "🌸": "sakura", "💮": "sakura", "🏵": "sakura", "🌼": "sakura", "🎌": "sakura",
    "🌧": "rain", "⛈": "rain", "💧": "rain", "💦": "rain", "☔": "rain", "🌊": "rain",
    "☁": "cloud", "🌫": "cloud", "🫧": "cloud",
    "🌙": "moon", "🌛": "moon", "🌜": "moon", "🌌": "moon", "🌃": "moon", "🌑": "moon", "🌉": "moon",
    "☀": "sun", "🌞": "sun", "🌅": "sun", "🌇": "sun", "🌤": "sun",
    "🌈": "rainbow",
    "🕯": "candle",
    "☕": "coffee", "🍵": "coffee", "🧋": "coffee",
    "🌿": "leaf", "🍃": "leaf", "🍀": "leaf", "🌴": "leaf", "🌱": "leaf", "🌵": "leaf",
    "🦋": "butterfly",
    "👑": "crown", "🏆": "crown", "🥇": "crown", "💎": "crown",
    "⚔": "swords", "🗡": "swords", "🛡": "swords",
    "🎸": "guitar", "🤘": "guitar", "🤟": "guitar",
    "💀": "skull", "☠": "skull",
    "🥁": "drum",
    "🎮": "gamepad", "🕹": "gamepad", "👾": "gamepad",
    "👻": "ghost", "🎃": "ghost", "🦇": "ghost", "😈": "ghost",
    "🎄": "xmas_tree", "🎅": "santa_hat", "🎁": "gift", "❄": "snowflake", "☃": "snowman", "⛄": "snowman", "🔔": "bells",
  };

  const MOOD_FALLBACK_2013 = {
    default: ["music", "headphones", "sparkles", "heart_sparkle", "fire", "star", "cd", "cassette"],
    triste: ["sad", "broken_heart", "rose", "rain", "black_heart", "candle", "moon"],
    alegre: ["happy", "popper", "sparkles", "sun", "party_face", "disco", "rainbow", "balloon"],
    epica: ["bolt", "fire", "rocket", "boom", "headphones", "star", "swords", "crown"],
    phonk: ["guitar", "fire", "bolt", "skull", "drum", "cool", "boom"],
    anime: ["sakura", "bolt", "sparkles", "moon", "star", "swords", "butterfly"],
    romantica: ["heart_sparkle", "rose", "heart_eyes", "butterfly", "candle", "sparkles"],
    chill: ["moon", "coffee", "headphones", "cloud", "leaf", "sparkles", "cd"],
  };

  function resolve2013KeyForEmoji(unicodeEmoji, fallbackPool = null) {
    const raw = String(unicodeEmoji || "").trim();
    if (EMOJI_2013[raw]) return raw;
    const clean = raw.replace(/\uFE0F/g, "");
    if (UNICODE_TO_2013[clean]) return UNICODE_TO_2013[clean];
    // Try matching first grapheme / base code point
    const firstChar = Array.from(clean)[0] || "";
    if (UNICODE_TO_2013[firstChar]) return UNICODE_TO_2013[firstChar];
    const pool = fallbackPool || MOOD_FALLBACK_2013[state.activeMood] || MOOD_FALLBACK_2013.default;
    let hash = 0;
    for (let i = 0; i < clean.length; i++) hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
    return pool[hash % pool.length];
  }

  function createBubble2013Html(unicodeEmoji, size = 30) {
    const key = resolve2013KeyForEmoji(unicodeEmoji);
    return createEmojiHTML(key, size, "normal");
  }

  const BASE_STICKER_KEYS = [
    "cool", "heart_eyes", "wink_tongue", "star",
    "headphones", "music", "clapper", "cd",
    "scissors", "heart_sparkle", "fire", "bolt",
    "cassette", "sparkles", "rocket", "check",
  ];
  const XMAS_STICKER_KEYS = ["xmas_tree", "santa_hat", "gift", "snowflake", "snowman", "bells"];
  const NEWYEAR_STICKER_KEYS = ["fireworks", "party_face", "champagne", "popper", "disco", "balloon"];
  let STICKER_KEYS = [...BASE_STICKER_KEYS];

  const PLACEHOLDER_THUMB =
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#1e2747"/><circle cx="160" cy="100" r="36" fill="rgba(255,255,255,0.14)"/><polygon points="150,82 182,100 150,118" fill="#ffd447"/></svg>`
    );

  const MOOD_PROFILES = {
    default: { label: "Mix Musical", badgeEmoji: "🎵", emojis: ["🎵", "🎧", "✨", "💛", "🎶", "🔥", "⭐", "💿"], tint: "#38bdf8", tint2: "#f472b6", speed: 0.95 },
    triste: { label: "Melancólica", badgeEmoji: "😢", emojis: ["😢", "💔", "🥀", "🌧️", "🥺", "💧", "🖤", "🕯️"], tint: "#60a5fa", tint2: "#818cf8", speed: 0.68 },
    alegre: { label: "Alegre", badgeEmoji: "😄", emojis: ["😄", "🎉", "✨", "☀️", "🥳", "💃", "💛", "🌈"], tint: "#fbbf24", tint2: "#f472b6", speed: 1.15 },
    epica: { label: "Épica / EDM", badgeEmoji: "⚡", emojis: ["⚡", "🔥", "🚀", "💥", "🎧", "🌟", "⚔️", "👑"], tint: "#a855f7", tint2: "#38bdf8", speed: 1.22 },
    phonk: { label: "Rock / Phonk", badgeEmoji: "🎸", emojis: ["🎸", "🔥", "⚡", "💀", "🤘", "💥", "🕶️", "🥁"], tint: "#ef4444", tint2: "#a855f7", speed: 1.28 },
    anime: { label: "Anime", badgeEmoji: "🌸", emojis: ["🌸", "⚡", "✨", "🌙", "🎌", "⭐", "💫", "🗡️"], tint: "#e879f9", tint2: "#38bdf8", speed: 1.08 },
    romantica: { label: "Romántica", badgeEmoji: "💖", emojis: ["💖", "🌹", "💘", "💌", "✨", "💞", "🦋", "🕯️"], tint: "#ec4899", tint2: "#fb7185", speed: 0.84 },
    chill: { label: "Chill / Lo-Fi", badgeEmoji: "🌙", emojis: ["🌙", "☕", "🎧", "☁️", "🌿", "✨", "🫧", "💫"], tint: "#2dd4bf", tint2: "#60a5fa", speed: 0.64 },
  };

  const MOOD_KEYWORDS = {
    triste: ["sad", "cry", "pain", "alone", "tears", "broken", "triste", "dolor", "llorar", "desamor", "olvido", "melancol", "nostalgia", "adios", "despedida", "juan gabriel", "jose jose", "alberto cortez", "adele", "billie eilish"],
    romantica: ["love", "amor", "romantic", "beso", "corazon", "enamor", "bachata", "bolero", "balada", "romeo santos", "te amo", "contigo"],
    anime: ["anime", "opening", "ending", "ost", "naruto", "one piece", "demon slayer", "jujutsu", "attack on titan", "shingeki", "dragon ball", "amv", "vocaloid", "hatsune", "lisa"],
    phonk: ["phonk", "rock", "metal", "linkin park", "nirvana", "metallica", "queen", "drift", "hardstyle", "punk", "guitar", "grunge"],
    epica: ["ncs", "edm", "dubstep", "electro", "electronic", "epic", "alan walker", "marshmello", "skrillex", "daft punk", "janji", "heroes tonight", "gaming", "remix", "nightcore"],
    chill: ["lofi", "lo-fi", "chill", "relax", "study", "sleep", "ambient", "acoustic", "acustico", "coffee", "cafe", "piano", "instrumental", "jazz"],
    alegre: ["party", "fiesta", "dance", "cumbia", "salsa", "reggaeton", "perreo", "happy", "summer", "verano", "bad bunny", "marc anthony", "shakira", "karol g", "bailar", "discoteca"],
  };

  function createEmojiHTML(key, size = 24, styleMode = "normal") {
    const svg = EMOJI_2013[key] || EMOJI_2013.star;
    const cls = styleMode === "puffy" ? "e2013 puffy-sticker" : styleMode === "fx" ? "e2013 fx-emoji" : "e2013";
    return `<span class="${cls}" style="width:${size}px;height:${size}px;">${svg}</span>`;
  }

  function hydrateStaticEmojis() {
    document.querySelectorAll("[data-e2013]").forEach((node) => {
      const size = Number(node.dataset.size || 24);
      node.innerHTML = createEmojiHTML(node.dataset.e2013, size, size >= 34 ? "puffy" : "normal");
    });
    document.querySelectorAll(".floating-sticker[data-sticker-key]").forEach((btn) => {
      btn.innerHTML = createEmojiHTML(btn.dataset.stickerKey, 58, "puffy");
    });
  }

  /* ---------- Safe Storage & Remote API Base (Firebase Hosting support) ---------- */
  function safeGet(k, fb) { try { return window.localStorage.getItem(k) || fb; } catch (_) { return fb; } }
  function safeSet(k, v) { try { window.localStorage.setItem(k, v); } catch (_) {} }

  function getApiBase() {
    const raw = (safeGet("papeldrop_api_base", "") || window.PAPELDROP_API_BASE || "").trim();
    return raw.replace(/\/+$/, "");
  }
  function apiUrl(path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    const base = getApiBase();
    return base ? `${base}${path.startsWith("/") ? path : "/" + path}` : path;
  }
  function getMoodEndpointUrl() {
    const cloud = (window.PAPELDROP_MOOD_URL || "").trim();
    return cloud || apiUrl("/api/ai-mood");
  }

  let applyingRemoteSync = false;
  const Cloud = window.PapelDropCloud || null;

  const supportsSavePicker = window.isSecureContext && typeof window.showSaveFilePicker === "function";

  function loadSavedHistory() {
    try {
      const parsed = JSON.parse(safeGet("papeldrop_real_history_v1", "null"));
      if (Array.isArray(parsed)) return parsed.slice(0, 30).map((it) => ({ ...it, liveInSession: false }));
    } catch (_) {}
    return [];
  }

  function saveHistory() {
    const compact = state.history.slice(0, 30).map(({ liveInSession, ...rest }) => rest);
    safeSet("papeldrop_real_history_v1", JSON.stringify(compact));
    if (!applyingRemoteSync && Cloud && Cloud.getUser()) Cloud.pushHistory(compact);
  }

  function loadSavedFavorites() {
    try {
      const parsed = JSON.parse(safeGet("omnidl-favorites", "null"));
      if (Array.isArray(parsed)) return parsed.slice(0, 24);
    } catch (_) {}
    return [];
  }

  function saveFavorites() {
    const trimmed = state.favorites.slice(0, 24);
    safeSet("omnidl-favorites", JSON.stringify(trimmed));
    if (!applyingRemoteSync && Cloud && Cloud.getUser()) Cloud.pushFavorites(trimmed);
  }

  function pushCloudPrefs() {
    if (!applyingRemoteSync && Cloud && Cloud.getUser()) {
      Cloud.pushPrefs({ paper: state.paper, lang: state.lang, holidayMode: state.holidayMode });
    }
  }

  const H = window.PapelDropHolidays || null;
  const I18N = window.PapelDropI18n || null;
  const t = (key, vars) => (I18N ? I18N.t(key, vars) : key);

  const SEASON_CYCLE = ["auto", "xmas", "newyear", "none"];
  function detectCalendarSeason() {
    const d = new Date();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    if (m === 12 && day >= 1 && day <= 26) return "xmas";
    if ((m === 12 && day >= 27) || (m === 1 && day <= 6)) return "newyear";
    return "none";
  }

  function loadPendingLinks() {
    try {
      const parsed = JSON.parse(safeGet("papeldrop_pending_links_v1", "null"));
      if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === "string" && x.trim()).slice(0, 20);
    } catch (_) {}
    return [];
  }

  function savePendingLinks() {
    const clean = state.pendingLinks.slice(0, 20);
    safeSet("papeldrop_pending_links_v1", JSON.stringify(clean));
    if (!applyingRemoteSync && Cloud && Cloud.getUser()) Cloud.pushPending(clean);
  }

  const state = {
    lang: I18N ? I18N.getLang() : "es",
    paper: safeGet("papeldrop13_paper", "escolar"),
    bgMode: safeGet("papeldrop_bg_mode", "auto"),
    seasonPref: safeGet("papeldrop_season_pref", "auto"),
    activeSeason: "none",
    holidayMode: safeGet("papeldrop_holiday_mode", "regional") === "global" ? "global" : "regional",
    holidayOverride: safeGet("papeldrop_holiday_override", "auto"),
    activeHolidayId: "default",
    activeHolidayFaviconUri: "/static/favicon.svg?v=5",
    userRegion: H ? H.detectUserRegion() : { country: "PE", tz: "Local", flag: "🌎", labelEs: "Local", labelEn: "Local", isLatam: true, isLatamEs: true },
    mode: "mp3",
    batchSub: "playlist", // "playlist" | "manual"
    batchFmt: "mp3",
    soundOn: safeGet("papeldrop_sound_on", "true") !== "false",
    downloadsCount: 0,
    embedThumb: safeGet("papeldrop_embed_thumb", "true") !== "false",
    askSave: safeGet("papeldrop_ask_save", "true") !== "false",
    includeSubs: false,
    subEmbedMode: safeGet("papeldrop_sub_mode", "burn") === "soft" ? "soft" : "burn",
    media: null,
    selectedVideoOpt: null,
    selectedAudioOpt: null,
    trimStart: 0,
    trimEnd: 0,
    playlist: null,
    plMode: "mp3",
    plSelectedPreset: null,
    plSelectedIds: new Set(),
    plItemStatuses: {},
    plFilterQuery: "",
    histFilter: "all",
    histQuery: "",
    activePen: "bic-blue",
    history: loadSavedHistory(),
    favorites: loadSavedFavorites(),
    pendingLinks: loadPendingLinks(),
    isOnline: typeof navigator === "undefined" ? true : navigator.onLine !== false,
    maxConcurrentJobs: 3,
    playlistConcurrency: 3,
    aiMoodAvailable: Boolean((window.PAPELDROP_MOOD_URL || "").trim()),
    activeMood: "default",
    activeAiMoodProfile: null,
    aiMoodReqSeq: 0,
    bubblesEnabled: safeGet("omnidl-bubbles", "true") !== "false",
    poppedTotal: Math.max(0, Number(safeGet("omnidl-pops", "0")) || 0),
  };

  // Multi-download parallel queue state (no UI locks!)
  let downloadTasks = [];
  let nextTaskSeq = 1;
  let focusedSingleTaskId = null;
  let focusedPlaylistTaskId = null;
  let trayCollapsed = false;
  let trayDismissed = false;
  let autoDownloadQueue = [];
  let autoDownloadFlushing = false;
  let isAnalyzing = false;

  /* ---------- Web Audio Nostalgic & Crispy Crinkled Paper ASMR ---------- */
  let audioCtx = null;
  function ensureAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playCrispyPaperCrinkle(pan = 0, intensity = 0.9, duration = 0.22, snapRate = 46) {
    if (!state.soundOn) return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const sr = ctx.sampleRate;
      const len = Math.max(256, Math.floor(sr * duration));
      const buf = ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      const snapProb = snapRate / sr;
      const decay = Math.exp(-1 / (sr * 0.0042));
      let env = 0.7;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const macro = Math.sin(Math.PI * Math.pow(t, 0.58)) * (1 - t * 0.35);
        if (Math.random() < snapProb) env = Math.min(1.0, env * 0.35 + 0.65 + Math.random() * 0.35);
        env *= decay;
        data[i] = (Math.random() * 2 - 1) * (env * 0.88 + 0.09) * macro;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 820 + Math.random() * 480;
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2350 + Math.random() * 2700; bp.Q.value = 1.45 + Math.random() * 1.15;
      const shelf = ctx.createBiquadFilter(); shelf.type = "highshelf"; shelf.frequency.value = 5400; shelf.gain.value = 5.5;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.32 * intensity, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      src.connect(hp).connect(bp).connect(shelf).connect(gain);
      if (typeof ctx.createStereoPanner === "function") {
        const panner = ctx.createStereoPanner();
        panner.pan.value = Math.max(-0.85, Math.min(0.85, pan));
        gain.connect(panner).connect(ctx.destination);
      } else {
        gain.connect(ctx.destination);
      }
      src.start(now);
    } catch (_) {}
  }

  function playBubblePopSound() {
    if (!state.soundOn) return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const baseFreq = 290 + Math.random() * 190;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 2.75, now + 0.068);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);

      // Tiny crisp soap-film burst tick
      const snapLen = Math.floor(ctx.sampleRate * 0.022);
      const buf = ctx.createBuffer(1, snapLen, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < snapLen; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (snapLen * 0.25));
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 1800;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.07, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.024);
      src.connect(hp).connect(ng).connect(ctx.destination);
      src.start(now);
    } catch (_) {}
  }

  function playSound(type) {
    if (!state.soundOn) return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      if (type === "pop") {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(340 + Math.random() * 100, now);
        osc.frequency.exponentialRampToValueAtTime(860, now + 0.08);
        g.gain.setValueAtTime(0.11, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.1);
      } else if (type === "firework") {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sine"; osc.frequency.setValueAtTime(190, now); osc.frequency.exponentialRampToValueAtTime(720, now + 0.06);
        g.gain.setValueAtTime(0.16, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(g).connect(ctx.destination); osc.start(now); osc.stop(now + 0.09);
        [784, 987.8, 1174.7, 1568].forEach((freq, i) => {
          const o2 = ctx.createOscillator(), g2 = ctx.createGain();
          o2.type = "triangle"; o2.frequency.setValueAtTime(freq, now + 0.07 + i * 0.055);
          g2.gain.setValueAtTime(0.08, now + 0.07 + i * 0.055); g2.gain.exponentialRampToValueAtTime(0.001, now + 0.07 + i * 0.055 + 0.3);
          o2.connect(g2).connect(ctx.destination); o2.start(now + 0.07 + i * 0.055); o2.stop(now + 0.07 + i * 0.055 + 0.32);
        });
      } else if (type === "jingle") {
        [1046.5, 1318.5, 1568.0, 2093.0].forEach((freq, i) => {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = "sine"; osc.frequency.setValueAtTime(freq, now + i * 0.065);
          g.gain.setValueAtTime(0.08, now + i * 0.065); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.32);
          osc.connect(g).connect(ctx.destination); osc.start(now + i * 0.065); osc.stop(now + i * 0.065 + 0.34);
        });
      } else if (type === "chime") {
        [587.3, 880, 1174.7].forEach((freq, i) => {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = "triangle"; osc.frequency.setValueAtTime(freq, now + i * 0.075);
          g.gain.setValueAtTime(0.11, now + i * 0.075); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.075 + 0.24);
          osc.connect(g).connect(ctx.destination); osc.start(now + i * 0.075); osc.stop(now + i * 0.075 + 0.26);
        });
      } else if (type === "paper") {
        playCrispyPaperCrinkle((Math.random() - 0.5) * 0.3, 0.52, 0.14, 38);
      } else if (type === "rip") {
        playPaperRipSound(ctx, now);
      } else {
        const len = Math.floor(ctx.sampleRate * 0.07);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.32));
        const src = ctx.createBufferSource(); src.buffer = buf;
        const flt = ctx.createBiquadFilter(); flt.type = "bandpass"; flt.frequency.value = type === "snip" ? 2750 : 1650;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.13, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        src.connect(flt).connect(g).connect(ctx.destination); src.start(now);
      }
    } catch (_) {}
  }

  function playPaperRipSound(ctx, now) {
    const sr = ctx.sampleRate;
    // 1) Initial spiral-ring perforation micro-snaps (first 95ms)
    for (let k = 0; k < 5; k++) {
      const t0 = now + k * 0.019 + Math.random() * 0.004;
      const snapLen = Math.floor(sr * 0.016);
      const sBuf = ctx.createBuffer(1, snapLen, sr);
      const sd = sBuf.getChannelData(0);
      for (let i = 0; i < snapLen; i++) {
        sd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (snapLen * 0.22));
      }
      const sSrc = ctx.createBufferSource();
      sSrc.buffer = sBuf;
      const sHp = ctx.createBiquadFilter();
      sHp.type = "highpass";
      sHp.frequency.value = 2600 + k * 360;
      const sGain = ctx.createGain();
      sGain.gain.setValueAtTime(0.11 + k * 0.015, t0);
      sGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.016);
      sSrc.connect(sHp).connect(sGain).connect(ctx.destination);
      sSrc.start(t0);
    }

    // 2) Continuous jagged paper-fiber tear (40ms -> 460ms)
    const ripDur = 0.43;
    const ripLen = Math.floor(sr * ripDur);
    const ripBuf = ctx.createBuffer(1, ripLen, sr);
    const rd = ripBuf.getChannelData(0);
    let lastNoise = 0;
    let fiberPhase = 0;
    for (let i = 0; i < ripLen; i++) {
      const frac = i / ripLen;
      const white = Math.random() * 2 - 1;
      // Slightly colored/crisp derivative texture like real paper fibers
      const crisp = white - 0.35 * lastNoise;
      lastNoise = white;
      // Rapid irregular fiber-snapping grain (~65-95 Hz bursts)
      fiberPhase += (62 + frac * 34) * (2 * Math.PI / sr);
      const grain = 0.42 + 0.58 * Math.pow(Math.max(0, Math.sin(fiberPhase)), 2.2);
      const spike = Math.random() < 0.014 ? 1.85 : 1.0;
      const env =
        frac < 0.08 ? frac / 0.08 :
        frac > 0.80 ? Math.max(0, (1 - frac) / 0.20) :
        0.78 + 0.22 * Math.sin(frac * Math.PI);
      rd[i] = Math.max(-1, Math.min(1, crisp * grain * spike * env));
    }

    const rSrc = ctx.createBufferSource();
    rSrc.buffer = ripBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.35;
    bp.frequency.setValueAtTime(1450, now + 0.035);
    bp.frequency.exponentialRampToValueAtTime(3050, now + 0.23);
    bp.frequency.exponentialRampToValueAtTime(1750, now + 0.44);

    const hs = ctx.createBiquadFilter();
    hs.type = "highshelf";
    hs.frequency.value = 4200;
    hs.gain.value = 6.5;

    const rGain = ctx.createGain();
    rGain.gain.setValueAtTime(0.001, now + 0.03);
    rGain.gain.linearRampToValueAtTime(0.28, now + 0.075);
    rGain.gain.setValueAtTime(0.26, now + 0.36);
    rGain.gain.exponentialRampToValueAtTime(0.001, now + 0.47);

    rSrc.connect(bp).connect(hs).connect(rGain).connect(ctx.destination);
    rSrc.start(now + 0.03);

    // 3) Final crisp pull-free flutter whoosh
    const flLen = Math.floor(sr * 0.14);
    const flBuf = ctx.createBuffer(1, flLen, sr);
    const fd = flBuf.getChannelData(0);
    for (let i = 0; i < flLen; i++) {
      const f = i / flLen;
      fd[i] = (Math.random() * 2 - 1) * Math.sin(f * Math.PI) * Math.exp(-f * 1.9);
    }
    const flSrc = ctx.createBufferSource();
    flSrc.buffer = flBuf;
    const flBp = ctx.createBiquadFilter();
    flBp.type = "bandpass";
    flBp.frequency.value = 640;
    flBp.Q.value = 0.9;
    const flGain = ctx.createGain();
    flGain.gain.setValueAtTime(0.16, now + 0.37);
    flGain.gain.exponentialRampToValueAtTime(0.001, now + 0.51);
    flSrc.connect(flBp).connect(flGain).connect(ctx.destination);
    flSrc.start(now + 0.37);
  }

  /* ---------- DOM Refs ---------- */
  const $ = (id) => document.getElementById(id);
  const el = {
    body: document.body,
    metaTheme: $("meta-theme-color"),
    faviconLink: $("favicon-link"),
    brandLink: $("brand-link"),
    brandIconBox: $("brand-icon-box"),
    btnLangToggle: $("btn-lang-toggle"),
    langLabel: $("lang-label"),
    holidayDrawer: $("holiday-drawer"),
    holidayStatusSub: $("holiday-status-sub"),
    holidayGrid: $("holiday-grid"),
    btnHolidayReset: $("btn-holiday-reset"),
    btnCloseHolidays: $("btn-close-holidays"),
    btnPwaInstall: $("btn-pwa-install"),
    offlineBanner: $("offline-banner"),
    offlineQueueStrip: $("offline-queue-strip"),
    offlineQueueList: $("offline-queue-list"),
    btnClearOfflineQueue: $("btn-clear-offline-queue"),
    btnCloudSync: $("btn-cloud-sync"),
    cloudDrawer: $("cloud-drawer"),
    btnInfoToggle: $("btn-info-toggle"),
    infoDrawer: $("info-drawer"),
    btnCloseInfo: $("btn-close-info"),
    btnFooterInfo: $("btn-footer-info"),
    cloudStatusSub: $("cloud-status-sub"),
    cloudSetupBox: $("cloud-setup-box"),
    cloudSignedOutBox: $("cloud-signed-out-box"),
    cloudSignedInBox: $("cloud-signed-in-box"),
    cloudUserEmail: $("cloud-user-email"),
    btnCloseCloud: $("btn-close-cloud"),
    btnCloudGoogle: $("btn-cloud-google"),
    cloudEmailForm: $("cloud-email-form"),
    cloudEmailInput: $("cloud-email-input"),
    cloudPassInput: $("cloud-pass-input"),
    btnCloudSignup: $("btn-cloud-signup"),
    btnCloudSyncNow: $("btn-cloud-sync-now"),
    btnCloudSignout: $("btn-cloud-signout"),
    cloudApiInput: $("cloud-api-input"),
    btnCloudApiSave: $("btn-cloud-api-save"),
    dlTrayFoot: $("dl-tray-foot"),
    dropOverlay: $("drop-overlay"),
    notebookSheet: $("notebook-sheet"),
    doodleCanvas: $("doodle-canvas"),
    btnDrawToggle: $("btn-draw-toggle"),
    drawDrawer: $("draw-drawer"),
    btnClearDoodle: $("btn-clear-doodle"),
    btnCloseDraw: $("btn-close-draw"),
    ambientBackdrop: $("ambient-backdrop"),
    skyCanvas: $("sky-canvas"),
    btnBgMode: $("btn-bg-mode"),
    bgModeIcon: $("bg-mode-icon"),
    bgModeLabel: $("bg-mode-label"),
    btnSeasonToggle: $("btn-season-toggle"),
    seasonBtnIcon: $("season-btn-icon"),
    seasonDateChip: $("season-date-chip"),
    xmasLightsBar: $("xmas-lights-bar"),
    seasonCanvas: $("season-canvas"),
    queuePillBtn: $("queue-pill-btn"),
    queuePillLabel: $("queue-pill-label"),
    peekingCd: $("peeking-cd"),
    btnPreviewPlay: $("btn-preview-play"),
    previewPlayGlyph: $("preview-play-glyph"),
    previewScrubFill: $("preview-scrub-fill"),
    polaroidScreen: $("polaroid-screen"),
    polaroidPreviewLayer: $("polaroid-preview-layer"),
    polaroidPreviewClose: $("polaroid-preview-close"),
    polaroidVideo: $("polaroid-video"),
    polaroidIframe: $("polaroid-iframe"),
    vpBuffering: $("vp-buffering"),
    vpControls: $("vp-controls"),
    vpSeek: $("vp-seek"),
    vpBuffered: $("vp-buffered"),
    vpFill: $("vp-fill"),
    vpThumb: $("vp-thumb"),
    vpPlay: $("vp-play"),
    vpTime: $("vp-time"),
    vpMute: $("vp-mute"),
    vpVol: $("vp-vol"),
    vpFs: $("vp-fs"),
    polaroidMiniActions: $("polaroid-mini-actions"),
    btnFavSingle: $("btn-fav-single"),
    btnDownloadThumb: $("btn-download-thumb"),
    mediaSourceLink: $("media-source-link"),
    polaroidSubBar: $("polaroid-sub-bar"),
    subtitleLangSelect: $("subtitle-lang-select"),
    subDropdown: $("sub-dropdown"),
    subDropdownTrigger: $("sub-dropdown-trigger"),
    subDropdownLabel: $("sub-dropdown-label"),
    subDropdownMenu: $("sub-dropdown-menu"),
    btnDownloadSub: $("btn-download-sub"),
    linkedPlRibbon: $("linked-pl-ribbon"),
    btnLoadLinkedPl: $("btn-load-linked-pl"),
    quickChipsBar: $("quick-chips-bar"),
    quickChipsLabel: $("quick-chips-label"),
    quickChipsList: $("quick-chips-list"),
    emptyMediaCard: $("empty-media-card"),
    eqBars: document.querySelector(".eq-bars"),
    tabPillMp3: $("tab-pill-mp3"),
    tabPillMp4: $("tab-pill-mp4"),
    workbenchCard: $("workbench-card"),
    singlePanel: $("single-mode-panel"),
    batchPanel: $("batch-mode-panel"),
    urlForm: $("url-form"),
    urlInput: $("url-input"),
    detectedIcon: $("detected-platform-icon"),
    btnClearUrl: $("btn-clear-url"),
    btnPasteUrl: $("btn-paste-url"),
    btnAnalyze: $("btn-analyze"),
    btnAnalyzeText: $("btn-analyze-text"),
    errorNote: $("paper-error-note"),
    errorText: $("paper-error-text"),
    errorClose: $("paper-error-close"),
    searchSheet: $("search-results-sheet"),
    searchTitle: $("search-results-title"),
    searchGrid: $("search-results-grid"),
    btnCloseSearch: $("btn-close-search"),
    ticket: $("media-ticket"),
    coverArt: $("cover-art"),
    platformBadge: $("media-platform-badge"),
    durationBadge: $("media-duration-badge"),
    author: $("media-author"),
    views: $("media-views"),
    modeHelperChip: $("mode-helper-chip"),
    filenameInput: $("filename-input"),
    fileExtStamp: $("file-ext-stamp"),
    qualityHeading: $("quality-heading"),
    codecLabel: $("codec-label"),
    qualityGrid: $("quality-grid"),
    trimStart: $("trim-start"),
    trimEnd: $("trim-end"),
    trimStartInput: $("trim-start-input"),
    trimEndInput: $("trim-end-input"),
    trimReadout: $("trim-readout"),
    btnResetTrim: $("btn-reset-trim"),
    trimStampWrap: $("trim-stamp-wrap"),
    btnStampStart: $("btn-stamp-start"),
    btnStampEnd: $("btn-stamp-end"),
    rulerFill: $("ruler-fill"),
    extrasRow: $("extras-row"),
    sizeEstimate: $("size-estimate"),
    btnDownload: $("btn-download"),
    downloadBtnIcon: $("download-btn-icon"),
    downloadBtnText: $("download-btn-text"),
    receiptProgress: $("receipt-progress"),
    receiptStep: $("receipt-step"),
    receiptPct: $("receipt-pct"),
    receiptBarFill: $("receipt-bar-fill"),
    receiptStats: $("receipt-stats"),
    btnCancelSingle: $("btn-cancel-single"),
    manualDownloadLink: $("manual-download-link"),
    rubberStamp: $("rubber-stamp"),
    // Playlist / Mixtape
    batchPlaylistPane: $("batch-playlist-pane"),
    batchManualPane: $("batch-manual-pane"),
    plUrlForm: $("pl-url-form"),
    plUrlInput: $("pl-url-input"),
    btnPlAnalyze: $("btn-pl-analyze"),
    btnPlAnalyzeText: $("btn-pl-analyze-text"),
    plLiveCard: $("pl-live-card"),
    plThumb: $("pl-thumb"),
    plPlatformPill: $("pl-platform-pill"),
    plCountPill: $("pl-count-pill"),
    plDurationPill: $("pl-duration-pill"),
    plMoodPill: $("pl-mood-pill"),
    btnFavPl: $("btn-fav-pl"),
    plTitle: $("pl-title"),
    plUploader: $("pl-uploader"),
    plUnavailableWrap: $("pl-unavailable-wrap"),
    plUnavailToggle: $("pl-unavail-toggle"),
    plUnavailSummary: $("pl-unavail-summary"),
    plUnavailList: $("pl-unavail-list"),
    plEmbedThumb: $("pl-embed-thumb"),
    plAskSaveWrap: $("pl-ask-save-wrap"),
    plAskSave: $("pl-ask-save"),
    plPresetGrid: $("pl-preset-grid"),
    plSelectedCount: $("pl-selected-count"),
    plSelectAll: $("pl-select-all"),
    plSelectNone: $("pl-select-none"),
    plFilterInput: $("pl-filter-input"),
    plItemsList: $("pl-items-list"),
    plEstimateLine: $("pl-estimate-line"),
    plParallelLabel: $("pl-parallel-label"),
    btnPlDownload: $("btn-pl-download"),
    btnPlDownloadText: $("btn-pl-download-text"),
    plProgressBox: $("pl-progress-box"),
    plProgressStage: $("pl-progress-stage"),
    plProgressPct: $("pl-progress-pct"),
    plProgressFill: $("pl-progress-fill"),
    plProgressStats: $("pl-progress-stats"),
    btnPlCancel: $("btn-pl-cancel"),
    plManualDownload: $("pl-manual-download"),
    plRubberStamp: $("pl-rubber-stamp"),
    plFailedBox: $("pl-failed-box"),
    plFailedHead: $("pl-failed-head"),
    plFailedList: $("pl-failed-list"),
    batchTextarea: $("batch-textarea"),
    batchChecklist: $("batch-checklist"),
    batchSummary: $("batch-summary"),
    btnBatchRun: $("btn-batch-run"),
    // History & UI Controls
    historyList: $("history-list"),
    historyEmpty: $("history-empty"),
    historyCountBadge: $("history-count-badge"),
    histFavCount: $("hist-fav-count"),
    historySearch: $("history-search"),
    odometerDigits: $("odometer-digits"),
    btnClearHistory: $("btn-clear-history"),
    btnSound: $("btn-sound"),
    soundLabel: $("sound-label"),
    btnStickers: $("btn-stickers"),
    stickerDrawer: $("sticker-drawer"),
    stickerPalette: $("sticker-palette"),
    stickerLayer: $("sticker-layer"),
    btnRainEmojis: $("btn-rain-emojis"),
    btnClearStickers: $("btn-clear-stickers"),
    btnCloseStickers: $("btn-close-stickers"),
    // Floating Parallel Download Tray
    dlTray: $("dl-tray"),
    dlTrayHead: $("dl-tray-head"),
    dlTraySummary: $("dl-tray-summary"),
    dlTrayClear: $("dl-tray-clear"),
    dlTrayToggle: $("dl-tray-toggle"),
    dlTrayClose: $("dl-tray-close"),
    dlTrayMiniFill: $("dl-tray-mini-fill"),
    dlTrayBody: $("dl-tray-body"),
    dlTrayMaxSlots: $("dl-tray-max-slots"),
    toast: $("toast"),
    fxLayer: $("fx-layer"),
    // Poppable Mood Bubbles & AI Vibe Drawer
    bubbleLayer: $("emoji-bubble-layer"),
    btnBubblesToggle: $("btn-bubbles-toggle"),
    bubbleMoodEmoji: $("bubble-mood-emoji"),
    bubblePopCount: $("bubble-pop-count"),
    bubbleDrawer: $("bubble-drawer"),
    bubbleVibeStatus: $("bubble-vibe-status"),
    bubbleDrawerPops: $("bubble-drawer-pops"),
    btnBubblesWave: $("btn-bubbles-wave"),
    btnBubblesPower: $("btn-bubbles-power"),
    btnCloseBubbles: $("btn-close-bubbles"),
    moodChipAi: $("mood-chip-ai"),
  };

  /* ---------- Utilities ---------- */
  const prefersReducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MAX_FX_NODES = 180;

  function formatTime(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function parseTimeString(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;
    if (/^\d+$/.test(s)) return Number(s);
    const parts = s.split(":").map((p) => Number(p.trim()));
    if (parts.some((n) => Number.isNaN(n) || n < 0)) return null;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return null;
  }

  function formatRelativeTime(ts, fallbackText = "") {
    const n = Number(ts);
    if (!n || Number.isNaN(n)) return fallbackText || (state.lang === "en" ? "Saved" : "Guardado");
    const diffSec = Math.max(0, Math.floor((Date.now() - n) / 1000));
    if (diffSec < 45) return t("time_now");
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return t("time_min", { n: diffMin });
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return t("time_hr", { n: diffHr });
    const diffDays = Math.floor(diffHr / 24);
    if (diffDays === 1) return t("time_yesterday");
    if (diffDays < 7) return t("time_days", { n: diffDays });
    try {
      return new Date(n).toLocaleDateString(state.lang === "en" ? "en-US" : "es-ES", { day: "numeric", month: "short" });
    } catch (_) {
      return fallbackText || (state.lang === "en" ? "Saved" : "Guardado");
    }
  }

  function escapeHtml(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function looksLikeUrl(text) {
    const t = String(text || "").trim();
    if (!t || /\s/.test(t)) return false;
    return /^https?:\/\//i.test(t) || /^(www\.|m\.)?(youtube\.com|youtu\.be|music\.youtube\.com|open\.spotify\.com|tiktok\.com|vm\.tiktok\.com|instagram\.com|facebook\.com|fb\.watch|pinterest\.com|pin\.it|snapchat\.com|x\.com|twitter\.com|kwai\.com|k\.kwai\.com|s\.kw\.ai|kwai-video\.com|threads\.net|threads\.com|dailymotion\.com|dai\.ly|soundcloud\.com|bsky\.app|ok\.ru|vimeo\.com|twitch\.tv|reddit\.com|bilibili\.com|kick\.com)/i.test(t);
  }

  function normalizeUrlInput(raw) {
    const t = String(raw || "").trim();
    if (!t) return "";
    if (/^https?:\/\//i.test(t)) return t;
    if (looksLikeUrl(t)) return "https://" + t;
    return t;
  }

  function platformIconFor(platformOrUrl) {
    const s = String(platformOrUrl || "").toLowerCase();
    if (s.includes("spotify") || s.includes("soundcloud")) return "headphones";
    if (s.includes("tiktok")) return "music";
    if (s.includes("instagram")) return "heart_sparkle";
    if (s.includes("pinterest") || s.includes("pin.it")) return "pin";
    if (s.includes("snapchat") || s.includes("bsky") || s.includes("bluesky")) return "sparkles";
    if (s.includes("kwai") || s.includes("kw.ai")) return "fire";
    if (s.includes("twitter") || s.includes("x.com")) return "bolt";
    if (s.includes("youtu") || s.includes("facebook") || s.includes("fb.watch") || s.includes("ok.ru") || s.includes("odnoklassniki")) return "clapper";
    if (s.includes("vimeo") || s.includes("dailymotion")) return "star";
    return "link";
  }

  function resolveFastThumbUrl(url) {
    if (!url) return PLACEHOLDER_THUMB;
    if (/^data:|^blob:|^\//.test(url)) return url;
    if (/ytimg\.com|googleusercontent\.com|scdn\.co|sndcdn\.com/i.test(url)) return url;
    return apiUrl(`/api/thumbnail?url=${encodeURIComponent(url)}`);
  }

  function formatApproxBytes(bytes) {
    if (!bytes || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    if (mb >= 1024) return `~${(mb / 1024).toFixed(1)} GB`;
    if (mb < 1) return `~${Math.max(120, Math.round(bytes / 1024))} KB`;
    return `~${mb.toFixed(1)} MB`;
  }

  function formatApproxSeconds(sec) {
    if (!sec || sec <= 0) return "";
    const total = Math.max(4, Math.round(sec));
    if (total < 60) return `~${total}s`;
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return `~${h}h ${String(m).padStart(2, "0")}m`;
    return s >= 10 && m < 10 ? `~${m}m ${String(s).padStart(2, "0")}s` : `~${m}m`;
  }

  function sanitizeSuggestedName(name, extWithDot) {
    const clean = String(name || "descarga").replace(/[<>:"/\\|?*\x00-\x1f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 95) || "descarga";
    const ext = extWithDot.startsWith(".") ? extWithDot : `.${extWithDot}`;
    return clean.toLowerCase().endsWith(ext.toLowerCase()) ? clean : `${clean}${ext}`;
  }

  function showError(msg) {
    if (!el.errorNote || !el.errorText) return;
    el.errorText.textContent = msg;
    el.errorNote.hidden = false;
  }

  function hideError() {
    if (el.errorNote) el.errorNote.hidden = true;
  }

  let toastTimer = null;
  function showToast(msg, emojiKey = "sparkles") {
    el.toast.innerHTML = `${createEmojiHTML(emojiKey, 20)}<span>${escapeHtml(msg)}</span>`;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.toast.hidden = true; }, 2800);
  }

  function scrollCardToCenter(node) {
    if (!node) return;
    setTimeout(() => {
      try {
        node.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (_) {}
    }, 90);
  }

  function spawnConfetti(originEl) {
    if (prefersReducedMotion() || !originEl) return;
    if (el.fxLayer.childElementCount > MAX_FX_NODES) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const keys = state.activeSeason === "xmas"
      ? ["xmas_tree", "gift", "snowflake", "santa_hat", "bells", "snowman", "star", "sparkles"]
      : state.activeSeason === "newyear"
        ? ["fireworks", "party_face", "champagne", "popper", "disco", "balloon", "star", "sparkles"]
        : state.mode === "mp4"
          ? ["clapper", "fire", "star", "cool", "sparkles", "rocket"]
          : ["headphones", "music", "cd", "heart_eyes", "heart_sparkle", "wink_tongue"];
    const frag = document.createDocumentFragment();
    const nodes = [];
    for (let i = 0; i < 14; i++) {
      const node = document.createElement("div");
      node.className = "confetti-item";
      node.innerHTML = createEmojiHTML(keys[i % keys.length], 32, "fx");
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
      const dist = 75 + Math.random() * 125;
      node.style.left = `${cx - 16}px`;
      node.style.top = `${cy - 16}px`;
      node.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      node.style.setProperty("--dy", `${Math.sin(angle) * dist - 50}px`);
      node.style.setProperty("--dr", `${(Math.random() - 0.5) * 320}deg`);
      frag.appendChild(node);
      nodes.push(node);
    }
    el.fxLayer.appendChild(frag);
    setTimeout(() => nodes.forEach((n) => n.remove()), 1250);
  }

  function triggerEmojiRain() {
    if (prefersReducedMotion()) { showToast("Animaciones reducidas activadas", "cool"); return; }
    if (state.activeSeason === "xmas") playSound("jingle");
    else if (state.activeSeason === "newyear") playSound("firework");
    playCrispyPaperCrinkle(-0.35, 1.0, 0.42, 54);
    setTimeout(() => playCrispyPaperCrinkle(0.35, 0.9, 0.38, 52), 95);

    const TOTAL_DROPS = 52;
    const pool = state.activeSeason === "xmas"
      ? [...XMAS_STICKER_KEYS, ...XMAS_STICKER_KEYS, ...BASE_STICKER_KEYS]
      : state.activeSeason === "newyear"
        ? [...NEWYEAR_STICKER_KEYS, ...NEWYEAR_STICKER_KEYS, ...BASE_STICKER_KEYS]
        : STICKER_KEYS;
    for (let i = 0; i < TOTAL_DROPS; i++) {
      const delay = Math.floor(i * 34 + Math.random() * 55);
      setTimeout(() => {
        if (el.fxLayer.childElementCount > MAX_FX_NODES) return;
        const key = pool[Math.floor(Math.random() * pool.length)];
        const size = Math.round(28 + Math.random() * 24);
        const dur = (1.55 + Math.random() * 1.2).toFixed(2);
        const leftVw = Math.random() * 96;
        const driftPx = Math.round((Math.random() - 0.5) * 90);
        const drop = document.createElement("div");
        drop.className = "rain-item";
        drop.style.width = `${size}px`;
        drop.style.height = `${size}px`;
        drop.style.left = `${leftVw}vw`;
        drop.style.setProperty("--dur", `${dur}s`);
        drop.style.setProperty("--drift", `${driftPx}px`);
        drop.style.setProperty("--dr", `${(Math.random() - 0.5) * 420}deg`);
        drop.innerHTML = createEmojiHTML(key, size, "fx");
        el.fxLayer.appendChild(drop);
        if (i % 2 === 0) {
          const pan = ((leftVw / 100) * 2 - 1) * 0.85;
          playCrispyPaperCrinkle(pan, 0.42 + Math.random() * 0.34, 0.14 + Math.random() * 0.1, 56);
        }
        setTimeout(() => drop.remove(), Number(dur) * 1000 + 120);
      }, delay);
    }
    showToast("¡Lluvia de stickers! ✨", "heart_eyes");
  }

  /* ---------- Musical Vibe Detection (Polaroid & Playlist Badges) ---------- */
  function detectMusicMood(parts) {
    const raw = [parts.title || "", parts.uploader || "", ...(Array.isArray(parts.extra) ? parts.extra : [])]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    let best = "default";
    let bestScore = 0;
    for (const [mood, words] of Object.entries(MOOD_KEYWORDS)) {
      let score = 0;
      for (const w of words) {
        if (raw.includes(w)) score += w.includes(" ") ? 3 : 1;
      }
      if (score > bestScore) { bestScore = score; best = mood; }
    }
    return best;
  }

  function samplePlaylistItems(items, maxCount = 18) {
    const list = Array.isArray(items) ? items : [];
    if (!list.length) return [];
    const picked = [];
    if (list.length <= maxCount) {
      for (const it of list) picked.push(it);
    } else {
      const seen = new Set();
      for (let i = 0; i < maxCount; i++) {
        const idx = Math.round((i * (list.length - 1)) / Math.max(1, maxCount - 1));
        if (!seen.has(idx)) { seen.add(idx); picked.push(list[idx]); }
      }
    }
    return picked
      .map((it) => {
        const t = String(it && it.title ? it.title : "").trim();
        if (!t) return "";
        const artist = String(it && it.uploader ? it.uploader : "").replace(/\s*-\s*Topic$/i, "").trim();
        return artist && !t.toLowerCase().includes(artist.toLowerCase()) ? `${t} - ${artist}` : t;
      })
      .filter(Boolean);
  }

  /* ---------- Poppable Mood-Reactive Emoji Bubbles Physics Engine ---------- */
  const activeBubbles = [];
  let bubbleRafId = null;
  let lastBubbleFrame = 0;
  let bubbleRefillTimerId = null;
  let pendingWaveTimeouts = [];

  function getCurrentMoodProfile(moodKey = null) {
    const key = moodKey || state.activeMood || "default";
    if (key === "ai" && state.activeAiMoodProfile && Array.isArray(state.activeAiMoodProfile.emojis) && state.activeAiMoodProfile.emojis.length > 0) {
      return state.activeAiMoodProfile;
    }
    return MOOD_PROFILES[key] || MOOD_PROFILES.default;
  }

  function getTargetBubbleCount() {
    const w = window.innerWidth;
    if (w < 1200) return 4;
    return 8;
  }

  function formatCompactCount(raw) {
    const n = Math.max(0, Math.floor(Number(raw) || 0));
    if (n < 1000) return String(n);
    const units = [
      { v: 1e12, s: "T" },
      { v: 1e9, s: "B" },
      { v: 1e6, s: "M" },
      { v: 1e3, s: "k" },
    ];
    for (const u of units) {
      if (n >= u.v) {
        const scaled = n / u.v;
        if (scaled >= 100) return `${Math.floor(scaled)}${u.s}`;
        const floored = Math.floor(scaled * 10) / 10;
        const text = floored % 1 === 0 ? String(floored) : floored.toFixed(1);
        return `${text}${u.s}`;
      }
    }
    return String(n);
  }

  function syncPopCounters(bump = false) {
    const exact = Math.max(0, Math.floor(Number(state.poppedTotal) || 0));
    if (el.bubblePopCount) el.bubblePopCount.textContent = formatCompactCount(exact);
    if (el.bubbleDrawerPops) el.bubbleDrawerPops.textContent = exact.toLocaleString("en-US");
    if (el.btnBubblesToggle && state.bubblesEnabled) {
      const profile = getCurrentMoodProfile();
      const isEn = state.lang === "en";
      const moodName = profile.isAi ? profile.label : t(`vibe_${state.activeMood}`) || profile.label;
      el.btnBubblesToggle.title = isEn
        ? `Bubbles: ${moodName} · ${exact.toLocaleString("en-US")} popped · Click for options`
        : `Burbujas: ${moodName} · ${exact.toLocaleString("en-US")} reventadas · Clic para opciones`;
    }
    if (bump && el.btnBubblesToggle) {
      el.btnBubblesToggle.classList.remove("pop-bump");
      void el.btnBubblesToggle.offsetWidth;
      el.btnBubblesToggle.classList.add("pop-bump");
    }
  }

  function syncBubbleControlsUI() {
    const profile = getCurrentMoodProfile();
    const isEn = state.lang === "en";
    const moodName = profile.isAi ? profile.label : t(`vibe_${state.activeMood}`) || profile.label;
    if (el.bubbleMoodEmoji) {
      el.bubbleMoodEmoji.innerHTML = state.bubblesEnabled
        ? createBubble2013Html(profile.badgeEmoji || "🎵", 18)
        : createEmojiHTML("sparkles", 17);
    }
    if (el.btnBubblesToggle) {
      el.btnBubblesToggle.classList.toggle("is-bubbles-on", state.bubblesEnabled);
      el.btnBubblesToggle.title = state.bubblesEnabled
        ? (isEn
          ? `Bubbles: ${moodName} · ${state.poppedTotal.toLocaleString("en-US")} popped · Click for options`
          : `Burbujas: ${moodName} · ${state.poppedTotal.toLocaleString("en-US")} reventadas · Clic para opciones`)
        : (isEn ? "Bubbles paused · Click to enable" : "Burbujas pausadas · Clic para activar");
    }
    if (el.btnBubblesPower) {
      el.btnBubblesPower.setAttribute("aria-pressed", String(state.bubblesEnabled));
      el.btnBubblesPower.textContent = state.bubblesEnabled ? t("bubble_on") : t("bubble_off");
    }
    if (el.moodChipAi) {
      const hasAi = Boolean(state.activeAiMoodProfile && state.activeAiMoodProfile.emojis && state.activeAiMoodProfile.emojis.length);
      el.moodChipAi.hidden = !hasAi;
      if (hasAi) el.moodChipAi.textContent = `${state.activeAiMoodProfile.badgeEmoji || "✨"} ${state.activeAiMoodProfile.label}`;
    }
    if (el.bubbleVibeStatus) {
      const emojiPreview = (profile.emojis || []).slice(0, 6).join(" ");
      const note = isEn ? " · Matches your music" : " · Cambia según tu música";
      el.bubbleVibeStatus.textContent = `${moodName} (${emojiPreview})${note}`;
    }
    document.querySelectorAll(".mood-chip[data-pick-mood]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.pickMood === state.activeMood);
    });
  }

  function pickBubbleSlot(size, startAnywhere = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const sheetRect = el.notebookSheet ? el.notebookSheet.getBoundingClientRect() : null;
    const pad = 10;
    const leftSpace = sheetRect ? Math.floor(sheetRect.left - pad * 2) : 0;
    const rightSpace = sheetRect ? Math.floor(w - sheetRect.right - pad * 2) : 0;
    const hasSideGutters = leftSpace >= size + 8 && rightSpace >= size + 8;

    // Balance left and right gutters evenly so both margins frame the notebook harmoniously!
    const leftCount = activeBubbles.filter((b) => b.side === "left").length;
    const rightCount = activeBubbles.filter((b) => b.side === "right").length;
    const preferredSide = leftCount < rightCount ? "left" : rightCount < leftCount ? "right" : (Math.random() < 0.5 ? "left" : "right");

    const buildRange = (side) => {
      if (hasSideGutters) {
        if (side === "left") {
          const minX = pad;
          const maxX = Math.max(minX, Math.floor(sheetRect.left - size - pad));
          return { side: "left", minX, maxX };
        }
        const minX = Math.min(w - size - pad, Math.ceil(sheetRect.right + pad));
        const maxX = Math.max(minX, w - size - pad);
        return { side: "right", minX, maxX };
      }
      // On narrow screens, hug extreme left/right viewport edges so center inputs stay clear
      if (side === "left") return { side: "left", minX: 6, maxX: Math.min(22, Math.max(6, w * 0.08)) };
      const rMax = Math.max(6, w - size - 6);
      const rMin = Math.max(6, rMax - Math.min(16, w * 0.06));
      return { side: "right", minX: rMin, maxX: rMax };
    };

    const range = buildRange(preferredSide);
    const minDist = size * 1.48;
    let best = null;
    let bestClearance = -1;

    for (let attempt = 0; attempt < 8; attempt++) {
      const baseX = range.minX + Math.random() * Math.max(0, range.maxX - range.minX);
      const startY = startAnywhere
        ? 92 + Math.random() * Math.max(180, h - 180)
        : h + size + Math.random() * 88;
      let nearest = Infinity;
      for (const other of activeBubbles) {
        const d = Math.hypot((other.x || other.baseX) - baseX, other.y - startY);
        if (d < nearest) nearest = d;
      }
      if (nearest >= minDist) {
        return { ...range, baseX, startY, hasSideGutters };
      }
      if (nearest > bestClearance) {
        bestClearance = nearest;
        best = { ...range, baseX, startY, hasSideGutters };
      }
    }
    return best || { ...range, baseX: range.minX, startY: h + size + 24, hasSideGutters };
  }

  function spawnPopBurst(cx, cy, color, color2) {
    if (!el.bubbleLayer) return;
    const c1 = color || "#38bdf8";
    const c2 = color2 || "#f472b6";
    const palette = [c1, c2, "#ffd93b", "#ffffff"];

    // Crisp double soap-ring ripple
    const outer = document.createElement("span");
    outer.className = "pop-ring-outer";
    outer.style.left = `${cx}px`;
    outer.style.top = `${cy}px`;
    outer.style.setProperty("--pop-color", c1);
    el.bubbleLayer.appendChild(outer);
    setTimeout(() => outer.remove(), 380);

    const inner = document.createElement("span");
    inner.className = "pop-ring-inner";
    inner.style.left = `${cx}px`;
    inner.style.top = `${cy}px`;
    inner.style.setProperty("--pop-color", c2);
    el.bubbleLayer.appendChild(inner);
    setTimeout(() => inner.remove(), 490);

    // 6 rotating mini paper-confetti pieces (100% PapelDrop craft feel!)
    for (let i = 0; i < 6; i++) {
      const piece = document.createElement("span");
      piece.className = "pop-confetti";
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.45;
      const dist = 24 + Math.random() * 30;
      piece.style.left = `${cx}px`;
      piece.style.top = `${cy}px`;
      piece.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
      piece.style.setProperty("--dy", `${(Math.sin(angle) * dist - 10).toFixed(1)}px`);
      piece.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 340)}deg`);
      piece.style.setProperty("--pc-c", palette[i % palette.length]);
      el.bubbleLayer.appendChild(piece);
      setTimeout(() => piece.remove(), 590);
    }

    // 4 crisp 4-point sparkles
    for (let i = 0; i < 4; i++) {
      const star = document.createElement("span");
      star.className = "pop-star";
      star.textContent = "✦";
      const angle = (Math.PI * 2 * i) / 4 + 0.4 + (Math.random() - 0.5) * 0.4;
      const dist = 22 + Math.random() * 24;
      star.style.left = `${cx}px`;
      star.style.top = `${cy}px`;
      star.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
      star.style.setProperty("--dy", `${(Math.sin(angle) * dist).toFixed(1)}px`);
      star.style.setProperty("--pc-c", i % 2 === 0 ? "#ffd93b" : c1);
      el.bubbleLayer.appendChild(star);
      setTimeout(() => star.remove(), 510);
    }

    // Clean handwritten "+1" pop float
    const txt = document.createElement("span");
    txt.className = "pop-float-text";
    txt.textContent = "+1";
    txt.style.left = `${cx}px`;
    txt.style.top = `${cy}px`;
    txt.style.setProperty("--pop-color", c1);
    el.bubbleLayer.appendChild(txt);
    setTimeout(() => txt.remove(), 620);
  }

  function spawnSingleBubble(startAnywhere = false, forcedMood = null) {
    if (!el.bubbleLayer || !state.bubblesEnabled) return;
    const maxCap = getTargetBubbleCount() + 3;
    if (activeBubbles.length >= maxCap) return;

    const profile = getCurrentMoodProfile(forcedMood);
    const emojis = profile.emojis && profile.emojis.length ? profile.emojis : MOOD_PROFILES.default.emojis;
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const bTint = profile.tint || "#38bdf8";
    const bTint2 = profile.tint2 || "#f472b6";
    const isNarrow = window.innerWidth < 1200;
    const size = Math.round((isNarrow ? 38 : 44) + Math.random() * (isNarrow ? 8 : 11));
    const slot = pickBubbleSlot(size, startAnywhere);
    const gutterWidth = Math.max(0, slot.maxX - slot.minX);
    const safeSway = slot.hasSideGutters ? Math.min(11, Math.max(3, gutterWidth * 0.34)) : 4;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emoji-bubble";
    btn.tabIndex = -1;
    btn.setAttribute("aria-label", `Reventar burbuja ${emoji}`);
    btn.style.setProperty("--b-size", `${size}px`);
    btn.style.setProperty("--b-tint", bTint);
    btn.style.setProperty("--b-tint2", bTint2);
    const glyphSize = Math.round(size * 0.62);
    btn.innerHTML = `<span class="emoji-bubble-glyph">${createBubble2013Html(emoji, glyphSize)}</span>`;

    const bObj = {
      el: btn,
      side: slot.side,
      minX: slot.minX,
      maxX: slot.maxX,
      maxOpacity: slot.hasSideGutters ? 0.94 : 0.78,
      baseX: slot.baseX,
      x: slot.baseX,
      y: slot.startY,
      size,
      vy: (28 + Math.random() * 22) * (Number(profile.speed) || 1.0),
      swayAmp: safeSway,
      swaySpeed: 0.65 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
      tiltAmp: 4 + Math.random() * 5,
      emoji,
      tint: bTint,
      tint2: bTint2,
      popped: false,
    };

    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (bObj.popped) return;
      bObj.popped = true;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const idx = activeBubbles.indexOf(bObj);
      if (idx >= 0) activeBubbles.splice(idx, 1);

      // Tactile 120ms snap-pop animation before removing node!
      btn.classList.add("is-popping");
      btn.style.transform = `translate3d(${bObj.x.toFixed(1)}px, ${bObj.y.toFixed(1)}px, 0) scale(1.42)`;
      setTimeout(() => btn.remove(), 125);

      playBubblePopSound();
      spawnPopBurst(cx, cy, bObj.tint, bObj.tint2);
      state.poppedTotal += 1;
      safeSet("omnidl-pops", String(state.poppedTotal));
      syncPopCounters(true);
      if (!applyingRemoteSync && Cloud && Cloud.getUser()) Cloud.pushPoppedTotal(state.poppedTotal);
      checkBubbleReplenish();
    });

    btn.style.transform = `translate3d(${slot.baseX.toFixed(1)}px, ${slot.startY.toFixed(1)}px, 0)`;
    el.bubbleLayer.appendChild(btn);
    activeBubbles.push(bObj);
  }

  function spawnBubbleWave(count = 6, spreadMs = 1250, startAnywhere = false) {
    if (!state.bubblesEnabled) return;
    for (let i = 0; i < count; i++) {
      const delay = Math.round((spreadMs / Math.max(1, count)) * i + Math.random() * 130);
      const tid = setTimeout(() => {
        spawnSingleBubble(startAnywhere);
      }, delay);
      pendingWaveTimeouts.push(tid);
    }
  }

  function trimStaleBubbles(keepCount = 3) {
    for (const tid of pendingWaveTimeouts) clearTimeout(tid);
    pendingWaveTimeouts = [];
    while (activeBubbles.length > keepCount) {
      const old = activeBubbles.shift();
      if (old && old.el) old.el.remove();
    }
  }

  function checkBubbleReplenish() {
    if (!state.bubblesEnabled) return;
    const target = getTargetBubbleCount();
    const lowMark = Math.max(3, Math.floor(target * 0.45));
    if (activeBubbles.length <= lowMark) {
      const toSpawn = Math.max(4, target - activeBubbles.length);
      spawnBubbleWave(toSpawn, 1150, false);
    }
  }

  function clearAllBubbles() {
    for (const tid of pendingWaveTimeouts) clearTimeout(tid);
    pendingWaveTimeouts = [];
    for (const b of activeBubbles) b.el.remove();
    activeBubbles.length = 0;
  }

  function bubbleLoop(now) {
    if (!state.bubblesEnabled || document.hidden) {
      bubbleRafId = null;
      return;
    }
    const dt = lastBubbleFrame ? Math.min(0.05, (now - lastBubbleFrame) / 1000) : 0.016;
    lastBubbleFrame = now;
    const t = now / 1000;
    const maxW = window.innerWidth;

    for (let i = activeBubbles.length - 1; i >= 0; i--) {
      const b = activeBubbles[i];
      b.y -= b.vy * dt;
      const sway = Math.sin(t * b.swaySpeed + b.phase) * b.swayAmp;
      b.x = Math.max(b.minX, Math.min(b.maxX, b.baseX + sway));
      const tilt = Math.cos(t * b.swaySpeed + b.phase) * b.tiltAmp;

      let alpha = b.maxOpacity || 0.94;
      if (b.y > window.innerHeight - 36) {
        alpha *= Math.max(0.12, 1 - (b.y - (window.innerHeight - 36)) / (b.size + 56));
      } else if (b.y < 82) {
        alpha *= Math.max(0, (b.y + b.size * 0.35) / (82 + b.size * 0.35));
      }

      if (b.y < -b.size - 16) {
        b.el.remove();
        activeBubbles.splice(i, 1);
        continue;
      }
      b.el.style.opacity = alpha.toFixed(2);
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
    }

    if (activeBubbles.length <= 2) checkBubbleReplenish();
    bubbleRafId = requestAnimationFrame(bubbleLoop);
  }

  function startBubbleEngine(initialSpread = false) {
    if (!state.bubblesEnabled || !el.bubbleLayer) return;
    if (prefersReducedMotion()) return;
    if (activeBubbles.length === 0) {
      spawnBubbleWave(getTargetBubbleCount(), initialSpread ? 900 : 1350, initialSpread);
    }
    if (bubbleRafId === null && !document.hidden) {
      lastBubbleFrame = 0;
      bubbleRafId = requestAnimationFrame(bubbleLoop);
    }
    if (!bubbleRefillTimerId) {
      bubbleRefillTimerId = setInterval(() => {
        if (!state.bubblesEnabled || document.hidden) return;
        const target = getTargetBubbleCount();
        if (activeBubbles.length < target) spawnSingleBubble(false);
      }, 1800);
    }
  }

  function stopBubbleEngine() {
    if (bubbleRafId !== null) {
      cancelAnimationFrame(bubbleRafId);
      bubbleRafId = null;
    }
    if (bubbleRefillTimerId) {
      clearInterval(bubbleRefillTimerId);
      bubbleRefillTimerId = null;
    }
    clearAllBubbles();
  }

  function setBubblesEnabled(enabled, announce = false) {
    state.bubblesEnabled = Boolean(enabled);
    safeSet("omnidl-bubbles", String(state.bubblesEnabled));
    if (state.bubblesEnabled) startBubbleEngine(true);
    else stopBubbleEngine();
    syncBubbleControlsUI();
    if (announce) {
      playSound(state.bubblesEnabled ? "pop" : "paper");
      showToast(state.bubblesEnabled ? "Burbujas musicales activadas · ¡Reviéntalas!" : "Burbujas pausadas", "sparkles");
    }
  }

  function setActiveMood(moodKey, { customProfile = null, wave = false, replaceOld = false } = {}) {
    let profile = MOOD_PROFILES.default;
    if (moodKey === "ai" && customProfile && Array.isArray(customProfile.emojis) && customProfile.emojis.length >= 4) {
      state.activeAiMoodProfile = customProfile;
      state.activeMood = "ai";
      profile = customProfile;
    } else if (moodKey === "ai" && state.activeAiMoodProfile && state.activeAiMoodProfile.emojis && state.activeAiMoodProfile.emojis.length >= 4) {
      state.activeMood = "ai";
      profile = state.activeAiMoodProfile;
    } else {
      const valid = MOOD_PROFILES[moodKey] ? moodKey : "default";
      state.activeMood = valid;
      profile = MOOD_PROFILES[valid];
    }
    document.body.style.setProperty("--mood-color", profile.tint || "#2994ff");
    document.body.style.setProperty("--mood-color-2", profile.tint2 || "#f472b6");
    syncBubbleControlsUI();

    if (wave && state.bubblesEnabled && !prefersReducedMotion()) {
      if (replaceOld) trimStaleBubbles(2);
      const count = Math.min(8, Math.max(5, getTargetBubbleCount() - activeBubbles.length + 2));
      spawnBubbleWave(count, 1050, false);
      startBubbleEngine(false);
    }
    return profile;
  }

  function updateSingleVibeChip(profile) {
    if (!el.modeHelperChip || !profile) return;
    const isEn = state.lang === "en";
    const emojiSample = (profile.emojis || []).slice(0, 6).join(" ");
    const label = profile.isAi ? profile.label : (t(`vibe_${state.activeMood}`) || profile.label);
    el.modeHelperChip.innerHTML = `${createBubble2013Html(profile.badgeEmoji || "🎵", 18)}<span>${escapeHtml(label)}</span>`;
    el.modeHelperChip.title = isEn
      ? `Music vibe (${emojiSample}) · Click to launch bubble wave`
      : `Ambiente musical (${emojiSample}) · Clic para lanzar ola de burbujas`;
    el.modeHelperChip.classList.add("is-vibe-live");
  }

  function updatePlaylistVibeChip(profile) {
    if (!el.plMoodPill) return;
    if (!profile) { el.plMoodPill.hidden = true; return; }
    const isEn = state.lang === "en";
    const tags = Array.isArray(profile.mixTags) ? profile.mixTags.filter(Boolean) : [];
    const suffix = tags.length >= 2 ? ` · ${tags.slice(0, 3).join(" / ")}` : "";
    const emojiSample = (profile.emojis || []).slice(0, 8).join(" ");
    const label = profile.isAi ? profile.label : (t(`vibe_${state.activeMood}`) || profile.label);
    el.plMoodPill.innerHTML = `${createBubble2013Html(profile.badgeEmoji || "🎵", 17)}<span>${escapeHtml(label + suffix)}</span>`;
    el.plMoodPill.title = isEn
      ? ((tags.length ? `Mix: ${tags.join(" · ")} · ` : "") + `(${emojiSample}) · Click to launch bubble wave`)
      : ((tags.length ? `Mezcla: ${tags.join(" · ")} · ` : "") + `(${emojiSample}) · Clic para lanzar ola de burbujas`);
    el.plMoodPill.classList.add("is-vibe-live");
    el.plMoodPill.hidden = false;
  }

  async function requestAiMoodForContent(info) {
    if (!state.aiMoodAvailable || !info || !info.title) return;
    const reqSeq = ++state.aiMoodReqSeq;
    const targetBadge = info.mediaType === "playlist" ? el.plMoodPill : el.modeHelperChip;
    if (targetBadge) targetBadge.classList.add("is-vibe-loading");
    try {
      const res = await fetch(getMoodEndpointUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: info.title,
          uploader: info.uploader || "",
          platform: info.platform || "",
          media_type: info.mediaType === "playlist" ? "playlist" : "single",
          url: info.url || "",
          tags: info.tags || [],
          categories: info.categories || [],
          description_snippet: info.descriptionSnippet || "",
          sample_titles: info.sampleTitles || [],
          total_items: Number(info.totalItems) || 0,
          lang: state.lang === "en" ? "en" : "es",
        }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (reqSeq !== state.aiMoodReqSeq) return;
      const m = data && data.mood;
      if (!m || !Array.isArray(m.emojis) || m.emojis.length < 4) return;
      const aiProfile = {
        label: m.label || "Ambiente",
        badgeEmoji: m.badge_emoji || m.emojis[0],
        emojis: m.emojis,
        tint: m.tint || "#2994ff",
        tint2: m.tint2 || "#f472b6",
        speed: Number(m.speed) || 1.0,
        isMixed: Boolean(m.is_mixed),
        mixTags: Array.isArray(m.mix_tags) ? m.mix_tags : [],
        isAi: true,
        model: m.model || "gemini",
      };
      setActiveMood("ai", { customProfile: aiProfile, wave: true, replaceOld: true });
      if (info.mediaType === "playlist" && state.playlist && state.playlist.title === info.title) {
        updatePlaylistVibeChip(aiProfile);
      } else if (info.mediaType === "single" && state.media && state.media.title === info.title) {
        updateSingleVibeChip(aiProfile);
      }
    } catch (_) {
    } finally {
      if (targetBadge) targetBadge.classList.remove("is-vibe-loading");
    }
  }

  /* ---------- 2013 Glossy Demo Cover Art SVG ---------- */
  function buildCoverArtSVG(media) {
    const [c1, c2, c3, c4] = media.palette || ["#ff7b3b", "#ffd447", "#1e2747", "#5be6ff"];
    const rawIcon = EMOJI_2013[media.artKey || "headphones"] || EMOJI_2013.headphones;
    const sizedIcon = rawIcon.replace("<svg ", '<svg x="122" y="58" width="76" height="76" ');
    return `
      <svg viewBox="0 0 320 216" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="covGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c3}" />
            <stop offset="100%" stop-color="${c1}" />
          </linearGradient>
          <pattern id="covGrid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="320" height="216" fill="url(#covGrad)" />
        <rect width="320" height="216" fill="url(#covGrid)" />
        <circle cx="255" cy="52" r="62" fill="${c2}" opacity="0.32" />
        <circle cx="58" cy="182" r="76" fill="${c4}" opacity="0.25" />
        <circle cx="160" cy="96" r="52" fill="rgba(255,255,255,0.92)" stroke="#ffffff" stroke-width="4"/>
        <circle cx="160" cy="96" r="46" fill="${c2}" opacity="0.28"/>
        ${sizedIcon}
        <rect x="86" y="158" width="148" height="24" rx="12" fill="rgba(16,22,36,0.82)" stroke="rgba(255,255,255,0.5)" stroke-width="1.2"/>
        <text x="160" y="174" text-anchor="middle" fill="#ffffff" font-family="Trebuchet MS, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2">${escapeHtml(media.artLabel || "PAPELDROP · HQ")}</text>
      </svg>
    `;
  }

  /* ---------- Starry Sky & Seasonal Engines ---------- */
  let skyRaf = 0;
  let skyStars = [];
  let shootingStars = [];

  function resizeSkyCanvas() {
    if (!el.skyCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth, h = window.innerHeight;
    el.skyCanvas.width = Math.floor(w * dpr);
    el.skyCanvas.height = Math.floor(h * dpr);
    const ctx = el.skyCanvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const starCount = w < 720 ? 42 : 85;
    skyStars = Array.from({ length: starCount }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 0.7 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2, speed: 0.015 + Math.random() * 0.03, sparkle: Math.random() < 0.22,
    }));
  }

  function stopSkyLoop() { if (skyRaf) { cancelAnimationFrame(skyRaf); skyRaf = 0; } }

  function drawSkyFrame() {
    if (!el.skyCanvas) return;
    const ctx = el.skyCanvas.getContext("2d");
    if (!ctx) return;
    const w = window.innerWidth, h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    const starColor = state.paper === "tumblr" ? "240, 248, 255" : "255, 250, 220";
    for (const s of skyStars) {
      s.phase += s.speed;
      const alpha = 0.28 + 0.68 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.fillStyle = `rgba(${starColor}, ${alpha.toFixed(2)})`;
      if (s.sparkle) {
        const sz = s.r * 2.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - sz); ctx.lineTo(s.x + sz * 0.28, s.y - sz * 0.28);
        ctx.lineTo(s.x + sz, s.y); ctx.lineTo(s.x + sz * 0.28, s.y + sz * 0.28);
        ctx.lineTo(s.x, s.y + sz); ctx.lineTo(s.x - sz * 0.28, s.y + sz * 0.28);
        ctx.lineTo(s.x - sz, s.y); ctx.lineTo(s.x - sz * 0.28, s.y - sz * 0.28);
        ctx.closePath(); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (shootingStars.length < 2 && Math.random() < 0.008) {
      shootingStars.push({ x: Math.random() * w * 0.85, y: Math.random() * h * 0.45, vx: 7 + Math.random() * 5, vy: 3.2 + Math.random() * 2.5, life: 1 });
    }
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx; st.y += st.vy; st.life -= 0.022;
      if (st.life <= 0) { shootingStars.splice(i, 1); continue; }
      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 9, st.y - st.vy * 9);
      grad.addColorStop(0, `rgba(255, 255, 255, ${(st.life * 0.95).toFixed(2)})`);
      grad.addColorStop(1, "rgba(140, 210, 255, 0)");
      ctx.strokeStyle = grad; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(st.x - st.vx * 9, st.y - st.vy * 9); ctx.stroke();
    }
    if (!prefersReducedMotion() && document.visibilityState === "visible") skyRaf = requestAnimationFrame(drawSkyFrame);
    else skyRaf = 0;
  }

  function applyAmbientBackground() {
    if (!el.ambientBackdrop) return;
    const effective = state.bgMode === "auto" ? (AUTO_BG_BY_PAPER[state.paper] || "desk") : state.bgMode;
    el.ambientBackdrop.setAttribute("data-bg-active", effective);
    const cfg = BG_MODES.find((m) => m.id === state.bgMode) || BG_MODES[0];
    if (el.bgModeLabel) el.bgModeLabel.textContent = t(`bg_${cfg.id}`) || cfg.label;
    if (el.bgModeIcon) el.bgModeIcon.innerHTML = createEmojiHTML(cfg.icon, 17);
    if (effective === "sky") {
      if (!skyStars.length) resizeSkyCanvas();
      stopSkyLoop(); drawSkyFrame();
    } else stopSkyLoop();
  }

  let seasonRaf = 0, snowFlakes = [], fwSparks = [], nyConfetti = [];
  function buildSeasonLights(season) {
    if (!el.xmasLightsBar) return;
    const colors = season === "newyear"
      ? ["#ffd43b", "#fff3b0", "#c084fc", "#7ce8ff", "#ff85c0"]
      : ["#ff3b4e", "#ffd43b", "#22d46b", "#38b6ff", "#ff66c4"];
    const count = Math.max(10, Math.min(28, Math.floor(window.innerWidth / 58)));
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const b = document.createElement("span");
      b.className = "xmas-bulb";
      b.style.setProperty("--bulb-c", colors[i % colors.length]);
      b.style.setProperty("--delay", `${((i % 5) * 0.38).toFixed(2)}s`);
      frag.appendChild(b);
    }
    el.xmasLightsBar.replaceChildren(frag);
  }

  function resizeSeasonCanvas() {
    if (!el.seasonCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth, h = window.innerHeight;
    el.seasonCanvas.width = Math.floor(w * dpr); el.seasonCanvas.height = Math.floor(h * dpr);
    const ctx = el.seasonCanvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = w < 720 ? 22 : 44;
    snowFlakes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 1.5 + Math.random() * 2.8,
      vy: 0.65 + Math.random() * 1.15, sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.018, alpha: 0.4 + Math.random() * 0.5,
    }));
    const cn = w < 720 ? 16 : 30;
    const confColors = ["#ffd43b", "#fff3b0", "#ff66c4", "#7ce8ff", "#c084fc"];
    nyConfetti = Array.from({ length: cn }, () => ({
      x: Math.random() * w, y: Math.random() * h, w: 4 + Math.random() * 4, h: 6 + Math.random() * 5,
      vy: 0.7 + Math.random() * 1.0, rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.08,
      c: confColors[Math.floor(Math.random() * confColors.length)],
    }));
  }

  function spawnFireworkBurst(w, h) {
    const cx = w >= 1180
      ? (Math.random() < 0.5 ? 50 + Math.random() * Math.max(80, (w - 1120) / 2) : w - 50 - Math.random() * Math.max(80, (w - 1120) / 2))
      : 40 + Math.random() * (w - 80);
    const cy = 70 + Math.random() * Math.min(340, h * 0.48);
    const palette = ["#ffd43b", "#fff5b8", "#ff66c4", "#7ce8ff", "#c084fc", "#6eff9c"];
    const baseColor = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < 20; i++) {
      const ang = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.2;
      const spd = 1.6 + Math.random() * 2.8;
      fwSparks.push({ x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, decay: 0.014 + Math.random() * 0.012, color: i % 3 === 0 ? "#ffffff" : baseColor, r: 1.6 + Math.random() * 1.6 });
    }
  }

  function stopSeasonLoop() { if (seasonRaf) { cancelAnimationFrame(seasonRaf); seasonRaf = 0; } }

  function drawSeasonFrame() {
    if (!el.seasonCanvas || state.activeSeason === "none") { stopSeasonLoop(); return; }
    const ctx = el.seasonCanvas.getContext("2d");
    if (!ctx) return;
    const w = window.innerWidth, h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    if (state.activeSeason === "xmas") {
      for (const f of snowFlakes) {
        f.sway += f.swaySpeed; f.y += f.vy; f.x += Math.sin(f.sway) * 0.55;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
    } else if (state.activeSeason === "newyear") {
      for (const c of nyConfetti) {
        c.y += c.vy; c.rot += c.vr; c.x += Math.sin(c.rot) * 0.45;
        if (c.y > h + 12) { c.y = -12; c.x = Math.random() * w; }
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
        ctx.fillStyle = c.c; ctx.globalAlpha = 0.72; ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); ctx.restore();
      }
      if (fwSparks.length < 70 && Math.random() < 0.025) spawnFireworkBurst(w, h);
      for (let i = fwSparks.length - 1; i >= 0; i--) {
        const p = fwSparks[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.vx *= 0.985; p.life -= p.decay;
        if (p.life <= 0) { fwSparks.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    if (!prefersReducedMotion() && document.visibilityState === "visible") seasonRaf = requestAnimationFrame(drawSeasonFrame);
    else seasonRaf = 0;
  }

  /* ---------- Dynamic Holiday Favicon, Brand Doodle & Seasonal Effects ---------- */
  function getHolidayChipText(holiday, patriasCountry) {
    if (!holiday || holiday.id === "default") return "";
    const now = new Date();
    const fn = state.lang === "en" ? holiday.chipEn : holiday.chipEs;
    if (typeof fn === "function") return fn(now, state.userRegion, patriasCountry);
    return fn || "";
  }

  function renderHolidayGrid() {
    if (!el.holidayGrid || !H) return;
    const isEn = state.lang === "en";
    const frag = document.createDocumentFragment();
    for (const h of H.HOLIDAYS) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = state.activeHolidayId === h.id;
      btn.className = "holiday-chip" + (isSelected ? " is-active" : "");
      btn.dataset.holidayId = h.id;
      const cc = h.id === "patrias" ? state.userRegion.country : null;
      const label = isEn ? h.nameEn : h.nameEs;
      const tag = h.scope === "regional" ? (isEn ? h.regionTagEn : h.regionTagEs) : "";
      btn.title = tag ? `${label} (${tag})` : label;
      btn.innerHTML = `
        <span class="holiday-chip-icon">${H.buildHolidayIconSvg(h.id, cc)}</span>
        <span>${escapeHtml(label)}</span>
        ${tag ? `<span class="holiday-chip-tag">· ${escapeHtml(tag)}</span>` : ""}
      `;
      btn.addEventListener("click", () => {
        state.holidayOverride = h.id;
        safeSet("papeldrop_holiday_override", h.id);
        applyHoliday({ announce: true });
      });
      frag.appendChild(btn);
    }
    el.holidayGrid.replaceChildren(frag);
  }

  function applyHoliday({ announce = false } = {}) {
    const isEn = state.lang === "en";
    const now = new Date();
    let holiday = H ? H.HOLIDAY_MAP.default : { id: "default", emoji: "✂️", seasonEffect: "none", nameEs: "Clásico", nameEn: "Classic" };
    let patriasCountry = null;

    if (H) {
      if (state.holidayOverride && state.holidayOverride !== "auto" && H.HOLIDAY_MAP[state.holidayOverride]) {
        holiday = H.HOLIDAY_MAP[state.holidayOverride];
        patriasCountry = holiday.id === "patrias" ? state.userRegion.country : null;
      } else {
        const res = H.resolveTodayHoliday(state.holidayMode, now, state.userRegion);
        holiday = res.holiday;
        patriasCountry = res.patriasCountry;
      }
    }

    state.activeHolidayId = holiday.id;
    const eff = holiday.seasonEffect || "none";
    state.activeSeason = eff;
    el.body.setAttribute("data-season", eff);
    el.body.setAttribute("data-holiday", holiday.id);

    // 1. Live Tab Favicon + Glossy Top-Left Brand Logo
    if (H) {
      const faviconSvg = H.buildHolidayIconSvg(holiday.id, patriasCountry, { forBrand: false });
      const brandSvg = H.buildHolidayIconSvg(holiday.id, patriasCountry, { forBrand: true });
      const uri = "data:image/svg+xml," + encodeURIComponent(faviconSvg);
      state.activeHolidayFaviconUri = uri;
      if (el.faviconLink && !tabResetTimer) el.faviconLink.href = uri;
      if (el.brandIconBox) {
        el.brandIconBox.classList.add("is-holiday-tile");
        el.brandIconBox.innerHTML = brandSvg;
      }
    }

    const chipText = getHolidayChipText(holiday, patriasCountry);
    if (el.seasonDateChip) {
      el.seasonDateChip.textContent = chipText;
      el.seasonDateChip.hidden = !chipText;
    }
    if (el.brandLink) {
      const hName = isEn ? holiday.nameEn : holiday.nameEs;
      el.brandLink.title = holiday.id === "default" ? "PapelDrop" : `PapelDrop · ${chipText || hName}`;
    }
    if (el.seasonBtnIcon) {
      el.seasonBtnIcon.textContent = holiday.id === "default" ? "🗓️" : (holiday.emoji || "🗓️");
    }

    // 2. Sync Holiday Drawer Status & Mode Pills
    document.querySelectorAll(".holiday-mode-pill").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.holidayMode === state.holidayMode);
    });
    if (el.holidayStatusSub) {
      const r = state.userRegion;
      const regLabel = `${r.flag} ${isEn ? r.labelEn : r.labelEs}`;
      const hName = `${holiday.emoji} ${isEn ? holiday.nameEn : holiday.nameEs}`;
      const modeLabel = state.holidayMode === "global"
        ? (isEn ? "Global Doodle" : "Doodle Global")
        : (isEn ? `Regional (${regLabel})` : `Regional (${regLabel})`);
      const previewTag = state.holidayOverride !== "auto" ? (isEn ? " · Preview" : " · Vista previa") : "";
      el.holidayStatusSub.textContent = `${modeLabel} · ${isEn ? "Active icon" : "Ícono activo"}: ${hName}${previewTag}`;
    }
    renderHolidayGrid();

    // 3. Full Seasonal Snow / Fireworks / Lights & Festive Stickers when Christmas or New Year
    STICKER_KEYS = eff === "xmas"
      ? [...XMAS_STICKER_KEYS, ...BASE_STICKER_KEYS]
      : eff === "newyear"
        ? [...NEWYEAR_STICKER_KEYS, ...BASE_STICKER_KEYS]
        : [...BASE_STICKER_KEYS];
    renderStickerPaletteButtons();
    fwSparks = [];
    if (eff === "xmas" || eff === "newyear") {
      buildSeasonLights(eff);
      if (!snowFlakes.length) resizeSeasonCanvas();
      if (eff === "newyear") spawnFireworkBurst(window.innerWidth, window.innerHeight);
      stopSeasonLoop(); drawSeasonFrame();
    } else stopSeasonLoop();

    if (announce) {
      if (eff === "xmas") { playSound("jingle"); showToast(chipText || (isEn ? "Christmas mode activated! 🎄" : "¡Modo Navidad activado! 🎄❄️"), "xmas_tree"); }
      else if (eff === "newyear") { playSound("firework"); showToast(chipText || (isEn ? "New Year mode activated! 🎆" : "¡Modo Año Nuevo activado! 🎆🥂"), "fireworks"); }
      else if (holiday.id === "default") { playSound("pop"); showToast(isEn ? "Classic PapelDrop icon restored" : "Ícono clásico de PapelDrop", "sparkles"); }
      else { playSound("chime"); showToast(chipText || `${holiday.emoji} ${isEn ? holiday.nameEn : holiday.nameEs}`, "sparkles"); }
    }
  }

  function applySeason(pref, announce = false) {
    if (pref === "none") state.holidayOverride = "default";
    else if (pref === "xmas" || pref === "newyear") state.holidayOverride = pref;
    else state.holidayOverride = "auto";
    safeSet("papeldrop_holiday_override", state.holidayOverride);
    applyHoliday({ announce });
  }

  function updateFormattedDate() {
    const dateNode = $("current-date-value");
    if (!dateNode) return;
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yyyy = now.getFullYear();
    dateNode.textContent = state.lang === "en" ? `${mm} / ${dd} / ${yyyy}` : `${dd} / ${mm} / ${yyyy}`;
  }

  function applyLanguage(lang, announce = false) {
    const clean = lang === "en" ? "en" : "es";
    state.lang = clean;
    if (I18N) I18N.setLang(clean);
    if (el.langLabel) el.langLabel.textContent = clean.toUpperCase();
    if (el.soundLabel) el.soundLabel.textContent = state.soundOn ? t("sound_on") : t("sound_off");
    if (el.dlTrayFoot) el.dlTrayFoot.innerHTML = t("tray_foot", { n: state.maxConcurrentJobs });
    el.dlTrayMaxSlots = $("dl-tray-max-slots");

    updateFormattedDate();
    applyAmbientBackground();
    applyHoliday({ announce: false });
    syncBubbleControlsUI();
    syncFavoriteButtons();
    renderQuickChips();
    renderHistory();
    renderDownloadTray();
    if (state.media) {
      renderQualityStamps();
      renderExtras();
      updateMetrics();
    }
    if (announce) {
      pushCloudPrefs();
      playSound("pop");
      showToast(t("lang_toast"), "sparkles");
      // If real media or playlist is loaded and AI mood is available, refresh Gemini vibe in new language!
      if (state.aiMoodAvailable && state.media && state.media.title) {
        requestAiMoodForContent({
          mediaType: "single",
          title: state.media.title,
          uploader: state.media.uploader,
          platform: state.media.platform,
          url: state.media.url,
          tags: state.media.tags || [],
          categories: state.media.categories || [],
          descriptionSnippet: state.media.description_snippet || "",
        });
      } else if (state.aiMoodAvailable && state.playlist && state.playlist.title) {
        requestAiMoodForContent({
          mediaType: "playlist",
          title: state.playlist.title,
          uploader: state.playlist.uploader,
          platform: state.playlist.platform,
          url: state.playlist.webpage_url || "",
          sampleTitles: samplePlaylistItems(state.playlist.items, 18),
          totalItems: (state.playlist.items || []).length,
        });
      }
    }
  }

  /* ---------- Paper Themes & Single Media Renderer ---------- */
  function setPaperTheme(theme) {
    const valid = THEME_COLORS[theme] ? theme : "escolar";
    state.paper = valid;
    document.documentElement.setAttribute("data-paper", valid);
    document.documentElement.style.backgroundColor = THEME_COLORS[valid];
    el.body.setAttribute("data-paper", valid);
    if (el.metaTheme) el.metaTheme.setAttribute("content", THEME_COLORS[valid]);
    safeSet("papeldrop13_paper", valid);
    pushCloudPrefs();
    document.querySelectorAll(".paper-pill").forEach((b) => b.classList.toggle("is-active", b.dataset.setPaper === valid));
    applyAmbientBackground();
  }

  function getActiveOption() {
    if (!state.media) return null;
    const activeFmt = state.mode === "mp4" ? "mp4" : "mp3";
    if (activeFmt === "mp4") {
      const opts = state.media.video_options || [];
      return state.selectedVideoOpt || opts[0] || null;
    }
    const opts = state.media.audio_options || [];
    return state.selectedAudioOpt || opts[0] || null;
  }

  function renderQualityStamps() {
    if (!state.media) return;
    const activeFmt = state.mode === "mp4" ? "mp4" : "mp3";
    const list = activeFmt === "mp4" ? (state.media.video_options || []) : (state.media.audio_options || []);
    el.qualityHeading.textContent = activeFmt === "mp3" ? t("quality_mp3") : t("quality_mp4");
    el.qualityGrid.classList.toggle("has-many", list.length > 4);

    if (list.length === 0) {
      el.qualityGrid.innerHTML = `<span class="codec-pill">Sin opciones para este formato</span>`;
      el.codecLabel.textContent = activeFmt === "mp4" ? "Solo audio disponible" : "MP3";
      el.fileExtStamp.textContent = activeFmt === "mp4" ? ".mp4" : ".mp3";
      return;
    }

    if (activeFmt === "mp4" && (!state.selectedVideoOpt || !list.some((o) => o.id === state.selectedVideoOpt.id))) {
      state.selectedVideoOpt = list.find((o) => o.quality_p === 1080) || list.find((o) => o.quality_p === 720) || list[0];
    }
    if (activeFmt === "mp3" && (!state.selectedAudioOpt || !list.some((o) => o.id === state.selectedAudioOpt.id))) {
      state.selectedAudioOpt = list.find((o) => o.recommended) || list.find((o) => Number(o.bitrate) === 192) || list[0];
    }

    const chosen = getActiveOption();
    const frag = document.createDocumentFragment();
    list.forEach((opt) => {
      const isSelected = chosen && opt.id === chosen.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quality-stamp" + (isSelected ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));

      const icon = activeFmt === "mp4"
        ? (opt.badge === "4K" || opt.badge === "2K" ? "fire" : opt.badge === "Full HD" ? "star" : opt.badge === "HD" ? "bolt" : "clapper")
        : (opt.bitrate >= 320 ? "star" : opt.recommended ? "bolt" : "music");
      const subText = activeFmt === "mp4"
        ? ([opt.badge, opt.codec].filter(Boolean).join(" · ") || "MP4")
        : (opt.description || opt.badge || "MP3");

      btn.innerHTML = `
        <span class="q-main">${createEmojiHTML(icon, 17)}<span>${escapeHtml(opt.label)}</span></span>
        <span class="q-sub">${escapeHtml(subText)}</span>
        ${opt.filesize_text ? `<span class="q-size-line">${escapeHtml(opt.filesize_text)}</span>` : ""}
      `;
      btn.addEventListener("click", () => {
        if (activeFmt === "mp4") state.selectedVideoOpt = opt;
        else state.selectedAudioOpt = opt;
        playSound("pop");
        renderQualityStamps();
        updateMetrics();
      });
      frag.appendChild(btn);
    });
    el.qualityGrid.replaceChildren(frag);

    if (activeFmt === "mp4" && chosen) {
      const parts = [chosen.dimensions, chosen.codec, chosen.needs_merge ? "MP4 + Audio" : "Directo"].filter(Boolean);
      el.codecLabel.textContent = parts.join(" · ") || "MP4";
      el.fileExtStamp.textContent = ".mp4";
    } else if (chosen) {
      const streams = state.media.detected_audio_streams || [];
      el.codecLabel.textContent = streams.length
        ? `Nativo: ${streams[0].bitrate} kbps ${streams[0].codec || ""}`.trim()
        : `MP3 · ${chosen.label}`;
      el.fileExtStamp.textContent = ".mp3";
    }
  }

  function getSelectedSubtitleTrack() {
    if (!state.media || !Array.isArray(state.media.subtitles) || !state.media.subtitles.length) return null;
    const idx = Math.max(0, Math.min(state.media.subtitles.length - 1, Number(el.subtitleLangSelect ? el.subtitleLangSelect.value : 0) || 0));
    return state.media.subtitles[idx] || state.media.subtitles[0] || null;
  }

  function renderExtras() {
    const frag = document.createDocumentFragment();
    const coverLabel = document.createElement("label");
    coverLabel.className = "extra-check";
    coverLabel.innerHTML = `<input type="checkbox" ${state.embedThumb ? "checked" : ""} /><span>${escapeHtml(state.mode === "mp4" ? t("extra_cover_mp4") : t("extra_cover_mp3"))}</span>`;
    coverLabel.querySelector("input").addEventListener("change", (e) => {
      state.embedThumb = e.target.checked;
      if (el.plEmbedThumb) el.plEmbedThumb.checked = state.embedThumb;
      safeSet("papeldrop_embed_thumb", String(state.embedThumb));
      playSound("pop");
    });
    frag.appendChild(coverLabel);

    if (supportsSavePicker) {
      const saveLabel = document.createElement("label");
      saveLabel.className = "extra-check";
      saveLabel.innerHTML = `<input type="checkbox" ${state.askSave ? "checked" : ""} /><span>${escapeHtml(t("extra_ask_save"))}</span>`;
      saveLabel.querySelector("input").addEventListener("change", (e) => {
        state.askSave = e.target.checked;
        if (el.plAskSave) el.plAskSave.checked = state.askSave;
        safeSet("papeldrop_ask_save", String(state.askSave));
        playSound("pop");
      });
      frag.appendChild(saveLabel);
    }

    const selSub = state.mode === "mp4" ? getSelectedSubtitleTrack() : null;
    if (selSub) {
      const shortLang = String(selSub.label || selSub.lang || "").replace(/\s*\(Auto\)\s*$/i, "").trim();
      const subWrap = document.createElement("div");
      subWrap.className = "extra-sub-group" + (state.includeSubs ? " is-active" : "");

      const subLabel = document.createElement("label");
      subLabel.className = "extra-check extra-check-sub";
      subLabel.innerHTML = `<input type="checkbox" ${state.includeSubs ? "checked" : ""} /><span>💬 ${escapeHtml(t("extra_include_subs"))}${shortLang ? ` (${escapeHtml(shortLang)})` : ""}</span>`;
      subLabel.querySelector("input").addEventListener("change", (e) => {
        state.includeSubs = e.target.checked;
        playSound("pop");
        renderExtras();
        updateMetrics();
      });
      subWrap.appendChild(subLabel);

      if (state.includeSubs) {
        const modeBar = document.createElement("div");
        modeBar.className = "sub-mode-pills";
        modeBar.setAttribute("role", "radiogroup");

        const burnBtn = document.createElement("button");
        burnBtn.type = "button";
        burnBtn.className = "sub-mode-pill" + (state.subEmbedMode === "burn" ? " is-active" : "");
        burnBtn.title = t("sub_mode_burn_tip");
        burnBtn.setAttribute("role", "radio");
        burnBtn.setAttribute("aria-checked", String(state.subEmbedMode === "burn"));
        burnBtn.textContent = t("sub_mode_burn");
        burnBtn.addEventListener("click", () => {
          if (state.subEmbedMode === "burn") return;
          state.subEmbedMode = "burn";
          safeSet("papeldrop_sub_mode", "burn");
          playSound("pop");
          renderExtras();
          updateMetrics();
        });

        const softBtn = document.createElement("button");
        softBtn.type = "button";
        softBtn.className = "sub-mode-pill" + (state.subEmbedMode === "soft" ? " is-active" : "");
        softBtn.title = t("sub_mode_soft_tip");
        softBtn.setAttribute("role", "radio");
        softBtn.setAttribute("aria-checked", String(state.subEmbedMode === "soft"));
        softBtn.textContent = t("sub_mode_soft");
        softBtn.addEventListener("click", () => {
          if (state.subEmbedMode === "soft") return;
          state.subEmbedMode = "soft";
          safeSet("papeldrop_sub_mode", "soft");
          playSound("pop");
          renderExtras();
          updateMetrics();
        });

        modeBar.appendChild(burnBtn);
        modeBar.appendChild(softBtn);
        subWrap.appendChild(modeBar);
      }

      frag.appendChild(subWrap);
    }

    if (el.polaroidSubBar) {
      el.polaroidSubBar.classList.toggle("is-linked-mp4", Boolean(selSub && state.includeSubs));
    }

    el.extrasRow.replaceChildren(frag);
  }

  function updateMetrics() {
    if (!state.media) return;
    const activeFmt = state.mode === "mp4" ? "mp4" : "mp3";
    const chosen = getActiveOption();
    const total = Math.max(1, Number(state.media.duration) || 1);
    const dur = Math.max(1, state.trimEnd - state.trimStart);
    const isTrimmed = state.trimStart > 0 || state.trimEnd < total;

    el.rulerFill.style.left = `${(state.trimStart / total) * 100}%`;
    el.rulerFill.style.right = `${100 - (state.trimEnd / total) * 100}%`;
    if (el.trimStartInput && document.activeElement !== el.trimStartInput) el.trimStartInput.value = formatTime(state.trimStart);
    if (el.trimEndInput && document.activeElement !== el.trimEndInput) el.trimEndInput.value = formatTime(state.trimEnd);
    el.trimReadout.textContent = `(${formatTime(dur)})`;
    el.btnResetTrim.hidden = !isTrimmed;

    const ratio = isTrimmed ? Math.max(0.05, dur / total) : 1;
    let estBytes = 0;
    if (chosen && chosen.filesize) {
      estBytes = Number(chosen.filesize) * ratio;
    } else if (chosen && activeFmt === "mp3") {
      estBytes = ((Number(chosen.bitrate) || 192) * 1000 / 8) * dur;
    } else if (chosen && activeFmt === "mp4") {
      const q = Number(chosen.quality_p) || 720;
      const kbps = q >= 2160 ? 12000 : q >= 1440 ? 6500 : q >= 1080 ? 3400 : q >= 720 ? 1700 : 850;
      estBytes = (kbps * 1000 / 8) * dur;
    }

    const hasMp4Subs = activeFmt === "mp4" && state.includeSubs && Boolean(getSelectedSubtitleTrack());
    const sizeTxt = estBytes > 0 ? formatApproxBytes(estBytes) : (chosen && chosen.filesize_text ? chosen.filesize_text : "~");
    const dlSpeedBps = activeFmt === "mp3" ? 2.1 * 1024 * 1024 : 2.9 * 1024 * 1024;
    const subOverhead = hasMp4Subs ? (state.subEmbedMode === "burn" ? Math.max(8, Math.round(dur * 0.14)) : 2) : 0;
    const overhead = (activeFmt === "mp3" ? 4 : (chosen && chosen.needs_merge ? 6 : 3)) + subOverhead;
    const estSec = estBytes > 0 ? estBytes / dlSpeedBps + overhead + (isTrimmed ? 3 : 0) : 0;
    el.sizeEstimate.textContent = estSec > 0 ? `${sizeTxt} · ${formatApproxSeconds(estSec)}` : sizeTxt;

    el.downloadBtnIcon.innerHTML = createEmojiHTML(activeFmt === "mp3" ? "headphones" : "clapper", 22);
    const subTag = hasMp4Subs ? " + SUB" : "";
    if (chosen) {
      el.downloadBtnText.textContent = state.lang === "en"
        ? `Download ${activeFmt.toUpperCase()} · ${chosen.label}${subTag}!`
        : `¡Descargar ${activeFmt.toUpperCase()} · ${chosen.label}${subTag}!`;
    } else {
      el.downloadBtnText.textContent = activeFmt === "mp3" ? t("dl_mp3") : t("dl_mp4");
    }
  }

  function renderMediaCard(animate = false) {
    stopPreviewPlayer();
    const m = state.media;
    if (!m) {
      if (el.ticket) el.ticket.hidden = true;
      if (el.emptyMediaCard) el.emptyMediaCard.hidden = false;
      if (el.tabPillMp4) el.tabPillMp4.textContent = "4K";
      if (el.tabPillMp3) el.tabPillMp3.textContent = "320k";
      return;
    }

    if (el.emptyMediaCard) el.emptyMediaCard.hidden = true;
    if (el.ticket) el.ticket.hidden = false;

    el.detectedIcon.innerHTML = createEmojiHTML(m.platformEmoji || platformIconFor(m.platform || m.url), 22);
    el.platformBadge.textContent = m.platform || "Web";
    el.durationBadge.textContent = m.duration_text || formatTime(m.duration || 0);
    el.author.textContent = m.uploader || m.author || "@Web";
    el.views.textContent = m.views || (m.platform || "HD");
    el.filenameInput.value = m.title || "";

    const thumb = m.thumbnail ? resolveFastThumbUrl(m.thumbnail) : "";
    if (thumb) {
      el.coverArt.innerHTML = `<img src="${escapeHtml(thumb)}" alt="" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block;" />`;
      const img = el.coverArt.querySelector("img");
      if (img) img.onerror = () => { el.coverArt.innerHTML = buildCoverArtSVG(m); };
    } else {
      el.coverArt.innerHTML = buildCoverArtSVG(m);
    }

    const vCount = (m.video_options || []).length;
    const aCount = (m.audio_options || []).length;
    if (el.tabPillMp4) el.tabPillMp4.textContent = vCount > 0 ? `${vCount}` : "0";
    if (el.tabPillMp3) el.tabPillMp3.textContent = aCount > 0 ? `${aCount}` : "0";

    const dur = Math.max(1, Math.round(Number(m.duration) || 1));
    state.trimStart = 0;
    state.trimEnd = dur;
    el.trimStart.max = dur;
    el.trimEnd.max = dur;
    el.trimStart.value = 0;
    el.trimEnd.value = dur;

    if (el.btnPreviewPlay) {
      const hasPreview = Boolean(m.preview_url || m.embed_url || (m.preview && (m.preview.url || m.preview.embed_url)));
      el.btnPreviewPlay.hidden = !hasPreview;
    }
    if (el.polaroidMiniActions) el.polaroidMiniActions.hidden = false;
    if (el.mediaSourceLink) el.mediaSourceLink.href = m.spotify_url || m.webpage_url || m.url || "#";
    if (el.btnDownloadThumb) el.btnDownloadThumb.disabled = !m.thumbnail;
    syncFavoriteButtons();

    const subs = m.subtitles || [];
    if (el.polaroidSubBar && el.subtitleLangSelect) {
      if (subs.length > 0) {
        el.subtitleLangSelect.innerHTML = subs.map((s, i) => `<option value="${i}">${escapeHtml(s.label)}</option>`).join("");
        el.subtitleLangSelect.value = "0";
        renderSubtitleDropdown(subs, 0);
        el.polaroidSubBar.hidden = false;
      } else {
        closeSubtitleDropdown();
        el.polaroidSubBar.hidden = true;
      }
    }

    if (el.linkedPlRibbon) {
      el.linkedPlRibbon.hidden = !m.linked_playlist_url;
    }

    if (!focusedSingleTaskId) {
      el.receiptProgress.hidden = true;
      el.rubberStamp.classList.remove("is-stamped");
    }

    if (animate) {
      el.ticket.classList.remove("is-refreshing");
      void el.ticket.offsetWidth;
      el.ticket.classList.add("is-refreshing");
    }

    renderQualityStamps();
    renderExtras();
    updateMetrics();
  }

  function setMode(newMode) {
    if (newMode === "mp4" && state.media && (!state.media.video_options || state.media.video_options.length === 0)) {
      showToast("Este enlace solo tiene audio MP3 disponible.", "headphones");
      newMode = "mp3";
    }
    state.mode = newMode;
    el.workbenchCard.dataset.activeMode = newMode;
    document.querySelectorAll(".folder-tab").forEach((tab) => {
      const active = tab.dataset.mode === newMode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    const isBatch = newMode === "batch";
    el.singlePanel.hidden = isBatch;
    el.batchPanel.hidden = !isBatch;
    playSound("paper");
    if (isBatch) {
      setBatchSubMode(state.batchSub);
    } else if (state.media) {
      renderQualityStamps();
      renderExtras();
      updateMetrics();
    }
  }

  function setBatchSubMode(sub) {
    state.batchSub = sub === "manual" ? "manual" : "playlist";
    document.querySelectorAll(".batch-subtab").forEach((b) => b.classList.toggle("is-active", b.dataset.batchSub === state.batchSub));
    if (el.batchPlaylistPane) el.batchPlaylistPane.hidden = state.batchSub !== "playlist";
    if (el.batchManualPane) el.batchManualPane.hidden = state.batchSub !== "manual";
    if (state.batchSub === "manual") renderBatchChecklist();
  }

  /* ---------- Browser Tab Progress & Green Check Favicon ---------- */
  const ORIGINAL_TITLE = document.title;
  const CHECK_FAVICON_URI = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='28' fill='%2322c55e' stroke='%230b662b' stroke-width='3'/%3E%3Cpath d='M18 33 L28 43 L47 21' fill='none' stroke='%23ffffff' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";
  let tabResetTimer = null;

  function setTabDownloadState(pct, done = false) {
    clearTimeout(tabResetTimer);
    tabResetTimer = null;
    if (done) {
      document.title = state.lang === "en" ? "(✓) Done! · PapelDrop" : "(✓) ¡Listo! · PapelDrop";
      if (el.faviconLink) el.faviconLink.href = CHECK_FAVICON_URI;
      tabResetTimer = setTimeout(() => {
        tabResetTimer = null;
        document.title = t("page_title");
        if (el.faviconLink) el.faviconLink.href = state.activeHolidayFaviconUri || "/static/favicon.svg?v=5";
      }, 3600);
    } else if (pct != null) {
      document.title = `(${pct}%) PapelDrop ★`;
    } else {
      document.title = t("page_title");
      if (el.faviconLink) el.faviconLink.href = state.activeHolidayFaviconUri || "/static/favicon.svg?v=5";
    }
  }

  /* ---------- REAL Polaroid Mini Preview Player (Stream / Video / Iframe) ---------- */
  let previewPlaying = false;
  let previewTimer = null;
  let previewAudioEl = null;

  function getPreviewCurrentTime() {
    if (previewAudioEl && !previewAudioEl.paused) return previewAudioEl.currentTime;
    if (el.polaroidVideo && !el.polaroidVideo.hidden && !el.polaroidVideo.paused) return el.polaroidVideo.currentTime;
    return null;
  }

  function closeSubtitleDropdown() {
    if (!el.subDropdown || !el.subDropdownMenu || !el.subDropdownTrigger) return;
    el.subDropdown.classList.remove("is-open");
    el.subDropdownMenu.hidden = true;
    el.subDropdownTrigger.setAttribute("aria-expanded", "false");
  }

  function renderSubtitleDropdown(subs, selectedIdx = 0) {
    if (!el.subDropdownMenu || !el.subDropdownLabel) return;
    const activeIdx = Math.max(0, Math.min(subs.length - 1, Number(selectedIdx) || 0));
    const active = subs[activeIdx];
    el.subDropdownLabel.textContent = active ? active.label : "Subtítulos";
    if (el.subtitleLangSelect) el.subtitleLangSelect.value = String(activeIdx);

    const frag = document.createDocumentFragment();
    subs.forEach((s, i) => {
      const li = document.createElement("li");
      li.className = "paper-dd-option" + (i === activeIdx ? " is-selected" : "");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", String(i === activeIdx));
      const cleanName = String(s.label || s.lang || "").replace(/\s*\(Auto\)\s*$/i, "");
      const isAuto = Boolean(s.auto) || /\(Auto\)/i.test(String(s.label || ""));
      li.innerHTML = `
        <span class="paper-dd-opt-main">
          <span>${escapeHtml(cleanName || s.label)}</span>
          ${isAuto ? `<span class="paper-dd-auto-tag">AUTO</span>` : ""}
        </span>
        ${i === activeIdx ? `<span class="paper-dd-check">✓</span>` : ""}
      `;
      li.addEventListener("click", (e) => {
        e.stopPropagation();
        playSound("pop");
        renderSubtitleDropdown(subs, i);
        closeSubtitleDropdown();
        if (state.mode === "mp4") {
          renderExtras();
          updateMetrics();
        }
      });
      frag.appendChild(li);
    });
    el.subDropdownMenu.replaceChildren(frag);
  }

  /* ---------- Custom PapelDrop 2013 Mini Video Player Icons & Sync ---------- */
  const VP_ICONS = {
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 5.2v13.6L19 12z"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>`,
    volOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`,
    volOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
    fsEnter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
    fsExit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
  };
  let vpLastVolume = 1;
  let vpScrubbing = false;

  function syncVideoPlayerUI() {
    const vid = el.polaroidVideo;
    if (!vid) return;
    const isPaused = vid.paused || vid.ended;
    if (el.polaroidPreviewLayer) el.polaroidPreviewLayer.classList.toggle("is-paused", isPaused);
    if (el.vpPlay) el.vpPlay.innerHTML = isPaused ? VP_ICONS.play : VP_ICONS.pause;

    const dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : (Number(state.media && state.media.duration) || 0);
    const cur = Number.isFinite(vid.currentTime) ? vid.currentTime : 0;
    const pct = dur > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;
    if (el.vpFill) el.vpFill.style.width = `${pct.toFixed(2)}%`;
    if (el.vpThumb) el.vpThumb.style.left = `${pct.toFixed(2)}%`;
    if (el.vpSeek) el.vpSeek.setAttribute("aria-valuenow", String(Math.round(pct)));
    if (el.vpTime) el.vpTime.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;

    if (el.vpBuffered && dur > 0 && vid.buffered && vid.buffered.length > 0) {
      try {
        const endBuf = vid.buffered.end(vid.buffered.length - 1);
        el.vpBuffered.style.width = `${Math.max(0, Math.min(100, (endBuf / dur) * 100)).toFixed(1)}%`;
      } catch (_) {}
    }

    const muted = vid.muted || vid.volume === 0;
    if (el.vpMute) el.vpMute.innerHTML = muted ? VP_ICONS.volOff : VP_ICONS.volOn;
    if (el.vpVol) el.vpVol.value = muted ? "0" : String(vid.volume);

    const isFs = document.fullscreenElement === el.polaroidPreviewLayer;
    if (el.vpFs) el.vpFs.innerHTML = isFs ? VP_ICONS.fsExit : VP_ICONS.fsEnter;
  }

  function toggleCustomVideoPlayPause() {
    const vid = el.polaroidVideo;
    if (!vid || vid.hidden) return;
    if (vid.paused || vid.ended) vid.play().catch(() => {});
    else vid.pause();
    syncVideoPlayerUI();
  }

  function stopPreviewPlayer() {
    previewPlaying = false;
    clearInterval(previewTimer);
    previewTimer = null;
    if (document.fullscreenElement === el.polaroidPreviewLayer && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    if (previewAudioEl) { previewAudioEl.pause(); previewAudioEl.src = ""; previewAudioEl = null; }
    if (el.polaroidVideo) { el.polaroidVideo.onloadedmetadata = null; el.polaroidVideo.onerror = null; el.polaroidVideo.pause(); el.polaroidVideo.removeAttribute("src"); el.polaroidVideo.hidden = true; }
    if (el.polaroidIframe) { el.polaroidIframe.removeAttribute("src"); el.polaroidIframe.hidden = true; }
    if (el.vpControls) el.vpControls.hidden = true;
    if (el.vpBuffering) el.vpBuffering.hidden = true;
    if (el.polaroidPreviewLayer) {
      el.polaroidPreviewLayer.hidden = true;
      el.polaroidPreviewLayer.classList.remove("is-paused", "is-scrubbing");
    }
    if (el.polaroidScreen) el.polaroidScreen.classList.remove("is-preview-active");
    if (el.trimStampWrap) el.trimStampWrap.hidden = true;
    if (el.btnPreviewPlay) el.btnPreviewPlay.classList.remove("is-playing");
    if (el.previewPlayGlyph) el.previewPlayGlyph.textContent = "▶";
    if (el.peekingCd) el.peekingCd.classList.remove("is-fast-spin");
    if (el.eqBars) el.eqBars.classList.remove("is-boosted");
    if (el.previewScrubFill) el.previewScrubFill.style.width = "0%";
  }

  function togglePreviewPlayer() {
    if (!state.media) return;
    if (previewPlaying) { stopPreviewPlayer(); return; }
    const rawPUrl = state.media.preview_url || (state.media.preview && state.media.preview.url) || "";
    const pUrl = rawPUrl ? apiUrl(rawPUrl) : "";
    const pKind = state.media.preview_kind || (state.media.preview && state.media.preview.kind) || "";
    const embedUrl = state.media.embed_url || (state.media.preview && state.media.preview.embed_url) || "";
    const isAudioOnly = pKind === "audio" || Boolean(state.media.is_audio_only);

    if (!pUrl && !embedUrl) {
      showToast(state.lang === "en" ? "Preview not available for this link." : "Vista previa no disponible para este enlace.", "music");
      return;
    }

    previewPlaying = true;
    if (el.polaroidScreen) el.polaroidScreen.classList.add("is-preview-active");
    if (el.btnPreviewPlay) el.btnPreviewPlay.classList.add("is-playing");
    if (el.previewPlayGlyph) el.previewPlayGlyph.textContent = "⏸";
    if (el.peekingCd) el.peekingCd.classList.add("is-fast-spin");
    if (el.eqBars) el.eqBars.classList.add("is-boosted");

    if (pUrl) {
      if (el.trimStampWrap) el.trimStampWrap.hidden = false;
      // Show real inline video player whenever a video preview stream exists (in both MP3 & MP4 tabs!)
      if (!isAudioOnly && el.polaroidVideo && el.polaroidPreviewLayer) {
        el.polaroidPreviewLayer.hidden = false;
        el.polaroidIframe.hidden = true;
        el.polaroidVideo.hidden = false;
        if (el.vpControls) el.vpControls.hidden = false;
        if (el.vpBuffering) el.vpBuffering.hidden = false;
        const vid = el.polaroidVideo;
        const targetStart = state.trimStart || 0;
        const startVideoPlayback = () => {
          vid.onloadedmetadata = null;
          try { if (targetStart > 0 && Number.isFinite(vid.duration) && targetStart < vid.duration) vid.currentTime = targetStart; } catch (_) {}
          syncVideoPlayerUI();
          vid.play().catch(() => { if (el.vpBuffering) el.vpBuffering.hidden = true; syncVideoPlayerUI(); });
        };
        vid.onerror = () => {
          vid.onerror = null;
          if (el.vpBuffering) el.vpBuffering.hidden = true;
          if (embedUrl) openIframePreview(embedUrl);
          else { stopPreviewPlayer(); showToast(state.lang === "en" ? "Preview unavailable for this link." : "Vista previa no disponible para este enlace.", "music"); }
        };
        vid.onloadedmetadata = startVideoPlayback;
        vid.src = pUrl;
        syncVideoPlayerUI();
        if (vid.readyState >= 1) startVideoPlayback();
        return;
      }
      previewAudioEl = new Audio(pUrl);
      previewAudioEl.addEventListener("loadedmetadata", () => {
        try { if (state.trimStart > 0 && Number.isFinite(previewAudioEl.duration) && state.trimStart < previewAudioEl.duration) previewAudioEl.currentTime = state.trimStart; } catch (_) {}
      }, { once: true });
      previewAudioEl.addEventListener("ended", stopPreviewPlayer);
      previewAudioEl.addEventListener("error", () => {
        if (embedUrl) openIframePreview(embedUrl);
        else { stopPreviewPlayer(); showToast(state.lang === "en" ? "Preview unavailable for this link." : "Vista previa no disponible para este enlace.", "music"); }
      });
      previewAudioEl.play().catch(() => {});
      previewTimer = setInterval(() => {
        if (!previewAudioEl || previewAudioEl.ended) { stopPreviewPlayer(); return; }
        if (state.trimEnd > state.trimStart && previewAudioEl.currentTime >= state.trimEnd) { stopPreviewPlayer(); return; }
        const span = Math.max(1, state.trimEnd - state.trimStart);
        const pct = Math.min(100, Math.max(0, ((previewAudioEl.currentTime - state.trimStart) / span) * 100));
        if (el.previewScrubFill) el.previewScrubFill.style.width = `${pct}%`;
      }, 180);
      return;
    }
    if (embedUrl) openIframePreview(embedUrl);
  }

  function openIframePreview(embedUrl) {
    if (!el.polaroidPreviewLayer || !el.polaroidIframe) return;
    if (previewAudioEl) { previewAudioEl.pause(); previewAudioEl = null; }
    clearInterval(previewTimer);
    el.polaroidVideo.hidden = true;
    if (el.vpControls) el.vpControls.hidden = true;
    if (el.vpBuffering) el.vpBuffering.hidden = true;
    el.polaroidIframe.hidden = false;
    el.polaroidPreviewLayer.hidden = false;
    const sep = embedUrl.includes("?") ? "&" : "?";
    const startParam = state.trimStart > 0 ? `&start=${Math.floor(state.trimStart)}` : "";
    el.polaroidIframe.src = `${embedUrl}${sep}autoplay=1${startParam}`;
  }

  /* ---------- Save File Picker & Staggered Auto-Download ---------- */
  async function pickSaveFileHandle(suggestedName, kind) {
    if (!supportsSavePicker) return null;
    const typesMap = {
      mp3: [{ description: "Audio MP3", accept: { "audio/mpeg": [".mp3"] } }],
      mp4: [{ description: "Video MP4", accept: { "video/mp4": [".mp4"] } }],
      zip: [{ description: "Archivo ZIP", accept: { "application/zip": [".zip"] } }],
      jpg: [{ description: "Imagen JPG", accept: { "image/jpeg": [".jpg"] } }],
      srt: [{ description: "Subtítulos SRT", accept: { "text/plain": [".srt"] } }],
    };
    try {
      return await window.showSaveFilePicker({
        suggestedName,
        types: typesMap[kind] || typesMap.mp4,
      });
    } catch (err) {
      if (err && err.name === "AbortError") return "cancelled";
      return null;
    }
  }

  async function streamUrlToHandle(url, handle) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("No se pudo descargar el archivo del servidor.");
    const writable = await handle.createWritable();
    if (res.body && typeof res.body.pipeTo === "function") {
      await res.body.pipeTo(writable);
    } else {
      const blob = await res.blob();
      await writable.write(blob);
      await writable.close();
    }
  }

  async function saveBlobWithPrompt(blob, filename, kind) {
    const safeName = sanitizeSuggestedName(filename, `.${kind}`);
    if (supportsSavePicker && state.askSave) {
      const handle = await pickSaveFileHandle(safeName, kind);
      if (handle === "cancelled") return;
      if (handle) {
        const w = await handle.createWritable();
        await w.write(blob);
        await w.close();
        showToast(`¡Guardado "${handle.name}"!`, "check");
        return;
      }
    }
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objUrl;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
  }

  async function saveFileWithPrompt(fileUrl, filename, kind) {
    if (supportsSavePicker && state.askSave) {
      const handle = await pickSaveFileHandle(sanitizeSuggestedName(filename, `.${kind}`), kind);
      if (handle === "cancelled") return;
      if (handle) {
        try {
          await streamUrlToHandle(fileUrl, handle);
          showToast(`¡Guardado "${handle.name}"!`, "check");
          return;
        } catch (_) {}
      }
    }
    scheduleBrowserDownload(fileUrl, filename);
  }

  function scheduleBrowserDownload(url, filename) {
    autoDownloadQueue.push({ url, filename });
    if (autoDownloadFlushing) return;
    autoDownloadFlushing = true;
    const flush = () => {
      const next = autoDownloadQueue.shift();
      if (!next) { autoDownloadFlushing = false; return; }
      const a = document.createElement("a");
      a.href = next.url;
      a.download = next.filename || "";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(flush, 380);
    };
    flush();
  }

  function setLoadingDotsLabel(node, text) {
    if (!node) return;
    const base = String(text || "").replace(/(?:\.{3}|…)\s*$/, "");
    node.innerHTML = `${escapeHtml(base)}<span class="loading-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>`;
  }

  function renderPendingQueue() {
    if (!el.offlineQueueStrip || !el.offlineQueueList) return;
    const list = state.pendingLinks || [];
    el.offlineQueueStrip.hidden = list.length === 0;
    if (list.length === 0) {
      el.offlineQueueList.innerHTML = "";
      return;
    }
    el.offlineQueueList.innerHTML = "";
    const online = state.isOnline;
    list.forEach((rawItem) => {
      const chip = document.createElement("div");
      chip.className = "offline-queue-chip";

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "offline-queue-open";
      const label = rawItem.replace(/^https?:\/\/(www\.)?/i, "");
      openBtn.textContent = `${online ? "▶ " : "📌 "}${label}`;
      openBtn.title = online
        ? (state.lang === "en" ? `Analyze now: ${rawItem}` : `Analizar ahora: ${rawItem}`)
        : (state.lang === "en" ? "Saved until connection returns" : "Guardado hasta que vuelva el internet");
      openBtn.addEventListener("click", () => {
        if (!state.isOnline) {
          showToast(t("offline_saved_toast"), "clipboard");
          return;
        }
        state.pendingLinks = state.pendingLinks.filter((x) => x !== rawItem);
        savePendingLinks();
        renderPendingQueue();
        analyzeUrl(rawItem);
      });

      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "offline-queue-rm";
      rmBtn.setAttribute("aria-label", "Quitar");
      rmBtn.textContent = "✕";
      rmBtn.addEventListener("click", () => {
        state.pendingLinks = state.pendingLinks.filter((x) => x !== rawItem);
        savePendingLinks();
        renderPendingQueue();
        playSound("pop");
      });

      chip.appendChild(openBtn);
      chip.appendChild(rmBtn);
      el.offlineQueueList.appendChild(chip);
    });
  }

  function addPendingLink(rawItem) {
    const clean = String(rawItem || "").trim();
    if (!clean) return;
    state.pendingLinks = [clean, ...state.pendingLinks.filter((x) => x !== clean)].slice(0, 20);
    savePendingLinks();
    renderPendingQueue();
  }

  function syncOfflineUI(announceReconnect = false) {
    const online = typeof navigator === "undefined" ? true : navigator.onLine !== false;
    const wasOffline = !state.isOnline;
    state.isOnline = online;
    if (el.offlineBanner) el.offlineBanner.hidden = online;
    document.body.classList.toggle("is-offline", !online);
    renderPendingQueue();
    if (announceReconnect && online && wasOffline) {
      playSound("chime");
      showToast(state.pendingLinks.length > 0 ? t("offline_back_pending") : t("offline_back_online"), "check");
      checkHealth();
      checkWebOtaUpdate(true);
    }
  }

  /* ---------- REAL Analyze URL & Direct Search (/api/info & /api/search) ---------- */
  async function analyzeUrl(rawInput, { forcePlaylist = false, preferMode = null } = {}) {
    const raw = String(rawInput || "").trim();
    if (!raw) {
      showToast("¡Pega un enlace o escribe una canción arriba!", "link");
      el.urlInput.focus();
      return;
    }
    hideError();

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      syncOfflineUI(false);
      addPendingLink(raw);
      playSound("pop");
      showToast(t("offline_saved_toast"), "clipboard");
      return;
    }

    // If it's NOT a URL, run direct search via /api/search!
    if (!forcePlaylist && !looksLikeUrl(raw)) {
      await runDirectSearch(raw, preferMode);
      return;
    }

    const url = normalizeUrlInput(raw);
    el.urlInput.value = url;
    if (el.plUrlInput && forcePlaylist) el.plUrlInput.value = url;
    if (el.searchSheet) el.searchSheet.hidden = true;

    isAnalyzing = true;
    if (el.btnAnalyze) el.btnAnalyze.classList.add("is-loading");
    setLoadingDotsLabel(el.btnAnalyzeText, t("analyzing_btn"));
    if (el.btnPlAnalyze) el.btnPlAnalyze.classList.add("is-loading");
    setLoadingDotsLabel(el.btnPlAnalyzeText, t("pl_loading_btn"));

    let wakeToastTimer = null;
    if (getApiBase()) {
      wakeToastTimer = setTimeout(() => {
        showToast(
          state.lang === "en"
            ? "Waking up server... just a few seconds on first visit ☁️"
            : "Despertando el servidor... unos segundos en el primer uso ☁️",
          "sparkles"
        );
      }, 6500);
    }

    try {
      const res = await fetch(apiUrl("/api/info"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, force_playlist: Boolean(forcePlaylist) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "No se pudo analizar ese enlace.");

      if (data.kind === "playlist") {
        renderRealPlaylist(data, preferMode);
        showToast(`¡Playlist lista: ${data.item_count} temas!`, "cassette");
      } else {
        const mediaObj = {
          ...data,
          isDemo: false,
          url: data.spotify_url || data.webpage_url || url,
          platformEmoji: platformIconFor(data.platform || url),
          views: data.view_count ? `${Number(data.view_count).toLocaleString("es-ES")} vistas` : (data.platform || "HD"),
        };
        state.media = mediaObj;
        state.selectedVideoOpt = null;
        state.selectedAudioOpt = null;
        focusedSingleTaskId = null;

        const targetMode = preferMode || (state.mode === "batch" ? (data.default_mode || "mp3") : (data.video_options && data.video_options.length ? state.mode : "mp3"));
        state.mode = targetMode;
        el.workbenchCard.dataset.activeMode = targetMode;
        document.querySelectorAll(".folder-tab").forEach((tab) => {
          const active = tab.dataset.mode === targetMode;
          tab.classList.toggle("is-active", active);
          tab.setAttribute("aria-selected", String(active));
        });
        el.singlePanel.hidden = false;
        el.batchPanel.hidden = true;

        renderMediaCard(true);
        playSound("pop");
        scrollCardToCenter(el.ticket);
        showToast("¡Enlace analizado y listo para bajar!", "cool");

        // Local instant mood + async Gemini upgrade!
        const det = detectMusicMood({
          title: mediaObj.title,
          uploader: mediaObj.uploader,
          extra: [...(mediaObj.tags || []), ...(mediaObj.categories || []), mediaObj.description_snippet || ""],
        });
        const localProf = setActiveMood(det, { wave: true });
        updateSingleVibeChip(localProf);
        requestAiMoodForContent({
          mediaType: "single",
          title: mediaObj.title,
          uploader: mediaObj.uploader,
          platform: mediaObj.platform,
          url: mediaObj.url,
          tags: mediaObj.tags || [],
          categories: mediaObj.categories || [],
          descriptionSnippet: mediaObj.description_snippet || "",
        });
      }
    } catch (err) {
      showError(err.message || "Error analizando el enlace.");
      showToast("No se pudo analizar ese enlace", "fire");
    } finally {
      if (wakeToastTimer) clearTimeout(wakeToastTimer);
      isAnalyzing = false;
      if (el.btnAnalyze) el.btnAnalyze.classList.remove("is-loading");
      if (el.btnAnalyzeText) el.btnAnalyzeText.textContent = t("analyze_btn");
      if (el.btnPlAnalyze) el.btnPlAnalyze.classList.remove("is-loading");
      if (el.btnPlAnalyzeText) el.btnPlAnalyzeText.textContent = t("pl_load_btn");
    }
  }

  async function runDirectSearch(query, preferMode = null) {
    isAnalyzing = true;
    if (el.btnAnalyze) el.btnAnalyze.classList.add("is-loading");
    setLoadingDotsLabel(el.btnAnalyzeText, t("searching_btn"));
    let wakeToastTimer = null;
    if (getApiBase()) {
      wakeToastTimer = setTimeout(() => {
        showToast(
          state.lang === "en"
            ? "Waking up server... just a few seconds on first visit ☁️"
            : "Despertando el servidor... unos segundos en el primer uso ☁️",
          "sparkles"
        );
      }, 6500);
    }
    try {
      const res = await fetch(apiUrl("/api/search"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, limit: 8 }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "No se pudo realizar la búsqueda.");
      const results = data.results || [];
      if (!results.length) {
        showToast("No encontré resultados para esa búsqueda.", "wink_tongue");
        return;
      }
      if (el.searchTitle) el.searchTitle.textContent = `Resultados para "${query}" (${results.length})`;
      const frag = document.createDocumentFragment();
      for (const item of results) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-card-item";
        btn.innerHTML = `
          <span class="search-card-thumb">
            <img src="${escapeHtml(resolveFastThumbUrl(item.thumbnail))}" alt="" loading="lazy" referrerpolicy="no-referrer" />
            ${item.duration_text ? `<span class="search-card-dur">${escapeHtml(item.duration_text)}</span>` : ""}
          </span>
          <span class="search-card-meta">
            <div class="search-card-name">${escapeHtml(item.title)}</div>
            <div class="search-card-sub">${escapeHtml(item.uploader || "YouTube")}</div>
          </span>
        `;
        btn.addEventListener("click", () => {
          playSound("pop");
          analyzeUrl(item.url, { preferMode });
        });
        frag.appendChild(btn);
      }
      el.searchGrid.replaceChildren(frag);
      el.searchSheet.hidden = false;
      playSound("paper");
      scrollCardToCenter(el.searchSheet);
    } catch (err) {
      showError(err.message || "Error buscando canciones.");
    } finally {
      if (wakeToastTimer) clearTimeout(wakeToastTimer);
      isAnalyzing = false;
      if (el.btnAnalyze) el.btnAnalyze.classList.remove("is-loading");
      if (el.btnAnalyzeText) el.btnAnalyzeText.textContent = t("analyze_btn");
    }
  }

  /* ---------- REAL Playlist Workbench (Inside Mixtape / Playlist Tab) ---------- */
  function renderRealPlaylist(pl, preferMode = null) {
    state.playlist = pl;
    state.plSelectedIds = new Set((pl.items || []).map((it) => String(it.index)));
    state.plItemStatuses = {};
    state.plFilterQuery = "";
    focusedPlaylistTaskId = null;

    if (el.plUrlInput && pl.webpage_url) el.plUrlInput.value = pl.webpage_url;
    if (el.plFilterInput) el.plFilterInput.value = "";
    if (el.plThumb) {
      el.plThumb.src = resolveFastThumbUrl(pl.thumbnail);
      el.plThumb.onerror = () => { el.plThumb.src = PLACEHOLDER_THUMB; };
    }
    if (el.plPlatformPill) el.plPlatformPill.textContent = pl.platform || "Playlist";
    if (el.plCountPill) el.plCountPill.textContent = `${pl.item_count} ${pl.item_count === 1 ? "tema" : "temas"}`;
    if (el.plDurationPill) {
      el.plDurationPill.textContent = pl.total_duration_text || "";
      el.plDurationPill.hidden = !pl.total_duration_text;
    }
    if (el.plTitle) el.plTitle.textContent = pl.title || "Playlist";
    if (el.plUploader) el.plUploader.textContent = pl.uploader || "";
    if (el.plParallelLabel) el.plParallelLabel.textContent = `Paralelo ×${state.playlistConcurrency} · Empaquetado en .ZIP`;
    if (el.plEmbedThumb) el.plEmbedThumb.checked = state.embedThumb;
    if (el.plAskSave) el.plAskSave.checked = state.askSave;
    if (el.plAskSaveWrap) el.plAskSaveWrap.hidden = !supportsSavePicker;

    // Unavailable / omitted items note
    const unavail = pl.unavailable_items || [];
    if (el.plUnavailableWrap && unavail.length > 0) {
      el.plUnavailSummary.textContent = `${unavail.length} ${unavail.length === 1 ? "elemento no disponible omitido" : "elementos no disponibles omitidos"}`;
      el.plUnavailList.innerHTML = unavail
        .map((u) => `<div class="pl-unavail-row"><span><strong>#${escapeHtml(u.position)}</strong> · ${escapeHtml(u.reason)}</span>${u.url ? `<a href="${escapeHtml(u.url)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>` : ""}</div>`)
        .join("");
      el.plUnavailList.hidden = true;
      el.plUnavailToggle.setAttribute("aria-expanded", "false");
      el.plUnavailableWrap.hidden = false;
    } else if (el.plUnavailableWrap) {
      el.plUnavailableWrap.hidden = true;
    }

    if (el.plProgressBox) el.plProgressBox.hidden = true;
    if (el.plRubberStamp) el.plRubberStamp.classList.remove("is-stamped");
    if (el.plFailedBox) el.plFailedBox.hidden = true;

    // Switch to Mixtape / Playlist tab & Playlist submode
    state.batchSub = "playlist";
    setMode("batch");
    el.plLiveCard.hidden = false;

    const defMode = preferMode || pl.default_mode || ((pl.platform || "").toLowerCase().includes("spotify") ? "mp3" : "mp3");
    switchPlaylistMode(defMode);
    renderPlaylistItems();
    syncFavoriteButtons();
    scrollCardToCenter(el.plLiveCard);

    // Distributed 18-track sampling across entire playlist for Gemini mixed-genre vibe!
    const samples = samplePlaylistItems(pl.items, 18);
    const det = detectMusicMood({ title: pl.title, uploader: pl.uploader, extra: samples });
    const localProf = setActiveMood(det, { wave: true });
    updatePlaylistVibeChip(localProf);
    requestAiMoodForContent({
      mediaType: "playlist",
      title: pl.title,
      uploader: pl.uploader,
      platform: pl.platform,
      url: pl.webpage_url || "",
      sampleTitles: samples,
      totalItems: (pl.items || []).length,
    });
  }

  function switchPlaylistMode(mode) {
    if (!state.playlist) return;
    state.plMode = mode === "mp4" ? "mp4" : "mp3";
    document.querySelectorAll("[data-pl-fmt]").forEach((b) => b.classList.toggle("is-active", b.dataset.plFmt === state.plMode));
    renderPlaylistPresets();
  }

  function renderPlaylistPresets() {
    if (!state.playlist || !el.plPresetGrid) return;
    const presets = state.plMode === "mp4" ? (state.playlist.video_presets || []) : (state.playlist.audio_presets || []);
    state.plSelectedPreset = state.plMode === "mp4"
      ? (presets.find((p) => p.id === "1080") || presets[0] || null)
      : (presets.find((p) => p.recommended) || presets[0] || null);

    const frag = document.createDocumentFragment();
    presets.forEach((p) => {
      const sel = state.plSelectedPreset && p.id === state.plSelectedPreset.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quality-stamp" + (sel ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(sel));
      btn.innerHTML = `
        <span class="q-main">${createEmojiHTML(p.recommended ? "star" : state.plMode === "mp4" ? "clapper" : "music", 16)}<span>${escapeHtml(p.label)}</span></span>
        <span class="q-sub">${escapeHtml(p.description || p.badge || "")}</span>
      `;
      btn.addEventListener("click", () => {
        state.plSelectedPreset = p;
        playSound("pop");
        for (const card of el.plPresetGrid.querySelectorAll(".quality-stamp")) {
          card.classList.remove("is-selected");
          card.setAttribute("aria-checked", "false");
        }
        btn.classList.add("is-selected");
        btn.setAttribute("aria-checked", "true");
        updatePlaylistSelectionUI();
      });
      frag.appendChild(btn);
    });
    el.plPresetGrid.replaceChildren(frag);
    updatePlaylistSelectionUI();
  }

  function renderPlaylistItems() {
    if (!state.playlist || !el.plItemsList) return;
    const allItems = state.playlist.items || [];
    const q = state.plFilterQuery.trim().toLowerCase();
    const filtered = q
      ? allItems.filter((it) => (it.title || "").toLowerCase().includes(q) || (it.uploader || "").toLowerCase().includes(q))
      : allItems;

    if (!filtered.length) {
      el.plItemsList.innerHTML = `<div class="history-empty">Ningún tema coincide con "${escapeHtml(state.plFilterQuery)}".</div>`;
      updatePlaylistSelectionUI();
      return;
    }

    const padLen = Math.max(2, String(allItems.length).length);
    const frag = document.createDocumentFragment();
    for (const item of filtered) {
      const key = String(item.index);
      const checked = state.plSelectedIds.has(key);
      const row = document.createElement("div");
      row.className = "pl-track-row" + (checked ? " is-checked" : "");
      row.dataset.itemUrl = item.url || "";
      const st = state.plItemStatuses[item.url];
      const stateHtml = st === "active"
        ? `<span class="pl-track-state state-active">Bajando...</span>`
        : st === "done"
          ? `<span class="pl-track-state state-done">Listo ✓</span>`
          : st === "error"
            ? `<span class="pl-track-state state-error">Falló !</span>`
            : "";

      const origPos = Number(item.playlist_pos) || Number(item.index) || 0;
      const posNote = origPos && origPos !== Number(item.index) ? `Pos. original #${origPos}` : "";
      const subParts = [item.uploader, posNote].filter(Boolean);

      row.innerHTML = `
        <span class="pl-track-check">${checked ? "✓" : ""}</span>
        <span class="pl-track-idx" title="${escapeHtml(posNote || "#" + item.index)}">${String(item.index).padStart(padLen, "0")}</span>
        <img class="pl-track-thumb" src="${escapeHtml(resolveFastThumbUrl(item.thumbnail))}" alt="" loading="lazy" referrerpolicy="no-referrer" />
        <div class="pl-track-info">
          <div class="pl-track-title">${escapeHtml(item.title)}</div>
          ${subParts.length ? `<div class="pl-track-sub">${escapeHtml(subParts.join(" · "))}</div>` : ""}
        </div>
        ${stateHtml}
        ${item.duration_text ? `<span class="pl-track-dur">${escapeHtml(item.duration_text)}</span>` : ""}
        ${item.url ? `<a class="pl-track-ext" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" title="Abrir original">↗</a>` : ""}
      `;
      const link = row.querySelector(".pl-track-ext");
      if (link) link.addEventListener("click", (e) => e.stopPropagation());
      row.addEventListener("click", () => {
        playSound("pop");
        if (state.plSelectedIds.has(key)) {
          state.plSelectedIds.delete(key);
          row.classList.remove("is-checked");
          row.querySelector(".pl-track-check").textContent = "";
        } else {
          state.plSelectedIds.add(key);
          row.classList.add("is-checked");
          row.querySelector(".pl-track-check").textContent = "✓";
        }
        updatePlaylistSelectionUI();
      });
      frag.appendChild(row);
    }
    el.plItemsList.replaceChildren(frag);
    updatePlaylistSelectionUI();
  }

  function syncPlaylistRowStatuses(statusMap) {
    if (!statusMap || !el.plItemsList) return;
    state.plItemStatuses = statusMap;
    for (const row of el.plItemsList.querySelectorAll(".pl-track-row")) {
      const st = statusMap[row.dataset.itemUrl];
      let badge = row.querySelector(".pl-track-state");
      if (!st) { if (badge) badge.remove(); continue; }
      if (!badge) {
        badge = document.createElement("span");
        const anchor = row.querySelector(".pl-track-dur") || row.querySelector(".pl-track-ext");
        row.insertBefore(badge, anchor || null);
      }
      badge.className = `pl-track-state state-${st}`;
      badge.textContent = st === "active" ? "Bajando..." : st === "done" ? "Listo ✓" : "Falló !";
    }
  }

  function updatePlaylistSelectionUI() {
    if (!state.playlist) return;
    const allItems = state.playlist.items || [];
    const total = allItems.length;
    const unavailCount = (state.playlist.unavailable_items || []).length;
    const sel = state.plSelectedIds.size;

    if (el.plSelectedCount) {
      el.plSelectedCount.textContent = unavailCount > 0
        ? `${sel} de ${total} disponibles (${unavailCount} omitidos)`
        : `${sel} de ${total} seleccionados`;
    }
    if (el.btnPlDownload) el.btnPlDownload.disabled = sel === 0 || !state.plSelectedPreset;
    if (el.btnPlDownloadText) {
      if (sel === 0) el.btnPlDownloadText.textContent = "Selecciona al menos 1 tema";
      else {
        const ext = state.plMode.toUpperCase();
        const noun = state.plMode === "mp3" ? (sel === 1 ? "audio" : "audios") : (sel === 1 ? "video" : "videos");
        el.btnPlDownloadText.textContent = `¡Bajar ${sel} ${noun} en ${ext}${sel > 1 ? " (ZIP)" : ""}!`;
      }
    }

    if (el.plEstimateLine) {
      if (sel === 0 || !state.plSelectedPreset) { el.plEstimateLine.hidden = true; return; }
      const selItems = allItems.filter((it) => state.plSelectedIds.has(String(it.index)));
      const totalSec = selItems.reduce((acc, it) => acc + (Number(it.duration) || 210), 0);
      const workers = Math.min(state.playlistConcurrency, sel);
      let estBytes = 0, serialSec = 0;
      if (state.plMode === "mp3") {
        const kbps = state.plSelectedPreset.bitrate || 192;
        estBytes = (totalSec * kbps * 1000) / 8;
        serialSec = estBytes / (2.2 * 1024 * 1024) + sel * 3.0;
      } else {
        const kbpsMap = { 0: 5500, 1080: 3200, 720: 1600, 480: 850, 360: 450 };
        const kbps = kbpsMap[state.plSelectedPreset.max_height] || 2200;
        estBytes = (totalSec * kbps * 1000) / 8;
        serialSec = estBytes / (2.8 * 1024 * 1024) + sel * 3.2;
      }
      const parallelSec = serialSec / Math.max(1, workers * 0.85);
      el.plEstimateLine.textContent = `⏱ Estimado (×${workers} en paralelo): ${formatApproxSeconds(parallelSec)} aprox. · Peso aprox.: ${formatApproxBytes(estBytes)}`;
      el.plEstimateLine.hidden = false;
    }
  }

  /* ---------- Parallel Multi-Download Queue (×3 Simultaneous + Unlimited FIFO) ---------- */
  function isTaskFinished(t) { return t.status === "ready" || t.status === "error" || t.status === "cancelled"; }
  function isTaskRunning(t) { return t.status === "starting" || t.status === "downloading" || t.status === "processing"; }
  function getRunningTasks() { return downloadTasks.filter(isTaskRunning); }
  function getQueuedTasks() { return downloadTasks.filter((t) => t.status === "queued"); }
  function findTask(id) { return downloadTasks.find((t) => t.id === id) || null; }

  function closeTaskEventSource(task) {
    if (task && task.es) { try { task.es.close(); } catch (_) {} task.es = null; }
  }

  function syncOdometer(value) {
    const n = Math.max(0, Math.floor(Number(value) || 0));
    state.downloadsCount = n;
    if (el.odometerDigits) {
      el.odometerDigits.textContent = n >= 1_000_000 ? formatCompactCount(n) : n.toLocaleString("en-US");
      const pill = el.odometerDigits.closest(".odometer-pill");
      if (pill) pill.title = n.toLocaleString("en-US");
    }
  }

  function bumpOdometer(delta = 1, serverValue = null) {
    if (serverValue != null && !Number.isNaN(Number(serverValue))) {
      syncOdometer(Number(serverValue));
    } else {
      syncOdometer(state.downloadsCount + delta);
    }
  }

  function enqueueDownloadTask(cfg) {
    const task = {
      id: `dl-${nextTaskSeq++}`,
      kind: cfg.kind || "single",
      endpoint: cfg.endpoint,
      payload: cfg.payload,
      mode: cfg.mode || "mp3",
      saveKind: cfg.saveKind || cfg.mode || "mp3",
      qualityLabel: cfg.qualityLabel || "",
      title: cfg.title || "Descarga",
      platform: cfg.platform || "Web",
      thumb: cfg.thumb || PLACEHOLDER_THUMB,
      sourceUrl: cfg.sourceUrl || "",
      itemCount: cfg.itemCount || 1,
      saveHandle: cfg.saveHandle || null,
      status: "queued",
      percent: 0,
      stage: "En cola...",
      statsText: "",
      error: "",
      jobId: null,
      fileUrl: "",
      filename: "",
      filesizeText: "",
      itemStatuses: {},
      failedDetails: [],
      seenActiveUrls: new Set(),
      es: null,
      queuePos: 0,
    };

    downloadTasks.unshift(task);
    if (task.kind === "playlist") focusedPlaylistTaskId = task.id;
    else focusedSingleTaskId = task.id;

    trayDismissed = false;
    trayCollapsed = false;
    dispatchDownloadQueue();
    mirrorTaskToInlinePanel(task);
    return task;
  }

  function dispatchDownloadQueue() {
    let running = getRunningTasks().length;
    const queued = getQueuedTasks().reverse(); // FIFO oldest queued first
    for (const qTask of queued) {
      if (running < state.maxConcurrentJobs) {
        running += 1;
        launchTaskOnServer(qTask);
      }
    }
    const stillQueued = getQueuedTasks().reverse();
    stillQueued.forEach((t, idx) => {
      t.queuePos = idx + 1;
      t.stage = `En cola #${idx + 1} · iniciará sola`;
    });
    renderDownloadTray();
  }

  async function launchTaskOnServer(task) {
    task.status = "starting";
    task.stage = "Conectando con el servidor...";
    task.percent = 2;
    renderDownloadTray();
    mirrorTaskToInlinePanel(task);

    try {
      const res = await fetch(apiUrl(task.endpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task.payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "No se pudo iniciar la descarga.");
      task.jobId = data.job_id;
      attachTaskEventSource(task);
    } catch (err) {
      task.status = "error";
      task.error = err.message || "Error al iniciar la descarga.";
      task.stage = task.error;
      task.saveHandle = null;
      showError(task.error);
      mirrorTaskToInlinePanel(task);
      dispatchDownloadQueue();
    }
  }

  function attachTaskEventSource(task) {
    closeTaskEventSource(task);
    const es = new EventSource(apiUrl(`/api/progress/${task.jobId}`));
    task.es = es;

    es.onmessage = async (event) => {
      let data;
      try { data = JSON.parse(event.data); } catch (_) { return; }
      const pct = Math.max(0, Math.min(100, Number(data.percent || 0)));
      task.percent = pct;
      task.stage = data.stage_label || (task.kind === "playlist" ? "Procesando lote..." : "Procesando...");

      const statParts = [];
      if (task.kind === "playlist") {
        if (data.item_statuses) task.itemStatuses = data.item_statuses;
        if (data.failed_details) task.failedDetails = data.failed_details;
        if (data.total_items > 0) {
          statParts.push(`${data.completed_items || 0}/${data.total_items}`);
          if (data.failed_items > 0) statParts.push(`Omitidos: ${data.failed_items}`);
        }
        if (data.batch_eta) statParts.push(`Restante: ${data.batch_eta}`);
        if (data.speed) statParts.push(data.speed);
      } else {
        if (data.downloaded_text && data.total_text) statParts.push(`${data.downloaded_text} / ${data.total_text}`);
        else if (data.downloaded_text) statParts.push(data.downloaded_text);
        if (data.speed) statParts.push(data.speed);
        if (data.eta) statParts.push(`Restante: ${data.eta}`);
      }
      task.statsText = statParts.join(" · ");

      if (data.status === "ready") {
        closeTaskEventSource(task);
        const fileUrl = apiUrl(`/api/file/${task.jobId}`);
        const defName = task.kind === "playlist" ? `playlist.${task.saveKind}` : `descarga.${task.mode}`;
        const finalName = data.filename || defName;
        task.fileUrl = fileUrl;
        task.filename = finalName;
        task.filesizeText = data.filesize_text || "";

        const handle = task.saveHandle;
        task.saveHandle = null;
        if (handle) {
          task.status = "processing";
          task.stage = `Guardando en "${handle.name}"...`;
          renderDownloadTray();
          mirrorTaskToInlinePanel(task);
          try {
            await streamUrlToHandle(fileUrl, handle);
            task.stage = `¡Guardado como "${handle.name}"!`;
          } catch (_) {
            task.stage = "¡Listo! Pulsa Guardar";
            showToast("No se pudo escribir directo; usa el botón Guardar", "fire");
          }
        } else {
          task.stage = "¡Descarga lista!";
          scheduleBrowserDownload(fileUrl, finalName);
        }

        task.status = "ready";
        task.percent = 100;
        setTabDownloadState(100, true);
        playSound(state.activeSeason === "xmas" ? "jingle" : state.activeSeason === "newyear" ? "firework" : "chime");
        spawnConfetti(task.kind === "playlist" ? el.btnPlDownload : el.btnDownload);
        bumpOdometer(task.kind === "playlist" ? Math.max(1, data.completed_items || 1) : 1, data.server_total_downloads);

        state.history.unshift({
          id: "dl-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
          name: finalName,
          mode: task.mode,
          quality: task.qualityLabel + (task.saveKind === "zip" ? " ZIP" : ""),
          size: task.filesizeText || "Listo",
          platform: task.platform,
          sourceUrl: task.sourceUrl,
          fileUrl,
          saveKind: task.saveKind,
          liveInSession: true,
          createdAt: Date.now(),
        });
        saveHistory();
        renderHistory();
        renderQuickChips();
        showToast(`¡Descargado "${finalName}"!`, "check");

        mirrorTaskToInlinePanel(task);
        dispatchDownloadQueue();
      } else if (data.status === "error") {
        closeTaskEventSource(task);
        task.saveHandle = null;
        task.status = "error";
        task.error = data.error || "Error durante la descarga.";
        task.stage = task.error;
        showError(task.error);
        mirrorTaskToInlinePanel(task);
        dispatchDownloadQueue();
      } else if (data.status === "cancelled") {
        closeTaskEventSource(task);
        task.saveHandle = null;
        task.status = "cancelled";
        task.stage = "Descarga cancelada";
        mirrorTaskToInlinePanel(task);
        dispatchDownloadQueue();
      } else {
        task.status = data.status === "processing" ? "processing" : "downloading";
        setTabDownloadState(Math.round(pct), false);
        renderDownloadTray();
        mirrorTaskToInlinePanel(task);
      }
    };

    es.onerror = () => {
      if (isTaskFinished(task)) return;
      closeTaskEventSource(task);
      task.saveHandle = null;
      task.status = "error";
      task.error = "Se perdió la conexión con el servidor.";
      task.stage = task.error;
      mirrorTaskToInlinePanel(task);
      dispatchDownloadQueue();
    };
  }

  async function cancelDownloadTask(taskId) {
    const task = findTask(taskId);
    if (!task || isTaskFinished(task)) return;
    playSound("snip");
    if (task.status === "queued" || (task.status === "starting" && !task.jobId)) {
      task.status = "cancelled";
      task.stage = "Cancelada";
      task.saveHandle = null;
      mirrorTaskToInlinePanel(task);
      dispatchDownloadQueue();
      return;
    }
    task.stage = "Cancelando...";
    renderDownloadTray();
    mirrorTaskToInlinePanel(task);
    try { await fetch(apiUrl(`/api/cancel/${task.jobId}`), { method: "POST" }); } catch (_) {}
  }

  function retryDownloadTask(taskId) {
    const task = findTask(taskId);
    if (!task || !isTaskFinished(task)) return;
    task.jobId = null;
    task.status = "queued";
    task.percent = 0;
    task.error = "";
    task.stage = "En cola...";
    task.statsText = "";
    task.fileUrl = "";
    task.itemStatuses = {};
    task.failedDetails = [];
    task.seenActiveUrls = new Set();
    dispatchDownloadQueue();
    mirrorTaskToInlinePanel(task);
  }

  function removeDownloadTask(taskId) {
    const idx = downloadTasks.findIndex((t) => t.id === taskId);
    if (idx < 0 || !isTaskFinished(downloadTasks[idx])) return;
    closeTaskEventSource(downloadTasks[idx]);
    downloadTasks.splice(idx, 1);
    renderDownloadTray();
  }

  function mirrorTaskToInlinePanel(task) {
    if (!task) return;
    if (task.kind === "single" && task.id === focusedSingleTaskId) {
      el.receiptProgress.hidden = false;
      el.receiptStep.textContent = task.stage;
      el.receiptPct.textContent = `${Math.round(task.percent)}%`;
      el.receiptBarFill.style.width = `${Math.max(4, task.percent)}%`;
      el.receiptStats.textContent = task.statsText || (task.filesizeText ? `${task.filename} · ${task.filesizeText}` : "");
      el.rubberStamp.classList.toggle("is-stamped", task.status === "ready");
      el.btnCancelSingle.hidden = isTaskFinished(task);
      if (task.status === "ready" && task.fileUrl) {
        el.manualDownloadLink.href = task.fileUrl;
        el.manualDownloadLink.dataset.filename = task.filename;
        el.manualDownloadLink.dataset.kind = task.saveKind;
        el.manualDownloadLink.hidden = false;
      } else {
        el.manualDownloadLink.hidden = true;
      }
    } else if (task.kind === "playlist" && task.id === focusedPlaylistTaskId && el.plProgressBox) {
      el.plProgressBox.hidden = false;
      el.plProgressStage.textContent = task.stage;
      el.plProgressPct.textContent = `${Math.round(task.percent)}%`;
      el.plProgressFill.style.width = `${Math.max(4, task.percent)}%`;
      el.plProgressStats.textContent = task.statsText || (task.filesizeText ? `${task.filename} · ${task.filesizeText}` : "");
      el.plRubberStamp.classList.toggle("is-stamped", task.status === "ready");
      el.btnPlCancel.hidden = isTaskFinished(task);
      syncPlaylistRowStatuses(task.itemStatuses);
      if (task.status === "ready" && task.fileUrl) {
        el.plManualDownload.href = task.fileUrl;
        el.plManualDownload.dataset.filename = task.filename;
        el.plManualDownload.dataset.kind = task.saveKind;
        el.plManualDownload.hidden = false;
      } else {
        el.plManualDownload.hidden = true;
      }
      if (task.failedDetails && task.failedDetails.length > 0 && el.plFailedBox) {
        el.plFailedHead.textContent = `${task.failedDetails.length} elementos omitidos por error:`;
        el.plFailedList.innerHTML = task.failedDetails
          .map((f) => `<div class="pl-unavail-row"><span>#${escapeHtml(f.index)} · ${escapeHtml(f.title)} (${escapeHtml(f.reason)})</span>${f.url ? `<a href="${escapeHtml(f.url)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>` : ""}</div>`)
          .join("");
        el.plFailedBox.hidden = false;
      }
    }
  }

  function renderDownloadTray() {
    const total = downloadTasks.length;
    const running = getRunningTasks();
    const queued = getQueuedTasks();
    const active = running.length + queued.length;
    const finished = downloadTasks.filter(isTaskFinished).length;

    if (el.dlTrayMaxSlots) el.dlTrayMaxSlots.textContent = String(state.maxConcurrentJobs);

    // Topbar live pill
    if (el.queuePillBtn && el.queuePillLabel) {
      el.queuePillBtn.hidden = total === 0;
      el.queuePillBtn.classList.toggle("is-running", active > 0);
      el.queuePillLabel.textContent = active > 0
        ? `${running.length}/${state.maxConcurrentJobs}${queued.length ? ` (+${queued.length})` : ""}`
        : `${finished} ✓`;
    }

    const showTray = total > 0 && (!trayDismissed || active > 0);
    el.dlTray.hidden = !showTray;
    el.dlTray.classList.toggle("is-collapsed", trayCollapsed);
    document.body.classList.toggle("has-open-tray", showTray && !trayCollapsed);

    if (!showTray) return;

    const summaryParts = [];
    if (running.length) summaryParts.push(`${running.length}/${state.maxConcurrentJobs} bajando`);
    if (queued.length) summaryParts.push(`${queued.length} en cola`);
    if (!summaryParts.length) summaryParts.push(`${finished} ${finished === 1 ? "lista" : "listas"}`);
    el.dlTraySummary.textContent = summaryParts.join(" · ");
    el.dlTrayClear.hidden = finished === 0;
    el.dlTrayClose.hidden = active > 0;
    el.dlTrayToggle.textContent = trayCollapsed ? "▴" : "▾";

    const avgPct = active > 0
      ? Math.round(running.reduce((s, t) => s + t.percent, 0) / Math.max(1, running.length + queued.length))
      : 100;
    el.dlTrayMiniFill.style.width = `${avgPct}%`;

    const frag = document.createDocumentFragment();
    for (const task of downloadTasks) {
      const card = document.createElement("div");
      card.className = `dl-task-row state-${task.status}`;
      card.dataset.taskId = task.id;
      const pctTxt = task.status === "ready" ? "Listo ✓"
        : task.status === "error" ? "Error"
        : task.status === "cancelled" ? "Cancelada"
        : task.status === "queued" ? `Cola #${task.queuePos || 1}`
        : `${Math.round(task.percent)}%`;
      const metaTxt = task.status === "ready"
        ? `${task.filename}${task.filesizeText ? " · " + task.filesizeText : ""}`
        : task.statsText || task.stage;

      const actions = !isTaskFinished(task)
        ? `<button type="button" class="gel-mini-btn" data-task-action="cancel" title="Cancelar">✕</button>`
        : task.status === "ready"
          ? `<button type="button" class="gel-mini-btn gel-mini-gold" data-task-action="save" title="Guardar archivo">⬇</button><button type="button" class="gel-mini-btn" data-task-action="remove" title="Quitar">✕</button>`
          : `<button type="button" class="gel-mini-btn" data-task-action="retry" title="Reintentar">↺</button><button type="button" class="gel-mini-btn" data-task-action="remove" title="Quitar">✕</button>`;

      card.innerHTML = `
        <div class="dl-task-thumb">
          <img src="${escapeHtml(task.thumb)}" alt="" referrerpolicy="no-referrer" />
          <span class="dl-task-kind">${escapeHtml(task.saveKind === "zip" ? "ZIP" : task.mode.toUpperCase())}</span>
        </div>
        <div class="dl-task-main">
          <div class="dl-task-top">
            <span class="dl-task-name" title="${escapeHtml(task.title)}">${escapeHtml(task.title)}</span>
            <span class="dl-task-pct">${escapeHtml(pctTxt)}</span>
          </div>
          <div class="dl-task-bar"><div class="dl-task-fill" style="width:${Math.max(4, task.percent)}%"></div></div>
          <div class="dl-task-meta">${escapeHtml(metaTxt)}</div>
        </div>
        <div class="dl-task-btns">${actions}</div>
      `;
      frag.appendChild(card);
    }
    el.dlTrayBody.replaceChildren(frag);
  }

  /* ---------- Start Single, Playlist & Manual Batch Downloads ---------- */
  async function startSingleDownload() {
    if (!state.media) {
      showToast("¡Pega un enlace arriba primero!", "scissors");
      el.urlInput.focus();
      return;
    }
    const activeFmt = state.mode === "mp4" ? "mp4" : "mp3";
    const chosen = getActiveOption();
    if (!chosen) { showError("Selecciona una calidad antes de descargar."); return; }

    hideError();
    stopPreviewPlayer();

    const customTitle = (el.filenameInput.value || state.media.title || "descarga").trim();
    const total = Math.max(1, Number(state.media.duration) || 1);
    const isTrimmed = state.trimStart > 0 || state.trimEnd < total;

    let saveHandle = null;
    if (supportsSavePicker && state.askSave) {
      const picked = await pickSaveFileHandle(
        sanitizeSuggestedName(isTrimmed ? `${customTitle} [clip]` : customTitle, `.${activeFmt}`),
        activeFmt
      );
      if (picked === "cancelled") return;
      saveHandle = picked;
    }

    const selSub = activeFmt === "mp4" && state.includeSubs ? getSelectedSubtitleTrack() : null;

    playSound("snip");
    const task = enqueueDownloadTask({
      kind: "single",
      endpoint: "/api/download",
      payload: {
        url: state.media.webpage_url || state.media.url,
        mode: activeFmt,
        format_selector: activeFmt === "mp4" ? (chosen.format_selector || "bestvideo+bestaudio/best") : "bestaudio/best",
        audio_bitrate: activeFmt === "mp3" ? (Number(chosen.bitrate) || 192) : 192,
        title: customTitle,
        embed_thumbnail: state.embedThumb,
        custom_artist: state.media.spotify_url ? (state.media.uploader || "") : "",
        custom_cover_url: state.media.spotify_url ? (state.media.thumbnail || "") : "",
        start_time: isTrimmed ? state.trimStart : null,
        end_time: isTrimmed && state.trimEnd < total ? state.trimEnd : null,
        subtitle_mode: selSub ? state.subEmbedMode : "none",
        subtitle_lang: selSub ? selSub.lang : "",
        subtitle_auto: selSub ? Boolean(selSub.auto) : false,
      },
      mode: activeFmt,
      saveKind: activeFmt,
      qualityLabel: selSub ? `${chosen.label} · SUB` : chosen.label,
      title: customTitle,
      platform: state.media.platform || "Web",
      thumb: resolveFastThumbUrl(state.media.thumbnail),
      sourceUrl: state.media.spotify_url || state.media.webpage_url || state.media.url,
      saveHandle,
    });

    showToast(
      task.status === "queued"
        ? `Agregado a la cola #${task.queuePos} · puedes seguir pegando links`
        : "Descargando en segundo plano · puedes seguir pegando links",
      "rocket"
    );
  }

  async function startPlaylistDownload() {
    if (!state.playlist || !state.plSelectedPreset || state.plSelectedIds.size === 0) return;
    hideError();
    const selectedItems = (state.playlist.items || [])
      .filter((it) => state.plSelectedIds.has(String(it.index)))
      .map((it) => ({
        url: it.url,
        title: it.title,
        artist: it.uploader || "",
        duration: it.duration || null,
        cover_url: it.thumbnail || state.playlist.thumbnail || "",
      }));
    if (!selectedItems.length) return;

    const chosenMode = state.plMode;
    const isZip = selectedItems.length > 1;
    const saveKind = isZip ? "zip" : chosenMode;
    let saveHandle = null;

    if (supportsSavePicker && el.plAskSave && el.plAskSave.checked) {
      const base = isZip ? `${state.playlist.title || "Playlist"} (${chosenMode.toUpperCase()})` : selectedItems[0].title;
      const picked = await pickSaveFileHandle(sanitizeSuggestedName(base, `.${saveKind}`), saveKind);
      if (picked === "cancelled") return;
      saveHandle = picked;
    }

    playSound("snip");
    if (el.plFailedBox) el.plFailedBox.hidden = true;
    state.plItemStatuses = {};
    syncPlaylistRowStatuses({});

    const task = enqueueDownloadTask({
      kind: "playlist",
      endpoint: "/api/download-playlist",
      payload: {
        playlist_title: state.playlist.title || "Playlist",
        mode: chosenMode,
        max_height: chosenMode === "mp4" ? state.plSelectedPreset.max_height : 0,
        audio_bitrate: chosenMode === "mp3" ? state.plSelectedPreset.bitrate : 192,
        embed_thumbnail: el.plEmbedThumb ? el.plEmbedThumb.checked : state.embedThumb,
        items: selectedItems,
      },
      mode: chosenMode,
      saveKind,
      qualityLabel: state.plSelectedPreset.label,
      title: state.playlist.title || "Playlist",
      platform: state.playlist.platform || "Web",
      thumb: resolveFastThumbUrl(state.playlist.thumbnail),
      sourceUrl: state.playlist.webpage_url || "",
      itemCount: selectedItems.length,
      saveHandle,
    });

    showToast(
      task.status === "queued"
        ? `Playlist en cola #${task.queuePos} · sigue descargando otros links sin esperar`
        : "Bajando playlist en paralelo ×3 · puedes seguir bajando otros links",
      "rocket"
    );
  }

  /* ---------- Manual Multi-Link Batch Mode (Real Backend Queue!) ---------- */
  function getBatchLines() {
    return (el.batchTextarea ? el.batchTextarea.value : "").split(/\r?\n/).map((l) => normalizeUrlInput(l)).filter(looksLikeUrl);
  }

  function renderBatchChecklist() {
    if (!el.batchChecklist) return;
    const lines = getBatchLines();
    const frag = document.createDocumentFragment();
    lines.forEach((line, idx) => {
      const row = document.createElement("div");
      row.className = "batch-row";
      row.innerHTML = `<span class="batch-row-url">${createEmojiHTML(platformIconFor(line), 18)}<span>${escapeHtml(line)}</span></span><span>#${idx + 1}</span>`;
      frag.appendChild(row);
    });
    el.batchChecklist.replaceChildren(frag);
    const fmtLabel = state.batchFmt === "mp3" ? "MP3 320 kbps" : "MP4 1080p HD";
    if (el.batchSummary) el.batchSummary.textContent = `${lines.length} enlace${lines.length === 1 ? "" : "s"} válido${lines.length === 1 ? "" : "s"} · ${fmtLabel}`;
  }

  async function runManualBatchDownload() {
    const lines = getBatchLines();
    if (!lines.length) { showToast("Pega al menos un enlace válido (uno por renglón).", "clipboard"); return; }
    playSound("snip");
    const chosenMode = state.batchFmt;
    // Empty title lets yt-dlp keep real titles & backend auto-resolve real Spotify metadata + covers!
    const items = lines.map((u) => ({ url: u, title: "", artist: "", duration: null, cover_url: "" }));
    const isZip = items.length > 1;
    const saveKind = isZip ? "zip" : chosenMode;

    enqueueDownloadTask({
      kind: "playlist",
      endpoint: "/api/download-playlist",
      payload: {
        playlist_title: `Mixtape (${items.length} enlaces)`,
        mode: chosenMode,
        max_height: chosenMode === "mp4" ? 1080 : 0,
        audio_bitrate: chosenMode === "mp3" ? 320 : 192,
        embed_thumbnail: state.embedThumb,
        items,
      },
      mode: chosenMode,
      saveKind,
      qualityLabel: chosenMode === "mp3" ? "320 kbps" : "1080p",
      title: `Mixtape (${items.length} enlaces)`,
      platform: "Mixtape",
      thumb: PLACEHOLDER_THUMB,
      sourceUrl: lines[0],
      itemCount: items.length,
    });
    showToast(`¡Mixtape de ${lines.length} enlaces enviado a la bandeja!`, "rocket");
  }

  /* ---------- Real Favorites & Dynamic Quick Shortcuts ---------- */
  function isFavoritedUrl(url) {
    if (!url) return false;
    return state.favorites.some((f) => f.sourceUrl === url);
  }

  function toggleFavorite(item) {
    if (!item || !item.sourceUrl) return;
    const idx = state.favorites.findIndex((f) => f.sourceUrl === item.sourceUrl);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      playSound("paper");
      showToast("Quitado de favoritos", "heart_sparkle");
    } else {
      state.favorites.unshift({
        title: item.title || "Guardado",
        platform: item.platform || "Web",
        thumb: item.thumb || "",
        durationText: item.durationText || "",
        metaText: item.metaText || item.platform || "Favorito",
        sourceUrl: item.sourceUrl,
      });
      state.favorites = state.favorites.slice(0, 24);
      playSound("chime");
      showToast("¡Guardado en tus favoritos!", "heart_sparkle");
    }
    saveFavorites();
    syncFavoriteButtons();
    renderQuickChips();
    renderHistory();
  }

  function syncFavoriteButtons() {
    if (el.btnFavSingle && state.media) {
      const url = state.media.spotify_url || state.media.webpage_url || state.media.url;
      const fav = isFavoritedUrl(url);
      el.btnFavSingle.classList.toggle("is-fav", fav);
      el.btnFavSingle.textContent = fav ? t("fav_saved") : t("fav_add");
    }
    if (el.btnFavPl && state.playlist) {
      const url = state.playlist.webpage_url || "";
      const fav = isFavoritedUrl(url);
      el.btnFavPl.classList.toggle("is-fav", fav);
      el.btnFavPl.textContent = fav ? t("fav_saved") : t("fav_add");
    }
  }

  function renderQuickChips() {
    if (!el.quickChipsBar || !el.quickChipsList) return;
    const seen = new Set();
    const entries = [];
    for (const f of state.favorites) {
      if (f && f.sourceUrl && !seen.has(f.sourceUrl)) {
        seen.add(f.sourceUrl);
        const isPl = /^playlist\b/i.test(f.metaText || "");
        entries.push({ title: f.title, url: f.sourceUrl, isFav: true, isPlaylist: isPl, icon: "heart_sparkle" });
      }
      if (entries.length >= 4) break;
    }
    if (entries.length < 4) {
      for (const h of state.history) {
        if (h && h.sourceUrl && !seen.has(h.sourceUrl)) {
          seen.add(h.sourceUrl);
          entries.push({ title: h.name.replace(/\.(mp3|mp4|zip)$/i, ""), url: h.sourceUrl, isFav: false, isPlaylist: false, icon: h.mode === "mp4" ? "clapper" : "headphones" });
        }
        if (entries.length >= 4) break;
      }
    }

    if (!entries.length) {
      el.quickChipsBar.hidden = true;
      return;
    }
    if (el.quickChipsLabel) {
      el.quickChipsLabel.textContent = state.favorites.length > 0 ? t("quick_favs_recents") : t("quick_recents");
    }
    const frag = document.createDocumentFragment();
    for (const item of entries) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scrap-btn" + (item.isFav ? " scrap-btn-fav" : "");
      const shortTitle = item.title.length > 28 ? item.title.slice(0, 27) + "…" : item.title;
      btn.title = item.title;
      btn.innerHTML = `${createEmojiHTML(item.icon, 16)}<span>${escapeHtml(shortTitle)}</span>`;
      btn.addEventListener("click", () => {
        playSound("pop");
        el.urlInput.value = item.url;
        analyzeUrl(item.url, { forcePlaylist: Boolean(item.isPlaylist) });
      });
      frag.appendChild(btn);
    }
    if (state.favorites.length > 4) {
      const moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.className = "scrap-btn scrap-btn-more";
      moreBtn.title = t("hist_favs");
      moreBtn.textContent = t("quick_see_all", { n: state.favorites.length });
      moreBtn.addEventListener("click", () => {
        playSound("pop");
        setHistoryFilter("favorites");
        const sec = $("libreta-historial");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      frag.appendChild(moreBtn);
    }
    el.quickChipsList.replaceChildren(frag);
    el.quickChipsBar.hidden = false;
  }

  function setHistoryFilter(filter) {
    const valid = ["all", "mp3", "mp4", "favorites"];
    state.histFilter = valid.includes(filter) ? filter : "all";
    document.querySelectorAll(".hist-filter").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.histFilter === state.histFilter);
    });
    renderHistory();
  }

  /* ---------- History & Favorites (`Libreta de Descargas`) with Live Relative Timestamps ---------- */
  function renderHistory() {
    if (el.historyCountBadge) {
      el.historyCountBadge.textContent = formatCompactCount(state.history.length);
      const btn = el.historyCountBadge.closest("a");
      if (btn) btn.title = `${state.lang === "en" ? "Saved downloads" : "Mis descargas guardadas"} (${state.history.length.toLocaleString("en-US")})`;
    }
    if (el.histFavCount) {
      el.histFavCount.textContent = formatCompactCount(state.favorites.length);
      el.histFavCount.hidden = state.favorites.length === 0;
    }

    const isFavTab = state.histFilter === "favorites";
    if (el.historySearch) {
      el.historySearch.placeholder = isFavTab ? t("hist_search_fav") : t("hist_search_track");
    }
    if (el.btnClearHistory) {
      el.btnClearHistory.textContent = isFavTab ? t("hist_clear_favs") : t("hist_clear");
    }

    const q = state.histQuery.trim().toLowerCase();

    if (isFavTab) {
      const filteredFavs = state.favorites.filter((fav) => {
        if (!q) return true;
        return (
          (fav.title || "").toLowerCase().includes(q) ||
          (fav.platform || "").toLowerCase().includes(q) ||
          (fav.metaText || "").toLowerCase().includes(q) ||
          (fav.sourceUrl || "").toLowerCase().includes(q)
        );
      });

      el.historyEmpty.hidden = filteredFavs.length > 0;
      if (!filteredFavs.length && state.favorites.length > 0) {
        el.historyEmpty.textContent = t("hist_empty_favs_q");
      } else if (!state.favorites.length) {
        el.historyEmpty.textContent = t("hist_empty_favs");
      }

      const frag = document.createDocumentFragment();
      filteredFavs.forEach((fav) => {
        const li = document.createElement("li");
        li.className = "history-item is-fav-row";
        const isPl = /^playlist\b/i.test(fav.metaText || "");
        const platText = fav.platform || "Web";
        const metaExtra = fav.metaText && fav.metaText.toLowerCase() !== platText.toLowerCase() ? fav.metaText : "";
        const metaLine = [platText, metaExtra].filter(Boolean).join(" · ") || (state.lang === "en" ? "Favorite" : "Favorito");
        const badgeText = isPl ? "Playlist" : platText;
        const thumbSrc = resolveFastThumbUrl(fav.thumb);

        li.innerHTML = `
          <div class="hist-thumb-wrap">
            <img class="hist-thumb" src="${escapeHtml(thumbSrc)}" alt="" loading="lazy" referrerpolicy="no-referrer" />
            ${fav.durationText ? `<span class="hist-thumb-dur">${escapeHtml(fav.durationText)}</span>` : ""}
          </div>
          <div class="hist-main">
            <div class="hist-name" title="${escapeHtml(fav.title || "Favorite")}">${escapeHtml(fav.title || "Favorite")}</div>
            <div class="hist-meta" title="${escapeHtml(fav.sourceUrl || "")}">${escapeHtml(metaLine)}</div>
          </div>
          <span class="hist-badge fav">${escapeHtml(badgeText)}</span>
          <div class="hist-actions">
            <button type="button" class="gel-mini-btn" data-fav-act="open">${escapeHtml(t("open_btn"))}</button>
            <button type="button" class="gel-mini-btn hist-remove-btn" data-fav-act="remove" aria-label="Remove">✕</button>
          </div>
        `;
        const img = li.querySelector(".hist-thumb");
        if (img) img.addEventListener("error", () => { img.src = PLACEHOLDER_THUMB; }, { once: true });

        li.querySelector('[data-fav-act="open"]').addEventListener("click", () => {
          playSound("pop");
          if (fav.sourceUrl) {
            el.urlInput.value = fav.sourceUrl;
            analyzeUrl(fav.sourceUrl, { forcePlaylist: isPl });
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
        li.querySelector('[data-fav-act="remove"]').addEventListener("click", () => {
          toggleFavorite(fav);
        });
        frag.appendChild(li);
      });
      el.historyList.replaceChildren(frag);
      return;
    }

    const filtered = state.history.filter((item) => {
      if (state.histFilter !== "all" && item.mode !== state.histFilter) return false;
      if (q && !item.name.toLowerCase().includes(q) && !(item.platform || "").toLowerCase().includes(q)) return false;
      return true;
    });

    el.historyEmpty.hidden = filtered.length > 0;
    if (!filtered.length && state.history.length > 0) {
      el.historyEmpty.textContent = t("hist_empty_filter");
    } else if (!state.history.length) {
      el.historyEmpty.textContent = t("hist_empty");
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((item) => {
      const li = document.createElement("li");
      li.className = "history-item";
      const btnLabel = item.liveInSession && item.fileUrl ? t("save_btn") : t("load_btn");
      const timeLabel = formatRelativeTime(item.createdAt, item.time);
      const fullDateTitle = item.createdAt ? new Date(item.createdAt).toLocaleString(state.lang === "en" ? "en-US" : "es-ES") : "";
      li.innerHTML = `
        ${createEmojiHTML(item.mode === "mp3" ? "headphones" : "clapper", 26)}
        <div class="hist-main">
          <div class="hist-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</div>
          <div class="hist-meta" title="${escapeHtml(fullDateTitle)}">${escapeHtml(item.platform || "Web")} · ${escapeHtml(item.size || "")} · ${escapeHtml(timeLabel)}</div>
        </div>
        <span class="hist-badge ${item.mode === "mp4" ? "mp4" : "mp3"}">${escapeHtml(item.quality || item.mode.toUpperCase())}</span>
        <button type="button" class="gel-mini-btn">${btnLabel}</button>
      `;
      li.querySelector("button").addEventListener("click", () => {
        playSound("pop");
        if (item.liveInSession && item.fileUrl) {
          saveFileWithPrompt(item.fileUrl, item.name, item.saveKind || item.mode || "mp3");
        } else if (item.sourceUrl) {
          analyzeUrl(item.sourceUrl, { preferMode: item.mode });
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
      frag.appendChild(li);
    });
    el.historyList.replaceChildren(frag);
  }

  /* ---------- Persistent Draggable Stickers & Freehand Bic Pen / Highlighter Canvas ---------- */
  function collectStickersSnapshot() {
    const defaults = [];
    el.stickerLayer.querySelectorAll(".floating-sticker:not(.is-user-added)").forEach((n, idx) => {
      defaults.push({ idx, tx: parseFloat(n.style.getPropertyValue("--tx")) || 0, ty: parseFloat(n.style.getPropertyValue("--ty")) || 0 });
    });
    const extras = [];
    el.stickerLayer.querySelectorAll(".floating-sticker.is-user-added").forEach((n) => {
      extras.push({
        key: n.dataset.stickerKey || "star", left: n.style.left, top: n.style.top,
        rot: n.style.getPropertyValue("--rot") || "0deg",
        tx: parseFloat(n.style.getPropertyValue("--tx")) || 0, ty: parseFloat(n.style.getPropertyValue("--ty")) || 0,
      });
    });
    return { defaults, extras };
  }

  function saveStickersToStorage() {
    const snapshot = collectStickersSnapshot();
    safeSet("papeldrop_stickers_v1", JSON.stringify(snapshot));
    if (!applyingRemoteSync && Cloud && Cloud.getUser()) Cloud.pushStickers(snapshot);
  }

  function applyStickersSnapshot(data) {
    if (!data || typeof data !== "object" || !el.stickerLayer) return;
    const defaultNodes = el.stickerLayer.querySelectorAll(".floating-sticker:not(.is-user-added)");
    defaultNodes.forEach((n) => {
      n.style.setProperty("--tx", "0px");
      n.style.setProperty("--ty", "0px");
    });
    if (Array.isArray(data.defaults)) {
      data.defaults.forEach((d) => {
        const n = defaultNodes[d.idx];
        if (n) {
          n.style.setProperty("--tx", `${Number(d.tx) || 0}px`);
          n.style.setProperty("--ty", `${Number(d.ty) || 0}px`);
        }
      });
    }
    el.stickerLayer.querySelectorAll(".floating-sticker.is-user-added").forEach((n) => n.remove());
    if (Array.isArray(data.extras)) {
      const frag = document.createDocumentFragment();
      data.extras.forEach((ex) => {
        if (!ex || !ex.key) return;
        const sticker = document.createElement("button");
        sticker.type = "button";
        sticker.className = "floating-sticker is-user-added";
        sticker.dataset.stickerKey = ex.key;
        sticker.style.left = ex.left || "120px"; sticker.style.top = ex.top || "120px";
        sticker.style.setProperty("--rot", ex.rot || "0deg");
        sticker.style.setProperty("--tx", `${Number(ex.tx) || 0}px`);
        sticker.style.setProperty("--ty", `${Number(ex.ty) || 0}px`);
        sticker.innerHTML = createEmojiHTML(ex.key, 58, "puffy");
        sticker.title = "¡Arrástrame por el cuaderno!";
        makeStickerDraggable(sticker);
        frag.appendChild(sticker);
      });
      el.stickerLayer.appendChild(frag);
    }
  }

  function restoreStickersFromStorage() {
    try {
      const data = JSON.parse(safeGet("papeldrop_stickers_v1", "null"));
      if (data) applyStickersSnapshot(data);
    } catch (_) {}
  }

  function makeStickerDraggable(stickerBtn) {
    let startX = 0, startY = 0, baseTx = 0, baseTy = 0;
    let curTx = parseFloat(stickerBtn.style.getPropertyValue("--tx")) || 0;
    let curTy = parseFloat(stickerBtn.style.getPropertyValue("--ty")) || 0;
    let dragging = false, rafId = 0;

    stickerBtn.addEventListener("pointerdown", (e) => {
      dragging = true;
      stickerBtn.setPointerCapture(e.pointerId);
      stickerBtn.classList.add("is-dragging");
      playSound("pop");
      startX = e.clientX; startY = e.clientY;
      baseTx = parseFloat(stickerBtn.style.getPropertyValue("--tx")) || curTx;
      baseTy = parseFloat(stickerBtn.style.getPropertyValue("--ty")) || curTy;
      curTx = baseTx; curTy = baseTy;
    });
    stickerBtn.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      curTx = baseTx + (e.clientX - startX);
      curTy = baseTy + (e.clientY - startY);
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          stickerBtn.style.setProperty("--tx", `${curTx}px`);
          stickerBtn.style.setProperty("--ty", `${curTy}px`);
          rafId = 0;
        });
      }
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      stickerBtn.style.setProperty("--tx", `${curTx}px`);
      stickerBtn.style.setProperty("--ty", `${curTy}px`);
      stickerBtn.classList.remove("is-dragging");
      playSound("paper");
      saveStickersToStorage();
    };
    stickerBtn.addEventListener("pointerup", endDrag);
    stickerBtn.addEventListener("pointercancel", endDrag);
  }

  function renderStickerPaletteButtons() {
    if (!el.stickerPalette) return;
    const frag = document.createDocumentFragment();
    STICKER_KEYS.forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-sticker-btn";
      btn.innerHTML = createEmojiHTML(key, 38, "puffy");
      btn.title = "Toca para pegar este sticker";
      btn.addEventListener("click", () => {
        const sticker = document.createElement("button");
        sticker.type = "button";
        sticker.className = "floating-sticker pop-in is-user-added";
        sticker.dataset.stickerKey = key;
        const rot = Math.round((Math.random() - 0.5) * 32);
        const layerW = el.stickerLayer.clientWidth || 340;
        const left = Math.max(16, Math.min(layerW - 80, 40 + Math.random() * Math.max(40, layerW - 140)));
        const top = 80 + Math.random() * 260;
        sticker.style.left = `${left}px`; sticker.style.top = `${top}px`;
        sticker.style.setProperty("--rot", `${rot}deg`);
        sticker.innerHTML = createEmojiHTML(key, 58, "puffy");
        sticker.title = "¡Arrástrame por el cuaderno!";
        makeStickerDraggable(sticker);
        el.stickerLayer.appendChild(sticker);
        saveStickersToStorage();
        playSound("pop");
        showToast("¡Sticker pegado! Arrástralo donde quieras.", key);
      });
      frag.appendChild(btn);
    });
    el.stickerPalette.replaceChildren(frag);
  }

  function initStickerPalette() {
    renderStickerPaletteButtons();
    restoreStickersFromStorage();
    el.stickerLayer.querySelectorAll(".floating-sticker:not(.is-user-added)").forEach(makeStickerDraggable);
  }

  const PEN_CONFIG = {
    "bic-blue": { color: "#1754c4", width: 2.6, alpha: 0.92, erase: false, canonical: "bic-blue" },
    "bic-red": { color: "#e02438", width: 2.6, alpha: 0.92, erase: false, canonical: "bic-red" },
    "hl-yellow": { color: "#ffe74c", width: 20, alpha: 0.38, erase: false, canonical: "highlighter" },
    highlighter: { color: "#ffe74c", width: 20, alpha: 0.38, erase: false, canonical: "highlighter" },
    "hl-pink": { color: "#ff7ec8", width: 20, alpha: 0.34, erase: false, canonical: "pink" },
    pink: { color: "#ff7ec8", width: 20, alpha: 0.34, erase: false, canonical: "pink" },
    eraser: { color: "#000000", width: 26, alpha: 1, erase: true, canonical: "eraser" },
  };
  let doodleStrokes = [];
  let doodleInitialized = false;

  function loadDoodleStrokesFromStorage() {
    try {
      const parsed = JSON.parse(safeGet("papeldrop_doodles_v2", "null"));
      if (Array.isArray(parsed)) return parsed.filter((s) => s && Array.isArray(s.pts) && s.pts.length >= 4).slice(-120);
    } catch (_) {}
    return [];
  }

  function saveDoodleStrokesToStorage(pushCloud = true) {
    const clean = doodleStrokes.slice(-120);
    doodleStrokes = clean;
    safeSet("papeldrop_doodles_v2", JSON.stringify(clean));
    if (pushCloud && !applyingRemoteSync && Cloud && Cloud.getUser()) {
      Cloud.pushDoodles(clean);
    }
  }

  function drawStrokeOnCtx(ctx, stroke, w, h) {
    if (!ctx || !stroke || !Array.isArray(stroke.pts) || stroke.pts.length < 4) return;
    const pen = PEN_CONFIG[stroke.penKey] || PEN_CONFIG["bic-blue"];
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = pen.color;
    ctx.globalAlpha = pen.alpha;
    ctx.lineWidth = pen.width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(stroke.pts[0] * w, stroke.pts[1] * h);
    for (let i = 2; i < stroke.pts.length; i += 2) {
      ctx.lineTo(stroke.pts[i] * w, stroke.pts[i + 1] * h);
    }
    ctx.stroke();
    ctx.restore();
  }

  function redrawDoodleCanvas() {
    if (!el.doodleCanvas) return;
    const w = el.doodleCanvas.width, h = el.doodleCanvas.height;
    if (!w || !h) return;
    const ctx = el.doodleCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    for (const st of doodleStrokes) drawStrokeOnCtx(ctx, st, w, h);
  }

  function setupDoodleCanvas(preserveExisting = true) {
    if (!el.doodleCanvas || !el.notebookSheet) return;
    const w = el.notebookSheet.clientWidth, h = el.notebookSheet.clientHeight;
    if (!w || !h) return;
    if (!doodleInitialized) {
      doodleStrokes = loadDoodleStrokesFromStorage();
    }
    if (el.doodleCanvas.width === w && el.doodleCanvas.height === h && doodleInitialized) {
      if (!preserveExisting) redrawDoodleCanvas();
      return;
    }
    el.doodleCanvas.width = w; el.doodleCanvas.height = h;
    doodleInitialized = true;
    if (doodleStrokes.length > 0) {
      redrawDoodleCanvas();
    } else {
      const legacyPng = safeGet("papeldrop_doodle_v1", "");
      const ctx = el.doodleCanvas.getContext("2d");
      if (legacyPng && ctx) { const img = new Image(); img.onload = () => ctx.drawImage(img, 0, 0); img.src = legacyPng; }
    }
  }

  function eraseStrokesNearNormalized(nx, ny) {
    const threshSq = 0.042 * 0.042;
    const before = doodleStrokes.length;
    if (!before) return false;
    doodleStrokes = doodleStrokes.filter((st) => {
      const pts = st.pts || [];
      for (let i = 0; i < pts.length; i += 2) {
        const dx = pts[i] - nx, dy = pts[i + 1] - ny;
        if (dx * dx + dy * dy <= threshSq) return false;
      }
      return true;
    });
    return doodleStrokes.length !== before;
  }

  function initDoodleEvents() {
    if (!el.doodleCanvas) return;
    let drawing = false, lastX = 0, lastY = 0, activePts = [], erasedAny = false;
    const getPt = (e) => { const r = el.doodleCanvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width || el.doodleCanvas.width || 1, h: r.height || el.doodleCanvas.height || 1 }; };
    el.doodleCanvas.addEventListener("pointerdown", (e) => {
      if (!el.body.classList.contains("is-drawing")) return;
      setupDoodleCanvas(true); drawing = true; erasedAny = false; el.doodleCanvas.setPointerCapture(e.pointerId);
      const pt = getPt(e); lastX = pt.x; lastY = pt.y;
      const pen = PEN_CONFIG[state.activePen] || PEN_CONFIG["bic-blue"];
      if (pen.erase) {
        if (eraseStrokesNearNormalized(pt.x / pt.w, pt.y / pt.h)) { erasedAny = true; redrawDoodleCanvas(); }
      } else {
        activePts = [
          Math.round((pt.x / pt.w) * 10000) / 10000,
          Math.round((pt.y / pt.h) * 10000) / 10000,
        ];
      }
    });
    el.doodleCanvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const ctx = el.doodleCanvas.getContext("2d"); if (!ctx) return;
      const pt = getPt(e), pen = PEN_CONFIG[state.activePen] || PEN_CONFIG["bic-blue"];
      if (pen.erase) {
        if (eraseStrokesNearNormalized(pt.x / pt.w, pt.y / pt.h)) {
          erasedAny = true;
          redrawDoodleCanvas();
        }
        lastX = pt.x; lastY = pt.y;
        return;
      }
      const distSq = (pt.x - lastX) * (pt.x - lastX) + (pt.y - lastY) * (pt.y - lastY);
      if (distSq < 6) return;
      ctx.save(); ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = pen.color; ctx.globalAlpha = pen.alpha; ctx.lineWidth = pen.width; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(lastX, lastY); ctx.lineTo(pt.x, pt.y); ctx.stroke(); ctx.restore();
      if (activePts.length < 180) {
        activePts.push(
          Math.round((pt.x / pt.w) * 10000) / 10000,
          Math.round((pt.y / pt.h) * 10000) / 10000
        );
      }
      lastX = pt.x; lastY = pt.y;
    });
    const finishStroke = () => {
      if (!drawing) return;
      drawing = false;
      const pen = PEN_CONFIG[state.activePen] || PEN_CONFIG["bic-blue"];
      if (pen.erase) {
        if (erasedAny) {
          safeSet("papeldrop_doodle_v1", "");
          saveDoodleStrokesToStorage(true);
        }
      } else if (activePts.length >= 4) {
        doodleStrokes.push({
          id: `dr-${Date.now()}-${Math.floor(Math.random() * 999)}`,
          penKey: pen.canonical || "bic-blue",
          pts: activePts,
        });
        safeSet("papeldrop_doodle_v1", "");
        saveDoodleStrokesToStorage(true);
      }
      activePts = [];
    };
    el.doodleCanvas.addEventListener("pointerup", finishStroke);
    el.doodleCanvas.addEventListener("pointercancel", finishStroke);
  }

  function setDrawingMode(active) {
    el.body.classList.toggle("is-drawing", active);
    if (el.drawDrawer) el.drawDrawer.hidden = !active;
    if (el.btnDrawToggle) el.btnDrawToggle.setAttribute("aria-expanded", String(active));
    if (active) {
      if (el.stickerDrawer) { el.stickerDrawer.hidden = true; el.btnStickers.setAttribute("aria-expanded", "false"); }
      if (el.bubbleDrawer) { el.bubbleDrawer.hidden = true; if (el.btnBubblesToggle) el.btnBubblesToggle.setAttribute("aria-expanded", "false"); }
      if (el.holidayDrawer) { el.holidayDrawer.hidden = true; if (el.btnSeasonToggle) el.btnSeasonToggle.setAttribute("aria-expanded", "false"); }
      if (el.cloudDrawer) { el.cloudDrawer.hidden = true; if (el.btnCloudSync) el.btnCloudSync.setAttribute("aria-expanded", "false"); }
      if (el.infoDrawer) { el.infoDrawer.hidden = true; if (el.btnInfoToggle) el.btnInfoToggle.setAttribute("aria-expanded", "false"); }
      setupDoodleCanvas(true);
      showToast("Modo Bolígrafo Bic activado · ¡Dibuja en tu cuaderno!", "pen");
    }
  }

  /* ---------- Backend Health Check (Real Global Download Counter + Limits) ---------- */
  async function checkHealth() {
    try {
      const res = await fetch(apiUrl("/api/health"));
      if (!res.ok) return;
      const d = await res.json();
      if (d.max_concurrent_jobs) state.maxConcurrentJobs = Number(d.max_concurrent_jobs) || 3;
      if (d.playlist_concurrency) state.playlistConcurrency = Number(d.playlist_concurrency) || 3;
      state.aiMoodAvailable = Boolean(d.ai_mood_available || (window.PAPELDROP_MOOD_URL || "").trim());
      if (d.total_downloads != null) syncOdometer(d.total_downloads);
      if (el.dlTrayMaxSlots) el.dlTrayMaxSlots.textContent = String(state.maxConcurrentJobs);
      syncBubbleControlsUI();
    } catch (_) {}
  }

  /* ---------- Event Listeners ---------- */
  document.querySelectorAll(".paper-pill").forEach((b) => b.addEventListener("click", () => { setPaperTheme(b.dataset.setPaper); playSound("paper"); }));
  document.querySelectorAll(".folder-tab").forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.mode)));
  document.querySelectorAll(".batch-subtab").forEach((btn) => btn.addEventListener("click", () => { playSound("pop"); setBatchSubMode(btn.dataset.batchSub); }));

  el.urlForm.addEventListener("submit", (e) => { e.preventDefault(); analyzeUrl(el.urlInput.value); });
  el.btnClearUrl.addEventListener("click", () => { el.urlInput.value = ""; hideError(); if (el.searchSheet) el.searchSheet.hidden = true; el.urlInput.focus(); });
  if (el.errorClose) el.errorClose.addEventListener("click", hideError);
  if (el.btnCloseSearch) el.btnCloseSearch.addEventListener("click", () => { el.searchSheet.hidden = true; });

  el.btnPasteUrl.addEventListener("click", async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) analyzeUrl(text);
      else showToast("Tu portapapeles está vacío. Copia un link primero.", "wink_tongue");
    } catch (_) {
      el.urlInput.focus();
      showToast("Presiona Ctrl+V para pegar tu link :D", "clipboard");
    }
  });

  // Interactive Platform Badges
  document.querySelectorAll(".plat-badge[data-plat-hint]").forEach((btn) => {
    btn.addEventListener("click", () => {
      playSound("pop");
      if (state.mode === "batch") setMode("mp3");
      el.urlInput.placeholder = btn.dataset.platHint;
      el.urlInput.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => el.urlInput.focus(), 180);
      showToast(`Listo para pegar enlace de ${btn.dataset.platName || "esta app"}`, "clipboard");
    });
  });

  // Bidirectional Exact Second-Precision School Ruler Trimmer
  function applyTrimBounds(newStart, newEnd) {
    if (!state.media) return;
    const total = Math.max(1, Math.round(Number(state.media.duration) || 1));
    const minGap = Math.min(2, total);
    let s = Math.max(0, Math.min(total - minGap, Math.round(newStart)));
    let e = Math.max(s + minGap, Math.min(total, Math.round(newEnd)));
    state.trimStart = s;
    state.trimEnd = e;
    el.trimStart.value = s;
    el.trimEnd.value = e;
    updateMetrics();
  }

  el.trimStart.addEventListener("input", () => applyTrimBounds(Number(el.trimStart.value), state.trimEnd));
  el.trimEnd.addEventListener("input", () => applyTrimBounds(state.trimStart, Number(el.trimEnd.value)));

  if (el.trimStartInput) {
    el.trimStartInput.addEventListener("change", () => {
      const parsed = parseTimeString(el.trimStartInput.value);
      if (parsed !== null) applyTrimBounds(parsed, state.trimEnd);
      else updateMetrics();
    });
  }
  if (el.trimEndInput) {
    el.trimEndInput.addEventListener("change", () => {
      const parsed = parseTimeString(el.trimEndInput.value);
      if (parsed !== null) applyTrimBounds(state.trimStart, parsed);
      else updateMetrics();
    });
  }
  if (el.btnStampStart) {
    el.btnStampStart.addEventListener("click", () => {
      const t = getPreviewCurrentTime();
      if (t !== null) { playSound("pop"); applyTrimBounds(t, state.trimEnd); showToast(`Inicio marcado en ${formatTime(t)}`, "scissors"); }
    });
  }
  if (el.btnStampEnd) {
    el.btnStampEnd.addEventListener("click", () => {
      const t = getPreviewCurrentTime();
      if (t !== null) { playSound("pop"); applyTrimBounds(state.trimStart, t); showToast(`Fin marcado en ${formatTime(t)}`, "scissors"); }
    });
  }

  el.btnResetTrim.addEventListener("click", () => {
    if (!state.media) return;
    const dur = Math.max(1, Math.round(Number(state.media.duration) || 1));
    state.trimStart = 0; state.trimEnd = dur;
    el.trimStart.value = 0; el.trimEnd.value = dur;
    playSound("paper"); updateMetrics();
  });

  // Favorites Buttons
  if (el.btnFavSingle) {
    el.btnFavSingle.addEventListener("click", () => {
      if (!state.media) return;
      toggleFavorite({
        title: state.media.title,
        platform: state.media.platform,
        thumb: state.media.thumbnail || "",
        durationText: state.media.duration_text || "",
        metaText: state.media.uploader || state.media.platform,
        sourceUrl: state.media.spotify_url || state.media.webpage_url || state.media.url,
      });
    });
  }
  if (el.btnFavPl) {
    el.btnFavPl.addEventListener("click", () => {
      if (!state.playlist) return;
      toggleFavorite({
        title: state.playlist.title,
        platform: state.playlist.platform,
        thumb: state.playlist.thumbnail || "",
        durationText: state.playlist.total_duration_text || `${state.playlist.item_count} temas`,
        metaText: `Playlist · ${state.playlist.item_count} temas`,
        sourceUrl: state.playlist.webpage_url || "",
      });
    });
  }

  el.btnDownload.addEventListener("click", startSingleDownload);
  if (el.btnCancelSingle) el.btnCancelSingle.addEventListener("click", () => { if (focusedSingleTaskId) cancelDownloadTask(focusedSingleTaskId); });
  if (el.manualDownloadLink) {
    el.manualDownloadLink.addEventListener("click", (e) => {
      if (!supportsSavePicker) return;
      e.preventDefault();
      saveFileWithPrompt(el.manualDownloadLink.href, el.manualDownloadLink.dataset.filename || "descarga.mp3", el.manualDownloadLink.dataset.kind || "mp3");
    });
  }

  // Quick Polaroid Actions: HD Cover, Subtitles, Linked Playlist
  if (el.btnDownloadThumb) {
    el.btnDownloadThumb.addEventListener("click", async () => {
      if (!state.media || !state.media.thumbnail) return;
      el.btnDownloadThumb.disabled = true;
      playSound("pop");
      try {
        const name = (el.filenameInput.value || state.media.title || "portada").trim();
        const res = await fetch(apiUrl(`/api/thumbnail?url=${encodeURIComponent(state.media.thumbnail)}&download=true&name=${encodeURIComponent(name)}`));
        if (!res.ok) throw new Error("No se pudo descargar la portada.");
        const blob = await res.blob();
        await saveBlobWithPrompt(blob, `${name}.jpg`, "jpg");
      } catch (err) {
        showError(err.message || "Error bajando portada.");
      } finally {
        el.btnDownloadThumb.disabled = false;
      }
    });
  }

  if (el.btnDownloadSub) {
    el.btnDownloadSub.addEventListener("click", async () => {
      const subs = (state.media && state.media.subtitles) || [];
      const chosen = subs[Number(el.subtitleLangSelect.value) || 0];
      if (!chosen) return;
      el.btnDownloadSub.disabled = true;
      el.btnDownloadSub.textContent = "...";
      try {
        const res = await fetch(apiUrl("/api/subtitle"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: state.media.webpage_url || state.media.url, lang: chosen.lang, auto: Boolean(chosen.auto), title: state.media.title || "subtitulos" }),
        });
        if (!res.ok) { const d = await res.json().catch(() => ({})); throw new Error(d.detail || "No se pudo descargar el subtítulo."); }
        const blob = await res.blob();
        await saveBlobWithPrompt(blob, `${state.media.title || "subtitulos"}.${chosen.lang}.srt`, "srt");
      } catch (err) {
        showError(err.message || "Error bajando subtítulos.");
      } finally {
        el.btnDownloadSub.disabled = false;
        el.btnDownloadSub.textContent = "↓ .SRT";
      }
    });
  }

  if (el.btnLoadLinkedPl) {
    el.btnLoadLinkedPl.addEventListener("click", () => {
      if (state.media && state.media.linked_playlist_url) {
        playSound("pop");
        analyzeUrl(state.media.linked_playlist_url, { forcePlaylist: true });
      }
    });
  }

  // Playlist Workbench Events
  if (el.plUrlForm) el.plUrlForm.addEventListener("submit", (e) => { e.preventDefault(); analyzeUrl(el.plUrlInput.value, { forcePlaylist: true }); });
  if (el.plUnavailToggle) {
    el.plUnavailToggle.addEventListener("click", () => {
      const isHidden = (el.plUnavailList.hidden = !el.plUnavailList.hidden);
      el.plUnavailToggle.setAttribute("aria-expanded", String(!isHidden));
    });
  }
  document.querySelectorAll("[data-pl-fmt]").forEach((btn) => btn.addEventListener("click", () => { playSound("pop"); switchPlaylistMode(btn.dataset.plFmt); }));
  if (el.plSelectAll) {
    el.plSelectAll.addEventListener("click", () => {
      if (!state.playlist) return;
      const q = state.plFilterQuery.trim().toLowerCase();
      for (const it of state.playlist.items || []) {
        if (!q || (it.title || "").toLowerCase().includes(q) || (it.uploader || "").toLowerCase().includes(q)) state.plSelectedIds.add(String(it.index));
      }
      playSound("pop"); renderPlaylistItems();
    });
  }
  if (el.plSelectNone) {
    el.plSelectNone.addEventListener("click", () => {
      if (!state.playlist) return;
      const q = state.plFilterQuery.trim().toLowerCase();
      if (!q) state.plSelectedIds.clear();
      else {
        for (const it of state.playlist.items || []) {
          if ((it.title || "").toLowerCase().includes(q) || (it.uploader || "").toLowerCase().includes(q)) state.plSelectedIds.delete(String(it.index));
        }
      }
      playSound("pop"); renderPlaylistItems();
    });
  }
  if (el.plFilterInput) el.plFilterInput.addEventListener("input", () => { state.plFilterQuery = el.plFilterInput.value; renderPlaylistItems(); });
  if (el.btnPlDownload) el.btnPlDownload.addEventListener("click", startPlaylistDownload);
  if (el.btnPlCancel) el.btnPlCancel.addEventListener("click", () => { if (focusedPlaylistTaskId) cancelDownloadTask(focusedPlaylistTaskId); });
  if (el.plManualDownload) {
    el.plManualDownload.addEventListener("click", (e) => {
      if (!supportsSavePicker) return;
      e.preventDefault();
      saveFileWithPrompt(el.plManualDownload.href, el.plManualDownload.dataset.filename || "playlist.zip", el.plManualDownload.dataset.kind || "zip");
    });
  }

  // Manual Multi-Link Batch Events
  document.querySelectorAll("[data-batch-fmt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.batchFmt = btn.dataset.batchFmt;
      document.querySelectorAll("[data-batch-fmt]").forEach((b) => b.classList.toggle("is-active", b === btn));
      playSound("pop"); renderBatchChecklist();
    });
  });
  let batchInputTimer = null;
  if (el.batchTextarea) el.batchTextarea.addEventListener("input", () => { clearTimeout(batchInputTimer); batchInputTimer = setTimeout(renderBatchChecklist, 120); });
  if (el.btnBatchRun) el.btnBatchRun.addEventListener("click", runManualBatchDownload);

  // Floating Tray Controls
  if (el.queuePillBtn) {
    el.queuePillBtn.addEventListener("click", () => {
      playSound("pop");
      if (trayDismissed) { trayDismissed = false; trayCollapsed = false; }
      else trayCollapsed = !trayCollapsed;
      renderDownloadTray();
    });
  }
  if (el.dlTrayHead) el.dlTrayHead.addEventListener("click", () => { trayCollapsed = !trayCollapsed; playSound("paper"); renderDownloadTray(); });
  if (el.dlTrayToggle) el.dlTrayToggle.addEventListener("click", (e) => { e.stopPropagation(); trayCollapsed = !trayCollapsed; playSound("paper"); renderDownloadTray(); });
  if (el.dlTrayClear) el.dlTrayClear.addEventListener("click", (e) => { e.stopPropagation(); downloadTasks = downloadTasks.filter((t) => !isTaskFinished(t)); playSound("snip"); renderDownloadTray(); });
  if (el.dlTrayClose) el.dlTrayClose.addEventListener("click", (e) => { e.stopPropagation(); trayDismissed = true; playSound("pop"); renderDownloadTray(); });
  if (el.dlTrayBody) {
    el.dlTrayBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-task-action]");
      if (!btn) return;
      const row = btn.closest(".dl-task-row");
      const tid = row && row.dataset.taskId;
      if (!tid) return;
      const act = btn.dataset.taskAction;
      if (act === "cancel") cancelDownloadTask(tid);
      else if (act === "retry") retryDownloadTask(tid);
      else if (act === "remove") removeDownloadTask(tid);
      else if (act === "save") {
        const t = findTask(tid);
        if (t && t.fileUrl) saveFileWithPrompt(t.fileUrl, t.filename || `descarga.${t.saveKind}`, t.saveKind);
      }
    });
  }

  // History & Favorites, Preview, Drawing, Stickers, Bubbles, Season, Background, Sound
  let isTearingSheet = false;
  function animateTearHistorySheet(onClearState) {
    const card = document.querySelector("#libreta-historial .history-card");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    playSound("rip");

    if (!card || reduced || isTearingSheet) {
      onClearState();
      return;
    }

    isTearingSheet = true;
    const rect = card.getBoundingClientRect();

    // Clone current visible sheet BEFORE clearing so the user sees the actual page rip away!
    const ghost = card.cloneNode(true);
    ghost.removeAttribute("id");
    ghost.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
    ghost.classList.add("torn-sheet-ghost");
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.width = `${rect.width}px`;
    ghost.style.minHeight = `${rect.height}px`;

    // Add jagged perforated tear seam highlight along top edge
    const seam = document.createElement("div");
    seam.className = "torn-sheet-seam";
    ghost.appendChild(seam);

    // Mount ghost inside a wrapper overlay matching the card bounds
    const host = card.parentElement;
    if (host) {
      host.style.position = "relative";
      host.appendChild(ghost);
    }

    // Spawn 10 tiny fluttering paper scraps along the top tear line
    for (let i = 0; i < 10; i++) {
      const scrap = document.createElement("span");
      scrap.className = "torn-scrap-bit";
      const leftPct = 6 + (i * 9.2) + (Math.random() * 4 - 2);
      const dx = (Math.random() * 68 + 14) * (i % 2 === 0 ? 1 : 0.65);
      const dy = 28 + Math.random() * 72;
      const rot = (Math.random() * 260 - 110).toFixed(0);
      scrap.style.left = `${leftPct}%`;
      scrap.style.top = `${6 + Math.random() * 10}px`;
      scrap.style.setProperty("--sx", `${dx.toFixed(0)}px`);
      scrap.style.setProperty("--sy", `${dy.toFixed(0)}px`);
      scrap.style.setProperty("--srot", `${rot}deg`);
      scrap.style.animationDelay = `${(i * 18)}ms`;
      if (host) host.appendChild(scrap);
      setTimeout(() => scrap.remove(), 760);
    }

    // Immediately swap underlying sheet to the crisp fresh clean page
    onClearState();
    card.classList.remove("is-fresh-sheet");
    void card.offsetWidth;
    card.classList.add("is-fresh-sheet");

    // Trigger GPU 3D peel & tear-away animation on the cloned sheet
    requestAnimationFrame(() => ghost.classList.add("is-ripping"));

    setTimeout(() => {
      ghost.remove();
      card.classList.remove("is-fresh-sheet");
      isTearingSheet = false;
    }, 760);
  }

  el.btnClearHistory.addEventListener("click", () => {
    if (state.histFilter === "favorites") {
      if (!state.favorites.length) {
        showToast(
          state.lang === "en" ? "No saved favorites to clear." : "No tienes favoritos guardados para limpiar.",
          "heart_sparkle"
        );
        return;
      }
      animateTearHistorySheet(() => {
        state.favorites = [];
        saveFavorites();
        syncFavoriteButtons();
        renderQuickChips();
        renderHistory();
      });
      showToast(
        state.lang === "en" ? "Favorites page torn out!" : "Hoja de favoritos arrancada.",
        "scissors"
      );
      return;
    }
    animateTearHistorySheet(() => {
      state.history = [];
      saveHistory();
      renderHistory();
      renderQuickChips();
    });
    showToast(
      state.lang === "en" ? "Page torn out — fresh notebook sheet!" : "Hoja arrancada. ¡Página nueva lista!",
      "scissors"
    );
  });
  document.querySelectorAll(".hist-filter").forEach((btn) => btn.addEventListener("click", () => {
    playSound("pop");
    setHistoryFilter(btn.dataset.histFilter || "all");
  }));
  if (el.historySearch) el.historySearch.addEventListener("input", () => { state.histQuery = el.historySearch.value; renderHistory(); });
  if (el.btnPreviewPlay) {
    el.btnPreviewPlay.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePreviewPlayer();
    });
  }
  if (el.polaroidScreen) {
    el.polaroidScreen.addEventListener("click", (e) => {
      if (e.target.closest("#polaroid-preview-layer") || e.target.closest("#btn-preview-play")) return;
      togglePreviewPlayer();
    });
  }
  if (el.polaroidPreviewClose) {
    el.polaroidPreviewClose.addEventListener("click", (e) => {
      e.stopPropagation();
      stopPreviewPlayer();
    });
  }

  // Custom PapelDrop 2013 Video Player Event Bindings
  if (el.polaroidVideo) {
    const vid = el.polaroidVideo;
    vid.addEventListener("click", (e) => { e.stopPropagation(); toggleCustomVideoPlayPause(); });
    vid.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      if (el.vpFs) el.vpFs.click();
    });
    vid.addEventListener("play", () => { if (el.vpBuffering) el.vpBuffering.hidden = true; syncVideoPlayerUI(); });
    vid.addEventListener("pause", syncVideoPlayerUI);
    vid.addEventListener("ended", syncVideoPlayerUI);
    vid.addEventListener("timeupdate", () => { if (!vpScrubbing) syncVideoPlayerUI(); });
    vid.addEventListener("progress", syncVideoPlayerUI);
    vid.addEventListener("volumechange", syncVideoPlayerUI);
    vid.addEventListener("waiting", () => { if (el.vpBuffering && !vid.hidden) el.vpBuffering.hidden = false; });
    vid.addEventListener("canplay", () => { if (el.vpBuffering) el.vpBuffering.hidden = true; syncVideoPlayerUI(); });
  }
  if (el.vpPlay) {
    el.vpPlay.addEventListener("click", (e) => { e.stopPropagation(); playSound("pop"); toggleCustomVideoPlayPause(); });
  }
  if (el.vpMute && el.polaroidVideo) {
    el.vpMute.addEventListener("click", (e) => {
      e.stopPropagation();
      const vid = el.polaroidVideo;
      if (vid.muted || vid.volume === 0) {
        vid.muted = false;
        vid.volume = vpLastVolume > 0.05 ? vpLastVolume : 1;
      } else {
        vpLastVolume = vid.volume || 1;
        vid.muted = true;
      }
      playSound("pop");
      syncVideoPlayerUI();
    });
  }
  if (el.vpVol && el.polaroidVideo) {
    el.vpVol.addEventListener("input", (e) => {
      e.stopPropagation();
      const v = Number(el.vpVol.value);
      el.polaroidVideo.volume = v;
      el.polaroidVideo.muted = v === 0;
      if (v > 0.05) vpLastVolume = v;
      syncVideoPlayerUI();
    });
  }
  if (el.vpSeek && el.polaroidVideo) {
    const seekFromClientX = (clientX) => {
      const vid = el.polaroidVideo;
      const dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 0;
      if (!dur) return;
      const rect = el.vpSeek.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      vid.currentTime = ratio * dur;
      syncVideoPlayerUI();
    };
    el.vpSeek.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      vpScrubbing = true;
      if (el.polaroidPreviewLayer) el.polaroidPreviewLayer.classList.add("is-scrubbing");
      try { el.vpSeek.setPointerCapture(e.pointerId); } catch (_) {}
      seekFromClientX(e.clientX);
    });
    el.vpSeek.addEventListener("pointermove", (e) => {
      if (!vpScrubbing) return;
      seekFromClientX(e.clientX);
    });
    const endScrub = () => {
      if (!vpScrubbing) return;
      vpScrubbing = false;
      if (el.polaroidPreviewLayer) el.polaroidPreviewLayer.classList.remove("is-scrubbing");
    };
    el.vpSeek.addEventListener("pointerup", endScrub);
    el.vpSeek.addEventListener("pointercancel", endScrub);
  }
  if (el.vpFs && el.polaroidPreviewLayer) {
    el.vpFs.addEventListener("click", (e) => {
      e.stopPropagation();
      playSound("pop");
      if (document.fullscreenElement === el.polaroidPreviewLayer) {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      } else if (el.polaroidPreviewLayer.requestFullscreen) {
        el.polaroidPreviewLayer.requestFullscreen().catch(() => {});
      } else if (el.polaroidVideo && el.polaroidVideo.webkitEnterFullscreen) {
        el.polaroidVideo.webkitEnterFullscreen();
      }
    });
    document.addEventListener("fullscreenchange", syncVideoPlayerUI);
  }
  if (el.subDropdownTrigger && el.subDropdownMenu && el.subDropdown) {
    el.subDropdownTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = el.subDropdownMenu.hidden;
      el.subDropdown.classList.toggle("is-open", willOpen);
      el.subDropdownMenu.hidden = !willOpen;
      el.subDropdownTrigger.setAttribute("aria-expanded", String(willOpen));
      playSound("pop");
    });
    document.addEventListener("click", (e) => {
      if (el.subDropdown && !el.subDropdown.contains(e.target)) closeSubtitleDropdown();
    });
  }

  if (el.btnDrawToggle) el.btnDrawToggle.addEventListener("click", () => setDrawingMode(!el.body.classList.contains("is-drawing")));
  if (el.btnCloseDraw) el.btnCloseDraw.addEventListener("click", () => setDrawingMode(false));
  if (el.btnClearDoodle) el.btnClearDoodle.addEventListener("click", () => {
    doodleStrokes = [];
    if (el.doodleCanvas) { const ctx = el.doodleCanvas.getContext("2d"); if (ctx) ctx.clearRect(0, 0, el.doodleCanvas.width, el.doodleCanvas.height); }
    safeSet("papeldrop_doodle_v1", "");
    saveDoodleStrokesToStorage(true);
    playSound("snip"); showToast("Trazos borrados del cuaderno", "scissors");
  });
  document.querySelectorAll(".pen-swatch").forEach((btn) => btn.addEventListener("click", () => {
    state.activePen = btn.dataset.pen || "bic-blue";
    document.querySelectorAll(".pen-swatch").forEach((b) => b.classList.toggle("is-active", b === btn));
    playSound("pop");
  }));

  function closeAllTopDrawers(except = null) {
    if (except !== "draw" && el.body.classList.contains("is-drawing")) setDrawingMode(false);
    if (except !== "stickers" && el.stickerDrawer && !el.stickerDrawer.hidden) { el.stickerDrawer.hidden = true; el.btnStickers.setAttribute("aria-expanded", "false"); }
    if (except !== "bubbles" && el.bubbleDrawer && !el.bubbleDrawer.hidden) { el.bubbleDrawer.hidden = true; if (el.btnBubblesToggle) el.btnBubblesToggle.setAttribute("aria-expanded", "false"); }
    if (except !== "holidays" && el.holidayDrawer && !el.holidayDrawer.hidden) { el.holidayDrawer.hidden = true; if (el.btnSeasonToggle) el.btnSeasonToggle.setAttribute("aria-expanded", "false"); }
    if (except !== "cloud" && el.cloudDrawer && !el.cloudDrawer.hidden) { el.cloudDrawer.hidden = true; if (el.btnCloudSync) el.btnCloudSync.setAttribute("aria-expanded", "false"); }
    if (except !== "info" && el.infoDrawer && !el.infoDrawer.hidden) { el.infoDrawer.hidden = true; if (el.btnInfoToggle) el.btnInfoToggle.setAttribute("aria-expanded", "false"); }
  }

  function setInfoDrawerOpen(open) {
    if (!el.infoDrawer) return;
    if (open) closeAllTopDrawers("info");
    el.infoDrawer.hidden = !open;
    if (el.btnInfoToggle) el.btnInfoToggle.setAttribute("aria-expanded", String(open));
  }

  if (el.btnInfoToggle && el.infoDrawer) {
    el.btnInfoToggle.addEventListener("click", () => {
      setInfoDrawerOpen(el.infoDrawer.hidden);
      playSound("pop");
    });
  }
  if (el.btnCloseInfo && el.infoDrawer) {
    el.btnCloseInfo.addEventListener("click", () => setInfoDrawerOpen(false));
  }
  if (el.btnFooterInfo && el.infoDrawer) {
    el.btnFooterInfo.addEventListener("click", () => {
      setInfoDrawerOpen(true);
      playSound("pop");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (el.btnCloudSync && el.cloudDrawer) {
    el.btnCloudSync.addEventListener("click", () => {
      const open = el.cloudDrawer.hidden;
      if (open) closeAllTopDrawers("cloud");
      el.cloudDrawer.hidden = !open;
      el.btnCloudSync.setAttribute("aria-expanded", String(open));
      playSound("pop");
    });
  }
  if (el.btnCloseCloud && el.cloudDrawer) {
    el.btnCloseCloud.addEventListener("click", () => {
      el.cloudDrawer.hidden = true;
      if (el.btnCloudSync) el.btnCloudSync.setAttribute("aria-expanded", "false");
    });
  }

  function updateCloudDrawerState(user, info = {}) {
    const configured = Boolean(info.configured ?? (Cloud && Cloud.isConfigured()));
    if (el.btnCloudSync) el.btnCloudSync.classList.toggle("is-connected", Boolean(user));
    if (el.cloudSignedOutBox) el.cloudSignedOutBox.hidden = !configured || Boolean(user);
    if (el.cloudSignedInBox) el.cloudSignedInBox.hidden = !configured || !user;
    if (el.cloudStatusSub) el.cloudStatusSub.textContent = user ? t("cloud_sub_on") : t("cloud_sub_off");
    if (user && el.cloudUserEmail) el.cloudUserEmail.textContent = user.email || user.displayName || user.uid;
  }

  function getLocalSyncSnapshot() {
    return {
      favorites: [...state.favorites],
      history: [...state.history],
      prefs: { paper: state.paper, lang: state.lang, holidayMode: state.holidayMode, poppedTotal: state.poppedTotal },
      stickers: collectStickersSnapshot(),
      doodles: [...doodleStrokes],
      pending: [...state.pendingLinks],
    };
  }

  function applyMergedCloudSnapshot(merged) {
    if (!merged) return;
    applyingRemoteSync = true;
    try {
      if (Array.isArray(merged.favorites)) {
        state.favorites = merged.favorites.slice(0, 24);
        saveFavorites();
        syncFavoriteButtons();
        renderQuickChips();
      }
      if (Array.isArray(merged.history)) {
        state.history = merged.history.slice(0, 30);
        saveHistory();
        renderHistory();
        renderQuickChips();
      }
      if (Array.isArray(merged.pending)) {
        state.pendingLinks = merged.pending.slice(0, 20);
        savePendingLinks();
        renderPendingQueue();
      }
      if (merged.stickers) {
        applyStickersSnapshot(merged.stickers);
        safeSet("papeldrop_stickers_v1", JSON.stringify(collectStickersSnapshot()));
      }
      if (Array.isArray(merged.doodles)) {
        doodleStrokes = merged.doodles.slice(-120);
        safeSet("papeldrop_doodles_v2", JSON.stringify(doodleStrokes));
        setupDoodleCanvas(true);
        redrawDoodleCanvas();
      }
      if (merged.prefs) {
        if (merged.prefs.paper && THEME_COLORS[merged.prefs.paper] && merged.prefs.paper !== state.paper) {
          setPaperTheme(merged.prefs.paper);
        }
        if ((merged.prefs.lang === "es" || merged.prefs.lang === "en") && merged.prefs.lang !== state.lang) {
          applyLanguage(merged.prefs.lang, false);
        }
        const pops = Math.max(0, Math.floor(Number(merged.prefs.poppedTotal) || 0));
        if (pops > state.poppedTotal) {
          state.poppedTotal = pops;
          safeSet("omnidl-pops", String(state.poppedTotal));
          syncPopCounters(false);
        }
      }
    } finally {
      applyingRemoteSync = false;
    }
  }

  if (el.btnCloudGoogle && Cloud) {
    el.btnCloudGoogle.addEventListener("click", async () => {
      const preLogin = getLocalSyncSnapshot();
      try {
        await Cloud.signInWithGoogle();
        const merged = await Cloud.mergeOnSignIn(preLogin).catch(() => null);
        if (merged) applyMergedCloudSnapshot(merged);
        playSound("chime");
        showToast("¡Sesión iniciada y todo fusionado en tu cuenta! ☁️", "check");
      } catch (err) {
        showError(err && err.message ? err.message : "No se pudo iniciar sesión con Google.");
      }
    });
  }
  if (el.cloudEmailForm && Cloud) {
    el.cloudEmailForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const preLogin = getLocalSyncSnapshot();
      try {
        await Cloud.signInWithEmail(el.cloudEmailInput.value, el.cloudPassInput.value);
        const merged = await Cloud.mergeOnSignIn(preLogin).catch(() => null);
        if (merged) applyMergedCloudSnapshot(merged);
        playSound("chime");
        showToast("¡Sesión iniciada y todo fusionado en tu cuenta! ☁️", "check");
      } catch (err) {
        showError(err && err.message ? err.message : "No se pudo iniciar sesión.");
      }
    });
  }
  if (el.btnCloudSignup && Cloud) {
    el.btnCloudSignup.addEventListener("click", async () => {
      const email = (el.cloudEmailInput && el.cloudEmailInput.value || "").trim();
      const pass = (el.cloudPassInput && el.cloudPassInput.value) || "";
      if (!email || pass.length < 6) {
        showToast("Escribe tu correo y una contraseña de al menos 6 caracteres.", "clipboard");
        return;
      }
      const preLogin = getLocalSyncSnapshot();
      try {
        await Cloud.signUpWithEmail(email, pass);
        const merged = await Cloud.mergeOnSignIn(preLogin).catch(() => null);
        if (merged) applyMergedCloudSnapshot(merged);
        playSound("chime");
        showToast("¡Cuenta creada y sincronizada! ☁️", "check");
      } catch (err) {
        showError(err && err.message ? err.message : "No se pudo crear la cuenta.");
      }
    });
  }
  if (el.btnCloudSyncNow && Cloud) {
    el.btnCloudSyncNow.addEventListener("click", async () => {
      try {
        await Cloud.forceSyncNow({
          favorites: state.favorites,
          history: state.history,
          prefs: { paper: state.paper, lang: state.lang, holidayMode: state.holidayMode, poppedTotal: state.poppedTotal },
          stickers: collectStickersSnapshot(),
          doodles: doodleStrokes,
          pending: state.pendingLinks,
        });
        playSound("chime");
        showToast("¡Favoritos, libreta, stickers y dibujos sincronizados! ☁️", "check");
      } catch (err) {
        showError(err && err.message ? err.message : "No se pudo sincronizar ahora.");
      }
    });
  }
  if (el.btnCloudSignout && Cloud) {
    el.btnCloudSignout.addEventListener("click", async () => {
      await Cloud.signOut();
      playSound("paper");
      showToast("Sesión cerrada (tus datos locales siguen aquí)", "sparkles");
    });
  }

  // PWA Install Prompt & Web Share Target
  let deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (el.btnPwaInstall) el.btnPwaInstall.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (el.btnPwaInstall) el.btnPwaInstall.hidden = true;
    showToast("¡PapelDrop instalado como App! 📲", "check");
  });
  if (el.btnPwaInstall) {
    el.btnPwaInstall.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      playSound("pop");
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch (_) {}
      deferredInstallPrompt = null;
      el.btnPwaInstall.hidden = true;
    });
  }

  function handleLaunchQueryParams() {
    try {
      const qs = new URLSearchParams(window.location.search);
      const prefMode = qs.get("mode");
      if (prefMode === "mp3" || prefMode === "mp4") setMode(prefMode);
      const rawShared = qs.get("shared_url") || qs.get("url") || qs.get("shared_text") || qs.get("text") || "";
      if (rawShared) {
        const match = rawShared.match(/https?:\/\/[^\s]+/i);
        const target = match ? match[0] : rawShared.trim();
        if (target && looksLikeUrl(target)) {
          analyzeUrl(target, { preferMode: prefMode === "mp3" || prefMode === "mp4" ? prefMode : null });
          if (window.history && window.history.replaceState) {
            window.history.replaceState({}, document.title, window.location.pathname);
          }
        }
      }
    } catch (_) {}
  }

  if (el.btnSeasonToggle && el.holidayDrawer) {
    el.btnSeasonToggle.addEventListener("click", () => {
      const open = el.holidayDrawer.hidden;
      if (open) closeAllTopDrawers("holidays");
      el.holidayDrawer.hidden = !open;
      el.btnSeasonToggle.setAttribute("aria-expanded", String(open));
      playSound("pop");
    });
  }
  if (el.btnCloseHolidays && el.holidayDrawer) {
    el.btnCloseHolidays.addEventListener("click", () => {
      el.holidayDrawer.hidden = true;
      if (el.btnSeasonToggle) el.btnSeasonToggle.setAttribute("aria-expanded", "false");
    });
  }
  if (el.btnHolidayReset) {
    el.btnHolidayReset.addEventListener("click", () => {
      state.holidayOverride = "auto";
      safeSet("papeldrop_holiday_override", "auto");
      applyHoliday({ announce: true });
    });
  }
  document.querySelectorAll(".holiday-mode-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextMode = btn.dataset.holidayMode === "global" ? "global" : "regional";
      state.holidayMode = nextMode;
      state.holidayOverride = "auto";
      safeSet("papeldrop_holiday_mode", nextMode);
      safeSet("papeldrop_holiday_override", "auto");
      applyHoliday({ announce: false });
      playSound("pop");
      const msg = nextMode === "global"
        ? (state.lang === "en" ? "Global Doodle mode active ✨" : "Modo Doodle Global activado ✨")
        : (state.lang === "en" ? `Regional mode (${state.userRegion.labelEn}) 🌎` : `Modo Regional (${state.userRegion.labelEs}) 🌎`);
      showToast(msg, "sparkles");
    });
  });

  if (el.btnLangToggle) {
    el.btnLangToggle.addEventListener("click", () => {
      applyLanguage(state.lang === "en" ? "es" : "en", true);
    });
  }

  if (el.brandLink) {
    el.brandLink.addEventListener("click", () => {
      playSound("snip");
      el.brandLink.classList.remove("is-snipping");
      void el.brandLink.offsetWidth;
      el.brandLink.classList.add("is-snipping");
      setTimeout(() => el.brandLink && el.brandLink.classList.remove("is-snipping"), 560);
      if (el.brandIconBox && el.bubbleLayer) {
        const r = el.brandIconBox.getBoundingClientRect();
        spawnPopBurst(r.left + r.width / 2, r.top + r.height / 2, "#ffd93b", "#38bdf8");
      }
    });
  }

  if (el.btnBgMode) {
    el.btnBgMode.addEventListener("click", () => {
      const idx = BG_MODES.findIndex((m) => m.id === state.bgMode);
      const next = BG_MODES[(idx + 1) % BG_MODES.length];
      state.bgMode = next.id; safeSet("papeldrop_bg_mode", next.id);
      applyAmbientBackground(); playSound("pop");
      showToast(state.lang === "en" ? `Backdrop: ${t("bg_" + next.id)}` : next.toast, next.icon);
    });
  }

  el.btnSound.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    safeSet("papeldrop_sound_on", String(state.soundOn));
    el.btnSound.setAttribute("aria-pressed", String(state.soundOn));
    el.soundLabel.textContent = state.soundOn ? t("sound_on") : t("sound_off");
    if (state.soundOn) { playSound("chime"); showToast(state.lang === "en" ? "Sounds enabled" : "Sonidos activados", "music"); }
    else showToast(state.lang === "en" ? "Sounds muted" : "Sonidos silenciados", "cool");
  });

  el.btnStickers.addEventListener("click", () => {
    const open = el.stickerDrawer.hidden;
    if (open) closeAllTopDrawers("stickers");
    el.stickerDrawer.hidden = !open;
    el.btnStickers.setAttribute("aria-expanded", String(open));
    playSound("pop");
  });
  el.btnCloseStickers.addEventListener("click", () => { el.stickerDrawer.hidden = true; el.btnStickers.setAttribute("aria-expanded", "false"); });
  el.btnClearStickers.addEventListener("click", () => {
    el.stickerLayer.querySelectorAll(".is-user-added").forEach((n) => n.remove());
    saveStickersToStorage(); playSound("snip"); showToast(state.lang === "en" ? "Extra stickers cleared" : "Stickers extra despejados", "sparkles");
  });
  el.btnRainEmojis.addEventListener("click", triggerEmojiRain);

  // Poppable Mood Bubbles Drawer & Vibe Chip Controls
  if (el.btnBubblesToggle && el.bubbleDrawer) {
    el.btnBubblesToggle.addEventListener("click", () => {
      const open = el.bubbleDrawer.hidden;
      if (open) closeAllTopDrawers("bubbles");
      el.bubbleDrawer.hidden = !open;
      el.btnBubblesToggle.setAttribute("aria-expanded", String(open));
      playSound("pop");
    });
  }
  if (el.btnCloseBubbles && el.bubbleDrawer) {
    el.btnCloseBubbles.addEventListener("click", () => {
      el.bubbleDrawer.hidden = true;
      if (el.btnBubblesToggle) el.btnBubblesToggle.setAttribute("aria-expanded", "false");
    });
  }
  if (el.btnBubblesPower) {
    el.btnBubblesPower.addEventListener("click", () => setBubblesEnabled(!state.bubblesEnabled, true));
  }
  if (el.btnBubblesWave) {
    el.btnBubblesWave.addEventListener("click", () => {
      if (!state.bubblesEnabled) setBubblesEnabled(true, false);
      playSound("pop");
      spawnBubbleWave(7, 900, false);
      startBubbleEngine(false);
    });
  }
  document.querySelectorAll(".mood-chip[data-pick-mood]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const moodKey = btn.dataset.pickMood || "default";
      if (!state.bubblesEnabled) setBubblesEnabled(true, false);
      playSound("pop");
      const prof = setActiveMood(moodKey, { wave: true, replaceOld: true });
      showToast(`Burbujas: ${prof.badgeEmoji} ${prof.label}`, "sparkles");
    });
  });
  if (el.modeHelperChip) {
    el.modeHelperChip.addEventListener("click", () => {
      if (!el.modeHelperChip.classList.contains("is-vibe-live")) return;
      if (!state.bubblesEnabled) setBubblesEnabled(true, false);
      playSound("pop");
      spawnBubbleWave(6, 850, false);
      startBubbleEngine(false);
    });
  }
  if (el.plMoodPill) {
    el.plMoodPill.addEventListener("click", () => {
      if (!state.bubblesEnabled) setBubblesEnabled(true, false);
      playSound("pop");
      spawnBubbleWave(6, 850, false);
      startBubbleEngine(false);
    });
  }

  // Design Switcher links in Footer (set cookie cleanly before navigation)
  document.querySelectorAll("[data-switch-design]").forEach((a) => {
    a.addEventListener("click", () => {
      const pick = a.dataset.switchDesign;
      if (pick) document.cookie = `omnidl_design_v3=${pick}; path=/; max-age=31536000; SameSite=Lax`;
    });
  });

  // Drag & Drop URLs + Global Paste + Shortcuts + Resize + Visibility + BeforeUnload
  let dragDepth = 0;
  window.addEventListener("dragenter", (e) => {
    if (!e.dataTransfer || !Array.from(e.dataTransfer.types || []).some((t) => t === "text/uri-list" || t === "text/plain")) return;
    dragDepth += 1; if (el.dropOverlay) el.dropOverlay.hidden = false;
  });
  window.addEventListener("dragover", (e) => { if (el.dropOverlay && !el.dropOverlay.hidden) e.preventDefault(); });
  window.addEventListener("dragleave", () => { dragDepth = Math.max(0, dragDepth - 1); if (dragDepth === 0 && el.dropOverlay) el.dropOverlay.hidden = true; });
  window.addEventListener("drop", (e) => {
    dragDepth = 0; if (el.dropOverlay) el.dropOverlay.hidden = true;
    const raw = (e.dataTransfer && (e.dataTransfer.getData("text/uri-list") || e.dataTransfer.getData("text/plain"))) || "";
    const urlLine = raw.split(/\r?\n/).find((l) => l && !l.startsWith("#"));
    if (urlLine && looksLikeUrl(urlLine)) { e.preventDefault(); analyzeUrl(urlLine); }
  });

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (e.key === "Escape") {
      closeAllTopDrawers(null);
      closeSubtitleDropdown();
    } else if (e.code === "Space" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "BUTTON" && tag !== "SELECT" && tag !== "VIDEO" && tag !== "AUDIO") {
      e.preventDefault();
      if (el.polaroidVideo && !el.polaroidVideo.hidden && el.polaroidPreviewLayer && !el.polaroidPreviewLayer.hidden) {
        toggleCustomVideoPlayPause();
      } else {
        togglePreviewPlayer();
      }
    }
  });

  window.addEventListener("paste", (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    const text = (e.clipboardData || window.clipboardData).getData("text");
    if (text && looksLikeUrl(text)) analyzeUrl(text);
  });

  let resizeTimer = null;
  let lastResizeW = window.innerWidth;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (el.ambientBackdrop && el.ambientBackdrop.getAttribute("data-bg-active") === "sky") resizeSkyCanvas();
      if (state.activeSeason !== "none") { buildSeasonLights(state.activeSeason); resizeSeasonCanvas(); }
      if (Math.abs(window.innerWidth - lastResizeW) > 36) {
        lastResizeW = window.innerWidth;
        if (state.bubblesEnabled) { clearAllBubbles(); startBubbleEngine(true); }
      }
    }, 180);
  });

  if (el.btnClearOfflineQueue) {
    el.btnClearOfflineQueue.addEventListener("click", () => {
      state.pendingLinks = [];
      savePendingLinks();
      renderPendingQueue();
      playSound("snip");
    });
  }
  window.addEventListener("online", () => syncOfflineUI(true));
  window.addEventListener("offline", () => syncOfflineUI(false));

  const WEB_CLIENT_BUILD = 59;
  let otaCheckInFlight = false;
  let lastOtaCheckTs = 0;

  async function checkWebOtaUpdate(silent = true) {
    const now = Date.now();
    if (otaCheckInFlight || (silent && now - lastOtaCheckTs < 60_000)) return;
    otaCheckInFlight = true;
    lastOtaCheckTs = now;
    try {
      const res = await fetch(`/app-release.json?t=${now}`, { cache: "no-store" });
      if (!res.ok) return;
      const manifest = await res.json();
      const remoteBuild = Number(manifest && manifest.web && manifest.web.build) || 0;
      const ota = manifest && manifest.ota;
      if (ota) {
        const ann = (state.lang === "en" ? ota.announcementEn : ota.announcementEs) || "";
        const annKey = `papeldrop_ota_ann_${ota.configVersion || 1}`;
        if (ann && safeGet(annKey, "") !== ann) {
          safeSet(annKey, ann);
          showToast(ann, "sparkles");
        }
      }
      if (remoteBuild > WEB_CLIENT_BUILD) {
        // Clear stale SW caches and reload automatically for instant Web OTA!
        if ("caches" in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if ("serviceWorker" in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.update().catch(() => {})));
        }
        showToast(
          state.lang === "en" ? "New update ready — refreshing ✨" : "Nueva actualización lista — actualizando ✨",
          "sparkles"
        );
        setTimeout(() => window.location.reload(), 900);
      }
    } catch (_) {
    } finally {
      otaCheckInFlight = false;
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      stopSkyLoop(); stopSeasonLoop();
      if (bubbleRafId !== null) { cancelAnimationFrame(bubbleRafId); bubbleRafId = null; }
    } else {
      if (el.ambientBackdrop && el.ambientBackdrop.getAttribute("data-bg-active") === "sky") { stopSkyLoop(); drawSkyFrame(); }
      if (state.activeSeason !== "none") { stopSeasonLoop(); drawSeasonFrame(); }
      if (state.bubblesEnabled) startBubbleEngine(false);
      checkWebOtaUpdate(true);
    }
  });

  window.addEventListener("beforeunload", (e) => {
    if (getRunningTasks().length > 0 || getQueuedTasks().length > 0) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  /* ---------- Init ---------- */
  syncOdometer(state.downloadsCount);
  syncOfflineUI(false);
  if (el.btnSound) el.btnSound.setAttribute("aria-pressed", String(state.soundOn));

  hydrateStaticEmojis();
  setPaperTheme(state.paper);
  initStickerPalette();
  initDoodleEvents();
  setupDoodleCanvas(false);
  renderMediaCard(false);
  applyLanguage(state.lang, false);
  syncPopCounters(false);
  startBubbleEngine(true);
  checkHealth();
  handleLaunchQueryParams();
  checkWebOtaUpdate(false);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }

  if (Cloud) {
    Cloud.init({
      onUserChange: (user, info) => {
        updateCloudDrawerState(user, info);
      },
      onRemoteFavorites: (remoteItems) => {
        applyingRemoteSync = true;
        try {
          const seen = new Set();
          const merged = [];
          for (const item of [...remoteItems, ...state.favorites]) {
            if (!item || !item.sourceUrl || seen.has(item.sourceUrl)) continue;
            seen.add(item.sourceUrl);
            merged.push(item);
            if (merged.length >= 24) break;
          }
          state.favorites = merged;
          saveFavorites();
          syncFavoriteButtons();
          renderQuickChips();
          renderHistory();
        } finally {
          applyingRemoteSync = false;
        }
      },
      onRemoteHistory: (remoteItems) => {
        applyingRemoteSync = true;
        try {
          const seen = new Set();
          const merged = [];
          for (const item of [...state.history, ...remoteItems]) {
            if (!item || !item.name) continue;
            const key = `${item.id || ""}|${item.name}|${item.createdAt || ""}`;
            if (seen.has(key)) continue;
            seen.add(key);
            merged.push({ ...item, liveInSession: Boolean(item.liveInSession) });
          }
          merged.sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
          state.history = merged.slice(0, 30);
          saveHistory();
          renderHistory();
          renderQuickChips();
        } finally {
          applyingRemoteSync = false;
        }
      },
      onRemotePrefs: (prefs) => {
        applyingRemoteSync = true;
        try {
          if (prefs.paper && THEME_COLORS[prefs.paper] && prefs.paper !== state.paper) setPaperTheme(prefs.paper);
          if ((prefs.lang === "es" || prefs.lang === "en") && prefs.lang !== state.lang) applyLanguage(prefs.lang, false);
          const remotePops = Math.max(0, Math.floor(Number(prefs.poppedTotal) || 0));
          if (remotePops > state.poppedTotal) {
            state.poppedTotal = remotePops;
            safeSet("omnidl-pops", String(state.poppedTotal));
            syncPopCounters(false);
          }
        } finally {
          applyingRemoteSync = false;
        }
      },
      onRemoteStickers: (remoteData) => {
        applyingRemoteSync = true;
        try {
          applyStickersSnapshot(remoteData);
          safeSet("papeldrop_stickers_v1", JSON.stringify(collectStickersSnapshot()));
        } finally {
          applyingRemoteSync = false;
        }
      },
      onRemoteDoodles: (remoteStrokes) => {
        applyingRemoteSync = true;
        try {
          doodleStrokes = Array.isArray(remoteStrokes)
            ? remoteStrokes.filter((s) => s && Array.isArray(s.pts) && s.pts.length >= 4).slice(-120)
            : [];
          safeSet("papeldrop_doodles_v2", JSON.stringify(doodleStrokes));
          setupDoodleCanvas(true);
          redrawDoodleCanvas();
        } finally {
          applyingRemoteSync = false;
        }
      },
      onRemotePending: (remotePending) => {
        applyingRemoteSync = true;
        try {
          const seen = new Set();
          const merged = [];
          for (const raw of [...remotePending, ...state.pendingLinks]) {
            if (typeof raw !== "string") continue;
            const clean = raw.trim();
            if (!clean || seen.has(clean)) continue;
            seen.add(clean);
            merged.push(clean);
            if (merged.length >= 20) break;
          }
          state.pendingLinks = merged;
          savePendingLinks();
          renderPendingQueue();
        } finally {
          applyingRemoteSync = false;
        }
      },
    });
  } else {
    updateCloudDrawerState(null, { configured: false });
  }
  setInterval(() => { if (state.histFilter !== "favorites" && state.history.length > 0 && document.visibilityState === "visible") renderHistory(); }, 60000);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
})();
