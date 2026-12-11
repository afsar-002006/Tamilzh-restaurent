/* ==========================================================================
   CENTRAL CONTENT — THE WOK (Authentic Tamil Cuisine)
   Single source of truth for brand details, navigation, hero showcase,
   cultural highlights, story, 11 menu categories, interactive banana leaf
   placements, signature dishes, gallery, testimonials, and placeholders.
   NOTE: Contact details below are editable placeholders — replace before launch.
   ========================================================================== */
window.WOK = window.WOK || {};

WOK.data = {
  restaurant: {
    name: "THE WOK",
    tagline: "Authentic Tamil Cuisine",
    tamilTagline: "தமிழ் பாரம்பரிய உணவகம்",
    description: "Celebrating the timeless warmth of Tamizhagam hospitality—stone-ground spices, coastal seafood, Chettinad fire, and royal banana leaf feasts.",
    contactPerson: "Afsar Ali",
    address: "Teynampet, Chennai, Tamil Nadu",
    phone: "+91 76039 83557",
    email: "reservations@thewok-tamil.example",
    instagram: "https://instagram.com/thewok.tamilcuisine.placeholder",
    instagramHandle: "@thewok.tamilcuisine",
    currency: { code: "INR", symbol: "₹", locale: "en-IN" },
    taxRate: 0.05,
    hours: [
      { days: "Mon – Thu", time: "07:30 – 22:30", note: "Tiffin morning & banana leaf dining" },
      { days: "Fri – Sat", time: "07:30 – 23:30", note: "Extended Chettinad supper" },
      { days: "Sunday", time: "07:30 – 23:00", note: "Royal Virundhu feast from 12:00" }
    ]
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "Our Story", href: "#story" },
    { label: "Menu", href: "#menu" },
    { label: "Traditional Dining", href: "#dining" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" }
  ],
  navCta: { label: "Book a Table", href: "#book" },

  hero: {
    eyebrow: "AUTHENTIC TAMIL CUISINE",
    titleLines: ["A TASTE OF", "TAMIL", "TRADITION"],
    description: "Experience the rich flavors of Tamizhagam with traditional recipes, fresh ingredients and the timeless banana leaf dining culture.",
    cta: "View the Dish",
    featuredIds: [
      "traditional-meals",
      "chettinad-chicken",
      "mutton-biryani",
      "ghee-roast-dosa",
      "fish-curry",
      "traditional-payasam"
    ]
  },

  highlights: [
    { icon: "flame", title: "Authentic Recipes", sub: "Rooted in Tamil Culture.", tamil: "பாரம்பரிய சுவை" },
    { icon: "leaf", title: "Banana Leaf Dining", sub: "A Traditional Experience.", tamil: "வாழை இலை விருந்து" },
    { icon: "sparkles", title: "Fresh & Local Ingredients", sub: "From Tamil Nadu.", tamil: "தூய நாட்டுப் பொருட்கள்" },
    { icon: "utensils", title: "Multi Cuisine", sub: "Veg & Non-Veg Delights.", tamil: "சைவம் & அசைவம்" }
  ],

  story: {
    eyebrow: "Our Heritage & Craft",
    heading: "More Than Food. It's Our Tradition.",
    tamil: "விருந்தோம்பல் — எங்கள் பண்பாடு",
    lead: "In Tamil homes, a meal is never hurried—it is an offering of gratitude, aroma, and kinship laid out upon a freshly washed green banana leaf.",
    paragraphs: [
      "From the sun-drenched courtyards of Karaikudi to the breezy shores of Thoothukudi, our kitchen honours centuries-old Tamil culinary wisdom. Whole spices—kalpasi, marathi mokku, Tellicherry pepper, and sun-dried Guntur chillies—are roasted in cast-iron pans and stone-ground fresh every morning.",
      "Every banana leaf is served with traditional precision: cooling kosambari and sweet payasam to the left and bottom, steamed Ponni rice crowned with golden ghee and sambar at the heart, and fiery Chettinad roasts alongside crisp appalam. Whether gathered for a Sunday family Virundhu or an intimate evening supper, Virundhombal—the sacred joy of hosting—guides every plate."
    ],
    pillars: [
      { value: "24+", label: "Stone-ground heirloom spice blends" },
      { value: "100%", label: "Freshly cut Thanjavur banana leaves" },
      { value: "300°", label: "Brass & clay slow-fire cooking" }
    ]
  },

  /* 11 Complete Menu Categories */
  categories: [
    { id: "breakfast", label: "Breakfast", tamil: "காலை உணவு" },
    { id: "idli-dosa", label: "Idli & Dosa", tamil: "இட்லி & தோசை" },
    { id: "meals", label: "Traditional Meals", tamil: "பாரம்பரிய விருந்து" },
    { id: "chettinad", label: "Chettinad Specials", tamil: "செட்டிநாடு சிறப்பு" },
    { id: "biryani", label: "Biryani", tamil: "பிரியாணி" },
    { id: "seafood", label: "Seafood", tamil: "கடல் உணவு" },
    { id: "veg", label: "Vegetarian", tamil: "சைவம்" },
    { id: "non-veg", label: "Non-Vegetarian", tamil: "அசைவம்" },
    { id: "snacks", label: "Snacks", tamil: "சிற்றுண்டி" },
    { id: "desserts", label: "Desserts", tamil: "இனிப்பு" },
    { id: "beverages", label: "Beverages", tamil: "பானங்கள்" }
  ],

  /* 8 Interactive Banana Leaf Filter Categories */
  leafFilters: [
    { id: "all", label: "All Offerings" },
    { id: "meals", label: "Traditional Meals" },
    { id: "biryani", label: "Biryani" },
    { id: "veg", label: "Vegetarian" },
    { id: "non-veg", label: "Non-Vegetarian" },
    { id: "seafood", label: "Seafood" },
    { id: "sides", label: "Side Dishes" },
    { id: "desserts", label: "Desserts" },
    { id: "beverages", label: "Beverages" }
  ],

  spiceLabels: ["Mild & Cooling", "Gentle Spice", "Chettinad Heat", "Fiery Madurai"],

  /* Centralized Menu Items */
  dishes: [
    /* TRADITIONAL MEALS */
    {
      id: "traditional-meals",
      category: "meals",
      leafGroup: "meals",
      isTraditionalMeal: true,
      name: "Traditional Tamil Meals",
      tamil: "பாரம்பரிய தமிழ் சாப்பாடு",
      price: 445,
      spice: 1,
      veg: true,
      img: "traditionalMeals",
      short: "Complete banana leaf Virundhu: Ponni rice, sambar, rasam, poriyal, kootu, aviyal, pickle, appalam & payasam.",
      description: "Our signature royal Tamil banana leaf feast served in authentic traditional order. Steamed Ponni rice at the center with pure cow ghee, drumstick sambar, pepper-garlic rasam, green bean poriyal, chana dal kootu, coconut aviyal, vadu mango pickle, crisp ulundhu appalam, and warm cardamom payasam.",
      ingredients: ["Ponni Rice", "Curry Leaves", "Tamarind", "A2 Ghee"],
      pairing: "Madras Filter Coffee or Neer Mor"
    },
    {
      id: "kalyana-virundhu",
      category: "meals",
      leafGroup: "meals",
      isTraditionalMeal: true,
      name: "Chettinad Kalyana Virundhu",
      tamil: "கல்யாண விருந்து",
      price: 625,
      spice: 2,
      veg: true,
      img: "virundhuFeast",
      short: "Festive 14-course banana leaf banquet with vadai, paruppu payasam, vatha kuzhambu and karaikudi curries.",
      description: "A celebratory South Tamil wedding feast laid across a full Thanjavur banana leaf—featuring golden medu vadai, tangy vatha kuzhambu, pumpkin kootu, beetroot poriyal, mango pachadi, banana chips, curd rice, and rich paal payasam.",
      ingredients: ["Kalpasi", "Mustard", "Coconut", "Jaggery"],
      pairing: "Rose Milk & Jigarthanda"
    },

    /* BREAKFAST */
    {
      id: "ven-pongal",
      category: "breakfast",
      leafGroup: "veg",
      leafZone: "main-left",
      name: "Ghee Ven Pongal & Vadai",
      tamil: "நெய் வெண் பொங்கல் & வடை",
      price: 235,
      spice: 0,
      veg: true,
      img: "gheeVenPongal",
      short: "Silky moong-dal rice porridge tempered with black pepper, cumin, cashews and pure ghee.",
      description: "Morning comfort from temple kitchens—velvety steamed rice and yellow moong dal finished with sizzling whole Tellicherry peppercorns, cumin, ginger, roasted cashews, and fragrant curry leaves, served alongside a crisp medu vadai.",
      ingredients: ["Black Pepper", "Cumin", "Cashews", "Ghee"],
      pairing: "Madras Filter Coffee"
    },
    {
      id: "idiappam-stew",
      category: "breakfast",
      leafGroup: "veg",
      leafZone: "main-left",
      name: "Nool Idiappam & Vegetable Sodhi",
      tamil: "இடியாப்பம் & சொதி",
      price: 265,
      spice: 0,
      veg: true,
      img: "idiyappam",
      short: "Steamed hand-pressed rice string hoppers with Tirunelveli coconut-milk sodhi.",
      description: "Delicate gossamer nests of steamed rice flour paired with Tirunelveli's famed creamy coconut milk stew infused with pearl onions, ginger, curry leaves, and mild green chillies.",
      ingredients: ["Rice Flour", "Coconut Milk", "Pearl Onion", "Ginger"],
      pairing: "Cardamom Sukku Coffee"
    },

    /* IDLI & DOSA */
    {
      id: "idli-sambar",
      category: "idli-dosa",
      leafGroup: "veg",
      leafZone: "main-left",
      name: "Idli and Sambar",
      tamil: "மல்லிப்பூ இட்லி",
      price: 215,
      spice: 1,
      veg: true,
      img: "idliSambar",
      short: "Pillow-soft jasmine idlis with slow-simmered tiffin sambar and three heirloom chutneys.",
      description: "Stone-ground fermented batter steamed into cloud-like Mallipoo idlis, served in a brass platter with shallot-drumstick sambar, fresh white coconut chutney, spicy red kara chutney, and coriander-mint chutney.",
      ingredients: ["Urad Dal", "Shallots", "Coriander", "Coconut"],
      pairing: "Madras Filter Coffee"
    },
    {
      id: "ghee-roast-dosa",
      category: "idli-dosa",
      leafGroup: "veg",
      leafZone: "lower-main",
      name: "Ghee Roast Dosa",
      tamil: "நெய் ரோஸ்ட் தோசை",
      price: 295,
      spice: 1,
      veg: true,
      img: "gheeRoastDosa",
      short: "Crisp caramelised golden dosa brushed with cultured A2 ghee, three chutneys & sambar.",
      description: "Griddled to a shattering golden crisp on seasoned cast iron and lavished with aromatic cultured ghee. Served with roasted garlic-tomato kara chutney, fresh coconut chutney, and steaming brass-bowl sambar.",
      ingredients: ["A2 Ghee", "Fermented Batter", "Fenugreek", "Red Chilli"],
      pairing: "Madras Filter Coffee"
    },
    {
      id: "kari-dosa",
      category: "idli-dosa",
      leafGroup: "non-veg",
      leafZone: "lower-main",
      name: "Madurai Mutton Kari Dosa",
      tamil: "மதுரை கறி தோசை",
      price: 435,
      spice: 2,
      veg: false,
      img: "maduraiMuttonKariDosa",
      short: "Thick Madurai street-style uthappam layered with spiced minced mutton and egg.",
      description: "Madurai's iconic three-layer delicacy—fermented rice batter topped with beaten farm egg and slow-braised Chettinad mutton keema, finished with bone-marrow salna.",
      ingredients: ["Minced Mutton", "Fennel", "Curry Leaves", "Egg"],
      pairing: "Nannari Sarbath"
    },

    /* CHETTINAD SPECIALS */
    {
      id: "chettinad-chicken",
      category: "chettinad",
      leafGroup: "non-veg",
      leafZone: "upper-right",
      name: "Chettinad Chicken",
      tamil: "செட்டிநாடு கோழி கறி",
      price: 525,
      spice: 3,
      veg: false,
      img: "chettinadChicken",
      short: "Fiery Karaikudi chicken simmered in stone-ground kalpasi, star anise and roasted coconut.",
      description: "Free-range chicken cooked slowly in an earthen chatti with freshly dry-roasted coriander seeds, stone flower (kalpasi), marathi mokku, pearl onions, and crushed black pepper—deep, earthy, and unapologetically aromatic.",
      ingredients: ["Kalpasi", "Marathi Mokku", "Black Pepper", "Shallots"],
      pairing: "Parotta or Traditional Meals"
    },
    {
      id: "mutton-chukka",
      category: "chettinad",
      leafGroup: "non-veg",
      leafZone: "upper-center",
      name: "Karaikudi Mutton Chukka",
      tamil: "மட்டன் சுக்கா வறுவல்",
      price: 585,
      spice: 3,
      veg: false,
      img: "karaikudiMuttonChukka",
      short: "Pan-roasted tender goat morsels tossed in crushed pepper, fennel and crisp curry leaves.",
      description: "Slow-braised goat shoulder seared dry in a heavy iron kadai with caramelised small onions, freshly cracked black pepper, fennel, and a final drizzle of cold-pressed gingelly oil.",
      ingredients: ["Gingelly Oil", "Fennel", "Black Pepper", "Curry Leaves"],
      pairing: "Madurai Jigarthanda"
    },

    /* BIRYANI */
    {
      id: "mutton-biryani",
      category: "biryani",
      leafGroup: "biryani",
      isBiryani: true,
      name: "Mutton Biryani",
      tamil: "திண்டுக்கல் மட்டன் பிரியாணி",
      price: 595,
      spice: 2,
      veg: false,
      img: "muttonBiryani",
      short: "Aromatic Dindigul seeraga samba rice dum-cooked with succulent spiced mutton and brinjal gravy.",
      description: "Crafted with heirloom short-grain seeraga samba rice, tender goat cuts marinated in hung curd, mint, coriander, and freshly ground whole spices. Sealed over charcoal dum and served on its own banana leaf with onion pachadi and ennai kathirikai.",
      ingredients: ["Seeraga Samba", "Star Anise", "Mint", "Ghee"],
      pairing: "Ennai Kathirikai & Raita"
    },
    {
      id: "ambur-chicken-biryani",
      category: "biryani",
      leafGroup: "biryani",
      isBiryani: true,
      name: "Ambur Chicken Dum Biryani",
      tamil: "செட்டிநாடு சிக்கன் பிரியாணி",
      price: 495,
      spice: 2,
      veg: false,
      img: "amburChickenBiryani",
      short: "Tangy soaked red-chilli paste, seeraga samba rice and bone-in chicken slow-steamed over wood embers.",
      description: "From the historic kitchens of Ambur—soaked dried red chillies ground into a vibrant paste, folded with curd, tomato, mint, and aromatic seeraga samba rice.",
      ingredients: ["Seeraga Samba", "Dried Chilli", "Cardamom", "Mint"],
      pairing: "Nannari Lime Fizz"
    },
    {
      id: "kaalan-biryani",
      category: "biryani",
      leafGroup: "biryani",
      isBiryani: true,
      name: "Kongu Mushroom & Jackfruit Biryani",
      tamil: "காளான் சீரக சம்பா பிரியாணி",
      price: 415,
      spice: 2,
      veg: true,
      img: "konguMushroomBiryani",
      short: "Kongunadu-style seeraga samba dum biryani with wild mushrooms, tender jackfruit and cashews.",
      description: "Fragrant seeraga samba rice steamed with button mushrooms, young jackfruit, roasted cashews, mint, and freshly ground Kongu masala.",
      ingredients: ["Seeraga Samba", "Wild Mushroom", "Cashew", "Clove"],
      pairing: "Cucumber Mint Raita"
    },

    /* SEAFOOD */
    {
      id: "fish-curry",
      category: "seafood",
      leafGroup: "seafood",
      leafZone: "upper-left",
      name: "Fish Curry",
      tamil: "நெய் மீன் குழம்பு",
      price: 565,
      spice: 2,
      veg: false,
      img: "fishCurry",
      short: "Coastal Tamil Meen Kuzhambu—seer fish steaks simmered in tangy tamarind, fenugreek and gingelly oil.",
      description: "Line-caught Vanjaram (seer fish) gently poached in a clay-pot gravy of aged tamarind, toasted fenugreek, shallots, garlic cloves, and pure sesame oil—bright, sour, and deeply savoury.",
      ingredients: ["Seer Fish", "Aged Tamarind", "Fenugreek", "Sesame Oil"],
      pairing: "Steamed Ponni Rice"
    },
    {
      id: "prawn-masala",
      category: "seafood",
      leafGroup: "seafood",
      leafZone: "side-bowl-1",
      name: "Prawn Masala",
      tamil: "இறால் மிளகு வறுவல்",
      price: 645,
      spice: 3,
      veg: false,
      img: "prawnMasala",
      short: "Plump coastal tiger prawns roasted in caramelised shallots, crushed black pepper and curry leaves.",
      description: "Rameswaram tiger prawns tossed on high flame with finely diced small onions, tomato reduction, freshly cracked Tellicherry black pepper, and crisp curry leaves.",
      ingredients: ["Tiger Prawns", "Tellicherry Pepper", "Shallots", "Curry Leaves"],
      pairing: "Malabar Flaky Parotta"
    },
    {
      id: "nethili-fry",
      category: "seafood",
      leafGroup: "seafood",
      leafZone: "side-bowl-2",
      name: "Crispy Nethili Meen Varuval",
      tamil: "நெத்திலி மீன் வறுவல்",
      price: 425,
      spice: 2,
      veg: false,
      img: "nethiliMeenVaruval",
      short: "Crisp spiced anchovies marinated in turmeric, garlic and red chilli, shallow-fried with curry leaves.",
      description: "Fresh coastal silver anchovies coated in a tangy paste of Kashmiri chilli, turmeric, fennel, and ginger-garlic, fried crisp and scattered with blistered curry leaves.",
      ingredients: ["Anchovies", "Turmeric", "Garlic", "Fennel"],
      pairing: "Neer Mor"
    },

    /* VEGETARIAN */
    {
      id: "ennai-kathirikai",
      category: "veg",
      leafGroup: "veg",
      leafZone: "upper-center",
      name: "Ennai Kathirikai Kuzhambu",
      tamil: "எண்ணெய் கத்திரிக்காய்",
      price: 345,
      spice: 2,
      veg: true,
      img: "ennaiKathirikai",
      short: "Baby purple brinjals stuffed with roasted sesame-peanut masala in rich tamarind gravy.",
      description: "Tender purple brinjals slit and stuffed with roasted white sesame, peanuts, coriander, and fenugreek, then simmered in pure gingelly oil and tamarind nectar.",
      ingredients: ["Baby Brinjal", "Sesame", "Tamarind", "Peanuts"],
      pairing: "Steamed Rice or Biryani"
    },
    {
      id: "aviyal-poriyal",
      category: "veg",
      leafGroup: "sides",
      leafZone: "upper-left",
      name: "Thanjavur Aviyal & Poriyal Duo",
      tamil: "அவியல் & பொரியல்",
      price: 275,
      spice: 0,
      veg: true,
      img: "traditionalMeals",
      short: "Heirloom vegetables simmered in fresh coconut-cumin curd alongside mustard-tempered beans poriyal.",
      description: "A cooling, nourishing pairing from the Cauvery delta—drumstick, ash gourd, and raw banana folded into fresh ground coconut and curd, served beside green beans sautéed with grated coconut.",
      ingredients: ["Coconut Oil", "Cumin", "Drumstick", "Curd"],
      pairing: "Traditional Tamil Meals"
    },
    {
      id: "kootu-rasam",
      category: "veg",
      leafGroup: "sides",
      leafZone: "katori-1",
      name: "Milagu Rasam & Chow-Chow Kootu",
      tamil: "மிளகு ரசம் & கூட்டு",
      price: 245,
      spice: 1,
      veg: true,
      img: "milaguRasamKootu",
      short: "Aromatic brass-vessel pepper-garlic rasam paired with mild coconut-lentil kootu.",
      description: "Restorative heirloom rasam steeped with crushed black pepper, cumin, garlic, ripe country tomatoes, and fresh coriander, paired with silky moong-dal chow-chow kootu.",
      ingredients: ["Black Pepper", "Cumin", "Moong Dal", "Coriander"],
      pairing: "Appalam & Rice"
    },

    /* NON-VEGETARIAN */
    {
      id: "nattu-kozhi-perattal",
      category: "non-veg",
      leafGroup: "non-veg",
      leafZone: "upper-right",
      name: "Nattu Kozhi Pepper Roast",
      tamil: "நாட்டுக்கோழி மிளகு வறுவல்",
      price: 545,
      spice: 3,
      veg: false,
      img: "nattuKozhiPepperRoast",
      short: "Country chicken slow-roasted in small onions, turmeric and freshly pounded black pepper.",
      description: "Farm-raised country chicken braised in a stone-ground paste of shallots, ginger, garlic, turmeric, and generous cracked pepper until richly glazed.",
      ingredients: ["Country Chicken", "Shallots", "Black Pepper", "Turmeric"],
      pairing: "Madurai Parotta"
    },
    {
      id: "kothu-parotta",
      category: "non-veg",
      leafGroup: "non-veg",
      leafZone: "lower-main",
      name: "Madurai Chicken Kothu Parotta",
      tamil: "கொத்து பரோட்டா",
      price: 425,
      spice: 2,
      veg: false,
      img: "maduraiKothuParotta",
      short: "Flaky parotta minced rhythmically on a hot iron tawa with egg, roasted chicken and spicy salna.",
      description: "Hand-tossed flaky Madurai parottas chopped fine with farm eggs, shredded roast chicken, onions, curry leaves, and slow-simmered spicy salna gravy.",
      ingredients: ["Flaky Parotta", "Salna", "Curry Leaves", "Egg"],
      pairing: "Onion Raita"
    },

    /* SNACKS */
    {
      id: "medu-vada",
      category: "snacks",
      leafGroup: "sides",
      leafZone: "lower-left",
      name: "Medu Vadai & Murukku Basket",
      tamil: "மெது வடை",
      price: 195,
      spice: 1,
      veg: true,
      img: "meduVadai",
      short: "Golden crisp lentil doughnuts studded with black pepper and curry leaves, with chutney.",
      description: "Airy hand-shaped urad dal vadai fried golden so the crust crackles while the centre stays cloud-soft, accompanied by fresh coconut chutney and Kai Murukku.",
      ingredients: ["Urad Dal", "Black Pepper", "Ginger", "Curry Leaves"],
      pairing: "Madras Filter Coffee"
    },
    {
      id: "vazhaipoo-vadai",
      category: "snacks",
      leafGroup: "sides",
      leafZone: "lower-left",
      name: "Vazhaipoo Banana Blossom Vadai",
      tamil: "வாழைப்பூ வடை",
      price: 235,
      spice: 1,
      veg: true,
      img: "vazhaipooVadai",
      short: "Crisp chana-dal fritters folded with tender banana blossoms, fennel and green chillies.",
      description: "Finely chopped banana florets blended with soaked Bengal gram, fennel seeds, small onions, and curry leaves, pressed thin and fried golden.",
      ingredients: ["Banana Blossom", "Chana Dal", "Fennel", "Shallots"],
      pairing: "Spiced Neer Mor"
    },

    /* DESSERTS */
    {
      id: "traditional-payasam",
      category: "desserts",
      leafGroup: "desserts",
      leafZone: "dessert",
      name: "Traditional Payasam",
      tamil: "இளநீர் பால் பாயசம்",
      price: 245,
      spice: 0,
      veg: true,
      img: "traditionalPayasam",
      short: "Velvety tender-coconut & saffron milk payasam topped with ghee-roasted cashews.",
      description: "A jewel of Tamil festive dining—slow-reduced milk infused with green cardamom, Kashmir saffron, tender coconut ribbons, and golden ghee-toasted cashews and raisins.",
      ingredients: ["Tender Coconut", "Saffron", "Cardamom", "Cashews"],
      pairing: "Served chilled or warm"
    },
    {
      id: "madurai-jigarthanda",
      category: "desserts",
      leafGroup: "desserts",
      leafZone: "dessert",
      name: "Madurai Royal Jigarthanda",
      tamil: "மதுரை ஜிகர்தண்டா",
      price: 225,
      spice: 0,
      veg: true,
      img: "maduraiJigarthanda",
      short: "Chilled reduced milk, almond gum (badam pisin), sarsaparilla syrup and house basundi.",
      description: "Madurai's beloved cooling elixir layered with soaked badam pisin, wild nannari root syrup, slow-cooked milk reduction, and hand-churned malai ice cream.",
      ingredients: ["Badam Pisin", "Nannari Root", "Reduced Milk", "Malai"],
      pairing: "Enjoy after Chettinad spice"
    },

    /* BEVERAGES */
    {
      id: "filter-coffee",
      category: "beverages",
      leafGroup: "beverages",
      leafZone: "beverage",
      name: "Madras Degree Filter Coffee",
      tamil: "கும்பகோணம் டிகிரி காபி",
      price: 145,
      spice: 0,
      veg: true,
      img: "madrasFilterCoffee",
      short: "Chikmagalur Peaberry decoction frothed with rich farm milk in a brass davara tumbler.",
      description: "Slow-dripped brass-filter decoction blended with chicory and frothed sky-high with steaming full-cream milk, poured in traditional Kumbakonam davara & tumbler.",
      ingredients: ["Peaberry Roast", "Chicory", "Farm Milk", "Brass Davara"],
      pairing: "Medu Vadai or Ghee Roast"
    },
    {
      id: "neer-mor",
      category: "beverages",
      leafGroup: "beverages",
      leafZone: "beverage",
      name: "Spiced Clay-Pot Neer Mor",
      tamil: "மண்பானை நீர்மோர்",
      price: 125,
      spice: 0,
      veg: true,
      img: "spicedNeerMor",
      short: "Chilled churned buttermilk tempered with green chilli, ginger, mustard and curry leaves.",
      description: "Cooling clay-pot buttermilk whisked light with crushed ginger, raw mango bits, fresh coriander, curry leaves, and a hint of roasted asafoetida.",
      ingredients: ["Cultured Curd", "Ginger", "Curry Leaves", "Asafoetida"],
      pairing: "Traditional Tamil Meals"
    }
  ],

  /* 8 Horizontal Showcase Signature Dishes (exact prompt list) */
  signatures: [
    "chettinad-chicken",
    "mutton-biryani",
    "traditional-meals",
    "fish-curry",
    "ghee-roast-dosa",
    "prawn-masala",
    "idli-sambar",
    "traditional-payasam"
  ],

  /* Editorial Gallery */
  gallery: [
    { key: "traditionalMeals", title: "Royal Banana Leaf Virundhu", cat: "Traditional Meals", tall: true },
    { key: "galleryInterior", title: "Chettinad Teak & Kuthuvilakku Hall", cat: "Restaurant Interiors", tall: false },
    { key: "idiyappam", title: "Brass Platter Nool Idiappam", cat: "Tamil Cooking", tall: true },
    { key: "chettinadChicken", title: "Karaikudi Chettinad Roast", cat: "Chettinad Dishes", tall: false },
    { key: "muttonBiryani", title: "Seeraga Samba Dum Biryani", cat: "Banana Leaf Dining", tall: false },
    { key: "madrasFilterCoffee", title: "Kumbakonam Brass Davara Tumbler", cat: "Brass Serving Vessels", tall: true },
    { key: "gheeRoastDosa", title: "Golden A2 Ghee Roast", cat: "Family Dining", tall: false },
    { key: "gheeVenPongal", title: "Ghee Pongal & Crisp Vadai", cat: "Morning Tiffin", tall: false }
  ],

  /* Customer Testimonials */
  testimonials: [
    {
      name: "Meenakshi Sundaram",
      city: "Chennai",
      rating: 5,
      quote: "The moment the fresh banana leaf was sprinkled with water and the Ponni rice arrived with piping hot sambar, I felt transported straight to my grandmother's courtyard in Karaikudi."
    },
    {
      name: "Arjun Krishnan",
      city: "Bengaluru",
      rating: 5,
      quote: "Extraordinary restraint and authenticity. The Chettinad Chicken carries real kalpasi depth without drowning in cream, and the Dindigul Mutton Biryani on its own leaf is unforgettable."
    },
    {
      name: "Kavitha Ramanathan",
      city: "Coimbatore",
      rating: 5,
      quote: "From the gleaming brass davara coffee to the interactive banana leaf feast for our family anniversary, THE WOK elevates Tamil dining to true international luxury."
    },
    {
      name: "Siddharth Menon",
      city: "Mumbai",
      rating: 5,
      quote: "The Meen Kuzhambu and Madurai Ghee Roast Dosa alone are worth flying in for. Impeccable hospitality and an atmosphere glowing with brass lamps and heritage teak."
    }
  ]
};

/* Lookup helpers */
WOK.dish = function (id) {
  for (var i = 0; i < WOK.data.dishes.length; i++) {
    if (WOK.data.dishes[i].id === id) return WOK.data.dishes[i];
  }
  return null;
};

WOK.category = function (id) {
  for (var i = 0; i < WOK.data.categories.length; i++) {
    if (WOK.data.categories[i].id === id) return WOK.data.categories[i];
  }
  return { id: id, label: id, tamil: "" };
};

WOK.formatPrice = function (n) {
  var c = WOK.data.restaurant.currency;
  return c.symbol + Number(n).toLocaleString(c.locale, { maximumFractionDigits: 0 });
};
