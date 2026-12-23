// دليل اللحام اللبناني — La7em: Complete Lebanese / French / Italian / English Butcher Guide
// 39 Cuts across 3 sections: Beef & Veal (23), Lamb (9), and Lebanese Offal & Mezze (7).

const ANIMAL_CATEGORIES = [
  {
    "id": "beef",
    "ar": "بقر وعجل",
    "en": "Beef & Veal",
    "icon": "🐄"
  },
  {
    "id": "lamb",
    "ar": "خروف",
    "en": "Lamb",
    "icon": "🐑"
  },
  {
    "id": "offal",
    "ar": "سودة وأحشاء",
    "en": "Offal & Mezze",
    "icon": "🫀"
  }
];

const ALL_ZONES = {
  "head": {
    "id": "head",
    "animal": "beef",
    "shortAr": "خدود",
    "shortEn": "Cheek",
    "ar": "الرأس والخدود",
    "fr": "Joues de bœuf",
    "en": "Head & Cheeks",
    "it": "Testa e Guancia"
  },
  "neck": {
    "id": "neck",
    "animal": "beef",
    "shortAr": "الرقبة",
    "shortEn": "Neck",
    "ar": "الرقبة",
    "fr": "Collier",
    "en": "Neck",
    "it": "Collo"
  },
  "shoulder": {
    "id": "shoulder",
    "animal": "beef",
    "shortAr": "الكتف",
    "shortEn": "Chuck",
    "ar": "الكتف",
    "fr": "Épaule / Paleron / Basses-côtes",
    "en": "Shoulder (Chuck)",
    "it": "Spalla / Cappello del prete"
  },
  "brisket": {
    "id": "brisket",
    "animal": "beef",
    "shortAr": "الصدر",
    "shortEn": "Brisket",
    "ar": "الصدر (الزور)",
    "fr": "Poitrine / Tendron",
    "en": "Brisket & Chest",
    "it": "Punta di petto"
  },
  "shank_front": {
    "id": "shank_front",
    "animal": "beef",
    "shortAr": "موزة",
    "shortEn": "Shank",
    "ar": "الموزة الأمامية وعظم النخاع",
    "fr": "Jarret avant / Os à moelle",
    "en": "Fore Shank & Marrow",
    "it": "Geretto anteriore / Ossobuco"
  },
  "rib": {
    "id": "rib",
    "animal": "beef",
    "shortAr": "الأضلاع",
    "shortEn": "Rib",
    "ar": "الأضلاع والانتركوت",
    "fr": "Côtes / Entrecôte / Basses-côtes",
    "en": "Rib & Ribeye",
    "it": "Costata / Costine"
  },
  "short_loin": {
    "id": "short_loin",
    "animal": "beef",
    "shortAr": "الظهر",
    "shortEn": "Loin",
    "ar": "الظهر الأوسط (فو فيليه وتي بون)",
    "fr": "Faux-filet / Aloyau (T-Bone)",
    "en": "Short Loin (Striploin / T-Bone)",
    "it": "Lombata / Controfiletto"
  },
  "tenderloin": {
    "id": "tenderloin",
    "animal": "beef",
    "shortAr": "فيليه",
    "shortEn": "Filet",
    "ar": "باطن الظهر (الفيليه / الفتيلة)",
    "fr": "Filet de bœuf",
    "en": "Tenderloin",
    "it": "Filetto"
  },
  "flank": {
    "id": "flank",
    "animal": "beef",
    "shortAr": "البطن",
    "shortEn": "Flank",
    "ar": "البطن والسفاق (بافيت وأونغليه)",
    "fr": "Bavette / Onglet / Hampe",
    "en": "Flank, Hanger & Skirt",
    "it": "Pancia / Bavetta / Lombatello"
  },
  "rump": {
    "id": "rump",
    "animal": "beef",
    "shortAr": "الورك",
    "shortEn": "Rump",
    "ar": "الورك (رام ستيك وبيكانيا)",
    "fr": "Rumsteak / Aiguillette baronne",
    "en": "Rump / Sirloin / Picanha",
    "it": "Scamone / Codone"
  },
  "round": {
    "id": "round",
    "animal": "beef",
    "shortAr": "الفخذ",
    "shortEn": "Round",
    "ar": "الفخذ الخلفي (هبرة وروستو)",
    "fr": "Rond de gîte / Tende de tranche",
    "en": "Round / Hind Leg",
    "it": "Fesa / Girello (Magatello)"
  },
  "shank_hind": {
    "id": "shank_hind",
    "animal": "beef",
    "shortAr": "موزة",
    "shortEn": "Shank",
    "ar": "الموزة الخلفية وعظم النخاع",
    "fr": "Jarret arrière / Os à moelle",
    "en": "Hind Shank & Marrow",
    "it": "Geretto posteriore / Ossobuco"
  },
  "tail": {
    "id": "tail",
    "animal": "beef",
    "shortAr": "ذيل",
    "shortEn": "Tail",
    "ar": "الذيل (الديل)",
    "fr": "Queue de bœuf",
    "en": "Oxtail",
    "it": "Coda di bue"
  },
  "lamb_neck": {
    "id": "lamb_neck",
    "animal": "lamb",
    "shortAr": "الرقبة",
    "shortEn": "Neck",
    "ar": "رقبة الخروف",
    "fr": "Collier d’agneau",
    "en": "Lamb Neck",
    "it": "Collo d’agnello"
  },
  "lamb_shoulder": {
    "id": "lamb_shoulder",
    "animal": "lamb",
    "shortAr": "الكتف",
    "shortEn": "Shoulder",
    "ar": "كتف الخروف",
    "fr": "Épaule d’agneau",
    "en": "Lamb Shoulder",
    "it": "Spalla d’agnello"
  },
  "lamb_rack": {
    "id": "lamb_rack",
    "animal": "lamb",
    "shortAr": "كستليتة",
    "shortEn": "Rack",
    "ar": "كستليتة وريّش الغنم",
    "fr": "Carré / Côtelettes d’agneau",
    "en": "Lamb Rack & Chops",
    "it": "Carré / Costolette d’agnello"
  },
  "lamb_saddle": {
    "id": "lamb_saddle",
    "animal": "lamb",
    "shortAr": "الظهر",
    "shortEn": "Loin",
    "ar": "ظهر وفتيلة الخروف",
    "fr": "Selle / Filet d’agneau",
    "en": "Lamb Saddle & Loin",
    "it": "Sella / Lombo d’agnello"
  },
  "lamb_breast": {
    "id": "lamb_breast",
    "animal": "lamb",
    "shortAr": "الصدر",
    "shortEn": "Breast",
    "ar": "صدر وضلع الخروف المحشي",
    "fr": "Poitrine / Hauts de côtes",
    "en": "Lamb Breast & Ribs",
    "it": "Pancia / Costine d’agnello"
  },
  "lamb_leg": {
    "id": "lamb_leg",
    "animal": "lamb",
    "shortAr": "الفخذ",
    "shortEn": "Leg",
    "ar": "فخذ الخروف (هبرة وشقف)",
    "fr": "Gigot d’agneau",
    "en": "Leg of Lamb",
    "it": "Cosciotto d’agnello"
  },
  "lamb_shank": {
    "id": "lamb_shank",
    "animal": "lamb",
    "shortAr": "موزات",
    "shortEn": "Shank",
    "ar": "موزات الغنم",
    "fr": "Souris d’agneau",
    "en": "Lamb Shanks",
    "it": "Stinco d’agnello"
  },
  "lamb_tail": {
    "id": "lamb_tail",
    "animal": "lamb",
    "shortAr": "ليّة",
    "shortEn": "Fat",
    "ar": "الليّة / دهنة الخروف",
    "fr": "Gras de mouton / Queue",
    "en": "Lamb Tail Fat (Liyyeh)",
    "it": "Grasso d’agnello"
  },
  "offal_brain": {
    "id": "offal_brain",
    "animal": "offal",
    "shortAr": "نخاعات",
    "shortEn": "Brains",
    "ar": "النخاعات (المخ)",
    "fr": "Cervelle",
    "en": "Brains",
    "it": "Cervella"
  },
  "offal_tongue": {
    "id": "offal_tongue",
    "animal": "offal",
    "shortAr": "لسانات",
    "shortEn": "Tongue",
    "ar": "اللسانات",
    "fr": "Langue",
    "en": "Tongue",
    "it": "Lingua"
  },
  "offal_heart": {
    "id": "offal_heart",
    "animal": "offal",
    "shortAr": "قلوب",
    "shortEn": "Heart",
    "ar": "القلوب",
    "fr": "Cœur",
    "en": "Heart",
    "it": "Cuore"
  },
  "offal_liver": {
    "id": "offal_liver",
    "animal": "offal",
    "shortAr": "سودة",
    "shortEn": "Liver",
    "ar": "السودة (الكبدة)",
    "fr": "Foie",
    "en": "Liver (Sawda)",
    "it": "Fegato"
  },
  "offal_kidneys": {
    "id": "offal_kidneys",
    "animal": "offal",
    "shortAr": "كلاوي",
    "shortEn": "Kidneys",
    "ar": "الكلاوي",
    "fr": "Rognons",
    "en": "Kidneys",
    "it": "Rognoni"
  },
  "offal_tripe": {
    "id": "offal_tripe",
    "animal": "offal",
    "shortAr": "كرشة وفوارغ",
    "shortEn": "Tripe",
    "ar": "الكرشة والفوارغ والقشة",
    "fr": "Tripes",
    "en": "Tripe & Casings",
    "it": "Trippa"
  },
  "offal_trotters": {
    "id": "offal_trotters",
    "animal": "offal",
    "shortAr": "مقادم",
    "shortEn": "Trotters",
    "ar": "المقادم (الكوارع)",
    "fr": "Pieds de veau",
    "en": "Trotters / Feet",
    "it": "Piedini / Zampetti"
  }
};

const COOKING_METHODS = [
  {
    "id": "all",
    "ar": "الكل",
    "en": "All Cuts",
    "icon": "✦"
  },
  {
    "id": "grill",
    "ar": "مشاوي وشوي",
    "en": "Grill & BBQ",
    "icon": "🔥"
  },
  {
    "id": "pan",
    "ar": "ستيك ومقلاة",
    "en": "Pan & Steak",
    "icon": "🍳"
  },
  {
    "id": "stew",
    "ar": "يخاني وسلق",
    "en": "Stew & Braise",
    "icon": "🍲"
  },
  {
    "id": "roast",
    "ar": "فرن وروستو",
    "en": "Oven & Roast",
    "icon": "🫕"
  },
  {
    "id": "raw",
    "ar": "نيء وكبة",
    "en": "Raw & Kibbeh",
    "icon": "🥩"
  },
  {
    "id": "mince",
    "ar": "كفتة ومحاشي",
    "en": "Kafta & Stuffed",
    "icon": "🧆"
  }
];

