/* ==========================================================================
   04 — INTERACTIVE BANANA LEAF ORDERING (Signature Feature)
   Uses 100% real culinary photographs framed cleanly onto traditional
   non-overlapping banana leaf zones (and a separate leaf for Biryani).
   ========================================================================== */
WOK.bananaLeaf = (function () {
  var U = WOK.util, D = WOK.data;
  var activeFilter = "all", root, prevMainIds = [], prevBiryaniIds = [];

  /* Real photographic Virundhu dishes placed in traditional non-overlapping leaf zones */
  var MEAL_PIECES = [
    { key: "traditionalMeals", x: 45, y: 55, size: 24, label: "Ponni Rice & Feast" },
    { key: "milaguRasamKootu", x: 30, y: 24, size: 15, label: "Rasam & Kootu" },
    { key: "ennaiKathirikai", x: 51, y: 23, size: 15, label: "Brinjal Kuzhambu" },
    { key: "idliSambar", x: 70, y: 24, size: 15, label: "Sambar & Chutney" },
    { key: "fishCurry", x: 74, y: 51, size: 15, label: "Meen Kuzhambu" },
    { key: "madrasFilterCoffee", x: 73, y: 76, size: 14, label: "Brass Davara" },
    { key: "traditionalPayasam", x: 22, y: 74, size: 15, label: "Payasam" },
    { key: "meduVadai", x: 21, y: 46, size: 14, label: "Medu Vadai" }
  ];

  /* Dedicated non-overlapping slots around the banana leaf */
  var EXTRA_SLOTS_WITH_MEAL = [
    { x: 88, y: 27, size: 15 },
    { x: 89, y: 52, size: 15 },
    { x: 89, y: 77, size: 15 },
    { x: 13, y: 26, size: 14 },
    { x: 42, y: 80, size: 14 },
    { x: 58, y: 80, size: 14 },
    { x: 12, y: 56, size: 14 },
    { x: 61, y: 39, size: 14 }
  ];

  var FREE_SLOTS = [
    { x: 47, y: 53, size: 21 },
    { x: 25, y: 34, size: 17 },
    { x: 70, y: 34, size: 17 },
    { x: 24, y: 70, size: 17 },
    { x: 72, y: 70, size: 17 },
    { x: 48, y: 23, size: 16 },
    { x: 87, y: 50, size: 16 },
    { x: 14, y: 50, size: 16 },
    { x: 52, y: 80, size: 16 },
    { x: 86, y: 25, size: 15 }
  ];

  var BIRYANI_SLOTS = [
    { x: 34, y: 52, size: 27 },
    { x: 66, y: 52, size: 27 },
    { x: 50, y: 52, size: 25 }
  ];

  function matchesFilter(dish) {
    if (activeFilter === "all") return true;
    return dish.leafGroup === activeFilter || dish.category === activeFilter;
  }

  function renderFilters() {
    var box = U.$("[data-leaf-filters]", root);
    box.innerHTML = D.leafFilters.map(function (f) {
      return '<button class="pill-btn ' + (f.id === activeFilter ? "is-active" : "") + '" type="button" data-lf="' + f.id + '">' + U.esc(f.label) + "</button>";
    }).join("");
  }

  function renderPicker(cartSnap) {
    var box = U.$("[data-leaf-picker]", root);
    var inCart = {};
    cartSnap.items.forEach(function (i) { inCart[i.id] = i.qty; });

    var list = D.dishes.filter(matchesFilter);
    box.innerHTML = list.map(function (d) {
      var q = inCart[d.id] || 0;
      return '<button class="pick-card ' + (q ? "is-on-leaf" : "") + '" type="button" data-leaf-add="' + d.id + '">' +
        '<img class="pick-card__img" src="' + WOK.img.forDish(d) + '" alt="' + U.esc(d.name) + '">' +
        '<div class="pick-card__info">' +
          '<div class="pick-card__name">' + U.esc(d.name) + "</div>" +
          '<div class="pick-card__meta">' + U.dietMark(d.veg) + "<span>" + WOK.formatPrice(d.price) + "</span>" + (q ? "<span>· " + q + " on leaf</span>" : "") + "</div>" +
        "</div>" +
        '<span class="pick-card__add" aria-hidden="true">' + (q ? q : "+") + "</span>" +
      "</button>";
    }).join("");
  }

  function renderLeafBoard(cartSnap) {
    var mainLayer = U.$("[data-leaf-main-items]", root);
    var emptyMsg = U.$("[data-leaf-empty]", root);
    var biryaniWrap = U.$("[data-biryani-board]", root);
    var biryaniLayer = U.$("[data-leaf-biryani-items]", root);

    var mealItems = cartSnap.items.filter(function (it) { return it.dish.isTraditionalMeal; });
    var biryaniItems = cartSnap.items.filter(function (it) { return it.dish.isBiryani; });
    var otherItems = cartSnap.items.filter(function (it) { return !it.dish.isTraditionalMeal && !it.dish.isBiryani; });

    var hasMain = mealItems.length > 0 || otherItems.length > 0;
    emptyMsg.style.display = hasMain ? "none" : "grid";

    var mainHTML = "";
    var currentMainIds = [];

    if (mealItems.length > 0) {
      currentMainIds.push("meal-set");
      MEAL_PIECES.forEach(function (p) {
        mainHTML += '<div class="leaf-item leaf-item--photo" data-anim-id="meal-' + p.key + '" style="left:' + p.x + "%;top:" + p.y + "%;--item-size:" + p.size + '%;">' +
          '<img class="leaf-item__img" src="' + WOK.img.get(p.key) + '" alt="' + U.esc(p.label) + '">' +
          '<span class="leaf-item__tag">' + U.esc(p.label) + "</span>" +
        "</div>";
      });
    }

    var slotPool = mealItems.length > 0 ? EXTRA_SLOTS_WITH_MEAL : FREE_SLOTS;
    otherItems.forEach(function (it, idx) {
      var slot = slotPool[idx % slotPool.length];
      currentMainIds.push(it.id);
      mainHTML += '<div class="leaf-item leaf-item--photo" data-anim-id="' + it.id + '" data-leaf-remove="' + it.id + '" title="Click to remove ' + U.esc(it.name) + '" style="left:' + slot.x + "%;top:" + slot.y + "%;--item-size:" + slot.size + '%;">' +
        '<img class="leaf-item__img" src="' + it.img + '" alt="' + U.esc(it.name) + '">' +
        '<span class="leaf-item__tag">' + U.esc(it.name) + (it.qty > 1 ? " ×" + it.qty : "") + "</span>" +
      "</div>";
    });
    mainLayer.innerHTML = mainHTML;

    if (!U.reduced()) {
      currentMainIds.forEach(function (id) {
        if (prevMainIds.indexOf(id) === -1) {
          var targets = id === "meal-set"
            ? U.$$("[data-anim-id^='meal-']", mainLayer)
            : U.$$("[data-anim-id='" + id + "']", mainLayer);
          gsap.from(targets, { scale: .35, autoAlpha: 0, y: -20, duration: .65, stagger: .05, ease: "back.out(1.6)" });
        }
      });
    }
    prevMainIds = currentMainIds;

    biryaniWrap.classList.toggle("is-active", biryaniItems.length > 0);
    var biryaniHTML = "";
    var currentBiryaniIds = [];
    biryaniItems.forEach(function (it, idx) {
      var slot = BIRYANI_SLOTS[idx % BIRYANI_SLOTS.length];
      currentBiryaniIds.push(it.id);
      biryaniHTML += '<div class="leaf-item leaf-item--photo" data-anim-id="biryani-' + it.id + '" data-leaf-remove="' + it.id + '" title="Click to remove ' + U.esc(it.name) + '" style="left:' + slot.x + "%;top:" + slot.y + "%;--item-size:" + slot.size + '%;">' +
        '<img class="leaf-item__img" src="' + it.img + '" alt="' + U.esc(it.name) + '">' +
        '<span class="leaf-item__tag">' + U.esc(it.name) + (it.qty > 1 ? " ×" + it.qty : "") + "</span>" +
      "</div>";
    });
    biryaniLayer.innerHTML = biryaniHTML;

    if (!U.reduced() && biryaniItems.length > 0) {
      currentBiryaniIds.forEach(function (id) {
        if (prevBiryaniIds.indexOf(id) === -1) {
          gsap.from(U.$$("[data-anim-id='biryani-" + id + "']", biryaniLayer), {
            scale: .4, autoAlpha: 0, y: -18, duration: .65, ease: "back.out(1.6)"
          });
        }
      });
    }
    prevBiryaniIds = currentBiryaniIds;
  }

  function renderTicket(cartSnap) {
    var list = U.$("[data-ticket-list]", root);
    var checkoutBtn = U.$("[data-leaf-checkout]", root);
    if (!cartSnap.items.length) {
      list.innerHTML = '<p style="font-size:14px;color:var(--ink-soft);padding:12px 0;">Select any dish above or from the menu to place it onto your banana leaf.</p>';
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = ".55";
    } else {
      checkoutBtn.disabled = false;
      checkoutBtn.style.opacity = "1";
      list.innerHTML = cartSnap.items.map(function (it) {
        return '<div class="ticket-row">' +
          '<img class="ticket-row__img" src="' + it.img + '" alt="' + U.esc(it.name) + '">' +
          '<div><div class="ticket-row__title">' + U.esc(it.name) + '</div><div class="ticket-row__price">' + WOK.formatPrice(it.line) + "</div></div>" +
          '<div class="ticket-row__qty">' +
            '<button class="qty-btn" type="button" data-ldec="' + it.id + '" aria-label="Decrease">-</button>' +
            "<span>" + it.qty + "</span>" +
            '<button class="qty-btn" type="button" data-linc="' + it.id + '" aria-label="Increase">+</button>' +
            '<button class="qty-del" type="button" data-ldel="' + it.id + '" aria-label="Remove from leaf">' + WOK.icon("trash-2") + "</button>" +
          "</div></div>";
      }).join("");
    }
    U.$("[data-ticket-sub]", root).textContent = WOK.formatPrice(cartSnap.subtotal);
    U.$("[data-ticket-tax]", root).textContent = WOK.formatPrice(cartSnap.tax);
    U.$("[data-ticket-total]", root).textContent = WOK.formatPrice(cartSnap.total);
  }

  function triggerCheckout() {
    var s = WOK.cart.get();
    var toast = U.$("[data-checkout-toast]");
    if (!toast) return;
    if (!s.items.length) {
      toast.innerHTML = "<strong>Your leaf is empty</strong><p style='font-size:13px;margin-top:4px;'>Add at least one Tamil dish before checking out.</p>";
    } else {
      toast.innerHTML = "<strong>Vanakkam! Order Ready (" + WOK.formatPrice(s.total) + ")</strong><p style='font-size:13px;margin-top:4px;'>" + s.count + " dish" + (s.count > 1 ? "es" : "") + " prepared for your banana leaf dining experience. Complete your table booking below or present this ticket at THE WOK.</p>";
    }
    toast.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.classList.remove("is-on"); }, 5000);
  }

  return {
    init: function () {
      root = U.$("[data-dining]");
      if (!root) return;

      U.$$("[data-leaf-bg]", root).forEach(function (img) {
        img.src = WOK.img.get("emptyLeaf");
      });

      renderFilters();

      root.addEventListener("click", function (e) {
        var f = e.target.closest("[data-lf]");
        if (f) {
          activeFilter = f.getAttribute("data-lf");
          renderFilters();
          renderPicker(WOK.cart.get());
          return;
        }
        var add = e.target.closest("[data-leaf-add]");
        if (add) { WOK.cart.add(add.getAttribute("data-leaf-add")); return; }
        var rem = e.target.closest("[data-leaf-remove]");
        if (rem) { WOK.cart.remove(rem.getAttribute("data-leaf-remove")); return; }
        var inc = e.target.closest("[data-linc]");
        var dec = e.target.closest("[data-ldec]");
        var del = e.target.closest("[data-ldel]");
        if (inc) WOK.cart.inc(inc.getAttribute("data-linc"));
        else if (dec) WOK.cart.dec(dec.getAttribute("data-ldec"));
        else if (del) WOK.cart.remove(del.getAttribute("data-ldel"));
        else if (e.target.closest("[data-leaf-clear]")) WOK.cart.clear();
        else if (e.target.closest("[data-leaf-checkout]")) triggerCheckout();
      });

      WOK.cart.subscribe(function (snap) {
        renderPicker(snap);
        renderLeafBoard(snap);
        renderTicket(snap);
      });

      WOK.bus.on("checkout:trigger", triggerCheckout);
    }
  };
})();
