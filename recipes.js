// Extra Italian dishes and short recipes.
// NEW_DISHES are added to the cuts in data.js; RECIPES is keyed by the dish's nameEn.
const NEW_DISHES = [
  { cuts: ['ras_asfour'], nameEn: 'Tagliatelle al Ragù Bianco (Hand-Cut, No Tomato)', nameAr: 'تالياتيلي براغو أبيض (لحم مقطّع بالسكين بدون بندورة)' },
  { cuts: ['entrecote'], nameEn: 'Costata alla Pizzaiola (Ribeye in Tomato & Oregano)', nameAr: 'كوستاتا ألا بيتسايولا (انتركوت بالبندورة والأوريغانو)' },
  { cuts: ['faux_filet'], nameEn: 'Controfiletto ai Funghi Porcini', nameAr: 'فو فيليه بفطر البورتشيني' },
  { cuts: ['biftek'], nameEn: 'Braciole Napoletane al Sugo (Stuffed Beef Rolls)', nameAr: 'براتشولي نابولي (لفائف لحم محشية بصلصة البندورة)' },
  { cuts: ['biftek'], nameEn: 'Carne alla Palermitana (Crumbed & Grilled, No Egg)', nameAr: 'لحم على طريقة باليرمو (بالكعك المطحون بدون بيض ولا قلي)' },
  { cuts: ['rosto'], nameEn: 'Arrosto al Latte (Veal Braised in Milk)', nameAr: 'روستو بالحليب على الطريقة الإيطالية' },
  { cuts: ['mawzat', 'kitef'], nameEn: 'Gulasch alla Triestina (Onion & Paprika Stew)', nameAr: 'غولاش ترييستي (يخنة لحم بالبصل والبابريكا)' },
  { cuts: ['mafroumeh'], nameEn: 'Cannelloni di Carne al Forno', nameAr: 'كانيلوني محشي باللحمة بالفرن' },
  { cuts: ['mafroumeh'], nameEn: 'Polpette al Limone (Lemon Meatballs)', nameAr: 'كرات لحم إيطالية بصلصة الحامض' },
  { cuts: ['mafroumeh'], nameEn: 'Arancini al Ragù (Stuffed Rice Balls)', nameAr: 'أرانشيني (كرات أرز محشية باللحمة)' },
  { cuts: ['brisket'], nameEn: 'Lesso alla Picchiapò (Boiled Beef in Tomato & Onion)', nameAr: 'بيكيابو روماني (لحم مسلوق بالبندورة والبصل)' },
  { cuts: ['bavette', 'onglet'], nameEn: 'Bavetta alla Griglia con Salsa Verde', nameAr: 'بافيت مشوية مع صلصة خضراء إيطالية' },
  { cuts: ['lamb_shoulder', 'lamb_gigot'], nameEn: 'Agnello alla Cacciatora (Hunter-Style Lamb)', nameAr: 'خروف ألا كاتشاتورا (بالخل وإكليل الجبل)' },
  { cuts: ['lamb_neck', 'lamb_breast'], nameEn: 'Agnello in Umido con Patate (Lamb & Potato Stew)', nameAr: 'يخنة خروف إيطالية بالبطاطا' },
  { cuts: ['lamb_rack'], nameEn: 'Costolette d’Agnello Panate (Crumbed Lamb Chops)', nameAr: 'كستليتة غنم بانيه على الطريقة الإيطالية' },
  { cuts: ['sawda', 'qulub'], nameEn: 'Coratella con Cipolle (Roman Lamb Pluck with Onions)', nameAr: 'كوراتيلا رومانية (معلاق غنم بالبصل)' },
  { cuts: ['maqadem'], nameEn: 'Nervetti in Insalata (Milanese Trotter Salad)', nameAr: 'نيرفيتي (سلطة مقادم ميلانية باردة)' },
  { cuts: ['kersheh'], nameEn: 'Busecca alla Milanese (Tripe & Bean Soup)', nameAr: 'بوزيكا ميلانية (كرشة بالفاصوليا)' },
  { cuts: ['lisan'], nameEn: 'Lingua in Agrodolce (Sweet & Sour Tongue)', nameAr: 'لسان بصلصة حلوة وحامضة' },
  { cuts: ['oxtail'], nameEn: 'Rigatoni al Sugo di Coda (Oxtail Pasta)', nameAr: 'ريغاتوني بصلصة ذيل العجل' },
  { cuts: ['joues'], nameEn: 'Pappardelle al Ragù di Guancia (Beef Cheek Ragù)', nameAr: 'بابارديلي براغو خدود العجل' }
];

NEW_DISHES.forEach(({ cuts, nameEn, nameAr }) => {
  cuts.forEach((id) => {
    MEAT_CUTS.find((c) => c.id === id).dishes.push({
      nameAr, nameEn, tagAr: 'إيطالي', tagEn: 'Italian', lebanese: false, italian: true
    });
  });
});

POPULAR_DISHES.push({
  id: 'italian_lamb_offal',
  ar: 'إيطالي: خروف وأحشاء (كاتشاتورا، سكوتاديتو، كوراتيلا)',
  en: 'Italian Lamb & Offal (Cacciatora, Scottadito, Coratella)',
  icon: '🐑',
  cutIds: ['lamb_shoulder', 'lamb_gigot', 'lamb_rack', 'lamb_neck', 'lamb_breast', 'sawda', 'qulub', 'lisan', 'maqadem', 'kersheh']
});