const MEAT_CUTS = [
  {
    "id": "habra",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_habra",
    "lebaneseAr": "هبرة (للكبة النيئة)",
    "lebanesePhonetic": "Habra",
    "lebaneseNoteAr": "في لبنان «الهبرة» تعني حصراً اللحم الأحمر الصافي ١٠٠٪ المنزوع منه الدهن والعصب تماماً (وغالباً يُطحن ناعماً كالمعجون للكبة النيئة). في بلدان عربية أخرى تُستخدم كلمة «لحمة حمراء صافية».",
    "lebaneseNoteEn": "In Lebanon, \"Habra\" specifically means 100% pure, fat-free, sinew-free red meat—often double-ground silky smooth for Kibbeh Nayyeh. Other Arab countries simply say \"lean red meat\".",
    "frenchName": "Rond de gîte / Poire / Merlan (haché très maigre)",
    "frenchOrderShort": "Viande hachée très maigre pour manger cru",
    "frenchOrderPhrase": "Bonjour ! Je voudrais de la viande de bœuf très maigre pour manger cru (comme un tartare), idéalement dans le Rond de gîte, la Poire ou le Merlan — sans aucun gras ni nerf, hachée très finement (passée deux fois).",
    "englishName": "Ultra-Lean Red Beef / Tartare Quality",
    "cowZones": [
      "round",
      "rump"
    ],
    "cowRegionAr": "قلب الفخذ والورك (العضلات الصافية الخالية من العصب)",
    "cowRegionFr": "Rond de gîte, Poire, Merlan ou Tende de tranche",
    "cowRegionEn": "Round & Rump (Lean hindquarter muscles)",
    "descriptionAr": "لحم أحمر صافٍ ١٠٠٪ خالٍ تماماً من الدهون والأعصاب والغشاء الأبيض، يُطحن ناعماً جداً أو يُدق ليصبح متماسكاً ومخملياً.",
    "descriptionEn": "100% pure red meat stripped of all fat, sinew, and silverskin, finely ground twice (or pounded) until velvety and cohesive.",
    "butcherLookAr": "ابحث عن لون أحمر ياقوتي صافٍ وموحّد بدون أي نقاط بيضاء أو عروق. عند طحنها للكبة النيئة تبدو ناعمة ومتماسكة مثل المعجون اللامع وليست خيوطاً مفرطة.",
    "butcherLookEn": "Look for uniform deep ruby-red meat with zero white fat specks or pale sinew threads. When ground for Kibbeh Nayyeh, it looks smooth, glossy, and cohesive like paste.",
    "tenderness": 4,
    "fatLevel": 1,
    "cookTimeAr": "نيء فوراً / سريع جداً",
    "cookTimeEn": "Raw / Quick sear",
    "methods": [
      "raw",
      "mince",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "كبة نيئة لبنانية (مع برغل وكمون ونعناع)",
        "nameEn": "Lebanese Kibbeh Nayyeh",
        "tagAr": "نيء",
        "tagEn": "Raw",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فراكة جنوبية (كبة نيئة خشنة مع بصل وحبق)",
        "nameEn": "Southern Lebanese Frakeh",
        "tagAr": "نيء",
        "tagEn": "Raw",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "هبرة نيئة بالثوم والحامض وزيت الزيتون",
        "nameEn": "Raw Habra with Garlic & Olive Oil",
        "tagAr": "نيء",
        "tagEn": "Raw",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "قشرة الكبة المقلية والكبة بالصينية",
        "nameEn": "Kibbeh Shell (Fried / Baked Tray)",
        "tagAr": "كبة",
        "tagEn": "Kibbeh",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كبة لبنية وكبة مشوية على الفحم",
        "nameEn": "Kibbeh Labaniyeh & Grilled Kibbeh",
        "tagAr": "كبة",
        "tagEn": "Kibbeh",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كفتة هبرة ناعمة خالية من الدهن",
        "nameEn": "Lean Habra Kafta",
        "tagAr": "مشوي",
        "tagEn": "Lean Grill",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "ستيك تارتار فرنسي (Steak Tartare)",
        "nameEn": "French Steak Tartare",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "كارني كرودا ألالبيزي (لحم نيء إيطالي بزيت الزيتون والحامض)",
        "nameEn": "Carne Cruda all’Albese (Piedmontese Raw Beef)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "كارباتشيو لحم نيء مع روكا وجبنة بارميزان",
        "nameEn": "Carpaccio di Manzo con Rucola e Parmigiano",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "لا تغسل الهبرة بالماء أبداً! اطلب من الجزار أن يطحنها أمامك مباشرة من قطعة طازجة ومبردة جداً، واستهلكها في نفس اليوم.",
    "tipsEn": "Never rinse Habra with water. Ask the butcher to grind it fresh on the spot from chilled Rond de gîte or Poire, and eat it the same day.",
    "lambNoteAr": "للهبرة الغنم: انظر تبويب «خروف» ← فخذ خروف (Gigot d’agneau) بدون دهن ولا عصب.",
    "lambNoteEn": "For lamb Habra: see Lamb tab → Leg of Lamb (Gigot d’agneau), fully trimmed and ground fine.",
    "italianName": "Girello / Fesa / Scannello (macinato magrissimo per carne cruda)",
    "italianOrderShort": "Carne magrissima per mangiare cruda",
    "italianOrderPhrase": "Buongiorno! Vorrei della carne di manzo magrissima da mangiare cruda (tipo battuta al coltello o tartare), nel Girello o nella Fesa — senza grasso né nervi, tritata finissima (passata due volte).",
    "cowRegionIt": "Girello, Fesa o Scamone (tagli magrissimi)"
  },
  {
    "id": "ras_asfour",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_ras_asfour",
    "lebaneseAr": "راس عصفور",
    "lebanesePhonetic": "Ras Asfour",
    "lebaneseNoteAr": "تسمية لبنانية وشامية أصيلة تصف حجم التقطيع (مكعبات صغيرة جداً بحجم رأس العصفور، حوالي ١ سم). تُستخدم في مصر وسواها تسمية «مكعبات صغيرة» ولا تُعرف دائماً بـ «راس عصفور».",
    "lebaneseNoteEn": "Classic Lebanese/Levantine butcher cut meaning tiny ~1 cm bite-sized cubes (\"sparrow’s head\"), completely trimmed of fat. Cut from tender loin or rump.",
    "frenchName": "Coupé en très petits dés (Faux-filet ou Rumsteak)",
    "frenchOrderShort": "Très petits dés sans gras (~1 cm)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Faux-filet ou du Rumsteak, bien dégraissé, coupé au couteau en très petits dés réguliers d’environ 1 cm (pour poêler rapidement).",
    "englishName": "Finely Cubed Lean Beef (1 cm Dice)",
    "cowZones": [
      "short_loin",
      "rump",
      "tenderloin"
    ],
    "cowRegionAr": "الظهر والورك (فو فيليه، رام ستيك، أو فيليه للفاخر)",
    "cowRegionFr": "Faux-filet, Rumsteak ou Filet (pour version luxe)",
    "cowRegionEn": "Short Loin, Rump, or Tenderloin",
    "descriptionAr": "لحم أحمر طري مقطع بالسكين إلى مكعبات صغيرة جداً ومتساوية (حوالي ١ سم) بدون دهون لتنضج خلال دقائق وتتشرب الصلصة.",
    "descriptionEn": "Tender lean beef hand-diced into tiny uniform ~1 cm cubes with fat trimmed, designed to sear fast and soak up sauces.",
    "butcherLookAr": "مكعبات صغيرة منتظمة (أصغر بكثير من قطع البورغينيون أو الشقف) بلون أحمر زاهٍ خالية من القطع الدهنية الكبيرة أو الأوتار.",
    "butcherLookEn": "Neat uniform 1 cm cubes—much smaller than stew chunks or kebab skewers—bright ruby red and cleanly trimmed of tough sinew.",
    "tenderness": 4,
    "fatLevel": 1,
    "cookTimeAr": "سريع (4–7 دقائق)",
    "cookTimeEn": "Fast (4–7 min)",
    "methods": [
      "pan",
      "stew"
    ],
    "dishes": [
      {
        "nameAr": "راس عصفور بدبس الرمان والصنوبر المحمص",
        "nameEn": "Ras Asfour with Pomegranate Molasses & Pine Nuts",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "راس عصفور بالثوم والحامض والكزبرة",
        "nameEn": "Ras Asfour with Garlic, Lemon & Cilantro",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "حمص باللحمة (راس عصفور مقلي بالسمنة)",
        "nameEn": "Hummus bil Lahmeh",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخاني سريعة (بامية، بازيلا، فاصوليا، لوبيا)",
        "nameEn": "Lebanese Stews (Okra, Peas, Beans)",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "لحم بعجين ومعجنات براس عصفور مقلي",
        "nameEn": "Sfiha / Meat Pastries with Diced Beef",
        "tagAr": "معجنات",
        "tagEn": "Pastries",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "مقلي راس عصفور مع بصل مكرمل وبهار حلو",
        "nameEn": "Sautéed Ras Asfour with Caramelized Onions",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "ستراتشيتي لحم بالروكا والبارميزان (Straccetti alla romana)",
        "nameEn": "Straccetti di Manzo con Rucola e Parmigiano",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "مكعبات لحم سريعة بالبندورة الكرزية والروزماري",
        "nameEn": "Bocconcini Veloci ai Pomodorini e Rosmarino",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "لا تشترِ مكعبات «Bourguignon» الجاهزة لراس العصفور! تلك قطع قاسية تحتاج لساعتين طبخ، بينما راس العصفور اللبناني يحتاج قطعة طرية (Faux-filet أو Rumsteak) تُقلى سريعاً على نار عالية.",
    "tipsEn": "Avoid pre-cut \"Bœuf Bourguignon\" cubes for Ras Asfour—those are tough braising cuts. Always ask the butcher to dice tender Faux-filet, Rumsteak, or Filet fresh.",
    "lambNoteAr": "للغنم (الأطيب لمازة راس عصفور): اطلب مكعبات صغيرة جداً من Gigot d’agneau أو Filet d’agneau.",
    "lambNoteEn": "For classic mezze lamb Ras Asfour: ask for tiny 1 cm dice from Gigot or Filet d’agneau.",
    "italianName": "Bocconcini finissimi / Straccetti (da Controfiletto o Scamone)",
    "italianOrderShort": "Dadini piccoli magri (~1 cm)",
    "italianOrderPhrase": "Buongiorno! Vorrei del Controfiletto o dello Scamone ben sgrassato, tagliato al coltello a dadini molto piccoli (circa 1 cm) per cuocere velocemente in padella.",
    "cowRegionIt": "Controfiletto, Scamone o Filetto"
  },
  {
    "id": "filet",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_filet",
    "lebaneseAr": "فيليه (فتيلة)",
    "lebanesePhonetic": "Filet / Fetileh",
    "lebaneseNoteAr": "في لبنان نسميها «فيليه» أو «فتيلة» (أما في مصر فتُعرف بـ «عرق الفلتو» وفي الخليج «تندرلوين»).",
    "lebaneseNoteEn": "Called \"Filet\" or \"Fetileh\" in Lebanon (whereas Egypt calls it \"Erq el-Fletto\" and Gulf countries say \"Tenderloin\").",
    "frenchName": "Filet de bœuf",
    "frenchOrderShort": "Filet de bœuf (tournedos ou entier)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Filet de bœuf (en tournedos épais / en rôti entier / ou coupé en petits dés), bien paré.",
    "englishName": "Beef Tenderloin / Filet Mignon",
    "cowZones": [
      "tenderloin"
    ],
    "cowRegionAr": "باطن الظهر الخلفي (عضلة كسولة تحت العمود الفقري)",
    "cowRegionFr": "Filet (sous la colonne vertébrale)",
    "cowRegionEn": "Tenderloin (inside the loin, under the spine)",
    "descriptionAr": "أطرى وأرقى وأغلى قطعة في العجل بأكمله؛ خالية تماماً من العظم والدهون تقريباً، وتنضج بسرعة فائقة وتذوب في الفم.",
    "descriptionEn": "The most tender and prized cut on the entire cow—boneless, virtually fat-free, butter-soft, and cooks in minutes.",
    "butcherLookAr": "قطعة أسطوانية ملساء رفيعة وطويلة بنسيج عضلي ناعم جداً ودقيق، ولون أحمر قانٍ صافي. تُقطع عادةً إلى ميداليات دائرية سميكة (Tournedos).",
    "butcherLookEn": "A sleek tapered cylinder with ultra-fine grain and almost zero visible fat; often sliced into thick round medallions (Tournedos).",
    "tenderness": 5,
    "fatLevel": 1,
    "cookTimeAr": "سريع جداً (3–5 دقائق)",
    "cookTimeEn": "Very fast (3–5 min)",
    "methods": [
      "pan",
      "grill",
      "roast",
      "raw"
    ],
    "dishes": [
      {
        "nameAr": "ستيك فيليه بالزبدة والفلفل الأسود أو صلصة الفطر",
        "nameEn": "Filet Mignon with Peppercorn or Mushroom Sauce",
        "tagAr": "ستيك",
        "tagEn": "Steak",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "راس عصفور فيليه فاخر بدبس الرمان والصنوبر",
        "nameEn": "Luxury Tenderloin Ras Asfour",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شقف فيليه مشوية على الفحم (أطرى مشاوي)",
        "nameEn": "Ultra-Tender Filet Shish Skewers",
        "tagAr": "مشاوي",
        "tagEn": "Grill",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "بيف ستروغانوف بالكريمة والفطر",
        "nameEn": "Beef Stroganoff",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "كارباتشيو لحم نيء بزيت الزيتون والبارميزان",
        "nameEn": "Beef Carpaccio",
        "tagAr": "نيء",
        "tagEn": "Raw",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "فيليه روستو بالفرن (Châteaubriand / Wellington)",
        "nameEn": "Roasted Whole Tenderloin / Châteaubriand",
        "tagAr": "فرن",
        "tagEn": "Roast",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "فيليتو بالفلفل الأخضر أو بصلصة نبيذ بارولو (Filetto al pepe verde)",
        "nameEn": "Filetto al Pepe Verde / al Barolo",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "تالياتا فيليه بالروكا والبلسميك والبارميزان (Tagliata di filetto)",
        "nameEn": "Tagliata di Filetto con Rucola e Balsamico",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "لا تبالغ في طهي الفيليه ولا تستخدمه في اليخاني الطويلة لأنه خالٍ من الدهن ويجف سريعاً. اطهه على نار قوية (Saignant أو À point) وادهنه بالزبدة.",
    "tipsEn": "Never overcook or braise Filet—it has almost no fat and will dry out. Sear hot and fast (medium-rare / à point) and baste with butter.",
    "lambNoteAr": "للغنم: Filet mignon d’agneau (فتيلة خروف — فائقة الطراوة للشوي).",
    "lambNoteEn": "For lamb: ask for Filet d’agneau (super tender for quick grilling).",
    "italianName": "Filetto di manzo",
    "italianOrderShort": "Filetto di manzo (medaglioni o intero)",
    "italianOrderPhrase": "Buongiorno! Vorrei del Filetto di manzo ben pulito (tagliato a medaglioni spessi o intero per arrosto).",
    "cowRegionIt": "Filetto (parte interna della lombata)"
  },
  {
    "id": "entrecote",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_entrecote",
    "lebaneseAr": "انتركوت (الظهرة / ريب آي)",
    "lebanesePhonetic": "Entrecôte / Dahra",
    "lebaneseNoteAr": "في لبنان يُطلب غالباً باسمه الفرنسي «انتركوت» أو «الظهرة» عند اللحام التقليدي، وتُعتبر مفضلة لمحبي الستيك المدهن والغني بالطعم.",
    "lebaneseNoteEn": "In Lebanon, butchers commonly use the French name \"Entrecôte\" or call it \"Dahra\" (upper back). Prized for juicy marbling.",
    "frenchName": "Entrecôte (ou Côte de bœuf avec os)",
    "frenchOrderShort": "Entrecôte (bien persillée)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais une belle Entrecôte bien persillée, d’environ 2,5 à 3 cm d’épaisseur (ou une Côte de bœuf avec l’os).",
    "englishName": "Ribeye Steak (Prime Rib)",
    "cowZones": [
      "rib"
    ],
    "cowRegionAr": "الأضلاع العلوية (الظهر الأمامي — بين الضلع 6 و11)",
    "cowRegionFr": "Train de côtes (Entrecôte / Côte de bœuf)",
    "cowRegionEn": "Upper Rib Section (Ribeye)",
    "descriptionAr": "من ألذ قطع الستيك وأغناها بالنكهة؛ تحتوي على تعريقات دهنية بيضاء رفيعة (Persillage) وعين دهنية في الوسط تذوب أثناء الشوي.",
    "descriptionEn": "One of the juiciest, most flavorful steak cuts—richly marbled with intramuscular fat and a signature creamy fat eye that melts during grilling.",
    "butcherLookAr": "شريحة عريضة بيضاوية حمراء داكنة يتوسطها عرق دهني أبيض واضح وشبكة رفيعة من الخيوط البيضاء (الرخامية) داخل اللحم.",
    "butcherLookEn": "Broad oval steak with deep crimson meat, a distinct central pocket of creamy fat, and delicate snowy marbling laced throughout.",
    "tenderness": 5,
    "fatLevel": 4,
    "cookTimeAr": "سريع (4–8 دقائق)",
    "cookTimeEn": "Fast (4–8 min)",
    "methods": [
      "grill",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "ستيك انتركوت على الفحم أو المقلاة بالزبدة والروزماري",
        "nameEn": "Pan-Seared or Grilled Entrecôte",
        "tagAr": "ستيك",
        "tagEn": "Steak",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "انتركوت بصلصة «كافيه دو باريس» الشهيرة في بيروت",
        "nameEn": "Entrecôte Café de Paris (Beirut Classic)",
        "tagAr": "بيروتي",
        "tagEn": "Beirut Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شقف انتركوت مشوية (طرية ومدهنة بلا حاجة لدهنة إضافية)",
        "nameEn": "Marbled Ribeye Skewers",
        "tagAr": "مشاوي",
        "tagEn": "Grill",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سندويش فيلادلفيا لحم بالبصل والفليفلة والجبنة",
        "nameEn": "Lebanese-Style Philadelphia Beef Sub",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كوت دو بوف مشوية للجمعات (Côte de bœuf)",
        "nameEn": "Bone-In Côte de Bœuf",
        "tagAr": "فرن/فحم",
        "tagEn": "Roast/Grill",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "كوستاتا مشوية على الفحم بالملح البحري والروزماري (Costata alla brace)",
        "nameEn": "Costata alla Brace al Rosmarino",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "تالياتا لحم إيطالية مع روكا وزيت زيتون بكر (Tagliata di manzo)",
        "nameEn": "Tagliata di Manzo alla Toscana",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "اطلبها «bien persillée» (معرّقة جيداً بالدهن) وبسماكة لا تقل عن ٢.٥ سم. أخرجها من البراد قبل ٣٠ دقيقة من الشوي واتركها ترتاح ٥ دقائق بعد النار.",
    "tipsEn": "Ask the butcher for \"bien persillée\" (well-marbled) cut at least 2.5 cm thick. Temper 30 min before searing and rest 5 min after cooking.",
    "italianName": "Costata di manzo / Entrecôte (senza osso)",
    "italianOrderShort": "Costata / Entrecôte ben marezzata",
    "italianOrderPhrase": "Buongiorno! Vorrei una bella Costata di manzo (o Entrecôte senza osso) ben marezzata, spessa circa 2,5–3 cm per la griglia.",
    "cowRegionIt": "Costata (Coste anteriori / Lombata alta)"
  },
  {
    "id": "faux_filet",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_faux_filet",
    "lebaneseAr": "فو فيليه (ظهرة خلفية / ستريب لوين)",
    "lebanesePhonetic": "Faux-Filet / Striploin",
    "lebaneseNoteAr": "تُعرف في الملاحم اللبنانية والسوبرماركت باسم «فو فيليه» أو «ستريب لوين» أو «ظهرة». هي الخيار الذهبي لراس العصفور والستيك المتوازن.",
    "lebaneseNoteEn": "Known across Lebanese butchers as \"Faux-Filet\" or \"Striploin\". The gold-standard balance between tenderloin softness and ribeye flavor.",
    "frenchName": "Faux-filet (Contre-filet)",
    "frenchOrderShort": "Faux-filet (en steaks ou en dés)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Faux-filet bien tendre (en steaks épais ou coupé en petits cubes pour poêler).",
    "englishName": "Striploin / New York Strip / Sirloin",
    "cowZones": [
      "short_loin"
    ],
    "cowRegionAr": "الظهر الأوسط (فوق الفيليه مباشرة)",
    "cowRegionFr": "Aloyau — Faux-filet",
    "cowRegionEn": "Short Loin (above the Tenderloin)",
    "descriptionAr": "ثاني أطرى قطعة في الظهر بعد الفيليه، تتميز بطبقة دهن رقيقة نظيفة على طرف واحد تعطي نكهة رائعة دون دسامة زائدة.",
    "descriptionEn": "The second most tender back cut after tenderloin—clean oblong muscle with a neat outer fat cap along one edge for rich flavor without excess grease.",
    "butcherLookAr": "قطعة مستطيلة/بيضاوية ممدودة بلون أحمر زاهٍ، يحدّها شريط أبيض منتظم من الدهن على حافة واحدة فقط، ونسيج لحم متماسك.",
    "butcherLookEn": "Elongated, neat rectangular steak with bright red fine-grained meat and a single clean ribbon of white fat along one edge.",
    "tenderness": 4,
    "fatLevel": 3,
    "cookTimeAr": "سريع (4–7 دقائق)",
    "cookTimeEn": "Fast (4–7 min)",
    "methods": [
      "pan",
      "grill",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "ستيك فو فيليه مشوي أو مقلي",
        "nameEn": "Striploin / Faux-Filet Steak",
        "tagAr": "ستيك",
        "tagEn": "Steak",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "راس عصفور طري بدبس الرمان",
        "nameEn": "Tender Faux-Filet Ras Asfour",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شرحات مطفاية بالثوم والحامض والكزبرة",
        "nameEn": "Sharhat Mtffayeh (Garlic Lemon Slices)",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شقف لحم للشوي على الفحم",
        "nameEn": "Juicy BBQ Beef Skewers",
        "tagAr": "مشاوي",
        "tagEn": "Grill",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "روست بيف (Rôti de faux-filet) سريع بالفرن",
        "nameEn": "Quick Oven Roast Beef",
        "tagAr": "فرن",
        "tagEn": "Roast",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "تالياتا كونتروفيليتو بالروزماري والبارميزان (Tagliata di controfiletto)",
        "nameEn": "Tagliata di Controfiletto al Rosmarino",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "روست بيف إيطالي بالأعشاب وزيت الزيتون (Roast beef all’italiana)",
        "nameEn": "Roast Beef all’Italiana alle Erbe",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "ممتازة جداً كبديل اقتصادي للفيليه في أطباق راس العصفور وشرحات الستروغانوف والشقف، مع نكهة لحم أقوى.",
    "tipsEn": "The best everyday alternative to Tenderloin for Ras Asfour, Stroganoff, and Sharhat—more beefy flavor at a friendlier price.",
    "italianName": "Controfiletto (Roast beef / Lombata senz’osso)",
    "italianOrderShort": "Controfiletto (a bistecche o tagliata)",
    "italianOrderPhrase": "Buongiorno! Vorrei del Controfiletto di manzo tenero (tagliato a bistecche spesse per tagliata, o a cubetti piccoli).",
    "cowRegionIt": "Lombata — Controfiletto"
  },
  {
    "id": "tbone",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_tbone",
    "lebaneseAr": "تي بون / بورتيرهاوس (قطعة حرف T)",
    "lebanesePhonetic": "T-Bone / Porterhouse",
    "lebaneseNoteAr": "تُعرف في مطاعم وملاحم لبنان باسمها العالمي «تي بون» (وتجمع في قطعة واحدة بين الفو فيليه من جهة والفيليه الطري جداً من الجهة الثانية).",
    "lebaneseNoteEn": "Known across Lebanon as \"T-Bone\" — a prized showstopper steak combining Faux-Filet on one side of the T-shaped bone and butter-soft Filet on the other.",
    "frenchName": "T-Bone / Aloyau avec os (Côte de l’aloyau)",
    "frenchOrderShort": "T-Bone de bœuf (épais 3–4 cm)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais un T-Bone de bœuf (tranche d’aloyau avec l’os en T comprenant le filet et le faux-filet), coupé épais d’environ 3 à 4 cm pour griller.",
    "englishName": "T-Bone / Porterhouse Steak",
    "cowZones": [
      "short_loin",
      "tenderloin"
    ],
    "cowRegionAr": "مقطع عرضي للظهر الخلفي (يجمع الفيليه والفو فيليه مع العظم)",
    "cowRegionFr": "Aloyau avec os (Filet + Faux-filet)",
    "cowRegionEn": "Short Loin cross-cut (Strip + Tenderloin)",
    "descriptionAr": "شريحة ستيك ملكية تضم قطعتين فاخرتين يفصل بينهما عظم على شكل حرف T: الفو فيليه الغني بالنكهة والفيليه فائق الطراوة.",
    "descriptionEn": "Two royal steaks in one bone-in cut separated by a T-shaped vertebra: rich Striploin on the large side and melt-in-the-mouth Tenderloin on the small side.",
    "butcherLookAr": "شريحة كبيرة وسميكة يتوسطها عظم أبيض واضح تماماً على شكل حرف T؛ الجانب الأكبر هو الفو فيليه والجانب الأصغر المستدير هو الفيليه.",
    "butcherLookEn": "Large, thick bone-in steak unmistakably divided by a white T-shaped bone—wider Striploin on one side, smaller rounded Tenderloin on the other.",
    "tenderness": 5,
    "fatLevel": 3,
    "cookTimeAr": "سريع (6–10 دقائق شوي)",
    "cookTimeEn": "Fast (6–10 min grill)",
    "methods": [
      "grill",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "تي بون مشوي على الفحم بالزبدة والثوم وإكليل الجبل",
        "nameEn": "Charcoal-Grilled T-Bone with Rosemary Butter",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "بورتيرهاوس على الطريقة الإيطالية (فيورنتينا)",
        "nameEn": "Bistecca alla Fiorentina",
        "tagAr": "ستيك",
        "tagEn": "Steak",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "تي بون مشوي مع بطاطا ودجز وسلطة روكا لبنانية",
        "nameEn": "Grilled T-Bone with Rocca Salad & Wedges",
        "tagAr": "جمعات",
        "tagEn": "Sharing",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "ستيك مقلاة بالزبدة والفلفل الخشن للمشاركة",
        "nameEn": "Cast-Iron Seared T-Bone for Two",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "بيستيكا ألا فيورنتينا التوسكانية الأصيلة (مع فاصوليا بيضاء وزيت زيتون)",
        "nameEn": "Bistecca alla Fiorentina con Fagioli all’Uccelletto",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "عند الشوي على الفحم، وجّه جهة الفيليه (الأصغر والأطرى) بعيداً قليلاً عن أشد جمرة لأنها تنضج أسرع من جهة الفو فيليه.",
    "tipsEn": "When grilling over coals, angle the smaller Tenderloin side slightly away from the hottest spot—it cooks faster than the Striploin side!",
    "italianName": "Bistecca alla Fiorentina / T-Bone (Lombata con osso)",
    "italianOrderShort": "Bistecca alla Fiorentina (alta 4 cm)",
    "italianOrderPhrase": "Buongiorno! Vorrei una Bistecca alla Fiorentina (T-Bone con filetto e controfiletto), tagliata alta almeno 3–4 cm per la brace.",
    "cowRegionIt": "Lombata con osso a T (Filetto + Controfiletto)"
  },
  {
    "id": "rumsteak",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_rumsteak",
    "lebaneseAr": "رام ستيك (قلب الورك / فخذ علوي)",
    "lebanesePhonetic": "Rumsteak / Qalb el-Werek",
    "lebaneseNoteAr": "في فرنسا الـ «Rumsteak» هو ملك الجزارة اليومية؛ وفي لبنان يُستخدم كبديل ممتاز لراس العصفور والشقف والبفتيك والستيك قليل الدهن.",
    "lebaneseNoteEn": "France’s favorite everyday lean steak cut (\"Rumsteak\"). In Lebanon this upper rump muscle is prized for tender Ras Asfour, Sha’af skewers, and lean steaks.",
    "frenchName": "Rumsteak / Cœur de rumsteak",
    "frenchOrderShort": "Cœur de rumsteak (steaks / cubes)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Cœur de rumsteak bien tendre (en pavés pour poêler, ou coupé en cubes pour brochettes / dés).",
    "englishName": "Rump Steak / Top Sirloin",
    "cowZones": [
      "rump"
    ],
    "cowRegionAr": "أعلى الفخذ والورك (قلب الورك الطري)",
    "cowRegionFr": "Cœur de rumsteak (Cuisse supérieure)",
    "cowRegionEn": "Top Sirloin / Rump",
    "descriptionAr": "قطعة حمراء طرية وغنية بالنكهة وقليلة الدهن؛ تجمع بين السعر المعقول والطراوة العالية فتصلح للستيك والشقف وراس العصفور.",
    "descriptionEn": "Lean, flavorful, naturally tender upper-hindquarter cut—an unbeatable everyday value for steaks, skewers, and Ras Asfour.",
    "butcherLookAr": "شرائح سميكة (Pavés) حمراء زاهية متجانسة النسيج شبه خالية من الدهن الداخلي والعصب، بملمس ناعم وممتلئ.",
    "butcherLookEn": "Thick, smooth bright-red pavé steaks with fine uniform texture and minimal visible fat or sinew.",
    "tenderness": 4,
    "fatLevel": 2,
    "cookTimeAr": "سريع (4–7 دقائق)",
    "cookTimeEn": "Fast (4–7 min)",
    "methods": [
      "pan",
      "grill",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "بافيه رام ستيك مشوي مع بطاطا مقلية وصلصة فلفل",
        "nameEn": "French Pavé de Rumsteak & Pepper Sauce",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "شقف مشوية طرية على الفحم",
        "nameEn": "Tender Rumsteak Charcoal Skewers",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "راس عصفور بدبس الرمان أو بالثوم والحامض",
        "nameEn": "Rumsteak Ras Asfour",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "روست بيف وردي سريع بالفرن",
        "nameEn": "Quick Pink Oven Roast Beef",
        "tagAr": "فرن",
        "tagEn": "Roast",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "شرائح لحم سريعة بالبصل والفليفلة (فاهيتا)",
        "nameEn": "Quick Beef & Pepper Strips",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "تالياتا سكاموني بالروكا والليمون (Tagliata di scamone)",
        "nameEn": "Tagliata di Scamone con Rucola e Limone",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "ستراتشيتي لحم روماني بزيت الزيتون وإكليل الجبل",
        "nameEn": "Straccetti di Scamone alla Romana",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "اطلب تحديداً «Cœur de rumsteak» (قلب الرام ستيك) فهو أطرى جزء في الورك وخالٍ تماماً من الأعصاب القاسية.",
    "tipsEn": "Specifically ask for \"Cœur de rumsteak\" (center cut)—it is the most tender, completely sinew-free heart of the rump.",
    "italianName": "Scamone (Cuore di scamone)",
    "italianOrderShort": "Cuore di scamone (tenero)",
    "italianOrderPhrase": "Buongiorno! Vorrei del Cuore di scamone ben tenero (a fette spesse per tagliata o a cubetti per spiedini).",
    "cowRegionIt": "Scamone (groppa / coscia superiore)"
  },
  {
    "id": "picanha",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_picanha",
    "lebaneseAr": "بيكانيا (غطاء الورك المدهن)",
    "lebanesePhonetic": "Picanha",
    "lebaneseNoteAr": "أصبحت «البيكانيا» نجمة المشاوي والباربكيو في لبنان مؤخراً! في الجزارة الفرنسية تُعرف باسم «Aiguillette baronne» أو «Pointe de culotte».",
    "lebaneseNoteEn": "Huge favorite at modern Lebanese BBQs! At a French butcher, ask for \"Aiguillette baronne\" or \"Pointe de culotte\" — and tell them NOT to trim the white fat cap!",
    "frenchName": "Aiguillette baronne / Pointe de culotte (avec son gras)",
    "frenchOrderShort": "Aiguillette baronne / Picanha (avec gras)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais une Aiguillette baronne (Picanha / Pointe de culotte) entière — surtout laissez bien toute la couche de gras dessus pour le barbecue !",
    "englishName": "Picanha / Top Sirloin Cap / Rump Cap",
    "cowZones": [
      "rump"
    ],
    "cowRegionAr": "أعلى الورك (غطاء الفخذ العلوي مع طبقة الدهن)",
    "cowRegionFr": "Aiguillette baronne / Pointe de culotte",
    "cowRegionEn": "Top Sirloin Cap (Rump Cap)",
    "descriptionAr": "قطعة مثلثة طرية من أعلى الورك مغطاة بطبقة دهن بيضاء سميكة ومقرمشة عند الشوي؛ تعطي طعماً لا يُقاوم على الفحم أو بالفرن.",
    "descriptionEn": "Triangular upper-rump cap crowned with a thick creamy fat cap that crisps and self-bastes the tender red meat beneath.",
    "butcherLookAr": "قطعة مثلثة الشكل بوضوح، لحمها أحمر داكن طري ومغطاة من جانب واحد بطبقة دهن أبيض ناصع ومتساوية السماكة (~١.٥ سم).",
    "butcherLookEn": "Unmistakable triangular roast with deep crimson meat topped across one full side by an even ~1.5 cm snow-white fat cap.",
    "tenderness": 4,
    "fatLevel": 4,
    "cookTimeAr": "شوي / فرن (15–35 د)",
    "cookTimeEn": "BBQ / Roast (15–35 min)",
    "methods": [
      "grill",
      "roast",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "بيكانيا مشوية على الفحم بالملح البحري الخشن فقط",
        "nameEn": "Charcoal-Grilled Picanha with Sea Salt",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أسياخ بيكانيا مثنية على الفحم (الطريقة البرازيلية)",
        "nameEn": "Skewered Churrasco-Style Picanha",
        "tagAr": "فحم",
        "tagEn": "Grill",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "بيكانيا محمرة كاملة بالفرن مع ثوم وروزماري وبطاطا",
        "nameEn": "Whole Oven-Roasted Picanha with Garlic Potatoes",
        "tagAr": "فرن",
        "tagEn": "Roast",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شرائح ستيك بيكانيا مقلية بصلصة تشيميتشوري أو بقدونس وثوم",
        "nameEn": "Pan-Seared Picanha Steaks with Herb Sauce",
        "tagAr": "ستيك",
        "tagEn": "Steak",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "كودوني مشوي على الجمر بالملح الخشن والروزماري (Codone alla brace)",
        "nameEn": "Codone alla Brace al Sale Grosso",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "أروستو كودوني بالفرن مع بطاطا إيطالية مقرمشة",
        "nameEn": "Arrosto di Codone con Patate al Rosmarino",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "تحذير مهم في فرنسا: الجزار الفرنسي معتاد على إزالة طبقة الدهن! قل له فوراً «Laissez le gras dessus» (اترك الدهن عليها) لأنه سر البيكانيا كلها، وشقّ الدهن بشكل مربعات قبل الشوي.",
    "tipsEn": "Crucial tip in France: French butchers routinely trim off the fat cap! Explicitly say \"Laissez bien la couche de gras dessus\" — score it in a diamond pattern before searing.",
    "italianName": "Codone / Punta di sottofesa (Picanha, con il grasso)",
    "italianOrderShort": "Codone / Picanha (con la copertina di grasso)",
    "italianOrderPhrase": "Buongiorno! Vorrei un Codone (Picanha / punta di sottofesa) intero — per favore lasci tutta la copertina di grasso sopra per la griglia!",
    "cowRegionIt": "Codone (parte alta della coscia)"
  },
  {
    "id": "biftek",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_biftek",
    "lebaneseAr": "بفتيك (اسكالوب / شرحات)",
    "lebanesePhonetic": "Biftek / Escalope",
    "lebaneseNoteAr": "في لبنان «البفتيك» يعني دائماً شرائح رقيقة ومسطحة من اللحم الأحمر الصافي (وغالباً تُدق بالمطرقة)، وليست شريحة ستيك سميكة كما في بعض الدول الأوروبية.",
    "lebaneseNoteEn": "In Lebanon, \"Biftek\" always means very thin, flattened lean cutlets (escalopes)—unlike Europe where \"bifteck\" can mean a thick steak.",
    "frenchName": "Tranches fines / Escalope (Rond de gîte, Tende de tranche, Rumsteak)",
    "frenchOrderShort": "Tranches très fines / Escalopes",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des tranches très fines de bœuf (façon escalope / carpaccio épais) dans le Rond de gîte, la Tende de tranche ou le Rumsteak — bien attendries si possible. (Ou : Escalope de veau).",
    "englishName": "Thin Sliced Beef / Minute Steak / Escalope",
    "cowZones": [
      "round",
      "rump"
    ],
    "cowRegionAr": "الفخذ والورك (القطعة الطرية الخالية من العظم)",
    "cowRegionFr": "Rond de gîte, Tende de tranche ou Rumsteak (Veau: Noix de veau)",
    "cowRegionEn": "Top Round / Eye of Round / Rump",
    "descriptionAr": "شرائح لحم حمراء رقيقة جداً (حوالي ٣–٥ ملم) وخالية من العظم والدهن، تُدق برفق لتصبح طرية وتنضج في دقائق.",
    "descriptionEn": "Very thin (3–5 mm) boneless, lean red beef cutlets, lightly pounded for tenderness so they cook in just a couple of minutes.",
    "butcherLookAr": "شرائح عريضة ورقيقة ومسطحة بلون أحمر صافٍ وشبه خالية من الدهن، تشبه ورقات كبيرة من اللحم المرن.",
    "butcherLookEn": "Wide, flat, thin flexible red sheets of lean beef with almost no external fat—looks like classic veal or beef escalopes.",
    "tenderness": 4,
    "fatLevel": 1,
    "cookTimeAr": "سريع جداً (2–4 دقائق)",
    "cookTimeEn": "Very fast (2–4 min)",
    "methods": [
      "pan",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "شرحات بفتيك مطفاية بالثوم والحامض (أكلة لبنانية يومية)",
        "nameEn": "Sharhat Mtffayeh (Pan-Fried with Garlic & Lemon)",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "اسكالوب لحم بانيه (مقرمش بالكعك المطحون)",
        "nameEn": "Crispy Breaded Beef/Veal Escalope",
        "tagAr": "قلي",
        "tagEn": "Breaded",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "صينية بفتيك بالبطاطا والبندورة بالفرن",
        "nameEn": "Baked Biftek & Potato Tray",
        "tagAr": "فرن",
        "tagEn": "Oven",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "رول بفتيك محشي (بالخضار أو الفطر أو الجبنة)",
        "nameEn": "Stuffed Beef Rolls (Paupiettes)",
        "tagAr": "محشي",
        "tagEn": "Stuffed",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "بيكاتا لحم بالفطر والكريمة والحامض",
        "nameEn": "Beef Piccata with Mushroom Sauce",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "شرحات بفتيك مع بصل مكرمل ودبس رمان",
        "nameEn": "Biftek with Onions & Pomegranate Molasses",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سكالوبيني بالليمون أو بالفطر (Scaloppine al limone / ai funghi)",
        "nameEn": "Scaloppine al Limone / ai Funghi",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "سالتيمبوكا ألا رومانا بالميرمية (Saltimbocca alla romana)",
        "nameEn": "Saltimbocca alla Romana (Sage & Butter)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "كوتوليتا ألا ميلانيزي المقرمشة (Cotoletta alla milanese)",
        "nameEn": "Cotoletta alla Milanese",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "بيتزايولا (شرائح لحم بصلصة البندورة والأوريغانو والثوم)",
        "nameEn": "Carne alla Pizzaiola (Tomato, Garlic & Oregano)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "للبفتيك الطري جداً، «Escalope de veau» (العجل الصغير) يعطي أطيب نتيجة للبفتيك البانيه والمطفاية. عند قلي البفتيك البقري لا تتركه طويلاً على النار كي لا يشدّ.",
    "tipsEn": "For ultra-tender breaded escalope or garlic-lemon sharhat, veal (\"Escalope de veau\") is sublime. For beef, sear hot and fast so it stays tender.",
    "italianName": "Fettine sottili / Scaloppine (Fesa, Noce, o Fesa di vitello)",
    "italianOrderShort": "Fettine sottili / Scaloppine",
    "italianOrderPhrase": "Buongiorno! Vorrei delle fettine molto sottili per scaloppine (nella Fesa o nella Noce di manzo — oppure Fesa di vitello), ben battute.",
    "cowRegionIt": "Fesa, Noce o Scamone (Vitello: Fesa di vitello)"
  },
  {
    "id": "rosto",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_rosto",
    "lebaneseAr": "روستو / شاورما لحم (العرق)",
    "lebanesePhonetic": "Rosto / Shawarma Lahem",
    "lebaneseNoteAr": "في لبنان تُعرف هذه القطعة الأسطوانية من الفخذ بـ «الروستو» (أو «عرق الروستو»؛ في مصر تُسمى «عرق التربيانكو» وفي سوريا «الشاهباية»). وهي نفسها الأفضل للشاورما المنزلية عند تقطيعها شرائح رفيعة.",
    "lebaneseNoteEn": "In Lebanon this sleek cylinder from the hind leg is simply called \"Rosto\" (Egypt calls it \"Tribianco\", Syria \"Shahbayeh\"). Sliced wafer-thin, it is also the go-to cut for homemade Lebanese beef shawarma.",
    "frenchName": "Rond de gîte (ou Gîte à la noix — Émincé pour shawarma)",
    "frenchOrderShort": "Rond de gîte (entier ficelé ou émincé fin)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais un Rond de gîte entier ficelé pour faire un rôti. (Ou pour shawarma : du Rond de gîte coupé en lamelles très fines / émincé).",
    "englishName": "Eye of Round Roast (or Thin-Sliced for Shawarma)",
    "cowZones": [
      "round"
    ],
    "cowRegionAr": "الجزء الخلفي الأسطواني من الفخذ",
    "cowRegionFr": "Rond de gîte (Cuisse arrière)",
    "cowRegionEn": "Eye of Round (Rear Leg)",
    "descriptionAr": "قطعة لحم حمراء دائرية أسطوانية صافية ومنتظمة الشكل تماماً؛ تُربط بالخيط وتُطبخ كاملة للروستو اللبناني، أو تُقطع شرائح رقيقة جداً للشاورما.",
    "descriptionEn": "A neat, smooth, cylindrical lean muscle from the rear leg; tied whole for traditional Lebanese Rosto or shaved razor-thin for homemade Shawarma.",
    "butcherLookAr": "اسطوانة لحم حمراء نظيفة متساوية السماكة، غالباً ما يربطها الجزار الفرنسي بخيط أبيض (Rôti ficelé) أو يلفها بشريحة دهن رقيقة (Bardé) لحمايتها من الجفاف.",
    "butcherLookEn": "A uniform cylindrical lean red roast—often tied neatly with white butcher twine at French counters—or shaved into delicate thin ribbons for shawarma.",
    "tenderness": 3,
    "fatLevel": 1,
    "cookTimeAr": "روستو (1.5–2 ساعة) / شاورما (سريع)",
    "cookTimeEn": "Roast (1.5–2h) / Shawarma (fast)",
    "methods": [
      "roast",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "روستو لبناني تقليدي بالثوم والجزر والصلصة البنية مع بطاطا بوريه",
        "nameEn": "Classic Lebanese Rosto with Garlic, Gravy & Mashed Potatoes",
        "tagAr": "روستو",
        "tagEn": "Roast",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شاورما لحم لبنانية منزلية (مع خل وبهار شاورما وطراطور)",
        "nameEn": "Homemade Lebanese Beef Shawarma with Tarator",
        "tagAr": "شاورما",
        "tagEn": "Shawarma",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سندويشات روست بيف بارد بالخردل والكبيس",
        "nameEn": "Cold Roast Beef Sandwiches",
        "tagAr": "بارد",
        "tagEn": "Cold Cut",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شرائح لحم بالفطر والبصل (إيمينسيه)",
        "nameEn": "Sliced Beef with Mushrooms (Émincé)",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "روستو محشي فصوص ثوم كاملة وبهار حب",
        "nameEn": "Garlic-Studded Braised Rosto",
        "tagAr": "فرن",
        "tagEn": "Braise",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فيتيلو توناتو الإيطالي الشهير بصلصة التونة والكبر (Vitello tonnato)",
        "nameEn": "Vitello Tonnato (Piedmontese Classic)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "أروستو الأحد الإيطالي بالروزماري والثوم (Arrosto di magatello)",
        "nameEn": "Arrosto della Domenica al Rosmarino",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "للروستو اللبناني: احشِ القطعة بفصوص ثوم كاملة، حمّرها من كل الجهات أولاً ثم اطهها مغطاة مع مرق وخضار حتى تطرى، واتركها تبرد تماماً قبل التقطيع للحصول على شرائح رفيعة لا تتفتت.",
    "tipsEn": "For Lebanese Rosto: stud with whole garlic cloves, brown all over, braise covered, and chill before slicing wafer-thin! For shawarma, ask for \"émincé très fin\".",
    "italianName": "Girello / Magatello (intero legato o a straccetti)",
    "italianOrderShort": "Girello / Magatello (legato per arrosto)",
    "italianOrderPhrase": "Buongiorno! Vorrei un Girello (Magatello) intero legato per arrosto o vitello tonnato (oppure tagliato a striscioline sottili).",
    "cowRegionIt": "Girello / Magatello (coscia posteriore)"
  },
  {
    "id": "shaaf",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_shaaf",
    "lebaneseAr": "لحمة شقف (للمشاوي)",
    "lebanesePhonetic": "Lahmeh Cha’af (Sha’af)",
    "lebaneseNoteAr": "في لبنان نسمي مكعبات الشوي «شقف» (من شقفة)؛ أما في الخليج والسعودية فتُسمى «أوصال» وفي مصر «كباب حلة / شيش لحم».",
    "lebaneseNoteEn": "Lebanese butchers always call grilling cubes \"Sha’af\" (pronounced cha’af), whereas Gulf countries call them \"Awsal\" and Egypt says \"Kebab cubes\".",
    "frenchName": "Cubes pour brochettes (Rumsteak, Faux-filet, Poire)",
    "frenchOrderShort": "Cubes pour brochettes (3 cm)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des cubes de bœuf tendres d’environ 3 cm pour faire des brochettes au barbecue — dans le Rumsteak, le Faux-filet ou la Poire. (Pour l’agneau : dans le Gigot d’agneau).",
    "englishName": "Beef Cubes for Skewers / Shish Kebab",
    "cowZones": [
      "rump",
      "short_loin"
    ],
    "cowRegionAr": "الورك والظهر (رام ستيك، فو فيليه، أو بوار)",
    "cowRegionFr": "Rumsteak, Faux-filet ou Poire (Agneau: Gigot)",
    "cowRegionEn": "Rump / Top Sirloin / Striploin",
    "descriptionAr": "مكعبات لحم متوسطة إلى كبيرة (حوالي ٣ سم) مأخوذة من قطع طرية تتحمل حرارة الفحم العالية وتبقى عصارية من الداخل.",
    "descriptionEn": "Generous ~3 cm cubes cut from naturally tender muscles that handle intense charcoal heat while staying juicy inside.",
    "butcherLookAr": "مكعبات متساوية بحجم لقمة كبيرة (أكبر من راس العصفور بضعفين إلى ثلاثة)، لحم أحمر طري مع خطوط دهن خفيفة تعطي طراوة على الفحم.",
    "butcherLookEn": "Plump, even 3 cm cubes (2–3x larger than Ras Asfour) of deep red tender beef with subtle marbling to stay juicy on skewers.",
    "tenderness": 4,
    "fatLevel": 2,
    "cookTimeAr": "سريع (6–10 دقائق على الفحم)",
    "cookTimeEn": "Fast (6–10 min over charcoal)",
    "methods": [
      "grill",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "مشاوي شقف لبنانية على الفحم (مع بصل وبندورة مشوية)",
        "nameEn": "Lebanese Charcoal Lahmeh Mishwiyeh (Skewers)",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شقف متبلة بالبصل والبهارات السبعة والزيت",
        "nameEn": "7-Spice Marinated Beef Skewers",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "قلاية لحمة شقف بالبندورة والفليفلة الحرة",
        "nameEn": "Pan-Seared Meat & Tomato Skillet (Qalayet Lahmeh)",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "طاجن شقف بالخضار المشوية بالفرن",
        "nameEn": "Oven-Roasted Beef Cube Tagine",
        "tagAr": "فرن",
        "tagEn": "Oven",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "مقلوبة لحمة شقف مع باذنجان وأرز مبهر",
        "nameEn": "Maqlubeh with Tender Beef Cubes",
        "tagAr": "أرز",
        "tagEn": "Rice",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سبيديني لحم مشوية مع ورق الغار والبصل (Spiedini alla griglia)",
        "nameEn": "Spiedini di Manzo con Alloro e Cipolla",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "سر المشاوي اللبنانية: شكّ قطعة دهنة صغيرة بين كل قطعتي لحم (أو تبلها بزيت الزيتون والبصل المبشور دون ملح حتى لحظة الشوي كي لا تشد).",
    "tipsEn": "Lebanese grill secret: thread a small cube of fat between meat pieces if using lean beef, and add salt only right before grilling so the juices stay locked in.",
    "lambNoteAr": "للمشاوي بالخروف (الأشهر في لبنان): انظر تبويب «خروف» ← فخذ خروف (Gigot d’agneau).",
    "lambNoteEn": "For classic Lebanese lamb skewers: see Lamb tab → Leg of Lamb (Gigot d’agneau).",
    "italianName": "Bocconcini per spiedini (Scamone / Controfiletto)",
    "italianOrderShort": "Cubetti teneri per spiedini (~3 cm)",
    "italianOrderPhrase": "Buongiorno! Vorrei dei cubetti teneri di circa 3 cm per fare spiedini alla brace — nello Scamone o nel Controfiletto.",
    "cowRegionIt": "Scamone o Controfiletto"
  },
  {
    "id": "castaletta",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_castaletta",
    "lebaneseAr": "كستليتة (ريّش / أضلاع)",
    "lebanesePhonetic": "Castaletta / Riyash",
    "lebaneseNoteAr": "في لبنان تُستخدم كلمتا «كستليتة» (من Côtelette) و«ريّش» خاصة لأضلاع الغنم والعجل؛ وللبقر الكبير تُسمى أضلاع أو كوت دو بوف.",
    "lebaneseNoteEn": "In Lebanon, \"Castaletta\" (from Côtelette) and \"Riyash\" are the everyday names for rib chops—iconic for grilling on charcoal.",
    "frenchName": "Côtes de bœuf / Plat de côtes (Agneau/Veau : Côtelettes)",
    "frenchOrderShort": "Côtes / Côtelettes / Plat de côtes",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Côtes de bœuf (ou du Plat de côtes pour mijoter). Pour l’agneau ou le veau : des Côtelettes premières / découvertes.",
    "englishName": "Rib Chops / Beef Ribs / Short Ribs",
    "cowZones": [
      "rib",
      "flank"
    ],
    "cowRegionAr": "الأضلاع (القفص الصدري العلوي والسفلي)",
    "cowRegionFr": "Côtes (haut) et Plat de côtes (bas)",
    "cowRegionEn": "Ribs & Short Ribs (Plate)",
    "descriptionAr": "أضلاع اللحم مع العظم ونسبة رائعة من الدهن؛ العظم والدهن يعطيان نكهة استثنائية سواء على الفحم أو في صواني الفرن والطبخ البطيء.",
    "descriptionEn": "Bone-in rib cuts with rich marbling—the bone and fat render into extraordinary flavor whether charred over coals or slow-braised.",
    "butcherLookAr": "قطع عظمية مقوسة ونظيفة يتصل بها قرص لحم أحمر معرّق بالدهن الأبيض؛ الأضلاع العلوية للستيك والشوي، والأضلاع السفلية (Plat de côtes / Short ribs) مربعة وطبقية للطبخ البطيء.",
    "butcherLookEn": "Curved clean rib bones attached to marbled red meat with a cream fat rim. Upper ribs (Côtes) are for grilling; lower ribs (Plat de côtes) have layered meat and fat for braising.",
    "tenderness": 4,
    "fatLevel": 4,
    "cookTimeAr": "شوي سريع (8–12 د) / شورت ريبس (3 ساعات)",
    "cookTimeEn": "Chops (8–12 min) / Short ribs (3h)",
    "methods": [
      "grill",
      "roast",
      "stew",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "كستليتة مشوية على الفحم مع ملح وفلفل وسبع بهارات",
        "nameEn": "Charcoal-Grilled Castaletta",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "صينية كستليتة بالفرن مع بطاطا وثوم وحامض",
        "nameEn": "Baked Ribs with Potatoes, Garlic & Lemon",
        "tagAr": "فرن",
        "tagEn": "Oven",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كستليتة مقلية بالزبدة والروزماري والثوم",
        "nameEn": "Pan-Seared Garlic Butter Chops",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أضلاع بقر مطبوخة ببطء (شورت ريبس) بدبس الرمان أو البندورة",
        "nameEn": "Slow-Braised Beef Short Ribs",
        "tagAr": "طبخ بطيء",
        "tagEn": "Braise",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة فاصوليا أو بامية بالضلوع (Plat de côtes)",
        "nameEn": "Bean or Okra Stew with Beef Ribs",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "بيانكوستاتو مطبوخ ببطء بصلصة البندورة (Biancostato in umido)",
        "nameEn": "Biancostato Brasato al Pomodoro",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "بوليتو ميستو الإيطالي مع الصلصة الخضراء (Bollito misto)",
        "nameEn": "Bollito Misto con Salsa Verde",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "للشوي السريع على الفحم اطلب دائماً كستليتة غنم أو عجل (Côtelettes d’agneau / de veau) أو Côte de bœuf. أما أضلاع البقر السفلية (Plat de côtes) فهي للطبخ البطيء في الفرن أو الطنجرة.",
    "tipsEn": "For fast charcoal grilling, ask for Côtelettes d’agneau/veau or Côte de bœuf. Lower beef ribs (Plat de côtes) shine in 3-hour slow braises.",
    "lambNoteAr": "لكستليتة الخروف اللبنانية الأشهر: انظر تبويب «خروف» ← كستليتة غنم (Côtelettes d’agneau).",
    "lambNoteEn": "For iconic Lebanese lamb chops: see Lamb tab → Lamb Rack & Chops (Côtelettes d’agneau).",
    "italianName": "Costine / Biancostato di manzo (Agnello/Vitello: Costolette)",
    "italianOrderShort": "Costine / Biancostato / Costolette",
    "italianOrderPhrase": "Buongiorno! Vorrei del Biancostato / Costine di manzo per brasare lentamente, oppure delle Costolette di vitello/agnello per la griglia.",
    "cowRegionIt": "Costata (alto) e Biancostato (costine basse)"
  },
  {
    "id": "mawzat",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_mawzat",
    "lebaneseAr": "موزات",
    "lebanesePhonetic": "Mawzat (Moza)",
    "lebaneseNoteAr": "«الموزات» تسمية معروفة جداً في لبنان (موزات غنم أو موزات عجل/بقر)، وهي ملكة الملوخية والفتة والشاكرية والطبخ البطيء.",
    "lebaneseNoteEn": "\"Mawzat\" (shanks) is the beloved Lebanese cut for Molokhia, Shakriyeh, Fattah, and festive rice dishes—melt-in-your-mouth tender after slow simmering.",
    "frenchName": "Jarret de bœuf / Gîte (Agneau : Souris d’agneau)",
    "frenchOrderShort": "Jarret de bœuf (avec ou sans os) / Gîte",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Jarret de bœuf (coupé en tranches avec l’os à moelle façon osso buco, ou désossé en morceaux pour mijoter). Pour l’agneau : des Souris d’agneau.",
    "englishName": "Beef / Veal / Lamb Shank (Osso Buco)",
    "cowZones": [
      "shank_front",
      "shank_hind"
    ],
    "cowRegionAr": "الساق الأمامية والخلفية (فوق الركبة وأسفلها)",
    "cowRegionFr": "Jarret avant & arrière (Gîte)",
    "cowRegionEn": "Fore & Hind Shank (Lower Legs)",
    "descriptionAr": "لحم الساق الغني جداً بالكولاجين والأنسجة الضامة ونخاع العظم؛ قاسٍ وهو نيء لكنه يتحول عند الطبخ البطيء إلى لحم يذوب ذوباناً ومرق حريري كثيف.",
    "descriptionEn": "Lower leg muscle packed with collagen, connective tissue, and bone marrow—tough raw, yet transforms into spoon-tender meat and silky gelatin-rich broth when braised.",
    "butcherLookAr": "مقطع دائري سميك يتوسطه عظم دائري مملوء بالنخاع، وتحيط به عضلات داكنة مفصولة بأشرطة بيضاء لامعة (كولاجين يتحول لجيلاتين بالطبخ).",
    "butcherLookEn": "Thick round cross-cut steaks with a central marrow bone ringed by dark ruby muscle sections laced with translucent white collagen bands.",
    "tenderness": 2,
    "fatLevel": 2,
    "cookTimeAr": "بطيء (2–3 ساعات / 45 د ضغط)",
    "cookTimeEn": "Slow (2–3h / 45 min pressure)",
    "methods": [
      "stew",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "ملوخية لبنانية ورق بالموزات والكزبرة والثوم",
        "nameEn": "Lebanese Leaf Molokhia with Shanks",
        "tagAr": "لبناني",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "موزات مسلوقة مع أرز شرقي بالمكسرات والقرفة (أوزي)",
        "nameEn": "Braised Shanks over Spiced Rice & Nuts",
        "tagAr": "عزائم",
        "tagEn": "Festive",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فتة موزات باللبن والثوم والصنوبر والخبز المحمص",
        "nameEn": "Mawzat Fattah with Garlic Yogurt",
        "tagAr": "فتة",
        "tagEn": "Fattah",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شاكرية (لبن مطبوخ بالموزات مع أرز بالشعيرية)",
        "nameEn": "Shakriyeh (Yogurt Stew with Shanks)",
        "tagAr": "لبن",
        "tagEn": "Yogurt Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "مغربية باللحمة والموزات والحمص والبصل الصغير",
        "nameEn": "Lebanese Moghrabieh with Shanks",
        "tagAr": "لبناني",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة فاصوليا عريضة أو بامية بالموزات",
        "nameEn": "Broad Bean or Okra Stew with Shanks",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أوسوبوكو إيطالي/فرنسي مع نخاع العظم (Osso Buco)",
        "nameEn": "Braised Osso Buco with Marrow",
        "tagAr": "عالمي",
        "tagEn": "Classic",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "أوسوبوكو ألا ميلانيزي مع غريمولاتا وريزوتو بالزعفران",
        "nameEn": "Ossobuco alla Milanese con Risotto allo Zafferano",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "سبيتساتينو موزات بالبطاطا والبازيلا (Spezzatino di muscolo)",
        "nameEn": "Spezzatino di Muscolo con Patate e Piselli",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "لا ترمِ عظم النخاع! اطلب من الجزار تقطيع الـ Jarret بعظمه (tranches avec l’os) لأن النخاع والكولاجين هما سر دسامة وطعم الملوخية والفتة.",
    "tipsEn": "Keep the marrow bone! Ask for bone-in cross-cut slices (\"Jarret avec l’os\")—the marrow and collagen are the secret to silky Lebanese Molokhia and Fattah broth.",
    "lambNoteAr": "لموزات الغنم الكاملة: انظر تبويب «خروف» ← موزات غنم (Souris d’agneau).",
    "lambNoteEn": "For whole lamb shanks: see Lamb tab → Lamb Shanks (Souris d’agneau).",
    "italianName": "Ossobuco / Geretto / Muscolo di manzo (o di vitello)",
    "italianOrderShort": "Ossobuco / Geretto (con o senza osso)",
    "italianOrderPhrase": "Buongiorno! Vorrei degli Ossobuchi (Geretto tagliato a fette spesse con l’osso e il midollo) — oppure del Muscolo a pezzi per spezzatino.",
    "cowRegionIt": "Geretto / Muscolo anteriore e posteriore"
  },
  {
    "id": "kitef",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_kitef",
    "lebaneseAr": "كتف",
    "lebanesePhonetic": "Kitef (Ketef)",
    "lebaneseNoteAr": "«الكتف» قطعة أساسية في المطبخ اللبناني للطبخ البطيء وصواني الفرن واليخاني، وللكتف الخاروف مكانة خاصة في العزائم.",
    "lebaneseNoteEn": "\"Kitef\" (shoulder) is a Lebanese kitchen staple for tender slow-cooked stews, oven roasts, and richly flavored braises.",
    "frenchName": "Épaule / Paleron / Macreuse (Agneau : Épaule d’agneau)",
    "frenchOrderShort": "Paleron / Macreuse / Épaule",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Paleron ou de la Macreuse (dans l’épaule de bœuf), en morceaux ou entier pour mijoter / rôtir lentement. (Pour l’agneau : une Épaule d’agneau).",
    "englishName": "Beef Chuck / Shoulder / Blade Roast",
    "cowZones": [
      "shoulder"
    ],
    "cowRegionAr": "الكتف الأمامي (اللوح والزند العلوي)",
    "cowRegionFr": "Épaule — Paleron, Macreuse, Jumeau",
    "cowRegionEn": "Chuck / Shoulder",
    "descriptionAr": "قطعة لحم غنية بالنكهة ومتوازنة بين اللحم والدهن والكولاجين؛ تُباع كاملة للشوي البطيء بالفرن أو مقطعة لليخاني والطواجن.",
    "descriptionEn": "Richly flavorful working shoulder muscle with ideal marbling and collagen—fantastic whole for slow oven roasting or cubed for hearty stews.",
    "butcherLookAr": "قطعة سميكة بلون أحمر عميق يتخللها خيط جيلاتيني أبيض واضح في المنتصف (خاصة في الـ Paleron) وتعريقات دهن ناعمة تعطي طراوة هائلة بعد السلق.",
    "butcherLookEn": "Thick, richly colored beef roast with nice marbling and a signature thin translucent white collagen line through the center (in Paleron) that melts when braised.",
    "tenderness": 3,
    "fatLevel": 3,
    "cookTimeAr": "بطيء (1.5–3 ساعات)",
    "cookTimeEn": "Slow (1.5–3 hours)",
    "methods": [
      "stew",
      "roast",
      "mince"
    ],
    "dishes": [
      {
        "nameAr": "كتف محمر بالفرن على نار هادية مع بطاطا وبصل وروزماري",
        "nameEn": "Slow-Roasted Shoulder with Potatoes & Herbs",
        "tagAr": "فرن",
        "tagEn": "Oven",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخاني لبنانية (يخنة فاصوليا، لوبيا، يقطين، سبانخ، بطاطا)",
        "nameEn": "Everyday Lebanese Stews (Beans, Pumpkin, Potato)",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة لحمة بالبصل والبهار السبعة (طاجن)",
        "nameEn": "Spiced Onion & Beef Braise",
        "tagAr": "طاجن",
        "tagEn": "Braise",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "بيف بورغينيون فرنسي (Bœuf Bourguignon)",
        "nameEn": "French Bœuf Bourguignon",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "لحم مفتت طري للسندويشات (Pulled Beef)",
        "nameEn": "Slow-Braised Pulled Beef",
        "tagAr": "فرن",
        "tagEn": "Slow Cook",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "فرم الكتف مع نسبة دهن للكفتة والبرغر",
        "nameEn": "Custom Grind for Juicy Kafta & Burgers",
        "tagAr": "مفروم",
        "tagEn": "Grind",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "برازاتو إيطالي مطبوخ ببطء على الطريقة البيدمونتية (Brasato)",
        "nameEn": "Brasato di Cappello del Prete con Polenta",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "ستراكوتو توسكاني معكرونة راغو (Stracotto alla toscana)",
        "nameEn": "Stracotto alla Toscana",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "في فرنسا، قطعة «Paleron» (قلب الكتف) هي جوهرة خفية لليخاني اللبنانية! تذوب بعد ساعتين دون أن تتفتت أو تنشف، وثمنها معقول جداً.",
    "tipsEn": "In France, \"Paleron\" (center chuck blade) is a hidden gem for Lebanese stews—it becomes fork-tender after 2 hours without ever drying out.",
    "lambNoteAr": "للكتف الغنم بالفرن: انظر تبويب «خروف» ← كتف خروف (Épaule d’agneau).",
    "lambNoteEn": "For lamb shoulder: see Lamb tab → Lamb Shoulder (Épaule d’agneau).",
    "italianName": "Cappello del prete / Spalla / Fusello",
    "italianOrderShort": "Cappello del prete (per brasato)",
    "italianOrderPhrase": "Buongiorno! Vorrei del Cappello del prete (nella spalla di manzo), intero o a pezzi per fare un brasato o spezzatino lento.",
    "cowRegionIt": "Spalla — Cappello del prete / Fusello"
  },
  {
    "id": "basses_cotes",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_basses_cotes",
    "lebaneseAr": "الضلع العريض / بين الكتف والظهر (باس كوت)",
    "lebanesePhonetic": "Basses-Côtes / Chuck Eye",
    "lebaneseNoteAr": "في الجزارة الفرنسية الـ «Basses-côtes» تقع مباشرة بين الكتف والانتركوت؛ قطعة مدهنة ورخيصة نسبياً، ممتازة لليخاني اللبنانية الدسمة، السلق، وفرم البرغر والكفتة!",
    "lebaneseNoteEn": "Sitting right between the shoulder and ribeye, French \"Basses-côtes\" (Chuck Eye) is richly marbled and budget-friendly—ideal for Lebanese stews, rich minced meat, and juicy burgers.",
    "frenchName": "Basses-côtes de bœuf",
    "frenchOrderShort": "Basses-côtes (en morceaux / à hacher)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Basses-côtes de bœuf bien persillées (coupées en cubes pour un mijoté / pot-au-feu, ou hachées pour des burgers et kafta).",
    "englishName": "Chuck Eye / Fore-Rib Chuck",
    "cowZones": [
      "shoulder",
      "rib"
    ],
    "cowRegionAr": "أول 5 أضلاع بين الكتف والانتركوت",
    "cowRegionFr": "Basses-côtes (entre Collier et Entrecôte)",
    "cowRegionEn": "Upper Chuck / Chuck Eye (Ribs 1–5)",
    "descriptionAr": "لحم طري نسبياً ومُعرق بسخاء بالدهن؛ يعطي طراوة فائقة في اليخاني والطواجن، وهو السر الفرنسي لأطيب برغر وكفتة طرية.",
    "descriptionEn": "Generously marbled chuck-rib cut that stays succulent in long stews and yields ultra-juicy custom ground beef for burgers and Kafta.",
    "butcherLookAr": "قطعة سميكة متعددة العضلات بلون أحمر داكن، تخترقها خطوط واضحة من الدهن الأبيض الكريمي تشبه الانتركوت لكنها أكثر تشعباً.",
    "butcherLookEn": "Thick, richly colored multi-muscle slab laced with generous white marbling veins—resembling a rustic cousin of the Ribeye.",
    "tenderness": 3,
    "fatLevel": 4,
    "cookTimeAr": "يخنة (2 ساعة) / مفروم (سريع)",
    "cookTimeEn": "Stew (2h) / Ground (fast)",
    "methods": [
      "stew",
      "mince",
      "grill"
    ],
    "dishes": [
      {
        "nameAr": "يخنة بطاطا أو فاصوليا أو لوبيا دسمة باللحمة",
        "nameEn": "Rich Lebanese Tomato & Bean Stews",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أطيب لحمة مفرومة للبرغر البيتي والكفتة المشوية",
        "nameEn": "Ultimate Custom Grind for Burgers & Kafta",
        "tagAr": "كفتة/برغر",
        "tagEn": "Grind",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "طاجن لحمة بالبصل والفطر والبهار السبعة",
        "nameEn": "Slow-Braised Spiced Onion Beef Tagine",
        "tagAr": "طاجن",
        "tagEn": "Braise",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "بوت أو فو وبورغينيون فرنسي أصيل",
        "nameEn": "French Pot-au-Feu & Bourguignon",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "راغو نابوليتانو التقليدي بصلصة البندورة الطويلة (Ragù napoletano)",
        "nameEn": "Ragù Napoletano della Domenica",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "لا جينوفيزي النابولية بالبصل المكرمل (Pasta alla Genovese)",
        "nameEn": "Ragù alla Genovese (Slow Onion Beef Sauce)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "إذا أردت برغر أو كفتة مشوية لا تنشف أبداً، اطلب من الجزار الفرنسي أن يفرم لك «Basses-côtes» مع قليل من الـ «Paleron» — توازن مثالي للدهن والنكهة!",
    "tipsEn": "For burgers or grilled Kafta that stay insanely juicy, ask the French butcher to freshly grind Basses-côtes—naturally right around 18–20% fat!",
    "italianName": "Reale / Taglio reale (Copertina / Spalla alta)",
    "italianOrderShort": "Reale di manzo (marezzato)",
    "italianOrderPhrase": "Buongiorno! Vorrei del Reale di manzo ben marezzato (a cubetti per ragù / spezzatino, oppure macinato per burger).",
    "cowRegionIt": "Reale (tra collo e costata)"
  },
  {
    "id": "raqabeh",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_raqabeh",
    "lebaneseAr": "الرقبة",
    "lebanesePhonetic": "Al-Raqabeh (Ra2beh)",
    "lebaneseNoteAr": "«الرقبة» باللبناني (رقبة عجل أو رقبة خاروف) هي الخيار الأول لمرق السلق الغني والشوربات واليخاني الاقتصادية اللذيذة.",
    "lebaneseNoteEn": "\"Al-Raqabeh\" (neck) is the Lebanese favorite for rich, deeply flavored soup broths, slow stews, and tender braised dishes.",
    "frenchName": "Collier de bœuf (Agneau : Collier d’agneau)",
    "frenchOrderShort": "Collier de bœuf (en morceaux / avec os)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Collier de bœuf (coupé en gros morceaux pour un bouillon ou un mijoté). Pour l’agneau : du Collier d’agneau.",
    "englishName": "Beef Neck / Chuck Neck",
    "cowZones": [
      "neck"
    ],
    "cowRegionAr": "الرقبة (أمام الكتف مباشرة)",
    "cowRegionFr": "Collier",
    "cowRegionEn": "Neck",
    "descriptionAr": "لحم الرقبة المتداخل مع الدهن والنسيج الضام (والعظم أحياناً)؛ يعطي أغنى مرق لحم على الإطلاق ويصبح فائق الطراوة في الطهي البطيء.",
    "descriptionEn": "Hard-working neck muscle rich in fat seams, connective tissue, and optional bone—creates the richest meat stock and meltingly tender stews.",
    "butcherLookAr": "قطع سميكة بلون أحمر داكن غير منتظمة الشكل مع خطوط دهن بيضاء وعروق واضحة بين العضلات؛ تبدو متماسكة وصلبة قبل الطبخ.",
    "butcherLookEn": "Hearty dark-red irregular chunks streaked with marbled fat and connective seams—firm raw, deeply tender after slow simmering.",
    "tenderness": 2,
    "fatLevel": 3,
    "cookTimeAr": "بطيء (2–3 ساعات)",
    "cookTimeEn": "Slow (2–3 hours)",
    "methods": [
      "stew",
      "mince"
    ],
    "dishes": [
      {
        "nameAr": "سلق للحصول على أغنى مرق لحم للشوربات والأرز",
        "nameEn": "Rich Homemade Beef Broth & Stock",
        "tagAr": "مرق",
        "tagEn": "Broth",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة بطاطا ولحمة لبنانية بالبندورة والكزبرة",
        "nameEn": "Lebanese Beef & Potato Tomato Stew",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فاصوليا يابسة باللحمة مع أرز بالشعيرية",
        "nameEn": "White Bean Stew (Fasolia Yabseh) with Rice",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شوربة خضار أو عدس أو فريكة بمرق الرقبة",
        "nameEn": "Freekeh or Vegetable Soup with Neck Broth",
        "tagAr": "شوربة",
        "tagEn": "Soup",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "رقبة مطبوخة ببطء في طنجرة الضغط مع بصل وبهار حب",
        "nameEn": "Pressure-Cooked Spiced Neck Braise",
        "tagAr": "طبخ بطيء",
        "tagEn": "Slow Cook",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فرم الرقبة لصنع أطيب لحمة مفرومة للبرغر والكفتة",
        "nameEn": "Ground Neck for Rich Kafta & Burgers",
        "tagAr": "مفروم",
        "tagEn": "Grind",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "بيبوزو توسكاني بالفلفل الأسود الحب (Peposo dell’Impruneta)",
        "nameEn": "Peposo dell’Impruneta (Tuscan Peppercorn Stew)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "مرق لحم إيطالي تقليدي للتورتيليني (Brodo di carne)",
        "nameEn": "Brodo di Carne Tradizionale per Tortellini",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "قشط الزفرة (الرغوة) في أول ١٠ دقائق من السلق ثم إضافة بصلة، ورق غار، عود قرفة، وحب هال يعطيك مرقاً ذهبياً صافياً لكل الطبخات.",
    "tipsEn": "Skim the foam during the first 10 minutes of simmering, then add onion, bay leaf, cinnamon stick, and cardamom for crystal-clear golden Lebanese broth.",
    "lambNoteAr": "لرقبة الخروف: انظر تبويب «خروف» ← رقبة خروف (Collier d’agneau).",
    "lambNoteEn": "For lamb neck: see Lamb tab → Lamb Neck (Collier d’agneau).",
    "italianName": "Collo di manzo",
    "italianOrderShort": "Collo di manzo (per brodo / spezzatino)",
    "italianOrderPhrase": "Buongiorno! Vorrei del Collo di manzo a pezzi grossi per fare un brodo ricco o uno spezzatino lungo.",
    "cowRegionIt": "Collo"
  },
  {
    "id": "mafroumeh",
    "animal": "beef",
    "fromSheet": true,
    "imageKey": "cut_mafroumeh",
    "lebaneseAr": "لحمة مفرومة (للطبخ وللكفتة)",
    "lebanesePhonetic": "Lahmeh Mafroumeh / Kafta",
    "lebaneseNoteAr": "في لبنان نميّز بوضوح بين «مفرومة خشنة» (للأرز على لحمة، حشوة الكبة، والمحاشي) و«مفرومة ناعمة مدهنة» (للكفتة والصفيحة). وتختلف تماماً عن «الهبرة» الخالية من الدهن!",
    "lebaneseNoteEn": "In Lebanon we distinguish coarse mince (\"Kheshneh\" for stuffed veg, kibbeh filling & spiced rice) from finer 15–20% fat mince (\"Na’meh\" for Kafta & Sfiha)—completely distinct from fat-free Habra!",
    "frenchName": "Viande hachée (15% à 20% de matières grasses)",
    "frenchOrderShort": "Viande hachée 15% MG (Collier / Bavette)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais de la viande de bœuf hachée fraîchement avec environ 15% de matières grasses (20% pour des brochettes de kafta) — hachée gros pour farcir, ou fin pour des boulettes/kafta.",
    "englishName": "Ground / Minced Beef (85/15 or 80/20)",
    "cowZones": [
      "shoulder",
      "neck",
      "brisket",
      "flank"
    ],
    "cowRegionAr": "خليط الكتف والرقبة والصدر والبطن (بنسبة دهن ١٥–٢٠٪)",
    "cowRegionFr": "Collier, Basses-côtes, Bavette, Tendron (15% MG)",
    "cowRegionEn": "Chuck, Neck, Brisket & Flank trim (15–20% fat)",
    "descriptionAr": "لحم مفروم طازج بنسبة دهن معتدلة (١٥٪ للطبخ والمحاشي، أو ٢٠٪ للكفتة المشوية) ليظل طرياً وغنياً بالنكهة ولا يجف أثناء الطبخ.",
    "descriptionEn": "Freshly ground beef with balanced 15% fat (for everyday cooking & stuffings) or 20% fat (for juicy charcoal-grilled Kafta and burgers).",
    "butcherLookAr": "خيوط لحم أحمر طازج متوسطة الخشونة تتوزع فيها نقاط بيضاء واضحة من الدهن الطبيعي (على عكس الهبرة الحمراء الصافية تماماً).",
    "butcherLookEn": "Fresh crimson minced strands visibly speckled with natural white fat flecks (clearly different from the pure fat-free red paste of Habra).",
    "tenderness": 4,
    "fatLevel": 3,
    "cookTimeAr": "سريع (8–15 دقيقة)",
    "cookTimeEn": "Quick (8–15 min)",
    "methods": [
      "mince",
      "grill",
      "pan",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "كفتة لبنانية مشوية على الفحم (بالبقدونس والبصل والبهار)",
        "nameEn": "Lebanese Charcoal Kafta Skewers",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "صينية كفتة بالبطاطا والبندورة أو بالطحينة",
        "nameEn": "Baked Kafta Tray (Tomato or Tahini)",
        "tagAr": "فرن",
        "tagEn": "Oven",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "محاشي (كوسا محشي، ورق عنب، شيخ المحشي)",
        "nameEn": "Stuffed Zucchini, Vine Leaves & Sheikh el-Mahshi",
        "tagAr": "محاشي",
        "tagEn": "Stuffed",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "صفيحة بعلبكية ولحم بعجين",
        "nameEn": "Baalbek Sfiha & Lahm Bi Ajin",
        "tagAr": "معجنات",
        "tagEn": "Pastries",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "حشوة الكبة المقلية والكبة بالصينية والشيشبرك",
        "nameEn": "Kibbeh Filling & Shish Barak",
        "tagAr": "كبة",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أرز على لحمة (مع صنوبر ولوز وقرفة) وداوود باشا",
        "nameEn": "Spiced Beef Rice (Hashweh) & Dawood Basha",
        "tagAr": "لبناني",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سبانخ باللحمة المفرومة / بولونيز / برغر بيتي",
        "nameEn": "Spinach Stew / Bolognese / Homemade Burgers",
        "tagAr": "يومي",
        "tagEn": "Everyday",
        "lebanese": true,
        "italian": true
      },
      {
        "nameAr": "راغو ألا بولونيزي مع تالياتيلي أو لازانيا (Ragù alla bolognese)",
        "nameEn": "Ragù alla Bolognese & Lasagne",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "بولبيتي إيطالية بصلصة البندورة (Polpette al sugo)",
        "nameEn": "Polpette al Sugo (Italian Meatballs)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "بولبيتون محشي بالفرن (Polpettone ripieno)",
        "nameEn": "Polpettone all’Italiana",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "في السوبرماركت الفرنسي غالباً ما يبيعون «5% MG» (قليل الدهن جداً)، وهذا يجعل الكفتة واللحم بعجين ناشفة! اطلب دائماً من الجزار «15% de matières grasses» (أو اخلط معه قليلاً من لحم الغنم المدهن للكفتة).",
    "tipsEn": "French supermarkets default to 5% fat mince, which makes dry Kafta and Sfiha! Always ask the butcher for 15% fat (\"15% MG\")—or blend 70% beef + 30% lamb for authentic Lebanese Kafta.",
    "italianName": "Carne macinata / Tritata di manzo (15% grasso)",
    "italianOrderShort": "Macinato di manzo (non troppo magro)",
    "italianOrderPhrase": "Buongiorno! Vorrei del macinato fresco di manzo con circa il 15% di grasso (non troppo magro, ideale per ragù o polpette).",
    "cowRegionIt": "Spalla, Collo, Pancia (tritato 15% grasso)"
  },
  {
    "id": "brisket",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_brisket",
    "lebaneseAr": "صدر البقر / بريسكت (الزور / القَصّ)",
    "lebanesePhonetic": "Sader / Brisket (Zor)",
    "lebaneseNoteAr": "يُعرف في لبنان باسم «صدر البقر» أو «الزور» أو «بريسكت» في مطاعم المشاوي الحديثة (وفي مصر يُسمى «الدوش»). مثالي للطبخ البطيء جداً والتدخين.",
    "lebaneseNoteEn": "Called \"Sader\", \"Zor\", or \"Brisket\" in Lebanon (Egypt calls it \"Dosh\"). Ideal for low-and-slow roasting, rich pot-au-feu, and juicy burger blends.",
    "frenchName": "Poitrine de bœuf (Gros bout / Milieu de poitrine)",
    "frenchOrderShort": "Poitrine de bœuf (entière ou en morceaux)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais de la Poitrine de bœuf (entière pour cuire longuement au four / fumoir, ou en morceaux pour pot-au-feu et mijoté).",
    "englishName": "Beef Brisket",
    "cowZones": [
      "brisket"
    ],
    "cowRegionAr": "الصدر السفلي (بين الساقين الأماميتين)",
    "cowRegionFr": "Poitrine / Tendron",
    "cowRegionEn": "Brisket (Lower Chest)",
    "descriptionAr": "قطعة صدر مسطحة ذات طبقات غنية من اللحم والدهن والكولاجين؛ تتحمل الطهي لساعات طويلة فتصبح عصارية ومفككة النكهة.",
    "descriptionEn": "Flat chest cut layered with rich meat, fat cap, and collagen—built for multi-hour slow cooking, braising, or smoking until buttery soft.",
    "butcherLookAr": "قطعة عريضة ومسطحة ذات ألياف طولية واضحة، وتظهر على جانبها طبقة دهن كريمي أبيض سميكة نسبياً مع طبقات لحم أحمر متداخلة.",
    "butcherLookEn": "Wide, flat rectangular slab with distinct long grain fibers and a generous layer of creamy white fat across the top and between muscle layers.",
    "tenderness": 2,
    "fatLevel": 4,
    "cookTimeAr": "بطيء جداً (3–6 ساعات)",
    "cookTimeEn": "Low & slow (3–6 hours)",
    "methods": [
      "roast",
      "stew",
      "mince"
    ],
    "dishes": [
      {
        "nameAr": "بريسكت بالفرن على نار هادية بالبهار والتدخين",
        "nameEn": "Slow-Roasted / Smoked Beef Brisket",
        "tagAr": "فرن",
        "tagEn": "Slow Roast",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "بوت أو فو فرنسي (Pot-au-feu) ومرق غني دسم",
        "nameEn": "French Pot-au-Feu & Rich Broth",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "يخنة ملفوف أو فاصوليا يابسة بالصدر المدهن",
        "nameEn": "Cabbage or White Bean Stew with Brisket",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سلق بالبصل والبهار السبعة للأرز الشرقي والفتة",
        "nameEn": "Simmered Brisket for Spiced Rice & Fattah",
        "tagAr": "لبناني",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فرم الصدر مع الهبرة لصنع أطيب برغر أو كفتة طرية",
        "nameEn": "Blended with Lean Beef for Juicy Burgers/Kafta",
        "tagAr": "مفروم",
        "tagEn": "Grind",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "بوليتو ميستو بيدمونتي مع سالسا فيردي (Bollito misto)",
        "nameEn": "Bollito Misto Piemontese con Salsa Verde",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "بونتا دي بيتو مطبوخة ببطء بالأعشاب (Punta di petto brasata)",
        "nameEn": "Punta di Petto Brasata alle Erbe",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "قَطّع البريسكت دائماً عكس اتجاه الألياف (Contre le fil) بعد نضجه، وإلا بدا قاسياً حتى لو كان مطبوخاً جيداً.",
    "tipsEn": "Always slice cooked brisket against the grain (\"contre le fil\") so every bite melts effortlessly.",
    "italianName": "Punta di petto (Petto di manzo)",
    "italianOrderShort": "Punta di petto (per bollito / brasato)",
    "italianOrderPhrase": "Buongiorno! Vorrei della Punta di petto di manzo (intera per cottura lenta al forno, o a pezzi per bollito misto).",
    "cowRegionIt": "Punta di petto"
  },
  {
    "id": "bavette",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_bavette",
    "lebaneseAr": "البطن / سفاق (بافيت — Bavette)",
    "lebanesePhonetic": "Baten / Sifaq / Bavette",
    "lebaneseNoteAr": "تُعرف عند اللحام اللبناني بـ «لحمة البطن» أو «السفاق» (وهي قطعة شهيرة جداً عند الجزار الفرنسي باسم «Bavette» بسعر معقول وطعم لحم قوي).",
    "lebaneseNoteEn": "Called \"Lahmet el-Baten\" or \"Sifaq\" at Lebanese butchers—and one of the most celebrated everyday bistro steaks in France (\"Bavette\").",
    "frenchName": "Bavette d’aloyau / Bavette de flanchet",
    "frenchOrderShort": "Bavette d’aloyau (tendre pour poêler)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais une belle Bavette d’aloyau (bien tendre, pour saisir rapidement à la poêle ou couper en lanières pour fajitas).",
    "englishName": "Flank Steak / Bavette",
    "cowZones": [
      "flank"
    ],
    "cowRegionAr": "البطن والخاصرة (أسفل الظهر)",
    "cowRegionFr": "Bavette d’aloyau / Flanchet",
    "cowRegionEn": "Flank & Bottom Sirloin",
    "descriptionAr": "قطعة مسطحة ذات ألياف طويلة واضحة ونكهة لحمية مركّزة جداً؛ رائعة للشوي السريع على نار حامية أو التقطيع شرائح رفيعة للتشويح والفاهيتا.",
    "descriptionEn": "Flat, long-grained abdominal cut packed with deep beefy flavor—fantastic for high-heat searing, French bistro steaks, fajitas, and shawarma strips.",
    "butcherLookAr": "شريحة مسطحة غير متساوية السماكة، تتميز بألياف لحمية طويلة ومتوازية بارزة للعين ولون أحمر غني مع خيوط دهن رقيقة بين الألياف.",
    "butcherLookEn": "Flat, slightly irregular cut instantly recognizable by its long, prominent parallel muscle fibers and deep ruby color with thin fat threads.",
    "tenderness": 3,
    "fatLevel": 2,
    "cookTimeAr": "سريع جداً (3–5 دقائق)",
    "cookTimeEn": "Very fast (3–5 min)",
    "methods": [
      "pan",
      "grill"
    ],
    "dishes": [
      {
        "nameAr": "بافيت مشوية بصلصة البصل/الكراث (Bavette à l’échalote)",
        "nameEn": "French Bistro Bavette à l’Échalote",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "فاهيتا لحم لبنانية (شرائح رفيعة مع فليفلة وبصل)",
        "nameEn": "Beef Fajitas with Peppers & Onions",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شاورما لحم غنية بالطعم (تُقطع رفيعة عكس الألياف)",
        "nameEn": "Flavorful Pan-Seared Beef Shawarma",
        "tagAr": "شاورما",
        "tagEn": "Shawarma",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "لحم ستير فراي بالخضار والصويا والزنجبيل",
        "nameEn": "Beef & Vegetable Stir-Fry",
        "tagAr": "سريع",
        "tagEn": "Stir-Fry",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "شرحات مشوية متبلة بالحامض والزيت والثوم والكمون",
        "nameEn": "Marinated Grilled Flank Slices",
        "tagAr": "مشاوي",
        "tagEn": "Grill",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "بافيتا مشوية ومقطعة شرائح بزيت الزيتون والليمون (Tagliata di bavetta)",
        "nameEn": "Tagliata di Bavetta con Olio Nuovo e Limone",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "القاعدة الذهبية للبافيت: شوي سريع على نار عالية (لا تطبخها Well-done)، ثم تقطيعها شرائح رفيعة بزاوية مائلة عكس اتجاه الألياف الطويلة.",
    "tipsEn": "Golden rule of Bavette: sear hot and fast (medium-rare max), rest 5 minutes, and slice thinly at an angle AGAINST the long grain.",
    "italianName": "Bavetta / Pancia / Spinacino",
    "italianOrderShort": "Bavetta di manzo (per griglia / tagliata)",
    "italianOrderPhrase": "Buongiorno! Vorrei una bella Bavetta di manzo tenera, per scottare velocemente sulla griglia o in padella.",
    "cowRegionIt": "Pancia / Bavetta (fianco)"
  },
  {
    "id": "onglet",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_onglet",
    "lebaneseAr": "أونغليه وهامب — «قطع الجزار السرية»",
    "lebanesePhonetic": "Onglet & Hampe (Boucher)",
    "lebaneseNoteAr": "في فرنسا تُسمى «Morceaux du boucher» لأن الجزارين كانوا يحتفظون بها لأنفسهم لطعمها الاستثنائي! ممتازة للفاهيتا والشاورما والستيك السريع.",
    "lebaneseNoteEn": "Called \"Morceaux du boucher\" (Butcher’s Cuts) in France because butchers traditionally kept them for themselves! Intensely beefy for searing, fajitas, and shawarma.",
    "frenchName": "Onglet de bœuf / Hampe de bœuf",
    "frenchOrderShort": "Onglet ou Hampe (morceaux du boucher)",
    "frenchOrderPhrase": "Bonjour ! Auriez-vous de l’Onglet de bœuf ou de la Hampe bien tendre et dénervée (pour saisir à feu vif) ?",
    "englishName": "Hanger Steak (Onglet) & Skirt Steak (Hampe)",
    "cowZones": [
      "flank"
    ],
    "cowRegionAr": "الحجاب الحاجز وباطن البطن (قطعة نادرة جداً في كل عجل)",
    "cowRegionFr": "Onglet & Hampe (Morceaux du boucher)",
    "cowRegionEn": "Diaphragm / Hanger & Skirt",
    "descriptionAr": "قطعتان نادرتان جداً في العجل، ذات ألياف سميكة مفتوحة ونكهة لحمية هي الأغنى والأقوى في الذبيحة كلها، وتتشرب التتبيلة كالإسفنجة.",
    "descriptionEn": "Rare, loosely grained diaphragm cuts delivering the deepest, most savory beef flavor on the cow—soaks up marinades like a sponge.",
    "butcherLookAr": "قطعتان ممدودتان وسميكتان بلون أحمر داكن قريب من الكرز، وألياف عضلية عريضة وبارزة جداً (في الـ Onglet يمر عصب وسطي رفيع يزيله الجزار).",
    "butcherLookEn": "Long, dark cherry-red cuts with dramatic coarse open grain fibers (Onglet has a thin central membrane the butcher trims out).",
    "tenderness": 4,
    "fatLevel": 2,
    "cookTimeAr": "سريع جداً (2–4 دقائق)",
    "cookTimeEn": "Very fast (2–4 min)",
    "methods": [
      "pan",
      "grill"
    ],
    "dishes": [
      {
        "nameAr": "أونغليه مقلي بالزبدة والكراث (كلاسيك باريسي)",
        "nameEn": "Parisian Onglet à l’Échalote",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "فاهيتا وشرائح سريعة متبلة بالحامض والثوم والسبع بهارات",
        "nameEn": "Marinated Lebanese-Spiced Beef Fajitas",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شاورما منزلية غنية النكهة على الصاج",
        "nameEn": "Ultra-Flavorful Skillet Beef Shawarma",
        "tagAr": "شاورما",
        "tagEn": "Shawarma",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "ستيك مشوي سريع على الفحم مقطع شرائح عكس الألياف",
        "nameEn": "Charcoal-Seared Sliced Hanger/Skirt Steak",
        "tagAr": "مشاوي",
        "tagEn": "Grill",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "لومباتيلو مشوي سريع مع روزماري وثوم (Lombatello alla brace)",
        "nameEn": "Lombatello alla Brace con Rosmarino",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "ستراتشيتي ديافراما بالبندورة والريحان",
        "nameEn": "Straccetti di Diaframma al Basilico",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "تُطهى سريعة جداً على نار مشتعلة (Bleu أو Saignant) وتُقطع دائماً عكس الألياف. لأن العجل فيه قطعة أونغليه واحدة فقط، اسأل الجزار عنها مبكراً!",
    "tipsEn": "There is only one Onglet per cow! Cook blazing hot and fast (rare to medium-rare) and always slice thinly across the grain.",
    "italianName": "Lombatello / Diaframma (Tagli del macellaio)",
    "italianOrderShort": "Lombatello o Diaframma",
    "italianOrderPhrase": "Buongiorno! Avrebbe del Lombatello o del Diaframma di manzo ben pulito, da cuocere veloce sulla brace?",
    "cowRegionIt": "Diaframma / Lombatello"
  },
  {
    "id": "joues",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_joues",
    "lebaneseAr": "خدود العجل (لحمة الخد)",
    "lebanesePhonetic": "Khdoud el-Ejel (Joues)",
    "lebaneseNoteAr": "في فرنسا تُعدّ «Joues de bœuf» من أفخر قطع الطبخ البطيء على الإطلاق؛ وتتفوق أحياناً على الموزات في الطراوة والجيلاتين لليخاني والفتة اللبنانية!",
    "lebaneseNoteEn": "A cult favorite in French kitchens (\"Joues de bœuf\") that rivals Mawzat in melt-in-the-mouth collagen richness for Lebanese stews, Molokhia, and Fattah!",
    "frenchName": "Joues de bœuf (ou Joues de veau)",
    "frenchOrderShort": "Joues de bœuf parées (pour mijoter)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Joues de bœuf (ou de veau) bien parées, pour faire un mijoté lent.",
    "englishName": "Beef / Veal Cheeks",
    "cowZones": [
      "head"
    ],
    "cowRegionAr": "الخد / الوجنتان (منطقة الرأس)",
    "cowRegionFr": "Joues de bœuf / de veau",
    "cowRegionEn": "Cheeks (Head)",
    "descriptionAr": "عضلة خالية من العظم غنية بالكولاجين الطبيعي؛ قاسية نيئة لكنها بعد ساعتين ونصف من الطبخ الهادئ تُؤكل بالملعقة وتذوب كالزبدة.",
    "descriptionEn": "Boneless facial muscle dense with natural collagen—firm when raw, yet turns spoon-tender and velvety after 2.5–3 hours of gentle braising.",
    "butcherLookAr": "وسادتان دائريتان سميكتان بلون أحمر خمري داكن تتخللهما أشرطة فضية-بيضاء رفيعة من الكولاجين (تختفي تماماً عند الطبخ).",
    "butcherLookEn": "Plump, rounded boneless pads of deep burgundy meat interlaced with fine silvery collagen ribbons that melt into silky sauce.",
    "tenderness": 2,
    "fatLevel": 2,
    "cookTimeAr": "بطيء (2.5–3.5 ساعات)",
    "cookTimeEn": "Slow (2.5–3.5 hours)",
    "methods": [
      "stew",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "خدود مطبوخة ببطء مع بصل مكرمل ودبس رمان وبهار حلو",
        "nameEn": "Pomegranate & Spiced Onion Braised Beef Cheeks",
        "tagAr": "طاجن",
        "tagEn": "Braise",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فتة خدود العجل باللبن والثوم والصنوبر (بديل خالي من العظم للموزات)",
        "nameEn": "Boneless Beef Cheek Fattah",
        "tagAr": "فتة",
        "tagEn": "Fattah",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة فاصوليا أو ملوخية بخدود العجل الذائبة",
        "nameEn": "Melt-in-Mouth Beef Cheek Stew / Molokhia",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "خدود بقر فرنسية مطبوخة ببطء مع جزر وبطاطا بوريه (Joues braisées)",
        "nameEn": "Classic French Braised Joues de Bœuf",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "غوانتشا مطبوخة ببطء مع بولينتا كريمية (Guancia brasata con polenta)",
        "nameEn": "Guancia di Manzo Brasata con Polenta Morbida",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "خالية من العظم تماماً وأطيب من الموزات لمن لا يحبون العظام! اطهها على نار خفيفة جداً لمدة ٣ ساعات (أو ٥٠ دقيقة في طنجرة الضغط).",
    "tipsEn": "100% boneless and even silkier than shanks! Braise low and slow for 3 hours (or 50 min in a pressure cooker) until you can cut them with a spoon.",
    "italianName": "Guancia di manzo (o Guancia di vitello)",
    "italianOrderShort": "Guancia di manzo pulita",
    "italianOrderPhrase": "Buongiorno! Vorrei delle Guance di manzo (o di vitello) ben pulite, per fare un brasato lento.",
    "cowRegionIt": "Guancia (Testa)"
  },
  {
    "id": "marrow",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_marrow",
    "lebaneseAr": "عظم النخاع (ماسورة / عظم مرق)",
    "lebanesePhonetic": "Adem Nekha’ / Masoura",
    "lebaneseNoteAr": "يُطلب في لبنان خصيصاً لتحضير مرق العظم المغذي (Bone Broth) ولإغناء الملوخية والمغربية والفتة واليخاني، كما يُشوى بالفرن مع ثوم وبقدونس!",
    "lebaneseNoteEn": "Asked for specifically at Lebanese butchers to make restorative bone broth and enrich Molokhia, Moghrabieh, and Fattah—or oven-roasted as a French delicacy.",
    "frenchName": "Os à moelle (coupés en tronçons ou fendus en deux)",
    "frenchOrderShort": "Os à moelle (en tronçons ou fendus)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Os à moelle de bœuf (coupés en tronçons pour un bouillon/pot-au-feu, ou fendus dans la longueur pour rôtir au four).",
    "englishName": "Beef Marrow Bones (Canoe-Cut or Rings)",
    "cowZones": [
      "shank_front",
      "shank_hind"
    ],
    "cowRegionAr": "عظم الساق المجوف المملوء بالنخاع",
    "cowRegionFr": "Os à moelle (Fémur / Tibia)",
    "cowRegionEn": "Leg Marrow Bones (Shank / Femur)",
    "descriptionAr": "عظام ساق مجوفة مليئة بنخاع كريمي غني جداً بالمعادن والكولاجين؛ تُعطي عمقاً لا يُصدق لكل الشوربات والمرق أو تُشوى وتُدهن على الخبز المحمص.",
    "descriptionEn": "Hollow leg bones packed with buttery, mineral-rich marrow—creates extraordinary bone broth or roasts into rich spreadable marrow on toasted bread.",
    "butcherLookAr": "حلقات عظمية سميكة بيضاء (أو مشقوقة طولياً كالقوارب) يملأ قلبها نخاع وردي-كريمي ناعم ومتماسك.",
    "butcherLookEn": "Thick ivory bone rings (or lengthwise split \"canoes\") filled to the brim with creamy pale-pink marrow.",
    "tenderness": 5,
    "fatLevel": 5,
    "cookTimeAr": "شوي (15–20 د) / مرق (4–8 ساعات)",
    "cookTimeEn": "Roast (15–20 min) / Broth (4–8h)",
    "methods": [
      "roast",
      "stew"
    ],
    "dishes": [
      {
        "nameAr": "مرق عظم غني بالكولاجين (Bone Broth) للشوربات والأرز",
        "nameEn": "Collagen-Rich Beef Bone Broth",
        "tagAr": "مرق",
        "tagEn": "Broth",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "إضافته مع سلق الموزات للملوخية والفتة والمغربية",
        "nameEn": "Broth Booster for Molokhia & Fattah",
        "tagAr": "لبناني",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "نخاع مشوي بالفرن مع ملح بحري وثوم وبقدونس على خبز محمص",
        "nameEn": "French Roasted Os à Moelle with Sea Salt & Parsley",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "بوت أو فو فرنسي تقليدي بالعظم",
        "nameEn": "Traditional Pot-au-Feu with Marrow",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "ريزوتو ألا ميلانيزي الأصلي بنخاع العظم والزعفران",
        "nameEn": "Risotto alla Milanese Tradizionale al Midollo",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "نخاع مشوي بالفرن على خبز كروستيني محمص",
        "nameEn": "Midollo Arrosto su Crostini Toscani",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "للشوي بالفرن، اطلب من الجزار شق العظم طولياً («fendus dans la longueur / façon canoë») وانقعه بماء مملح بارد لساعتين قبل الشوي ليبقى النخاع أبيض ونظيفاً.",
    "tipsEn": "For roasting, ask the butcher to split the bones lengthwise (\"fendus en deux\") and soak in cold salted water for 2 hours so the marrow roasts clean and ivory.",
    "italianName": "Ossi con midollo (tagliati a pezzi o a barchetta)",
    "italianOrderShort": "Ossi con midollo (da brodo o arrosto)",
    "italianOrderPhrase": "Buongiorno! Vorrei degli Ossi con midollo di manzo (a tronchetti per il brodo, oppure tagliati per lungo a barchetta per arrostirli in forno).",
    "cowRegionIt": "Ossi con midollo (Femore / Tibia)"
  },
  {
    "id": "oxtail",
    "animal": "beef",
    "fromSheet": false,
    "imageKey": "cut_oxtail",
    "lebaneseAr": "ذيل العجل (ديل / عكاوي)",
    "lebanesePhonetic": "Dayl / Zayl el-Ejel",
    "lebaneseNoteAr": "في لبنان يُسمى «ديل العجل» أو «ذيل البقر» (وفي مصر يُشتهر باسم «عكاوي»). يُقطع حلقات عند المفاصل وهو كنز من الجيلاتين والطعم.",
    "lebaneseNoteEn": "Known in Lebanon as \"Dayl el-Ejel\" (and famous in Egypt as \"Akkawi\"). Jointed into bone-in rings, it is a gelatin-rich treasure for slow stews.",
    "frenchName": "Queue de bœuf",
    "frenchOrderShort": "Queue de bœuf (coupée en tronçons)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais de la Queue de bœuf coupée en tronçons aux articulations, bien parée du surplus de gras.",
    "englishName": "Oxtail",
    "cowZones": [
      "tail"
    ],
    "cowRegionAr": "الذيل (خلف الفخذ)",
    "cowRegionFr": "Queue de bœuf",
    "cowRegionEn": "Oxtail (Tail)",
    "descriptionAr": "حلقات عظمية مكسوة بلحم غني جداً بالجيلاتين والنكهة؛ تتحول بعد الطهي البطيء إلى أطيب طاجن وشوربة سميكة دافئة.",
    "descriptionEn": "Bone-in tail segments rich in marrow and collagen that melt into deeply savory, glossy stews and restorative soups after slow braising.",
    "butcherLookAr": "حلقات دائرية متدرجة الحجم (أكبر في القاعدة وأصغر نحو الطرف)، يتوسط كل حلقة عظم أبيض نجمي الشكل محاط بلحم داكن وطبقة دهن خارجية.",
    "butcherLookEn": "Graduated round bone-in segments (larger at the base, smaller toward the tip) with a star-shaped central vertebra surrounded by dark meat.",
    "tenderness": 2,
    "fatLevel": 4,
    "cookTimeAr": "بطيء جداً (3–4 ساعات)",
    "cookTimeEn": "Very slow (3–4 hours)",
    "methods": [
      "stew",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "طاجن ديل العجل بالفرن مع بصل وبندورة وسبع بهارات",
        "nameEn": "Oven-Braised Oxtail Tagine with Onions & Tomatoes",
        "tagAr": "طاجن",
        "tagEn": "Tagine",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شوربة ذيل العجل الغنية بالكولاجين والخضار",
        "nameEn": "Rich Collagen Oxtail Soup",
        "tagAr": "شوربة",
        "tagEn": "Soup",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فتة ديل بالمرق المركز والخبز المحمص واللبن",
        "nameEn": "Oxtail Fattah with Concentrated Broth",
        "tagAr": "فتة",
        "tagEn": "Fattah",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة فاصوليا أو بطاطا بديل العجل",
        "nameEn": "Hearty Oxtail & Bean/Potato Stew",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "راغو ذيل البقر الفرنسي/الإيطالي (Queue de bœuf braisée)",
        "nameEn": "Braised Oxtail Ragù",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "كودا ألا فاتشينارا الرومانية الشهيرة (بالكرفس والبندورة والصنوبر)",
        "nameEn": "Coda alla Vaccinara (Iconic Roman Oxtail Stew)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "اطبخ الديل قبل يوم وبرده في البراد لتتمكن بسهولة من إزالة طبقة الدهن المتجمدة على الوجه قبل التسخين — النكهة في اليوم الثاني خرافية!",
    "tipsEn": "Cook oxtail a day ahead and chill overnight so you can lift off excess solidified fat easily—the flavor deepens dramatically on day two!",
    "italianName": "Coda di bue / Coda di vaccinara",
    "italianOrderShort": "Coda di bue (tagliata a pezzi)",
    "italianOrderPhrase": "Buongiorno! Vorrei della Coda di bue tagliata a pezzi alle giunture, ben sgrassata, per fare la coda alla vaccinara.",
    "cowRegionIt": "Coda di bue"
  },
  {
    "id": "lamb_gigot",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_lamb_gigot",
    "lebaneseAr": "فخذ خروف (فخذة / هبرة وشقف غنم)",
    "lebanesePhonetic": "Fakhed Kharoof (Gigot)",
    "lebaneseNoteAr": "في لبنان فخذ الخروف هو القطعة متعددة الاستعمالات الأولى: يُشوى كاملاً بالفرن للعزائم، ويُشفّى منه أطيب شقف للمشاوي وأفخر هبرة غنم للكبة النيئة!",
    "lebaneseNoteEn": "The most versatile lamb cut in Lebanon: roasted whole for Sunday feasts, cubed for classic Lahmeh Mishwiyeh skewers, or trimmed clean for authentic lamb Kibbeh Nayyeh!",
    "frenchName": "Gigot d’agneau (entier, en cubes, ou désossé sans gras)",
    "frenchOrderShort": "Gigot d’agneau (entier ou en cubes)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Gigot d’agneau (entier pour rôtir au four / ou désossé et coupé en cubes pour brochettes / ou très maigre haché fin pour kibbeh).",
    "englishName": "Leg of Lamb (Whole, Cubed, or Trimmed)",
    "cowZones": [
      "lamb_leg"
    ],
    "cowRegionAr": "الفخذ الخلفي للخروف",
    "cowRegionFr": "Gigot d’agneau",
    "cowRegionEn": "Hind Leg of Lamb",
    "descriptionAr": "لحم غنم أحمر صافٍ وطري نسبياً، قليل الدهن مقارنة بالكتف؛ مثالي للشوي كاملاً بالفرن أو للتقطيع شقف وراس عصفور وهبرة غنم.",
    "descriptionEn": "Lean, tender, richly flavored hind leg—ideal whole for garlic-herb oven roasting, cubed for charcoal skewers, or finely ground for lamb Kibbeh Nayyeh.",
    "butcherLookAr": "فخذ بيضاوي ممتلئ بلون وردي-أحمر زاهٍ يغطيه غشاء دهني أبيض ناعم مع بروز عظم الساق من طرف واحد.",
    "butcherLookEn": "Plump oval leg of rosy-red lamb draped in a thin white fat veil with the slender shank bone extending from one end.",
    "tenderness": 4,
    "fatLevel": 2,
    "cookTimeAr": "فرن (1.5–2 ساعة) / شقف (8 د)",
    "cookTimeEn": "Roast (1.5–2h) / Skewers (8 min)",
    "methods": [
      "roast",
      "grill",
      "raw",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "فخذة خروف محمرة بالفرن بالثوم والروزماري مع أرز شرقي",
        "nameEn": "Garlic & Rosemary Roasted Leg of Lamb with Spiced Rice",
        "tagAr": "عزائم",
        "tagEn": "Festive",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "مشاوي شقف غنم على الفحم (الأصيلة في لبنان)",
        "nameEn": "Authentic Lebanese Lamb Shish Skewers",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "هبرة غنم للكبة النيئة اللبنانية (عند تنظيفها من الدهن والعصب)",
        "nameEn": "Lamb Habra for Traditional Kibbeh Nayyeh",
        "tagAr": "نيء",
        "tagEn": "Raw",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "راس عصفور غنم بدبس الرمان والصنوبر",
        "nameEn": "Lamb Ras Asfour with Pomegranate Molasses",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شرائح فخذة مشوية بالفرن مع بطاطا وحامض (Tranches de gigot)",
        "nameEn": "Roasted Lamb Leg Steaks with Lemon Potatoes",
        "tagAr": "فرن",
        "tagEn": "Oven",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كوشوتو خروف بالفرن مع بطاطا وإكليل الجبل والثوم",
        "nameEn": "Cosciotto d’Agnello al Forno con Patate e Rosmarino",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "أروستيتشيني أبروتسي (أسياخ غنم صغيرة مشوية على الفحم)",
        "nameEn": "Arrosticini Abruzzesi (Charcoal Lamb Skewers)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "للشوي كاملاً بالفرن، أحدث شقوقاً صغيرة بالسكين واحشُها بفصوص ثوم وأوراق إكليل الجبل وادهنها بالزيت والسبع بهارات، وغطها بورق الزبدة والقصدير أول ساعة ونصف.",
    "tipsEn": "For oven roasting, pierce small pockets to stud with garlic and rosemary, rub with olive oil and Lebanese 7-spice, and roast covered until fork-tender.",
    "italianName": "Cosciotto d’agnello (intero o disossato)",
    "italianOrderShort": "Cosciotto d’agnello",
    "italianOrderPhrase": "Buongiorno! Vorrei un Cosciotto d’agnello (intero per il forno, oppure disossato a cubetti per spiedini).",
    "cowRegionIt": "Cosciotto d’agnello"
  },
  {
    "id": "lamb_rack",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_lamb_rack",
    "lebaneseAr": "كستليتة غنم / ريّش (كاري دانيو)",
    "lebanesePhonetic": "Castaletta Ghanam / Riyash",
    "lebaneseNoteAr": "ملكة المشاوي اللبنانية بلا منازع! في لبنان تُسمى «كستليتة غنم» أو «ريّش»، وتُشوى على الفحم بملح وفلفل فقط لتبقى طرية ومقرمشة الدهن.",
    "lebaneseNoteEn": "The undisputed crown jewel of the Lebanese grill! Called \"Castaletta\" or \"Riyash\" — grilled over hot charcoal with just salt and pepper.",
    "frenchName": "Côtelettes d’agneau premières / Carré d’agneau",
    "frenchOrderShort": "Côtelettes d’agneau premières / Carré",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Côtelettes d’agneau premières (bien tendres pour le barbecue) — ou un Carré d’agneau manchonné entier pour le four.",
    "englishName": "Lamb Chops / Frenched Rack of Lamb",
    "cowZones": [
      "lamb_rack"
    ],
    "cowRegionAr": "الأضلاع العلوية للخروف (القفص الصدري)",
    "cowRegionFr": "Carré d’agneau (Côtes premières / secondes)",
    "cowRegionEn": "Rib Rack of Lamb",
    "descriptionAr": "أطرى وأشهى قطع الخروف للشوي السريع؛ عظمة ضلع رفيعة نظيفة تتصل بقطعة لحم وردية طرية وحافة دهنية لذيذة تذوب على الجمر.",
    "descriptionEn": "Exquisitely tender rib chops—clean slender rib bone attached to a sweet rosy eye of meat bordered by crisp-rendering lamb fat.",
    "butcherLookAr": "أضلاع صغيرة مقوسة ونظيفة (أو صف كامل من 7–8 أضلاع متصلة تُسمى Carré) بلون وردي زاهٍ وطبقة دهن بيضاء رقيقة.",
    "butcherLookEn": "Delicate curved rib chops (or a whole connected 7–8 rib rack, \"Carré manchonné\") with rosy meat and creamy white fat trim.",
    "tenderness": 5,
    "fatLevel": 4,
    "cookTimeAr": "سريع جداً (5–8 دقائق)",
    "cookTimeEn": "Very fast (5–8 min)",
    "methods": [
      "grill",
      "pan",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "كستليتة غنم مشوية على الفحم (مع خبز مشروح وبصل وبقدونس)",
        "nameEn": "Lebanese Charcoal-Grilled Lamb Castaletta",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كاري دانيو كامل بالفرن بالأعشاب والثوم والخردل (Carré d’agneau)",
        "nameEn": "Herb-Crusted Roasted Rack of Lamb",
        "tagAr": "فرن",
        "tagEn": "Roast",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "صينية كستليتة بالبطاطا والبندورة والثوم بالفرن",
        "nameEn": "Baked Lamb Chops & Potato Tray",
        "tagAr": "فرن",
        "tagEn": "Oven",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كستليتة مقلية سريعاً بالزبدة وإكليل الجبل ودبس الرمان",
        "nameEn": "Pan-Seared Lamb Chops with Pomegranate Glaze",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أباكيو ألا سكوتاديتو الروماني (كستليتة مشوية تؤكل ساخنة باليد!)",
        "nameEn": "Abbacchio a Scottadito (Roman Grilled Lamb Chops)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "كاري خروف مقرمش بالأعشاب والخبز المحمص",
        "nameEn": "Carré d’Agnello in Crosta di Erbe",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "اطلب من الجزار الفرنسي «Côtes premières» أو «Côtes filet» فهي الأطرى (أما «Côtes découvertes» فتكون أقرب للكتف وأكثر دهناً وأرخص قليلاً).",
    "tipsEn": "Ask specifically for \"Côtes premières\" or \"Côtes filet\" for the tenderest chops; \"Côtes découvertes\" come closer to the shoulder with slightly more fat.",
    "italianName": "Costolette d’agnello / Carré d’agnello (Scottadito)",
    "italianOrderShort": "Costolette / Carré d’agnello",
    "italianOrderPhrase": "Buongiorno! Vorrei delle Costolette d’agnello tenere per farle a scottadito sulla brace (oppure un Carré intero per il forno).",
    "cowRegionIt": "Carré / Costolette d’agnello"
  },
  {
    "id": "lamb_souris",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_lamb_souris",
    "lebaneseAr": "موزات غنم (موزة خروف كاملة)",
    "lebanesePhonetic": "Mawzat Ghanam (Souris)",
    "lebaneseNoteAr": "«موزات الغنم» الكاملة هي نجمة العزائم اللبنانية: أوزي بالموزات، فتة موزات، ملوخية، وشاكرية! في فرنسا تُسمى «Souris d’agneau» لشكلها الكمثري.",
    "lebaneseNoteEn": "Whole lamb shanks are the star of Lebanese festive tables: Ouzi rice, Fattah, Molokhia, and Shakriyeh! Called \"Souris d’agneau\" in France for their rounded pear shape.",
    "frenchName": "Souris d’agneau",
    "frenchOrderShort": "Souris d’agneau (entières)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Souris d’agneau bien charnues, entières, pour braiser lentement au four ou en cocotte.",
    "englishName": "Whole Lamb Shanks",
    "cowZones": [
      "lamb_shank"
    ],
    "cowRegionAr": "أسفل ساق الخروف (فوق المفصل)",
    "cowRegionFr": "Souris d’agneau (Jarret arrière)",
    "cowRegionEn": "Lower Hind Leg (Lamb Shank)",
    "descriptionAr": "قطعة ساق كاملة بعظمها غنية جداً بالكولاجين؛ تتحول بعد السلق أو التحمير البطيء إلى لحم يقع عن العظم بمجرد لمسه بالشوكة.",
    "descriptionEn": "Plump bone-in lamb shank rich in natural collagen—slow-braises until the meat falls effortlessly off the bone with silky jus.",
    "butcherLookAr": "قطعة كمثرية ممتلئة بوزن ٣٠٠–٤٥٠ غ تقريباً لكل حبة، يبرز منها طرف عظم الساق الأبيض الصغير، مكسوة بغشاء لامع خفيف.",
    "butcherLookEn": "Plump pear-shaped bone-in shanks (~350–450 g each) with a neat white leg bone peeking out one end.",
    "tenderness": 2,
    "fatLevel": 3,
    "cookTimeAr": "بطيء (2–3 ساعات)",
    "cookTimeEn": "Slow (2–3 hours)",
    "methods": [
      "stew",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "أوزي بالموزات (أرز شرقي بالقرفة والهال والمكسرات المحمصة)",
        "nameEn": "Festive Lebanese Spiced Rice with Lamb Shanks",
        "tagAr": "عزائم",
        "tagEn": "Festive",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "ملوخية ورق لبنانية بموزات الغنم والكزبرة والثوم",
        "nameEn": "Lebanese Molokhia with Lamb Shanks",
        "tagAr": "لبناني",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فتة موزات غنم باللبن والثوم والصنوبر والسمنة",
        "nameEn": "Lamb Shank Fattah with Garlic Yogurt",
        "tagAr": "فتة",
        "tagEn": "Fattah",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شاكرية ومغربية وفريكة بالموزات",
        "nameEn": "Shakriyeh, Moghrabieh & Freekeh with Shanks",
        "tagAr": "لبناني",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "موزات غنم محمرة بالفرن بالزعتر والعسل أو الثوم (Souris confites)",
        "nameEn": "Slow-Braised Garlic & Thyme Lamb Shanks",
        "tagAr": "فرن",
        "tagEn": "Roast",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "ستينكو خروف مطبوخ ببطء بالروزماري والثوم والبطاطا",
        "nameEn": "Stinco d’Agnello Brasato al Rosmarino",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "احسب موزة واحدة لكل شخص! حمّرها أولاً بالسمنة أو الزيت ثم اسلقها مع بصل، قرفة، هال، وورق غار لساعتين ونصف واستخدم مرقها الذهبي لطبخ الأرز.",
    "tipsEn": "Plan one whole Souris per person! Sear first in ghee/oil, braise with onion, cinnamon, cardamom, and bay leaf for 2.5 hours, and cook your rice in the golden broth.",
    "italianName": "Stinco d’agnello",
    "italianOrderShort": "Stinchi d’agnello interi",
    "italianOrderPhrase": "Buongiorno! Vorrei degli Stinchi d’agnello interi e ben carnosi, per brasare lentamente in forno o in tegame.",
    "cowRegionIt": "Stinco d’agnello"
  },
  {
    "id": "lamb_shoulder",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_lamb_shoulder",
    "lebaneseAr": "كتف خروف",
    "lebanesePhonetic": "Kitef Kharoof",
    "lebaneseNoteAr": "«كتف الخروف» هو أطرى وأدسم من الفخذ عند الطبخ البطيء؛ الخيار الذهبي لصينية الكتف بالفرن، الخروف المحشي، والمنسف.",
    "lebaneseNoteEn": "Richer and juicier than the leg for slow roasting—\"Kitef Kharoof\" is the Lebanese gold standard for slow oven roasts, festive rice platters, and stews.",
    "frenchName": "Épaule d’agneau (entière, roulée ou en morceaux)",
    "frenchOrderShort": "Épaule d’agneau (entière / en morceaux)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais une Épaule d’agneau (entière avec l’os pour cuire lentement au four 4 heures, ou désossée en morceaux pour mijoter / brochettes).",
    "englishName": "Lamb Shoulder",
    "cowZones": [
      "lamb_shoulder"
    ],
    "cowRegionAr": "الكتف الأمامي للخروف",
    "cowRegionFr": "Épaule d’agneau",
    "cowRegionEn": "Shoulder of Lamb",
    "descriptionAr": "قطعة غنية جداً بالدهن المتداخل والنكهة؛ تذوب في الفرن بعد الطبخ البطيء (تُعرف بـ «كتف السبع ساعات») وتصلح أيضاً منزوعة العظم للشوي.",
    "descriptionEn": "Lushly marbled shoulder cut packed with deep lamb flavor—melts apart during slow oven roasting and works wonderfully cubed for stews or kebabs.",
    "butcherLookAr": "قطعة عريضة ومسطحة نسبياً (مقارنة بالفخذ الأسطواني) يكسوها دهن أبيض غني، وقد يربطها الجزار كروستو إذا كانت منزوعة العظم.",
    "butcherLookEn": "Broader, flatter silhouette than the leg with richer creamy fat marbling; sold bone-in whole or boned and tied into a roast.",
    "tenderness": 3,
    "fatLevel": 4,
    "cookTimeAr": "بطيء (2.5–4 ساعات)",
    "cookTimeEn": "Slow (2.5–4 hours)",
    "methods": [
      "roast",
      "stew",
      "grill"
    ],
    "dishes": [
      {
        "nameAr": "كتف خروف محمر بالفرن على نار هادية مع بطاطا وثوم وورق غار",
        "nameEn": "4-Hour Slow-Roasted Lamb Shoulder",
        "tagAr": "عزائم",
        "tagEn": "Festive",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أرز شرقي باللحمة والكتف المفتت والمكسرات",
        "nameEn": "Pulled Lamb Shoulder over Spiced Oriental Rice",
        "tagAr": "أرز",
        "tagEn": "Rice",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخاني لبنانية بالخروف (بامية، فاصوليا، شيخ المحشي)",
        "nameEn": "Lebanese Lamb Stews (Okra, Beans)",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شقف كتف منزوعة العظم للمشاوي (طرية ومدهنة)",
        "nameEn": "Juicy Boneless Lamb Shoulder Skewers",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "منسف أو فتة غنم بالكتف المسلوق",
        "nameEn": "Braised Lamb Shoulder Mansaf / Fattah",
        "tagAr": "ولائم",
        "tagEn": "Feast",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أباكيو ألا رومانا (خروف بالثوم والروزماري والميرمية)",
        "nameEn": "Abbacchio alla Romana (Garlic, Sage & Rosemary)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "خروف كاتشو إي أوفا الأبروتسي (بالجبنة والبيض والليمون)",
        "nameEn": "Agnello Cacio e Ova (Abruzzese Easter Classic)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "الكتف أفضل من الفخذ للطبخ الطويل بالفرن لأنه لا ينشف أبداً! اطهه مغطى على ١٥٠°م لـ ٣.٥ ساعات ثم حمّر وجهه ١٥ دقيقة.",
    "tipsEn": "Shoulder beats leg for long oven roasts—it never dries out! Roast covered at 150°C for 3.5 hours, then uncover 15 min to crisp the golden skin.",
    "italianName": "Spalla d’agnello",
    "italianOrderShort": "Spalla d’agnello (intera o a pezzi)",
    "italianOrderPhrase": "Buongiorno! Vorrei una Spalla d’agnello (intera per cottura lenta al forno, oppure a pezzi per abbacchio / spezzatino).",
    "cowRegionIt": "Spalla d’agnello"
  },
  {
    "id": "lamb_neck",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_lamb_neck",
    "lebaneseAr": "رقبة خروف",
    "lebanesePhonetic": "Raqabet Kharoof",
    "lebaneseNoteAr": "في لبنان «رقبة الخروف» المقطعة شرائح سميكة هي سر المرق الدسم الأصيل للملوخية والفاصوليا والشوربات، كما تُحشى كاملة بالأرز في العزائم.",
    "lebaneseNoteEn": "Thick-sliced \"Raqabet Kharoof\" is the Lebanese secret to rich lamb broths for Molokhia, bean stews, and hearty soups—or roasted whole.",
    "frenchName": "Collier d’agneau (en tranches ou entier)",
    "frenchOrderShort": "Collier d’agneau (en tranches)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Collier d’agneau coupé en tranches épaisses (avec l’os) pour un mijoté ou un bouillon parfumé.",
    "englishName": "Lamb Neck (Chops / Slices)",
    "cowZones": [
      "lamb_neck"
    ],
    "cowRegionAr": "رقبة الخروف",
    "cowRegionFr": "Collier d’agneau",
    "cowRegionEn": "Neck of Lamb",
    "descriptionAr": "حلقات لحم وعظم غنية بالجيلاتين والدهن الطري؛ اقتصادية الثمن لكنها تعطي أعمق نكهة في السلق والطبخ البطيء.",
    "descriptionEn": "Bone-in neck rings packed with gelatin and sweet fat—budget-friendly yet delivering the deepest broth and fork-tender stews.",
    "butcherLookAr": "شرائح دائرية سميكة يتوسط كل منها عظم فقري أبيض تحيط به طبقات لحم وردي-أحمر معرّقة بالدهن الأبيض.",
    "butcherLookEn": "Thick round bone-in slices with a central white vertebra ringed by marbled rosy lamb meat.",
    "tenderness": 2,
    "fatLevel": 4,
    "cookTimeAr": "بطيء (1.5–2.5 ساعة)",
    "cookTimeEn": "Slow (1.5–2.5 hours)",
    "methods": [
      "stew",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "ملوخية ورق لبنانية برقبة الخروف والمرق الغني",
        "nameEn": "Lebanese Molokhia with Lamb Neck Broth",
        "tagAr": "لبناني",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة فاصوليا يابسة أو بامية أو بطاطا بالرقبة",
        "nameEn": "White Bean, Okra, or Potato Lamb Stew",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شوربة فريكة أو خضار بمرق رقبة الغنم",
        "nameEn": "Freekeh Soup with Lamb Neck Broth",
        "tagAr": "شوربة",
        "tagEn": "Soup",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "رقبة خروف محمرة بالفرن مع بصل صغير وبطاطا وبهارات",
        "nameEn": "Braised Lamb Neck with Pearl Onions & Potatoes",
        "tagAr": "فرن",
        "tagEn": "Oven",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة خروف إيطالية مع أرضي شوكي (Agnello con carciofi)",
        "nameEn": "Spezzatino d’Agnello con Carciofi",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "قطعة اقتصادية جداً في فرنسا (غالباً نصف ثمن الفخذ أو الكستليتة) ونتائجها في الملوخية واليخاني مذهلة!",
    "tipsEn": "Half the price of lamb chops or leg in France, yet unbeatable for fragrant Lebanese Molokhia and bean stews!",
    "italianName": "Collo d’agnello (a fette / a pezzi)",
    "italianOrderShort": "Collo d’agnello a fette",
    "italianOrderPhrase": "Buongiorno! Vorrei del Collo d’agnello tagliato a fette spesse con l’osso per fare uno spezzatino o un brodo.",
    "cowRegionIt": "Collo d’agnello"
  },
  {
    "id": "lamb_breast",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_lamb_breast",
    "lebaneseAr": "صدر / ضلع خروف محشي (قصّة الضلع)",
    "lebanesePhonetic": "Dala’ Mahshi / Sader Kharoof",
    "lebaneseNoteAr": "«الضلع المحشي» من أشهر أطباق العزائم اللبنانية (يفتح الجزار جيباً داخل الصدر والأضلاع لحشوه بالأرز واللحمة المفرومة والصنوبر واللوز والقرفة).",
    "lebaneseNoteEn": "The star of Lebanese family feasts: \"Dala’ Mahshi\" (lamb breast pocket stuffed with spiced rice, minced meat, pine nuts, and almonds, then slow-roasted).",
    "frenchName": "Poitrine d’agneau (ouverte en poche pour farcir) / Hauts de côtes",
    "frenchOrderShort": "Poitrine d’agneau (ouverte pour farcir)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais une Poitrine d’agneau entière — pourriez-vous l’ouvrir en poche (la fendre) pour la farcir avec du riz et des épices ?",
    "englishName": "Lamb Breast / Stuffed Lamb Ribs",
    "cowZones": [
      "lamb_breast"
    ],
    "cowRegionAr": "الصدر والأضلاع السفلية للخروف",
    "cowRegionFr": "Poitrine d’agneau / Hauts de côtes",
    "cowRegionEn": "Lamb Breast & Lower Ribs",
    "descriptionAr": "قطعة صدر مكسوة بطبقات من اللحم والدهن والأضلاع الرفيعة؛ يفتحها الجزار كجيب للحشي بالأرز، أو تُقطع أضلاعاً صغيرة للشوي البطيء واليخاني.",
    "descriptionEn": "Layered rib-and-belly cut with rich fat; butterflied into a pocket for Lebanese stuffed ribs or braised slowly until crisp and succulent.",
    "butcherLookAr": "قطعة مسطحة ممدودة تظهر على حافتها أطراف الأضلاع البيضاء وطبقات متبادلة من اللحم الوردي والدهن الكريمي.",
    "butcherLookEn": "Flat, elongated slab showing alternating layers of rosy meat, creamy white fat, and slender rib tips along the edge.",
    "tenderness": 2,
    "fatLevel": 5,
    "cookTimeAr": "بطيء (2.5–3 ساعات)",
    "cookTimeEn": "Slow (2.5–3 hours)",
    "methods": [
      "roast",
      "stew",
      "grill"
    ],
    "dishes": [
      {
        "nameAr": "ضلع خروف محشي بالرز واللحمة والمكسرات (أكلة عزائم لبنانية)",
        "nameEn": "Lebanese Stuffed Lamb Ribs (Dala’ Mahshi)",
        "tagAr": "عزائم",
        "tagEn": "Festive",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "ورق عنب وكوسا مع ضلوع خروف في قاع الطنجرة",
        "nameEn": "Vine Leaves & Zucchini Layered over Lamb Ribs",
        "tagAr": "محاشي",
        "tagEn": "Classic",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أضلاع خروف مشوية ببطء بالفرن مع ثوم وزعتر ودبس رمان",
        "nameEn": "Slow-Roasted Sticky Lamb Ribs",
        "tagAr": "فرن",
        "tagEn": "Roast",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فرم الصدر المدهن لعمل أطيب كفتة غنم طرية",
        "nameEn": "Ground Lamb Breast for Juicy Kafta",
        "tagAr": "كفتة",
        "tagEn": "Grind",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أضلاع خروف بالفرن مع بطاطا وإكليل الجبل (Costine al forno)",
        "nameEn": "Costine d’Agnello al Forno con Patate",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "لطبق «ورق العنب بالضلوع» الشهير في لبنان، اطلب من الجزار تقطيع «Poitrine d’agneau» أو «Hauts de côtes» إلى قطع متوسطة وضعها في أسفل الطنجرة تحت ورق العنب!",
    "tipsEn": "For authentic Lebanese stuffed vine leaves (Warak Enab), ask for Poitrine or Hauts de côtes cut into pieces to line the bottom of the pot—pure magic!",
    "italianName": "Pancia / Costine d’agnello (aperta a tasca per farcire)",
    "italianOrderShort": "Pancia d’agnello (aperta a tasca)",
    "italianOrderPhrase": "Buongiorno! Vorrei una Pancia d’agnello intera — potrebbe aprirla a tasca per farcirla? (Oppure a costine per il forno).",
    "cowRegionIt": "Pancia / Petto d’agnello"
  },
  {
    "id": "lamb_saddle",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_lamb_saddle",
    "lebaneseAr": "سلسلة الظهر / فتيلة غنم",
    "lebanesePhonetic": "Fetilet Ghanam / Selle",
    "lebaneseNoteAr": "أفخر وأطرى قطعة في الخروف بأكمله! تحتوي على الفيليه والفو فيليه الصغير للخروف، مثالية للشوي الفاخر ولراس العصفور الناعم.",
    "lebaneseNoteEn": "The most tender cut on the whole lamb—combines the tiny lamb tenderloin and striploin for royal grilling or melt-in-the-mouth Ras Asfour.",
    "frenchName": "Selle d’agneau / Côtes filet / Filet d’agneau",
    "frenchOrderShort": "Selle d’agneau / Côtes filet",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Côtes filet d’agneau (ou du Filet d’agneau désossé très tendre pour griller rapidement).",
    "englishName": "Lamb Loin Chops / Saddle / Tenderloin",
    "cowZones": [
      "lamb_saddle"
    ],
    "cowRegionAr": "أسفل ظهر الخروف (الفيليه وسلسلة الظهر)",
    "cowRegionFr": "Selle d’agneau / Filet",
    "cowRegionEn": "Lamb Loin & Saddle",
    "descriptionAr": "تُشبه «تي بون» مصغّر للخروف (Côtes filet)؛ فائقة الطراوة، قليلة الدهن نسبياً، وتنضج خلال دقائق على المقلاة أو الفحم.",
    "descriptionEn": "Like mini lamb T-bones (or boneless butter-soft tenderloins)—exceptionally tender, lean, and cooks in just minutes.",
    "butcherLookAr": "شرائح بشكل فراشة (Selle) أو تي بون صغير بعظمة وسطية، أو شرائط فيليه رفيعة حمراء ملساء تماماً إذا كانت منزوعة العظم.",
    "butcherLookEn": "Butterfly double loin chops (Selle) or miniature T-bone chops with a neat white bone center and fine-grained rosy meat.",
    "tenderness": 5,
    "fatLevel": 3,
    "cookTimeAr": "سريع جداً (4–7 دقائق)",
    "cookTimeEn": "Very fast (4–7 min)",
    "methods": [
      "grill",
      "pan",
      "roast"
    ],
    "dishes": [
      {
        "nameAr": "شرائح ظهر الخروف المشوية على الفحم بالملح والبهار",
        "nameEn": "Charcoal-Grilled Lamb Loin Chops",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فتيلة غنم بدبس الرمان والصنوبر (راس عصفور ملوكي)",
        "nameEn": "Royal Lamb Tenderloin Ras Asfour",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سيل دانيو محمرة بالفرن بالأعشاب الفرنسية (Selle d’agneau rôtie)",
        "nameEn": "Roasted French Saddle of Lamb",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "شقف فتيلة غنم للشوي السريع",
        "nameEn": "Melt-in-Mouth Lamb Filet Skewers",
        "tagAr": "مشاوي",
        "tagEn": "Grill",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "لومبو خروف مشوي بالأعشاب المتوسطية والثوم",
        "nameEn": "Lombo d’Agnello alle Erbe Mediterranee",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "مثل فيليه البقر، لا تطبخها طويلاً — 3 دقائق لكل جهة على نار عالية تكفي لتبقى وردية وطريّة.",
    "tipsEn": "Just like beef tenderloin, cook fast and hot—3 minutes per side keeps it rosy and impossibly tender.",
    "italianName": "Sella / Lombo / Filetto d’agnello",
    "italianOrderShort": "Sella o Filetto d’agnello",
    "italianOrderPhrase": "Buongiorno! Vorrei del Lombo o del Filetto d’agnello tenerissimo per scottare velocemente in padella o alla brace.",
    "cowRegionIt": "Sella / Lombo d’agnello"
  },
  {
    "id": "awarma",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_awarma",
    "lebaneseAr": "لحمة قورما (تقطيع قورما مع دهنة)",
    "lebanesePhonetic": "Awarma (Qawarma)",
    "lebaneseNoteAr": "«القورما» كنز المونة اللبنانية الأصيلة! ليست عضلة واحدة بل خلطة تقطيع خاصة: لحم خروف (من الفخذ/الكتف) مقطع صغيراً مع ٣٠–٤٠٪ دهنة خروف، يُقلى ببطء ويُحفظ بدهنه.",
    "lebaneseNoteEn": "Iconic Lebanese pantry confit (\"Awarma\" / Mouneh)! Not a single muscle, but a traditional butcher blend: finely diced lamb + 30–40% lamb fat, slow-cooked and preserved in its own rendered fat.",
    "frenchName": "Épaule / Gigot d’agneau en petits dés + 30% de gras d’agneau",
    "frenchOrderShort": "Agneau en très petits dés + 30% de gras",
    "frenchOrderPhrase": "Bonjour ! Je voudrais de l’épaule ou du gigot d’agneau coupé en très petits dés (1 cm), plus environ 30% de gras d’agneau/mouton coupé en petits cubes à part (pour faire un confit traditionnel libanais).",
    "englishName": "Awarma Blend (Confit Lamb & Fat Dice)",
    "cowZones": [
      "lamb_shoulder",
      "lamb_breast",
      "lamb_tail"
    ],
    "cowRegionAr": "كتف أو فخذ الخروف مع ٣٠–٤٠٪ دهنة خروف",
    "cowRegionFr": "Épaule / Gigot d’agneau + Gras d’agneau",
    "cowRegionEn": "Lamb Shoulder/Leg + Lamb Fat",
    "descriptionAr": "تقطيع لبناني تقليدي للمونة: مكعبات صغيرة من لحم الخروف مع مكعبات دهن أبيض تُطهى ببطء مع الملح والسبع بهارات لتصبح قورما جاهزة لمئات الأطباق.",
    "descriptionEn": "Traditional Lebanese confit prep: small dice of lamb slow-simmered in rendered lamb fat with salt and 7-spice, stored in jars for instant flavor.",
    "butcherLookAr": "مكعبات صغيرة (١ سم) من لحم الغنم الوردي مخلوطة بنسبة سخية من مكعبات الدهن الأبيض الناصع.",
    "butcherLookEn": "Small 1 cm cubes of rosy lamb paired with a generous portion of pure ivory lamb fat cubes.",
    "tenderness": 4,
    "fatLevel": 5,
    "cookTimeAr": "طبخ بطيء للتحضير (1.5–2 ساعة)",
    "cookTimeEn": "Confit prep (1.5–2 hours)",
    "methods": [
      "pan",
      "stew"
    ],
    "dishes": [
      {
        "nameAr": "بيض بقورما (فطور ضيع لبنانية أصيل)",
        "nameEn": "Lebanese Eggs with Awarma",
        "tagAr": "ترويقة",
        "tagEn": "Breakfast",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كشك بقورما وثوم (أكلة شتوية لبنانية)",
        "nameEn": "Lebanese Kishk Soup with Awarma",
        "tagAr": "شتوي",
        "tagEn": "Winter",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "مناقيش قورما وجبنة أو قورما لوحدها",
        "nameEn": "Awarma Manakish Flatbread",
        "tagAr": "مناقيش",
        "tagEn": "Bakery",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "حمص بالقورما والصنوبر",
        "nameEn": "Hummus Topped with Sizzling Awarma",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كبة مقلية وحمص بالزيت أو فاصوليا بالقورما",
        "nameEn": "Awarma Kibbeh & Village Stews",
        "tagAr": "مونة",
        "tagEn": "Mouneh",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "راغو خروف أبيض للمعكرونة بالأعشاب (Ragù bianco d’agnello)",
        "nameEn": "Ragù Bianco d’Agnello per Pappardelle",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "لحفظ القورما في المرطبان: أذب الدهن أولاً على نار هادئة ثم أضف اللحم والملح الخشن وقلّب حتى يتبخر الماء تماماً، فتُحفظ في البراد لأشهر!",
    "tipsEn": "Render the diced lamb fat slowly first, then add the diced meat and coarse salt until all moisture evaporates—keeps sealed in the fridge for months!",
    "italianName": "Spalla / Cosciotto d’agnello a dadini + 30% grasso d’agnello",
    "italianOrderShort": "Agnello a dadini piccoli + 30% grasso",
    "italianOrderPhrase": "Buongiorno! Vorrei della spalla o del cosciotto d’agnello tagliato a dadini molto piccoli (1 cm), più circa il 30% di grasso d’agnello a parte per una preparazione tradizionale.",
    "cowRegionIt": "Spalla / Cosciotto + Grasso d’agnello"
  },
  {
    "id": "liyyeh",
    "animal": "lamb",
    "fromSheet": false,
    "imageKey": "cut_liyyeh",
    "lebaneseAr": "ليّة خروف / دهنة غنم (للمشاوي والكفتة)",
    "lebanesePhonetic": "Liyyeh / Dehneh",
    "lebaneseNoteAr": "في لبنان «الليّة» (دهن ذيل الخروف العواسي) أساسية في الشقف المشوي والكفتة والكبة المشوية والشاورما. ملاحظة مهمة: الخروف الفرنسي ليس من السلالة ذات الذيل الدهني الكبير، لذا نطلب من الجزار الفرنسي «Gras d’agneau / Gras de rognon» أو نجد الليّة عند الجزار الحلال/الشرقي!",
    "lebaneseNoteEn": "In Lebanon, \"Liyyeh\" (Awassi sheep tail fat) is the secret to authentic BBQ skewers, Kafta, grilled Kibbeh, and Shawarma. Note: French sheep breeds aren’t fat-tailed, so ask French butchers for \"Gras de rognon / Gras d’agneau\" (or visit a Halal/Levantine butcher for true Liyyeh).",
    "frenchName": "Gras d’agneau / Gras de rognon (ou Queue grasse en boucherie orientale)",
    "frenchOrderShort": "Gras d’agneau / Gras de rognon",
    "frenchOrderPhrase": "Bonjour ! Auriez-vous du Gras d’agneau ou du Gras de rognon bien ferme (pour griller en brochettes avec de la viande ou hacher avec de la kafta) ?",
    "englishName": "Lamb Tail Fat (Liyyeh) / Lamb Suet Fat",
    "cowZones": [
      "lamb_tail"
    ],
    "cowRegionAr": "ذيل الخروف (الليّة) أو دهن الخروف الصلب",
    "cowRegionFr": "Queue grasse / Gras de rognon d’agneau",
    "cowRegionEn": "Tail Fat / Firm Lamb Fat",
    "descriptionAr": "دهن غنم أبيض ناصع وصلب يُقطع مكعبات ليُشكّ بين الشقف على الفحم، أو يُفرم مع اللحمة المفرومة ليعطي الكفتة والكبة المشوية طراوة ورائحة الفحم اللبنانية.",
    "descriptionEn": "Clean, firm ivory lamb fat cubed for alternating on charcoal meat skewers or ground into Kafta, Shawarma, and grilled Kibbeh for authentic Lebanese aroma.",
    "butcherLookAr": "كتلة دهن بيضاء ناصعة (أو عاجية) متماسكة ونظيفة بلا عروق حمراء، تُقطع بسهولة إلى مكعبات صغيرة منتظمة.",
    "butcherLookEn": "Pure snow-white to ivory firm fat block, clean and smooth, easily diced into neat grilling cubes.",
    "tenderness": 5,
    "fatLevel": 5,
    "cookTimeAr": "سريع (يذوب على الفحم)",
    "cookTimeEn": "Melts over charcoal",
    "methods": [
      "grill",
      "mince",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "شكّ قطعة دهنة بين شقف اللحم على الفحم (مشاوي لبنانية)",
        "nameEn": "Alternated Between Beef/Lamb BBQ Skewers",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كبة مشوية لبنانية على الفحم (حشوة القورما والليّة والنعناع)",
        "nameEn": "Lebanese Charcoal-Grilled Kibbeh Filling",
        "tagAr": "كبة",
        "tagEn": "Kibbeh",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كفتة مشوية وكباب حلبي طري جداً",
        "nameEn": "Juicy Charcoal Kafta & Kebab",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شاورما لحم منزلية (شريحة دهنة في المقلاة لرائحة السوق)",
        "nameEn": "Authentic Street-Style Beef Shawarma",
        "tagAr": "شاورما",
        "tagEn": "Shawarma",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سودة مشوية على الفحم بالدهنة (المعلاق)",
        "nameEn": "Charcoal-Grilled Liver & Fat Skewers",
        "tagAr": "مشاوي",
        "tagEn": "Grill",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "أروستيتشيني إيطالي (قطع غنم تتخللها مكعبات الدهن على الجمر)",
        "nameEn": "Arrosticini con Cubetti di Grasso d’Agnello",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "تجميد الدهنة ١٥ دقيقة في الفريزر قبل تقطيعها أو فرمها يجعلها تنقطع كمكعبات هندسية نظيفة ولا تلتصق بالسكين!",
    "tipsEn": "Chill lamb fat in the freezer for 15 minutes before slicing—it cuts into crisp neat cubes without sticking to your knife!",
    "italianName": "Grasso d’agnello / Grasso di rognone",
    "italianOrderShort": "Grasso d’agnello sodo",
    "italianOrderPhrase": "Buongiorno! Avrebbe del Grasso d’agnello ben sodo (per alternare sugli spiedini alla brace o tritare nella carne) ?",
    "cowRegionIt": "Grasso d’agnello / Coda grassa"
  },
  {
    "id": "sawda",
    "animal": "offal",
    "fromSheet": false,
    "imageKey": "cut_sawda",
    "lebaneseAr": "سودة (سودة غنم أو عجل — نيئة ومقلية)",
    "lebanesePhonetic": "Sawda (Lebanese Liver)",
    "lebaneseNoteAr": "تسمية لبنانية أساسية! في لبنان نسمي الكبد دائماً «سودة» (سودة قصبة، سودة نيئة، سودة بدبس الرمان)، بينما في مصر والخليج تُسمى «كبدة».",
    "lebaneseNoteEn": "Essential Lebanese name! In Lebanon, liver is ALWAYS called \"Sawda\" (Sawda Nayyeh, Sawda b-Dibs el-Remman), whereas Egypt and the Gulf call it \"Kibdeh\".",
    "frenchName": "Foie d’agneau / Foie de veau (très frais)",
    "frenchOrderShort": "Foie d’agneau ou Foie de veau",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Foie d’agneau (ou du Foie de veau) extra-frais — coupé en tranches épaisses ou en cubes pour saisir rapidement (ou très frais du jour pour manger cru).",
    "englishName": "Lamb or Veal Liver (Sawda)",
    "cowZones": [
      "offal_liver"
    ],
    "cowRegionAr": "الكبد (السودة) — الأفضل سودة الخروف أو العجل الصغير",
    "cowRegionFr": "Foie d’agneau / Foie de veau",
    "cowRegionEn": "Liver (Lamb or Veal preferred)",
    "descriptionAr": "نجمة المازة اللبنانية! ناعمة ولامعة وغنية جداً بالحديد؛ تُؤكل نيئة وطازجة جداً مع الثوم والكمون والنعناع، أو تُقلى سريعاً بدبس الرمان أو بالثوم والحامض.",
    "descriptionEn": "The star of Lebanese mezze! Silky, glossy, iron-rich liver enjoyed ultra-fresh raw with garlic and mint, or flash-seared with pomegranate molasses or lemon-garlic.",
    "butcherLookAr": "قطعة ملساء لامعة بلون خمري داكن موحّد ومشدود بدون بقع أو جفاف على الحواف (سودة الخروف أصغر وأطرى، وسودة العجل أكبر وأفتح قليلاً).",
    "butcherLookEn": "Smooth, glossy, taut mahogany-red lobe with zero dry edges—lamb liver is smaller and sweeter; veal liver is larger and slightly paler.",
    "tenderness": 5,
    "fatLevel": 1,
    "cookTimeAr": "نيء فوراً / قلي سريع (2–3 د)",
    "cookTimeEn": "Raw / Flash sear (2–3 min)",
    "methods": [
      "raw",
      "pan",
      "grill"
    ],
    "dishes": [
      {
        "nameAr": "سودة نيئة لبنانية (مع ثوم مدقوق وكمون ونعناع وزيت زيتون)",
        "nameEn": "Lebanese Raw Liver (Sawda Nayyeh)",
        "tagAr": "مازة نيئة",
        "tagEn": "Raw Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سودة مقلية بدبس الرمان (من أشهر أطباق المازة)",
        "nameEn": "Pan-Seared Sawda with Pomegranate Molasses",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سودة مطفاية بالثوم والحامض والكزبرة والفلفل الحر",
        "nameEn": "Sawda with Garlic, Lemon & Cilantro",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "مشاوي سودة ودهنة على الفحم (أسياخ سودة)",
        "nameEn": "Charcoal-Grilled Liver & Fat Skewers",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سندويش سودة بالثوم والكبيس والنعناع",
        "nameEn": "Lebanese Sawda Sandwich",
        "tagAr": "سندويش",
        "tagEn": "Sandwich",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فوا دو فو فرنسي بالزبدة والخل والبقدونس (Foie de veau poêlé)",
        "nameEn": "French Pan-Seared Veal Liver",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "فيغاتو ألا فينيتسيانا (سودة على طريقة البندقية بالبصل المكرمل!)",
        "nameEn": "Fegato alla Veneziana (with Sweet Caramelized Onions)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "سودة عجل مقلية بالزبدة والميرمية (Fegato al burro e salvia)",
        "nameEn": "Fegato di Vitello al Burro e Salvia",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "سر السودة الطرية: انزع الغشاء الشفاف الرقيق عنها، ولا تطبخها أكثر من ٢–٣ دقائق على نار عالية جداً وإلا أصبحت قاسية! للسودة النيئة اشترِها فقط من جزار موثوق ومذبوحة في نفس اليوم.",
    "tipsEn": "Peel off the thin outer membrane and flash-sear on blazing high heat for only 2–3 minutes—overcooking turns liver tough! For raw Sawda Nayyeh, only buy same-day ultra-fresh lamb/veal liver.",
    "italianName": "Fegato di vitello / Fegato d’agnello",
    "italianOrderShort": "Fegato di vitello o d’agnello freschissimo",
    "italianOrderPhrase": "Buongiorno! Vorrei del Fegato di vitello (o d’agnello) freschissimo, tagliato a fettine o a cubetti per saltare velocemente.",
    "cowRegionIt": "Fegato (Quinto quarto)"
  },
  {
    "id": "lisan",
    "animal": "offal",
    "fromSheet": false,
    "imageKey": "cut_lisan",
    "lebaneseAr": "لسانات (لسان عجل أو خروف)",
    "lebanesePhonetic": "Lisanat (Lisan)",
    "lebaneseNoteAr": "«اللسانات» طبق لبناني عريق يُقدم في المطاعم والبيوت مسلوقاً ومقشراً ومقطعاً شرائح مع الثوم والحامض وزيت الزيتون، أو كسندويش لسانات شهير في بيروت!",
    "lebaneseNoteEn": "A beloved Beirut classic! Boiled with aromatics, peeled while warm, sliced thin, and dressed in lemon, garlic, olive oil, and spices—or tucked into a legendary Lisanat sandwich.",
    "frenchName": "Langue de bœuf / Langue de veau / Langue d’agneau",
    "frenchOrderShort": "Langue de bœuf ou de veau",
    "frenchOrderPhrase": "Bonjour ! Je voudrais une Langue de bœuf (ou de veau / des langues d’agneau) fraîche et bien nettoyée pour bouillir.",
    "englishName": "Beef, Veal, or Lamb Tongue",
    "cowZones": [
      "offal_tongue"
    ],
    "cowRegionAr": "اللسان (عجل أو بقر أو خروف)",
    "cowRegionFr": "Langue de bœuf / veau / agneau",
    "cowRegionEn": "Tongue (Head)",
    "descriptionAr": "عضلة ملساء وطريّة بشكل مدهش بعد السلق البطيء؛ بمجرد تقشير جلدها الخارجي بعد السلق يظهر لحم وردي ناعم يذوب في الفم.",
    "descriptionEn": "Surprisingly tender, fine-grained muscle once simmered—after peeling off the outer skin while hot, the silky rosy meat inside melts on the tongue.",
    "butcherLookAr": "قطعة ممدودة عريضة في القاعدة ومستدقة عند الطرف، بلون وردي شاحب وملمس خارجي خشن قليلاً (يُقشر بالكامل بعد السلق).",
    "butcherLookEn": "Tapered elongated pale-rose cut with a slightly textured outer skin that slips right off effortlessly after simmering.",
    "tenderness": 4,
    "fatLevel": 3,
    "cookTimeAr": "سلق بطيء (2–3 ساعات / 45 د ضغط)",
    "cookTimeEn": "Simmer (2–3h / 45 min pressure)",
    "methods": [
      "stew",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "لسانات لبنانية بالثوم والحامض وزيت الزيتون والبهار",
        "nameEn": "Lebanese Lemon-Garlic Sliced Tongue",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سندويش لسانات بيروتي (مع طراطور أو ثوم وكبيس ونعناع)",
        "nameEn": "Beirut-Style Lisanat Sandwich",
        "tagAr": "سندويش",
        "tagEn": "Sandwich",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "لسانات مقلية بالزبدة والكمون والكزبرة بعد السلق",
        "nameEn": "Pan-Seared Spiced Tongue Slices",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "لسان عجل بالصلصة الفرنسية (Langue de bœuf sauce piquante)",
        "nameEn": "French Beef Tongue with Sauce Piquante",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "لسان مسلوق بالصلصة الخضراء البيدمونتية (Lingua al verde)",
        "nameEn": "Lingua Bollita con Salsa Verde (Piedmontese Classic)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "لينغوا سالميستراتا مع بطاطا بوريه (Lingua salmistrata)",
        "nameEn": "Lingua Salmistrata con Purè",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "قشّر جلد اللسان الأبيض فوراً وهو لا يزال ساخناً بعد إخراجه من الماء (بمجرد أن تستطيع لمسه) — إذا برد تماماً قبل التقشير يصبح نزعه صعباً!",
    "tipsEn": "Always peel the white outer skin while the tongue is still warm right out of the pot—once fully chilled, the skin sticks tightly!",
    "italianName": "Lingua di manzo / Lingua di vitello",
    "italianOrderShort": "Lingua di manzo o di vitello",
    "italianOrderPhrase": "Buongiorno! Vorrei una Lingua di manzo (o di vitello) fresca e ben pulita da bollire.",
    "cowRegionIt": "Lingua (Quinto quarto)"
  },
  {
    "id": "nakhaat",
    "animal": "offal",
    "fromSheet": false,
    "imageKey": "cut_nakhaat",
    "lebaneseAr": "نخاعات (مخ غنم أو عجل)",
    "lebanesePhonetic": "Nakha’at",
    "lebaneseNoteAr": "في لبنان تُسمى حصراً «نخاعات» (أو «نخاع»)، وهي من أرقى أطباق المازة والسندويشات اللبنانية، بينما تُسمى في مصر «مخ بانيه».",
    "lebaneseNoteEn": "Uniquely called \"Nakha’at\" in Lebanon (whereas Egypt says \"Mokh\"). One of the most delicate, creamy dishes on a traditional Lebanese mezze table.",
    "frenchName": "Cervelle d’agneau / Cervelle de veau",
    "frenchOrderShort": "Cervelle d’agneau ou de veau",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Cervelles d’agneau (ou une Cervelle de veau) bien fraîches.",
    "englishName": "Lamb or Veal Brains (Nakha’at)",
    "cowZones": [
      "offal_brain"
    ],
    "cowRegionAr": "الدماغ (نخاعات الخروف أو العجل الصغير)",
    "cowRegionFr": "Cervelle d’agneau / de veau",
    "cowRegionEn": "Brains (Lamb or Veal)",
    "descriptionAr": "نسيج كريمي فائق النعومة والرقة؛ يُسلق بماء وخل ومطيبات لبضع دقائق ثم يُقدم بارداً بالثوم والحامض وزيت الزيتون، أو يُقلى بانيه مقرمشاً.",
    "descriptionEn": "Extraordinarily delicate, custard-soft delicacy—gently poached in acidulated court-bouillon, then dressed with lemon-garlic olive oil or fried golden crisp.",
    "butcherLookAr": "فصّان ناعمان بلون وردي عاجي شاحب متعرج، يجب أن يكونا متماسكين ولامعين وطازجين جداً.",
    "butcherLookEn": "Delicate creamy pale-pink convoluted lobes—should look firm, moist, and pearlescent.",
    "tenderness": 5,
    "fatLevel": 3,
    "cookTimeAr": "سريع (8–10 د سلق خفيف)",
    "cookTimeEn": "Gentle poach (8–10 min)",
    "methods": [
      "pan",
      "stew"
    ],
    "dishes": [
      {
        "nameAr": "نخاعات مسلوقة بالثوم والحامض وزيت الزيتون والكزبرة",
        "nameEn": "Poached Nakha’at with Garlic, Lemon & Olive Oil",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "نخاعات بانيه مقرمشة بالبيض والكعك المطحون",
        "nameEn": "Crispy Breaded Nakha’at Pané",
        "tagAr": "مقلي",
        "tagEn": "Fried",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "سندويش نخاعات لبناني بالثوم والكبيس والحامض",
        "nameEn": "Classic Beirut Nakha’at Sandwich",
        "tagAr": "سندويش",
        "tagEn": "Sandwich",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "نخاعات مقلية بالزبدة البنية والكبر (Cervelle au beurre noir)",
        "nameEn": "French Cervelle au Beurre Noisette & Capers",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "تشيرفيلا فريتي مقرمشة بالليمون (Cervella fritte dorate)",
        "nameEn": "Cervella Fritte Dorate con Limone (Fritto Misto)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "انقع النخاعات في ماء بارد مع ملعقة خل لـ ٣٠ دقيقة، أزل العروق الرفيعة بلطف، ثم اسلقها على نار هادئة (بدون غليان قوي كي لا تتفتت) مع ورق غار وعود قرفة.",
    "tipsEn": "Soak in cold water with a splash of vinegar for 30 min to gently peel away the thin membrane, then poach at a bare simmer (never a rolling boil) so they stay intact.",
    "italianName": "Cervella di vitello / Cervella d’agnello",
    "italianOrderShort": "Cervella di vitello o d’agnello",
    "italianOrderPhrase": "Buongiorno! Vorrei delle Cervella di vitello (o d’agnello) freschissime.",
    "cowRegionIt": "Cervella (Quinto quarto)"
  },
  {
    "id": "qulub",
    "animal": "offal",
    "fromSheet": false,
    "imageKey": "cut_qulub",
    "lebaneseAr": "قلوب (قلب عجل أو خروف)",
    "lebanesePhonetic": "Qulub (Aloub)",
    "lebaneseNoteAr": "في لبنان تُشوى «القلوب» على الفحم مع السودة والدهنة في أسياخ «المعلاق»، أو تُقلى مع البصل ودبس الرمان؛ لحمها عضلي صافٍ يشبه الستيك الطري!",
    "lebaneseNoteEn": "In Lebanon, hearts (\"Qulub\") are skewered alongside Sawda and lamb fat over charcoal, or flash-sautéed with onions and pomegranate molasses—lean, firm, and tastes like rich steak!",
    "frenchName": "Cœur de veau / Cœur d’agneau / Cœur de bœuf",
    "frenchOrderShort": "Cœur de veau ou d’agneau",
    "frenchOrderPhrase": "Bonjour ! Je voudrais du Cœur de veau (ou des Cœurs d’agneau), bien nettoyés, pour couper en cubes et griller ou poêler.",
    "englishName": "Veal, Lamb, or Beef Heart",
    "cowZones": [
      "offal_heart"
    ],
    "cowRegionAr": "القلب (عضلة حمراء صافية)",
    "cowRegionFr": "Cœur de veau / agneau / bœuf",
    "cowRegionEn": "Heart (Chest Cavity)",
    "descriptionAr": "عضلة حمراء صافية وقليلة الدهن ذات طعم غني يشبه اللحم الأحمر الطري؛ ممتازة للمشاوي على الفحم والتشويح السريع.",
    "descriptionEn": "Pure, lean, firm red muscle with a clean, rich beefy taste (not livery at all)—superb for charcoal skewers and quick pan-searing.",
    "butcherLookAr": "عضلة مخروطية صلبة بلون أحمر ياقوتي داكن، يتوج قاعدتها تاج أبيض من الدهن (يُقص عند التنظيف).",
    "butcherLookEn": "Firm conical deep-ruby muscle crowned with a white fat rim at the top (trimmed during prep).",
    "tenderness": 3,
    "fatLevel": 1,
    "cookTimeAr": "سريع (4–6 دقائق)",
    "cookTimeEn": "Fast (4–6 min)",
    "methods": [
      "grill",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "مشاوي قلوب وسودة ودهنة على الفحم (معلاق مشوي)",
        "nameEn": "Charcoal-Grilled Hearts & Sawda Skewers",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "قلاية قلوب بالبصل والفليفلة ودبس الرمان والبهار السبعة",
        "nameEn": "Pan-Seared Hearts with Onions & Pomegranate Molasses",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "قلوب مطفاية بالثوم والحامض والكزبرة",
        "nameEn": "Garlic & Lemon Sautéed Hearts",
        "tagAr": "مقلاة",
        "tagEn": "Pan",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "قلوب مقلية بالبصل والميرمية وإكليل الجبل (Cuore in padella)",
        "nameEn": "Cuore di Vitello in Padella con Cipolle e Salvia",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "تُنظف القلوب من الشرايين والدهن العلوي وتُقطع مكعبات صغيرة وتُطهى سريعاً على نار عالية — إذا أُفرط في طهيها تصبح مطاطية.",
    "tipsEn": "Trim the top fat cap and inner valves, slice or dice small, and sear hot and fast (medium-rare) so it stays tender like steak.",
    "italianName": "Cuore di vitello / Cuore d’agnello",
    "italianOrderShort": "Cuore di vitello o d’agnello",
    "italianOrderPhrase": "Buongiorno! Vorrei del Cuore di vitello (o d’agnello) pulito, per fare a cubetti alla griglia o in padella.",
    "cowRegionIt": "Cuore (Quinto quarto)"
  },
  {
    "id": "kalawi",
    "animal": "offal",
    "fromSheet": false,
    "imageKey": "cut_kalawi",
    "lebaneseAr": "كلاوي (كلوة خروف أو عجل)",
    "lebanesePhonetic": "Kalawi (Kelweh)",
    "lebaneseNoteAr": "«الكلاوي» محبوبة في المشاوي اللبنانية (تُفتح وتُشوى مع ملح وفلفل ودهنة) وتُعدّ في المطبخ الفرنسي من أطباق البيسترو الفاخرة (Rognons de veau)!",
    "lebaneseNoteEn": "Loved on the Lebanese grill (\"Kalawi\" split and charred over coals) and celebrated in French bistros as \"Rognons de veau\" in mustard cream sauce.",
    "frenchName": "Rognons de veau / Rognons d’agneau",
    "frenchOrderShort": "Rognons de veau ou d’agneau",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Rognons d’agneau (ou un Rognon de veau) bien frais et nettoyés.",
    "englishName": "Veal or Lamb Kidneys",
    "cowZones": [
      "offal_kidneys"
    ],
    "cowRegionAr": "الكليتان (تحت سلسلة الظهر)",
    "cowRegionFr": "Rognons de veau / d’agneau",
    "cowRegionEn": "Kidneys (Under Loin)",
    "descriptionAr": "قطعة طرية ذات نكهة مميزة؛ كلاوي الخروف صغيرة وسريعة الشوي على الفحم، وكلاوي العجل مفصصة وشهيرة جداً في المطبخ الفرنسي.",
    "descriptionEn": "Tender organ cut with distinctive savory depth—small lamb kidneys grill beautifully over charcoal, while lobed veal kidneys shine in French pan sauces.",
    "butcherLookAr": "قطع لامعة بلون بني-خمري داكن؛ كلاوي الخروف تشبه حبة الفاصوليا الملساء، بينما كلاوي العجل مكونة من فصوص متجمعة كعنقود.",
    "butcherLookEn": "Glossy dark mahogany lobes—lamb kidneys are smooth bean-shaped; veal kidneys are clustered into smooth plump lobes.",
    "tenderness": 4,
    "fatLevel": 2,
    "cookTimeAr": "سريع (3–5 دقائق)",
    "cookTimeEn": "Fast (3–5 min)",
    "methods": [
      "grill",
      "pan"
    ],
    "dishes": [
      {
        "nameAr": "كلاوي خروف مشوية على الفحم مع بصل وسماق",
        "nameEn": "Charcoal-Grilled Lamb Kidneys with Sumac",
        "tagAr": "مشاوي",
        "tagEn": "BBQ",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كلاوي مقلية بالثوم والحامض والكزبرة",
        "nameEn": "Pan-Seared Garlic & Lemon Kidneys",
        "tagAr": "مازة",
        "tagEn": "Mezze",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "كلاوي عجل بصلصة الخردل والكريمة (Rognons de veau à la moutarde)",
        "nameEn": "French Veal Kidneys in Mustard Cream Sauce",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "رونيوني تريفولاتي بالثوم والبقدونس والزبدة (Rognoni trifolati)",
        "nameEn": "Rognoni Trifolati con Aglio e Prezzemolo",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "شق الكلوة طولياً وأزل اللب الأبيض الداخلي تماماً، واشطفها بماء وقليل من الخل ثم جففها جيداً قبل القلي أو الشوي السريع.",
    "tipsEn": "Halve lengthwise, snip out the white central core completely, pat dry, and sear quickly so they stay rosy and juicy inside.",
    "italianName": "Rognoni di vitello / Rognoni d’agnello",
    "italianOrderShort": "Rognoni di vitello o d’agnello",
    "italianOrderPhrase": "Buongiorno! Vorrei dei Rognoni di vitello (o d’agnello) freschi e puliti.",
    "cowRegionIt": "Rognoni (Quinto quarto)"
  },
  {
    "id": "maqadem",
    "animal": "offal",
    "fromSheet": false,
    "imageKey": "cut_maqadem",
    "lebaneseAr": "مقادم (كوارع / قوائم)",
    "lebanesePhonetic": "Maqadem (Kaware’)",
    "lebaneseNoteAr": "في لبنان تُعرف غالباً باسم «مقادم» (فتة مقادم لبنانية بالخل والثوم واللبن!)، وفي مصر وسواها تُسمى «كوارع». غنية بشكل لا يصدق بالكولاجين الطبيعي.",
    "lebaneseNoteEn": "Traditionally called \"Maqadem\" in Lebanon (Egypt says \"Kaware’\") — the centerpiece of iconic Lebanese Fattet Maqadem with garlicky vinegar, yogurt, and toasted pita.",
    "frenchName": "Pieds de veau / Pieds d’agneau (blanchis et fendus)",
    "frenchOrderShort": "Pieds de veau (nettoyés et coupés)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Pieds de veau (ou d’agneau) bien nettoyés, blanchis et coupés en tronçons pour faire un bouillon / ragoût long.",
    "englishName": "Veal or Lamb Trotters / Feet",
    "cowZones": [
      "offal_trotters"
    ],
    "cowRegionAr": "القوائم السفلية (أقدام العجل أو الخروف)",
    "cowRegionFr": "Pieds de veau / Pieds de mouton",
    "cowRegionEn": "Trotters / Feet",
    "descriptionAr": "قوائم نظيفة مليئة بالأوتار والغضاريف والكولاجين الخالص؛ بعد الطهي البطيء تصبح ناعمة هلامية وتنتج أغنى مرق للفتة الشتوية.",
    "descriptionEn": "Cleaned trotters brimming with tendons and pure natural collagen—simmer for hours into silky gelatinous comfort food and restorative broth.",
    "butcherLookAr": "أرجل سفلية منظفة ومقشوطة تماماً بلون عاجي-أبيض نظيف، مقطعة حلقات أو مشقوقة نصفين لدى الجزار.",
    "butcherLookEn": "Cleanly scraped, pale ivory lower feet cut into manageable segments or split lengthwise by the butcher.",
    "tenderness": 2,
    "fatLevel": 3,
    "cookTimeAr": "بطيء جداً (3–4 ساعات / 1.5 ساعة ضغط)",
    "cookTimeEn": "Very slow (3–4h / 1.5h pressure)",
    "methods": [
      "stew"
    ],
    "dishes": [
      {
        "nameAr": "فتة مقادم لبنانية (باللبن والخل والثوم والخبز المحمص والصنوبر)",
        "nameEn": "Traditional Lebanese Fattet Maqadem",
        "tagAr": "فتة",
        "tagEn": "Fattah",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "مقادم مسلوقة مع صلصة الثوم والخل والكمون والحامض",
        "nameEn": "Simmered Maqadem with Garlic-Vinegar Dressing",
        "tagAr": "تراثي",
        "tagEn": "Heritage",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "شوربة مقادم غنية بالكولاجين للشتاء",
        "nameEn": "Restorative Winter Collagen Trotter Soup",
        "tagAr": "شوربة",
        "tagEn": "Soup",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "زامبيتي مطبوخة ببطء مع الفاصوليا والبندورة (Zampetti in umido)",
        "nameEn": "Piedini di Vitello in Umido con Fagioli",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "انقع المقادم بماء وخل وطحين وملح خشن وافركها جيداً، ثم اغمرها بماء مغلي ٥ دقائق وارمِ الماء الأول قبل سلقها النهائي مع البصل والقرفة والهال وورق الغار.",
    "tipsEn": "Parboil for 5 minutes and discard the first water, then simmer fresh with onion, cinnamon stick, cardamom, and bay leaves for crystal-clean aromatic broth.",
    "italianName": "Piedini / Zampetti di vitello (puliti e tagliati)",
    "italianOrderShort": "Piedini / Zampetti di vitello",
    "italianOrderPhrase": "Buongiorno! Vorrei dei Piedini (Zampetti) di vitello ben puliti e tagliati a pezzi per fare un brodo lungo o in umido.",
    "cowRegionIt": "Piedini / Zampetti (Quinto quarto)"
  },
  {
    "id": "kersheh",
    "animal": "offal",
    "fromSheet": false,
    "imageKey": "cut_kersheh",
    "lebaneseAr": "كرشة / فوارغ وقشة",
    "lebanesePhonetic": "Kersheh / Fawaregh (Qasheh)",
    "lebaneseNoteAr": "في لبنان تُعرف بـ «الفوارغ والكرشة» أو «القشة» (أكلة تراثية تُحشى بالأرز واللحمة المفرومة والحمص والبهارات وتُطبخ ببطء وتُقدم مع الثوم والحامض).",
    "lebaneseNoteEn": "Known in Lebanon as \"Fawaregh & Kersheh\" or \"Qasheh\" — a cherished heritage feast dish stuffed with spiced rice, minced meat, and chickpeas, served with garlic and lemon.",
    "frenchName": "Tripes de bœuf / Gras-double (blanchies)",
    "frenchOrderShort": "Tripes / Gras-double (bien nettoyées)",
    "frenchOrderPhrase": "Bonjour ! Je voudrais des Tripes de bœuf (Gras-double / bonnet) bien nettoyées et blanchies.",
    "englishName": "Beef or Lamb Tripe (Honeycomb)",
    "cowZones": [
      "offal_tripe"
    ],
    "cowRegionAr": "المعدة (الكرشة) والأمعاء المنظفة (الفوارغ)",
    "cowRegionFr": "Tripes / Gras-double / Bonnet",
    "cowRegionEn": "Honeycomb Tripe & Casings",
    "descriptionAr": "نسيج أبيض مطاطي بنقشة خلية النحل (Bonnet)؛ يُنظف جيداً ويُخيط ويُحشى بالأرز واللحمة والحمص، أو يُطبخ في يخنة القشة بالثوم والحامض.",
    "descriptionEn": "Cleaned ivory honeycomb tripe (\"Bonnet\" / \"Gras-double\")—sewn into pockets and stuffed with spiced rice & meat, or braised slowly in garlic-lemon broth.",
    "butcherLookAr": "شرائح بيضاء-عاجية منظفة ومبيّضة ذات نقشة سداسية واضحة تشبه خلية النحل، مرنة وذات رائحة نظيفة خفيفة.",
    "butcherLookEn": "Blanched ivory sheets featuring an unmistakable hexagonal honeycomb pattern, pliable and clean.",
    "tenderness": 2,
    "fatLevel": 2,
    "cookTimeAr": "بطيء (2.5–3.5 ساعات)",
    "cookTimeEn": "Slow (2.5–3.5 hours)",
    "methods": [
      "stew"
    ],
    "dishes": [
      {
        "nameAr": "كرشة وفوارغ محشية بالرز واللحمة والحمص والبهار السبعة",
        "nameEn": "Lebanese Stuffed Tripe & Fawaregh",
        "tagAr": "تراثي",
        "tagEn": "Heritage",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "فتة قشة وفوارغ باللبن والثوم والخبز المقرمش",
        "nameEn": "Fattet Qasheh with Garlic Yogurt",
        "tagAr": "فتة",
        "tagEn": "Fattah",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "يخنة كرشة بالحمص والثوم والحامض",
        "nameEn": "Tripe & Chickpea Stew with Lemon-Garlic",
        "tagAr": "يخنة",
        "tagEn": "Stew",
        "lebanese": true,
        "italian": false
      },
      {
        "nameAr": "تريب فرنسية على طريقة كاين (Tripes à la mode de Caen)",
        "nameEn": "French Tripes à la Mode de Caen",
        "tagAr": "فرنسي",
        "tagEn": "French",
        "lebanese": false,
        "italian": false
      },
      {
        "nameAr": "تريبا ألا رومانا بالبندورة والنعناع وجبنة بيكورينو (Trippa alla romana)",
        "nameEn": "Trippa alla Romana (Tomato, Mint & Pecorino)",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      },
      {
        "nameAr": "تريبا ألا فيورنتينا التوسكانية بالبارميزان (Trippa alla fiorentina)",
        "nameEn": "Trippa alla Fiorentina con Parmigiano",
        "tagAr": "إيطالي",
        "tagEn": "Italian",
        "lebanese": false,
        "italian": true
      }
    ],
    "tipsAr": "في فرنسا يُباع الـ «Gras-double» غالباً منظفاً ومسلوقاً نصف سلقة (blanchi)، مما يختصر نصف وقت التنظيف! للفوارغ المحشية (الأمعاء) اسأل أيضاً في الملاحم الشرقية/الحلال.",
    "tipsEn": "In France, \"Gras-double\" / \"Bonnet\" is usually sold pre-cleaned and blanched, saving hours of prep! For stuffed casings (Fawaregh), Levantine/Halal butchers carry them too.",
    "italianName": "Trippa di manzo / Centopelli / Cuffia (già sbollentata)",
    "italianOrderShort": "Trippa / Cuffia (pulita e sbollentata)",
    "italianOrderPhrase": "Buongiorno! Vorrei della Trippa di manzo (Cuffia / Centopelli) già ben pulita e sbollentata.",
    "cowRegionIt": "Trippa / Cuffia (Quinto quarto)"
  }
];

const POPULAR_DISHES = [
  {
    "id": "kibbeh_nayyeh",
    "ar": "كبة نيئة وفراكة",
    "en": "Kibbeh Nayyeh & Frakeh",
    "icon": "🥩",
    "cutIds": [
      "habra",
      "lamb_gigot"
    ]
  },
  {
    "id": "ras_asfour_dish",
    "ar": "راس عصفور وحمص باللحمة",
    "en": "Ras Asfour & Hummus",
    "icon": "🍲",
    "cutIds": [
      "ras_asfour",
      "filet",
      "faux_filet",
      "rumsteak",
      "lamb_gigot",
      "lamb_saddle"
    ]
  },
  {
    "id": "molokhia",
    "ar": "ملوخية وشاكرية ومغربية",
    "en": "Molokhia, Shakriyeh & Moghrabieh",
    "icon": "🌿",
    "cutIds": [
      "mawzat",
      "lamb_souris",
      "lamb_neck",
      "raqabeh",
      "kitef",
      "joues",
      "marrow"
    ]
  },
  {
    "id": "mashawi",
    "ar": "مشاوي شقف وكستليتة ودهنة",
    "en": "Charcoal BBQ, Chops & Liyyeh",
    "icon": "🔥",
    "cutIds": [
      "shaaf",
      "castaletta",
      "lamb_rack",
      "lamb_gigot",
      "liyyeh",
      "entrecote",
      "picanha",
      "qulub"
    ]
  },
  {
    "id": "kafta_mahashi",
    "ar": "كفتة ومحاشي وصفيحة",
    "en": "Kafta, Stuffed Veg & Sfiha",
    "icon": "🧆",
    "cutIds": [
      "mafroumeh",
      "basses_cotes",
      "liyyeh",
      "lamb_breast"
    ]
  },
  {
    "id": "rosto_shawarma",
    "ar": "روستو وشاورما لحم",
    "en": "Rosto & Shawarma",
    "icon": "🌯",
    "cutIds": [
      "rosto",
      "bavette",
      "onglet",
      "liyyeh"
    ]
  },
  {
    "id": "sharhat",
    "ar": "شرحات وبفتيك واسكالوب",
    "en": "Biftek & Escalope",
    "icon": "🍳",
    "cutIds": [
      "biftek",
      "faux_filet"
    ]
  },
  {
    "id": "steak",
    "ar": "ستيك (انتركوت، تي بون، بيكانيا)",
    "en": "Steak Night (Ribeye, T-Bone, Picanha)",
    "icon": "🍽️",
    "cutIds": [
      "entrecote",
      "filet",
      "tbone",
      "faux_filet",
      "picanha",
      "rumsteak",
      "bavette",
      "onglet"
    ]
  },
  {
    "id": "feast_lamb",
    "ar": "عزائم خروف (فخذة، ضلع محشي، أوزي)",
    "en": "Festive Lamb (Stuffed Ribs, Ouzi)",
    "icon": "👑",
    "cutIds": [
      "lamb_gigot",
      "lamb_shoulder",
      "lamb_breast",
      "lamb_souris",
      "lamb_rack"
    ]
  },
  {
    "id": "awarma_mouneh",
    "ar": "قورما (بيض، كشك، مناقيش)",
    "en": "Awarma (Eggs, Kishk, Manakish)",
    "icon": "🫙",
    "cutIds": [
      "awarma",
      "liyyeh"
    ]
  },
  {
    "id": "mezze_offal",
    "ar": "مازة سودة ولسانات ونخاعات",
    "en": "Sawda, Lisanat & Nakha’at Mezze",
    "icon": "🫀",
    "cutIds": [
      "sawda",
      "lisan",
      "nakhaat",
      "qulub",
      "kalawi"
    ]
  },
  {
    "id": "fattah_heritage",
    "ar": "فتة مقادم وفوارغ وطواجن",
    "en": "Fattet Maqadem, Fawaregh & Tagines",
    "icon": "🫕",
    "cutIds": [
      "maqadem",
      "kersheh",
      "oxtail",
      "mawzat",
      "joues",
      "marrow",
      "brisket"
    ]
  },
  {
    "id": "italian_classics",
    "ar": "أطباق إيطالية شهيرة (راغو، أوسوبوكو، فيورنتينا)",
    "en": "Italian Classics (Ragù, Ossobuco, Fiorentina)",
    "icon": "🇮🇹",
    "cutIds": [
      "mafroumeh",
      "mawzat",
      "tbone",
      "joues",
      "oxtail",
      "kitef",
      "basses_cotes",
      "raqabeh"
    ]
  },
  {
    "id": "italian_pan_mezze",
    "ar": "إيطالي سريع (سكالوبيني، تالياتا، فيتيلو توناتو، فينيتسيانا)",
    "en": "Italian Quick & Quinto Quarto (Tagliata, Vitello Tonnato, Trippa)",
    "icon": "🍝",
    "cutIds": [
      "biftek",
      "rosto",
      "entrecote",
      "faux_filet",
      "rumsteak",
      "lamb_rack",
      "sawda",
      "lisan",
      "kersheh"
    ]
  }
];
