/* ==========================================================================
   01 — HERO SECTION (Reference-Matched Ceremonial Tamil Banana Leaf Split)
   ========================================================================== */
WOK.hero = (function () {
  var U = WOK.util, D = WOK.data;
  var el = {}, ids = [], active = 0, tl = null, priceProxy = { v: 445 };

  function renderFeatured(idx, animate) {
    active = U.mod(idx, ids.length);
    var dish = WOK.dish(ids[active]);

    function applyText() {
      el.name.textContent = dish.id === "traditional-meals" ? "Traditional Meals" : dish.name;
      el.count.innerHTML = "<em>" + U.pad(active + 1) + "</em> / " + U.pad(ids.length);
      el.insetImg.src = WOK.img.forDish(dish);
      el.insetImg.alt = dish.name;
      el.insetName.textContent = dish.name;
      el.inset.classList.toggle("is-visible", active !== 0);
    }

    if (!animate || U.reduced()) {
      applyText();
      el.price.textContent = "₹ " + Number(dish.price).toLocaleString("en-IN");
      priceProxy.v = dish.price;
      return;
    }

    if (tl) tl.kill();
    tl = gsap.timeline({ defaults: { ease: "expo.out" } })
      .to([el.name, el.price], { autoAlpha: 0, y: -8, duration: .2, ease: "power2.in" }, 0)
      .add(applyText)
      .fromTo([el.name, el.price], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .55, stagger: .04 })
      .to(priceProxy, {
        v: dish.price,
        duration: .55,
        ease: "power2.out",
        onUpdate: function () {
          el.price.textContent = "₹ " + Math.round(priceProxy.v / 5) * 5;
        },
        onComplete: function () {
          el.price.textContent = "₹ " + Number(dish.price).toLocaleString("en-IN");
        }
      }, 0);
  }

  function introAnimations() {
    if (U.reduced()) return;
    var titleLines = U.$$(".hero__title .mask > span", el.root);
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(el.eyebrow, { autoAlpha: 0, y: 14, duration: .7 }, .08)
      .from(titleLines, { yPercent: 110, duration: .95, stagger: .09 }, .15)
      .from([el.desc, el.featured, el.controls], { autoAlpha: 0, y: 18, duration: .8, stagger: .08 }, .4)
      .from(el.ceremonial, { autoAlpha: 0, x: 30, duration: 1.05 }, .2);
  }

  function openDishModal() {
    var dish = WOK.dish(ids[active]);
    WOK.dishModal.open(dish.id, el.insetImg, {
      list: ids,
      onNavigate: function (dir) {
        renderFeatured(active + dir, true);
        return ids[active];
      }
    });
  }

  return {
    init: function () {
      el.root = U.$("[data-hero]");
      if (!el.root) return;
      ids = D.hero.featuredIds.slice();

      el.eyebrow = U.$("[data-hero-eyebrow]", el.root);
      el.desc = U.$("[data-hero-desc]", el.root);
      el.featured = U.$("[data-hero-featured]", el.root);
      el.name = U.$("[data-hero-name]", el.root);
      el.price = U.$("[data-hero-price]", el.root);
      el.controls = U.$("[data-hero-controls]", el.root);
      el.count = U.$("[data-hero-count]", el.root);
      el.ceremonial = U.$("[data-hero-ceremonial]", el.root);
      el.inset = U.$("[data-hero-inset]", el.root);
      el.insetImg = U.$("[data-hero-inset-img]", el.root);
      el.insetName = U.$("[data-hero-inset-name]", el.root);

      el.eyebrow.textContent = D.hero.eyebrow;
      el.desc.textContent = D.hero.description;
      U.$("[data-hero-view-label]", el.root).textContent = D.hero.cta;

      renderFeatured(0, false);

      U.$("[data-hero-prev]", el.root).addEventListener("click", function () { renderFeatured(active - 1, true); });
      U.$("[data-hero-next]", el.root).addEventListener("click", function () { renderFeatured(active + 1, true); });
      U.$("[data-hero-view]", el.root).addEventListener("click", function (e) { e.preventDefault(); openDishModal(); });
      el.inset.addEventListener("click", openDishModal);

      introAnimations();
    }
  };
})();
