/* ==========================================================================
   LUXURY FOOTER — THE WOK (Authentic Tamil Cuisine)
   ========================================================================== */
WOK.footer = {
  init: function () {
    var U = WOK.util, R = WOK.data.restaurant, root = U.$("[data-footer]");
    if (!root) return;

    U.$("[data-foot-desc]", root).textContent = R.description;

    U.$("[data-foot-nav]", root).innerHTML = WOK.data.nav.map(function (n) {
      return '<a href="' + n.href + '">' + U.esc(n.label) + "</a>";
    }).join("");

    U.$("[data-foot-menu]", root).innerHTML = WOK.data.categories.slice(0, 6).map(function (c) {
      return '<a href="#menu">' + U.esc(c.label) + "</a>";
    }).join("");

    U.$("[data-contact]", root).innerHTML =
      "<p>" + WOK.icon("users") + "<span>" + U.esc(R.contactPerson) + "</span></p>" +
      "<p>" + WOK.icon("map-pin") + "<span>" + U.esc(R.address) + "</span></p>" +
      '<a href="tel:' + R.phone.replace(/\s/g, "") + '">' + WOK.icon("phone") + "<span>" + U.esc(R.phone) + "</span></a>" +
      '<a href="mailto:' + R.email + '">' + WOK.icon("mail") + "<span>" + U.esc(R.email) + "</span></a>";

    U.$("[data-hours]", root).innerHTML = R.hours.map(function (h) {
      return "<div><span>" + U.esc(h.days) + "</span><span>" + U.esc(h.time) + "</span></div>";
    }).join("");

    U.$$("[data-bind='tagline']").forEach(function (n) { n.textContent = R.tagline; });
    U.$("[data-bind='copyright']").textContent = "© " + new Date().getFullYear() + " " + R.name + " — " + R.tagline + ". All rights reserved.";

    if (!U.reduced()) {
      gsap.from(U.$$(".site-foot__top > *", root), {
        y: 36,
        autoAlpha: 0,
        duration: .95,
        ease: "expo.out",
        stagger: .08,
        scrollTrigger: { trigger: root, start: "top 86%", once: true }
      });
    }
  }
};
