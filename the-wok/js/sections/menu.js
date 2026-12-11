/* ==========================================================================
   05 — MENU SECTION (11 Categories + Separate Veg & Non-Veg Sections)
   ========================================================================== */
WOK.menu = (function () {
  var U = WOK.util, D = WOK.data;
  var activeCat = "all", activeDiet = "all", root;

  function renderTabs() {
    var box = U.$("[data-menu-tabs]", root);
    var tabs = [{ id: "all", label: "All Categories" }].concat(D.categories);
    box.innerHTML = tabs.map(function (c) {
      return '<button class="pill-btn ' + (c.id === activeCat ? "is-active" : "") + '" type="button" data-mcat="' + c.id + '">' + U.esc(c.label) + "</button>";
    }).join("");
  }

  function cardHTML(d) {
    var cat = WOK.category(d.category);
    var q = WOK.cart.qty(d.id);
    return '<article class="menu-card">' +
      '<div class="menu-card__media" data-mview="' + d.id + '">' +
        '<img src="' + WOK.img.forDish(d) + '" alt="' + U.esc(d.name) + '" loading="lazy">' +
        '<span class="menu-card__cat">' + U.esc(cat.label) + "</span>" +
      "</div>" +
      '<div class="menu-card__body">' +
        '<div class="menu-card__top">' +
          '<div class="menu-card__badges">' + U.dietMark(d.veg) + U.spiceDots(d.spice) + "</div>" +
          '<span class="menu-card__tamil">' + U.esc(d.tamil) + "</span>" +
        "</div>" +
        '<h3 class="menu-card__name" data-mview="' + d.id + '">' + U.esc(d.name) + "</h3>" +
        '<p class="menu-card__desc">' + U.esc(d.short) + "</p>" +
        '<div class="menu-card__foot">' +
          '<span class="menu-card__price">' + WOK.formatPrice(d.price) + "</span>" +
          '<div class="menu-card__btns">' +
            '<button class="btn btn--leaf btn--sm" type="button" data-madd="' + d.id + '">' +
              "<span>" + (q ? "On Leaf (" + q + ")" : "Add to Leaf") + "</span>" +
              '<span class="btn__dot">' + WOK.icon("plus") + "</span>" +
            "</button>" +
          "</div>" +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function groupHTML(opts) {
    if (!opts.items.length) return "";
    return '<div class="menu-group ' + opts.cls + '" id="' + opts.id + '">' +
      '<div class="menu-group__head">' +
        '<div class="menu-group__title-wrap">' +
          U.dietMark(opts.veg) +
          "<div>" +
            '<h3 class="menu-group__title">' + U.esc(opts.title) + "</h3>" +
            '<span class="menu-group__tamil">' + U.esc(opts.tamil) + "</span>" +
          "</div>" +
        "</div>" +
        '<span class="menu-group__count">' + opts.items.length + (opts.items.length === 1 ? " Dish" : " Dishes") + "</span>" +
      "</div>" +
      '<div class="menu-grid">' + opts.items.map(cardHTML).join("") + "</div>" +
    "</div>";
  }

  function renderSections() {
    var box = U.$("[data-menu-sections]", root);
    var filtered = D.dishes.filter(function (d) {
      if (activeCat !== "all" && d.category !== activeCat) return false;
      if (activeDiet === "veg" && !d.veg) return false;
      if (activeDiet === "non-veg" && d.veg) return false;
      return true;
    });

    if (!filtered.length) {
      box.innerHTML = '<p style="color:var(--ink-soft);padding:24px 0;">No dishes match the selected category and dietary preference.</p>';
      return;
    }

    var vegItems = filtered.filter(function (d) { return d.veg; });
    var nonVegItems = filtered.filter(function (d) { return !d.veg; });

    box.innerHTML =
      groupHTML({
        id: "menu-veg",
        cls: "menu-group--veg",
        veg: true,
        title: "Vegetarian Delights",
        tamil: "சைவ உணவுகள்",
        items: vegItems
      }) +
      groupHTML({
        id: "menu-nonveg",
        cls: "menu-group--nonveg",
        veg: false,
        title: "Non-Vegetarian & Seafood",
        tamil: "அசைவ & கடல் உணவுகள்",
        items: nonVegItems
      });
  }

  return {
    init: function () {
      root = U.$("[data-menu]");
      if (!root) return;
      renderTabs();
      renderSections();

      root.addEventListener("click", function (e) {
        var tab = e.target.closest("[data-mcat]");
        if (tab) {
          activeCat = tab.getAttribute("data-mcat");
          renderTabs();
          renderSections();
          return;
        }
        var dietBtn = e.target.closest("[data-diet]");
        if (dietBtn) {
          activeDiet = dietBtn.getAttribute("data-diet");
          U.$$("[data-diet]", root).forEach(function (b) {
            b.classList.toggle("is-active", b.getAttribute("data-diet") === activeDiet);
          });
          renderSections();
          return;
        }
        var add = e.target.closest("[data-madd]");
        if (add) {
          WOK.cart.add(add.getAttribute("data-madd"));
          return;
        }
        var view = e.target.closest("[data-mview]");
        if (view) {
          var id = view.getAttribute("data-mview");
          var list = D.dishes.map(function (d) { return d.id; });
          var idx = list.indexOf(id);
          WOK.dishModal.open(id, null, {
            list: list,
            onNavigate: function (dir) {
              idx = U.mod(idx + dir, list.length);
              return list[idx];
            }
          });
        }
      });

      WOK.cart.subscribe(function () { renderSections(); });
    }
  };
})();
