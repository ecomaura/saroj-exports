/* ---------------------------------------------------------------
   WhatsApp number: digits only, with country code, no + or spaces.
   Example for an Indian number: "919876543210"
   While this is empty, WhatsApp buttons open WhatsApp with the
   message ready and let the visitor pick a contact.
---------------------------------------------------------------- */
var WA_NUMBER = "";

(function () {
  "use strict";

  function waLink(text) {
    var base = "https://wa.me/" + WA_NUMBER;
    return base + "?text=" + encodeURIComponent(text);
  }

  var defaultText = "Hello Saroj Exports, I would like to know more about your gold plated products.";

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var text = el.getAttribute("data-wa") || defaultText;
    el.setAttribute("href", waLink(text));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  /* enquiry form: builds a WhatsApp message */
  var form = document.getElementById("enquiry");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var lines = ["Hello Saroj Exports, I would like to make an enquiry."];
      var map = [
        ["name", "Name"], ["company", "Company"], ["country", "Country"],
        ["product", "Interested in"], ["size", "Leaf size"],
        ["qty", "Quantity"], ["notes", "Details"]
      ];
      map.forEach(function (p) {
        var v = (f.get(p[0]) || "").toString().trim();
        if (v) lines.push(p[1] + ": " + v);
      });
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
