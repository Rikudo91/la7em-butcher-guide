// Interactive French-Lebanese Butcher Anatomy Diagrams
// Supports: Cow (Beef/Veal), Lamb (Agneau), and Lebanese Offal & Mezze anatomical maps.

function renderAnimalSvg({
  animal = 'beef',
  activeZones = [],
  selectedZone = null,
  interactive = true,
  lang = 'ar',
  compact = false
} = {}) {
  if (animal === 'lamb') {
    return renderLambSvg({ activeZones, selectedZone, interactive, lang, compact });
  }
  if (animal === 'offal') {
    return renderOffalSvg({ activeZones, selectedZone, interactive, lang, compact });
  }
  return renderCowSvg({ activeZones, selectedZone, interactive, lang, compact });
}

function renderCowSvg({
  activeZones = [],
  selectedZone = null,
  interactive = true,
  lang = 'ar',
  compact = false
} = {}) {
  const isActive = (id) => activeZones.includes(id) || selectedZone === id;
  const cls = (id) => `cow-zone${isActive(id) ? ' is-active' : ''}${interactive ? ' is-interactive' : ''}`;
  const label = (id) => {
    if (compact) return '';
    const z = ALL_ZONES[id];
    if (!z) return '';
    return lang === 'ar' ? z.shortAr : z.shortEn;
  };
  const aria = (id) => {
    const z = ALL_ZONES[id];
    return z ? `${z.ar} — ${z.fr} (${z.en})` : id;
  };

  return `
  <svg class="cow-diagram ${compact ? 'cow-diagram--compact' : ''}" viewBox="0 0 640 340" role="img" aria-label="${lang === 'ar' ? 'خريطة تقطيع العجل التفاعلية' : 'Interactive Cow Beef Cuts Diagram'}">
    <defs>
      <filter id="cowGlow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#8C1D1D" flood-opacity="0.38"/>
      </filter>
    </defs>

    <ellipse cx="340" cy="316" rx="220" ry="9" fill="currentColor" opacity="0.06"/>

    <g class="cow-base-parts">
      <path d="M460,224 L450,295 C449,304 456,310 465,310 L476,310 C481,310 483,305 481,297 L488,236 Z" class="cow-far-leg"/>
      <path d="M226,232 L218,296 C217,304 224,310 232,310 L243,310 C248,310 250,305 248,297 L254,238 Z" class="cow-far-leg"/>
      <path d="M108,76 C118,64 134,64 138,72 C130,82 118,86 108,82 Z" class="cow-ear"/>
      <path d="M180,294 L177,310 L204,310 L202,294 Z" class="cow-hoof"/>
      <path d="M486,294 L484,310 L514,310 L510,294 Z" class="cow-hoof"/>
    </g>

    <g class="cow-zones-group">
      <!-- HEAD / CHEEK (خدود / Joues) -->
      <path data-zone="head" class="${cls('head')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('head')}"
        d="M138,76 C122,68 106,66 94,72 C84,60 72,56 64,62 C70,68 74,76 76,82 C62,88 50,104 40,126 C34,140 32,154 40,164 C48,174 68,174 84,166 C98,158 112,152 126,154 L138,112 Z"/>

      <!-- NECK -->
      <path data-zone="neck" class="${cls('neck')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('neck')}"
        d="M134,76 C158,64 186,58 214,62 L202,158 C176,162 150,162 124,154 C128,128 134,102 134,76 Z"/>

      <!-- SHOULDER -->
      <path data-zone="shoulder" class="${cls('shoulder')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('shoulder')}"
        d="M214,62 C240,58 268,62 290,66 L284,180 C252,184 220,184 192,180 L202,158 Z"/>

      <!-- BRISKET -->
      <path data-zone="brisket" class="${cls('brisket')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('brisket')}"
        d="M150,160 C172,162 192,160 202,158 L192,180 C222,184 252,184 284,180 L282,226 C244,230 206,226 178,216 C158,208 144,188 150,160 Z"/>

      <!-- FORE SHANK -->
      <path data-zone="shank_front" class="${cls('shank_front')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('shank_front')}"
        d="M178,216 C194,222 214,226 232,228 L216,256 L204,296 L180,296 L176,244 Z"/>

      <!-- RIB & RIBEYE -->
      <path data-zone="rib" class="${cls('rib')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('rib')}"
        d="M290,66 C324,66 354,66 378,66 L376,170 C344,174 314,178 284,180 Z"/>

      <!-- SHORT LOIN -->
      <path data-zone="short_loin" class="${cls('short_loin')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('short_loin')}"
        d="M378,66 C406,65 432,65 454,68 L452,124 C426,124 400,126 377,128 Z"/>

      <!-- TENDERLOIN -->
      <path data-zone="tenderloin" class="${cls('tenderloin')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('tenderloin')}"
        d="M377,128 C402,126 428,124 452,124 L452,162 C428,166 402,168 376,170 Z"/>

      <!-- FLANK & PLATE -->
      <path data-zone="flank" class="${cls('flank')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('flank')}"
        d="M284,180 C338,176 398,168 452,162 L456,222 C406,232 340,234 282,226 Z"/>

      <!-- RUMP / SIRLOIN -->
      <path data-zone="rump" class="${cls('rump')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('rump')}"
        d="M454,68 C488,70 522,82 544,104 L518,144 C494,148 472,154 452,162 L452,124 Z"/>

      <!-- ROUND / HIND LEG -->
      <path data-zone="round" class="${cls('round')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('round')}"
        d="M452,162 C474,154 496,148 518,144 L544,104 C562,124 568,158 556,192 C548,214 534,230 520,240 L456,222 Z"/>

      <!-- HIND SHANK -->
      <path data-zone="shank_hind" class="${cls('shank_hind')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('shank_hind')}"
        d="M466,225 L520,240 L510,296 L486,296 L474,254 Z"/>

      <!-- OXTAIL -->
      <path data-zone="tail" class="${cls('tail')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('tail')}"
        d="M544,104 C568,108 584,128 590,164 C594,188 592,210 584,224 C576,226 570,218 572,204 C576,182 574,154 562,134 C558,124 552,118 542,116 Z"/>
    </g>

    <circle cx="80" cy="106" r="3" class="cow-eye" pointer-events="none"/>

    ${compact ? '' : `
    <g class="cow-labels" pointer-events="none">
      <text x="86" y="138" class="cow-lbl cow-lbl--xs ${isActive('head') ? 'is-active' : ''}">${label('head')}</text>
      <text x="168" y="118" class="cow-lbl ${isActive('neck') ? 'is-active' : ''}">${label('neck')}</text>
      <text x="242" y="126" class="cow-lbl ${isActive('shoulder') ? 'is-active' : ''}">${label('shoulder')}</text>
      <text x="220" y="206" class="cow-lbl cow-lbl--sm ${isActive('brisket') ? 'is-active' : ''}">${label('brisket')}</text>
      <text x="332" y="122" class="cow-lbl ${isActive('rib') ? 'is-active' : ''}">${label('rib')}</text>
      <text x="415" y="100" class="cow-lbl cow-lbl--sm ${isActive('short_loin') ? 'is-active' : ''}">${label('short_loin')}</text>
      <text x="415" y="151" class="cow-lbl cow-lbl--xs ${isActive('tenderloin') ? 'is-active' : ''}">${label('tenderloin')}</text>
      <text x="366" y="204" class="cow-lbl cow-lbl--sm ${isActive('flank') ? 'is-active' : ''}">${label('flank')}</text>
      <text x="494" y="114" class="cow-lbl cow-lbl--sm ${isActive('rump') ? 'is-active' : ''}">${label('rump')}</text>
      <text x="512" y="186" class="cow-lbl ${isActive('round') ? 'is-active' : ''}">${label('round')}</text>
      <text x="198" y="264" class="cow-lbl cow-lbl--xs ${isActive('shank_front') ? 'is-active' : ''}">${label('shank_front')}</text>
      <text x="496" y="266" class="cow-lbl cow-lbl--xs ${isActive('shank_hind') ? 'is-active' : ''}">${label('shank_hind')}</text>
      <text x="598" y="176" class="cow-lbl cow-lbl--xs ${isActive('tail') ? 'is-active' : ''}">${label('tail')}</text>
    </g>
    `}
  </svg>`;
}

