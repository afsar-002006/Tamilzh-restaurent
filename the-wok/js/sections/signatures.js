/* ==========================================================================
   06 — SIGNATURE DISHES (Horizontal Showcase)
   ========================================================================== */
WOK.signatures = {
  init: function () {
    var U = WOK.util, D = WOK.data, root = U.$("[data-signatures]");
    if (!root) return;

    var track = U.$("[data-sig-track]", root);
    track.innerHTML = D.signatures.map(function (id, i) {
      var d = WOK.dish(id);
      return '<article class="sig-card">' +
        '<div class="sig-card__img"><img src="' + WOK.img.forDish(d) + '" alt="' + U.esc(d.name) + '" loading="lazy"></div>' +
        '<div class="sig-card__body">' +
          '<span class="sig-card__num">SIGNATURE ' + U.pad(i + 1) + "</span>" +
          '<h3 class="sig-card__name">' + U.esc(d.name) + "</h3>" +
          '<span class="sig-card__tamil">' + U.esc(d.tamil) + "</span>" +
          '<p class="sig-card__desc">' + U.esc(d.short) + "</p>" +
          '<div class="sig-card__foot">' +
            '<span class="sig-card__price">' + WOK.formatPrice(d.price) + "</span>" +
            '<button class="btn btn--gold btn--sm" type="button" data-sig-add="' + d.id + '"><span>Add to Leaf</span><span class="btn__dot">' + WOK.icon("plus") + "</span></button>" +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");

    U.$("[data-sig-prev]", root).addEventListener("click", function () {
      track.scrollBy({ left: -360, behavior: "smooth" });
    });
    U.$("[data-sig-next]", root).addEventListener("click", function () {
      track.scrollBy({ left: 360, behavior: "smooth" });
    });
    track.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-sig-add]");
      if (btn) WOK.cart.add(btn.getAttribute("data-sig-add"));
    });

    if (!U.reduced()) {
      gsap.from(U.$$(".sig-card", track), {
        y: 36, autoAlpha: 0, duration: .85, stagger: .07, ease: "expo.out",
        scrollTrigger: { trigger: root, start: "top 80%", once: true }
      });
    }
  }
};
