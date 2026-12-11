/* ==========================================================================
   CART & BANANA LEAF STORE — Shared across Hero Modal, Interactive Banana Leaf,
   Menu Cards, Signature Showcase, Cart Drawer, and Reservations.
   ========================================================================== */
window.WOK = window.WOK || {};

WOK.cart = (function () {
  var KEY = "thewok.tamil.cart.v1";
  var lines = []; // [{ id, qty }]
  var subs = [];

  try {
    var saved = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    if (Array.isArray(saved)) {
      lines = saved.filter(function (l) { return WOK.dish(l.id) && l.qty > 0; });
    }
  } catch (e) { /* storage unavailable */ }

  function persist() {
    try { sessionStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) { /* ignore */ }
  }
  function find(id) {
    for (var i = 0; i < lines.length; i++) if (lines[i].id === id) return i;
    return -1;
  }
  function notify(change) {
    persist();
    var s = snapshot();
    subs.forEach(function (fn) { fn(s, change || {}); });
  }

  function snapshot() {
    var subtotal = 0, count = 0;
    var items = lines.map(function (l) {
      var d = WOK.dish(l.id);
      var line = d.price * l.qty;
      subtotal += line;
      count += l.qty;
      return {
        id: l.id,
        qty: l.qty,
        name: d.name,
        tamil: d.tamil,
        price: d.price,
        line: line,
        veg: d.veg,
        img: WOK.img.forDish(d),
        dish: d
      };
    });
    var tax = Math.round(subtotal * WOK.data.restaurant.taxRate);
    return { items: items, count: count, subtotal: subtotal, tax: tax, total: subtotal + tax };
  }

  return {
    add: function (id, n) {
      if (!WOK.dish(id)) return;
      var i = find(id), isNew = i < 0;
      if (isNew) lines.push({ id: id, qty: n || 1 });
      else lines[i].qty += (n || 1);
      notify({ type: "add", id: id, isNew: isNew });
    },
    setQty: function (id, q) {
      var i = find(id);
      if (i < 0) return;
      if (q <= 0) {
        lines.splice(i, 1);
        notify({ type: "remove", id: id });
      } else {
        lines[i].qty = q;
        notify({ type: "qty", id: id });
      }
    },
    inc: function (id) { var i = find(id); if (i >= 0) this.setQty(id, lines[i].qty + 1); },
    dec: function (id) { var i = find(id); if (i >= 0) this.setQty(id, lines[i].qty - 1); },
    remove: function (id) { this.setQty(id, 0); },
    clear: function () { lines = []; notify({ type: "clear" }); },
    qty: function (id) { var i = find(id); return i < 0 ? 0 : lines[i].qty; },
    get: snapshot,
    subscribe: function (fn) { subs.push(fn); fn(snapshot(), { type: "init" }); }
  };
})();
