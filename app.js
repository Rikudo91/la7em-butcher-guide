// La7em — Interactive Controller for Android Phone & iPad (39 Cuts: Lebanese · French · Italian · English)

(function () {
  const IMAGE_MAP = {
    cut_filet: './images/cut_filet.jpg',
    cut_entrecote: './images/cut_entrecote.jpg',
    cut_faux_filet: './images/cut_faux_filet.jpg',
    cut_castaletta: './images/cut_castaletta.jpg',
    cut_ras_asfour: './images/cut_ras_asfour.jpg',
    cut_shaaf: './images/cut_shaaf.jpg',
    cut_habra: './images/cut_habra.jpg',
    cut_biftek: './images/cut_biftek.jpg',
    cut_rosto: './images/cut_rosto.jpg',
    cut_mawzat: './images/cut_mawzat.jpg',
    cut_kitef: './images/cut_kitef.jpg',
    cut_raqabeh: './images/cut_raqabeh.jpg',
    cut_mafroumeh: './images/cut_mafroumeh.jpg',
    cut_brisket: './images/cut_brisket.jpg',
    cut_bavette: './images/cut_bavette.jpg',
    cut_oxtail: './images/cut_oxtail.jpg',
    cut_tbone: './images/cut_tbone.jpg',
    cut_rumsteak: './images/cut_rumsteak.svg',
    cut_picanha: './images/cut_picanha.jpg',
    cut_onglet: './images/cut_onglet.jpg',
    cut_joues: './images/cut_joues.jpg',
    cut_basses_cotes: './images/cut_basses_cotes.jpg',
    cut_marrow: './images/cut_marrow.jpg',
    cut_lamb_gigot: './images/cut_lamb_gigot.jpg',
    cut_lamb_rack: './images/cut_lamb_rack.jpg',
    cut_lamb_souris: './images/cut_lamb_souris.svg',
    cut_lamb_shoulder: './images/cut_lamb_shoulder.jpg',
    cut_lamb_neck: './images/cut_lamb_neck.jpg',
    cut_lamb_breast: './images/cut_lamb_breast.jpg',
    cut_lamb_saddle: './images/cut_lamb_saddle.jpg',
    cut_awarma: './images/cut_awarma.svg',
    cut_liyyeh: './images/cut_liyyeh.jpg',
    cut_sawda: './images/cut_sawda.jpg',
    cut_lisan: './images/cut_lisan.jpg',
    cut_nakhaat: './images/cut_nakhaat.jpg',
    cut_qulub: './images/cut_qulub.jpg',
    cut_kalawi: './images/cut_kalawi.jpg',
    cut_maqadem: './images/cut_maqadem.jpg',
    cut_kersheh: './images/cut_kersheh.jpg'
  };

  function getImageSrc(key) {
    if (window.__LA7EM_IMAGES__ && window.__LA7EM_IMAGES__[key]) {
      return window.__LA7EM_IMAGES__[key];
    }
    return IMAGE_MAP[key] || '';
  }

  const UI = {
    ar: {
      appTitle: 'لحّام · La7em',
      appSub: 'الدليل اللبناني · الفرنسي · الإيطالي · الإنكليزي',
      searchPlaceholder: 'ابحث: هبرة، سودة، قورما، ossobuco، fiorentina، jarret...',
      mapTitles: {
        beef: 'خريطة العجل والبقر التفاعلية',
        lamb: 'خريطة تقطيع الخروف التفاعلية',
        offal: 'خريطة السودة والأحشاء اللبنانية'
      },
      mapHints: {
        beef: 'اضغط على أي جزء من العجل (بما فيه الخدود والذيل) لتصفية القطع',
        lamb: 'اضغط على أي جزء من الخروف لتصفية قطع الغنم',
        offal: 'اضغط على السودة، اللسانات، النخاعات، القلوب، الكلاوي، الكرشة، أو المقادم'
      },
      allZones: {
        beef: 'كل العجل',
        lamb: 'كل الخروف',
        offal: 'كل الأحشاء'
      },
      animalBadge: {
        beef: '🐄 بقر/عجل',
        lamb: '🐑 خروف',
        offal: '🫀 أحشاء'
      },
      cutsCount: (n) => `${n} قطعة`,
      fromSheet: 'من ملفك',
      addedCut: 'إضافة',
      tabCow: 'الخريطة',
      tabCuts: 'كل القطع',
      tabDishes: 'حسب الطبخة',
      desktopCutsTab: 'الخريطة والقطع',
      desktopDishesTab: 'اختر حسب الطبخة (لبناني وإيطالي)',
      dishHint: 'اختر طبخة لبنانية أو إيطالية لتظهر لك القطع الأنسب عند الجزار:',
      back: 'رجوع',
      butcherPhotoTag: 'هكذا تبدو عند اللحام',
      illustratedTag: 'رسم توضيحي للجزار',
      butcherLookLabel: 'كيف تتعرف عليها في واجهة اللحام:',
      lebaneseLabel: 'الاسم اللبناني 🇱🇧',
      frenchLabel: 'بالفرنسية 🇫🇷',
      italianLabel: 'بالإيطالية 🇮🇹',
      englishLabel: 'بالإنجليزية 🇬🇧',
      locationTitle: {
        beef: 'موقع القطعة على العجل',
        lamb: 'موقع القطعة على الخروف',
        offal: 'الموقع التشريحي'
      },
      butcherCardTitleFr: 'كيف تطلبها من الجزار الفرنسي 🇫🇷',
      butcherCardTitleIt: 'كيف تطلبها من الجزار الإيطالي 🇮🇹',
      weightLabel: 'الكمية:',
      showButcherBtnFr: 'اعرض للجزار الفرنسي 🇫🇷',
      showButcherBtnIt: 'اعرض للجزار الإيطالي 🇮🇹',
      copyBtnFr: 'نسخ بالفرنسية',
      copyBtnIt: 'نسخ بالإيطالية',
      copiedBtn: 'تم النسخ ✓',
      tenderness: 'الطراوة',
      fatLevel: 'نسبة الدهن',
      cookTime: 'مدة الطبخ',
      dishesTitle: 'أطباق لبنانية وإيطالية تُحضر بها',
      dishFilterAll: 'الكل',
      dishFilterLeb: '🇱🇧 لبناني',
      dishFilterIt: '🇮🇹 إيطالي',
      lebaneseBadge: 'لبناني',
      italianBadge: 'إيطالي',
      tipsTitle: 'نصيحة اللحّام والمطبخ',
      lambPrefix: 'بديل لحم الخروف: ',
      modalClose: 'إغلاق ✕',
      modalTitleFr: 'بطاقة للجزار الفرنسي · Pour le boucher 🇫🇷',
      modalTitleIt: 'بطاقة للجزار الإيطالي · Per il macellaio 🇮🇹',
      emptyTitle: 'لم نجد قطعة مطابقة لبحثك',
      emptyBtn: 'عرض كل القطع',
      dishesCount: (n) => `${n} أطباق`,
      searchingAll: 'البحث يشمل البقر والخروف والأحشاء معاً',
      alsoCalled: 'ويُسمّى أيضاً:',
      recipe: 'الوصفة',
      serves: (n) => `تكفي ${n}`,
      ingredients: 'المكوّنات',
      steps: 'الطريقة',
      rawTitle: 'تنبيه: لحم نيء',
      rawText: 'اللحم والكبد النيئان قد يحملان بكتيريا وطفيليات. الطازج والمفروم في نفس اليوم أقل خطراً، لكنه ليس آمناً تماماً. لا تقدّمه نيئاً للحوامل، والأطفال الصغار، وكبار السن، ومن لديهم مناعة ضعيفة. لهؤلاء اطبخ اللحم المفروم والكبد جيداً (71°C في الوسط).'
    },
    en: {
      appTitle: 'La7em · لحّام',
      appSub: 'Lebanese · French · Italian · English Butcher Guide',
      searchPlaceholder: 'Search 39 cuts: Habra, Sawda, Ossobuco, Fiorentina, Jarret...',
      mapTitles: {
        beef: 'Interactive Cow & Veal Map',
        lamb: 'Interactive Lamb Cuts Map',
        offal: 'Lebanese Offal & Mezze Map'
      },
      mapHints: {
        beef: 'Tap any zone on the cow (including cheeks & oxtail) to filter cuts',
        lamb: 'Tap any zone on the lamb to filter traditional cuts',
        offal: 'Tap Sawda (liver), tongue, brains, heart, kidneys, tripe, or trotters'
      },
      allZones: {
        beef: 'Whole Cow',
        lamb: 'Whole Lamb',
        offal: 'All Offal'
      },
      animalBadge: {
        beef: '🐄 Beef',
        lamb: '🐑 Lamb',
        offal: '🫀 Offal'
      },
      cutsCount: (n) => `${n} cuts`,
      fromSheet: 'From Sheet',
      addedCut: 'Extra',
      tabCow: 'Map',
      tabCuts: 'All Cuts',
      tabDishes: 'By Dish',
      desktopCutsTab: 'Anatomy Map & Cuts',
      desktopDishesTab: 'Find by Dish (Lebanese & Italian)',
      dishHint: 'Pick a Lebanese or Italian dish to see the exact cuts to order:',
      back: 'Back',
      butcherPhotoTag: 'How it looks at the butcher',
      illustratedTag: 'Butcher visual guide',
      butcherLookLabel: 'What to look for in the butcher display:',
      lebaneseLabel: 'Lebanese Name 🇱🇧',
      frenchLabel: 'French Butcher 🇫🇷',
      italianLabel: 'Italian Macelleria 🇮🇹',
      englishLabel: 'English Name 🇬🇧',
      locationTitle: {
        beef: 'Location on the Cow',
        lamb: 'Location on the Lamb',
        offal: 'Anatomical Location'
      },
      butcherCardTitleFr: 'Show / Say to the French Butcher 🇫🇷',
      butcherCardTitleIt: 'Show / Say to the Italian Butcher 🇮🇹',
      weightLabel: 'Weight:',
      showButcherBtnFr: 'Full Screen — French 🇫🇷',
      showButcherBtnIt: 'Full Screen — Italian 🇮🇹',
      copyBtnFr: 'Copy French',
      copyBtnIt: 'Copy Italian',
      copiedBtn: 'Copied ✓',
      tenderness: 'Tenderness',
      fatLevel: 'Fat / Marbling',
      cookTime: 'Cook Time',
      dishesTitle: 'Lebanese & Italian Dishes to Cook',
      dishFilterAll: 'All',
      dishFilterLeb: '🇱🇧 Lebanese',
      dishFilterIt: '🇮🇹 Italian',
      lebaneseBadge: 'Lebanese',
      italianBadge: 'Italian',
      tipsTitle: 'Butcher & Kitchen Tip',
      lambPrefix: 'Lamb version: ',
      modalClose: 'Close ✕',
      modalTitleFr: 'Show to Butcher · Pour le boucher 🇫🇷',
      modalTitleIt: 'Show to Butcher · Per il macellaio 🇮🇹',
      emptyTitle: 'No meat cuts match your search',
      emptyBtn: 'Show all cuts',
      dishesCount: (n) => `${n} dishes`,
      searchingAll: 'Searching across Beef, Lamb & Offal',
      alsoCalled: 'Also called:',
      recipe: 'Recipe',
      serves: (n) => `serves ${n}`,
      ingredients: 'Ingredients',
      steps: 'Method',
      rawTitle: 'Caution: raw meat',
      rawText: 'Raw meat and liver can carry bacteria and parasites. Buying fresh and grinding the same day lowers the risk but does not remove it. Do not serve it raw to pregnant women, young children, older people or anyone with a weak immune system. For them, cook ground meat and liver through (71°C in the centre).'
    }
  };

  const state = {
    lang: 'ar',
    animal: 'beef',       // 'beef' | 'lamb' | 'offal'
    butcherLang: 'fr',    // 'fr' | 'it'
    dishOrigin: 'all',    // 'all' | 'lebanese' | 'italian'
    mobileTab: 'cow',     // 'cow' | 'cuts' | 'dishes'
    desktopMode: 'cuts',  // 'cuts' | 'dishes'
    search: '',
    method: 'all',
    selectedZone: null,
    selectedDishGroup: null,
    selectedCutId: MEAT_CUTS[0].id,
    detailOpenMobile: false,
    weight: '500 g',
    modalOpen: false
  };

  const WEIGHTS = ['250 g', '500 g', '750 g', '1 kg', '1.5 kg'];
  const $ = (id) => document.getElementById(id);

  function t() {
    return UI[state.lang];
  }

  // --- Saved settings -------------------------------------------------------
  const SETTINGS_KEY = 'la7em-settings';

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
      if (UI[saved.lang]) state.lang = saved.lang;
      if (saved.butcherLang === 'fr' || saved.butcherLang === 'it') state.butcherLang = saved.butcherLang;
      if (WEIGHTS.includes(saved.weight)) state.weight = saved.weight;
    } catch (e) { /* storage unavailable: keep defaults */ }
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({
        lang: state.lang, butcherLang: state.butcherLang, weight: state.weight
      }));
    } catch (e) { /* storage unavailable */ }
  }

  // --- Search ---------------------------------------------------------------
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .replace(/œ/g, 'oe')
      .replace(/æ/g, 'ae')
      .normalize('NFD')
      .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[’‘ʼ`´]/g, "'")
      // "t-bone" is found by both "t bone" and "tbone"; same for "d'agneau"
      .replace(/[a-z0-9]+(?:['-][a-z0-9]+)+/g, (w) => `${w.replace(/['-]/g, ' ')} ${w.replace(/['-]/g, '')}`)
      .replace(/[^a-z0-9\u0621-\u064a]+/g, ' ')
      .trim();
  }

  const NORMALIZED_GROUPS = SPELLING_GROUPS.map((g) => g.map(normalizeText));
  const FRANCO_DIGITS = { 2: '', 3: '', 5: 'kh', 7: 'h', 8: 'gh', 9: 'q' };

  // All spellings that should count as a match for one typed word.
  function wordVariants(word) {
    const variants = new Set([word]);
    if (/[a-z]/.test(word) && /[235789]/.test(word)) {
      variants.add(word.replace(/[235789]/g, (d) => FRANCO_DIGITS[d]));
    }
    NORMALIZED_GROUPS.forEach((group) => {
      if (group.some((g) => g === word || (word.length >= 4 && g.startsWith(word)))) {
        group.forEach((g) => variants.add(g));
      }
    });
    return [...variants].filter(Boolean);
  }

  function hasWord(paddedText, word) {
    // Very short words only match the start of a word, otherwise "de" matches everything.
    return paddedText.includes(word.length <= 2 ? ` ${word}` : word);
  }

  const SEARCH_INDEX = new Map(MEAT_CUTS.map((cut) => {
    const other = LEBANESE_NAMES[cut.id] || { ar: [], latin: [] };
    const names = normalizeText([
      cut.lebaneseAr, cut.lebanesePhonetic, ...other.ar, ...other.latin,
      cut.frenchName, cut.frenchOrderShort, cut.italianName, cut.italianOrderShort, cut.englishName
    ].join(' | '));
    const rest = normalizeText([
      cut.cowRegionAr, cut.cowRegionFr, cut.cowRegionIt, cut.cowRegionEn,
      cut.descriptionAr, cut.descriptionEn,
      ...cut.dishes.map((d) => `${d.nameAr} ${d.nameEn}`)
    ].join(' | '));
    return [cut.id, { names: ` ${names} `, all: ` ${names} ${rest} ` }];
  }));

  // 0 = no match; higher = better (exact phrase in a name beats scattered words).
  function searchScore(cut, query) {
    const { names, all } = SEARCH_INDEX.get(cut.id);
    const words = query.split(' ').map(wordVariants);
    if (!words.every((vs) => vs.some((v) => hasWord(all, v)))) return 0;
    if (names.includes(` ${query}`)) return 4;
    if (words.every((vs) => vs.some((v) => hasWord(names, v)))) return 3;
    if (hasWord(all, query)) return 2;
    return 1;
  }

  // --- Active filters: a filter only counts while its control is on screen ----
  function isWide() { return window.innerWidth >= 900; }
  function isSearching() { return normalizeText(state.search).length > 0; }

  function activeZone() {
    const mapVisible = isWide() ? state.desktopMode === 'cuts' : state.mobileTab === 'cow';
    return mapVisible && !isSearching() ? state.selectedZone : null;
  }

  function activeMethod() {
    const visible = isWide() ? state.desktopMode === 'cuts' : state.mobileTab === 'cuts';
    return visible ? state.method : 'all';
  }

  function activeDishGroup() {
    const visible = isWide() ? state.desktopMode === 'dishes' : state.mobileTab === 'dishes';
    return visible ? state.selectedDishGroup : null;
  }

  function isCrossAnimalMode() {
    return isSearching() || activeDishGroup() !== null;
  }

  function getFilteredCuts() {
    const q = normalizeText(state.search);
    const crossAnimal = isCrossAnimalMode();
    const zone = activeZone();
    const method = activeMethod();
    const group = POPULAR_DISHES.find((d) => d.id === activeDishGroup());

    const cuts = MEAT_CUTS.filter((cut) =>
      (crossAnimal || cut.animal === state.animal) &&
      (!zone || cut.cowZones.includes(zone)) &&
      (!group || group.cutIds.includes(cut.id)) &&
      (method === 'all' || cut.methods.includes(method))
    );
    if (!q) return cuts;

    return cuts
      .map((cut) => ({ cut, score: searchScore(cut, q) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.cut);
  }

  function renderRecipe(d) {
    const r = RECIPES[d.nameEn];
    if (!r) return '';
    const strings = t();
    const ar = state.lang === 'ar';
    const list = (items) => items.map((i) => `<li>${i}</li>`).join('');
    return `
      <details class="recipe">
        <summary>📖 ${strings.recipe} · ${ar ? r.timeAr : r.timeEn} · ${strings.serves(r.serves)}</summary>
        <h4>${strings.ingredients}</h4>
        <ul>${list(ar ? r.ingAr : r.ingEn)}</ul>
        <h4>${strings.steps}</h4>
        <ol>${list(ar ? r.stepsAr : r.stepsEn)}</ol>
      </details>`;
  }

  function renderDots(count) {
    let html = '<span class="dots" aria-label="' + count + '/5">';
    for (let i = 1; i <= 5; i++) {
      html += `<span class="dot ${i <= count ? 'is-filled' : ''}"></span>`;
    }
    html += '</span>';
    return html;
  }

  function buildOrderCopyText(cut) {
    if (state.butcherLang === 'it') {
      return `${cut.italianOrderPhrase}\n\nQuantità desiderata: ${state.weight}`;
    }
    return `${cut.frenchOrderPhrase}\n\nQuantité souhaitée : ${state.weight}`;
  }

  function renderAll() {
    const strings = t();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

    $('brand-title').textContent = strings.appTitle;
    $('brand-sub').textContent = strings.appSub;
    $('btn-lang-ar').classList.toggle('is-active', state.lang === 'ar');
    $('btn-lang-en').classList.toggle('is-active', state.lang === 'en');

    const searchEl = $('search-input');
    searchEl.placeholder = strings.searchPlaceholder;
    if (searchEl.value !== state.search) searchEl.value = state.search;
    $('search-clear').classList.toggle('is-visible', state.search.length > 0);

    // 3-Way Animal Switcher
    const animalSwitcher = $('animal-switcher');
    animalSwitcher.innerHTML = ANIMAL_CATEGORIES.map((cat) => {
      const count = MEAT_CUTS.filter((c) => c.animal === cat.id).length;
      const active = state.animal === cat.id && !isCrossAnimalMode();
      return `
        <button type="button" class="animal-btn ${active ? 'is-active' : ''}" data-animal="${cat.id}">
          <span class="animal-icon">${cat.icon}</span>
          <span class="animal-name">${state.lang === 'ar' ? cat.ar : cat.en}</span>
          <span class="animal-count">${count}</span>
        </button>
      `;
    }).join('');

    animalSwitcher.querySelectorAll('.animal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextAnimal = btn.dataset.animal;
        state.animal = nextAnimal;
        state.selectedZone = null;
        state.selectedDishGroup = null;
        state.search = '';
        state.method = 'all';
        const firstOfAnimal = MEAT_CUTS.find((c) => c.animal === nextAnimal);
        if (firstOfAnimal) state.selectedCutId = firstOfAnimal.id;
        if (window.innerWidth >= 900) state.desktopMode = 'cuts';
        else if (state.mobileTab === 'dishes') state.mobileTab = 'cow';
        renderAll();
      });
    });

    $('desktop-tab-cuts').textContent = strings.desktopCutsTab;
    $('desktop-tab-dishes').textContent = strings.desktopDishesTab;
    $('desktop-tab-cuts').classList.toggle('is-active', state.desktopMode === 'cuts');
    $('desktop-tab-dishes').classList.toggle('is-active', state.desktopMode === 'dishes');

    $('mob-lbl-cow').textContent = strings.tabCow;
    $('mob-lbl-cuts').textContent = strings.tabCuts;
    $('mob-lbl-dishes').textContent = strings.tabDishes;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === state.mobileTab);
    });

    const isDesktop = window.innerWidth >= 900;
    const cowCard = $('cow-section');
    const filtersEl = $('filter-strip');
    const dishesSection = $('dishes-finder-section');
    const cutsSection = $('cuts-list-section');

    if (isDesktop) {
      cowCard.style.display = state.desktopMode === 'cuts' && !state.search.trim() ? '' : 'none';
      filtersEl.style.display = state.desktopMode === 'cuts' ? '' : 'none';
      dishesSection.style.display = state.desktopMode === 'dishes' ? '' : 'none';
      cutsSection.style.display = '';
    } else {
      cowCard.style.display = state.mobileTab === 'cow' && !state.search.trim() ? '' : 'none';
      filtersEl.style.display = state.mobileTab === 'cuts' ? '' : 'none';
      dishesSection.style.display = state.mobileTab === 'dishes' ? '' : 'none';
      cutsSection.style.display = '';
    }

    const activeCut = MEAT_CUTS.find((c) => c.id === state.selectedCutId) || MEAT_CUTS[0];
    const highlightZones = state.selectedZone
      ? [state.selectedZone]
      : (isDesktop && activeCut.animal === state.animal ? activeCut.cowZones : []);

    $('cow-card-title').textContent = strings.mapTitles[state.animal];
    $('cow-hint').textContent = strings.mapHints[state.animal];
    const zonePillWrap = $('cow-zone-pill-wrap');
    if (state.selectedZone && ALL_ZONES[state.selectedZone]) {
      const z = ALL_ZONES[state.selectedZone];
      const zLabel = state.lang === 'ar' ? `${z.ar} · ${z.fr} · ${z.it}` : `${z.en} · ${z.fr} · ${z.it}`;
      zonePillWrap.innerHTML = `<span class="cow-zone-pill">${zLabel}<button class="cow-reset-btn" id="clear-zone-btn" aria-label="Clear">×</button></span>`;
      $('clear-zone-btn').addEventListener('click', () => {
        state.selectedZone = null;
        renderAll();
      });
    } else {
      zonePillWrap.innerHTML = `<span class="cow-zone-pill cow-zone-pill--idle">${strings.allZones[state.animal]}</span>`;
    }

    $('cow-svg-host').innerHTML = renderAnimalSvg({
      animal: state.animal,
      activeZones: highlightZones,
      selectedZone: state.selectedZone,
      interactive: true,
      lang: state.lang,
      compact: false
    });

    $('cow-svg-host').querySelectorAll('.cow-zone').forEach((el) => {
      const selectZone = () => {
        const zid = el.dataset.zone;
        state.selectedZone = state.selectedZone === zid ? null : zid;
        state.selectedDishGroup = null;
        renderAll();
      };
      el.addEventListener('click', selectZone);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectZone();
        }
      });
    });

    filtersEl.innerHTML = COOKING_METHODS.map((m) => `
      <button type="button" class="filter-pill ${state.method === m.id ? 'is-active' : ''}" data-method="${m.id}">
        <span>${m.icon}</span>
        <span>${state.lang === 'ar' ? m.ar : m.en}</span>
      </button>
    `).join('');

    filtersEl.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.method = btn.dataset.method;
        renderAll();
      });
    });

    // Dish Finder Grid
    $('dish-finder-hint').textContent = strings.dishHint;
    $('dishes-finder-grid').innerHTML = POPULAR_DISHES.map((d) => {
      const active = state.selectedDishGroup === d.id;
      const matchingNames = d.cutIds
        .map((id) => MEAT_CUTS.find((c) => c.id === id))
        .filter(Boolean)
        .map((c) => (state.lang === 'ar' ? c.lebaneseAr.split('(')[0].trim() : c.lebanesePhonetic))
        .slice(0, 3)
        .join(' · ');
      return `
        <button type="button" class="dish-finder-card ${active ? 'is-active' : ''}" data-dish-group="${d.id}">
          <span class="dish-finder-icon">${d.icon}</span>
          <span class="dish-finder-title">${state.lang === 'ar' ? d.ar : d.en}</span>
          <span class="dish-finder-sub">${matchingNames}</span>
        </button>
      `;
    }).join('');

    $('dishes-finder-grid').querySelectorAll('.dish-finder-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.dishGroup;
        state.selectedDishGroup = state.selectedDishGroup === id ? null : id;
        state.selectedZone = null;
        renderAll();
      });
    });

    const filtered = getFilteredCuts();
    const cross = isCrossAnimalMode();
    $('cuts-count').textContent = cross
      ? `${strings.cutsCount(filtered.length)} · ${strings.searchingAll}`
      : strings.cutsCount(filtered.length);

    const gridEl = $('cuts-grid');
    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div style="font-weight:800;margin-bottom:8px;">${strings.emptyTitle}</div>
          <button type="button" class="filter-pill is-active" id="reset-all-filters">${strings.emptyBtn}</button>
        </div>
      `;
      $('reset-all-filters').addEventListener('click', () => {
        state.search = '';
        state.method = 'all';
        state.selectedZone = null;
        state.selectedDishGroup = null;
        renderAll();
      });
    } else {
      gridEl.innerHTML = filtered.map((cut) => {
        const isSel = cut.id === state.selectedCutId;
        let badge = '';
        if (cross) {
          badge = `<span class="cut-card-badge cut-card-badge--animal">${strings.animalBadge[cut.animal]}</span>`;
        } else if (cut.fromSheet) {
          badge = `<span class="cut-card-badge">${strings.fromSheet}</span>`;
        } else {
          badge = `<span class="cut-card-badge cut-card-badge--new">+ ${strings.addedCut}</span>`;
        }
        return `
          <button type="button" class="cut-card ${isSel ? 'is-selected' : ''}" data-cut-id="${cut.id}">
            <div class="cut-card-media">
              <img src="${getImageSrc(cut.imageKey)}" alt="${cut.lebaneseAr} — ${cut.frenchName}" loading="lazy" />
              ${badge}
            </div>
            <div class="cut-card-body">
              <div class="cut-card-leb">${cut.lebaneseAr}</div>
              <div class="cut-card-phonetic">${cut.lebanesePhonetic}</div>
              <div class="cut-card-fr">🇫🇷 ${cut.frenchOrderShort}</div>
              <div class="cut-card-it">🇮🇹 ${cut.italianOrderShort}</div>
              <div class="cut-card-footer">
                <span>${state.lang === 'ar' ? cut.cowRegionAr.split('(')[0].trim() : cut.cowRegionEn.split('(')[0].trim()}</span>
                <span>${strings.dishesCount(cut.dishes.length)}</span>
              </div>
            </div>
          </button>
        `;
      }).join('');

      gridEl.querySelectorAll('.cut-card').forEach((card) => {
        card.addEventListener('click', () => {
          state.selectedCutId = card.dataset.cutId;
          state.dishOrigin = 'all';
          if (window.innerWidth < 900) {
            state.detailOpenMobile = true;
          }
          renderAll();
          if (window.innerWidth < 900) {
            $('detail-pane').scrollTop = 0;
          }
        });
      });
    }

    renderDetailPane(activeCut);
    renderButcherModal(activeCut);
  }

  function renderPhotoCredit(cut) {
    const c = PHOTO_CREDITS[cut.id];
    if (!c) return '';
    // Inside the APK a link would replace the app in its own WebView, so show plain text there.
    const link = (url, label) => (window.AndroidBridge
      ? `${label} (${url.replace(/^https?:\/\//, '')})`
      : `<a href="${url}" target="_blank" rel="noopener">${label}</a>`);
    return `<div class="photo-credit" dir="ltr">Photo: ${c.by} · ${c.licenseUrl ? link(c.licenseUrl, c.license) : c.license} · ${link(c.page, 'Wikimedia Commons')} · cropped/resized</div>`;
  }

  function renderOtherNames(cut) {
    const other = LEBANESE_NAMES[cut.id];
    if (!other) return '';
    return `
      <div class="other-names">
        <strong>${t().alsoCalled}</strong>
        <bdi>${other.ar.join('، ')}</bdi> · <bdi dir="ltr">${other.latin.join(', ')}</bdi>
      </div>`;
  }

  function renderDetailPane(cut) {
    const strings = t();
    const pane = $('detail-pane');
    pane.classList.toggle('is-open', state.detailOpenMobile);
    $('detail-back-lbl').textContent = strings.back;
    $('detail-mobile-title').textContent = state.lang === 'ar' ? cut.lebaneseAr : `${cut.lebanesePhonetic} · ${cut.lebaneseAr}`;

    const isIllustrated = IMAGE_MAP[cut.imageKey] && IMAGE_MAP[cut.imageKey].endsWith('.svg');
    const isItOrder = state.butcherLang === 'it';
    const orderPhrase = isItOrder ? cut.italianOrderPhrase : cut.frenchOrderPhrase;
    const orderCardTitle = isItOrder ? strings.butcherCardTitleIt : strings.butcherCardTitleFr;
    const showBtnLabel = isItOrder ? strings.showButcherBtnIt : strings.showButcherBtnFr;
    const copyBtnLabel = isItOrder ? strings.copyBtnIt : strings.copyBtnFr;

    const visibleDishes = cut.dishes.filter((d) => {
      if (state.dishOrigin === 'lebanese') return d.lebanese;
      if (state.dishOrigin === 'italian') return d.italian;
      return true;
    });

    $('detail-content').innerHTML = `
      <!-- 1. QUAD-LINGUAL IDENTITY (Lebanese · French · Italian · English) -->
      <section class="trilingual-card">
        <div class="leb-hero-row">
          <div>
            <div class="leb-kicker">🇱🇧 ${strings.lebaneseLabel} · ${strings.animalBadge[cut.animal]}</div>
            <h2 class="leb-title">${cut.lebaneseAr}</h2>
            <div class="leb-phonetic">${cut.lebanesePhonetic}</div>
          </div>
          <span class="dish-tag ${cut.fromSheet ? '' : 'dish-tag--leb'}">
            ${cut.fromSheet ? strings.fromSheet : '+ ' + strings.addedCut}
          </span>
        </div>

        <p style="margin:0;font-size:14px;opacity:0.88;">
          ${state.lang === 'ar' ? cut.descriptionAr : cut.descriptionEn}
        </p>

        <div class="lang-rows">
          <div class="lang-row">
            <span class="lang-flag">${strings.frenchLabel}</span>
            <span class="lang-val lang-val--fr" dir="ltr">${cut.frenchName}</span>
          </div>
          <div class="lang-row">
            <span class="lang-flag">${strings.italianLabel}</span>
            <span class="lang-val lang-val--it" dir="ltr">${cut.italianName}</span>
          </div>
          <div class="lang-row">
            <span class="lang-flag">${strings.englishLabel}</span>
            <span class="lang-val" dir="ltr">${cut.englishName}</span>
          </div>
        </div>

        ${renderOtherNames(cut)}

        <div class="leb-note">
          <strong>🇱🇧 </strong>${state.lang === 'ar' ? cut.lebaneseNoteAr : cut.lebaneseNoteEn}
        </div>
      </section>

      ${cut.methods.includes('raw') ? `
      <section class="raw-warning" role="note">
        <div class="raw-warning-title">⚠️ ${strings.rawTitle}</div>
        <p>${strings.rawText}</p>
      </section>` : ''}

      <!-- 2. HOW IT LOOKS AT THE BUTCHER -->
      <section class="butcher-photo-card">
        <div class="butcher-photo-frame">
          <img src="${getImageSrc(cut.imageKey)}" alt="${cut.lebaneseAr} at the butcher counter" />
          <div class="photo-caption-bar">
            <span class="photo-tag">${isIllustrated ? strings.illustratedTag : strings.butcherPhotoTag}</span>
          </div>
        </div>
        ${renderPhotoCredit(cut)}
        <div class="butcher-look-box">
          <div class="butcher-look-label">👀 ${strings.butcherLookLabel}</div>
          <p class="butcher-look-text">${state.lang === 'ar' ? cut.butcherLookAr : cut.butcherLookEn}</p>
        </div>
      </section>

      <!-- 3. ANATOMICAL LOCATION -->
      <section class="location-card">
        <h3 class="card-section-title">${strings.animalBadge[cut.animal].split(' ')[0]} ${strings.locationTitle[cut.animal]}</h3>
        <div class="location-grid">
          <div>
            ${renderAnimalSvg({ animal: cut.animal, activeZones: cut.cowZones, interactive: false, lang: state.lang, compact: true })}
          </div>
          <div class="location-meta">
            <div class="location-region-ar">${cut.cowRegionAr}</div>
            <div class="location-region-fr" dir="ltr">🇫🇷 ${cut.cowRegionFr}</div>
            <div class="location-region-it" dir="ltr">🇮🇹 ${cut.cowRegionIt}</div>
            <div class="location-region-en" dir="ltr">🇬🇧 ${cut.cowRegionEn}</div>
          </div>
        </div>
      </section>

      <!-- 4. SHOW TO THE BUTCHER CARD (FRENCH 🇫🇷 / ITALIAN 🇮🇹 TOGGLE) -->
      <section class="butcher-order-card ${isItOrder ? 'butcher-order-card--it' : ''}">
        <div class="butcher-order-head">
          <span class="butcher-order-title">🗣️ ${orderCardTitle}</span>
          <div class="butcher-lang-switch" role="group" aria-label="Butcher counter language">
            <button type="button" class="butcher-lang-btn ${!isItOrder ? 'is-active' : ''}" data-blang="fr">🇫🇷 Français</button>
            <button type="button" class="butcher-lang-btn ${isItOrder ? 'is-active' : ''}" data-blang="it">🇮🇹 Italiano</button>
          </div>
        </div>
        <p class="butcher-quote">« ${orderPhrase} »</p>
        <div class="weight-row">
          <span class="weight-label">${strings.weightLabel}</span>
          ${WEIGHTS.map((w) => `
            <button type="button" class="weight-chip ${state.weight === w ? 'is-active' : ''}" data-weight="${w}">${w}</button>
          `).join('')}
        </div>
        <div class="butcher-actions">
          <button type="button" class="btn-show-butcher" id="open-butcher-modal">📱 ${showBtnLabel}</button>
          <button type="button" class="btn-copy-fr" id="copy-fr-btn">📋 ${copyBtnLabel}</button>
        </div>
      </section>

      <!-- 5. QUICK METRICS -->
      <section class="metrics-row">
        <div class="metric-box">
          <div class="metric-label">${strings.tenderness}</div>
          <div class="metric-val">${renderDots(cut.tenderness)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">${strings.fatLevel}</div>
          <div class="metric-val">${renderDots(cut.fatLevel)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">${strings.cookTime}</div>
          <div class="metric-val">${state.lang === 'ar' ? cut.cookTimeAr : cut.cookTimeEn}</div>
        </div>
      </section>

      <!-- 6. WHAT TO COOK WITH IT (LEBANESE + ITALIAN + CLASSIC) -->
      <section class="dishes-card">
        <div class="dishes-head-row">
          <h3 class="card-section-title" style="margin:0;">🍽️ ${strings.dishesTitle} (${visibleDishes.length})</h3>
          <div class="dish-origin-pills" role="group" aria-label="Filter dishes by cuisine">
            <button type="button" class="dish-origin-pill ${state.dishOrigin === 'all' ? 'is-active' : ''}" data-origin="all">${strings.dishFilterAll}</button>
            <button type="button" class="dish-origin-pill ${state.dishOrigin === 'lebanese' ? 'is-active' : ''}" data-origin="lebanese">${strings.dishFilterLeb}</button>
            <button type="button" class="dish-origin-pill ${state.dishOrigin === 'italian' ? 'is-active' : ''}" data-origin="italian">${strings.dishFilterIt}</button>
          </div>
        </div>
        <div class="dish-list">
          ${visibleDishes.map((d) => `
            <div class="dish-item">
              <div class="dish-item-main">
                <span class="dish-name-ar">${state.lang === 'ar' ? d.nameAr : d.nameEn}</span>
                <span class="dish-name-en">${state.lang === 'ar' ? d.nameEn : d.nameAr}</span>
              </div>
              <div class="dish-badges">
                ${d.lebanese ? `<span class="dish-tag dish-tag--leb">${strings.lebaneseBadge}</span>` : ''}
                ${d.italian ? `<span class="dish-tag dish-tag--it">🇮🇹 ${strings.italianBadge}</span>` : ''}
                ${!d.italian ? `<span class="dish-tag">${state.lang === 'ar' ? d.tagAr : d.tagEn}</span>` : ''}
              </div>
              ${renderRecipe(d)}
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 7. BUTCHER & KITCHEN TIPS -->
      <section class="tips-card">
        <div class="tips-title">💡 ${strings.tipsTitle}</div>
        <p class="tips-text">${state.lang === 'ar' ? cut.tipsAr : cut.tipsEn}</p>
        ${cut.lambNoteAr ? `
          <div class="lamb-note">🐑 ${strings.lambPrefix}${state.lang === 'ar' ? cut.lambNoteAr : cut.lambNoteEn}</div>
        ` : ''}
      </section>
    `;

    $('detail-content').querySelectorAll('.butcher-lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.butcherLang = btn.dataset.blang;
        saveSettings();
        renderDetailPane(cut);
        renderButcherModal(cut);
      });
    });

    $('detail-content').querySelectorAll('.dish-origin-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.dishOrigin = btn.dataset.origin;
        renderDetailPane(cut);
      });
    });

    $('detail-content').querySelectorAll('.weight-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.weight = chip.dataset.weight;
        saveSettings();
        renderDetailPane(cut);
        renderButcherModal(cut);
      });
    });

    $('open-butcher-modal').addEventListener('click', () => {
      state.modalOpen = true;
      renderButcherModal(cut);
    });

    $('copy-fr-btn').addEventListener('click', () => {
      const text = buildOrderCopyText(cut);
      if (window.AndroidBridge && typeof window.AndroidBridge.copyText === 'function') {
        window.AndroidBridge.copyText(text);
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      const btn = $('copy-fr-btn');
      btn.textContent = strings.copiedBtn;
      setTimeout(() => { btn.textContent = `📋 ${copyBtnLabel}`; }, 1800);
    });
  }

  function renderButcherModal(cut) {
    const strings = t();
    const modal = $('butcher-modal');
    modal.classList.toggle('is-open', state.modalOpen);
    const isIt = state.butcherLang === 'it';
    $('modal-title-lbl').textContent = isIt ? strings.modalTitleIt : strings.modalTitleFr;
    $('close-butcher-modal').textContent = strings.modalClose;
    $('modal-photo').src = getImageSrc(cut.imageKey);
    $('modal-cut-name').textContent = `${isIt ? cut.italianOrderShort : cut.frenchOrderShort} — ${state.weight}`;
    $('modal-phrase').textContent = `« ${isIt ? cut.italianOrderPhrase : cut.frenchOrderPhrase} »`;
    $('modal-sub').textContent = isIt
      ? `Quantità: ${state.weight} · Taglio: ${cut.cowRegionIt} · ${cut.lebaneseAr} / ${cut.englishName}`
      : `Quantité : ${state.weight} · Région : ${cut.cowRegionFr} · ${cut.lebaneseAr} / ${cut.englishName}`;
  }

  function init() {
    loadSettings();
    $('btn-lang-ar').addEventListener('click', () => { state.lang = 'ar'; saveSettings(); renderAll(); });
    $('btn-lang-en').addEventListener('click', () => { state.lang = 'en'; saveSettings(); renderAll(); });

    $('search-input').addEventListener('input', (e) => {
      state.search = e.target.value;
      if (state.search.trim().length > 0 && window.innerWidth < 900 && state.mobileTab === 'dishes') {
        state.mobileTab = 'cuts';
        state.selectedDishGroup = null;
      }
      renderAll();
    });

    $('search-clear').addEventListener('click', () => {
      state.search = '';
      renderAll();
      $('search-input').focus();
    });

    $('desktop-tab-cuts').addEventListener('click', () => {
      state.desktopMode = 'cuts';
      state.selectedDishGroup = null;
      renderAll();
    });
    $('desktop-tab-dishes').addEventListener('click', () => {
      state.desktopMode = 'dishes';
      state.selectedZone = null;
      renderAll();
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mobileTab = btn.dataset.tab;
        state.detailOpenMobile = false;
        if (state.mobileTab !== 'dishes') state.selectedDishGroup = null;
        if (state.mobileTab !== 'cow') state.selectedZone = null;
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    $('detail-back-btn').addEventListener('click', () => {
      state.detailOpenMobile = false;
      renderAll();
    });

    $('close-butcher-modal').addEventListener('click', () => {
      state.modalOpen = false;
      renderAll();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.modalOpen) {
          state.modalOpen = false;
          renderAll();
        } else if (state.detailOpenMobile) {
          state.detailOpenMobile = false;
          renderAll();
        }
      }
    });

    // Native Android Back button/gesture handler
    window.__la7emHandleBack = function () {
      if (state.modalOpen) {
        state.modalOpen = false;
        renderAll();
        return 'handled';
      }
      if (state.detailOpenMobile) {
        state.detailOpenMobile = false;
        renderAll();
        return 'handled';
      }
      if (state.search.length > 0 || activeZone() || activeDishGroup() || activeMethod() !== 'all') {
        state.search = '';
        state.method = 'all';
        state.selectedZone = null;
        state.selectedDishGroup = null;
        renderAll();
        return 'handled';
      }
      return 'exit';
    };

    window.addEventListener('resize', () => { renderAll(); });

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
