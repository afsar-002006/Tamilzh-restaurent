/* ==========================================================================
   07, 08, 09 — RESERVATIONS, GALLERY, TESTIMONIALS CAROUSEL & CONTACT
   ========================================================================== */
WOK.experience = {
  init: function () {
    var U = WOK.util, D = WOK.data;

    /* ---------- Reservations ---------- */
    var bookRoot = U.$("[data-booking]");
    if (bookRoot) {
      var form = U.$("[data-book-form]", bookRoot);
      var confirmBox = U.$("[data-book-confirm]", bookRoot);
      var dateInput = U.$("#bk-date", form);
      if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

      function setErr(fieldWrap, msg) {
        fieldWrap.classList.toggle("has-error", !!msg);
        var e = U.$(".field__err", fieldWrap);
        if (e) e.textContent = msg || "";
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var valid = true;
        var name = U.$("#bk-name", form), phone = U.$("#bk-phone", form), email = U.$("#bk-email", form);
        var date = U.$("#bk-date", form), time = U.$("#bk-time", form), guests = U.$("#bk-guests", form);

        [name, phone, email, date, time, guests].forEach(function (inp) {
          setErr(inp.closest(".field"), "");
        });

        if (name.value.trim().length < 2) { setErr(name.closest(".field"), "Please enter your full name."); valid = false; }
        if (!/^[+\d\s()-]{8,}$/.test(phone.value.trim())) { setErr(phone.closest(".field"), "Enter a valid phone number."); valid = false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setErr(email.closest(".field"), "Enter a valid email address."); valid = false; }
        if (!date.value) { setErr(date.closest(".field"), "Select a dining date."); valid = false; }
        if (!time.value) { setErr(time.closest(".field"), "Choose a seating time."); valid = false; }
        if (!guests.value) { setErr(guests.closest(".field"), "Select number of guests."); valid = false; }

        if (!valid) return;

        var ref = "WOK-" + Math.floor(100000 + Math.random() * 900000);
        var cart = WOK.cart.get();
        var orderSummary = cart.count > 0
          ? " Your " + cart.count + "-dish banana leaf pre-order (" + WOK.formatPrice(cart.total) + ") is noted for your table."
          : "";

        form.style.display = "none";
        confirmBox.classList.add("is-open");
        U.$("[data-book-ref]", confirmBox).textContent =
          "Vanakkam " + name.value.trim() + "! Table for " + guests.value + " guests reserved on " + date.value + " at " + time.value + ". Reference: " + ref + "." + orderSummary;

        if (!U.reduced()) {
          gsap.from(confirmBox, { scale: .94, autoAlpha: 0, duration: .6, ease: "back.out(1.5)" });
        }
      });

      U.$("[data-book-again]", bookRoot).addEventListener("click", function () {
        confirmBox.classList.remove("is-open");
        form.reset();
        form.style.display = "grid";
      });
    }

    /* ---------- Editorial Masonry Gallery ---------- */
    var galRoot = U.$("[data-gallery]");
    if (galRoot) {
      var grid = U.$("[data-gallery-grid]", galRoot);
      grid.innerHTML = D.gallery.map(function (g) {
        return '<figure class="gallery__item ' + (g.tall ? "gallery__item--tall" : "") + '">' +
          '<img src="' + WOK.img.get(g.key) + '" alt="' + U.esc(g.title) + '" loading="lazy">' +
          '<figcaption class="gallery__cap"><small>' + U.esc(g.cat) + "</small><strong>" + U.esc(g.title) + "</strong></figcaption>" +
        "</figure>";
      }).join("");

      if (!U.reduced()) {
        gsap.from(U.$$(".gallery__item", grid), {
          y: 34, autoAlpha: 0, duration: .85, stagger: .06, ease: "expo.out",
          scrollTrigger: { trigger: grid, start: "top 82%", once: true }
        });
      }
    }

    /* ---------- Testimonials Carousel ---------- */
    var vRoot = U.$("[data-voices]");
    if (vRoot) {
      var idx = 0, list = D.testimonials;
      var qEl = U.$("[data-voice-quote]", vRoot);
      var aEl = U.$("[data-voice-author]", vRoot);
      var dEl = U.$("[data-voice-dots]", vRoot);

      function renderVoice(nextIdx, anim) {
        idx = U.mod(nextIdx, list.length);
        var t = list[idx];
        function set() {
          qEl.textContent = "“" + t.quote + "”";
          aEl.textContent = t.name + " · " + t.city;
          dEl.innerHTML = list.map(function (_, i) {
            return '<button type="button" class="' + (i === idx ? "is-active" : "") + '" data-vdot="' + i + '" aria-label="Review ' + (i + 1) + '"></button>';
          }).join("");
        }
        if (!anim || U.reduced()) { set(); return; }
        gsap.to([qEl, aEl], {
          autoAlpha: 0, y: -10, duration: .2,
          onComplete: function () {
            set();
            gsap.fromTo([qEl, aEl], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45, ease: "expo.out" });
          }
        });
      }

      renderVoice(0, false);
      U.$("[data-voice-prev]", vRoot).addEventListener("click", function () { renderVoice(idx - 1, true); });
      U.$("[data-voice-next]", vRoot).addEventListener("click", function () { renderVoice(idx + 1, true); });
      dEl.addEventListener("click", function (e) {
        var dot = e.target.closest("[data-vdot]");
        if (dot) renderVoice(+dot.getAttribute("data-vdot"), true);
      });
    }

    /* ---------- Contact Cards ---------- */
    var cRoot = U.$("[data-contact-sec]");
    if (cRoot) {
      var R = D.restaurant;
      U.$("[data-contact-cards]", cRoot).innerHTML =
        '<div class="contact-item"><div class="contact-item__icon">' + WOK.icon("map-pin") + '</div><div><h4>Location</h4><p>' + U.esc(R.address) + '</p></div></div>' +
        '<div class="contact-item"><div class="contact-item__icon">' + WOK.icon("phone") + '</div><div><h4>Reservations &amp; Host — ' + U.esc(R.contactPerson) + '</h4><a href="tel:' + R.phone.replace(/\s/g, "") + '">' + U.esc(R.phone) + "</a><small>Direct call &amp; table inquiries</small></div></div>" +
        '<div class="contact-item"><div class="contact-item__icon">' + WOK.icon("mail") + '</div><div><h4>Email &amp; Private Virundhu</h4><a href="mailto:' + R.email + '">' + U.esc(R.email) + "</a></div></div>" +
        '<div class="contact-item"><div class="contact-item__icon">' + WOK.icon("clock") + '</div><div><h4>Opening Hours</h4>' +
          R.hours.map(function (h) { return "<p>" + U.esc(h.days) + ": " + U.esc(h.time) + "</p>"; }).join("") +
        "</div></div>";
      U.$("[data-map-address]", cRoot).textContent = R.address + " · Host: " + R.contactPerson + " (" + R.phone + ")";
      var ig = U.$("[data-contact-ig]", cRoot);
      ig.href = R.instagram;
      ig.querySelector("span").textContent = R.instagramHandle;
    }
  }
};
