/* Kisaan Setu information site — no accounts, no tracking. */
(function () {
  // Offline support for the information pages.
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
  }
  // Close the mobile menu after choosing a link.
  document.querySelectorAll("#nav .nav-link").forEach(function (a) {
    a.addEventListener("click", function () {
      var nav = document.getElementById("nav");
      if (nav && nav.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
  // Open the FAQ item linked from another page (e.g. faq.html#billing).
  if (location.hash) {
    var el = document.querySelector(location.hash);
    if (el && el.tagName === "DETAILS") el.open = true;
  }
})();
