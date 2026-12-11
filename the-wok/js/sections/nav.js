/* ==========================================================================
   NAVIGATION, MOBILE DRAWER & LIVE CART DRAWER — THE WOK (Tamil Cuisine)
   ========================================================================== */
WOK.nav = (function () {
  var U = WOK.util, D = WOK.data;
  var nav, drawer, burger, open = false, drawerTl;
  var cartDrawer, cartOpen = false;

  function linkHTML(item) {
    var l = U.esc(item.label);
    return '<a class="nav__link" href="' + item.href + '"><span>' + l + '</span><span aria-hidden="true">' + l + "</span></a>";
  }

  function hoursHTML() {
    return D.restaurant.hours.map(function (h) {
      return "<div><span>" + U.esc(h.days) + "</span><span>" + U.esc(h.time) + "</span></div>";
    }).join("");
  }

  function render() {
    U.$("[data-nav-links]").innerHTML = D.nav.map(linkHTML).join("");
    U.$("[data-drawer-links]").innerHTML = D.nav.map(function (item, i) {
      return '<a class="drawer__link" href="' + item.href + '"><small>0' + (i + 1) + "</small><b>" + U.esc(item.label) + "</b></a>";
    }).join("");
    U.$$("[data-nav-cta]").forEach(function (a) {
      a.href = D.navCta.href;
      var sp = a.querySelector("[data-cta-label]");
      if (sp) sp.textContent = D.navCta.label;
    });
    U.$$("[data-hours]").forEach(function (el) {
      if (el.closest(".drawer")) el.innerHTML = hoursHTML();
    });
  }

  function buildDrawer() {
    var links = U.$$(".drawer__link b, .drawer__link small", drawer);
    drawerTl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } })
      .set(drawer, { visibility: "visible" })
      .to(drawer, { clipPath: "circle(150% at calc(100% - 40px) 32px)", duration: .85, ease: "expo.inOut" })
      .from(links, { yPercent: 110, duration: .8, stagger: .05 }, "-=.42")
      .from(U.$(".drawer__foot", drawer), { autoAlpha: 0, y: 20, duration: .55 }, "-=.55");
    if (U.reduced()) drawerTl.duration(.01);
  }

  function setOpen(v) {
    open = v;
    nav.classList.toggle("is-open", v);
    burger.setAttribute("aria-expanded", String(v));
    burger.setAttribute("aria-label", v ? "Close menu" : "Open menu");
    drawer.setAttribute("aria-hidden", String(!v));
    if (v) { drawerTl.timeScale(1).play(); WOK.app.lock(true); }
    else { drawerTl.timeScale(1.6).reverse(); WOK.app.lock(false); }
  }

  function setCartOpen(v) {
    if (!cartDrawer) return;
    cartOpen = v;
    cartDrawer.classList.toggle("is-open", v);
    cartDrawer.setAttribute("aria-hidden", String(!v));
    WOK.app.lock(v);
  }

  function renderCartDrawer(snap) {
    if (!cartDrawer) return;
    var body = U.$("[data-cart-body]", cartDrawer);
    var foot = U.$("[data-cart-foot]", cartDrawer);
    if (!snap.items.length) {
      body.innerHTML = '<div class="cart-drawer__empty"><p>Your banana leaf is waiting for its first offering.</p><a class="btn btn--leaf btn--sm" href="#dining" data-cart-browse><span>Explore Banana Leaf Dining</span><span class="btn__dot"><span data-icon="leaf"></span></span></a></div>';
      WOK.renderIcons(body);
      foot.style.display = "none";
      return;
    }
    foot.style.display = "grid";
    body.innerHTML = snap.items.map(function (it) {
      return '<div class="ticket-row" data-cart-id="' + it.id + '">' +
        '<img class="ticket-row__img" src="' + it.img + '" alt="' + U.esc(it.name) + '">' +
        '<div><div class="ticket-row__title">' + U.esc(it.name) + '</div><div class="ticket-row__price">' + WOK.formatPrice(it.line) + "</div></div>" +
        '<div class="ticket-row__qty">' +
          '<button class="qty-btn" type="button" data-cdec="' + it.id + '" aria-label="Decrease quantity">-</button>' +
          '<span>' + it.qty + '</span>' +
          '<button class="qty-btn" type="button" data-cinc="' + it.id + '" aria-label="Increase quantity">+</button>' +
          '<button class="qty-del" type="button" data-cdel="' + it.id + '" aria-label="Remove item">' + WOK.icon("trash-2") + "</button>" +
        "</div></div>";
    }).join("");
    U.$("[data-cart-sub]", cartDrawer).textContent = WOK.formatPrice(snap.subtotal);
    U.$("[data-cart-tax]", cartDrawer).textContent = WOK.formatPrice(snap.tax);
    U.$("[data-cart-total]", cartDrawer).textContent = WOK.formatPrice(snap.total);
  }

  function bindScroll() {
    var lastY = 0;
    var sections = D.nav.map(function (n) { return U.$(n.href); }).filter(Boolean);
    WOK.app.onScroll(function (y) {
      nav.classList.toggle("is-scrolled", y > 36);
      if (!open && !cartOpen) nav.classList.toggle("is-hidden", y > lastY && y > window.innerHeight * .75);
      lastY = y;

      var cur = "#home";
      var marker = y + 140;
      sections.forEach(function (sec) {
        if (sec.offsetTop <= marker) cur = "#" + sec.id;
      });
      U.$$(".nav__link").forEach(function (l) {
        l.classList.toggle("is-active", l.getAttribute("href") === cur);
      });
    });
  }

  function bindLinks() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (id === "#" || id === "#dish") return;
      var target = U.$(id);
      if (!target) return;
      e.preventDefault();
      if (open) setOpen(false);
      if (cartOpen) setCartOpen(false);
      WOK.app.scrollTo(target);
      U.$$(".nav__link").forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === id); });
    });
  }

  return {
    openCart: function () { setCartOpen(true); },
    init: function () {
      nav = U.$("[data-nav]");
      drawer = U.$("[data-drawer]");
      burger = U.$("[data-burger]");
      cartDrawer = U.$("[data-cart-drawer]");
      render();
      buildDrawer();
      bindScroll();
      bindLinks();

      burger.addEventListener("click", function () { setOpen(!open); });
      U.$("[data-nav-bag]").addEventListener("click", function (e) { e.preventDefault(); setCartOpen(true); });

      if (cartDrawer) {
        cartDrawer.addEventListener("click", function (e) {
          if (e.target.closest("[data-cart-close]")) { setCartOpen(false); return; }
          var inc = e.target.closest("[data-cinc]");
          var dec = e.target.closest("[data-cdec]");
          var del = e.target.closest("[data-cdel]");
          if (inc) WOK.cart.inc(inc.getAttribute("data-cinc"));
          else if (dec) WOK.cart.dec(dec.getAttribute("data-cdec"));
          else if (del) WOK.cart.remove(del.getAttribute("data-cdel"));
          else if (e.target.closest("[data-cart-checkout]")) {
            setCartOpen(false);
            WOK.bus.emit("checkout:trigger");
          }
        });
      }

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          if (open) setOpen(false);
          if (cartOpen) setCartOpen(false);
        }
      });
      window.addEventListener("resize", function () { if (open && U.isDesktop()) setOpen(false); });
      U.$(".nav__link[href='#home']").classList.add("is-active");

      var countEl = U.$("[data-cart-count]");
      WOK.cart.subscribe(function (s, change) {
        countEl.textContent = s.count;
        countEl.classList.toggle("is-on", s.count > 0);
        if (change.type === "add" && !U.reduced()) {
          gsap.fromTo(countEl, { scale: 1.55 }, { scale: 1, duration: .55, ease: "back.out(3)", clearProps: "transform" });
        }
        renderCartDrawer(s);
      });
    }
  };
})();
