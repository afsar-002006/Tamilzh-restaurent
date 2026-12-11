/* ==========================================================================
   CENTRAL IMAGE CONFIG — THE WOK (Authentic Tamil Cuisine)
   Every dish maps to its dedicated, properly named culinary photograph.
   ========================================================================== */
window.WOK = window.WOK || {};

WOK.images = {
  /* Hero, Banana Leaf Stage & Interiors */
  heroCeremonial: "assets/img/tamil/hero-ceremonial-leaf.jpg",
  emptyLeaf: "assets/img/tamil/empty-banana-leaf.jpg",
  galleryInterior: "assets/img/tamil/gallery-interior.jpg",
  storyKitchen: "assets/img/tamil/gallery-interior.jpg",

  /* Dedicated Dish Photography (properly named per dish) */
  traditionalMeals: "assets/img/tamil/traditional-meals.jpg",
  virundhuFeast: "assets/img/tamil/virundhu-feast.jpg",
  milaguRasamKootu: "assets/img/tamil/milagu-rasam-kootu.jpg",
  gheeVenPongal: "assets/img/tamil/ghee-ven-pongal.jpg",
  idiyappam: "assets/img/tamil/idiyappam.jpg",
  meduVadai: "assets/img/tamil/medu-vadai.jpg",
  vazhaipooVadai: "assets/img/tamil/vazhaipoo-vadai.jpg",
  idliSambar: "assets/img/tamil/idli-sambar.jpg",
  gheeRoastDosa: "assets/img/tamil/ghee-roast-dosa.jpg",
  maduraiMuttonKariDosa: "assets/img/tamil/madurai-mutton-kari-dosa.jpg",
  maduraiKothuParotta: "assets/img/tamil/madurai-kothu-parotta.jpg",
  chettinadChicken: "assets/img/tamil/chettinad-chicken.jpg",
  karaikudiMuttonChukka: "assets/img/tamil/karaikudi-mutton-chukka.jpg",
  nattuKozhiPepperRoast: "assets/img/tamil/nattu-kozhi-pepper-roast.jpg",
  muttonBiryani: "assets/img/tamil/mutton-biryani.jpg",
  amburChickenBiryani: "assets/img/tamil/ambur-chicken-biryani.jpg",
  konguMushroomBiryani: "assets/img/tamil/kongu-mushroom-biryani.jpg",
  fishCurry: "assets/img/tamil/fish-curry.jpg",
  prawnMasala: "assets/img/tamil/prawn-masala.jpg",
  nethiliMeenVaruval: "assets/img/tamil/nethili-meen-varuval.jpg",
  ennaiKathirikai: "assets/img/tamil/ennai-kathirikai.jpg",
  traditionalPayasam: "assets/img/tamil/traditional-payasam.jpg",
  maduraiJigarthanda: "assets/img/tamil/madurai-jigarthanda.jpg",
  madrasFilterCoffee: "assets/img/tamil/madras-filter-coffee.jpg",
  spicedNeerMor: "assets/img/tamil/spiced-neer-mor.jpg"
};

WOK.img = {
  get: function (key) {
    return WOK.images[key] || WOK.images.traditionalMeals;
  },
  forDish: function (dish) {
    if (!dish) return WOK.images.traditionalMeals;
    return WOK.images[dish.img] || WOK.images.traditionalMeals;
  }
};