const RECIPES = {
  'Tagliatelle al Ragù Bianco (Hand-Cut, No Tomato)': {
    serves: 4, timeEn: '1 h 30', timeAr: 'ساعة ونصف',
    ingEn: ['500 g beef in very small dice', '1 onion, 1 carrot, 1 celery stalk, finely chopped', '3 tbsp olive oil', '500 ml hot beef stock', '1 sprig rosemary, 1 bay leaf', '400 g tagliatelle', '60 g grated Parmesan'],
    ingAr: ['500 غ لحم راس عصفور صغير جداً', 'بصلة وجزرة وعرق كرفس مفرومة ناعماً', '3 ملاعق كبيرة زيت زيتون', '500 مل مرق لحم ساخن', 'غصن إكليل الجبل وورقة غار', '400 غ تالياتيلي', '60 غ بارميزان مبشور'],
    stepsEn: ['Soften the vegetables in the oil for 10 minutes.', 'Raise the heat, add the meat and brown it well.', 'Add herbs, salt, pepper and half the stock. Cover and simmer gently for 1 hour, adding stock as needed.', 'Cook the pasta, then toss it in the sauce with a little pasta water and the Parmesan.'],
    stepsAr: ['ذبّل الخضار بالزيت 10 دقائق.', 'ارفع النار وأضف اللحم وحمّره جيداً.', 'أضف الأعشاب والملح والبهار ونصف المرق. غطِّه على نار هادئة ساعة، وزد المرق عند الحاجة.', 'اسلق المعكرونة ثم اخلطها بالصلصة مع القليل من ماء السلق والبارميزان.']
  },
  'Costata alla Pizzaiola (Ribeye in Tomato & Oregano)': {
    serves: 2, timeEn: '30 min', timeAr: '30 دقيقة',
    ingEn: ['2 ribeye steaks, about 2 cm thick', '400 g crushed tomatoes', '2 garlic cloves, sliced', '1 tsp dried oregano', '1 tbsp capers', '3 tbsp olive oil'],
    ingAr: ['شريحتا انتركوت بسماكة 2 سم تقريباً', '400 غ بندورة مهروسة', 'فصّا ثوم شرائح', 'ملعقة صغيرة أوريغانو يابس', 'ملعقة كبيرة كبّار (كابر)', '3 ملاعق كبيرة زيت زيتون'],
    stepsEn: ['Sear the steaks in hot oil for 2 minutes per side, then set aside.', 'In the same pan, lightly colour the garlic, then add tomatoes, oregano and capers. Simmer 12 minutes.', 'Return the steaks to the sauce for 2–4 minutes, to your liking. Serve with bread.'],
    stepsAr: ['حمّر الشرائح بزيت ساخن دقيقتين لكل جهة ثم ضعها جانباً.', 'في المقلاة نفسها شقّر الثوم قليلاً، ثم أضف البندورة والأوريغانو والكبّار واتركها 12 دقيقة.', 'أعد اللحم إلى الصلصة 2–4 دقائق حسب الرغبة. قدّمه مع الخبز.']
  },
  'Controfiletto ai Funghi Porcini': {
    serves: 2, timeEn: '40 min', timeAr: '40 دقيقة',
    ingEn: ['2 sirloin steaks, 3 cm thick', '20 g dried porcini', '200 g fresh mushrooms, sliced', '1 garlic clove', '30 g butter', '100 ml cooking cream', 'Chopped parsley'],
    ingAr: ['شريحتا فو فيليه بسماكة 3 سم', '20 غ فطر بورتشيني مجفف', '200 غ فطر طازج شرائح', 'فص ثوم', '30 غ زبدة', '100 مل كريما طبخ', 'بقدونس مفروم'],
    stepsEn: ['Soak the porcini in 150 ml hot water for 20 minutes. Strain and keep the water.', 'Sear the steaks 3–4 minutes per side, then rest them.', 'In the same pan, cook both mushrooms with butter and garlic until golden.', 'Add the porcini water, reduce by half, then stir in the cream. Spoon over the steaks with parsley.'],
    stepsAr: ['انقع البورتشيني في 150 مل ماء ساخن 20 دقيقة، ثم صفِّه واحتفظ بالماء.', 'حمّر الشرائح 3–4 دقائق لكل جهة ثم اتركها ترتاح.', 'في المقلاة نفسها اقلِ نوعَي الفطر مع الزبدة والثوم حتى يتحمّرا.', 'أضف ماء البورتشيني حتى ينقص للنصف، ثم الكريما. اسكبها فوق اللحم مع البقدونس.']
  },
  'Braciole Napoletane al Sugo (Stuffed Beef Rolls)': {
    serves: 4, timeEn: '2 h', timeAr: 'ساعتان',
    ingEn: ['8 thin beef slices', '3 tbsp pine nuts', '3 tbsp raisins', '2 garlic cloves and a bunch of parsley, chopped', '60 g grated Pecorino', '800 g tomato passata', '1 onion, chopped', 'Olive oil'],
    ingAr: ['8 شرحات لحم رقيقة', '3 ملاعق كبيرة صنوبر', '3 ملاعق كبيرة زبيب', 'فصّا ثوم وباقة بقدونس مفرومة', '60 غ جبنة بيكورينو مبشورة', '800 غ صلصة بندورة', 'بصلة مفرومة', 'زيت زيتون'],
    stepsEn: ['Mix pine nuts, raisins, garlic, parsley and cheese.', 'Spread over the slices, roll up and tie or pin with toothpicks.', 'Brown the rolls in oil and remove. Soften the onion in the same pot.', 'Add passata and rolls. Simmer covered on low for 1 h 30, until tender. Remove the string or toothpicks and serve the sauce over pasta.'],
    stepsAr: ['اخلط الصنوبر والزبيب والثوم والبقدونس والجبنة.', 'وزّع الحشوة على الشرحات ولفّها وثبّتها بخيط أو عيدان.', 'حمّر اللفائف بالزيت وارفعها، ثم ذبّل البصل في الطنجرة نفسها.', 'أضف الصلصة واللفائف وغطِّها على نار هادئة ساعة ونصف حتى تطرى. انزع الخيط أو العيدان، وقدّم الصلصة مع المعكرونة.']
  },
  'Carne alla Palermitana (Crumbed & Grilled, No Egg)': {
    serves: 4, timeEn: '25 min', timeAr: '25 دقيقة',
    ingEn: ['600 g thin beef slices', '150 g breadcrumbs', '50 g grated Pecorino', '1 garlic clove, chopped', '1 tsp oregano', 'Olive oil, lemon'],
    ingAr: ['600 غ شرحات لحم رقيقة', '150 غ كعك مطحون', '50 غ جبنة بيكورينو مبشورة', 'فص ثوم مفروم', 'ملعقة صغيرة أوريغانو', 'زيت زيتون وحامض'],
    stepsEn: ['Mix crumbs, cheese, garlic, oregano, salt and pepper.', 'Brush the slices with oil and press them into the crumbs on both sides.', 'Cook on a hot griddle or grill for 2–3 minutes per side. Serve with lemon.'],
    stepsAr: ['اخلط الكعك والجبنة والثوم والأوريغانو والملح والبهار.', 'ادهن الشرحات بالزيت واضغطها في الخليط من الجهتين.', 'اشوِها على صاج أو شواية ساخنة 2–3 دقائق لكل جهة. قدّمها مع الحامض.']
  },
  'Arrosto al Latte (Veal Braised in Milk)': {
    serves: 6, timeEn: '2 h', timeAr: 'ساعتان',
    ingEn: ['1 kg veal roast, tied', '1 litre whole milk', '40 g butter', '1 onion, sliced', '4 sage leaves', 'Strip of lemon peel', 'Nutmeg'],
    ingAr: ['1 كغ روستو عجل مربوط', 'ليتر حليب كامل الدسم', '40 غ زبدة', 'بصلة شرائح', '4 أوراق مريمية (قصعين)', 'قشرة حامض', 'جوزة الطيب'],
    stepsEn: ['Salt the meat and brown it on all sides in the butter.', 'Add onion, sage, lemon peel, nutmeg and the warmed milk.', 'Simmer half-covered on low for about 1 h 30, turning now and then. The milk will curdle; that is normal.', 'Rest the meat 10 minutes. Remove peel and sage, blend the sauce smooth and pour over thin slices.'],
    stepsAr: ['ملّح اللحم وحمّره من كل الجهات بالزبدة.', 'أضف البصل والمريمية وقشرة الحامض وجوزة الطيب والحليب الدافئ.', 'اتركه نصف مغطى على نار هادئة نحو ساعة ونصف مع التقليب. من الطبيعي أن يتكتّل الحليب.', 'أرِح اللحم 10 دقائق. انزع القشرة والمريمية، واخلط الصلصة حتى تنعم، واسكبها فوق شرائح رقيقة.']
  },
  'Gulasch alla Triestina (Onion & Paprika Stew)': {
    serves: 4, timeEn: '2 h 45', timeAr: 'ساعتان و45 دقيقة',
    ingEn: ['1 kg shank or shoulder in large cubes', '800 g onions, sliced', '2 tbsp sweet paprika, pinch of hot paprika', '1 tbsp tomato paste', '2 bay leaves, 1 tsp marjoram', '4 tbsp oil'],
    ingAr: ['1 كغ موزات أو كتف مكعبات كبيرة', '800 غ بصل شرائح', 'ملعقتان كبيرتان بابريكا حلوة ورشة حارة', 'ملعقة كبيرة رب البندورة', 'ورقتا غار وملعقة صغيرة مردقوش', '4 ملاعق كبيرة زيت'],
    stepsEn: ['Cook the onions slowly in the oil for 20 minutes until golden.', 'Add the meat and let it colour.', 'Off the heat stir in the paprika, then add tomato paste, herbs, salt and hot water to half cover.', 'Cover and simmer on low for 2 hours or more, until fork-tender. Serve with polenta, potatoes or rice.'],
    stepsAr: ['ذبّل البصل بالزيت على نار هادئة 20 دقيقة حتى يشقرّ.', 'أضف اللحم وحمّره.', 'ارفع الطنجرة عن النار وأضف البابريكا، ثم رب البندورة والأعشاب والملح وماء ساخناً حتى نصف اللحم.', 'غطِّها على نار هادئة ساعتين أو أكثر حتى يطرى اللحم. قدّمها مع البولينتا أو البطاطا أو الأرز.']
  },
  'Cannelloni di Carne al Forno': {
    serves: 6, timeEn: '1 h 30', timeAr: 'ساعة ونصف',
    ingEn: ['500 g minced beef', '250 g cooked spinach, squeezed dry', '1 onion, chopped', '1 egg', '100 g grated Parmesan', '16 cannelloni tubes', '700 g tomato sauce', '500 ml béchamel'],
    ingAr: ['500 غ لحمة مفرومة', '250 غ سبانخ مسلوقة ومعصورة', 'بصلة مفرومة', 'بيضة', '100 غ بارميزان مبشور', '16 حبة كانيلوني', '700 غ صلصة بندورة', '500 مل بشاميل'],
    stepsEn: ['Fry the onion and mince until browned. Cool, then mix with spinach, egg and half the cheese.', 'Spread some tomato sauce in a baking dish. Fill the tubes and lay them in.', 'Cover with the remaining sauce, béchamel and cheese.', 'Bake at 180°C for 35–40 minutes until the pasta is tender and the top golden.'],
    stepsAr: ['اقلِ البصل واللحمة حتى تتحمّر. برّدها ثم اخلطها مع السبانخ والبيضة ونصف الجبنة.', 'افرد القليل من صلصة البندورة في صينية، واحشُ الكانيلوني وصفّها.', 'غطِّها بباقي الصلصة والبشاميل والجبنة.', 'اخبزها على 180°C لمدة 35–40 دقيقة حتى تطرى المعكرونة ويتحمّر الوجه.']
  },
  'Polpette al Limone (Lemon Meatballs)': {
    serves: 4, timeEn: '35 min', timeAr: '35 دقيقة',
    ingEn: ['500 g minced beef or veal', '80 g bread soaked in milk, squeezed', '1 egg', '50 g grated Parmesan', 'Zest and juice of 1 lemon', 'Flour', '200 ml stock', '30 g butter'],
    ingAr: ['500 غ لحمة عجل مفرومة', '80 غ خبز منقوع بالحليب ومعصور', 'بيضة', '50 غ بارميزان مبشور', 'برش وعصير حامضة', 'طحين', '200 مل مرق', '30 غ زبدة'],
    stepsEn: ['Mix meat, bread, egg, cheese, zest, salt and pepper. Shape into walnut-size balls and dust with flour.', 'Brown them in the butter.', 'Add stock and lemon juice. Cover and simmer 12–15 minutes, until cooked through and the sauce is creamy.'],
    stepsAr: ['اخلط اللحمة والخبز والبيضة والجبنة وبرش الحامض والملح والبهار. شكّلها كرات بحجم الجوزة وغلّفها بالطحين.', 'حمّرها بالزبدة.', 'أضف المرق وعصير الحامض وغطِّها 12–15 دقيقة حتى تنضج تماماً وتصبح الصلصة كريمية.']
  },
  'Arancini al Ragù (Stuffed Rice Balls)': {
    serves: 6, timeEn: '1 h 30 + cooling', timeAr: 'ساعة ونصف + وقت التبريد',
    ingEn: ['400 g risotto rice', '1 litre stock with a pinch of saffron', '50 g butter, 80 g grated Parmesan', '250 g minced beef', '150 g tomato passata, 80 g peas', '100 g mozzarella in cubes', '2 eggs, breadcrumbs, frying oil'],
    ingAr: ['400 غ أرز ريزوتو', 'ليتر مرق مع رشة زعفران', '50 غ زبدة و80 غ بارميزان', '250 غ لحمة مفرومة', '150 غ صلصة بندورة و80 غ بازيلا', '100 غ موزاريلا مكعبات', 'بيضتان وكعك مطحون وزيت للقلي'],
    stepsEn: ['Cook the rice in the stock until absorbed. Stir in butter and Parmesan, spread on a tray and chill promptly.', 'Brown the mince, add passata and peas, and cook until thick. Cool.', 'With wet hands, shape rice around a spoon of filling and a cube of mozzarella.', 'Coat in beaten egg, then crumbs. Fry at 170–180°C until golden and hot in the middle.'],
    stepsAr: ['اطبخ الأرز بالمرق حتى يتشرّبه. أضف الزبدة والبارميزان، وافرده في صينية وبرّده سريعاً في البراد.', 'حمّر اللحمة وأضف الصلصة والبازيلا حتى تتماسك، ثم برّدها.', 'بيدين مبللتين لفّ الأرز حول ملعقة حشوة ومكعب موزاريلا.', 'غمّسها بالبيض ثم الكعك، واقلها على 170–180°C حتى تتحمّر وتسخن من الداخل.']
  },
  'Lesso alla Picchiapò (Boiled Beef in Tomato & Onion)': {
    serves: 4, timeEn: '3 h (30 min with leftovers)', timeAr: '3 ساعات (30 دقيقة إن كان اللحم مسلوقاً)',
    ingEn: ['800 g brisket', '1 carrot, 1 celery stalk, 1 onion for the broth', '3 onions, sliced', '400 g peeled tomatoes', 'Pinch of chilli, a few basil or mint leaves', 'Olive oil'],
    ingAr: ['800 غ صدر بقر', 'جزرة وعرق كرفس وبصلة للمرق', '3 بصلات شرائح', '400 غ بندورة مقشرة', 'رشة حر وأوراق حبق أو نعناع', 'زيت زيتون'],
    stepsEn: ['Simmer the brisket with the broth vegetables for about 2 h 30, until very tender. Keep the broth.', 'Soften the sliced onions in oil for 15 minutes. Add tomatoes and chilli and cook 15 minutes.', 'Pull the meat into pieces, add to the sauce with a ladle of broth and warm for 10 minutes. Finish with the herbs.'],
    stepsAr: ['اسلق الصدر مع خضار المرق نحو ساعتين ونصف حتى يطرى جداً، واحتفظ بالمرق.', 'ذبّل شرائح البصل بالزيت 15 دقيقة، ثم أضف البندورة والحر واطبخها 15 دقيقة.', 'نسّل اللحم وأضفه إلى الصلصة مع مغرفة مرق 10 دقائق. أضف الحبق أو النعناع في النهاية.']
  },
  'Bavetta alla Griglia con Salsa Verde': {
    serves: 4, timeEn: '25 min', timeAr: '25 دقيقة',
    ingEn: ['800 g bavette', '1 large bunch parsley', '2 anchovy fillets', '1 tbsp capers', '1 garlic clove', '1 tbsp vinegar', '100 ml olive oil'],
    ingAr: ['800 غ بافيت', 'باقة بقدونس كبيرة', 'شريحتا أنشوفة', 'ملعقة كبيرة كبّار (كابر)', 'فص ثوم', 'ملعقة كبيرة خل', '100 مل زيت زيتون'],
    stepsEn: ['Finely chop parsley, anchovies, capers and garlic. Stir in vinegar and oil.', 'Dry and salt the meat. Grill over very high heat for 3–4 minutes per side.', 'Rest 5 minutes, slice thinly across the grain and spoon the sauce over.'],
    stepsAr: ['افرم البقدونس والأنشوفة والكبّار والثوم ناعماً، ثم أضف الخل والزيت.', 'جفّف اللحم وملّحه واشوِه على نار قوية جداً 3–4 دقائق لكل جهة.', 'أرِحه 5 دقائق، وقطّعه رقيقاً عكس الألياف، واسكب الصلصة فوقه.']
  },
  'Agnello alla Cacciatora (Hunter-Style Lamb)': {
    serves: 4, timeEn: '1 h 30', timeAr: 'ساعة ونصف',
    ingEn: ['1.2 kg lamb shoulder or leg in pieces', '3 garlic cloves', '2 sprigs rosemary, 4 sage leaves', '3 anchovy fillets', '100 ml white wine vinegar', '250 ml stock', 'Olive oil, 1 tbsp flour'],
    ingAr: ['1.2 كغ كتف أو فخذ خروف قطعاً', '3 فصوص ثوم', 'غصنا إكليل الجبل و4 أوراق مريمية', '3 شرائح أنشوفة', '100 مل خل أبيض', '250 مل مرق', 'زيت زيتون وملعقة كبيرة طحين'],
    stepsEn: ['Brown the lamb well in oil, then add salt and pepper.', 'Add chopped garlic, rosemary and sage, and sprinkle with the flour.', 'Pour in the vinegar and let it bubble off. Add stock, cover and simmer about 1 hour until tender.', 'Melt the anchovies in a spoon of the sauce, stir in and cook 5 more minutes.'],
    stepsAr: ['حمّر الخروف جيداً بالزيت ثم ملّحه وبهّره.', 'أضف الثوم وإكليل الجبل والمريمية مفرومة ورشّ الطحين.', 'اسكب الخل واتركه يتبخر، ثم أضف المرق وغطِّه نحو ساعة حتى يطرى.', 'ذوّب الأنشوفة في ملعقة من الصلصة، وأعدها إلى الطنجرة 5 دقائق.']
  },
  'Agnello in Umido con Patate (Lamb & Potato Stew)': {
    serves: 4, timeEn: '2 h', timeAr: 'ساعتان',
    ingEn: ['1.2 kg lamb neck or breast in pieces', '800 g potatoes in chunks', '400 g peeled tomatoes', '1 onion, 2 garlic cloves', '1 sprig rosemary', 'Olive oil'],
    ingAr: ['1.2 كغ رقبة أو صدر خروف قطعاً', '800 غ بطاطا قطعاً كبيرة', '400 غ بندورة مقشرة', 'بصلة وفصّا ثوم', 'غصن إكليل الجبل', 'زيت زيتون'],
    stepsEn: ['Brown the lamb in oil, then spoon off excess fat.', 'Add onion, garlic and rosemary for 5 minutes, then tomatoes, salt and a glass of water.', 'Cover and simmer 1 h 15.', 'Add the potatoes and cook 30 minutes more, until everything is tender.'],
    stepsAr: ['حمّر اللحم بالزيت ثم أزل الدهن الزائد.', 'أضف البصل والثوم وإكليل الجبل 5 دقائق، ثم البندورة والملح وكوب ماء.', 'غطِّه على نار هادئة ساعة وربع.', 'أضف البطاطا واتركها 30 دقيقة حتى يطرى كل شيء.']
  },
  'Costolette d’Agnello Panate (Crumbed Lamb Chops)': {
    serves: 4, timeEn: '25 min', timeAr: '25 دقيقة',
    ingEn: ['12 small lamb chops, flattened', '2 eggs', '150 g breadcrumbs', '50 g grated Pecorino', 'Oil for frying', 'Lemon'],
    ingAr: ['12 كستليتة غنم صغيرة مدقوقة', 'بيضتان', '150 غ كعك مطحون', '50 غ جبنة بيكورينو مبشورة', 'زيت للقلي', 'حامض'],
    stepsEn: ['Mix the crumbs with the cheese.', 'Season the chops, dip in beaten egg, then press into the crumbs.', 'Fry in 1 cm of hot oil for 2–3 minutes per side until golden. Drain and serve with lemon.'],
    stepsAr: ['اخلط الكعك مع الجبنة.', 'ملّح الكستليتة وبهّرها، غمّسها بالبيض ثم اضغطها في الكعك.', 'اقلها في 1 سم زيت ساخن 2–3 دقائق لكل جهة حتى تتحمّر. صفّها وقدّمها مع الحامض.']
  },
  'Coratella con Cipolle (Roman Lamb Pluck with Onions)': {
    serves: 4, timeEn: '50 min', timeAr: '50 دقيقة',
    ingEn: ['800 g lamb heart and liver, diced and kept separate', '3 onions, sliced', '4 tbsp olive oil', '1 bay leaf', '100 ml stock', 'Juice of 1 lemon, parsley'],
    ingAr: ['800 غ قلب وسودة غنم مكعبات، كل نوع وحده', '3 بصلات شرائح', '4 ملاعق كبيرة زيت زيتون', 'ورقة غار', '100 مل مرق', 'عصير حامضة وبقدونس'],
    stepsEn: ['Cook the onions gently in the oil for 20 minutes until sweet.', 'Add the heart and bay leaf and cook 12–15 minutes with the stock.', 'Add the liver and cook over high heat until no longer pink inside, about 5 minutes.', 'Season and finish with lemon and parsley.'],
    stepsAr: ['ذبّل البصل بالزيت على نار هادئة 20 دقيقة حتى يحلو.', 'أضف القلب وورقة الغار والمرق واطبخها 12–15 دقيقة.', 'أضف السودة على نار قوية حتى يختفي اللون الزهري من الداخل، نحو 5 دقائق.', 'ملّح وبهّر، وأضف الحامض والبقدونس.']
  },
  'Nervetti in Insalata (Milanese Trotter Salad)': {
    serves: 4, timeEn: '3 h 30 + chilling', timeAr: '3 ساعات ونصف + التبريد',
    ingEn: ['2 cleaned veal trotters', '1 carrot, 1 celery stalk, 1 bay leaf', '1 red onion, thinly sliced', '200 g cooked white beans', '3 tbsp vinegar, 5 tbsp olive oil', 'Parsley'],
    ingAr: ['مقدمان من العجل منظّفان', 'جزرة وعرق كرفس وورقة غار', 'بصلة حمراء شرائح رقيقة', '200 غ فاصوليا بيضاء مسلوقة', '3 ملاعق كبيرة خل و5 زيت زيتون', 'بقدونس'],
    stepsEn: ['Boil the trotters with the vegetables for about 3 hours, until the meat falls off the bone.', 'Bone them while warm, press into a dish and refrigerate until firm.', 'Slice into thin strips and toss with onion, beans, vinegar, oil, salt, pepper and parsley.'],
    stepsAr: ['اسلق المقادم مع الخضار نحو 3 ساعات حتى ينفصل اللحم عن العظم.', 'انزع العظم وهي دافئة، واضغط اللحم في وعاء، وضعه في البراد حتى يتماسك.', 'قطّعه شرائح رفيعة واخلطه مع البصل والفاصوليا والخل والزيت والملح والبهار والبقدونس.']
  },
  'Busecca alla Milanese (Tripe & Bean Soup)': {
    serves: 6, timeEn: '2 h 30', timeAr: 'ساعتان ونصف',
    ingEn: ['1 kg cleaned, pre-boiled tripe in strips', '400 g cooked white beans', '1 onion, 2 carrots, 2 celery stalks, chopped', '400 g peeled tomatoes', '50 g butter', '1 litre stock, sage leaves', 'Grated Parmesan'],
    ingAr: ['1 كغ كرشة منظّفة ومسلوقة مسبقاً شرائح', '400 غ فاصوليا بيضاء مسلوقة', 'بصلة وجزرتان وعرقا كرفس مفرومة', '400 غ بندورة مقشرة', '50 غ زبدة', 'ليتر مرق وأوراق مريمية', 'بارميزان مبشور'],
    stepsEn: ['Soften the vegetables and sage in the butter.', 'Add the tripe and stir for 10 minutes.', 'Add tomatoes and stock. Cover and simmer about 1 h 45 until tender.', 'Add the beans for the last 15 minutes. Serve with Parmesan and toast.'],
    stepsAr: ['ذبّل الخضار والمريمية بالزبدة.', 'أضف الكرشة وحرّكها 10 دقائق.', 'أضف البندورة والمرق وغطِّها نحو ساعة و45 دقيقة حتى تطرى.', 'أضف الفاصوليا في آخر 15 دقيقة. قدّمها مع البارميزان والخبز المحمص.']
  },
  'Lingua in Agrodolce (Sweet & Sour Tongue)': {
    serves: 6, timeEn: '3 h 30', timeAr: '3 ساعات ونصف',
    ingEn: ['1 veal tongue, about 1 kg', '1 onion, 1 carrot, 1 bay leaf', '2 tbsp sugar', '80 ml vinegar', '40 g raisins, 40 g pine nuts', '30 g butter, 1 tbsp flour'],
    ingAr: ['لسان عجل نحو 1 كغ', 'بصلة وجزرة وورقة غار', 'ملعقتان كبيرتان سكر', '80 مل خل', '40 غ زبيب و40 غ صنوبر', '30 غ زبدة وملعقة كبيرة طحين'],
    stepsEn: ['Simmer the tongue with the vegetables for 2 h 30–3 h, until a knife slides in. Peel while hot and slice. Keep the broth.', 'Melt the butter, stir in the flour, then 300 ml of the broth.', 'Add sugar, vinegar, raisins and pine nuts. Simmer 10 minutes.', 'Warm the slices in the sauce for 10 minutes.'],
    stepsAr: ['اسلق اللسان مع الخضار ساعتين ونصف إلى 3 ساعات حتى تدخله السكين بسهولة. قشّره ساخناً وقطّعه شرائح، واحتفظ بالمرق.', 'ذوّب الزبدة وأضف الطحين ثم 300 مل من المرق.', 'أضف السكر والخل والزبيب والصنوبر واتركها 10 دقائق.', 'سخّن الشرائح في الصلصة 10 دقائق.']
  },
  'Rigatoni al Sugo di Coda (Oxtail Pasta)': {
    serves: 6, timeEn: '4 h', timeAr: '4 ساعات',
    ingEn: ['1.5 kg oxtail in pieces', '1 onion, 1 carrot, 4 celery stalks', '800 g peeled tomatoes', '1 tbsp tomato paste', '500 ml stock', '500 g rigatoni', 'Grated Pecorino'],
    ingAr: ['1.5 كغ ذيل عجل قطعاً', 'بصلة وجزرة و4 عروق كرفس', '800 غ بندورة مقشرة', 'ملعقة كبيرة رب البندورة', '500 مل مرق', '500 غ ريغاتوني', 'جبنة بيكورينو مبشورة'],
    stepsEn: ['Brown the oxtail well, then remove it. Soften the chopped onion, carrot and one celery stalk.', 'Add tomato paste, tomatoes, stock and oxtail. Cover and simmer on low for 3 hours or more.', 'Add the remaining celery in pieces for the last 30 minutes. Skim the fat.', 'Shred the meat off the bone into the sauce and toss with the cooked rigatoni and Pecorino.'],
    stepsAr: ['حمّر الذيل جيداً وارفعه. ذبّل البصل والجزر وعرق كرفس مفرومة.', 'أضف رب البندورة والبندورة والمرق والذيل، وغطِّه على نار هادئة 3 ساعات أو أكثر.', 'أضف باقي الكرفس قطعاً في آخر 30 دقيقة، وأزل الدهن عن الوجه.', 'انزع اللحم عن العظم وأعده إلى الصلصة، واخلطها مع الريغاتوني المسلوق والبيكورينو.']
  },
  'Pappardelle al Ragù di Guancia (Beef Cheek Ragù)': {
    serves: 6, timeEn: '3 h 30', timeAr: '3 ساعات ونصف',
    ingEn: ['1 kg beef cheeks, trimmed', '1 onion, 1 carrot, 1 celery stalk, chopped', '2 tbsp tomato paste', '700 ml beef stock', '1 sprig rosemary, 2 bay leaves', '500 g pappardelle', 'Grated Parmesan'],
    ingAr: ['1 كغ خدود عجل منظّفة', 'بصلة وجزرة وعرق كرفس مفرومة', 'ملعقتان كبيرتان رب البندورة', '700 مل مرق لحم', 'غصن إكليل الجبل وورقتا غار', '500 غ بابارديلي', 'بارميزان مبشور'],
    stepsEn: ['Season and brown the cheeks on all sides, then remove.', 'Soften the vegetables, then stir in the tomato paste for 2 minutes.', 'Return the meat with stock and herbs. Cover and simmer on low about 3 hours, until it falls apart.', 'Shred into the sauce, reduce if thin, and toss with the pasta and Parmesan.'],
    stepsAr: ['ملّح الخدود وبهّرها وحمّرها من كل الجهات ثم ارفعها.', 'ذبّل الخضار ثم أضف رب البندورة دقيقتين.', 'أعد اللحم مع المرق والأعشاب، وغطِّه على نار هادئة نحو 3 ساعات حتى يتفتت.', 'نسّل اللحم في الصلصة، وكثّفها إن لزم، واخلطها مع المعكرونة والبارميزان.']
  },

  // --- Classics already listed in data.js ---
  'Ossobuco alla Milanese con Risotto allo Zafferano': {
    serves: 4, timeEn: '2 h 30', timeAr: 'ساعتان ونصف',
    ingEn: ['4 veal shank slices, 4 cm thick, with marrow', 'Flour, 50 g butter', '1 onion, chopped', '600 ml stock', 'Zest of 1 lemon, 1 garlic clove, parsley (gremolata)', '320 g risotto rice, 1 litre hot stock, pinch of saffron', '50 g grated Parmesan'],
    ingAr: ['4 شرائح موزات عجل بالعظم والنخاع بسماكة 4 سم', 'طحين و50 غ زبدة', 'بصلة مفرومة', '600 مل مرق', 'برش حامضة وفص ثوم وبقدونس (غريمولاتا)', '320 غ أرز ريزوتو وليتر مرق ساخن ورشة زعفران', '50 غ بارميزان مبشور'],
    stepsEn: ['Snip the edge of each slice so it stays flat. Flour and brown in half the butter.', 'Soften the onion alongside, add the 600 ml stock, cover and simmer about 2 hours until tender.', 'For the risotto, toast the rice in a little butter, then add the hot saffron stock a ladle at a time for 18 minutes. Finish with butter and Parmesan.', 'Chop lemon zest, garlic and parsley together, sprinkle on the meat and serve over the risotto.'],
    stepsAr: ['شقّ طرف كل شريحة كي تبقى مسطحة، ثم غلّفها بالطحين وحمّرها بنصف الزبدة.', 'ذبّل البصل معها، وأضف 600 مل مرق، وغطِّها نحو ساعتين حتى تطرى.', 'للريزوتو: حمّص الأرز بالقليل من الزبدة، ثم أضف المرق الساخن بالزعفران مغرفة بعد مغرفة 18 دقيقة. أنهِه بالزبدة والبارميزان.', 'افرم برش الحامض والثوم والبقدونس معاً ورشّها على اللحم، وقدّمه فوق الريزوتو.']
  },
  'Ragù alla Bolognese & Lasagne': {
    serves: 6, timeEn: '3 h', timeAr: '3 ساعات',
    ingEn: ['700 g coarse minced beef, some fat', '1 onion, 1 carrot, 1 celery stalk, finely chopped', '3 tbsp olive oil', '3 tbsp tomato paste, 300 g passata', '400 ml stock', '150 ml whole milk', 'For lasagne: 300 g pasta sheets, 700 ml béchamel, 120 g Parmesan'],
    ingAr: ['700 غ لحمة مفرومة خشنة مع قليل من الدهن', 'بصلة وجزرة وعرق كرفس مفرومة ناعماً', '3 ملاعق كبيرة زيت زيتون', '3 ملاعق كبيرة رب البندورة و300 غ صلصة بندورة', '400 مل مرق', '150 مل حليب كامل الدسم', 'للازانيا: 300 غ رقائق لازانيا و700 مل بشاميل و120 غ بارميزان'],
    stepsEn: ['Soften the vegetables in oil for 10 minutes. Add the meat and brown until dry and sizzling.', 'Add tomato paste, passata and stock. Simmer on very low, half-covered, for 2 hours.', 'Stir in the milk and cook 20 minutes more. Serve with tagliatelle, or make lasagne.', 'Lasagne: layer ragù, béchamel, Parmesan and pasta. Bake at 180°C for 40 minutes and rest 10.'],
    stepsAr: ['ذبّل الخضار بالزيت 10 دقائق، ثم أضف اللحمة وحمّرها حتى يجف ماؤها.', 'أضف رب البندورة والصلصة والمرق، واتركها نصف مغطاة على أهدأ نار ساعتين.', 'أضف الحليب واطبخها 20 دقيقة أخرى. قدّمها مع التالياتيلي أو حضّر اللازانيا.', 'لازانيا: رتّب طبقات من الراغو والبشاميل والبارميزان والرقائق. اخبزها على 180°C لمدة 40 دقيقة وأرِحها 10 دقائق.']
  },
  'Tagliata di Controfiletto al Rosmarino': {
    serves: 2, timeEn: '20 min', timeAr: '20 دقيقة',
    ingEn: ['1 sirloin steak, 500 g, 4 cm thick', '3 tbsp olive oil', '1 sprig rosemary, 1 garlic clove', 'Rocket and shaved Parmesan', 'Coarse salt'],
    ingAr: ['شريحة فو فيليه 500 غ بسماكة 4 سم', '3 ملاعق كبيرة زيت زيتون', 'غصن إكليل الجبل وفص ثوم', 'روكا ورقائق بارميزان', 'ملح خشن'],
    stepsEn: ['Take the steak out of the fridge 30 minutes ahead and dry it.', 'Sear on very high heat, about 4 minutes per side for medium-rare. Rest 5 minutes.', 'Warm the oil with rosemary and garlic without browning.', 'Slice the steak, lay over rocket, and add the oil, salt and Parmesan.'],
    stepsAr: ['أخرج اللحم من البراد قبل 30 دقيقة وجفّفه.', 'حمّره على نار قوية جداً نحو 4 دقائق لكل جهة (نصف استواء)، ثم أرِحه 5 دقائق.', 'سخّن الزيت مع إكليل الجبل والثوم دون أن يحترق.', 'قطّع اللحم شرائح فوق الروكا، وأضف الزيت والملح والبارميزان.']
  },
  'Cotoletta alla Milanese': {
    serves: 2, timeEn: '25 min', timeAr: '25 دقيقة',
    ingEn: ['2 veal cutlets (bone-in if possible)', '2 eggs', '150 g breadcrumbs', '100 g clarified butter (or samneh)', 'Lemon'],
    ingAr: ['شريحتا عجل (بالعظم إن أمكن)', 'بيضتان', '150 غ كعك مطحون', '100 غ سمنة أو زبدة مصفّاة', 'حامض'],
    stepsEn: ['Dip the cutlets in beaten egg, then press firmly into the crumbs.', 'Fry in foaming clarified butter over medium heat, 3–5 minutes per side depending on thickness, until golden.', 'Drain, salt at the end and serve with lemon.'],
    stepsAr: ['غمّس الشرائح بالبيض ثم اضغطها جيداً في الكعك.', 'اقلها بالسمنة الساخنة على نار متوسطة 3–5 دقائق لكل جهة حسب السماكة حتى تتحمّر.', 'صفّها وملّحها في النهاية وقدّمها مع الحامض.']
  },
  'Fegato alla Veneziana (with Sweet Caramelized Onions)': {
    serves: 4, timeEn: '45 min', timeAr: '45 دقيقة',
    ingEn: ['600 g calf’s liver in thin strips', '600 g white onions, thinly sliced', '40 g butter, 3 tbsp olive oil', '1 tbsp vinegar', 'Parsley'],
    ingAr: ['600 غ سودة عجل شرائح رفيعة', '600 غ بصل أبيض شرائح رقيقة', '40 غ زبدة و3 ملاعق كبيرة زيت زيتون', 'ملعقة كبيرة خل', 'بقدونس'],
    stepsEn: ['Cook the onions covered in the butter and oil on low for 30 minutes, with a splash of water, until soft and sweet.', 'Stir in the vinegar, then raise the heat to high.', 'Add the liver and cook quickly, 3–4 minutes, stirring, until no longer pink inside. Salt at the end and add parsley.'],
    stepsAr: ['اطبخ البصل مغطى بالزبدة والزيت على نار هادئة 30 دقيقة مع القليل من الماء حتى يطرى ويحلو.', 'أضف الخل ثم ارفع النار إلى أقصاها.', 'أضف السودة وحرّكها سريعاً 3–4 دقائق حتى يختفي اللون الزهري من الداخل. ملّحها في النهاية وأضف البقدونس.']
  },
  'Vitello Tonnato (Piedmontese Classic)': {
    serves: 6, timeEn: '1 h 30 + chilling', timeAr: 'ساعة ونصف + التبريد',
    ingEn: ['1 kg veal eye of round', '1 onion, 1 carrot, 1 celery stalk, 1 bay leaf', '200 g tuna in oil, drained', '3 anchovy fillets, 2 tbsp capers', '200 g mayonnaise', 'Juice of ½ lemon'],
    ingAr: ['1 كغ عرق روستو عجل', 'بصلة وجزرة وعرق كرفس وورقة غار', '200 غ تونة بالزيت مصفّاة', '3 شرائح أنشوفة وملعقتان كبيرتان كبّار', '200 غ مايونيز', 'عصير نصف حامضة'],
    stepsEn: ['Simmer the veal gently with the vegetables for about 1 hour. Cool, then chill it in its broth.', 'Blend tuna, anchovies, half the capers, mayonnaise and lemon, loosening with a little broth.', 'Slice the cold veal very thinly, cover with the sauce and top with the remaining capers.'],
    stepsAr: ['اسلق اللحم مع الخضار على نار هادئة نحو ساعة. اتركه يبرد ثم ضعه في البراد بمرقه.', 'اخلط التونة والأنشوفة ونصف الكبّار والمايونيز والحامض مع القليل من المرق.', 'قطّع اللحم البارد شرائح رقيقة جداً، وغطِّه بالصلصة، وزيّنه بباقي الكبّار.']
  },

  // --- Lebanese favourites ---
  'Ras Asfour with Pomegranate Molasses & Pine Nuts': {
    serves: 4, timeEn: '20 min', timeAr: '20 دقيقة',
    ingEn: ['500 g beef or lamb in 1 cm dice', '2 tbsp samneh or oil', '1 onion, sliced', '3 tbsp pomegranate molasses', '½ tsp seven-spice', '3 tbsp toasted pine nuts'],
    ingAr: ['500 غ راس عصفور', 'ملعقتان كبيرتان سمنة أو زيت', 'بصلة شرائح', '3 ملاعق كبيرة دبس رمان', 'نصف ملعقة صغيرة سبع بهارات', '3 ملاعق كبيرة صنوبر محمّص'],
    stepsEn: ['Heat the samneh until very hot and sear the meat in two batches, 3–4 minutes each.', 'Soften the onion in the same pan.', 'Return the meat with spice, salt and molasses. Stir 1–2 minutes until glazed. Top with pine nuts.'],
    stepsAr: ['سخّن السمنة جيداً وحمّر اللحم على دفعتين، 3–4 دقائق لكل دفعة.', 'ذبّل البصل في المقلاة نفسها.', 'أعد اللحم مع البهار والملح ودبس الرمان، وحرّكه دقيقة أو دقيقتين حتى يلمع. زيّنه بالصنوبر.']
  },
  'Lebanese Charcoal Kafta Skewers': {
    serves: 4, timeEn: '30 min', timeAr: '30 دقيقة',
    ingEn: ['1 kg minced meat, about 20% fat', '2 onions, finely chopped and squeezed', '1 large bunch parsley, finely chopped', '2 tsp salt, 2 tsp seven-spice'],
    ingAr: ['1 كغ لحمة مفرومة بنسبة دهن 20٪ تقريباً', 'بصلتان مفرومتان ناعماً ومعصورتان', 'باقة بقدونس كبيرة مفرومة ناعماً', 'ملعقتان صغيرتان ملح وملعقتان سبع بهارات'],
    stepsEn: ['Mix everything briefly by hand. Chill 15 minutes.', 'Press around flat skewers with wet hands.', 'Grill over hot coals 4–5 minutes per side, until cooked through. Serve in bread with onion, sumac and grilled tomato.'],
    stepsAr: ['اخلط المكونات باليد سريعاً وضعها في البراد 15 دقيقة.', 'لفّها على أسياخ عريضة بيدين مبللتين.', 'اشوِها على فحم حامٍ 4–5 دقائق لكل جهة حتى تنضج تماماً. قدّمها بالخبز مع البصل والسماق والبندورة المشوية.']
  },
  'Lebanese Leaf Molokhia with Shanks': {
    serves: 6, timeEn: '2 h 45', timeAr: 'ساعتان و45 دقيقة',
    ingEn: ['1.2 kg shanks', '1 onion, 1 cinnamon stick, 2 bay leaves', '400 g dried or 1 kg fresh molokhia leaves', '1 head garlic, crushed', '1 large bunch coriander, chopped', 'Juice of 2 lemons', 'Rice, toasted bread, onion in vinegar'],
    ingAr: ['1.2 كغ موزات', 'بصلة وعود قرفة وورقتا غار', '400 غ ملوخية يابسة أو 1 كغ خضراء ورق', 'راس ثوم مدقوق', 'باقة كزبرة كبيرة مفرومة', 'عصير حامضتين', 'أرز وخبز محمّص وبصل بالخل'],
    stepsEn: ['Boil the shanks, skim, then simmer with onion, cinnamon and bay for about 2 hours until tender.', 'Soak dried leaves in hot water, rinse and squeeze well. Rinse and dry fresh leaves.', 'Fry garlic and coriander in oil until fragrant, add the leaves and stir 5 minutes.', 'Add strained broth to cover and simmer 25–30 minutes. Finish with lemon and serve with the meat, rice, bread and vinegar onions.'],
    stepsAr: ['اغلِ الموزات وأزل الزفرة، ثم اتركها مع البصل والقرفة والغار نحو ساعتين حتى تطرى.', 'انقع الملوخية اليابسة بماء ساخن واغسلها واعصرها جيداً. الخضراء اغسلها وجفّفها.', 'اقلِ الثوم والكزبرة بالزيت حتى تفوح الرائحة، ثم أضف الملوخية وحرّكها 5 دقائق.', 'غطِّها بالمرق المصفّى 25–30 دقيقة. أضف الحامض وقدّمها مع اللحم والأرز والخبز والبصل بالخل.']
  },
  'Pan-Seared Sawda with Pomegranate Molasses': {
    serves: 4, timeEn: '20 min', timeAr: '20 دقيقة',
    ingEn: ['600 g liver in 2 cm cubes, membrane removed', '3 tbsp olive oil', '4 garlic cloves, crushed', '3 tbsp pomegranate molasses', '½ tsp seven-spice, chilli to taste'],
    ingAr: ['600 غ سودة مكعبات 2 سم منزوعة الغشاء', '3 ملاعق كبيرة زيت زيتون', '4 فصوص ثوم مدقوقة', '3 ملاعق كبيرة دبس رمان', 'نصف ملعقة صغيرة سبع بهارات وحر حسب الرغبة'],
    stepsEn: ['Dry the liver well. Heat the oil until almost smoking.', 'Sear in batches, 4–5 minutes, turning, until just no longer pink inside.', 'Lower the heat, add garlic and spice for 30 seconds, then the molasses. Salt at the end.'],
    stepsAr: ['جفّف السودة جيداً وسخّن الزيت حتى يكاد يدخّن.', 'حمّرها على دفعات 4–5 دقائق مع التقليب حتى يختفي اللون الزهري من الداخل.', 'خفّف النار وأضف الثوم والبهار 30 ثانية ثم دبس الرمان. ملّحها في النهاية.']
  }
};
