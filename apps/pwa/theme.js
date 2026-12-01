"use strict";
// Applies the saved (or system) colour theme before first paint. Storage is optional: failures are ignored.
(function () {
  var t = null;
  try { t = localStorage.getItem("ahaorbis-theme"); } catch (e) {}
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", t);
})();
