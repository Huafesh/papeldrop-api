(() => {
  "use strict";

  /* =========================================================================
     1. REGION DETECTION & MOVABLE HOLIDAY CALENDAR (Regional + Global Doodle)
  ========================================================================= */
  const TZ_TO_COUNTRY = {
    "America/Lima": "PE",
    "America/Bogota": "CO",
    "America/Mexico_City": "MX",
    "America/Cancun": "MX",
    "America/Monterrey": "MX",
    "America/Tijuana": "MX",
    "America/Merida": "MX",
    "America/Chihuahua": "MX",
    "America/Mazatlan": "MX",
    "America/Hermosillo": "MX",
    "America/Matamoros": "MX",
    "America/Ciudad_Juarez": "MX",
    "America/Bahia_Banderas": "MX",
    "America/Buenos_Aires": "AR",
    "America/Santiago": "CL",
    "America/Punta_Arenas": "CL",
    "America/Guayaquil": "EC",
    "Pacific/Galapagos": "EC",
    "America/Caracas": "VE",
    "America/La_Paz": "BO",
    "America/Asuncion": "PY",
    "America/Montevideo": "UY",
    "America/Panama": "PA",
    "America/Costa_Rica": "CR",
    "America/Guatemala": "GT",
    "America/El_Salvador": "SV",
    "America/Tegucigalpa": "HN",
    "America/Managua": "NI",
    "America/Santo_Domingo": "DO",
    "America/Puerto_Rico": "PR",
    "America/Havana": "CU",
    "America/Sao_Paulo": "BR",
    "America/Fortaleza": "BR",
    "America/Recife": "BR",
    "America/Bahia": "BR",
    "America/Belem": "BR",
    "America/Manaus": "BR",
    "America/Cuiaba": "BR",
    "America/Porto_Velho": "BR",
    "America/Campo_Grande": "BR",
    "America/Maceio": "BR",
    "America/New_York": "US",
    "America/Chicago": "US",
    "America/Denver": "US",
    "America/Los_Angeles": "US",
    "America/Phoenix": "US",
    "America/Anchorage": "US",
    "Pacific/Honolulu": "US",
    "America/Detroit": "US",
    "America/Boise": "US",
    "America/Toronto": "CA",
    "America/Vancouver": "CA",
    "America/Montreal": "CA",
    "America/Edmonton": "CA",
    "America/Winnipeg": "CA",
    "America/Halifax": "CA",
    "America/St_Johns": "CA",
    "America/Regina": "CA",
    "Europe/Madrid": "ES",
    "Atlantic/Canary": "ES",
    "Europe/Dublin": "IE",
    "Europe/London": "GB",
    "Europe/Paris": "FR",
    "Asia/Tokyo": "JP",
    "Asia/Seoul": "KR",
    "Asia/Shanghai": "CN",
    "Asia/Taipei": "TW",
    "Asia/Hong_Kong": "HK",
    "Asia/Singapore": "SG",
    "Asia/Ho_Chi_Minh": "VN",
  };

  const LATAM_COUNTRIES = new Set([
    "PE", "MX", "CO", "AR", "CL", "BR", "EC", "VE", "BO", "PY", "UY",
    "PA", "CR", "GT", "SV", "HN", "NI", "DO", "PR", "CU",
  ]);
  const LUNAR_COUNTRIES = new Set(["CN", "TW", "HK", "SG", "VN", "KR", "MY"]);

  const COUNTRY_META = {
    PE: { es: "Perú", en: "Peru", flag: "🇵🇪", c1: "#d91023", c2: "#ffffff", c3: "#d91023", patrias: [[7, 28], [7, 29]] },
    MX: { es: "México", en: "Mexico", flag: "🇲🇽", c1: "#006847", c2: "#ffffff", c3: "#ce1126", patrias: [[9, 15], [9, 16]] },
    CO: { es: "Colombia", en: "Colombia", flag: "🇨🇴", c1: "#fcd116", c2: "#003893", c3: "#ce1126", patrias: [[7, 20]] },
    AR: { es: "Argentina", en: "Argentina", flag: "🇦🇷", c1: "#74acdf", c2: "#ffffff", c3: "#74acdf", patrias: [[7, 9], [5, 25]] },
    CL: { es: "Chile", en: "Chile", flag: "🇨🇱", c1: "#0039a6", c2: "#ffffff", c3: "#d52b1e", patrias: [[9, 18], [9, 19]] },
    BR: { es: "Brasil", en: "Brazil", flag: "🇧🇷", c1: "#009c3b", c2: "#ffdf00", c3: "#002776", patrias: [[9, 7]] },
    EC: { es: "Ecuador", en: "Ecuador", flag: "🇪🇨", c1: "#ffd100", c2: "#034ea2", c3: "#ed1c24", patrias: [[8, 10]] },
    VE: { es: "Venezuela", en: "Venezuela", flag: "🇻🇪", c1: "#ffcc00", c2: "#00247d", c3: "#cf142b", patrias: [[7, 5]] },
    BO: { es: "Bolivia", en: "Bolivia", flag: "🇧🇴", c1: "#d52b1e", c2: "#f9e300", c3: "#007934", patrias: [[8, 6]] },
    PY: { es: "Paraguay", en: "Paraguay", flag: "🇵🇾", c1: "#d52b1e", c2: "#ffffff", c3: "#0038a8", patrias: [[5, 14], [5, 15]] },
    UY: { es: "Uruguay", en: "Uruguay", flag: "🇺🇾", c1: "#0038a8", c2: "#ffffff", c3: "#fcd116", patrias: [[8, 25]] },
    ES: { es: "España", en: "Spain", flag: "🇪🇸", c1: "#c60b1e", c2: "#ffc400", c3: "#c60b1e", patrias: [[10, 12]] },
    US: { es: "EE.UU.", en: "USA", flag: "🇺🇸", c1: "#b22234", c2: "#ffffff", c3: "#3c3b6e", patrias: [] },
    CA: { es: "Canadá", en: "Canada", flag: "🇨🇦", c1: "#ff0000", c2: "#ffffff", c3: "#ff0000", patrias: [[7, 1]] },
    IE: { es: "Irlanda", en: "Ireland", flag: "🇮🇪", c1: "#169b62", c2: "#ffffff", c3: "#ff883e", patrias: [] },
    GB: { es: "Reino Unido", en: "UK", flag: "🇬🇧", c1: "#012169", c2: "#ffffff", c3: "#c8102e", patrias: [] },
  };

  function detectUserRegion() {
    let tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (_) {}
    let country = TZ_TO_COUNTRY[tz] || "";
    if (!country && tz.startsWith("America/Argentina/")) country = "AR";
    if (!country && (tz.startsWith("America/Indiana/") || tz.startsWith("America/Kentucky/") || tz.startsWith("America/North_Dakota/"))) country = "US";

    if (!country) {
      const navLang = (navigator.languages && navigator.languages[0]) || navigator.language || "";
      const m = navLang.match(/[-_]([A-Za-z]{2})\b/);
      if (m) country = m[1].toUpperCase();
    }
    if (!country) country = "PE";

    const meta = COUNTRY_META[country] || { es: country, en: country, flag: "🌎" };
    const isLatam = LATAM_COUNTRIES.has(country);
    return {
      country,
      tz: tz || "Local",
      flag: meta.flag || "🌎",
      labelEs: meta.es || country,
      labelEn: meta.en || country,
      isLatam,
      isLatamEs: isLatam || country === "ES",
      isLunar: LUNAR_COUNTRIES.has(country),
    };
  }

  // Anonymous Gregorian Easter Sunday algorithm
  function computeEaster(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31); // 3=Mar, 4=Apr
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }

  // n-th weekday of month (month1: 1-12, weekday0Sun: 0=Sun..6=Sat, n: 1-based)
  function nthWeekdayOfMonth(year, month1, weekday0Sun, n) {
    const first = new Date(year, month1 - 1, 1);
    const offset = (weekday0Sun - first.getDay() + 7) % 7;
    return new Date(year, month1 - 1, 1 + offset + (n - 1) * 7);
  }

  function dayDiff(dateA, dateB) {
    const a = Date.UTC(dateA.getFullYear(), dateA.getMonth(), dateA.getDate());
    const b = Date.UTC(dateB.getFullYear(), dateB.getMonth(), dateB.getDate());
    return Math.round((a - b) / 86400000);
  }

  const LUNAR_NEW_YEAR_DATES = {
    2025: [1, 29], 2026: [2, 17], 2027: [2, 6], 2028: [1, 26],
    2029: [2, 13], 2030: [2, 3], 2031: [1, 23], 2032: [2, 11],
    2033: [1, 31], 2034: [2, 19], 2035: [2, 8],
  };

  function findPatriasCountry(date, region, globalDoodle) {
    const m = date.getMonth() + 1;
    const d = date.getDate();
    const own = COUNTRY_META[region.country];
    if (own && Array.isArray(own.patrias) && own.patrias.some(([pm, pd]) => pm === m && pd === d)) {
      return region.country;
    }
    if (globalDoodle) {
      for (const [cc, meta] of Object.entries(COUNTRY_META)) {
        if (Array.isArray(meta.patrias) && meta.patrias.some(([pm, pd]) => pm === m && pd === d)) {
          return cc;
        }
      }
    }
    return null;
  }

  const HOLIDAYS = [
    {
      id: "default",
      emoji: "✂️",
      scope: "global",
      seasonEffect: "none",
      nameEs: "Clásico",
      nameEn: "Classic",
      chipEs: "",
      chipEn: "",
      match: () => false,
    },
    {
      id: "xmas",
      emoji: "🎄",
      scope: "global",
      seasonEffect: "xmas",
      nameEs: "Navidad",
      nameEn: "Christmas",
      chipEs: (d, r) => {
        const day = d.getDate();
        if (day === 24) return r.isLatamEs ? "🎄 ¡Feliz Nochebuena!" : "🎄 ¡Víspera de Navidad!";
        if (day === 25) return "🎄 ¡Feliz Navidad!";
        return "🎄 ¡Felices Fiestas!";
      },
      chipEn: (d) => (d.getDate() === 24 ? "🎄 Christmas Eve!" : d.getDate() === 25 ? "🎄 Merry Christmas!" : "🎄 Happy Holidays!"),
      match: (d) => d.getMonth() === 11 && d.getDate() >= 1 && d.getDate() <= 26,
    },
    {
      id: "newyear",
      emoji: "🎆",
      scope: "global",
      seasonEffect: "newyear",
      nameEs: "Año Nuevo",
      nameEn: "New Year",
      chipEs: (d) => {
        const yr = d.getFullYear();
        if (d.getMonth() === 11) {
          const left = Math.max(1, 32 - d.getDate());
          return left === 1 ? `🎆 ¡Mañana es ${yr + 1}!` : `🎆 Rumbo a ${yr + 1}`;
        }
        return `🥂 ¡Feliz ${yr}!`;
      },
      chipEn: (d) => {
        const yr = d.getFullYear();
        if (d.getMonth() === 11) {
          const left = Math.max(1, 32 - d.getDate());
          return left === 1 ? `🎆 ${yr + 1} is tomorrow!` : `🎆 Countdown to ${yr + 1}`;
        }
        return `🥂 Happy ${yr}!`;
      },
      match: (d) => (d.getMonth() === 11 && d.getDate() >= 27) || (d.getMonth() === 0 && d.getDate() <= 5),
    },
    {
      id: "reyes",
      emoji: "👑",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "Día de Reyes",
      nameEn: "Three Kings Day",
      regionTagEs: "LATAM / España",
      regionTagEn: "LATAM / Spain",
      chipEs: () => "👑 ¡Feliz Día de Reyes!",
      chipEn: () => "👑 Happy Three Kings Day!",
      match: (d, r, g) => d.getMonth() === 0 && d.getDate() === 6 && (g || r.isLatamEs),
    },
    {
      id: "lunar",
      emoji: "🏮",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "Año Nuevo Lunar",
      nameEn: "Lunar New Year",
      regionTagEs: "Asia / Global",
      regionTagEn: "Asia / Global",
      chipEs: () => "🏮 ¡Feliz Año Nuevo Lunar!",
      chipEn: () => "🏮 Happy Lunar New Year!",
      match: (d, r, g) => {
        const entry = LUNAR_NEW_YEAR_DATES[d.getFullYear()];
        if (!entry) return false;
        const diff = dayDiff(d, new Date(d.getFullYear(), entry[0] - 1, entry[1]));
        return diff >= -1 && diff <= 2 && (g || r.isLunar);
      },
    },
    {
      id: "valentine",
      emoji: "💘",
      scope: "global",
      seasonEffect: "none",
      nameEs: "San Valentín",
      nameEn: "Valentine's Day",
      chipEs: () => "💘 ¡Feliz San Valentín!",
      chipEn: () => "💘 Happy Valentine's Day!",
      match: (d) => d.getMonth() === 1 && d.getDate() >= 13 && d.getDate() <= 15,
    },
    {
      id: "carnival",
      emoji: "🎭",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "Carnaval",
      nameEn: "Carnival",
      regionTagEs: "Brasil / LATAM",
      regionTagEn: "Brazil / LATAM",
      chipEs: () => "🎭 ¡Feliz Carnaval!",
      chipEn: () => "🎭 Happy Carnival!",
      match: (d, r, g) => {
        const easter = computeEaster(d.getFullYear());
        const diff = dayDiff(d, easter);
        return diff >= -49 && diff <= -47 && (g || r.isLatam);
      },
    },
    {
      id: "stpatrick",
      emoji: "☘️",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "San Patricio",
      nameEn: "St. Patrick's Day",
      regionTagEs: "Irlanda / EE.UU.",
      regionTagEn: "Ireland / US",
      chipEs: () => "☘️ ¡Feliz Día de San Patricio!",
      chipEn: () => "☘️ Happy St. Patrick's Day!",
      match: (d, r, g) => d.getMonth() === 2 && d.getDate() === 17 && (g || ["IE", "US", "CA", "GB"].includes(r.country)),
    },
    {
      id: "sakura",
      emoji: "🌸",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "Sakura",
      nameEn: "Sakura Season",
      regionTagEs: "Japón",
      regionTagEn: "Japan",
      chipEs: () => "🌸 ¡Temporada de Sakura!",
      chipEn: () => "🌸 Happy Sakura Season!",
      match: (d, r, g) => ((d.getMonth() === 2 && d.getDate() >= 25) || (d.getMonth() === 3 && d.getDate() <= 10)) && (g || r.country === "JP"),
    },
    {
      id: "easter",
      emoji: "🥚",
      scope: "global",
      seasonEffect: "none",
      nameEs: "Pascua",
      nameEn: "Easter",
      chipEs: () => "🥚 ¡Felices Pascuas!",
      chipEn: () => "🥚 Happy Easter!",
      match: (d) => {
        const easter = computeEaster(d.getFullYear());
        const diff = dayDiff(d, easter);
        return diff >= -1 && diff <= 1;
      },
    },
    {
      id: "musicday",
      emoji: "🎵",
      scope: "global",
      seasonEffect: "none",
      nameEs: "Día de la Música",
      nameEn: "World Music Day",
      chipEs: () => "🎵 ¡Feliz Día de la Música!",
      chipEn: () => "🎵 Happy World Music Day!",
      match: (d) => (d.getMonth() === 5 && d.getDate() === 21) || (d.getMonth() === 10 && d.getDate() === 22),
    },
    {
      id: "july4",
      emoji: "🎇",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "4 de Julio",
      nameEn: "4th of July",
      regionTagEs: "EE.UU.",
      regionTagEn: "USA",
      chipEs: () => "🎇 ¡4 de Julio (EE.UU.)!",
      chipEn: () => "🎇 Happy 4th of July!",
      match: (d, r, g) => d.getMonth() === 6 && d.getDate() === 4 && (g || r.country === "US"),
    },
    {
      id: "patrias",
      emoji: "🎉",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "Fiestas Patrias",
      nameEn: "National Day",
      regionTagEs: "País local",
      regionTagEn: "Local country",
      chipEs: (d, r, cc) => {
        const m = COUNTRY_META[cc || r.country];
        return m ? `${m.flag} ¡Felices Fiestas Patrias, ${m.es}!` : "🎉 ¡Felices Fiestas Patrias!";
      },
      chipEn: (d, r, cc) => {
        const m = COUNTRY_META[cc || r.country];
        return m ? `${m.flag} Happy National Day, ${m.en}!` : "🎉 Happy National Day!";
      },
      match: (d, r, g) => Boolean(findPatriasCountry(d, r, g)),
    },
    {
      id: "halloween",
      emoji: "🎃",
      scope: "global",
      seasonEffect: "none",
      nameEs: "Halloween",
      nameEn: "Halloween",
      chipEs: () => "🎃 ¡Feliz Halloween!",
      chipEn: () => "🎃 Happy Halloween!",
      match: (d) => d.getMonth() === 9 && d.getDate() >= 25 && d.getDate() <= 31,
    },
    {
      id: "muertos",
      emoji: "💀",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "Día de Muertos",
      nameEn: "Day of the Dead",
      regionTagEs: "México / LATAM",
      regionTagEn: "Mexico / LATAM",
      chipEs: () => "🌼 ¡Feliz Día de Muertos!",
      chipEn: () => "🌼 Happy Day of the Dead!",
      match: (d, r, g) => d.getMonth() === 10 && (d.getDate() === 1 || d.getDate() === 2) && (g || r.isLatam),
    },
    {
      id: "thanksgiving",
      emoji: "🍂",
      scope: "regional",
      seasonEffect: "none",
      nameEs: "Acción de Gracias",
      nameEn: "Thanksgiving",
      regionTagEs: "EE.UU. / Canadá",
      regionTagEn: "US / Canada",
      chipEs: (d, r) => (d.getMonth() === 9 ? "🍂 ¡Acción de Gracias (Canadá)!" : r.country === "US" ? "🍂 ¡Feliz Día de Acción de Gracias!" : "🍂 Hoy: Acción de Gracias (EE.UU.)"),
      chipEn: (d) => (d.getMonth() === 9 ? "🍂 Happy Canadian Thanksgiving!" : "🍂 Happy Thanksgiving!"),
      match: (d, r, g) => {
        const usTg = nthWeekdayOfMonth(d.getFullYear(), 11, 4, 4);
        const diffUs = dayDiff(d, usTg);
        if (diffUs >= 0 && diffUs <= 2 && (g || r.country === "US")) return true;
        const caTg = nthWeekdayOfMonth(d.getFullYear(), 10, 1, 2);
        const diffCa = dayDiff(d, caTg);
        if (diffCa === 0 && (g || r.country === "CA")) return true;
        return false;
      },
    },
  ];

  const HOLIDAY_MAP = Object.fromEntries(HOLIDAYS.map((h) => [h.id, h]));

  function resolveTodayHoliday(mode = "regional", date = new Date(), region = detectUserRegion()) {
    const globalDoodle = mode === "global";
    for (const h of HOLIDAYS) {
      if (h.id === "default") continue;
      if (h.match(date, region, globalDoodle)) {
        const patriasCc = h.id === "patrias" ? findPatriasCountry(date, region, globalDoodle) : null;
        return { holiday: h, patriasCountry: patriasCc };
      }
    }
    return { holiday: HOLIDAY_MAP.default, patriasCountry: null };
  }

  /* =========================================================================
     2. DYNAMIC FESTIVE SVG FAVICON & BRAND LOGO GENERATOR (15 VARIANTS!)
  ========================================================================= */
  const ICON_THEMES = {
    default: { bg1: "#fffef8", bg2: "#e5f1ff", border: "#3e78c4", grid: "#6aaef5", margin: "#f05a65", handle1: "#ff9aa2", handle2: "#ff2e4c", handle3: "#a80020" },
    xmas: { bg1: "#fffdf8", bg2: "#e6faee", border: "#15803d", grid: "#4ade80", margin: "#dc2626", handle1: "#ff9aa2", handle2: "#e11d48", handle3: "#881337" },
    newyear: { bg1: "#252f59", bg2: "#101633", border: "#f59e0b", grid: "#818cf8", margin: "#fbbf24", handle1: "#fef08a", handle2: "#f59e0b", handle3: "#b45309" },
    reyes: { bg1: "#eff6ff", bg2: "#dbeafe", border: "#1d4ed8", grid: "#60a5fa", margin: "#eab308", handle1: "#fde047", handle2: "#eab308", handle3: "#a16207" },
    lunar: { bg1: "#fff5f5", bg2: "#fee2e2", border: "#b91c1c", grid: "#f87171", margin: "#eab308", handle1: "#fde047", handle2: "#dc2626", handle3: "#7f1d1d" },
    valentine: { bg1: "#fff5fa", bg2: "#fce7f3", border: "#db2777", grid: "#f472b6", margin: "#fb7185", handle1: "#fbcfe8", handle2: "#ec4899", handle3: "#9d174d" },
    carnival: { bg1: "#fffbeb", bg2: "#f3e8ff", border: "#9333ea", grid: "#c084fc", margin: "#ec4899", handle1: "#fde047", handle2: "#ec4899", handle3: "#7e22ce" },
    stpatrick: { bg1: "#f0fdf4", bg2: "#dcfce7", border: "#15803d", grid: "#4ade80", margin: "#eab308", handle1: "#86efac", handle2: "#16a34a", handle3: "#14532d" },
    sakura: { bg1: "#fff5f9", bg2: "#fce7f3", border: "#ec4899", grid: "#f9a8d4", margin: "#f472b6", handle1: "#fbcfe8", handle2: "#f43f5e", handle3: "#9f1239" },
    easter: { bg1: "#faf5ff", bg2: "#e0f2fe", border: "#8b5cf6", grid: "#c4b5fd", margin: "#f472b6", handle1: "#fbcfe8", handle2: "#a855f7", handle3: "#6b21a8" },
    musicday: { bg1: "#fffbeb", bg2: "#e0f2fe", border: "#d97706", grid: "#38bdf8", margin: "#f59e0b", handle1: "#fde68a", handle2: "#f97316", handle3: "#b45309" },
    july4: { bg1: "#eff6ff", bg2: "#fee2e2", border: "#1d4ed8", grid: "#93c5fd", margin: "#dc2626", handle1: "#fca5a5", handle2: "#dc2626", handle3: "#1e3a8a" },
    patrias: { bg1: "#fffef8", bg2: "#fef2f2", border: "#b91c1c", grid: "#fca5a5", margin: "#d97706", handle1: "#ff9aa2", handle2: "#dc2626", handle3: "#991b1b" },
    halloween: { bg1: "#2d1b4e", bg2: "#160d29", border: "#f97316", grid: "#a855f7", margin: "#fb923c", handle1: "#fed7aa", handle2: "#f97316", handle3: "#9a3412" },
    muertos: { bg1: "#2a1238", bg2: "#160824", border: "#f59e0b", grid: "#e879f9", margin: "#fb923c", handle1: "#fde047", handle2: "#ec4899", handle3: "#9d174d" },
    thanksgiving: { bg1: "#fffbeb", bg2: "#ffedd5", border: "#c2410c", grid: "#fdba74", margin: "#d97706", handle1: "#fde68a", handle2: "#ea580c", handle3: "#9a3412" },
  };

  function getHolidayBadgeSvg(id, patriasCountry) {
    switch (id) {
      case "xmas":
        return `
          <path d="M34 14 C38 5 52 5 57 16 L36 19 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3" stroke-linejoin="round"/>
          <rect x="33" y="15" width="23" height="5.2" rx="2.6" transform="rotate(-8 44 17)" fill="#ffffff" stroke="#94a3b8" stroke-width="1.1"/>
          <circle cx="57.5" cy="15.5" r="3.6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.1"/>
          <circle cx="10" cy="10" r="2.2" fill="#ffffff" opacity="0.9"/>
          <circle cx="53" cy="54" r="2" fill="#ffffff" opacity="0.85"/>`;
      case "newyear":
        return `
          <polygon points="48,5 58,22 38,22" fill="#ec4899" stroke="#831843" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M43 13 L53 13 M41 18 L55 18" stroke="#fde047" stroke-width="1.8"/>
          <circle cx="48" cy="5.5" r="3" fill="#fde047" stroke="#b45309" stroke-width="1"/>
          <path d="M11 8 L12.4 11.4 L16 12.6 L12.4 13.8 L11 17 L9.6 13.8 L6 12.6 L9.6 11.4 Z" fill="#fde047"/>
          <circle cx="54" cy="52" r="2.4" fill="#38bdf8"/>`;
      case "reyes":
        return `
          <path d="M36 20 L38 9 L44 15 L48 7 L52 15 L58 9 L60 20 Z" fill="#facc15" stroke="#a16207" stroke-width="1.3" stroke-linejoin="round"/>
          <circle cx="48" cy="15.5" r="2" fill="#ef4444"/>
          <circle cx="41.5" cy="16.5" r="1.5" fill="#2563eb"/>
          <circle cx="54.5" cy="16.5" r="1.5" fill="#16a34a"/>`;
      case "lunar":
        return `
          <line x1="49" y1="4" x2="49" y2="8" stroke="#b45309" stroke-width="1.6"/>
          <ellipse cx="49" cy="16" rx="9.5" ry="7.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3"/>
          <path d="M49 8.5 V23.5 M44 9.5 C46 14 46 18 44 22.5 M54 9.5 C52 14 52 18 54 22.5" stroke="#fde047" stroke-width="1.2" fill="none"/>
          <rect x="45" y="7.5" width="8" height="2.4" rx="1" fill="#facc15"/>
          <rect x="45" y="22.5" width="8" height="2.4" rx="1" fill="#facc15"/>
          <line x1="49" y1="25" x2="49" y2="29" stroke="#facc15" stroke-width="1.8"/>`;
      case "valentine":
        return `
          <path d="M48 24 C40 18 37 11 42 8.2 C45 6.8 47.5 9.2 48 11 C48.5 9.2 51 6.8 54 8.2 C59 11 56 18 48 24 Z" fill="#ff3e8d" stroke="#9d174d" stroke-width="1.3"/>
          <circle cx="44" cy="11.5" r="1.8" fill="#ffffff" opacity="0.8"/>`;
      case "carnival":
        return `
          <path d="M35 13 C38 8 45 9 48 12 C51 9 58 8 61 13 C61 19 56 22 52 20 C50 19 49 17.5 48 17.5 C47 17.5 46 19 44 20 C40 22 35 19 35 13 Z" fill="#ec4899" stroke="#7e22ce" stroke-width="1.3"/>
          <ellipse cx="43" cy="14.5" rx="2.8" ry="1.8" fill="#ffffff"/>
          <ellipse cx="53" cy="14.5" rx="2.8" ry="1.8" fill="#ffffff"/>
          <circle cx="48" cy="12" r="1.8" fill="#fde047"/>`;
      case "stpatrick":
        return `
          <circle cx="45" cy="12" r="4.5" fill="#16a34a" stroke="#14532d" stroke-width="1.2"/>
          <circle cx="52" cy="12" r="4.5" fill="#22c55e" stroke="#14532d" stroke-width="1.2"/>
          <circle cx="45" cy="18.5" r="4.5" fill="#22c55e" stroke="#14532d" stroke-width="1.2"/>
          <circle cx="52" cy="18.5" r="4.5" fill="#16a34a" stroke="#14532d" stroke-width="1.2"/>
          <path d="M48.5 19 C49 23 51 25 54 26" stroke="#15803d" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
      case "sakura":
        return `
          <circle cx="49" cy="10.5" r="4.3" fill="#fbcfe8" stroke="#db2777" stroke-width="1.1"/>
          <circle cx="55.2" cy="14.5" r="4.3" fill="#f9a8d4" stroke="#db2777" stroke-width="1.1"/>
          <circle cx="53" cy="21.2" r="4.3" fill="#fbcfe8" stroke="#db2777" stroke-width="1.1"/>
          <circle cx="45" cy="21.2" r="4.3" fill="#f9a8d4" stroke="#db2777" stroke-width="1.1"/>
          <circle cx="42.8" cy="14.5" r="4.3" fill="#fbcfe8" stroke="#db2777" stroke-width="1.1"/>
          <circle cx="49" cy="16.5" r="2.8" fill="#fde047" stroke="#db2777" stroke-width="0.9"/>`;
      case "easter":
        return `
          <ellipse cx="49" cy="16" rx="7.5" ry="9.5" fill="#f472b6" stroke="#86198f" stroke-width="1.3"/>
          <path d="M42.5 14 L46 16.5 L49 13.5 L52 16.5 L55.5 14" stroke="#fde047" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M43 19.5 H55" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>`;
      case "musicday":
        return `
          <path d="M46 21 V9 L57 7 V18.5" stroke="#b45309" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <path d="M46 12.5 L57 10.5" stroke="#facc15" stroke-width="2.4"/>
          <ellipse cx="43.5" cy="21" rx="3.8" ry="2.8" fill="#facc15" stroke="#b45309" stroke-width="1.2"/>
          <ellipse cx="54.5" cy="19" rx="3.8" ry="2.8" fill="#facc15" stroke="#b45309" stroke-width="1.2"/>`;
      case "july4":
        return `
          <path d="M48 6 L50.5 12.5 L57.5 13 L52 17.5 L54 24 L48 20.2 L42 24 L44 17.5 L38.5 13 L45.5 12.5 Z" fill="#ef4444" stroke="#1e3a8a" stroke-width="1.3" stroke-linejoin="round"/>
          <circle cx="48" cy="15.5" r="2.2" fill="#ffffff"/>
          <circle cx="11" cy="11" r="2" fill="#2563eb"/>
          <circle cx="55" cy="53" r="2.2" fill="#ef4444"/>`;
      case "patrias": {
        const cm = COUNTRY_META[patriasCountry || "PE"] || COUNTRY_META.PE;
        return `
          <rect x="37" y="7" width="21" height="14" rx="3" fill="${cm.c2}" stroke="#1e293b" stroke-width="1.3"/>
          <rect x="37" y="7" width="7" height="14" rx="2" fill="${cm.c1}"/>
          <rect x="51" y="7" width="7" height="14" rx="2" fill="${cm.c3}"/>
          <circle cx="47.5" cy="14" r="2.4" fill="#facc15" stroke="#a16207" stroke-width="0.9"/>`;
      }
      case "halloween":
        return `
          <path d="M49 7 C50 5 52 5 53 6.5" stroke="#22c55e" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <ellipse cx="49" cy="16.5" rx="9.5" ry="7.8" fill="#f97316" stroke="#7c2d12" stroke-width="1.3"/>
          <polygon points="44.5,14 47,16.5 43.5,16.8" fill="#fef08a"/>
          <polygon points="53.5,14 51,16.5 54.5,16.8" fill="#fef08a"/>
          <path d="M44 19.5 Q49 23 54 19.5" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;
      case "muertos":
        return `
          <circle cx="49" cy="15" r="8.2" fill="#fffbeb" stroke="#7e22ce" stroke-width="1.4"/>
          <rect x="44.5" y="20.5" width="9" height="4.2" rx="1.8" fill="#fffbeb" stroke="#7e22ce" stroke-width="1.2"/>
          <circle cx="45.5" cy="14.8" r="2.3" fill="#ec4899"/>
          <circle cx="52.5" cy="14.8" r="2.3" fill="#ec4899"/>
          <circle cx="49" cy="10.2" r="1.8" fill="#f59e0b"/>
          <path d="M46.5 22.5 H51.5" stroke="#7e22ce" stroke-width="1.2"/>`;
      case "thanksgiving":
        return `
          <path d="M49 6 L51.5 11.5 L57.5 10 L54 15.5 L58.5 19 L52.5 20.5 L51 24.5 L49 21.5 L47 24.5 L45.5 20.5 L39.5 19 L44 15.5 L40.5 10 L46.5 11.5 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M49 11 V26" stroke="#fde047" stroke-width="1.5" stroke-linecap="round"/>`;
      default:
        return `<path d="M49 9 L51 14 L56 16 L51 18 L49 23 L47 18 L42 16 L47 14 Z" fill="url(#hgold)" stroke="#b35f00" stroke-width="1"/>`;
    }
  }

  function buildHolidayIconSvg(holidayId = "default", patriasCountry = null, { forBrand = false } = {}) {
    const id = ICON_THEMES[holidayId] ? holidayId : "default";
    const t = ICON_THEMES[id];
    let badge = getHolidayBadgeSvg(id, patriasCountry);
    // On the navbar logo, Christmas & New Year use the 3D overhanging hat badge, so keep twinkling snow/stars inside the tile
    if (forBrand && id === "xmas") {
      badge = `<path d="M49 9 L51 14 L56 16 L51 18 L49 23 L47 18 L42 16 L47 14 Z" fill="url(#hgold)" stroke="#b35f00" stroke-width="1"/><circle cx="11" cy="52" r="2.2" fill="#ffffff" opacity="0.9"/><circle cx="53" cy="53" r="2" fill="#ef4444" opacity="0.85"/>`;
    } else if (forBrand && id === "newyear") {
      badge = `<path d="M49 8 L51.2 13.4 L56.5 15.5 L51.2 17.6 L49 23 L46.8 17.6 L41.5 15.5 L46.8 13.4 Z" fill="#fde047" stroke="#b45309" stroke-width="0.9"/><circle cx="11" cy="52" r="2.2" fill="#38bdf8"/><circle cx="54" cy="52" r="2.2" fill="#f472b6"/>`;
    }
    const isDark = id === "newyear" || id === "halloween" || id === "muertos";
    const shineOp = isDark ? "0.28" : "0.86";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
      `<defs>` +
      `<linearGradient id="hbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${t.bg1}"/><stop offset="100%" stop-color="${t.bg2}"/></linearGradient>` +
      `<linearGradient id="hshine" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="${shineOp}"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0.04"/></linearGradient>` +
      `<radialGradient id="hred" cx="32%" cy="25%" r="75%"><stop offset="0%" stop-color="${t.handle1}"/><stop offset="45%" stop-color="${t.handle2}"/><stop offset="100%" stop-color="${t.handle3}"/></radialGradient>` +
      `<linearGradient id="hchrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#b4c2d4"/><stop offset="100%" stop-color="#6b7a90"/></linearGradient>` +
      `<linearGradient id="hgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff7a8"/><stop offset="50%" stop-color="#ffd026"/><stop offset="100%" stop-color="#e07b00"/></linearGradient>` +
      `</defs>` +
      `<rect x="3" y="3" width="58" height="58" rx="14" fill="url(#hbg)" stroke="${t.border}" stroke-width="3"/>` +
      `<path d="M18 5 V59 M32 5 V59 M46 5 V59 M5 18 H59 M5 32 H59 M5 46 H59" stroke="${t.grid}" stroke-width="1.2" opacity="0.42"/>` +
      `<line x1="14" y1="5" x2="14" y2="59" stroke="${t.margin}" stroke-width="1.8" opacity="0.7"/>` +
      `<path d="M6 16 C6 9 10 6 17 6 H47 C54 6 58 9 58 16 V28 C44 34 20 34 6 28 Z" fill="url(#hshine)"/>` +
      `<g class="sc-blade-top"><path d="M29 33 L51 15 C54 18 52 23 46 28 L32 37 Z" fill="url(#hchrome)" stroke="#3b4859" stroke-width="1.5"/><circle cx="20" cy="43" r="8" fill="none" stroke="url(#hred)" stroke-width="5.5"/></g>` +
      `<g class="sc-blade-bot"><path d="M29 33 L51 50 C54 47 52 42 46 37 L32 28 Z" fill="url(#hchrome)" stroke="#3b4859" stroke-width="1.5"/><circle cx="20" cy="23" r="8" fill="none" stroke="url(#hred)" stroke-width="5.5"/></g>` +
      `<circle cx="33" cy="33" r="2.6" fill="#ffffff" stroke="#3b4859" stroke-width="1.2"/>` +
      `<g class="sc-holiday-badge">${badge}</g>` +
      `</svg>`;
  }

  function buildHolidayFaviconUri(holidayId = "default", patriasCountry = null) {
    return "data:image/svg+xml," + encodeURIComponent(buildHolidayIconSvg(holidayId, patriasCountry));
  }

  window.PapelDropHolidays = {
    HOLIDAYS,
    HOLIDAY_MAP,
    COUNTRY_META,
    detectUserRegion,
    resolveTodayHoliday,
    buildHolidayIconSvg,
    buildHolidayFaviconUri,
  };

  /* =========================================================================
     3. FULL BILINGUAL I18N ENGINE (Español & English + Browser Auto-Detect)
  ========================================================================= */
  const DICT = {
    es: {
      page_title: "PapelDrop ★ Descarga MP3 & MP4",
      paper_escolar: "Cuaderno",
      paper_tumblr: "Tumblr Noche",
      paper_kawaii: "Diario Rosa",
      paper_bloc: "Bloc Retro",
      sound_on: "Sonido",
      sound_off: "Mudo",
      stickers_btn: "Stickers",
      draw_title: "✏️ Estuche Escolar",
      draw_hint: "Dibuja o subraya encima del cuaderno · Pulsa <code>Esc</code> para salir",
      pen_bic_blue: "Bic Azul",
      pen_bic_red: "Bic Rojo",
      pen_hl_yellow: "Resaltador",
      pen_hl_pink: "Rosa",
      pen_eraser: "Goma",
      draw_clear: "Borrar trazos",
      draw_done: "✓ Listo",
      sticker_title: "★ Álbum de Stickers ★",
      sticker_sub: "¡Haz clic en cualquier emoji para pegarlo en tu cuaderno y arrástralo donde quieras! :D",
      rain_btn: "✨ Lluvia de emojis",
      clear_stickers: "Limpiar extra",
      bubble_title: "🫧 Burbujas Musicales",
      preview_hint: "▶ Ver vista previa",
      bubble_wave: "🫧 Lanzar ola",
      bubble_on: "✓ Activas",
      bubble_off: "⏸ Pausadas",
      mood_default: "🎵 Mix",
      mood_triste: "😢 Triste",
      mood_alegre: "😄 Alegre",
      mood_epica: "⚡ Épica / NCS",
      mood_phonk: "🎸 Phonk / Rock",
      mood_anime: "🌸 Anime",
      mood_romantica: "💖 Romántica",
      mood_chill: "🌙 Chill / Lo-Fi",
      holiday_title: "🗓️ Festividades & Ícono Doodle",
      holiday_mode_regional: "🌎 Regional (Auto)",
      holiday_mode_global: "✨ Doodle Global",
      holiday_reset: "↺ Hoy (Auto)",
      drop_title: "¡Suelta tu enlace aquí!",
      drop_sub: "Lo analizaremos al instante en tu cuaderno ✂️",
      date_label: "Fecha:",
      subject_label: "Materia:",
      subject_val: "Música & Videos ♥",
      free_badge: "★ GRATIS ★",
      downloads_label: "DESCARGAS:",
      hero_ribbon: "100% Real · MP3 320kbps, MP4 4K & Playlists ZIP",
      hero_h1_p1: "Baja tus",
      hero_h1_and: "y",
      hero_h1_p2: "pegando el link en tu",
      hero_h1_nb: "cuaderno",
      hero_sub: "Pega cualquier enlace de YouTube, Spotify, TikTok, Instagram o SoundCloud — o escribe el nombre de una canción — recorta tu parte favorita con tijeras y llévatelo al instante.",
      bic_note: "¡pega el link o busca una canción aquí abajo :D!",
      tab_mp3: "MP3 · Audio",
      tab_mp4: "MP4 · Video HD",
      tab_batch: "Mixtape / Playlist",
      url_placeholder: "Pega un link (YouTube, Spotify, TikTok, SoundCloud...) o busca una canción...",
      paste_btn: "Pegar",
      analyze_btn: "¡Analizar Link!",
      analyzing_btn: "Analizando...",
      searching_btn: "Buscando...",
      search_close: "✕ Cerrar",
      empty_title: "Tu cuaderno está listo para recortar",
      empty_sub: "Pega cualquier enlace arriba (o usa <code>Ctrl+V</code>) o escribe el nombre de una canción para buscarla. Aquí aparecerá tu Polaroid con las <strong>calidades reales</strong> del video o audio.",
      fav_add: "♡ Favorito",
      fav_saved: "♥ Guardado",
      hd_cover: "⬇ Portada HD",
      source_link: "Origen ↗",
      linked_pl_msg: "📂 Este enlace pertenece a una playlist completa",
      linked_pl_btn: "Cargar playlist →",
      filename_label: "✏️ Nombre para guardar en tu carpeta:",
      quality_mp3: "★ Calidad de audio MP3:",
      quality_mp4: "★ Resoluciones reales detectadas (MP4):",
      trim_label: "✂️ Recortar tramo <small>(regla o tiempo exacto)</small>",
      trim_full: "↺ Completo",
      stamp_start: "⏱ Marcar inicio aquí",
      stamp_end: "⏱ Marcar fin aquí",
      size_label: "Peso y tiempo aprox.",
      dl_mp3: "¡Descargar MP3!",
      dl_mp4: "¡Descargar MP4!",
      dl_clip_mp3: "¡Descargar Clip MP3!",
      dl_clip_mp4: "¡Descargar Clip MP4!",
      cancel_btn: "Cancelar",
      save_btn: "Guardar",
      save_zip_btn: "Guardar ZIP",
      open_btn: "Abrir",
      load_btn: "Cargar",
      stamp_done: "¡DESCARGADO! ★",
      stamp_mixtape: "¡MIXTAPE LISTO! ★",
      batch_title: "Tu Mixtape · Playlists & Descarga por Lista",
      batch_desc: "Baja una playlist entera de YouTube o Spotify en ZIP (×3 en paralelo) o pega varios enlaces uno por renglón.",
      batch_sub_pl: "Playlist URL (ZIP)",
      batch_sub_manual: "Lista manual",
      pl_placeholder: "Pega el link de una playlist de YouTube o Spotify...",
      pl_load_btn: "Cargar Playlist",
      pl_loading_btn: "Cargando...",
      pl_embed_thumb: "Portada en cada archivo",
      pl_ask_save: "Guardar como...",
      pl_all: "Todos",
      pl_none: "Ninguno",
      pl_filter_ph: "Filtrar canciones...",
      pl_dl_btn: "¡Descargar Playlist!",
      manual_label: "Pega varios enlaces (uno por renglón):",
      manual_run_btn: "¡Bajar Todo el Mixtape!",
      plat_kicker: "Toca una plataforma para pegar tu link ♥",
      plat_more_note: "+ más de 1,750 sitios compatibles (Vimeo, Reddit, Twitch, Kick, Bandcamp...) ✂️",
      how_title_p1: "Así de fácil",
      how_title_hl: "en 3 notitas",
      how_sub: "Sin programas pesados ni mil ventanas emergentes. Directo a tu carpeta.",
      step1_t: "1. Copia y pega el link",
      step1_p: "Pega cualquier enlace arriba, escribe una canción para buscarla o usa <code>Ctrl+V</code> sobre el cuaderno.",
      step2_t: "2. Elige MP3 o MP4",
      step2_p: "Escoge la resolución real del video o MP3 hasta 320 kbps, recorta con la regla escolar y ponle tu título.",
      step3_t: "3. ¡Descarga y disfruta!",
      step3_p: "Baja hasta 3 a la vez (o playlists enteras en ZIP), cae el sello de listo y queda anotado en tu libreta.",
      hist_title: "Tu Libreta de Descargas",
      hist_sub: "Cada MP3, MP4 y ZIP que bajes queda anotado aquí como lista de CD mixtape.",
      hist_all: "Todos",
      hist_favs: "♥ Favoritos",
      hist_search_track: "Buscar tema...",
      hist_search_fav: "Buscar favorito...",
      hist_clear: "Arrancar hoja",
      hist_clear_favs: "Limpiar favoritos",
      hist_empty: "Tu hoja está vacía todavía... ¡descarga tu primer tema arriba para estrenarla! :D",
      hist_empty_filter: "No hay resultados con ese filtro en tu libreta.",
      hist_empty_favs: "Todavía no guardas favoritos... toca ♡ Favorito en cualquier video, canción o playlist para fijarlo aquí ♥",
      hist_empty_favs_q: "No encontré favoritos con esa búsqueda en tu libreta.",
      footer_tagline: "<strong>PapelDrop</strong> · Cuaderno cuadriculado, stickers y descarga real MP3/MP4",
      footer_other: "Otros estilos:",
      tray_title: "Descargas activas",
      tray_ready: "Listo",
      tray_clear: "Limpiar",
      tray_foot: "Hasta <strong id=\"dl-tray-max-slots\">{n}</strong> a la vez · Sigue pegando o buscando sin esperar",
      extra_cover_mp3: "Incrustar portada original",
      extra_cover_mp4: "Incrustar miniatura",
      extra_ask_save: "Preguntar dónde guardar",
      extra_include_subs: "Incluir subtítulos",
      sub_mode_burn: "Siempre visibles",
      sub_mode_burn_tip: "Graba los subtítulos sobre el video para que se vean en cualquier celular, WhatsApp o reproductor",
      sub_mode_soft: "Activables",
      sub_mode_soft_tip: "Incrusta una pista de subtítulos dentro del MP4 que puedes prender o apagar (súper rápido)",
      bg_auto: "Auto",
      bg_sky: "Cielo",
      bg_desk: "Mesa",
      bg_clouds: "Nubes",
      bg_wallpaper: "Garabatos",
      quick_favs_recents: "Tus favoritos y recientes:",
      quick_recents: "Recientes:",
      quick_see_all: "Ver todos ({n}) ♥",
      time_now: "Justo ahora",
      time_min: "Hace {n} min",
      time_hr: "Hace {n} h",
      time_yesterday: "Ayer",
      time_days: "Hace {n} días",
      vibe_default: "Mix Musical",
      vibe_triste: "Melancólica",
      vibe_alegre: "Alegre",
      vibe_epica: "Épica / EDM",
      vibe_phonk: "Rock / Phonk",
      vibe_anime: "Anime",
      vibe_romantica: "Romántica",
      vibe_chill: "Chill / Lo-Fi",
      lang_toast: "Idioma cambiado a Español 🇪🇸",
      cloud_btn_label: "Cuenta",
      cloud_title: "☁️ Mi Cuenta en la Nube",
      cloud_sub_off: "Guarda tus ♥ Favoritos, Libreta, Stickers, Pendientes y Tema entre tus dispositivos",
      cloud_sub_on: "Sincronización en tiempo real activa entre tus dispositivos",
      cloud_live_pill: "● Conectado",
      cloud_google_btn: "Entrar con Google",
      cloud_email_ph: "tu@correo.com",
      cloud_pass_ph: "Contraseña (mín. 6 caracteres)",
      cloud_login_btn: "Entrar",
      cloud_signup_btn: "Crear cuenta",
      cloud_sync_now: "↻ Sincronizar ahora",
      cloud_signout: "Cerrar sesión",
      pwa_install_btn: "Instalar App",
      offline_banner_text: "📡 Sin conexión · Modo offline activo (puedes ver tu libreta, favoritos y notas)",
      offline_banner_btn: "💿 Mi Libreta",
      offline_queue_title: "📌 Pendientes para cuando vuelva la señal",
      offline_queue_clear: "Limpiar",
      offline_saved_toast: "📡 Sin señal · Guardado en Pendientes para cuando vuelva el internet",
      offline_back_online: "📶 ¡Volvió la conexión!",
      offline_back_pending: "📶 ¡Volvió la conexión! Tienes enlaces pendientes listos arriba",
      info_btn_label: "Info",
      info_btn_tip: "Info · Acerca de PapelDrop y su creador",
      info_title: "ℹ️ Info · Acerca de PapelDrop",
      info_sub: "Todo sobre el cuaderno multimedia y su único creador",
      info_about_title: "✂️ ¿Qué es PapelDrop?",
      info_about_desc: "PapelDrop es un descargador multimedia de audio y video. Convierte y guarda enlaces de YouTube, Spotify, TikTok, Instagram, SoundCloud y más en MP3 de hasta 320 kbps o MP4 hasta 4K, con recortador exacto por segundos, playlists completas en ZIP, portadas HD, subtítulos, stickers arrastrables y libreta sincronizada en la nube — sin anuncios ni programas pesados.",
      info_feat_1: "🎧 MP3 320 kbps",
      info_feat_2: "🎬 MP4 hasta 4K",
      info_feat_3: "📼 Playlists ZIP ×3",
      info_feat_4: "✂️ Recorte exacto",
      info_feat_5: "💬 Portadas HD & SRT",
      info_feat_6: "🔒 Privado · Sin anuncios",
      info_creator_badge: "★ Único creador",
      info_creator_role: "Único creador, diseñador y desarrollador de todo PapelDrop (Web y App).",
      info_creator_quote: "“Hecho desde cero con estilo de cuaderno, buena música y cero complicaciones ✂️🎧”",
      info_footer_btn: "ℹ️ Info · Huafesh",
    },
    en: {
      page_title: "PapelDrop ★ MP3 & MP4 Downloader",
      paper_escolar: "Notebook",
      paper_tumblr: "Tumblr Night",
      paper_kawaii: "Pink Diary",
      paper_bloc: "Retro Pad",
      sound_on: "Sound",
      sound_off: "Muted",
      stickers_btn: "Stickers",
      draw_title: "✏️ Pencil Case",
      draw_hint: "Draw or highlight on the notebook · Press <code>Esc</code> to exit",
      pen_bic_blue: "Blue Bic",
      pen_bic_red: "Red Bic",
      pen_hl_yellow: "Highlighter",
      pen_hl_pink: "Pink",
      pen_eraser: "Eraser",
      draw_clear: "Clear strokes",
      draw_done: "✓ Done",
      sticker_title: "★ Sticker Album ★",
      sticker_sub: "Click any glossy emoji to stick it onto your notebook and drag it anywhere! :D",
      rain_btn: "✨ Emoji Rain",
      clear_stickers: "Clear extra",
      bubble_title: "🫧 Music Bubbles",
      preview_hint: "▶ Watch preview",
      bubble_wave: "🫧 Launch wave",
      bubble_on: "✓ Active",
      bubble_off: "⏸ Paused",
      mood_default: "🎵 Mix",
      mood_triste: "😢 Sad",
      mood_alegre: "😄 Happy",
      mood_epica: "⚡ Epic / NCS",
      mood_phonk: "🎸 Phonk / Rock",
      mood_anime: "🌸 Anime",
      mood_romantica: "💖 Romantic",
      mood_chill: "🌙 Chill / Lo-Fi",
      holiday_title: "🗓️ Holidays & Doodle Icon",
      holiday_mode_regional: "🌎 Regional (Auto)",
      holiday_mode_global: "✨ Global Doodle",
      holiday_reset: "↺ Today (Auto)",
      drop_title: "Drop your link right here!",
      drop_sub: "We'll analyze it right on your notebook ✂️",
      date_label: "Date:",
      subject_label: "Subject:",
      subject_val: "Music & Videos ♥",
      free_badge: "★ FREE ★",
      downloads_label: "DOWNLOADS:",
      hero_ribbon: "100% Real · 320kbps MP3, 4K MP4 & ZIP Playlists",
      hero_h1_p1: "Grab your",
      hero_h1_and: "&",
      hero_h1_p2: "by pasting a link in your",
      hero_h1_nb: "notebook",
      hero_sub: "Paste any link from YouTube, Spotify, TikTok, Instagram, or SoundCloud — or search by song name — trim your favorite part with scissors and download it instantly.",
      bic_note: "paste a link or search a song below :D!",
      tab_mp3: "MP3 · Audio",
      tab_mp4: "MP4 · HD Video",
      tab_batch: "Mixtape / Playlist",
      url_placeholder: "Paste a link (YouTube, Spotify, TikTok, SoundCloud...) or search a song...",
      paste_btn: "Paste",
      analyze_btn: "Analyze Link!",
      analyzing_btn: "Analyzing...",
      searching_btn: "Searching...",
      search_close: "✕ Close",
      empty_title: "Your notebook is ready to clip",
      empty_sub: "Paste any link above (or press <code>Ctrl+V</code>) or type a song name to search. Your Polaroid with <strong>real qualities</strong> will appear right here.",
      fav_add: "♡ Favorite",
      fav_saved: "♥ Saved",
      hd_cover: "⬇ HD Cover",
      source_link: "Source ↗",
      linked_pl_msg: "📂 This link belongs to a full playlist",
      linked_pl_btn: "Load playlist →",
      filename_label: "✏️ Filename to save in your folder:",
      quality_mp3: "★ MP3 audio quality:",
      quality_mp4: "★ Real video resolutions detected (MP4):",
      trim_label: "✂️ Trim clip <small>(ruler or exact time)</small>",
      trim_full: "↺ Full",
      stamp_start: "⏱ Set start here",
      stamp_end: "⏱ Set end here",
      size_label: "Approx. size & time",
      dl_mp3: "Download MP3!",
      dl_mp4: "Download MP4!",
      dl_clip_mp3: "Download MP3 Clip!",
      dl_clip_mp4: "Download MP4 Clip!",
      cancel_btn: "Cancel",
      save_btn: "Save",
      save_zip_btn: "Save ZIP",
      open_btn: "Open",
      load_btn: "Load",
      stamp_done: "DOWNLOADED! ★",
      stamp_mixtape: "MIXTAPE READY! ★",
      batch_title: "Your Mixtape · Playlists & Batch List",
      batch_desc: "Download an entire YouTube or Spotify playlist as a ZIP (×3 parallel) or paste multiple links one per line.",
      batch_sub_pl: "Playlist URL (ZIP)",
      batch_sub_manual: "Manual list",
      pl_placeholder: "Paste a YouTube or Spotify playlist link...",
      pl_load_btn: "Load Playlist",
      pl_loading_btn: "Loading...",
      pl_embed_thumb: "Embed cover in every file",
      pl_ask_save: "Save as...",
      pl_all: "All",
      pl_none: "None",
      pl_filter_ph: "Filter tracks...",
      pl_dl_btn: "Download Playlist!",
      manual_label: "Paste multiple links (one per line):",
      manual_run_btn: "Download Full Mixtape!",
      plat_kicker: "Tap a platform to paste your link ♥",
      plat_more_note: "+ over 1,750 supported sites (Vimeo, Reddit, Twitch, Kick, Bandcamp...) ✂️",
      how_title_p1: "Easy as",
      how_title_hl: "3 sticky notes",
      how_sub: "No heavy apps or endless popups. Straight to your folder.",
      step1_t: "1. Copy & paste the link",
      step1_p: "Paste any link above, type a song name to search, or hit <code>Ctrl+V</code> on the notebook.",
      step2_t: "2. Pick MP3 or MP4",
      step2_p: "Choose real video resolution or up to 320 kbps MP3, trim with the school ruler, and edit the title.",
      step3_t: "3. Download & enjoy!",
      step3_p: "Download up to 3 at once (or full playlists in ZIP), watch the stamp land, and find it in your notebook.",
      hist_title: "Your Download Notebook",
      hist_sub: "Every MP3, MP4, and ZIP you download gets logged here like a mixtape CD tracklist.",
      hist_all: "All",
      hist_favs: "♥ Favorites",
      hist_search_track: "Search track...",
      hist_search_fav: "Search favorite...",
      hist_clear: "Tear sheet",
      hist_clear_favs: "Clear favorites",
      hist_empty: "Your sheet is still blank... download your first track above to break it in! :D",
      hist_empty_filter: "No items match that filter in your notebook.",
      hist_empty_favs: "No saved favorites yet... click ♡ Favorite on any video, track, or playlist to pin it here ♥",
      hist_empty_favs_q: "No favorites match that search.",
      footer_tagline: "<strong>PapelDrop</strong> · Grid notebook, stickers & real MP3/MP4 downloader",
      footer_other: "Other themes:",
      tray_title: "Active Downloads",
      tray_ready: "Ready",
      tray_clear: "Clear",
      tray_foot: "Up to <strong id=\"dl-tray-max-slots\">{n}</strong> at once · Keep pasting or searching without waiting",
      extra_cover_mp3: "Embed original cover art",
      extra_cover_mp4: "Embed thumbnail",
      extra_ask_save: "Ask where to save",
      extra_include_subs: "Include subtitles",
      sub_mode_burn: "Always visible",
      sub_mode_burn_tip: "Burns subtitles onto the video so they show up on any phone, WhatsApp, or player",
      sub_mode_soft: "Toggleable",
      sub_mode_soft_tip: "Embeds a toggleable subtitle track inside the MP4 (instant, no re-encoding)",
      bg_auto: "Auto",
      bg_sky: "Sky",
      bg_desk: "Desk",
      bg_clouds: "Clouds",
      bg_wallpaper: "Doodles",
      quick_favs_recents: "Your favorites & recents:",
      quick_recents: "Recent:",
      quick_see_all: "See all ({n}) ♥",
      time_now: "Just now",
      time_min: "{n} min ago",
      time_hr: "{n}h ago",
      time_yesterday: "Yesterday",
      time_days: "{n}d ago",
      vibe_default: "Music Mix",
      vibe_triste: "Melancholic",
      vibe_alegre: "Upbeat",
      vibe_epica: "Epic / EDM",
      vibe_phonk: "Rock / Phonk",
      vibe_anime: "Anime",
      vibe_romantica: "Romantic",
      vibe_chill: "Chill / Lo-Fi",
      lang_toast: "Language switched to English 🇺🇸",
      cloud_btn_label: "Account",
      cloud_title: "☁️ My Cloud Account",
      cloud_sub_off: "Sync your ♥ Favorites, Notebook, Stickers, Pending & Theme across your devices",
      cloud_sub_on: "Real-time sync active across your devices",
      cloud_live_pill: "● Connected",
      cloud_google_btn: "Sign in with Google",
      cloud_email_ph: "you@email.com",
      cloud_pass_ph: "Password (min. 6 chars)",
      cloud_login_btn: "Sign in",
      cloud_signup_btn: "Sign up",
      cloud_sync_now: "↻ Sync now",
      cloud_signout: "Sign out",
      pwa_install_btn: "Install App",
      offline_banner_text: "📡 Offline mode · You can still browse your notebook, favorites & doodles",
      offline_banner_btn: "💿 My Notebook",
      offline_queue_title: "📌 Saved for when you're back online",
      offline_queue_clear: "Clear",
      offline_saved_toast: "📡 Offline · Saved to Pending for when your connection returns",
      offline_back_online: "📶 Back online!",
      offline_back_pending: "📶 Back online! Your pending links are ready above",
      info_btn_label: "Info",
      info_btn_tip: "Info · About PapelDrop & its creator",
      info_title: "ℹ️ Info · About PapelDrop",
      info_sub: "Everything about the multimedia notebook and its sole creator",
      info_about_title: "✂️ What is PapelDrop?",
      info_about_desc: "PapelDrop is a multimedia audio & video downloader. Save links from YouTube, Spotify, TikTok, Instagram, SoundCloud and more as MP3 up to 320 kbps or MP4 up to 4K, featuring an exact clip trimmer, full ZIP playlists, HD covers, subtitles, draggable stickers, and a cloud-synced notebook — ad-free and bloat-free.",
      info_feat_1: "🎧 320 kbps MP3",
      info_feat_2: "🎬 Up to 4K MP4",
      info_feat_3: "📼 ZIP Playlists ×3",
      info_feat_4: "✂️ Exact trim",
      info_feat_5: "💬 HD Covers & SRT",
      info_feat_6: "🔒 Private · Ad-free",
      info_creator_badge: "★ Sole Creator",
      info_creator_role: "Sole creator, designer, and developer of all of PapelDrop (Web & App).",
      info_creator_quote: "“Built from scratch with notebook vibes, great music, and zero bloat ✂️🎧”",
      info_footer_btn: "ℹ️ Info · Huafesh",
    },
  };

  function detectInitialLang() {
    try {
      const saved = window.localStorage.getItem("papeldrop_lang");
      if (saved === "es" || saved === "en") return saved;
    } catch (_) {}
    const nav = ((navigator.languages && navigator.languages[0]) || navigator.language || "es").toLowerCase();
    return nav.startsWith("en") ? "en" : "es";
  }

  let currentLang = detectInitialLang();

  function t(key, vars = null) {
    const pack = DICT[currentLang] || DICT.es;
    let str = pack[key] !== undefined ? pack[key] : (DICT.es[key] !== undefined ? DICT.es[key] : key);
    if (vars && typeof str === "string") {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
      }
    }
    return str;
  }

  function applyDomTranslations(lang) {
    currentLang = lang === "en" ? "en" : "es";
    document.documentElement.lang = currentLang;
    document.title = t("page_title");
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((node) => {
      node.innerHTML = t(node.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((node) => {
      node.setAttribute("title", t(node.dataset.i18nTitle));
    });
  }

  window.PapelDropI18n = {
    DICT,
    detectInitialLang,
    getLang: () => currentLang,
    setLang: (lang) => {
      const clean = lang === "en" ? "en" : "es";
      currentLang = clean;
      try { window.localStorage.setItem("papeldrop_lang", clean); } catch (_) {}
      applyDomTranslations(clean);
      return clean;
    },
    t,
    applyDomTranslations,
  };
})();
