/* Small shared helpers + an event bus so sections stay decoupled. */
window.WOK = window.WOK || {};

WOK.util = (function () {
  var reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  return {
    $: function (sel, root) { return (root || document).querySelector(sel); },
    $$: function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); },
    clamp: function (v, a, b) { return Math.min(b, Math.max(a, v)); },
    mod: function (n, m) { return ((n % m) + m) % m; },
    reduced: function () { return reducedMQ.matches; },
    isDesktop: function () { return window.matchMedia("(min-width: 1024px)").matches; },
    pad: function (n) { return (n < 10 ? "0" : "") + n; },
    esc: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },
    spiceDots: function (level) {
      var html = '<span class="spice-dots" aria-label="Spice level ' + level + ' of 3">';
      for (var i = 1; i <= 3; i++) html += '<i class="' + (level >= i ? "on" : "") + '"></i>';
      return html + "</span>";
    },
    dietMark: function (veg) {
      return '<span class="diet-mark ' + (veg ? "" : "diet-mark--nonveg") + '" title="' + (veg ? "Vegetarian" : "Non-Vegetarian") + '"></span>';
    }
  };
})();

WOK.bus = (function () {
  var map = {};
  return {
    on: function (ev, fn) { (map[ev] = map[ev] || []).push(fn); },
    emit: function (ev, data) { (map[ev] || []).forEach(function (fn) { fn(data); }); }
  };
})();
