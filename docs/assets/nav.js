// Dropdown behavior for the Modules nav item.
//
// The submenu is usable without JS: CSS keeps it visible on :focus-within and
// on mobile it renders as a static indented list. This script only adds the
// click-to-toggle affordance (and Escape / click-outside to dismiss) for
// pointer users on desktop.
(function () {
  "use strict";

  var toggles = document.querySelectorAll(".nav-dropdown__toggle");
  if (!toggles.length) return;

  function close(toggle) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.parentNode.classList.remove("is-open");
  }

  function closeAll() {
    Array.prototype.forEach.call(toggles, close);
  }

  Array.prototype.forEach.call(toggles, function (toggle) {
    // Mark that JS is driving the menu so CSS can rely on .is-open
    // instead of the hover/focus-within fallback.
    toggle.parentNode.classList.add("js-dropdown");

    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      closeAll();
      if (!isOpen) {
        toggle.setAttribute("aria-expanded", "true");
        toggle.parentNode.classList.add("is-open");
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      var open = document.querySelector(".nav-list__item.is-open");
      if (open) {
        var toggle = open.querySelector(".nav-dropdown__toggle");
        close(toggle);
        toggle.focus();
      }
    }
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-list__item--has-children")) closeAll();
  });
})();
