// The sun/moon button: flips <html data-theme> and remembers the choice in localStorage.
// First visit follows the system setting; the inline script in each page's <head> applies it before paint.
(function () {
  var KEY = "mm-theme";
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function label(btn) {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
    btn.setAttribute("title", "Switch to " + next + " theme");
  }
  var buttons = document.querySelectorAll("[data-theme-toggle]");
  buttons.forEach(function (btn) {
    label(btn);
    btn.addEventListener("click", function () {
      var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", t);
      try { localStorage.setItem(KEY, t); } catch (e) { /* storage blocked */ }
      buttons.forEach(label);
    });
  });
  var mq = window.matchMedia && matchMedia("(prefers-color-scheme: dark)");
  if (mq && mq.addEventListener) mq.addEventListener("change", function (e) {
    if (saved()) return;
    root.setAttribute("data-theme", e.matches ? "dark" : "light");
    buttons.forEach(label);
  });
})();
