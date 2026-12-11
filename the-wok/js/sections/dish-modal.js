/* ==========================================================================
   EXPANDED DISH PRESENTATION MODAL
   ========================================================================== */
WOK.dishModal = (function () {
  var U = WOK.util, D = WOK.data;
  var el = {}, current = null, opts = {}, isOpen = false, busy = false, lastFocus = null;

  function fill(id) {
    var d = WOK.dish(id), cat = WOK.category(d.category);
    current = id;
    el.img.src = WOK.img.forDish(d);
    el.img.alt = d.name;
    el.eyebrow.innerHTML = "<span>" + U.esc(cat.label) + "</span><span>·</span><span>" + U.esc(cat.tamil || d.tamil) + "</span>";
    el.name.textContent = d.name;
    el.cn.textContent = d.tamil;
    el.glyph.textContent = d.tamil;
    el.desc.textContent = d.description;
    el.spice.textContent = D.spiceLabels[d.spice] || "Traditional";
    el.diet.textContent = d.veg ? "Pure Vegetarian" : "Non-Vegetarian";
    el.pair.textContent = d.pairing;
    el.price.textContent = WOK.formatPrice(d.price);
    el.chips.innerHTML = (d.ingredients || []).map(function (ing) {
      return '<span class="dish-modal__chip">' + U.esc(ing) + "</span>";
    }).join("");
    syncAdd();
  }

  function syncAdd() {
    var q = WOK.cart.qty(current);
    el.addLabel.textContent = q ? "Add Another · " + q + " on Leaf" : "Add to Banana Leaf";
    el.add.classList.toggle("is-added", q > 0);
  }

  function open(id, _srcImg, o) {
    if (isOpen || busy) return;
    opts = o || {};
    isOpen = true;
    busy = true;
    lastFocus = document.activeElement;
    fill(id);
    el.note.textContent = "";
    el.root.classList.add("is-open");
    el.root.scrollTop = 0;
    WOK.app.lock(true);

    if (U.reduced()) {
      gsap.set(el.root, { autoAlpha: 1 });
      busy = false;
      el.close.focus({ preventScroll: true });
      return;
    }

    gsap.timeline({ onComplete: function () { busy = false; el.close.focus({ preventScroll: true }); } })
      .fromTo(el.root, { autoAlpha: 0 }, { autoAlpha: 1, duration: .35, ease: "power2.out" }, 0)
      .fromTo(el.plate, { scale: .82, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .7, ease: "back.out(1.4)" }, .08)
      .fromTo([el.eyebrow, el.name, el.cn, el.desc, el.chips], { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, stagger: .05, ease: "expo.out" }, .14);
  }

  function close() {
    if (!isOpen || busy) return;
    busy = true;
    var finish = function () {
      el.root.classList.remove("is-open");
      isOpen = false;
      busy = false;
      gsap.set([el.root, el.plate], { clearProps: "all" });
      WOK.app.lock(false);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };
    if (U.reduced()) { finish(); return; }
    gsap.to(el.root, { autoAlpha: 0, duration: .28, ease: "power2.in", onComplete: finish });
  }

  function navigate(dir) {
    if (busy || !opts.onNavigate) return;
    busy = true;
    var nextId = opts.onNavigate(dir);
    if (U.reduced()) { fill(nextId); busy = false; return; }
    gsap.timeline({ onComplete: function () { busy = false; } })
      .to([el.plate, el.name, el.desc], { autoAlpha: 0, x: -24 * dir, duration: .25, ease: "power2.in" })
      .add(function () { fill(nextId); el.note.textContent = ""; })
      .fromTo([el.plate, el.name, el.desc], { autoAlpha: 0, x: 24 * dir }, { autoAlpha: 1, x: 0, duration: .5, stagger: .04, ease: "expo.out" });
  }

  return {
    init: function () {
      el.root = U.$("[data-dish-modal]");
      if (!el.root) return;
      ["img", "eyebrow", "name", "cn", "glyph", "desc", "spice", "diet", "pair", "price", "chips", "add", "note", "close", "plate", "prev", "next"].forEach(function (k) {
        el[k] = U.$("[data-dm-" + k + "]", el.root);
      });
      el.addLabel = U.$("[data-dm-add-label]", el.root);

      el.close.addEventListener("click", close);
      el.prev.addEventListener("click", function () { navigate(-1); });
      el.next.addEventListener("click", function () { navigate(1); });
      el.add.addEventListener("click", function () {
        WOK.cart.add(current);
        var s = WOK.cart.get();
        el.note.textContent = "Placed on your banana leaf · " + s.count + (s.count === 1 ? " item" : " items") + " · " + WOK.formatPrice(s.subtotal);
        syncAdd();
      });

      document.addEventListener("keydown", function (e) {
        if (!isOpen) return;
        if (e.key === "Escape") close();
        else if (e.key === "ArrowRight") navigate(1);
        else if (e.key === "ArrowLeft") navigate(-1);
      });
    },
    open: open,
    close: close
  };
})();