function renderLambSvg({
  activeZones = [],
  selectedZone = null,
  interactive = true,
  lang = 'ar',
  compact = false
} = {}) {
  const isActive = (id) => activeZones.includes(id) || selectedZone === id;
  const cls = (id) => `cow-zone${isActive(id) ? ' is-active' : ''}${interactive ? ' is-interactive' : ''}`;
  const label = (id) => {
    if (compact) return '';
    const z = ALL_ZONES[id];
    if (!z) return '';
    return lang === 'ar' ? z.shortAr : z.shortEn;
  };
  const aria = (id) => {
    const z = ALL_ZONES[id];
    return z ? `${z.ar} — ${z.fr} (${z.en})` : id;
  };

  // Classic Lamb / Sheep side-profile diagram facing left (viewBox 640 x 340)
  return `
  <svg class="cow-diagram ${compact ? 'cow-diagram--compact' : ''}" viewBox="0 0 640 340" role="img" aria-label="${lang === 'ar' ? 'خريطة تقطيع الخروف التفاعلية' : 'Interactive Lamb Cuts Diagram'}">
    <defs>
      <filter id="lambGlow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#8C1D1D" flood-opacity="0.38"/>
      </filter>
    </defs>

    <ellipse cx="342" cy="316" rx="195" ry="9" fill="currentColor" opacity="0.06"/>

    <g class="cow-base-parts">
      <!-- Far legs -->
      <path d="M242,232 L236,294 C236,304 242,308 250,308 L260,308 L264,238 Z" class="cow-far-leg"/>
      <path d="M446,232 L438,294 C438,304 444,308 452,308 L462,308 L470,238 Z" class="cow-far-leg"/>
      <!-- Lamb Head (gentler sloped profile + drooping ear) -->
      <path d="M168,78 C152,66 130,68 112,78 C92,90 76,108 72,126 C70,138 78,148 92,148 C110,148 128,140 148,140 L176,112 Z" class="cow-head"/>
      <path d="M144,82 C156,74 174,82 178,94 C170,104 156,104 146,96 Z" class="cow-ear"/>
      <circle cx="114" cy="104" r="3" class="cow-eye"/>
      <!-- Lower hooves -->
      <path d="M202,294 L200,308 L222,308 L220,294 Z" class="cow-hoof"/>
      <path d="M472,294 L470,308 L494,308 L492,294 Z" class="cow-hoof"/>
    </g>

    <g class="cow-zones-group">
      <!-- 1. LAMB NECK (الرقبة / Collier d'agneau) -->
      <path data-zone="lamb_neck" class="${cls('lamb_neck')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('lamb_neck')}"
        d="M168,78 C192,72 214,76 232,84 L220,164 C192,166 168,158 148,140 C154,118 162,98 168,78 Z"/>

      <!-- 2. LAMB SHOULDER (الكتف / Épaule d'agneau) -->
      <path data-zone="lamb_shoulder" class="${cls('lamb_shoulder')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('lamb_shoulder')}"
        d="M232,84 C260,82 288,84 310,86 L306,184 C272,186 242,184 214,178 L220,164 Z"/>

      <!-- 3. LAMB RACK / CHOPS (كستليتة وريّش / Carré & Côtelettes) -->
      <path data-zone="lamb_rack" class="${cls('lamb_rack')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('lamb_rack')}"
        d="M310,86 C344,86 374,86 398,88 L394,178 C364,180 334,182 306,184 Z"/>

      <!-- 4. LAMB SADDLE / LOIN (الظهر والفتيلة / Selle & Filet) -->
      <path data-zone="lamb_saddle" class="${cls('lamb_saddle')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('lamb_saddle')}"
        d="M398,88 C426,88 450,90 468,94 L462,174 C438,176 416,178 394,178 Z"/>

      <!-- 5. LAMB BREAST / RIBS (الصدر والضلع المحشي / Poitrine d'agneau) -->
      <path data-zone="lamb_breast" class="${cls('lamb_breast')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('lamb_breast')}"
        d="M188,162 C202,164 212,164 220,164 L214,178 C294,188 386,182 462,174 L460,224 C382,236 276,236 200,220 C184,212 178,188 188,162 Z"/>

      <!-- 6. LAMB LEG / GIGOT (الفخذ / Gigot d'agneau) -->
      <path data-zone="lamb_leg" class="${cls('lamb_leg')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('lamb_leg')}"
        d="M468,94 C504,98 532,118 536,154 C540,188 524,220 502,236 L460,224 L462,174 Z"/>

      <!-- 7. LAMB SHANK / SOURIS (الموزات / Souris d'agneau — Front & Hind) -->
      <path data-zone="lamb_shank" class="${cls('lamb_shank')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('lamb_shank')}"
        d="M198,220 C214,224 230,226 244,228 L228,256 L220,294 L202,294 L196,248 Z M464,225 L502,236 L492,294 L472,294 L464,254 Z"/>

      <!-- 8. LAMB TAIL / LIYYEH (الليّة / Queue grasse) -->
      <path data-zone="lamb_tail" class="${cls('lamb_tail')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('lamb_tail')}"
        d="M532,126 C554,126 572,146 570,174 C568,196 552,210 536,204 C534,186 538,162 532,126 Z"/>
    </g>

    ${compact ? '' : `
    <g class="cow-labels" pointer-events="none">
      <text x="192" y="124" class="cow-lbl cow-lbl--sm ${isActive('lamb_neck') ? 'is-active' : ''}">${label('lamb_neck')}</text>
      <text x="264" y="136" class="cow-lbl ${isActive('lamb_shoulder') ? 'is-active' : ''}">${label('lamb_shoulder')}</text>
      <text x="352" y="136" class="cow-lbl ${isActive('lamb_rack') ? 'is-active' : ''}">${label('lamb_rack')}</text>
      <text x="430" y="136" class="cow-lbl cow-lbl--sm ${isActive('lamb_saddle') ? 'is-active' : ''}">${label('lamb_saddle')}</text>
      <text x="336" y="208" class="cow-lbl cow-lbl--sm ${isActive('lamb_breast') ? 'is-active' : ''}">${label('lamb_breast')}</text>
      <text x="498" y="168" class="cow-lbl ${isActive('lamb_leg') ? 'is-active' : ''}">${label('lamb_leg')}</text>
      <text x="480" y="264" class="cow-lbl cow-lbl--xs ${isActive('lamb_shank') ? 'is-active' : ''}">${label('lamb_shank')}</text>
      <text x="556" y="168" class="cow-lbl cow-lbl--xs ${isActive('lamb_tail') ? 'is-active' : ''}">${label('lamb_tail')}</text>
    </g>
    `}
  </svg>`;
}

