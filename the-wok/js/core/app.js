/* ==========================================================================
   APP BOOT — Lenis + GSAP ScrollTrigger wiring, scroll lock, section init.
   ========================================================================== */
WOK.app = (function () {
  var U = WOK.util, lenis = null, scrollSubs = [], locks = 0;

  function setupScroll() {
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }
    if (!U.reduced() && typeof Lenis !== "undefined" && typeof gsap !== "undefined") {
      lenis = new Lenis({
        duration: 1.1,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true
      });
      lenis.on("scroll", function (e) {
        if (typeof ScrollTrigger !== "undefined") ScrollTrigger.update();
        emit(e.scroll);
      });
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener("scroll", function () { emit(window.scrollY); }, { passive: true });
    }
  }

  function emit(y) { scrollSubs.forEach(function (fn) { fn(y); }); }

  return {
    onScroll: function (fn) { scrollSubs.push(fn); },
    scrollTo: function (target) {
      var off = -(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"), 10) || 0);
      if (lenis) lenis.scrollTo(target, { offset: off, duration: 1.25 });
      else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + off, behavior: U.reduced() ? "auto" : "smooth" });
    },
    lock: function (on) {
      locks = Math.max(0, locks + (on ? 1 : -1));
      var locked = locks > 0;
      document.body.classList.toggle("is-locked", locked);
      if (lenis) locked ? lenis.stop() : lenis.start();
    },
    init: function () {
      setupScroll();
      WOK.renderIcons();
      ["footer", "nav", "dishModal", "hero", "highlightsStory", "bananaLeaf", "menu", "signatures", "experience"].forEach(function (k) {
        try {
          if (WOK[k] && WOK[k].init) WOK[k].init();
        } catch (err) {
          console.error("[THE WOK] " + k + " failed to initialize", err);
        }
      });
      WOK.renderIcons();
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
      document.documentElement.classList.add("is-ready");
    }
  };
})();

document.addEventListener("DOMContentLoaded", WOK.app.init);
