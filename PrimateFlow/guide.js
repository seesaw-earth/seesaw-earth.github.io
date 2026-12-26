// Shows the steps for one device at a time: Mac, or iPhone and iPad.
// Choice: ?dev=ios / ?dev=mac, then the saved choice, then the device the page is read on.
(function () {
  var root = document.documentElement;
  var q = new URLSearchParams(location.search).get("dev");
  var saved = null;
  try { saved = localStorage.getItem("primateflow-dev"); } catch (e) {}
  var touchMac = /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1; // iPad
  var here = /iPhone|iPad|iPod/.test(navigator.userAgent) || touchMac ? "ios" : "mac";
  var dev = q === "ios" || q === "mac" ? q : saved === "ios" || saved === "mac" ? saved : here;
  function apply(d) {
    root.setAttribute("data-dev", d);
    document.querySelectorAll(".seg button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.d === d ? "true" : "false");
    });
  }
  apply(dev);
  document.addEventListener("DOMContentLoaded", function () {
    apply(dev);
    document.querySelectorAll(".seg button").forEach(function (b) {
      b.addEventListener("click", function () {
        dev = b.dataset.d;
        try { localStorage.setItem("primateflow-dev", dev); } catch (e) {}
        apply(dev);
      });
    });
  });
})();