function renderOffalSvg({
  activeZones = [],
  selectedZone = null,
  interactive = true,
  lang = 'ar',
  compact = false
} = {}) {
  const isActive = (id) => activeZones.includes(id) || selectedZone === id;
  const cls = (id) => `cow-zone offal-zone${isActive(id) ? ' is-active' : ''}${interactive ? ' is-interactive' : ''}`;
  const label = (id) => {
    if (compact) return '';
    const z = ALL_ZONES[id];
    if (!z) return '';
    return lang === 'ar' ? z.shortAr : z.shortEn;
  };
  const aria = (id) => {
    const z = ALL_ZONES[id];
    return z ? `${z.ar} — ${z.fr} (${z.en})` : id;
  };

  return `
  <svg class="cow-diagram ${compact ? 'cow-diagram--compact' : ''}" viewBox="0 0 640 340" role="img" aria-label="${lang === 'ar' ? 'خريطة السودة والأحشاء اللبنانية' : 'Interactive Lebanese Offal & Mezze Map'}">
    <ellipse cx="340" cy="316" rx="220" ry="9" fill="currentColor" opacity="0.06"/>

    <!-- Soft anatomical outline silhouette -->
    <path class="offal-silhouette"
      d="M138,76 C122,68 106,66 94,72 C84,60 72,56 64,62 C70,68 74,76 76,82 C62,88 50,104 40,126 C34,140 32,154 40,164 C48,174 68,174 84,166 C98,158 112,152 126,154 C142,162 152,196 176,218 L178,308 L206,308 L216,232 C282,238 398,236 466,226 L484,308 L514,308 L522,240 C556,214 568,162 552,112 C526,76 474,66 378,66 C284,66 196,56 138,76 Z"/>

    <g class="cow-zones-group">
      <!-- 1. BRAIN / NAKHAAT -->
      <ellipse data-zone="offal_brain" class="${cls('offal_brain')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('offal_brain')}"
        cx="94" cy="96" rx="26" ry="18"/>

      <!-- 2. TONGUE / LISAN -->
      <path data-zone="offal_tongue" class="${cls('offal_tongue')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('offal_tongue')}"
        d="M44,144 C56,134 86,128 110,136 C114,146 104,160 80,164 C58,166 42,158 44,144 Z"/>

      <!-- 3. HEART / QULUB -->
      <path data-zone="offal_heart" class="${cls('offal_heart')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('offal_heart')}"
        d="M214,142 C214,116 266,116 266,142 C266,172 248,196 240,204 C232,196 214,172 214,142 Z"/>

      <!-- 4. LIVER / SAWDA -->
      <path data-zone="offal_liver" class="${cls('offal_liver')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('offal_liver')}"
        d="M284,114 C312,98 370,104 388,128 C398,148 378,176 336,176 C296,176 270,148 284,114 Z"/>

      <!-- 5. KIDNEYS / KALAWI -->
      <path data-zone="offal_kidneys" class="${cls('offal_kidneys')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('offal_kidneys')}"
        d="M412,102 C438,94 476,104 478,128 C480,152 448,164 422,156 C400,148 394,112 412,102 Z"/>

      <!-- 6. TRIPE / KERSHEH & FAWAREGH -->
      <path data-zone="offal_tripe" class="${cls('offal_tripe')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('offal_tripe')}"
        d="M286,184 C326,178 398,174 446,178 C462,198 448,224 398,228 C338,232 284,224 276,204 C272,194 276,186 286,184 Z"/>

      <!-- 7. TROTTERS / MAQADEM -->
      <path data-zone="offal_trotters" class="${cls('offal_trotters')}" ${interactive ? 'tabindex="0" role="button"' : ''} aria-label="${aria('offal_trotters')}"
        d="M174,264 L212,264 L208,310 L176,310 Z M476,264 L518,264 L514,310 L482,310 Z"/>
    </g>

    ${compact ? '' : `
    <g class="cow-labels" pointer-events="none">
      <text x="94" y="97" class="cow-lbl cow-lbl--xs ${isActive('offal_brain') ? 'is-active' : ''}">${label('offal_brain')}</text>
      <text x="76" y="150" class="cow-lbl cow-lbl--xs ${isActive('offal_tongue') ? 'is-active' : ''}">${label('offal_tongue')}</text>
      <text x="240" y="156" class="cow-lbl cow-lbl--xs ${isActive('offal_heart') ? 'is-active' : ''}">${label('offal_heart')}</text>
      <text x="334" y="142" class="cow-lbl ${isActive('offal_liver') ? 'is-active' : ''}">${label('offal_liver')}</text>
      <text x="440" y="130" class="cow-lbl cow-lbl--xs ${isActive('offal_kidneys') ? 'is-active' : ''}">${label('offal_kidneys')}</text>
      <text x="366" y="205" class="cow-lbl cow-lbl--sm ${isActive('offal_tripe') ? 'is-active' : ''}">${label('offal_tripe')}</text>
      <text x="194" y="288" class="cow-lbl cow-lbl--xs ${isActive('offal_trotters') ? 'is-active' : ''}">${label('offal_trotters')}</text>
      <text x="498" y="288" class="cow-lbl cow-lbl--xs ${isActive('offal_trotters') ? 'is-active' : ''}">${label('offal_trotters')}</text>
    </g>
    `}
  </svg>`;
}
