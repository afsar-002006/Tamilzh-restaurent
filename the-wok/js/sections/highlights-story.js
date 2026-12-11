/* ==========================================================================
   02 & 03 — CULTURAL HIGHLIGHT STRIP & OUR STORY
   ========================================================================== */
WOK.highlightsStory = {
  init: function () {
    var U = WOK.util, D = WOK.data;

    /* Cultural Highlight Strip */
    var hRoot = U.$("[data-highlights-grid]");
    if (hRoot) {
      hRoot.innerHTML = D.highlights.map(function (item) {
        return '<div class="highlight-item">' +
          '<div class="highlight-item__icon">' + WOK.icon(item.icon) + "</div>" +
          "<div>" +
            '<h3 class="highlight-item__title">' + U.esc(item.title) + "</h3>" +
            '<p class="highlight-item__sub">' + U.esc(item.sub) + "</p>" +
            '<span class="highlight-item__tamil">' + U.esc(item.tamil) + "</span>" +
          "</div></div>";
      }).join("");

      if (!U.reduced()) {
        gsap.from(U.$$(".highlight-item", hRoot), {
          y: 28, autoAlpha: 0, duration: .8, stagger: .08, ease: "expo.out",
          scrollTrigger: { trigger: hRoot, start: "top 88%", once: true }
        });
      }
    }

    /* Our Story */
    var sRoot = U.$("[data-story]");
    if (sRoot) {
      var S = D.story;
      U.$("[data-story-eyebrow]", sRoot).textContent = S.eyebrow;
      U.$("[data-story-heading]", sRoot).textContent = S.heading;
      U.$("[data-story-tamil]", sRoot).textContent = S.tamil;
      U.$("[data-story-lead]", sRoot).textContent = S.lead;
      U.$("[data-story-body]", sRoot).innerHTML = S.paragraphs.map(function (p) {
        return "<p>" + U.esc(p) + "</p>";
      }).join("");
      U.$("[data-story-pillars]", sRoot).innerHTML = S.pillars.map(function (pl) {
        return '<div class="story__pillar"><strong>' + U.esc(pl.value) + "</strong><span>" + U.esc(pl.label) + "</span></div>";
      }).join("");
      U.$("[data-story-main-img]", sRoot).src = WOK.img.get("storyKitchen");
      U.$("[data-story-inset-img]", sRoot).src = WOK.img.get("madrasFilterCoffee");

      if (!U.reduced()) {
        gsap.from(U.$$(".story__copy > *", sRoot), {
          y: 34, autoAlpha: 0, duration: .9, stagger: .08, ease: "expo.out",
          scrollTrigger: { trigger: sRoot, start: "top 78%", once: true }
        });
        gsap.from(U.$(".story__media", sRoot), {
          scale: .94, autoAlpha: 0, duration: 1.05, ease: "expo.out",
          scrollTrigger: { trigger: sRoot, start: "top 80%", once: true }
        });
        gsap.to(U.$(".story__inset", sRoot), {
          y: -24, ease: "none",
          scrollTrigger: { trigger: sRoot, start: "top bottom", end: "bottom top", scrub: true }
        });
      }
    }
  }
};
